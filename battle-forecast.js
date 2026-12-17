import {
  applauseAttack, applyPowerRatio, awakeningPower, battlePowerShares, battleShieldDamage, cardHitPowers,
  criticalDamagePercent, flowMathTerms, mentalPower, parsePower, powerAbilityStats, powerAdjustmentStages,
  safeBattleNumber, stackPotency, stagedPowerEffects
} from './rules.js';

const diceDistributions=new Map();
function diceSums(count,sides,limit){
  const key=[count,sides,limit].join(':');
  if(diceDistributions.has(key))return diceDistributions.get(key);
  let sums=[1];
  for(let die=0;die<count;die++){
    const next=new Array(sums.length+sides).fill(0);
    for(let sum=0;sum<sums.length;sum++){
      for(let face=1;face<=limit;face++){
        const weight=face===limit?sides-limit+1:1;
        next[sum+face]+=sums[sum]*weight/sides;
      }
    }
    sums=next;
  }
  const result=sums.flatMap((weight,sum)=>weight?[[sum,weight]]:[]);
  if(diceDistributions.size>=80)diceDistributions.delete(diceDistributions.keys().next().value);
  diceDistributions.set(key,result);
  return result;
}
const operations={
  add:(a,b)=>a+b,subtract:(a,b)=>a-b,multiply:(a,b)=>a*b,divide:(a,b)=>b?a/b:0,
  floorDivide:(a,b)=>b?Math.floor(a/b):0,min:Math.min,max:Math.max
};
function powerValue(node,base,unit,target,round,adjustments){
  if(!node||node.type==='powerBase')return base;
  if(node.type==='number')return node.value;
  if(node.type==='percent')return node.value/100;
  if(node.type==='abilityValue'||node.type==='powerCoefficient'){
    const {stat}=node;
    const value=stat==='hp'?unit.hp:stat==='mind'?unit.mind:unit.stats?.[powerAbilityStats.indexOf(stat)]??50;
    const key='coefficient:'+stat;
    return node.type==='abilityValue'?value:(value||0)*(node.rate+(adjustments[key]||0))*(100+(adjustments[key+'Percent']||0))/10000;
  }
  if(node.type==='stackValue'){
    const owner=node.subject==='self'?unit:target;
    return node.metric==='power'?(owner?stackPotency(owner,node.tag):0):owner?.stacks?.[node.tag]||0;
  }
  if(node.type==='stat'){
    return {round,selfHp:unit.hp,selfMaxHp:unit.maxHp,selfLostHp:unit.maxHp-unit.hp,selfMind:unit.mind,
      selfShield:unit.shield,selfHand:unit.hand?.length,selfActions:unit.actionLimit,
      targetHp:target?.hp,targetMaxHp:target?.maxHp,targetLostHp:target&&target.maxHp-target.hp,
      targetMind:target?.mind,targetShield:target?.shield,targetActions:target?.actionLimit}[node.stat];
  }
  if(node.type==='math'&&Object.hasOwn(operations,node.op)){
    return flowMathTerms(node).map(term=>powerValue(term,base,unit,target,round,adjustments)).reduce((value,term)=>operations[node.op](value,term));
  }
  return undefined;
}
function knownAdjustments(card,unit,target,round,clash){
  const action={},status={};
  const add=(group,key,value)=>{group[key]=(group[key]||0)+value;};
  const eligible=rule=>(!rule.role||rule.role==='any'||rule.role===card.role)&&
    (!rule.check||rule.check==='any'||(rule.check==='clash')===clash);
  for(const rule of unit.powerAdjustments||[]){
    if(rule.start<=round&&(rule.through===null||rule.through>=round)&&eligible(rule))add(status,rule.stage,rule.amount);
  }
  const stages=new Set(stagedPowerEffects);
  for(const effect of card.effects||[]){
    if(effect.to!=='self'||effect.condition||effect.flow?.length||effect.delayWhen||effect.limit||effect.scaleCost||
      effect.scaleResource||effect.scaleDiscard||effect.publicLabel||effect.gmOnly)continue;
    const {kind,when}=effect;
    const roll=when==='roll'&&(effect.hitIndex?parsePower(cardHitPowers(card)[effect.hitIndex-1])?.count:cardHitPowers(card).some(formula=>parsePower(formula)?.count));
    const beforePower=['base','use','always'].includes(when)||when===(clash?'clash':'unopposed')||roll;
    if(!beforePower&&when!=='battleStart')continue;
    const amount=effect.amountExpr?powerValue(effect.amountExpr,0,unit,target,round,status):effect.amount;
    if(!Number.isFinite(amount))continue;
    const percent=effect.amountMode==='percent'&&!effect.ratioBasis;
    if(Object.hasOwn(powerAdjustmentStages,kind)&&eligible({role:effect.powerCardRole,check:effect.powerCheck})&&
      (!effect.powerDelay||effect.powerMode==='action')){
      const stage=kind==='modifyCoefficientPower'?'coefficient:'+effect.powerStat:powerAdjustmentStages[kind];
      add(status,stage+(percent?'Percent':''),amount);
    }else if(beforePower&&(stages.has(kind)||kind==='power'||kind==='outgoingShieldDamage'))add(action,kind+(percent?'Percent':''),amount);
    else if(kind==='hitClashBonus'||kind==='hitDiceBonus'||kind==='hitDamageBonus')add(action,kind,amount);
  }
  return {action,status};
}
function hitDamage(card,unit,target,hits,round,adjustments,upper){
  const {hitDamageBonus=0,outgoingShieldDamage:shieldFixed=0,outgoingShieldDamagePercent:shieldPercent=0}=adjustments;
  const type=card.baseDamageType||'hp';
  const hp=!type.toLowerCase().endsWith('mind'),mind=type==='both'||!hp;
  if(card.support||card.target==='self'||['defense','guard','evade'].includes(card.role)||card.noAttackDamage)
    return {hp:0,mind:0};
  const fixed=type.startsWith('fixed')||type.startsWith('piercingFixed');
  const piercing=type.startsWith('piercing');
  let shield=target?.shield||0,reduce=target?.reduce||0;
  const receive=amount=>{
    if(piercing)return amount;
    const {loss,blocked}=battleShieldDamage(amount,shield,amount>0?(unit.outgoingShieldDamage||0)+shieldFixed:0,
      (unit.outgoingShieldDamagePercent||0)+shieldPercent);
    shield-=loss;
    return amount-blocked;
  };
  const result={hp:0,mind:0};
  const knownCritChance=(unit.combat?.critChance||0)+(unit.critChance||0)+(unit.critStacks||0)*5+
    (unit.stacks?Math.min(100,stackPotency(unit,'집중')):0);
  const critDamage=criticalDamagePercent((unit.combat?.critDamageBonus||0)+(unit.critMultiplier||0)+(unit.stacks?.강타||0));
  let guaranteedCrits=unit.critCharges||0;
  for(const hit of hits){
    const crit=hit>0&&card.id!=='conceptBlindJudge'&&(guaranteedCrits>0||knownCritChance>=(upper?1:100));
    if(crit&&guaranteedCrits>0)guaranteedCrits--;
    const damagePower=Math.floor(hit*(crit?critDamage:100)/100)+(unit.inkBuff?.includes('magenta')?3:0);
    const power=applyPowerRatio(damagePower,hitDamageBonus);
    if(mind&&!target?.collapsed){
      const resistance=fixed?0:Math.min(100,(target?.combat?.mindGuard||0)+
        (target?.mindStatuses?.mindGuard?.through>=round?target.mindStatuses.mindGuard.amount:0));
      result.mind+=receive(Math.max(0,Math.floor(Math.floor(power*(type==='both'?card.mindDamagePercent??100:100)/100)*(100-resistance)/100)));
    }
    const damage=hp?Math.floor(power*(type==='both'?card.hpDamagePercent??100:100)/100):0;
    if(damage>0){
      const hostile=target&&unit.enemy!==target.enemy;
      const fixedBonus=hostile&&!fixed?(unit.outgoingDamage||0)+(target.incomingDamage||0)+
        (target.boss??(target.enemy&&target.id==='enemy')?unit.bossOutgoingDamage||0:0)+
        (unit.boss??(unit.enemy&&unit.id==='enemy')?target.bossIncomingDamage||0:0):0;
      const ratio=hostile&&!fixed?(unit.outgoingDamagePercent||0)+(target.incomingDamagePercent||0):0;
      result.hp+=receive(applyPowerRatio(Math.max(0,damage+fixedBonus-(fixed?0:reduce)),ratio));
      if(!fixed)reduce=0;
    }
  }
  if(target){
    result.hp=Math.min(target.hp,result.hp);
    if(typeof target.mind==='number')result.mind=Math.min(target.mind,result.mind);
  }
  return result;
}
function sampledSums(hits){
  const samples=4096;
  let seed=197543;
  const uniform=()=>{
    seed=(Math.imul(1664525,seed)+1013904223)>>>0;
    return seed/4294967296;
  };
  const draws=hits.map(hit=>{
    let cumulative=0;
    const values=[...hit].map(([value,weight])=>({value,limit:cumulative+=weight}));
    return ()=>{
      const point=uniform()*cumulative;
      let first=0,last=values.length-1;
      while(first<last){
        const mid=(first+last)>>1;
        if(point<values[mid].limit)last=mid;
        else first=mid+1;
      }
      return values[first].value;
    };
  });
  const sums=new Map();
  for(let i=0;i<samples;i++){
    const sum=draws.reduce((total,draw)=>total+draw(),0);
    sums.set(sum,(sums.get(sum)||0)+1/samples);
  }
  return sums;
}
function combineSums(hits){
  let sums=new Map([[0,1]]);
  for(const hit of hits){
    const next=new Map();
    if(sums.size*hit.size>3000000)return null;
    for(const [current,weight] of sums)for(const [value,chance] of hit){
      const total=current+value;
      next.set(total,(next.get(total)||0)+weight*chance);
    }
    sums=next;
  }
  return sums;
}
export function forecastAction(card,unit,target,{round=1,clash=false,intercept=false,distribution=false}={}){
  if(!card||!unit)return null;
  const formulas=cardHitPowers(card).map(parsePower);
  if(formulas.some(formula=>!formula))return null;
  const {action,status}=knownAdjustments(card,unit,target,round,clash);
  const applause=applauseAttack(card);
  if(unit.inkBuff?.includes('magenta')&&!['self','tile'].includes(card.target))formulas.push(formulas.at(-1));
  const modifier=(unit.enemy?0:mentalPower(unit.mind??50))+(unit.awakening?awakeningPower:0)+
    (applause?(unit.combat?.attackPower||0)+2*(unit.stacks?.['수억의 박수']||0):0)+(unit.stacks?.['붉은 소양감']||0)+
    (unit.nextPower||0)+(clash?unit.clashMemory||0:0)+(action.power||0)+(status.power||0);
  const percent=(unit.nextPowerPercent||0)+(action.powerPercent||0)+(status.powerPercent||0);
  const stages=Object.fromEntries(stagedPowerEffects.flatMap(kind=>[kind,kind+'Percent'])
    .map(key=>[key,(unit.nextPowerStages?.[key]||0)+(action[key]||0)+(status[key]||0)]));
  const lock=unit.diceLock;
  const fixed=lock&&(lock.through===null||lock.through>=round)?lock.face:0;
  const options=formulas.map(({count,sides,bonus},index)=>{
    const limit=target?.guestRim>=round?Math.max(1,Math.floor(sides/2)):sides;
    const faces=fixed?[[count*Math.min(fixed,sides),1]]:diceSums(count,sides,limit);
    const expr=card.hitPowerExpressions?.[Math.min(index,card.hitPowerExpressions.length-1)];
    const outputs=new Map();
    for(const [sum,probability] of faces){
      const dice=count?applyPowerRatio(sum+(fixed?0:count*(action.hitDiceBonus||0))+(status.dicePower||0),status.dicePowerPercent||0):0;
      const base=bonus+dice;
      const calculated=powerValue(expr,base,unit,target,round,status);
      if(!Number.isFinite(calculated))return null;
      const value=safeBattleNumber(calculated);
      outputs.set(value,(outputs.get(value)||0)+probability);
    }
    return outputs;
  });
  if(options.some(value=>!value))return null;
  const low=options.map(hit=>Math.min(...hit.keys())),high=options.map(hit=>Math.max(...hit.keys()));
  const shares=hits=>battlePowerShares(hits,modifier,percent,stages);
  const lowHits=shares(low),highHits=shares(high);
  const penalty=clash&&unit.judgmentMark&&target?.enemy&&!intercept?6:0;
  const clashBonus=clash?(action.hitClashBonus||0)*options.length:0;
  const total=hits=>Math.max(0,hits.reduce((sum,value)=>sum+value,0)+clashBonus-penalty);
  const lowPower=total(lowHits),highPower=total(highHits);
  const minDamage=hitDamage(card,unit,target,lowHits,round,action);
  const maxDamage=hitDamage(card,unit,target,highHits,round,action,true);
  let outcomes;
  if(distribution){
    const hits=options.length>1?options.map(hit=>{
      const sums=new Map(hit);
      for(const [value,weight] of hit){
        if(value>=0)continue;
        sums.set(0,(sums.get(0)||0)+weight);
        sums.delete(value);
      }
      return sums;
    }):options;
    const sums=combineSums(hits)||sampledSums(hits);
    if(sums){
      outcomes=new Map();
      for(const [sum,weight] of sums){
        const power=total(shares([sum]));
        outcomes.set(power,(outcomes.get(power)||0)+weight);
      }
    }
  }
  return {power:[Math.min(lowPower,highPower),Math.max(lowPower,highPower)],
    hp:[Math.min(minDamage.hp,maxDamage.hp),Math.max(minDamage.hp,maxDamage.hp)],
    mind:[Math.min(minDamage.mind,maxDamage.mind),Math.max(minDamage.mind,maxDamage.mind)],outcomes};
}
export function forecastWin(left,right){
  if(!left||!right)return null;
  const opponent=[...right].sort(([a],[b])=>a-b);
  let lower=0,index=0,win=0,tie=0;
  for(const [power,weight] of [...left].sort(([a],[b])=>a-b)){
    while(index<opponent.length&&opponent[index][0]<power)lower+=opponent[index++][1];
    win+=weight*lower;
    if(opponent[index]?.[0]===power)tie+=weight*opponent[index][1];
  }
  // An unresolved tie repeats, up to the combat engine's hundredth judgment.
  return tie>=1-1e-12?0:Math.max(0,Math.min(1,win*(1-tie**100)/(1-tie)));
}

export function forecastScrollPosition(elapsed,distance,speed){
  if(distance<=0||speed<=0)return 0;
  const delay=1400,pause=1800;
  const travel=distance*1000/speed;
  const progress=elapsed%(delay+travel+pause)-delay;
  return Math.max(0,Math.min(distance,progress*speed/1000));
}
