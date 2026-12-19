import {assetPath, isRemoteMedia, serverPath} from './site-paths.js';
import {battleMusicTracks as tracks,battleMusicForEncounter,encounterMusicPriority,roomMusicPriority} from './rules.js';
const musicSource='https://raw.githubusercontent.com/MechaDDungYee/ConceptTerra/69a631b64d5854ee18cfe71f3dd9233def649a28/';
const storageKey='conceptterra.battleMusic';
const musicSettings={volume:35,muted:false,repeat:'one',shuffle:false,rate:1};
try{
  const saved=JSON.parse(localStorage.getItem(storageKey));
  if(Number.isFinite(saved?.volume))musicSettings.volume=Math.max(0,Math.min(100,saved.volume));
  if(typeof saved?.muted==='boolean')musicSettings.muted=saved.muted;
  if(['one','all','off'].includes(saved?.repeat))musicSettings.repeat=saved.repeat;
  else if(saved?.loop===false)musicSettings.repeat='off';
  if(typeof saved?.shuffle==='boolean')musicSettings.shuffle=saved.shuffle;
  if(Number.isFinite(saved?.rate))musicSettings.rate=Math.max(0.5,Math.min(2,saved.rate));
}catch{}

export function battleMusicTrack(battle,selection='auto'){
  if(battle?.phase!=='planning')return null;
  if(battle.roomMusic?.some(track=>track.id===selection)||Object.hasOwn(tracks,selection))return selection;
  if(['paperMask01','survival01'].includes(battle.encounter?.id))return null;
  const {id,name,stage}=battle.encounter??{};
  const encounterTracks=battleMusicForEncounter({id});
  if(encounterTracks.length)return encounterTracks[stage===3?2:stage===2?1:0]||encounterTracks[0];
  return Object.keys(tracks).find(key=>name===tracks[key]||battle.units?.some(unit=>unit.enemy&&unit.name===tracks[key]))??null;
}

const repeatModes=['one','all','off'];
const repeatLabels={one:'한 곡',all:'전체',off:'끄기'};
let audio,currentTrack,currentPlayback,statusField,previewTrack,held,cycle,contextTrack,baseSuppressed=false;
let previewCatalogue=[],lastBattle,lastSelection;
const cueAudio=new Map(),finishedCues=new Set();
const roomTrack=(battle,id)=>battle?.roomMusic?.find(track=>track.id===id)||previewCatalogue.find(track=>track.id===id);
const trackName=(battle,id)=>tracks[id]||roomTrack(battle,id)?.title||'커스텀 BGM';

export function battleMusicLayers(battle,selection,finished=new Set()){
  if(battle?.phase!=='planning')return {replacement:null,layers:[]};
  const sources=new Map((battle.roomMusic||[]).map(track=>[track.id,track]));
  const active=(battle.musicCues||[]).filter(cue=>sources.has(cue.track)&&!finished.has(cue.id))
    .sort((a,b)=>b.priority-a.priority||b.order-a.order);
  const base=battleMusicTrack(battle,selection);
  const priority=base?(selection==='auto'?encounterMusicPriority:roomMusicPriority):-Infinity;
  const replacement=active.find(cue=>cue.mode==='replace'&&cue.priority>=priority)||null;
  const selected=active.filter(cue=>cue===replacement||cue.mode==='mix'&&(!replacement||cue.priority>=replacement.priority));
  return {replacement,layers:selected.map(cue=>({...cue,...sources.get(cue.track),id:cue.id}))};
}

function syncCueAudio(battle,selection,playRequested){
  const present=new Set((battle?.phase==='planning'?battle.musicCues||[]:[]).map(cue=>cue.id));
  for(const id of finishedCues)if(!present.has(id))finishedCues.delete(id);
  const {replacement,layers}=battleMusicLayers(battle,selection,finishedCues);
  const active=new Set(layers.map(cue=>cue.id));
  for(const [id,entry] of cueAudio){
    if(!active.has(id)||held||previewTrack)entry.audio.pause();
    if(!present.has(id)){entry.audio.removeAttribute('src');entry.audio.load();cueAudio.delete(id);}
  }
  if(!previewTrack){
    for(const cue of layers){
      let entry=cueAudio.get(cue.id);
      if(!entry){
        const sound=new Audio();
        const source=serverPath(cue.url);
        if(isRemoteMedia(source))sound.crossOrigin='use-credentials';
        sound.src=source;
        entry={audio:sound,active:false};
        cueAudio.set(cue.id,entry);
        sound.loop=cue.end!=='trackEnd';
        const complete=()=>{
          finishedCues.add(cue.id);
          syncBattleMusic(lastBattle,lastSelection);
        };
        sound.addEventListener('loadedmetadata',()=>{
          if(!cue.startedAt||!Number.isFinite(sound.duration)||sound.duration<=0)return;
          const elapsed=Math.max(0,(Date.now()-cue.startedAt)/1000);
          if(!sound.loop&&elapsed>=sound.duration){complete();return;}
          if(elapsed>1)sound.currentTime=elapsed%sound.duration;
        },{once:true});
        sound.addEventListener('ended',complete);
        sound.addEventListener('error',()=>{
          finishedCues.add(cue.id);
          syncBattleMusic(lastBattle,lastSelection);
          updateStatus(cue.title+' · 파일을 재생할 수 없어요.');
        });
      }
      const sound=entry.audio;
      sound.volume=musicSettings.volume*cue.volume/10000;
      sound.playbackRate=musicSettings.rate;
      sound.muted=musicSettings.muted;
      if(!held&&(!entry.active||playRequested))sound.play().catch(error=>{
        if(error.name==='NotAllowedError'&&cueAudio.get(cue.id)===entry)
          updateStatus('브라우저가 자동 재생을 막았습니다. 재생 버튼을 눌러 주세요.');
      });
    }
  }
  for(const [id,entry] of cueAudio)entry.active=active.has(id)&&!previewTrack;
  return previewTrack?null:replacement;
}
function updateStatus(message){
  if(statusField?.isConnected)statusField.textContent=message;
}

function prepareCycle(keys,first,includeFirst=false){
  const available=[...new Set(keys)].filter(key=>Object.hasOwn(tracks,key));
  if(!available.length)return [];
  if(!musicSettings.shuffle){
    const index=available.indexOf(first);
    return [...available.slice(index+1),...available.slice(0,index+(includeFirst?1:0))];
  }
  const order=available.filter(key=>includeFirst||key!==first);
  for(let index=order.length-1;index>0;index--){
    const other=Math.floor(Math.random()*(index+1));
    [order[index],order[other]]=[order[other],order[index]];
  }
  if(order.length>1&&order[0]===first)order.push(order.shift());
  return order;
}

function ensureAudio(){
  if(audio)return;
  audio=new Audio();
  audio.addEventListener('ended',()=>{
    currentPlayback=null;
    if(!held&&musicSettings.repeat==='all'&&cycle){
      if(!cycle.queue.length)cycle.queue=prepareCycle(cycle.keys,currentTrack,true);
      const next=cycle.queue.shift();
      if(next){
        previewTrack=next;
        const {battle,battleMusic}=cycle.getState();
        syncBattleMusic(battle,battleMusic,true);
        return;
      }
    }
    updateStatus(trackName(lastBattle,currentTrack)+' · 재생 완료');
  });
}

function holdPlayback(mode){
  held=mode;
  currentPlayback=null;
  if(audio){
    audio.pause();
    if(mode==='stopped')audio.currentTime=0;
  }
  for(const {audio:sound} of cueAudio.values()){
    sound.pause();
    if(mode==='stopped')sound.currentTime=0;
  }
  updateStatus(mode==='stopped'?'전투 BGM 정지':'전투 BGM 일시정지');
}

export function syncBattleMusic(battle,selection,playRequested=false){
  if(battle?.id!==lastBattle?.id||selection!==lastSelection)held=null;
  lastBattle=battle;
  lastSelection=selection;
  if(playRequested)held=null;
  const automatic=battleMusicTrack(battle,selection);
  if(!playRequested&&contextTrack!==undefined&&automatic!==contextTrack){
    previewTrack=null;
    cycle=null;
  }
  contextTrack=automatic;
  const track=previewTrack||automatic;
  const replaced=syncCueAudio(battle,selection,playRequested);
  if(replaced){
    if(audio&&!audio.paused)audio.pause();
    baseSuppressed=true;
    if(!held)updateStatus(replaced.title);
    return;
  }
  if(baseSuppressed){playRequested=true;baseSuppressed=false;}
  if(!track){
    if(currentTrack){
      currentTrack=null;
      currentPlayback=null;
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
    }
    updateStatus('현재 재생할 전투 BGM이 없어요.');
    return;
  }
  ensureAudio();
  audio.volume=musicSettings.volume/100;
  audio.muted=musicSettings.muted;
  audio.loop=musicSettings.repeat==='one';
  audio.playbackRate=musicSettings.rate;
  if(track!==currentTrack){
    currentTrack=track;
    currentPlayback=null;
    const roomSource=serverPath(roomTrack(battle,track)?.url || '');
    if(isRemoteMedia(roomSource))audio.crossOrigin='use-credentials';
    else audio.removeAttribute('crossorigin');
    audio.src=roomSource||(['census','maze','flesh','scribe'].includes(track)?assetPath('/battle-music/'+track+'.mp3'):
      musicSource+encodeURIComponent('잡다한 것들')+'/'+encodeURIComponent(tracks[track]+'.m4a'));
    playRequested=true;
    updateStatus(trackName(battle,track));
  }
  if(held||!playRequested)return;
  if(audio.error)audio.load();
  const playback=audio.play();
  currentPlayback=playback;
  updateStatus(trackName(battle,track));
  playback.catch(error=>{
    if(currentPlayback!==playback)return;
    if(error.name==='NotAllowedError'){
      updateStatus('브라우저가 자동 재생을 막았습니다. 재생 버튼을 눌러 주세요.');
    }else if(error.name!=='AbortError'){
      updateStatus('BGM을 불러올 수 없습니다. 재생 버튼으로 다시 시도해 주세요.');
    }
  });
}

export function closeBattleMusicSettings(battle,selection){
  if(!cycle?.persist||musicSettings.repeat!=='all'){
    previewTrack=null;
    cycle=null;
  }
  statusField=null;
  syncBattleMusic(battle,selection);
}

export function battleMusicSettings(getState,chooseTrack,ui,uploadTrack){
  const {el,button,field,input,select}=ui;
  const content=el('div',undefined,{class:'stack'});
  const volume=input('battle-volume',musicSettings.volume,'range',{min:0,max:100});
  const level=el('output',musicSettings.volume+'%');
  const mute=input('battle-muted','1','checkbox',{checked:musicSettings.muted});
  const rate=input('battle-rate',musicSettings.rate,'range',{min:0.5,max:2,step:0.05});
  const rateLabel=el('output',musicSettings.rate.toFixed(2)+'×');
  const room=getState();
  previewCatalogue=room.roomMusic||[];
  statusField=el('p',undefined,{'aria-live':'polite'});
  const save=()=>{
    try{localStorage.setItem(storageKey,JSON.stringify(musicSettings));}catch{}
    const {battle,battleMusic}=getState();
    syncBattleMusic(battle,battleMusic);
  };
  volume.oninput=()=>{
    musicSettings.volume=Number(volume.value);
    level.textContent=volume.value+'%';
    save();
  };
  mute.onchange=()=>{musicSettings.muted=mute.checked;save();};
  rate.oninput=()=>{
    musicSettings.rate=Number(rate.value);
    rateLabel.textContent=musicSettings.rate.toFixed(2)+'×';
    save();
  };
  const repeat=button('',()=>{
    musicSettings.repeat=repeatModes[(repeatModes.indexOf(musicSettings.repeat)+1)%repeatModes.length];
    if(cycle)cycle.queue=prepareCycle(cycle.keys,currentTrack);
    else if(musicSettings.repeat==='all'&&currentTrack){
      const {canSetBattleMusic,unlockedBattleMusic=[]}=getState();
      setCycle(canSetBattleMusic?Object.keys(tracks):unlockedBattleMusic,currentTrack,true);
    }
    showControls();
    save();
  });
  const shuffle=button('',()=>{
    musicSettings.shuffle=!musicSettings.shuffle;
    if(cycle)cycle.queue=prepareCycle(cycle.keys,currentTrack);
    else if(musicSettings.repeat==='all'&&currentTrack){
      const {canSetBattleMusic,unlockedBattleMusic=[]}=getState();
      setCycle(canSetBattleMusic?Object.keys(tracks):unlockedBattleMusic,currentTrack,true);
    }
    showControls();
    save();
  });
  const showControls=()=>{
    repeat.textContent='반복 · '+repeatLabels[musicSettings.repeat];
    shuffle.textContent='셔플 · '+(musicSettings.shuffle?'켜짐':'꺼짐');
    shuffle.setAttribute('aria-pressed',String(musicSettings.shuffle));
    shuffle.title='전체 반복 모드에서 재생 순서를 섞어요.';
  };
  showControls();
  const setCycle=(keys,first,persist=false)=>{
    cycle={keys,queue:prepareCycle(keys,first),getState,persist};
  };
  if(room.canSetBattleMusic){
    const choices=()=>[['auto','전투에 맞춰 자동 선택'],...Object.entries(tracks),...(getState().roomMusic||[]).map(song=>[song.id,song.title])];
    const track=select('battle-track',choices(),room.battleMusic);
    const title=input('room-music-title','','text',{maxlength:80});
    const file=input('room-music-file','','file',{accept:'.mp3,.m4a,.ogg,.oga,.wav,audio/mpeg,audio/mp4,audio/ogg,audio/wav'});
    const upload=button('커스텀 BGM 올리기',async()=>{
      if(!file.files[0]||!title.value.trim())return;
      upload.disabled=true;
      try{
        if(!await uploadTrack(title.value.trim(),file.files[0]))return;
        previewCatalogue=getState().roomMusic||[];
        title.value='';
        file.value='';
        track.replaceChildren(...choices().map(([id,label])=>el('option',label,{value:id})));
        track.value=getState().battleMusic;
        updateStatus('업로드 완료 · 드롭다운에서 방 기본곡을 선택할 수 있어요.');
      }finally{updateUpload();}
    },true);
    const updateUpload=()=>{upload.disabled=!file.files.length||!title.value.trim();};
    file.addEventListener('change',updateUpload);
    title.addEventListener('input',updateUpload);
    updateUpload();
    content.append(field('커스텀 곡 이름',title),field('음악 파일 (15MB 이하)',file),upload);
    track.onchange=async()=>{
      previewTrack=null;
      cycle=null;
      track.disabled=true;
      try{
        const saved=await chooseTrack(track.value);
        track.value=getState().battleMusic;
        if(!saved)updateStatus('곡을 변경하지 못했어요. 다시 시도해 주세요.');
        else if(!battleMusicTrack(getState().battle,track.value)&&(Object.hasOwn(tracks,track.value)||roomTrack(getState().battle,track.value)))
          updateStatus(trackName(getState().battle,track.value)+' · 재생 버튼으로 미리 들을 수 있어요.');
      }finally{track.disabled=!getState().canSetBattleMusic;}
    };
    content.append(field('전투 BGM · 세션 공통',track));
  }
  const unlocked=room.canSetBattleMusic?Object.keys(tracks):room.unlockedBattleMusic||[];
  if(unlocked.length){
    const personal=select('unlocked-battle-track',Object.entries(tracks).filter(([key])=>unlocked.includes(key)),unlocked[0]);
    const listen=button(room.canSetBattleMusic?'선택한 곡 듣기':'해금한 곡 듣기',()=>{
      const {battle,battleMusic,canSetBattleMusic,unlockedBattleMusic=[]}=getState();
      const available=canSetBattleMusic?Object.keys(tracks):unlockedBattleMusic;
      if(!available.includes(personal.value))return;
      previewTrack=personal.value;
      setCycle(available,personal.value);
      syncBattleMusic(battle,battleMusic,true);
    });
    const stop=button('감상 종료',()=>{
      previewTrack=null;
      cycle=null;
      const {battle,battleMusic}=getState();
      syncBattleMusic(battle,battleMusic);
    });
    const controls=el('div',undefined,{class:'row'});
    controls.append(listen,stop);
    content.append(field(room.canSetBattleMusic?'전투 BGM 전체 목록':'내가 해금한 BGM',personal),controls);
  }else content.append(el('p','조우를 클리어하면 해당 BGM을 여기서 감상할 수 있어요.',{class:'notice minor'}));
  const selected=battleMusicTrack(room.battle,room.battleMusic);
  statusField.textContent=selected?trackName(room.battle,selected):'현재 재생할 전투 BGM이 없어요.';
  const play=button('전투 BGM 재생',()=>{
    const {battle,battleMusic,canSetBattleMusic,unlockedBattleMusic=[]}=getState();
    const track=battleMusicTrack(battle,battleMusic);
    if(!held||!currentTrack){
      previewTrack=canSetBattleMusic&&!track&&(Object.hasOwn(tracks,battleMusic)||roomTrack(battle,battleMusic))?battleMusic:null;
      const first=previewTrack||track;
      setCycle(canSetBattleMusic?Object.keys(tracks):unlockedBattleMusic,first,true);
    }
    syncBattleMusic(battle,battleMusic,true);
  });
  const controls=el('div',undefined,{class:'row'});
  controls.append(play,button('일시정지',()=>holdPlayback('paused')),button('정지',()=>holdPlayback('stopped')),repeat,shuffle);
  content.append(field('음악 음량',volume),level,field('음소거',mute),field('재생 배속',rate),rateLabel,controls,statusField);
  return content;
}
