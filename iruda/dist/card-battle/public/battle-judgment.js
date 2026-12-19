import {cardArtImage} from './card-gif.js';
const seenRounds=new Map();
const pending=new Map();
const waitingDialogs=new WeakSet();
const abilityIcons={'현재 체력':'♥','현재 정신력':'◎',근력:'✊',민첩:'➤',체질:'⬟',지능:'◇',감각:'◉',의지:'✦'};
const operators={add:'+',subtract:'−',multiply:'×',divide:'÷',floorDivide:'÷⌊ ⌋',min:'최솟값',max:'최댓값'};
const create=(tag,className,text)=>{
  const node=document.createElement(tag);
  if(className)node.className=className;
  if(text!=null)node.textContent=text;
  return node;
};
const display=value=>Number.isFinite(value)?String(Math.round(value*100)/100):'0';
let audio,muted=false,active;
function unlock(){
  try{
    audio??=new AudioContext();
    if(audio.state==='suspended')void audio.resume().catch(()=>{});
  }catch{}
}
if(typeof window!=='undefined'){
  window.addEventListener('pointerdown',unlock,{once:true});
  window.addEventListener('keydown',unlock,{once:true});
}
function cue(kind){
  if(muted||!audio||audio.state!=='running')return;
  const now=audio.currentTime;
  const tone=(start,end,duration,volume,type='sine')=>{
    const osc=audio.createOscillator(),gain=audio.createGain();
    osc.type=type;osc.frequency.setValueAtTime(start,now);
    osc.frequency.exponentialRampToValueAtTime(end,now+duration);
    gain.gain.setValueAtTime(volume,now);gain.gain.exponentialRampToValueAtTime(.001,now+duration);
    osc.connect(gain);gain.connect(audio.destination);osc.start(now);osc.stop(now+duration);
  };
  if(kind==='clash'){
    tone(1080,290,.18,.085,'triangle');tone(660,90,.25,.10,'square');
  }else if(kind==='dice'){
    const buffer=audio.createBuffer(1,Math.ceil(audio.sampleRate*.22),audio.sampleRate);
    const samples=buffer.getChannelData(0);
    for(let i=0;i<samples.length;i++){
      const t=i/audio.sampleRate;
      const bounce=Math.max(0,Math.sin(t*2*Math.PI*(23-22*t)));
      samples[i]=(Math.random()*2-1)*bounce*bounce*(1-t/.22)*.16;
    }
    const roll=audio.createBufferSource(),filter=audio.createBiquadFilter();
    filter.type='lowpass';filter.frequency.setValueAtTime(1700,now);
    roll.buffer=buffer;roll.connect(filter);filter.connect(audio.destination);roll.start();
    tone(180,65,.18,.04,'triangle');
  }else if(kind==='ability'){
    tone(145,52,.19,.12,'sine');tone(290,145,.10,.04,'triangle');
  }else if(kind==='stack'){
    tone(750,430,.13,.06,'square');tone(1520,800,.18,.06,'triangle');
  }else if(kind==='total'){
    tone(410,690,.25,.07,'sine');
  }else{
    tone(1200,910,.13,.075,'sine');tone(1980,1450,.09,.025,'sine');
  }
}

function expressionTokens(tree,container,tokens,group=false){
  if(!tree)return;
  const [kind,value,arg]=tree;
  const symbol=text=>container.append(create('span','judgment-symbol',text));
  if(kind==='math'){
    const named=value==='min'||value==='max';
    if(named)symbol(operators[value]+'(');
    else if(group)symbol('(');
    arg.forEach((term,index)=>{
      if(index)symbol(named?',':term[0]==='fixed'&&term[1]<0&&value==='add'?'−':operators[value]||'+');
      const signed=index&&term[0]==='fixed'&&term[1]<0&&value==='add'?['fixed',Math.abs(term[1])]:term;
      expressionTokens(signed,container,tokens,true);
    });
    if(group||named)symbol(')');
    return;
  }
  const token=create('span','judgment-token judgment-token-'+kind);
  token.dataset.kind=kind;
  if(kind==='dice'){
    const cube=create('span','judgment-cube');
    for(const [index,face] of ['front','right','back','left','top','bottom'].entries()){
      cube.append(create('span','judgment-cube-face cube-'+face,index===0?display(value):'·'));
    }
    token.append(cube);
    token.title='d'+arg+' 결과 '+display(value);
  }else if(kind==='ability'||kind==='stack'){
    token.append(create('span','judgment-stat-icon',kind==='stack'?'◆':abilityIcons[arg]||'✦'),
      create('strong',null,display(value)));
    if(arg){token.append(create('span','judgment-stat-label',arg));token.title=arg;}
  }else token.append(create('strong',null,display(value)));
  container.append(token);tokens.push(token);
}

function powerTerms(side,detail){
  const tokens=[];
  side.replaceChildren();
  side.classList.remove('show-signs','merged');
  if(!detail)return tokens;
  detail.hits.forEach((tree,index)=>{
    const row=create('div','judgment-hit');
    if(detail.hits.length>1)row.append(create('span','judgment-hit-label',(index+1)+'타'));
    expressionTokens(tree,row,tokens);
    side.append(row);
  });
  if(detail.adjustment){
    const row=create('div','judgment-hit');
    row.append(create('span','judgment-hit-label','보정'),create('span','judgment-symbol',detail.adjustment<0?'−':'+'));
    expressionTokens(['fixed',Math.abs(detail.adjustment)],row,tokens);
    side.append(row);
  }
  return tokens;
}

export function openBattleJudgments(entries,map,summarizeEffect=effect=>effect.publicLabel||''){
  if(!entries.length||!map.playing())return;
  active?.();
  const hud=create('section','judgment-map');
  hud.setAttribute('aria-label','전투 판정 연출');
  const controls=create('div','judgment-controls');
  const headline=create('p','judgment-headline');
  const sound=create('button',null,muted?'소리 켜기':'소리 끄기');
  const next=create('button',null,'다음 판정');
  const skip=create('button',null,'연출 건너뛰기');
  for(const button of [sound,next,skip])button.type='button';
  sound.onclick=()=>{muted=!muted;unlock();sound.textContent=muted?'소리 켜기':'소리 끄기';};
  skip.onclick=close;
  hud.addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();close();}});
  controls.append(headline,sound,next,skip);
  const stage=create('section','judgment-stage');
  const caption=create('p','judgment-caption');
  const description=create('p','judgment-description');
  const hitSummary=create('p','judgment-hit-summary');
  const arena=create('div','judgment-arena');
  const panels=[create('section','judgment-side judgment-left'),create('section','judgment-side judgment-right')];
  const status=create('p','judgment-status');
  status.setAttribute('aria-live','polite');
  arena.append(...panels);stage.append(caption,description,arena,status,hitSummary);hud.append(controls,stage);
  map.board.append(hud);active=close;
  let generation=0,index=0,timer,releaseWait;
  function interrupt(){
    generation++;
    clearTimeout(timer);
    releaseWait?.();
    releaseWait=null;
  }
  function close(){
    const focused=hud.contains(document.activeElement);
    interrupt();map.reset();hud.remove();
    if(active===close)active=null;
    if(focused&&map.playing())map.board.querySelector('.battle-topbar button')?.focus({preventScroll:true});
    map.board.dispatchEvent(new Event('battle-playback-end'));
    for(const id of pending.keys())requestAnimationFrame(()=>playPending(id));
  }
  next.onclick=()=>{interrupt();if(++index<entries.length)void play(generation);else close();};
  const wait=(ms,run)=>new Promise(resolve=>{
    if(run!==generation){resolve(false);return;}
    releaseWait=()=>resolve(false);
    timer=setTimeout(()=>{
      releaseWait=null;
      if(!map.playing())close();
      resolve(run===generation);
    },ms);
  });
  async function play(run){
    const entry=entries[index];
    headline.textContent='판정 '+(index+1)+' / '+entries.length;
    caption.textContent=entry.card+(entry.opposingCard?'  ×  '+entry.opposingCard:'');
    const describe=action=>action?.description||(action?.generalEffects||[]).map(effect=>summarizeEffect(effect)).filter(Boolean).join(' · ');
    description.textContent=[describe(entry.action),describe(entry.opposing)].filter(Boolean).join(' / ');
    hitSummary.textContent='';
    const actionFor=side=>side===0?entry.action:entry.opposing;
    const showHitSummary=(side,hit)=>{
      const card=actionFor(side);
      const summaries=(card?.hitEffects||[]).filter(effect=>effect.hitIndex===hit||
        !effect.hitIndex&&['hit','damage','critical','noncritical'].includes(effect.when))
        .map(effect=>summarizeEffect(effect));
      const text=[card?.hitFlavors?.[hit-1],...new Set(summaries)].filter(Boolean).join(' · ');
      hitSummary.textContent=text?hit+'타 · '+text:'';
    };
    const terms=[create('div','judgment-terms'),create('div','judgment-terms')];
    const totals=[create('strong','judgment-total'),create('strong','judgment-total')];
    const sideLabel=(text)=>create('strong','judgment-map-label',text);
    panels[0].replaceChildren(sideLabel(entry.left.name),terms[0],totals[0]);
    panels[1].replaceChildren(sideLabel(entry.right.map(unit=>unit.name).join(' · ')),terms[1],totals[1]);
    for(const [side,panel] of panels.entries()){
      const card=actionFor(side);
      if(card?.image)panel.children[0].after(cardArtImage(card.image,{className:'battle-gif-thumb',event:true}));
    }
    const clash=entry.kind==='clash';
    stage.dataset.result='';
    stage.dataset.phase='approach';
    delete stage.dataset.critical;
    status.textContent=clash?'합 준비':'행동 준비';
    await map.start(entry);
    if(run!==generation)return;
    if(!map.playing()){close();return;}
    const attacker=map.actor(entry.left);
    const defenders=entry.right.map(unit=>map.actor(unit));
    if(description.textContent&&!await wait(420,run))return;
    const last=entry.attempts.length-1;
    for(const [number,attempt] of (clash?entry.attempts:[]).entries()){
      stage.dataset.phase='roll';
      attacker.pose(clash?'clash':'ready');
      for(const defender of defenders)defender.pose(clash?'clash':'idle');
      status.textContent=clash?'합 · '+(number+1)+'회':'일방 행동';
      totals.forEach(total=>{total.textContent='';});
      const leftTokens=powerTerms(terms[0],attempt.left);
      const rightTokens=powerTerms(terms[1],attempt.right);
      const count=Math.max(leftTokens.length,rightTokens.length);
      const pace=1+number*.6;
      const delay=Math.max(40,Math.min(320/pace,2600/Math.max(1,count)));
      for(let token=0;token<count;token++){
        const group=[leftTokens[token],rightTokens[token]].filter(Boolean);
        for(const part of group)part.classList.add('revealed');
        for(const kind of new Set(group.map(part=>part.dataset.kind)))cue(kind);
        if(!await wait(delay,run))return;
      }
      for(const side of terms)side.classList.add('show-signs');
      if(count&&!await wait(Math.max(50,350/pace),run))return;
      totals[0].textContent=display(attempt.ours);
      if(clash)totals[1].textContent=display(attempt.theirs);
      for(const side of terms)side.classList.add('merged');
      if(count)cue('total');
      if(!await wait(count?Math.max(50,480/pace):35,run))return;
      stage.dataset.phase='impact';
      attacker.pose('attack');
      for(const defender of defenders)defender.pose('attack');
      map.pulse([entry.left,...entry.right],'clash');
      cue('clash');
      if(number<last)status.textContent='동점 · 다시 합';
      if(!await wait(Math.max(30,430/pace),run))return;
    }
    stage.dataset.result=entry.result;
    stage.dataset.phase='result';
    if(entry.result==='left')for(const unit of defenders)unit.pose('hurt');
    if(entry.result==='right')attacker.pose('hurt');
    if(entry.result==='broken'){
      attacker.pose('hurt');for(const unit of defenders)unit.pose('hurt');
    }
    status.textContent={left:entry.left.name+' 합 승리',right:(entry.right[0]?.name||'상대')+' 합 승리',broken:'100회 동점 · 양쪽 카드 파괴',action:'행동 완료'}[entry.result]||'';
    if(clash&&!await wait(entry.result==='broken'?1400:850,run))return;
    const passes=entry.result==='right'?[
      [1,entry.rightSteps],[0,entry.leftSteps]
    ]:[[0,entry.leftSteps]];
    const performHit=async(side,step)=>{
      stage.dataset.result='';
      stage.dataset.phase='roll';
      delete stage.dataset.critical;
      if(step.activation){
        powerTerms(terms[side],null);
        powerTerms(terms[1-side],null);
        totals.forEach((total,index)=>{total.textContent=index===side?display(step.power??0):'';});
        hitSummary.textContent='';
        for(const unit of side===0?[attacker]:defenders)unit.pose('attack');
        status.textContent='효과 발동';
        cue('total');
        return wait(1900,run);
      }
      showHitSummary(side,step.hit);
      status.textContent=step.hit+'타'+(step.repeat?' 재사용':'')+' · 위력 판정';
      totals.forEach(total=>{total.textContent='';});
      const tokens=powerTerms(terms[side],{hits:[step.terms||['fixed',step.power]]});
      powerTerms(terms[1-side],null);
      const striker=side===0?[attacker]:defenders;
      for(const unit of striker)unit.pose('ready');
      for(const token of tokens){
        token.classList.add('revealed');
        cue(token.dataset.kind);
        if(!await wait(Math.max(85,Math.min(260,2100/Math.max(1,tokens.length))),run))return false;
      }
      terms[side].classList.add('show-signs');
      if(!await wait(260,run))return false;
      terms[side].classList.add('merged');
      totals[side].textContent=display(step.power);
      if(!await wait(400,run))return false;
      const strikes=step.impacts||[];
      if(strikes.length)map.aim(side===0?entry.left:entry.right[0],strikes.map(impact=>impact.unit));
      for(const unit of striker)unit.pose('attack');
      for(const impact of strikes){
        map.actor(impact.unit).pose(impact.down?'down':impact.damage===null?'guard':'hurt');
        map.pulse([impact.unit],impact.damage===null?'guard':impact.critical?'critical':'hit');
      }
      stage.dataset.phase=side===0?'hit-left':'hit-right';
      stage.dataset.critical=String(strikes.some(impact=>impact.critical===true));
      cue(strikes.some(impact=>impact.damage!==null)?'clash':'total');
      status.textContent=step.hit+'타'+(step.repeat?' 재사용':'')+' · '+(strikes.length?
        strikes.map(({unit,damage,resource,mindDamage,critical})=>{
          const parts=[];
          if(critical!==undefined)parts.push(critical?'치명타':'일반 타격');
          if(damage)parts.push((resource==='mind'?'정신력 피해 ':'체력 피해 ')+display(damage));
          if(mindDamage)parts.push('정신력 피해 '+display(mindDamage));
          return unit.name+' '+(damage===null?'회피':parts.join(' + ')||'적중');
        }).join(' · '):'발동');
      return wait(hitSummary.textContent?1250:650,run);
    };
    if(!clash&&!entry.leftSteps?.length){
      const totals=entry.attempts[0]?.left;
      passes[0][1]=(totals?.hits||[['fixed',entry.attempts[0]?.ours??0]]).map((terms,index)=>({
        hit:index+1,power:totals?.powers?.[index]??entry.attempts[0]?.ours??0,terms,impacts:[]
      }));
    }
    for(const [side,steps] of passes){
      for(const step of steps||[])if(!await performHit(side,step))return;
    }
    await map.finish();
    if(run!==generation)return;
    if(++index<entries.length&&map.playing())await play(run);
    else close();
  }
  void play(generation);
}

export function queueBattleJudgments(battle,map,summarizeEffect){
  const previous=seenRounds.get(battle.id);
  seenRounds.set(battle.id,battle.judgmentRound??0);
  if(seenRounds.size>20)seenRounds.delete(seenRounds.keys().next().value);
  if(previous==null||previous===battle.judgmentRound||!battle.judgments?.length)return;
  const queue=pending.get(battle.id)??[];
  queue.push(()=>openBattleJudgments(battle.judgments,map,summarizeEffect));
  pending.set(battle.id,queue);
  requestAnimationFrame(()=>playPending(battle.id));
}

function playPending(battleId){
  if(active)return;
  const queue=pending.get(battleId);
  if(!queue?.length)return;
  const dialog=document.querySelector('dialog[open]');
  if(dialog){
    if(!waitingDialogs.has(dialog)){
      waitingDialogs.add(dialog);
      dialog.addEventListener('close',()=>{
        waitingDialogs.delete(dialog);
        requestAnimationFrame(()=>playPending(battleId));
      },{once:true});
    }
    return;
  }
  const show=queue.shift();
  if(!queue.length)pending.delete(battleId);
  show();
  if(queue.length)requestAnimationFrame(()=>playPending(battleId));
}
