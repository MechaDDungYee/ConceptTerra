import {assetPath, homePath, isRemoteMedia, isStudio as studio, roomCode as code, roomPath, serverFetch, serverPath} from './site-paths.js';
import {cardArtImage,cardGifMode,cardGifModes,isCardGifFile,playCardGif,setCardGifMode,validateCardGif} from './card-gif.js';
import {cardGifPath,maxCardGifBytes,maxCardGifMB} from './rules.js';
import {forecastAction,forecastWin,forecastScrollPosition} from './battle-forecast.js';
import {maxRoomMusicBytes,battleMusicCueModes,battleMusicCueEnds} from './rules.js';
import {delayedEffectPhases,delayedEffectAnchors,maxEffectDelayRounds} from './rules.js';
import {bossConditionLabels} from './rules.js';
import {cardUsesAuxiliaryHand} from './rules.js';
import {currentUnitStats,unitStatPercentBases} from './rules.js';
import {vanishCardZones} from './rules.js';
import {maxBattleNumber,scalableDamageEffects} from './rules.js';
import {conceptToolSelectors} from './rules.js';
import {discardOrders,discardPositions,discardCountModes} from './rules.js';
import {keywordGainConditions,keywordGainModes,keywordGainRecipients,describeKeywordGain} from './rules.js';
import {openBattleJudgments,queueBattleJudgments} from './battle-judgment.js';
import {battleCinematic} from './battle-cinematic.js';
import {attachCardPreviewResize,positionKeywordHelp} from './card-preview-layout.js';
import {battleMusicSettings,closeBattleMusicSettings,syncBattleMusic} from './battle-music.js';
import {blockWorkspace,describeFlow,describeValue,describeTest,upgradeTest,damageRecordEditor,combatScanEditor,describeCombatScan,describeDamageRecord} from './blocks.js';
import {bindBattleBoardControls} from './battle-camera.js';
import {dialoguePages} from './dialogue-text.js';
import {accountPanel,invalidateAccountCharacters} from './account.js';
import {jsonSyntaxMessage,jsonDiagnosticLines} from './authoring-json.js';
import {bindFileDrop} from './file-drop.js';
import {conceptToolFileFormat,effectiveCardCost} from './rules.js';
import {blockStackDefaults,passiveCombatEvents,evadeTimings,normalizeDamageTiming,pendingDamageResources,pendingDamageTypes,damageFilterTimings,normalizeStackGrantAdjustment,normalizeStackTransfer,stackGrantAdjustModes,stackGrantSources,stackGrantRecipients,keywordTriggerTimings,keywordTriggerTargets,maxKeywordTriggers,actionPreparationEffects} from './rules.js';
import {cardBodyKeywordTraits,cardKeywordPattern,encounterKeywordTraits,explainCardEffect,splitEffectClauses} from './effect-help.js';
import {cardTransferZones,cardTransferModes,cardTransferPositions,cardTransferRecipients,cardSelectionZones,cardSelectionOrders,cardSelectionFilters,autoCardTargets,autoCardCosts,cardTagRules,criticalDamagePercent,parseCardTags} from './rules.js';
import {unitEffectKinds,unitStatOptions,unitStatModes,splitHealthModes,unitSummonPatterns,unitSummonSides,unitSummonTargets,unitSuspensionModes,unitDamageDirections,unitDamageFilters,unitOverflowModes,unitHealCeilingModes,powerAbilityStats,cardBaseDamageTypes,effectDistanceOrigins,distanceRecipients,rangeEffectRecipients,randomEffectRecipients,effectRecipientRanges,effectNumberBounds,attackRuleOptions,cardTargetFactions,incomingDamageTriggers,normalizeIncomingDamage} from './rules.js';
import {autoCardTargetSides,autoCardTargetFallbacks} from './rules.js';
import {maxMathParts,powerCoefficientStats,cardCoefficientHits,cardCoefficientRateModes,cardChangeTargets,cardChangeScopes,cardChangeFlags,cardChangeRangeModes,powerAdjustmentStages,powerAdjustmentLabels,powerAdjustmentModes,powerAdjustmentChecks,powerAdjustmentStacking} from './rules.js';
import {mindDiscountModes,mindDiscountScopes} from './rules.js';
import {battleVisualLimits,displacementOrigins,stackClassification} from './rules.js';
import {projectBattleCard,spendBattleCardChanges,gridCanAimTile,gridSize,gridValid,gridTileGroups,gridPoint,gridPaths,gridTravelCost,gridLineOfSight,gridCardInRange,gridCardHasReach,gridCardRangeLabel,gridTargetLimit,gridSplashTargets,gridShapeAt,rangeShapes,maxRangeX,maxRangeY,customRangeRadius,maxRangeRadius,gridRangeAt,collapseTargets,gridRandomTarget} from './grid.js';
import {statNames,statCheckValue,stackClasses,combatScanConditions,damageMemoryModes,maxDamageMemoryName,instantMoveModes,instantMoveDirections,instantMoveOffsets,instantMoveAnchors,instantMoveOrders,instantMoveStackTests,instantMoveStackMetrics,maxStandingImageBytes,keywordOwnedZones,keywordScanModes,stackScanScopes,maxConceptTools,stackGainLimits,stackGainLimitMax,durationPolicies,durationPolicyKinds,maxDurationCap,shieldGrantEffects,shieldStackModes,locationTagGroups,characterCombatStats,lifeStealDamageTypes,lifeStealVictims,lifeStealHealers,lifeStealDamageResources,lifeStealBases,lifeStealShieldModes,lifeStealRecoveryResources,shieldConversionOutputs,damageConversionFormulaModes,damageConversionUnits,stackRatioBases,stackRatioEffects,conceptStacks,basicStacks,planningTimings,cardZoneTimings,zoneCardFilters,zoneOwnerFilters,legacyCriticalStackEffects,heldStackEffectKinds,hitTargetModes,legacyHitEvents,maxStackNameLength,effectStackNames,effectCardReferences,replacementConditions,maxPassives,maxPassiveEffects,passiveRoundTimings,baseActions,maxActions,statuses,effects,newEffects,effectSettings,temptationLimit,temptationStrain,mentalCrisisThreshold,awakeningPower,crisisRecovery,signedEffects,percentageDefaults,ratioEffects,effectRatioBases,configurableRatioEffects,maxStatusRounds,healthBases,healthRatioEffects,maxDeferralRounds,applyPowerRatio,effectRecipients,diceConditions,diceConditionTimings,maxDiceTotal,effectConditions,flagConditions,maxStatusStacks,maxStackPotency,stackPotency,maxCollectiveStackConsume,stackGrantEffects,stackConsumeAmounts,stackConsumeScopes,stackConsumePriorities,taggedEffects,unnumberedEffects,discardCosts,resourceCosts,resourceScales,teamEffects,copyEffects,stagedPowerEffects,stagedPowerTimings,amplifyHitTargets,effectLimitPeriods,maxEffectActivations,timings,maxCardHits,hitEffectTimings,cardHitPowers,maxOverloadCost,defaultOverloadCost,roles,cardStates,crisisRounds,crisisVows,crisisVowRules,artForms,artPoses,artPoseLabel,cardUsable,deckSize,deckCopyLimit,cardFileFormat,passiveFileFormat,stackFileFormat,characterFileFormat,maxCardFileBytes,mentalPower,parsePower} from './rules.js';
const panel=document.querySelector('#panel'), errors=document.querySelector('#error'), feedback=document.querySelector('#feedback');
const endpoint=studio?'/api/studio':'/api/rooms/'+code+'/game';
document.querySelector('#back').href=studio?homePath:roomPath(code);
if(studio){
  document.querySelector('#back').textContent='← 로비로';
  document.querySelector('[data-tab="battle"]').remove();
  document.querySelector('[data-tab="dialogue"]').remove();
  document.querySelector('.game-title h1').textContent='개인 제작실';
  document.querySelector('.game-title .tag').textContent='CONCEPTTERRA / STUDIO';
  document.title='개인 제작실 · 콘셉트테라 TRPG';
}
const countryNames=['중앙국',...Array.from({length:9},(_,i)=>'제'+(i+1)+'국')];
const evadeHelp='첫 적 타격에 회피 위력을 굴려요. 타격 위력 이상이면 피하고 같은 회피 위력으로 다음 타격에 대응해요. 실패하거나 라운드가 끝나면 회피가 종료돼요.';
const counterHelp='이번 라운드에 적의 공격을 맞고 살아남으면, 사거리 안의 공격자에게 1회 반격해요.';
const coverHelp='사용 시 원호 방어 +1. 맵에서 아군 한 명을 지정하거나, 대상을 비워 자동 엄호로 확정할 수 있어요.';
let state,tab=studio?'character':'battle', busy=false, edit=null, passiveEdit=null, draftDirty=false, battleDraft=null;
const libraryFilters={values:{},effects:new Set(),stacks:new Set()};
const turnActions=new Set(['plan','unplan','instantMove','confirmDiscard','round']);
const battleTurn=battle=>battle&&[battle.id,battle.round,battle.phase,!!battle.discardPhase,!!battle.postAttackMovement].join(':');
let displayedBattleTurn;
const quickTurnActions=new Set(['plan','confirmDiscard','round']);

function canRetryTurn(action,previous,next){
  const before=previous.battle,after=next.battle;
  if(!after||before?.id!==after.id||battleTurn(before)!==battleTurn(after))return false;
  if(action==='confirmDiscard')return after.discardPhase?.canConfirm;
  if(action==='plan')return after.units.some(unit=>unit.id===next.me&&!unit.ready);
  return before.judgmentRound===after.judgmentRound&&!after.awaiting?.length&&
    !after.discardPhase?.awaiting.length&&!after.instantMoveAwaiting?.length;
}

function battleSubmitButton(label,pending,action,payload=()=>({})){
  const control=button(label,async()=>{
    if(busy||control.disabled)return;
    control.disabled=true;
    control.textContent=pending;
    control.setAttribute('aria-busy','true');
    try{await send(action,payload());}
    finally{
      control.removeAttribute('aria-busy');
      control.textContent=label;
      control.disabled=false;
    }
  },true);
  return control;
}

function el(tag,value,attrs={}){
  const node=document.createElement(tag);
  if(value!==undefined)node.textContent=value;
  if(tag==='img'&&isRemoteMedia(attrs.src))node.crossOrigin='use-credentials';
  for(const [k,v] of Object.entries(attrs)){if(v!==undefined&&v!==false)node.setAttribute(k,v===true?'':v);}
  return node;
}
function group(...children){const x=el('div',undefined,{class:'grid'});x.append(...children);return x;}
function section(title,...items){const x=el('section',undefined,{class:'card stack'});x.append(el('h2',title),...items);return x;}
const flavorText=t=>el('p',t,{class:'flavor-text'});
const note=t=>el('p',t,{class:'notice minor'});
const button=(text,action,primary=false)=>{const x=el('button',text,{type:'button',class:primary?'primary':''});x.onclick=action;return x;};
function input(name,value='',type='text',attrs={}){return el('input',undefined,{name,value,type,...attrs});}
function select(name,options,value){const x=el('select',undefined,{name});for(const [id,label] of options)x.append(el('option',label,{value:id}));x.value=String(value??'');return x;}
const opts=items=>items.map(x=>[x,x]);
function fileDropField(target,file){
  target.classList.add('file-drop-field');
  target.append(el('span','또는 파일을 여기에 끌어놓기',{class:'file-drop-hint','aria-hidden':'true'}));
  bindFileDrop(target,file,message=>{errors.textContent=message;});
  return target;
}
function field(label,control,cls){
  const x=el('label',label,{class:cls});
  x.append(control);
  return control.type==='file'?fileDropField(x,control):x;
}
function area(name,value,max){const x=el('textarea',value,{name,rows:2,maxlength:max});return x;}
function formFor(action,read){
  const form=el('form',undefined,{class:'game-form'});
  form.onsubmit=async event=>{
    if(event.defaultPrevented)return;
    event.preventDefault();
    if(busy)return;
    const data=new FormData(form);
    await send(action,()=>read(form,data));
  };
  if(Object.hasOwn(saveMessages,action))form.addEventListener('invalid',event=>{
    const control=event.target;
    const label=control.labels?.[0]?.firstChild?.textContent.trim()||control.getAttribute('aria-label');
    showSaveStatus('error',(label?label+' · ':'')+control.validationMessage);
  },true);
  form.addEventListener('input',()=>{draftDirty=true;});
  return form;
}
function submit(text){return el('button',text,{class:'primary'});}
let cachedCatalogue;
function restoreCatalogue(data, previous){
  if(!data?.catalogueKey)return data;
  if(data.defaults&&data.conceptCardReference){
    cachedCatalogue={key:data.catalogueKey,cards:data.defaults.slice(0,data.baseCatalogueSize),reference:data.conceptCardReference};
  }else if(previous?.key===data.catalogueKey&&Array.isArray(data.additionalDefaults)){
    data.defaults=data.additionalDefaults.length?[...previous.cards,...data.additionalDefaults]:previous.cards;
    data.conceptCardReference=previous.reference;
  }
  delete data.catalogueKey;
  delete data.additionalDefaults;
  delete data.baseCatalogueSize;
  return data;
}
async function request(body, battleRevision){
  if(body?.portraitFile){
    const {portraitFile,...fields}=body;
    if(portraitFile.size>maxStandingImageBytes)throw new Error('스탠딩 이미지는 파일당 50MB까지 올릴 수 있어요.');
    const params=new URLSearchParams({portrait:'1',size:String(portraitFile.size),...fields});
    const response=await serverFetch(endpoint+'?'+params,{method:'POST',body:portraitFile});
    const data=await response.json().catch(()=>null);
    if(response.ok&&!data)throw new Error('서버에서 저장 결과를 확인할 수 없어요.');
    if(!response.ok)throw Object.assign(new Error(data?.error||'스탠딩 업로드에 실패했어요.'),{status:response.status});
    return data;
  }
  if(body?.musicFile){
    const {musicFile,...fields}=body;
    if(musicFile.size>maxRoomMusicBytes)throw new Error('음악 파일은 15MB 이하로 올려 주세요.');
    const params=new URLSearchParams({musicUpload:'1',size:String(musicFile.size),...fields});
    const response=await serverFetch(endpoint+'?'+params,{method:'POST',body:musicFile});
    const data=await response.json().catch(()=>null);
    if(!response.ok||!data)throw Object.assign(new Error(data?.error||'음악 파일을 저장하지 못했어요.'),{status:response.status});
    return data;
  }
  const large=['art','dialogueEnemyArt','cardImport','stackImport','passiveImport','conceptToolImport','characterImport','importSave'].includes(body?.action)||
    (body?.action==='start'&&body.mode==='custom'&&body.visuals);
  const previousCatalogue=cachedCatalogue;
  const params=new URLSearchParams();
  if(battleRevision!==undefined)params.set('battleRevision',battleRevision);
  if(large)params.set('import','1');
  if(previousCatalogue)params.set('catalogue',previousCatalogue.key);
  const r=await serverFetch(endpoint+(params.size?'?'+params:''),body===undefined?{}:{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
  if(battleRevision!==undefined&&r.status===204)return null;
  const data=await r.json().catch(()=>null);
  if(r.ok&&!data)throw new Error('서버 응답을 확인할 수 없어요.');
  if(!r.ok)throw Object.assign(new Error(data?.error||'세션 연결을 확인하세요.'),{status:r.status,importDiagnostics:data?.importDiagnostics});
  return restoreCatalogue(data,previousCatalogue);
}
let feedbackTimer;
function showFeedback(message=''){
  clearTimeout(feedbackTimer);
  feedback.textContent=message;
  if(message)feedbackTimer=setTimeout(()=>{feedback.textContent='';},2500);
}
const saveMessages={
  profile:'캐릭터 시트를 저장했어요.',
  characterAccountSave:'계정에 캐릭터를 저장했어요.',
  characterAccountClone:'복제한 캐릭터를 계정에 저장했어요.',
  art:'캐릭터 일러스트를 저장했어요.',
  dialogueEnemyArt:'적 스탠딩을 저장했어요.',
  card:'카드 보관함에 저장했어요.',
  cardClone:'카드 사본을 저장했어요.',
  cardTake:'공유 카드를 보관함에 가져왔어요.',
  deck:'전투 덱을 저장했어요.',
  trainDeckRequest:'덱 변경 요청을 보냈어요. GM 승인 대기 중이에요.',
  trainDeckReview:'덱 변경 요청의 처리 결과를 저장했어요.',
  passive:'패시브를 저장했어요.',
  passiveClone:'패시브 사본을 저장했어요.',
  passiveTake:'공유 패시브를 가져왔어요.',
  passiveToggle:'패시브 장착 상태를 저장했어요.',
  conceptTool:'개념 도구를 저장했어요.',
  conceptToolToggle:'개념 도구 장착 상태를 저장했어요.',
  stackCreate:'중첩을 저장했어요.',
  stackEdit:'중첩 효과를 저장했어요.',
  saveSlot:'캠페인 진행을 저장했어요.',
  importSave:'캠페인 진행을 불러와 저장했어요.',
  loopCheckpoint:'열차 책갈피를 저장했어요.',
  battleMusic:'전투 음악 설정을 저장했어요.',
  battleMusicUpload:'방에 커스텀 BGM을 저장했어요.',
  cardImport:'카드를 보관함에 가져왔어요.',
  characterImport:'캐릭터를 가져왔어요.',
  characterSheetReset:'새 캐릭터 시트를 열었어요.',
  passiveImport:'패시브를 가져왔어요.',
  conceptToolImport:'개념 도구를 가져왔어요.',
  stackImport:'중첩을 보관함에 가져왔어요.',
  requestEdit:'GM에게 변경 적용을 요청했어요.',
  reviewEdit:'GM 요청의 처리 결과를 저장했어요.'
};
const saveStatus=document.querySelector('#save-status');
let saveStatusTimer;
function showSaveStatus(phase,message){
  clearTimeout(saveStatusTimer);
  // A fixed notification also works when the browser cannot open a popover.
  document.body.append(saveStatus);
  saveStatus.hidden=false;
  if(typeof saveStatus.showPopover==='function'){
    saveStatus.setAttribute('popover','manual');
    try{saveStatus.showPopover();}
    catch{saveStatus.removeAttribute('popover');}
  }
  if(!saveStatus.hasAttribute('popover')){
    const dialogs=document.querySelectorAll('dialog[open]');
    dialogs[dialogs.length-1]?.append(saveStatus);
  }
  saveStatus.dataset.phase=phase;
  saveStatus.textContent=message;
  if(phase!=='pending')saveStatusTimer=setTimeout(()=>{
    saveStatus.removeAttribute('popover');
    saveStatus.hidden=true;
    saveStatus.textContent='';
    document.body.append(saveStatus);
  },phase==='error'?10000:6500);
}
async function send(action,payload={},reportImport=false){
  if(busy)return;
  if(tab==='battle'&&turnActions.has(action)&&displayedBattleTurn!==battleTurn(state.battle)){
    showFeedback('전투가 진행됐어요. 열린 창을 닫고 새 라운드나 페이즈를 확인해 주세요.');
    flushRemoteRender();
    return;
  }
  busy=true;errors.textContent='';showFeedback();
  const saved=saveMessages[action];
  let saveResult;
  try{
    if(saved)showSaveStatus('pending','저장 중…');
    else if(turnActions.has(action))showFeedback('행동을 반영하고 있어요…');
    if(typeof payload==='function')payload=await payload();
    const releasedUnit=action==='unplan'?state.battle?.units.find(u=>u.id===state.me):null;
    const released=releasedUnit?.plan;
    const submitAction=()=>request({action,revision:state.revision,collectionRevision:state.collectionRevision,...payload});
    const beforeSubmit=state;
    try{state=await submitAction();}
    catch(error){
      const turn=quickTurnActions.has(action);
      if(error.status!==409||!turn&&!['dialogue','battleMusic','dialogueCheckCreate','dialogueCheckAttempt','dialogueCheckClose','dialogueSceneStart','storyTunnel','trainPurchase','trainDeckRequest','trainDeckReview','requestEdit','reviewEdit','storyPublish','storyChoice','grantReward'].includes(action))throw error;
      state=await request();
      if(turn&&!canRetryTurn(action,beforeSubmit,state)){
        applyRemoteState(beforeSubmit);
        showFeedback('전투 상황이 바뀌었어요. 현재 상태를 확인해 주세요.');
        return;
      }
      state=await submitAction();
    }
    if(['characterAccountSave','characterAccountDelete','characterAccountClone'].includes(action))invalidateAccountCharacters();
    if(saved){
      const message=action==='art'&&payload.image===''?'일러스트를 삭제했어요.':saved;
      saveResult=['success',state.importDiagnostics?.length?message+' 가져오기 결과를 확인하세요.':message];
    }
    if(['stackCreate','stackEdit','stackImport'].includes(action)){
      updateStackControls();
      return reportImport?state:true;
    }
    if(action==='card'||action==='cardDelete'&&payload.id===edit)edit=null;
    if(action==='cardClone')edit=state.editedCardId;
    if(action==='characterSheetReset'){
      passiveEdit=conceptToolEdit=null;
      artForm='normal';artPose='idle';
      for(const kind of ['character','passive','conceptTool','stack']){
        characterJsonDrafts.delete(kind);
        authoringReports.delete(kind);
      }
    }
    if(['characterImport','characterAccountSelect'].includes(action)){
      const slots=state.profile.artSlots||[];
      [artForm,artPose]=(slots.includes('normal.idle')?'normal.idle':slots[0]||'normal.idle').split('.');
    }
    if(['conceptTool','conceptToolDelete','characterImport','characterAccountSelect'].includes(action))conceptToolEdit=null;
    if(['passive','passiveDelete','passiveTake','passiveClone','passiveImport','characterImport','characterAccountSelect'].includes(action))passiveEdit=null;

    if(['plan','start','storyContinue','round','reset','loadSlot','importSave','loopRevert'].includes(action))battleDraft=null;
    if(action==='switchActor')battleDraft=null;
    if(released)battleDraft={...released,key:state.battle.round+':'+state.me+(releasedUnit.collapsed?':collapsed':releasedUnit.zero==='crisis'?':crisis':''),card:released.card||''};
    if(action==='dialogue'&&tab==='battle'&&battleDialogue?.root.isConnected){battleDialoguePanel();syncBattleSpeech();paperVisuals();}
    else{
      if(action!=='dialogue')draftDirty=false;
      render();
    }
    if(action==='cardClone')panel.querySelector('input[name="name"]')?.focus();
    if(!saved)showFeedback({plan:'행동을 확정했어요.',unplan:'행동을 수정할 수 있어요.',cardDelete:'카드를 삭제했어요.',cardShare:'이 방에 카드를 공유했어요.',cardUnshare:'공유를 해제했어요.',passiveShare:'패시브를 공유했어요.',passiveUnshare:'패시브 공유를 해제했어요.',
      dialogue:'메시지를 보냈어요.',characterAccountSelect:'캐릭터를 불러왔어요.'}[action]);
    return reportImport?state:true;
  }catch(err){
    errors.textContent=err.message;
    if(saved&&!saveResult)saveResult=['error','저장 실패 · '+err.message];
    if(err.status===409){
      const previous=state;
      state=await request().catch(()=>state);
      if(state!==previous)applyRemoteState(previous);
      if(['stackCreate','stackEdit','stackImport'].includes(action))updateStackControls();
    }
    if(reportImport)throw err;
  }finally{
    busy=false;
    if(saveResult)showSaveStatus(...saveResult);
  }
}
const selectSearches=new WeakMap();
const pickerSearchKey=text=>text.normalize('NFKC').toLocaleLowerCase().replace(/\s/g,'');
function searchableSelect(label,control,{showList=false}={}){
  const box=el('div',undefined,{class:'stack searchable-effect-select'});
  const search=input(undefined,'','search',{placeholder:label+' 검색','aria-label':label+' 검색'});
  const empty=el('small','일치하는 카드가 없어요.',{role:'status',hidden:true});
  let options=[...control.options];
  const filter=()=>{
    const selected=control.value;
    const query=pickerSearchKey(search.value);
    const matches=options.filter(option=>option.value&&pickerSearchKey(option.textContent).includes(query));
    const visible=options.filter(option=>!option.value||option.value===selected||matches.includes(option));
    control.replaceChildren(...visible);
    control.value=selected;
    if(showList){
      control.size=Math.max(2,Math.min(6,visible.length));
      empty.hidden=matches.length>0;
    }
  };
  search.addEventListener('input',event=>{event.stopPropagation();filter();});
  search.onkeydown=event=>{if(event.key==='Enter'){event.preventDefault();control.focus();}};
  selectSearches.set(control,()=>{options=[...control.options];filter();});
  box.append(search,field(label,control));
  if(showList){box.append(empty);filter();}
  return box;
}
function searchableCardName(label,control,cards){
  const box=el('div',undefined,{class:'stack searchable-effect-select'});
  const names=[...new Set(cards.map(card=>card.name))];
  const choices=el('select',undefined,{'aria-label':label+' 검색 결과'});
  const empty=el('small','일치하는 카드가 없어요. 정확한 이름을 직접 입력할 수 있어요.',{role:'status'});
  const filter=()=>{
    const query=pickerSearchKey(control.value);
    const matches=names.filter(name=>pickerSearchKey(name).includes(query));
    choices.replaceChildren(...matches.map(name=>el('option',name,{value:name})));
    choices.value=control.value;
    choices.size=Math.max(2,Math.min(6,matches.length));
    choices.hidden=!(matches.length);
    empty.hidden=!!matches.length;
  };
  control.placeholder='이름 일부로 검색하거나 정확한 이름 입력';
  control.addEventListener('input',filter);
  control.addEventListener('keydown',event=>{
    if(event.key==='Enter'&&!choices.hidden){event.preventDefault();choices.focus();}
  });
  choices.addEventListener('change',()=>{
    if(!choices.value)return;
    control.value=choices.value;
    control.dispatchEvent(new Event('input',{bubbles:true}));
  });
  box.append(field(label,control),choices,empty);
  filter();
  return box;
}
function fillStackSelect(control,value){
  const names=new Set([...Object.keys(basicStacks),...Object.keys(conceptStacks),...(state.profile.customStacks||[])]);
  if(value)names.add(value);
  control.replaceChildren(el('option','중첩 선택',{value:''}),
    ...[...names].map(name=>el('option',Object.hasOwn(basicStacks,name)?name+(basicStacks[name].sub?' · 기본 부 키워드':' · 주 키워드'):Object.hasOwn(conceptStacks,name)?name+' · 개념물':name,{value:name})));
  control.value=value||'';
  selectSearches.get(control)?.();
}
function stackSelect(value,onChange,name){
  const control=el('select',undefined,{name,'data-stack-selector':true,'aria-label':'중첩 이름'});
  fillStackSelect(control,value);
  control.required=true;
  if(onChange)control.onchange=()=>onChange(control.value);
  return control;
}
function updateStackControls(){
  for(const control of panel.querySelectorAll('[data-stack-selector]'))fillStackSelect(control,control.value);
  for(const list of panel.querySelectorAll('[data-custom-stack-list]')){
    const names=state.profile.customStacks||[];
    list.replaceChildren(...(names.length?names.map(name=>el('span',name)):[el('small','등록한 중첩이 없어요.')]));
  }
  for(const control of panel.querySelectorAll('[data-stack-trait-select]'))fillStackTraitSelect(control);
  for(const control of panel.querySelectorAll('[data-download-stacks]'))control.disabled=false;
}
function fillStackTraitSelect(control){
  const value=control.value;
  control.replaceChildren(el('option','효과를 편집할 중첩 선택',{value:''}),
    ...(state.profile.customStacks||[]).map(name=>el('option',name,{value:name})));
  control.value=state.profile.customStacks?.includes(value)?value:'';
}
function stackGainFields(values={}){
  const limits=el('details',undefined,{class:'stack-gain-limits'});
  limits.append(el('summary','중첩 획득 한도'),note('총 위력과 횟수를 따로 제한해요. 빈 칸은 제한 없음을 뜻해요.'));
  for(const [key,[label]] of Object.entries(stackGainLimits)){
    limits.append(field(label,input(key,values[key]??'','number',{min:1,max:stackGainLimitMax(key),placeholder:'제한 없음'})));
  }
  return limits;
}
function stackManager(){
  const root=el('details',undefined,{class:'stack-manager'});
  const form=el('form',undefined,{class:'stack stack-create-form'});
  const name=input('stackName','','text',{required:true,maxlength:maxStackNameLength,placeholder:'예: 균열'});
  const list=el('div',undefined,{class:'chips','data-custom-stack-list':true});
  const names=state.profile.customStacks||[];
  list.append(...(names.length?names.map(name=>el('span',name)):[el('small','등록한 중첩이 없어요.')]));
  const save=submit('중첩 만들기');
  form.append(field('새 중첩 이름',name),save);
  form.onsubmit=async event=>{
    event.preventDefault();
    if(await send('stackCreate',{name:name.value}))name.value='';
  };
  const picker=el('select',undefined,{'data-stack-trait-select':true,'aria-label':'효과를 편집할 중첩'});
  const editor=el('div',undefined,{class:'stack'});
  fillStackTraitSelect(picker);
  picker.onchange=()=>{
    editor.replaceChildren();
    const chosen=picker.value;
    if(!chosen)return;
    const trait=state.profile.stackTraits?.find(item=>item.name===chosen)||blockStackDefaults[chosen];
    const workspace=effectWorkspace(trait?.effects||[],{passive:true,stack:true,onChange:()=>{draftDirty=true;}});
    const traitForm=el('form',undefined,{class:'stack stack-trait-form'});
    const limits=stackGainFields(trait?.gainLimits);
    const axesMode=select('stackAxesMode',[['both','위력과 횟수'],['power','위력만'],['count','횟수만']],trait?.stackAxesMode||'both');
    const classification=select('stackClassification',Object.entries(stackClasses),trait?.classification||'neutral');
    const holdCount=input('holdCount',trait?.holdCount??'','number',{min:1,max:maxStatusStacks,placeholder:'기본 한도'});
    const holdPower=input('holdPower',trait?.holdPower??'','number',{min:1,max:maxStatusStacks*maxStackPotency,placeholder:'제한 없음'});
    const icon=input('stackIcon',trait?.icon||'','text',{maxlength:24,placeholder:'예: ◈, 🔥'});
    icon.oninput=()=>{draftDirty=true;};
    const description=area('stackDescription',trait?.description||'',300);
    const flavor=area('stackFlavor',trait?.flavor||'',300);
    description.oninput=()=>{draftDirty=true;};
    flavor.oninput=()=>{draftDirty=true;};
    traitForm.append(
      note('‘보유 시’ 효과는 중첩이 있는 동안 적용되고, 중첩이 사라지면 해제돼요. 설정은 다음 전투부터 반영돼요.'),
      field('키워드 아이콘',icon),field('중첩 설명',description),field('중첩 플레이버 텍스트',flavor),
      field('중첩 분류',classification),field('사용할 중첩 수치',axesMode),field('최대 보유 위력 합계',holdPower),field('최대 보유 횟수',holdCount),
      note('보유 중인 중첩의 위력 합계와 횟수를 제한해요. 소모하면 보유 한도에 다시 여유가 생겨요.'),
      limits,workspace.node,submit('중첩 저장'));
    traitForm.onsubmit=async event=>{
      event.preventDefault();
      if(await send('stackEdit',{name:chosen,icon:icon.value,description:description.value,flavor:flavor.value,
        classification:classification.value,stackAxesMode:axesMode.value,holdCount:holdCount.value===''?null:Number(holdCount.value),holdPower:holdPower.value===''?null:Number(holdPower.value),
        gainLimits:Object.fromEntries(
        [...limits.querySelectorAll('input')].filter(control=>control.value!=='').map(control=>[control.name,Number(control.value)])),effects:workspace.rows()}))draftDirty=false;
    };
    editor.append(button('선택한 중첩 다운로드',()=>downloadCharacterFile('stack',chosen)));
    if(state.profile.customStacks?.includes(chosen)){
      editor.append(button('중첩 삭제',()=>{
        if(confirm('「'+chosen+'」 중첩을 삭제할까요?')){
          draftDirty=false;
          send('stackDelete',{name:chosen});
        }
      }));
    }
    editor.append(traitForm);
  };
  const catalogue=el('details',undefined,{class:'stack'});
  catalogue.append(el('summary','기본 키워드와 부 키워드'));
  for(const [name,trait] of Object.entries(basicStacks)){
    const entry=el('details');
    entry.append(el('summary',name+(trait.sub?' · 부 키워드':'')),...stackDescription(blockStackDefaults[name]||trait));
    catalogue.append(entry);
  }
  root.append(el('summary','중첩 관리'),form,characterFileControls('stack',false,false),list,picker,editor,catalogue);
  return root;
}
function character(){
  const p=state.profile;
  const mindEditors=['mind','drain'].map(kind=>({
    kind,rules:(p.mindRules||[]).filter(effect=>effect.kind===kind),workspace:null
  }));
  const form=formFor('profile',async(_,data)=>{
    const fields={
      ...Object.fromEntries(['name','country','status','wall','job','concept','goal'].map(key=>[key,data.get(key)])),
      activityLocations:data.getAll('activityLocations'),
      stats:statNames.map((_,i)=>Number(data.get('stat'+i))),mindRules:mindEditors.flatMap(editor=>editor.workspace?.rows()??editor.rules)
    };
    await savePendingArt();
    return fields;
  });
  const status=select('status',opts(statuses),p.status);
  const wall=field('살아온 장벽',select('wall',opts(countryNames.slice(4,9)),p.wall||'제4국'));
  const check=()=>{wall.hidden=status.value!=='월정커';wall.style.display=wall.hidden?'none':'';};
  status.onchange=check;check();
  form.append(field('캐릭터 이름',input('name',p.name,'text',{required:true,maxlength:36})),field('출신국',select('country',opts(countryNames),p.country)),field('시작 신분',status),wall,
    field('직업 / 소속',input('job',p.job,'text',{maxlength:36,placeholder:'회수원, 군인, 해결사…'})),
    field('개념 능력 / 의체',area('concept',p.concept,180),'full'),field('개인 목적',area('goal',p.goal,180),'full'));
  const stats=el('fieldset',undefined,{class:'full'}), list=el('div',undefined,{class:'stats'});
  const legend=el('legend'),hp=el('output');
  const total=()=>{
    const values=[...list.querySelectorAll('input')].map(x=>Number(x.value));
    legend.textContent='능력치 '+values.reduce((sum,value)=>sum+value,0)+' / 300';
    const combat=characterCombatStats(values);
    hp.textContent='최대 체력 '+combat.maxHp+' · 이동력 '+combat.movement+' · 턴당 행동 '+combat.actions+
      ' · 공격 위력 '+signed(combat.attackPower)+' · 손패 보충 목표 '+combat.handSize+
      ' · 치명타 확률 '+signed(combat.critChance)+'%p · 치명타 피해율 '+criticalDamagePercent(combat.critDamageBonus)+
      '% · 정신 피해 저항 '+combat.mindGuard+'%';
  };
  statNames.forEach((name,i)=>list.append(field(name,input('stat'+i,p.stats[i],'number',{min:0,max:100,required:true}))));
  list.addEventListener('input',total);total();

  const locations=el('fieldset',undefined,{class:'full activity-locations'});
  const locationCount=el('legend','활동지');
  locations.append(locationCount);
  for(const [label,tags] of Object.entries(locationTagGroups)){
    const group=el('fieldset');
    group.append(el('legend',label));
    for(const tag of tags){
      group.append(field(tag,input('activityLocations',tag,'checkbox',{checked:(p.activityLocations||[]).includes(tag)}),'inline'));
    }
    locations.append(group);
  }
  const updateLocations=()=>{
    const selected=locations.querySelectorAll('input:checked');
    locationCount.textContent='활동지 · '+selected.length+'곳 선택';
  };
  locations.addEventListener('change',updateLocations);
  updateLocations();
  const mindConditions=el('fieldset',undefined,{class:'full stack'});
  mindConditions.append(el('legend','정신력 변동 조건'),
    note('자신의 정신력을 올리거나 내릴 이벤트와 조건을 연결하세요. 기존 전투 규칙과 함께 적용되며, 전투 중 편집은 GM이 승인하면 반영돼요.'));
  for(const [index,label] of ['정신력 증가 조건','정신력 감소 조건'].entries()){
    const disclosure=el('details',undefined,{class:'stack'});
    const editor=mindEditors[index];
    disclosure.append(el('summary',label));
    disclosure.addEventListener('toggle',()=>{
      if(!disclosure.open||editor.workspace)return;
      editor.workspace=effectWorkspace(editor.rules,{passive:true,mindKind:editor.kind,onChange:()=>{draftDirty=true;}});
      disclosure.append(editor.workspace.node);
    });
    mindConditions.append(disclosure);
  }
  stats.append(legend,list,hp);form.append(locations,stats,mindConditions,submit('캐릭터 저장'));
  const locked=state.battle?.phase==='planning'&&state.battle.units.some(unit=>unit.id===state.me);
  const newSheet=button('새 캐릭터 만들기',async()=>{
    if(busy||!confirm('새 시트를 만들면 현재 시트의 정보, 일러스트, 패시브, 개념 도구, 중첩, 덱과 저장하지 않은 편집 내용이 비워져요. 새 시트를 만들까요?'))return;
    if(await send('characterSheetReset',{confirm:true}))panel.querySelector('input[name="name"]')?.focus();
  });
  newSheet.disabled=locked;
  const actions=el('div',undefined,{class:'row'});
  actions.append(newSheet);
  if(locked)actions.append(note('전투가 끝난 후 새 시트를 만들 수 있어요.'));
  const editor=section('캐릭터 시트',actions,form);
  editor.classList.add('full');
  const sheet=group(editor);
  const {node:art,savePending:savePendingArt}=characterArt();
  art.classList.add('full');
  const files=section('캐릭터 파일',note('같은 사이트의 방과 제작실에서 시트, 일러스트, 패시브, 중첩, 제작 카드와 저장한 덱을 옮길 수 있어요. 파일에 덱이 있으면 현재 덱을 바꿉니다.'),characterFileControls('character',locked));
  files.classList.add('full');
  const account=accountPanel({
    locked,selected:p.accountCharacterId,sheetFiles:files,
    save:character=>send('characterAccountSave',async()=>{
      await savePendingArt();
      return character?{id:character.id,characterRevision:character.revision}:{};
    }),
    select:character=>send('characterAccountSelect',{id:character.id}),
    edit:async character=>{
      if(character.id===p.accountCharacterId||await send('characterAccountSelect',{id:character.id}))
        panel.querySelector('form input[name="name"]')?.focus();
    },
    remove:character=>send('characterAccountDelete',{id:character.id,characterRevision:character.revision}),
    clone:character=>send('characterAccountClone',{id:character.id,characterRevision:character.revision})
  });
  account.classList.add('full');
  sheet.prepend(account);
  sheet.append(characterPassives(p),characterConceptTools(p),art);
  return sheet;
}
function characterPassives(profile){
  const list=profile.passives||[];
  const existing=list.find(passive=>passive.id===passiveEdit);
  const shared=state.sharedPassives||[];
  const locked=state.battle?.phase==='planning'&&state.battle.units.some(unit=>unit.id===state.me);
  const saved=el('div',undefined,{class:'stack'});
  const open=id=>{passiveEdit=id;draftDirty=false;render();};
  for(const passive of list){
    const card=el('article',undefined,{class:'passive-entry stack'});
    const title=el('div',undefined,{class:'row'});
    title.append(el('strong',passive.name),el('span',passive.enabled?'장착 중':'해제됨',{class:'tag'}));
    card.append(title);
    card.append(...authoredEffects(passive));
    const actions=el('div',undefined,{class:'row'});
    actions.append(button('편집',()=>open(passive.id)),button(passive.enabled?'해제':'장착',()=>send('passiveToggle',{id:passive.id})),
      button('복제',()=>send('passiveClone',{id:passive.id})),
      button('삭제',()=>{if(confirm('「'+passive.name+'」 패시브를 삭제할까요?'))send('passiveDelete',{id:passive.id});}));
    card.append(actions);
    const post=shared.find(entry=>entry.owner===state.me&&entry.passive.id===passive.id);
    if(!studio)card.append(button(post?'공유본 갱신':'이 방에 공유',()=>send('passiveShare',{id:passive.id})));
    card.append(button('이 패시브 다운로드',()=>downloadCharacterFile('passive',passive.id)));
    saved.append(card);
  }
  if(!list.length)saved.append(note('아직 저장한 패시브가 없어요.'));
  const root=section('캐릭터 패시브',note('장착한 패시브는 이 방의 전투에서 조건을 충족하면 자동으로 발동해요.'),
    characterFileControls('passive',locked,!list.length),saved);
  root.classList.add('full','character-passives');
  const gallery=el('div',undefined,{class:'stack'});
  gallery.append(el('h3','방에서 공유한 패시브'));
  if(!shared.length)gallery.append(note('공유된 패시브가 없어요.'));
  for(const entry of shared){
    const item=el('article',undefined,{class:'passive-entry stack'});
    item.append(el('strong',entry.passive.name),note(entry.author+' 공유'));
    item.append(...authoredEffects(entry.passive,entry.included));
    if(entry.included.length)item.append(note('참조 카드 · '+entry.included.map(card=>card.name).join(', ')));
    const imported=list.some(passive=>passive.sharedFrom===entry.id);
    const action=entry.owner===state.me
      ?button('공유 해제',()=>send('passiveUnshare',{id:entry.id}))
      :button(imported?'가져옴':'내 패시브로 가져오기',()=>send('passiveTake',{id:entry.id}));
    if(entry.owner!==state.me)action.disabled=imported||locked||list.length>=maxPassives;
    item.append(action);gallery.append(item);
  }
  if(!studio)root.append(gallery);
  if(locked)root.append(note('저장한 패시브는 GM에게 적용을 요청할 수 있어요.'));
  if(list.length>=maxPassives&&!existing)return root;
  const save=submit(existing?'패시브 변경 저장':'패시브 만들기');
  const workspace=effectWorkspace(existing?.effects||[],{passive:true,onChange:()=>{
    save.disabled=!workspace.rows().length;
    draftDirty=true;
  }});
  const form=formFor('passive',(_,data)=>({passive:{
    id:existing?.id,name:data.get('name'),notes:data.get('notes'),flavor:data.get('flavor'),enabled:data.has('enabled'),
    effects:workspace.rows()
  }}));
  form.append(el('h3',existing?'패시브 편집':'새 패시브',{class:'full'}),
    field('패시브 이름',input('name',existing?.name||'','text',{required:true,maxlength:36})),
    field('전투에 장착',input('enabled','1','checkbox',{checked:existing?.enabled??true}),'inline'),
    field('패시브 설명',area('notes',existing?.notes||'',300),'full'),
    field('패시브 플레이버 텍스트',area('flavor',existing?.flavor||'',300),'full'),
    note('이벤트 아래에 실행할 블록을 연결하세요. 모바일에서는 연결 칸을 먼저 누른 뒤 도구함에서 블록을 누르면 돼요.'),workspace.node,save);
  if(existing)form.append(button('편집 취소',()=>open(null)));
  save.disabled=!workspace.rows().length;
  root.append(stackManager(),form);
  return root;
}
let conceptToolEdit=null;
function characterConceptTools(profile){
  const list=profile.conceptTools||[];
  const existing=list.find(tool=>tool.id===conceptToolEdit);
  const open=id=>{conceptToolEdit=id;draftDirty=false;render();};
  const root=section('개념 도구',note('장비를 장착하거나 사용 가능한 물품을 전투에서 사용할 수 있습니다. 사용 가능한 도구의 사용 시 블록은 직접 사용할 때 발동합니다.'));
  const locked=state.battle?.phase==='planning'&&state.battle.units.some(unit=>unit.id===state.me);
  root.append(characterFileControls('conceptTool',locked||list.length>=maxConceptTools,!list.length));
  root.classList.add('full','character-passives');
  if(state.battle?.phase==='planning'&&state.battle.units.some(unit=>unit.id===state.me))
    root.append(note('전투 중 장착이나 해제를 적용하려면 GM에게 변경을 요청하세요.'));
  if(!list.length)root.append(note('아직 만든 개념 도구가 없어요.'));
  for(const tool of list){
    const card=el('article',undefined,{class:'passive-entry stack'});
    const title=el('div',undefined,{class:'row'});
    title.append(el('strong',tool.name),el('span',tool.enabled?'장착 중':'미장착',{class:'tag'}));
    card.append(title);
    card.append(...authoredEffects(tool));
    const actions=el('div',undefined,{class:'row'});
    actions.append(button('편집',()=>open(tool.id)),button(tool.enabled?'해제':'장착',()=>send('conceptToolToggle',{id:tool.id})),
      button('이 도구 다운로드',()=>downloadCharacterFile('conceptTool',tool.id)),
      button('삭제',()=>{if(confirm('「'+tool.name+'」 도구를 삭제할까요?'))send('conceptToolDelete',{id:tool.id});}));
    if(tool.usable){
      const ready=locked&&tool.effects.some(effect=>effect.when==='use');
      const use=button('사용',()=>send('conceptToolUse',{id:tool.id,target:target?.value||undefined}),true);
      const candidates=state.battle?.units.filter(unit=>unit.hp>0)||[];
      const targeted=tool.effects.some(effect=>effect.when==='use'&&['target','both'].includes(effect.to));
      const target=ready&&targeted?select(undefined,candidates.map(unit=>[unit.id,unit.name]),state.me):null;
      use.disabled=!ready;
      if(target)actions.append(field('사용할 대상',target));
      actions.append(use);
    }
    card.append(actions);
    root.append(card);
  }
  if(list.length>=maxConceptTools&&!existing)return root;
  const save=submit(existing?'도구 변경 저장':'개념 도구 만들기');
  const workspace=effectWorkspace(existing?.effects||[],{passive:true,onChange:()=>{
    save.disabled=!workspace.rows().length;
    draftDirty=true;
  }});
  const form=formFor('conceptTool',(_,data)=>({tool:{
    id:existing?.id,name:data.get('name'),notes:data.get('notes'),flavor:data.get('flavor'),enabled:data.has('enabled'),usable:data.has('usable'),effects:workspace.rows()
  }}));
  form.append(el('h3',existing?'개념 도구 편집':'새 개념 도구',{class:'full'}),
    field('도구 이름',input('name',existing?.name||'','text',{required:true,maxlength:36})),
    field('저장하고 장착',input('enabled','1','checkbox',{checked:existing?.enabled??false}),'inline'),
    field('사용 가능',input('usable','1','checkbox',{checked:existing?.usable??false}),'inline'),
    field('도구 설명',area('notes',existing?.notes||'',300),'full'),
    field('플레이버 텍스트',area('flavor',existing?.flavor||'',300),'full'),
    workspace.node,save);
  if(existing)form.append(button('편집 취소',()=>open(null)));
  save.disabled=!workspace.rows().length;
  root.append(form);
  return root;
}
let artForm='normal',artPose='idle';
function artUrl(unitId,slot,version){
  return serverPath(endpoint+'?'+new URLSearchParams({unit:unitId,art:slot,v:String(version||0)}));
}
function characterArt(){
  const locked=state.battle?.phase==='planning'&&state.battle.units.some(unit=>unit.id===state.me);
  const form=select('artForm',Object.entries(artForms),artForm);
  const pose=select('artPose',Object.keys(artPoses).map(key=>[key,artPoseLabel(artForm,key)]),artPose);
  const file=input('artImage','','file',{accept:'image/png,image/jpeg,image/webp',disabled:locked});
  const preview=el('div',undefined,{class:'character-art-preview'});
  const registered=el('p');
  const artwork=()=>({slot:form.value+'.'+pose.value,portraitFile:file.files[0]});
  const save=button('이 슬롯에 저장',()=>send('art',artwork()),true);
  const savePending=async()=>{
    const selected=artwork();
    if(!selected.portraitFile)return;
    state=await request({action:'art',revision:state.revision,...selected});
    file.value='';
    update();
  };
  const remove=button('이 슬롯 삭제',()=>send('art',{slot:form.value+'.'+pose.value,image:''}));
  const update=()=>{
    artForm=form.value;artPose=pose.value;
    for(const option of pose.options)option.textContent=artPoseLabel(artForm,option.value);
    const profile=state.profile;
    const slot=artForm+'.'+artPose,present=profile.artSlots?.includes(slot);
    const poseLabel=artPoseLabel(artForm,artPose);
    registered.textContent=artForms[artForm]+' · '+poseLabel+(present?' 등록됨':' 미등록');
    if(present){
      const image=el('img',undefined,{alt:poseLabel,loading:'lazy',decoding:'async'});
      image.onload=()=>{if(image.isConnected)registered.textContent+=' · '+image.naturalWidth+' × '+image.naturalHeight;};
      image.onerror=()=>{
        if(!image.isConnected)return;
        registered.textContent=artForms[artForm]+' · '+poseLabel+' · 불러오기 실패';
        preview.replaceChildren(note('일러스트 원본을 불러오지 못했어요. 파일을 다시 등록해 주세요.'));
      };
      preview.replaceChildren(image);
      const source=artUrl(state.me,slot,profile.artVersion);
      if(isRemoteMedia(source))image.crossOrigin='use-credentials';
      image.src=source;
    }else preview.replaceChildren(note('일러스트를 등록하면 여기에 표시돼요.'));
    remove.disabled=locked||!present;
    save.disabled=locked||!file.files.length;
  };
  form.onchange=pose.onchange=()=>{file.value='';update();};
  file.onchange=()=>{save.disabled=!file.files.length;};
  update();
  const actions=el('div',undefined,{class:'row'});actions.append(save,remove);
  const node=section('캐릭터 일러스트',note('원본 해상도를 유지합니다. 형태별로 자세를 등록하세요. 붕괴·각성 변화 연출은 전환되는 형태의 변화 연출 칸에 등록해요. 미등록 자세는 같은 형태의 스탠딩이나 기본 일러스트를 사용해요.'),
    field('형태',form),field('자세',pose),registered,preview,field('PNG, JPEG, WebP · 파일당 50MB',file),actions,
    ...(locked?[note('일러스트는 전투가 끝난 후에 변경할 수 있어요.')]:[]));
  return {node,savePending};
}
function signed(n){return n>=0?'+'+n:String(n);}
function unitHealthText(hp,maxHp,shield){
  return '체력 '+hp+'/'+maxHp+(shield>0?' · 보호막 '+shield:'');
}
const stackIcons={'출혈':'♦','용해':'◈','침식':'◉','심상 균열':'ϟ','골절':'✚','신경 과민':'⌁','잔류 손상':'◌','충격 균열':'✷',
  '집중':'◎','강타':'✦','신속':'»','둔중':'▪','합의 기세':'⚔','예열':'▲','무기력':'▼',
  '재생':'✚','평정':'◇','완충':'⬟','전술 정비':'▤','회피 태세':'◒','정밀 조준':'⊕',
  '재정렬':'↻','추진력':'➤','흡혈':'♦','삼면점':'△','바늘땀':'✣','맑은 물결':'≈','영감':'✧','수억의 박수':'✶'};
const keywordIcon=name=>Object.hasOwn(stackIcons,name)?stackIcons[name]:Array.from(name)[0]||'◆';
function activeKeywords(unit){
  const stacks={...unit.stacks};
  if(unit.redBleed)stacks['출혈']=(stacks['출혈']||0)+unit.redBleed.count;
  return Object.entries(stacks).map(([name,count])=>({name,count,power:stackPotency(unit,name)+(name==='출혈'?unit.redBleed?.power||0:0),
    trait:unit.activeStackTraits?.[name]||unit.stackTraits?.[name]||unit.stackDefinitions?.[name]||conceptStacks[name]||basicStacks[name]||encounterKeywordTraits[name]}))
    .filter(({count,power})=>count>0||power>0);
}
function formatKeywordBadge(control,{name,count,power,trait}){
  const type=stackClassification(name,trait);
  const icon=trait?.icon||keywordIcon(name);
  control.classList.add('active-keyword-badge');
  control.dataset.classification=type;
  const label=name+' · 위력 '+power+' · 횟수 '+count;
  control.setAttribute('aria-label',label);
  control.title=label;
  control.replaceChildren(el('small',String(power),{class:'active-keyword-value','aria-hidden':'true'}),
    el('span',icon,{class:'active-keyword-icon','aria-hidden':'true'}),
    el('small',String(count),{class:'active-keyword-value','aria-hidden':'true'}));
  return control;
}
function stackLabels(unit){
  return Object.entries(unit.stacks).filter(([tag,count])=>count>0||stackPotency(unit,tag)>0).map(([tag,count])=>{
    const power=stackPotency(unit,tag);
    const mode=unit.stackTraits?.[tag]?.stackAxesMode;
    return tag+(mode==='count'?'':' · 총 위력 '+power)+(mode==='power'?'':' · '+count+'회');
  });
}
function combatStatusLabels(unit){
  const labels=[];
  for(const rule of unit.incomingModifiers||[]){
    labels.push('받는 피해 '+signed(rule.amount)+(rule.mode==='percent'?'%':'')+' · '+incomingDamageTriggers[rule.trigger]+
      (rule.remaining==null?'':' '+rule.remaining+'회')+(rule.through==null?' · 전투 종료까지':' · '+rule.through+'라운드까지'));
  }
  for(const rule of unit.damageConversions||[]){
    labels.push((rule.shield?'방어막 흡수량 변환':'생명력 흡수')+' · '+(rule.through?rule.through+'라운드까지':'전투 종료까지'));
  }
  if(unit.collapseResist)labels.push('붕괴 저항 '+unit.collapseResist+'회');
  if(unit.combat?.mindGuard)labels.push('정신 피해 저항 '+unit.combat.mindGuard+'% · 능력치');
  for(const [kind,{amount,through}] of Object.entries(unit.mindStatuses||{})){
    const suffix=kind==='collapseImmune'?'':kind==='mindGuard'||kind==='mindRecoveryCut'?' '+amount+'%':' '+amount;
    labels.push(effects[kind]+suffix+' · '+through+'라운드까지');
  }
  const chance=(unit.combat?.critChance||0)+(unit.critChance||0)+(unit.critStacks||0)*5+Math.min(100,stackPotency(unit,'집중'));
  if(chance)labels.push('치명타 확률 '+Math.min(100,chance)+'%');
  if(unit.critCharges)labels.push('확정 치명타 '+unit.critCharges+'타');
  const criticalDamage=(unit.combat?.critDamageBonus||0)+(unit.critMultiplier||0)+(unit.stacks?.강타||0);
  if(criticalDamage)labels.push('치명타 피해 '+criticalDamagePercent(criticalDamage)+'%');
  if(unit.dodge)labels.push('타격 회피 '+unit.dodge+'타');
  if(unit.trueStrike)labels.push('회피 무효화 '+unit.trueStrike+'회');
  if(unit.healCuts?.length)labels.push('받는 회복량 −'+Math.max(...unit.healCuts.map(entry=>entry.amount))+'%');
  if(unit.lowRerolls)labels.push('주사위 재굴림 '+unit.lowRerolls+'개');
  for(const [tag,amount] of Object.entries(unit.stackWard||{}))labels.push(tag+' 저항 '+amount);
  return labels;
}
const effectFamilies = {
  '카드 표식':['markCard','clearCardMark'],
  '행동 제어':['extraAction','reduceActions','blockAction','unblockAction','clearActionPenalty','clearActionBonus','clearRoot'],
  '정신력과 붕괴':['mind','drain','mindTransfer','recoverMindFloor','mindRegen','mindBurn','mindGuard','mindRecoveryCut','collapseResist','collapseImmune','clearTemptation'],
  '상태 해제':['clearCollapse','clearAwakening','unblockAction','clearMindBuffs','clearMindDebuffs','purgeDefense','purgeOffense','purgeRegen','clearStatus','cleanseStacks'],
  '강적':['bossDamage','bossOutgoingDamage','bossIncomingDamage'],
  '타격':['amplifyHit','replayHit','trueStrike','rerollLow','fixDice'],
  '심마와 탈피':['hearDemon','refuseDemon','shedShell','awakenBody','inscribeMeaning'],
  '치명타':['critChance','critCharges','critMultiplier'],
  '체력과 정신력 대가':['healthCost','mindCost','mindCostDiscount','mind','power','allyHeal','rallyHeal','rallyShield','focusClash'],
  '행동력':['spendActions','extraAction','reduceActions','blockAction','unblockAction'],
  '전투 음악':['battleMusicCue'],
  '특수 기믹':['delayedStrike','positionAnchor','debtShield','clashMemory','afterimage','overloadEcho','emptyHandReload','clashStreak','shareCopy','hastenStrike','preserveMove','spareShield','revealDistance','lastStand'],
  '피해 증감과 조건부 효과':['outgoingDamage','outgoingShieldDamage','incomingDamage','doubleEdge','damageDebt','eraseDebt','barrierBurst','shieldBreakDraw'],
  '위력 증감':Object.keys(powerAdjustmentStages),
  '카드 속성':['modifyCardProperties'],
  '공격과 합':['attackAllies','attackDefense','attackDamage','basePower','finalPower','damage','percent','fixedDamage','pierce','piercingFixedDamage','focusedAreaDamage','stripShield','drainLife','lifeSteal','shieldConversion','recoil','power','focus','weaken','thorns','guardBreak','riposte','shieldPower','gravePower'],
  '방어와 회복':['dodge','stackWard','healCut','hitLeech','shield','reduce','fortify','heal','healPercent','healMissing','regen','clearStatus','temporaryShield','stealShield','shieldGift','allyHeal','lethalGuard','graveToShield'],
  '이동과 위치':['push','pull','move','movement','nextMove','nextSlow','retreat','swapPosition','rootNext','provoke','evadeStep'],
  '중첩과 정신력':['transferApplierStack','stack','consume','remove','perStack','doubleStack','stealStack','consumeHeal','stackDamage','poison','mind','drain','mindTransfer','cleanseStacks','shieldPerStack','recoverMindFloor','purgePoison','detonatePoison'],
  '손패 대가와 복제':['giveCard','replaceCard','discardAllCost','discardExactCost','copySelf','copyFixed','copyChosen'],
  '개체·능력치·한도':[...unitEffectKinds,'killUnit','forceKillUnit'],
  '개념 도구':['consumeConceptTool'],
  '카드와 덱':['vanishCards','autoPlayCard','changeCardTags','transferCards','draw','discard','recover','return','exile','replay','cycle','mill','recoverDeck','reclaim','topdeck','bottomdeck','shuffleDeck','buryHand','exileGrave','drawTo','lateDraw','recycleExile']
};
const suggestedTiming={draw:'use',discard:'use',recover:'use',power:'clash',percent:'wall',perStack:'consume',exile:'end',return:'end'};
const selfEffects=new Set(['draw','discard','recover','return','exile','replay','power','move','movement','nextMove','mind','lifeSteal','shieldConversion']);
function effectCards(extra=[]){
  return [...state.defaults,...state.profile.cards,...(state.profile.passiveCards||[]),...extra];
}
function basicStackInfo(trait){
  if(trait.descriptionOnly)return [trait.description];
  return [
    ...(trait.description?[trait.description]:[]),
    ...(trait.effects||[]).map(effect=>effectTiming(effect)+' · '+stackEffectText(effect)),
    ...(trait.cap&&!trait.description?.includes('최대')?['최대 '+trait.cap+'회 보유']:[]),
    ...(trait.endDecay?['턴 종료 효과 처리 후 · 보유 횟수 '+trait.endDecay+' 감소']:[])
  ];
}
function stackDescription(trait){
  const limits=trait.descriptionOnly?[]:[
    ...(trait.cap&&!trait.description?.includes('최대')?['최대 '+trait.cap+'회 보유']:[]),
    ...(trait.endDecay?['턴 종료 효과 처리 후 · 보유 횟수 '+trait.endDecay+' 감소']:[])
  ];
  return [
    ...(trait.description?[el('p',trait.description,{class:'authored-description'})]:[]),
    ...(trait.flavor?[flavorText(trait.flavor)]:[]),
    ...effectDetails(trait.descriptionOnly?[]:trait.effects||[],{
      render:effect=>el('li',stackEffectText(effect)),
      extra:limits
    })
  ];
}
function stackEffectText(effect){
  if(effect.when==='held'&&effect.kind==='shieldConversion'){
    return '자신의 방어막이 막은 피해의 중첩당 '+effect.amount+'%를 '+shieldConversionOutputs[effect.leechRecovery]+'으로 변환';
  }
  if(effect.when==='held'&&effect.kind==='lifeSteal'){
    return '자신이 입힌 '+lifeStealDamageTypes[effect.leechDamage]+'의 중첩당 '+effect.amount+'%만큼 '+lifeStealRecoveryResources[effect.leechRecovery]+' 회복';
  }
  return effectSentence(effect)+(effect.scaleStack==='count'?' · 보유 중첩 수를 곱함':'');
}
function effectSentence(e,extra=[]){
  const signedAmount=value=>typeof value==='number'?signed(value):value;
  if(e.publicLabel)return e.publicLabel;
  if(e.kind==='battleMusicCue'){
    const label=state?.roomMusic?.find(track=>track.id===e.musicTrack)?.title||'지정한 방의 음악';
    const rounds=e.numberExprs?.musicRounds?describeValue(e.numberExprs.musicRounds):e.musicRounds;
    const priority=e.numberExprs?.musicPriority?describeValue(e.numberExprs.musicPriority):e.musicPriority;
    const volume=e.numberExprs?.musicVolume?describeValue(e.numberExprs.musicVolume):e.musicVolume;
    return e.musicMode==='stop'?label+' · 카드 BGM 종료':
      [label,battleMusicCueModes[e.musicMode],'우선순위 '+priority,'음량 '+volume+'%',
        (['battleEnd','trackEnd'].includes(e.musicEnd)?'':rounds+'턴 유지 · ')+battleMusicCueEnds[e.musicEnd]].join(' · ');
  }
  e=normalizeIncomingDamage(e);
  if(e.kind==='modifyCardProperties'){
    const patch=e.cardPatch||{};
    const rangeChange=(key,field)=>{
      const change=patch[key];
      if(!change)return '';
      const label=key==='range'?'주 사거리':'광역 범위';
      if(change.mode==='set')return label+' '+gridCardRangeLabel(change);
      return label+' '+(e.numberExprs?.[field]?describeValue(e.numberExprs[field]):signedAmount(e[field]??1));
    };
    const changes=[rangeChange('range','cardRangeDelta'),rangeChange('splash','cardSplashDelta'),cardChangeTargets[patch.target],
      cardTargetFactions[patch.faction],hitTargetModes[patch.hitMode],
      ...Object.entries(patch.flags||{}).map(([key,on])=>cardChangeFlags[key]+' '+(on?'켜기':'끄기')),
      ...((patch.coefficients||[]).map(row=>(row.hit==='number'?row.hitIndex+'타':cardCoefficientHits[row.hit])+' '+
        (powerCoefficientStats[row.from]||'모든 능력치')+' 계수'+(row.to?' → '+powerCoefficientStats[row.to]:'')+
        (row.rateMode!=='keep'?' · '+cardCoefficientRateModes[row.rateMode]+' '+(row.rateExpr?describeValue(row.rateExpr):row.rate):'')))];
    const uses=e.numberExprs?.powerUses?describeValue(e.numberExprs.powerUses):e.powerUses??1;
    const rounds=e.numberExprs?.powerRounds?describeValue(e.numberExprs.powerRounds):e.powerRounds??0;
    return [effectRecipients[e.to]||'자신','카드 속성 변경',...changes,...(e.powerMode==='action'?['현재 행동']:[uses?uses+'회 적용':'횟수 무제한',rounds?rounds+'라운드 유지':'전투 종료까지'])].filter(Boolean).join(' · ');
  }
  if(Object.hasOwn(powerAdjustmentStages,e.kind)){
    const value=e.amountExpr?describeValue(e.amountExpr):signedAmount(e.amount);
    const setting=(key,fallback,label,zero)=>{
      const expression=e.numberExprs?.[key];
      const value=e[key]??fallback;
      return expression?describeValue(expression)+' '+label:value?value+' '+label:zero;
    };
    const duration=e.powerMode==='action'?['현재 행동']:[
      setting('powerUses',1,'회 적용','횟수 무제한'),
      setting('powerRounds',0,'라운드 유지','전투 종료까지'),
      setting('powerDelay',0,'라운드 후 시작','')
    ];
    return [effectRecipients[e.to]||'자신',powerAdjustmentLabels[e.kind]+
      (e.kind==='modifyCoefficientPower'?' · '+powerCoefficientStats[e.powerStat||'strength']:'')+' '+value+
      (e.kind==='modifyCoefficientPower'?(e.amountMode==='percent'?'%':'%p'):(e.amountMode==='percent'?'%':'')),
      ...duration,e.powerCheck!=='any'&&powerAdjustmentChecks[e.powerCheck],roles[e.powerCardRole]].filter(Boolean).join(' · ');
  }
  if(Object.hasOwn(attackRuleOptions,e.kind)){
    const options=attackRuleOptions[e.kind];
    return effects[e.kind]+' · '+(options[e.attackOption]||Object.values(options)[0]);
  }
  if(e.kind==='replaceCard'){
    const cards=effectCards(extra);
    const replacement=cards.find(card=>card.id===e.replacementId);
    const source=cards.find(card=>card.id===e.fromCardId);
    return (source?'「'+source.name+'」 사용 시 ':'')+'「'+(replacement?.name||'지정 카드')+'」로 발동'+
      (e.to==='target'?' · 원래 대상 기준':'')+(e.limit?' · '+effectLimitPeriods[e.limit.period]+' '+e.limit.count+'회':'');
  }
  if(e.kind==='adjustStackGrant'){
    const row=normalizeStackGrantAdjustment(e);
    const axis=(key,mode)=>row.numberExprs?.[key]?describeValue(row.numberExprs[key]):
      (row[mode]==='set'?String(row[key]):signed(row[key]));
    return (row.tag||'지정 중첩')+' · 위력 '+(row.powerAdjustMode==='set'?'설정 ':'')+axis('powerDelta','powerAdjustMode')+
      ' · 횟수 '+(row.countAdjustMode==='set'?'설정 ':'')+axis('countDelta','countAdjustMode');
  }
  const expression=e.amountExpr?describeValue(e.amountExpr):null;
  if(e.kind==='move'&&e.moveMode&&e.moveMode!=='approach'){
    const amount=expression||e.amount;
    if(e.moveMode==='choose')return '즉시 이동력 '+amount+' 획득 · 칸 직접 선택';
    if(e.moveMode==='direction')return instantMoveDirections[e.moveDirection]+'쪽으로 최대 '+amount+'칸 즉시 이동';
    const filter=e.moveTest&&e.moveTest!=='any'
      ?' · '+e.moveTag+' '+(['inside','outside'].includes(e.moveTest)
        ?(instantMoveStackMetrics[e.moveMetric]||'횟수')+' '+e.moveMin+'~'+e.moveMax+' '+instantMoveStackTests[e.moveTest]
        :instantMoveStackTests[e.moveTest]):'';
    return (instantMoveAnchors[e.moveAnchor]||'적')+' · '+(instantMoveOrders[e.moveOrder]||'가장 가까운 대상')+filter+
      ' · '+(instantMoveOffsets[e.moveOffset]||'대상 뒤')+' '+amount+'칸으로 이동';
  }
  if(e.kind==='giveCard'){
    const card=effectCards(extra).find(card=>card.id===e.givenCardId);
    return (effectRecipients[e.to]||'자신')+'에게 「'+(card?.name||'지정 카드')+'」 '+(expression||e.amount)+'장 지급'+(e.limit?' · '+effectLimitPeriods[e.limit.period]+' '+e.limit.count+'회':'');
  }
  const targetLabel=e.recipientScan?describeCombatScan(e.recipientScan,false):e.to==='keywordHolders'?(e.recipientKeyword?.scope==='named'?e.recipientKeyword.names:stackScanScopes[e.recipientKeyword?.scope||'allies'])+' 중 '+(e.recipientKeyword?.tag||'키워드')+' 카드 보유자':e.to==='target'?(cardZoneTimings.includes(e.when)?'이동한 카드의 주인':'대상'):effectRecipients[e.to];
  const rangeRule=Object.hasOwn(rangeEffectRecipients,e.to)?rangeEffectRecipients[e.to]:null;
  const rangeType=e.recipientRange||'distance';
  const rangeDescription=rangeType==='distance'?
    (e.numberExprs?.recipientDistance?describeValue(e.numberExprs.recipientDistance):e.recipientDistance??1)+'칸':effectRecipientRanges[rangeType];
  const recipientRangeNote=rangeRule&&rangeRule.mode!=='ignore'?
    ' ('+effectDistanceOrigins[e.recipientDistanceOrigin||'caster']+' 기준 · '+rangeDescription+')':'';
  const target=(targetLabel||'대상')+recipientRangeNote;
  if(e.kind==='mindCostDiscount'){
    const value=expression||String(e.amount);
    const discount=e.mindDiscountMode==='percent'&&!value.endsWith('%')?value+'%':value;
    const tuning=(key,unit,zero)=>{
      const value=e.numberExprs?.[key]?describeValue(e.numberExprs[key]):e[key]??effectSettings[e.kind][key][1];
      return value?value+unit:zero;
    };
    return target+' · '+mindDiscountScopes[e.mindDiscountScope||'both']+' '+discount+' 감소 · '+tuning('discountRounds','라운드 유지','전투 종료까지')+' · '+tuning('discountUses','회 적용','횟수 무제한');
  }
  if(e.kind==='consumeConceptTool')return target+' · '+(e.toolName||conceptToolSelectors[e.toolSelector||'current'])+' '+(expression||e.amount)+'개 소모';
  if(e.kind==='discard'){
    const name=e.cardFilter==='specific'?effectCards(extra).find(card=>card.id===e.selectedCardId)?.name||'지정 카드':e.selectedCardName;
    return [target+'의 손패',discardOrders[e.discardOrder||'front'],
      e.discardPosition&&e.discardPosition!=='any'&&discardPositions[e.discardPosition],name,
      e.selectedCardTag&&'태그 '+e.selectedCardTag,
      e.discardKeyword&&'키워드 '+e.discardKeyword+(e.discardKeywordMode&&e.discardKeywordMode!=='any'?' · '+keywordScanModes[e.discardKeywordMode]:''),
      roles[e.discardRole],e.discardCountMode==='all'?'조건에 맞는 카드 전부 버리기':(expression||e.amount)+'장 버리기'
    ].filter(Boolean).join(' · ');
  }
  if(e.kind==='modifyUnitStat')return [target,unitStatOptions[e.unitStat||'maxHp'],unitStatModes[e.unitStatMode||'add'],(expression||String(e.amount))+(e.unitStatMode==='percent'?'%':''),e.unitStatPercentBasis==='maximum'&&'최대 수치 기준'].filter(Boolean).join(' · ');
  if(e.kind==='vanishCards')return [e.vanishOwnerName||target,vanishCardZones[e.cardZone||'hand'],e.selectedCardName||effectCards(extra).find(card=>card.id===e.selectedCardId)?.name,e.selectedCardTag,e.discardKeyword,e.vanishAll?'조건에 맞는 카드 전부 소멸':(expression||e.amount)+'장 소멸'].filter(Boolean).join(' · ');
  if(['autoPlayCard','changeCardTags','transferCards'].includes(e.kind)){
    const index=e.numberExprs?.cardIndex?describeValue(e.numberExprs.cardIndex):e.cardIndex??1;
    const order=e.cardOrder==='manual'?'직접 선택':e.cardOrder==='random'?'무작위 1장':(cardSelectionOrders[e.cardOrder]||cardSelectionOrders.front)+' '+index+'번째';
    const named=e.cardFilter==='specific'?effectCards(extra).find(card=>card.id===e.selectedCardId)?.name||'지정 카드':e.selectedCardName;
    const selected=[target+'의 '+(cardSelectionZones[e.cardZone]||'손패'),named,e.selectedCardTag&&'태그 '+e.selectedCardTag,order].filter(Boolean).join(' · ');
    if(e.kind==='transferCards')return selected+'부터 '+(expression||e.amount||1)+'장 · '+
      cardTransferModes[e.transferMode||'move']+' → '+(e.transferName||cardTransferRecipients[e.transferTo||'self'])+'의 '+
      cardTransferZones[e.transferZone||'hand']+' · '+cardTransferPositions[e.transferPosition||'front']+
      (e.transferTags?.length?' · 태그 '+e.transferTags.join(', '):'');
    if(e.kind==='changeCardTags')return selected+' · '+(e.changedCardTags||[]).join(', ')+' '+(e.cardTagMode==='remove'?'제거':'부여');
    const cost=e.numberExprs?.autoActionCost?describeValue(e.numberExprs.autoActionCost):e.autoActionCost??1;
    const aim=[autoCardTargets[e.autoTarget||'event'],e.autoDistanceOrigin&&e.autoDistanceOrigin!=='caster'&&effectDistanceOrigins[e.autoDistanceOrigin]+' 기준',e.autoTargetCondition&&describeTest(e.autoTargetCondition),e.autoTargetNames,e.autoTargetStack].filter(Boolean).join(' · ');
    return selected+' · '+(e.autoSource==='createCopy'?'사본 생성 후 ':e.autoSource==='copy'?'사본 ':'')+'자동 발동 · '+
      (e.autoCopyTags?.length?'사본에 '+e.autoCopyTags.join(', ')+' 부여 · ':'')+aim+' · '+(e.autoCost==='custom'?'행동력 '+cost+' 소모':autoCardCosts[e.autoCost||'free']);
  }
  if(e.kind==='saveDamageRecord'&&e.damageRead){
    const from={self:'자신',target:'현재 카드 대상',recipient:'효과를 받을 유닛'}[e.damageFrom]||'자신';
    return from+'의 '+describeDamageRecord(e.damageRead)+' → '+target+'의 「'+e.damageName+'」 · '+damageMemoryModes[e.damageMode||'replace'];
  }
  const number=expression||(['awakenBody','inscribeMeaning'].includes(e.kind)&&e.perStack?e.amount*e.perStack:e.amount??1);
  if(['lifeSteal','shieldConversion'].includes(e.kind)){
    const shield=e.kind==='shieldConversion';
    const heal=lifeStealHealers[e.leechHeal]||effectRecipients[e.leechHeal]||lifeStealHealers.dealer;
    const victim=e.leechVictim==='named'?e.leechVictimName:lifeStealVictims[e.leechVictim||'enemy'];
    const value=(key,fallback)=>e.numberExprs?.[key]?describeValue(e.numberExprs[key]):e[key]??fallback;
    const units=(amount,mode)=>amount+(mode==='percent'&&!String(amount).endsWith('%')?'%':'');
    const cap=(key,mode)=>value(key,0)?' (최대 '+units(value(key,0),mode)+')':'';
    const duration=value('duration',1);
    const basis=shield?'방어막이 막은 피해량':lifeStealDamageResources[e.leechResource||'hp']+' · '+
      lifeStealBases[e.leechBasis||'actual']+(e.leechResource==='mind'?'':' · '+lifeStealShieldModes[e.leechShield||'exclude']);
    const output=e.leechRecovery||'hp';
    const main=units(number,e.amountMode??'percent')+cap('healCap',e.capMode);
    const conversion=output==='both'&&e.leechFormula==='split'?
      '체력 '+main+' / 정신력 '+units(value('mindAmount',50),e.mindMode??'percent')+cap('mindCap',e.mindCapMode):
      shieldConversionOutputs[output]+' '+main;
    return '공격자 '+target+' · 방어자 '+victim+' · '+(lifeStealDamageTypes[e.leechDamage]||lifeStealDamageTypes.any)+
      ' · '+basis+' → '+heal+'에게 '+conversion+' · '+(duration===0?'전투 종료까지':duration+'라운드')+
      (e.limit?' · '+effectLimitPeriods[e.limit.period]+' '+e.limit.count+'회':'');
  }
  const displacementOrigin=e.displacementOrigin==='direction'?instantMoveDirections[e.displacementDirection]+'쪽으로':
    e.displacementOrigin==='area'?'보조 사거리 중심 기준':'시전자 위치 기준';
  const phrases={
    push:`${target} · ${displacementOrigin} ${number}칸 밀쳐냄`,pull:`${target} · ${displacementOrigin} ${number}칸 끌어옴`,
    stack:e.tag?`${target}에게 ${e.tag} ${number} 부여`:'부여할 중첩을 선택하세요.',
    remove:`${target}의 ${e.tag||'상태'} ${number} 제거`,draw:`${target}이 카드 ${number}장 뽑기`,
    damage:`${target}에게 추가 피해 ${number}`,percent:`기본 피해의 ${number}%를 추가로 가한다`,
    perStack:`소모한 중첩의 총 위력 1당 피해 ${number}`,heal:`${target}의 체력 ${number} 회복`,
    shield:`${target}에게 보호막 ${number}`,mind:`${target}의 정신력 ${number} 회복`,
    drain:`${target}에게 정신 피해 ${number}`,return:'이 카드를 손으로 가져온다',exile:'이 카드를 전투에서 제외',replay:'이 카드를 한 번 더 사용',replayHit:'이 타격만 한 번 더 사용'
  };
  const added=newEffects[e.kind]?.[3].replace('{n}',String((signedEffects.includes(e.kind)||ratioEffects[e.kind]?.[1]===0)?signedAmount(number):number)).replace('지정 중첩',e.tag||'지정 중첩');
  if(e.kind==='triggerKeyword'){
    return (target||'대상')+'의 '+(e.tag||'지정 키워드')+' · '+
      keywordTriggerTimings[e.keywordTriggerWhen||'turnEnd']+' 효과 '+number+'회 강제 발동'+
      (e.numberExprs?.keywordTriggerSpend||e.keywordTriggerSpend?' · 1회당 횟수 '+(e.numberExprs?.keywordTriggerSpend?
        describeValue(e.numberExprs.keywordTriggerSpend):e.keywordTriggerSpend)+' 즉시 차감':'')+
      (e.limit?' · '+effectLimitPeriods[e.limit.period]+' '+e.limit.count+'회':'');
  }
  const fixed=e.kind==='copyFixed'?effectCards(extra).find(c=>c.id===e.copyId)?.name:null;
  const ratio=ratioEffects[e.kind];
  const ratioText=e.kind==='healthCost'&&e.amountMode==='percent'
    ?healthBases[e.healthBasis||'max']+'의 '+number+'% 지불 · 최소 1 소모, 체력이 1 이상 남을 때 성공'
    :e.kind==='mindCost'&&e.amountMode==='percent'
    ?'최대 정신력의 '+number+'% 지불 · 0에 도달하면 폭주 위기'
    :e.kind==='damageDebt'
    ?target+' · 다음 적 공격의 체력 피해 '+number+(e.amountMode==='fixed'?'':'%')+'를 다음 '+(e.deferRounds||1)+'라운드에 걸쳐 종료 시 정산'
    :e.kind==='poison'
    ?target+' · '+(e.amountMode==='percent'?(effectRatioBases[e.ratioBasis]||healthBases[e.healthBasis||'max'])+'의 '+number+'%':number)+' 지속 피해'+
      (e.dotRounds?' · '+e.dotRounds+'라운드 동안 라운드 종료마다':' · 라운드 종료마다 피해 1 감소')
    :e.amountMode==='percent'&&e.ratioBasis&&ratio
    ?target+' · '+(e.ratioStackTag?e.ratioStackTag+' ':'')+effectRatioBases[e.ratioBasis]+'의 '+number+'%를 '+ratio[0]+' 수치로 적용'
    :(e.amountMode==='percent'||e.amountMode==null&&percentageDefaults.includes(e.kind))&&ratio
    ?(ratio[2]?target+' · '+(healthRatioEffects.includes(e.kind)?healthBases[e.healthBasis||'max']:ratio[2])+' 기준 ': '')+ratio[0]+' '+(expression||signed(ratio[1]?ratio[1]*number:number))+'%'
    :null;
  const amplifyText=e.kind==='amplifyHit'
    ?(e.amplifyTarget==='number'?e.amplifyIndex+'타':amplifyHitTargets[e.amplifyTarget||'next'])+'의 효과 수치 +'+number+(e.amountMode==='percent'?'%':'')
    :null;
  const consumed=e.consumeAmount==='all'?'전부':e.amountMode==='percent'&&e.ratioBasis?
    effectRatioBases[e.ratioBasis]+'의 '+number+'%':'최대 '+number;
  const consumeText=e.kind==='consume'
    ?target+(e.to==='allEnemies'?(e.consumeScope==='total'?'에게서 합산':' 각각에게서'):'에게서')+
      ' '+(e.tag||'지정 중첩')+' '+consumed+' 소모'+
      (e.to==='allEnemies'&&e.consumeScope==='total'?' · '+stackConsumePriorities[e.consumePriority||'lowestHp']+' 우선':'')
    :null;
  const stackAxisText=e.stackAxes&&['stack','consume','remove','transferApplierStack'].includes(e.kind)?(()=>{
    const numbers=[['axisPower','위력'],['axisCount','횟수']].flatMap(([key,label])=>{
      const expr=e.numberExprs?.[key];
      const value=expr?describeValue(expr):e[key];
      if(value==null)return [];
      if(e[key+'Mode']!=='percent')return [label+' '+value];
      const basis=stackRatioBases[e[key+'Basis']]||'중첩';
      return [label+' '+(e[key+'Tag']||e.tag||'지정 중첩')+' · '+basis+' 기준 '+value+'%'];
    });
    if(e.kind==='transferApplierStack')return '부여자 → 보유자 · '+e.tag+' '+numbers.join(' · ');
    const action={stack:'부여',consume:'소모',remove:'제거'}[e.kind];
    return target+(e.kind==='stack'?'에게':'에게서')+' '+(e.tag||'지정 중첩')+
      (numbers.length?' '+numbers.join(' · '):'')+' '+action;
  })():null;
  const text=(stackAxisText||amplifyText||consumeText||ratioText||(added?target+' · '+added:phrases[e.kind]||effects[e.kind]+' '+(ratio?.[1]===0?signedAmount(number):number)))+(fixed?' · '+fixed:'')+(e.scaleDiscard?' · 수치 × 대가로 버린 카드 수':e.scaleResource?' · 수치 × '+resourceScales[e.scaleResource]:'');
  const payment=e.scaleCost;
  const paymentBase=e.scaleDiscard?'현재 손패':e.scaleResource==='mind'?'최대 정신력':healthBases[payment?.healthBasis||'max'];
  const resource=e.scaleDiscard?'손패':e.scaleResource==='mind'?'정신력':'체력';
  const paymentText=payment?' · '+(payment.mode==='percent'?paymentBase+'의 '+payment.amount+'%':resource+' '+payment.amount+(e.scaleDiscard?'장':''))+' 소비':'';
  const tuningEntries=e.kind==='incomingDamage'&&e.incomingMode!=='limited'?[]:Object.entries(effectSettings[e.kind]||{});
  const tuning=tuningEntries
    .map(([key,[label,defaultValue]])=>label+' '+(e.numberExprs?.[key]?describeValue(e.numberExprs[key]):e[key]??defaultValue)).join(' · ');
  let summary=(tuning?text+' · '+tuning:text)+paymentText;
  if(e.kind==='incomingDamage'&&e.incomingMode==='limited'){
    const value=e.amountExpr?describeValue(e.amountExpr):signed(e.amount);
    const uses=e.numberExprs?.incomingUses?describeValue(e.numberExprs.incomingUses):e.incomingUses;
    const rounds=e.numberExprs?.incomingRounds?describeValue(e.numberExprs.incomingRounds):e.incomingRounds;
    summary=target+' · 받는 피해 '+value+(e.amountMode==='percent'?'%':'')+' · '+(incomingDamageTriggers[e.incomingTrigger]||incomingDamageTriggers.strike)+
      ' · '+(uses?uses+'회':'횟수 무제한')+' · '+(rounds?rounds+'라운드':'전투 종료까지')+paymentText;
  }
  if(stackGrantEffects.includes(e.kind)){
    if(!e.stackAxes&&(e.stackPower||e.kind==='stack'))summary+=' · 1회당 위력 '+(e.stackPower||1);
    if(e.stackPowerCap)summary+=' · 1회당 위력 최대 '+e.stackPowerCap;
    if(e.stackCap)summary+=' · 최대 '+e.stackCap+'회';
    for(const [key,[label]] of Object.entries(stackGainLimits)){
      const value=e.numberExprs?.[key]?describeValue(e.numberExprs[key]):e[key];
      if(value!=null)summary+=' · '+label+' '+value;
    }
  }
  if(e.kind==='hearDemon')summary+=' · 종료 시 정신력 '+mentalCrisisThreshold+' 이하이고 유혹 '+temptationLimit+' 이상이면 정신력 −'+temptationStrain;
  return summary+(e.limit?' · '+effectLimitPeriods[e.limit.period]+' '+e.limit.count+'회':'');
}
function effectConditionText(e,extra=[]){
  let flow=describeFlow(e.flow);
  if(e.delayWhen){
    const rounds=e.numberExprs?.delayRounds?describeValue(e.numberExprs.delayRounds):e.delayRounds??0;
    const phase=e.delayWhen==='actionTurn'?delayedEffectAnchors[e.delayAnchor||'actor']:delayedEffectPhases[e.delayWhen];
    flow+='['+(rounds===0?'같은 턴부터':rounds+'턴 후')+' · '+phase+'] ';
  }
  if(randomEffectRecipients.includes(e.to)){
    const count=e.numberExprs?.recipientCount?describeValue(e.numberExprs.recipientCount):e.recipientCount??1;
    flow+='['+cardTargetFactions[e.recipientDistanceFaction||'enemy']+' · '+count+'명] ';
  }
  if(e.when==='beforeStackGrant'){
    flow+='['+stackGrantSources[e.grantSource||'card']+' · '+stackGrantRecipients[e.grantRecipient||'enemy']+
      (e.grantKeyword?' · '+e.grantKeyword:'')+'] ';
  }
  if(e.when==='keywordActivated'&&e.pendingKeyword)flow+='['+e.pendingKeyword+'] ';
  if(damageFilterTimings.includes(e.when)){
    const filters=[e.pendingResource&&e.pendingResource!=='any'?pendingDamageResources[e.pendingResource]:'',
      e.pendingType&&e.pendingType!=='any'?pendingDamageTypes[e.pendingType]:'',e.pendingKeyword].filter(Boolean);
    if(filters.length)flow+='['+filters.join(' · ')+'] ';
  }
  if(cardZoneTimings.includes(e.when)){
    const card=e.zoneCard==='specific'?effectCards(extra).find(item=>item.id===e.zoneCardId)?.name||'지정 카드':
      e.zoneCard==='named'?e.zoneCardName:zoneCardFilters[e.zoneCard];
    const owner=e.zoneOwner==='named'?e.zoneOwnerName:zoneOwnerFilters[e.zoneOwner];
    if(card&&owner)flow+='['+owner+' · '+card+'] ';
  }
  if(e.conditionScan)flow+='['+describeCombatScan(e.conditionScan)+'] ';
  if(!e.condition)return flow;
  if(e.condition==='cardUsed'){
    const card=effectCards(extra).find(card=>card.id===e.conditionCardId);
    return flow+'[「'+(card?.name||'지정 카드')+'」 사용 시] ';
  }
  if(Object.hasOwn(diceConditions,e.condition))return flow+'[주사위 눈의 합 '+e.threshold+' '+diceConditions[e.condition]+'] ';
  if(Object.hasOwn(keywordGainConditions,e.condition))return flow+'['+describeKeywordGain(e)+'] ';
  const stackCondition=['stack','stackAtMost'].includes(e.condition);
  const condition=stackCondition?(e.conditionStackTag||e.tag||'중첩')+' '+e.threshold+(e.condition==='stack'?' 이상':' 이하'):
    (effectConditions[e.condition]||bossConditionLabels[e.condition]);
  const threshold=stackCondition||flagConditions.includes(e.condition)||Object.hasOwn(bossConditionLabels,e.condition)?'':' '+e.threshold;
  return flow+'['+condition+threshold+'] ';
}
function effectConditionKey(effect){
  const canonical=value=>Array.isArray(value)?value.map(canonical):
    value&&typeof value==='object'?Object.fromEntries(Object.keys(value).sort().map(key=>[key,canonical(value[key])])):value;
  const timing=['when','hitIndex','reactionRounds','durationPolicy','durationCap'];
  const condition=['condition','threshold','thresholdExpr','conditionCardId','conditionStackTag','conditionScan','keywordGainMode','keywordGainTag','keywordGainRecipient','keywordGainName','delayWhen','delayRounds','delayAnchor',
    'zoneCard','zoneOwner','zoneCardId','zoneCardName','zoneOwnerName','pendingResource','pendingType','pendingKeyword','grantSource','grantRecipient','grantKeyword'];
  const fields=Object.fromEntries([...timing,...condition].map(key=>[key,effect[key]])
    .filter(([key,value])=>value!=null&&value!==''&&!(key==='threshold'&&!effect.condition)&&
      !(value===0&&['hitIndex','reactionRounds','durationCap'].includes(key))&&!(key==='durationPolicy'&&value==='default')));
  return JSON.stringify(canonical({...fields,
    randomRecipients:randomEffectRecipients.includes(effect.to)?
      [effect.recipientDistanceFaction||'enemy',effect.numberExprs?.recipientCount??effect.recipientCount??1]:null,
    stackCondition:effect.condition==='stack'?effect.conditionStackTag||effect.tag:null,
    numericTiming:Object.fromEntries(['threshold','durationCap','reactionRounds','delayRounds'].filter(key=>effect.numberExprs?.[key])
      .map(key=>[key,effect.numberExprs[key]])),
    flow:(effect.flow||[]).map(({id,...step})=>step)
  }));
}
function effectDetails(rows,{cards=[],render,renderHeading,extra=[]}={}){
  if(!rows.length&&!extra.length)return [];
  const disclosure=el('details',undefined,{class:'effect-details'});
  disclosure.append(el('summary','상세 효과'+(rows.length?' '+rows.length+'개':'')));
  const groups=new Map();
  for(const effect of rows){
    const key=effectConditionKey(effect);
    if(!groups.has(key))groups.set(key,[]);
    groups.get(key).push(effect);
  }
  for(const entries of groups.values()){
    const first=entries[0];
    const section=el('div',undefined,{class:'effect-detail-group'});
    const heading=el('div',undefined,{class:'effect-detail-heading'});
    const timing=effectTiming(first);
    const condition=effectConditionText(first,cards).trim();
    const label=renderHeading?renderHeading(timing):el('strong',timing);
    label.classList.add('effect-detail-timing');
    heading.append(label);
    if(condition){
      const conditionText=renderHeading?renderHeading(condition):el('span',condition);
      conditionText.classList.add('effect-detail-condition');
      heading.append(conditionText);
    }
    const list=el('ul',undefined,{class:'effect-detail-list'});
    for(const effect of entries){
      const line=render?render(effect):el('li',effectSentence(effect,cards));
      if(!render&&effect.flavor)line.append(flavorText(effect.flavor));
      list.append(line);
    }
    section.append(heading,list);
    disclosure.append(section);
  }
  if(extra.length){
    const list=el('ul',undefined,{class:'effect-detail-list'});
    list.append(...extra.map(line=>el('li',line)));
    disclosure.append(list);
  }
  return [disclosure];
}
function authoredEffects(item,cards=[]){
  return [
    ...(item.notes?[el('p',item.notes,{class:'authored-description'})]:[]),
    ...(item.flavor?[flavorText(item.flavor)]:[]),
    ...effectDetails((item.effects||[]).map(normalizeDamageTiming),{cards})
  ];
}
function readEffect(row){
  const controls=[...row.querySelectorAll('[name]'),...(row.amountPart?.querySelectorAll('[name]')||[])];
  const {scaleBy,scaleCostMode,scaleCostAmount,scaleHealthBasis,limitPeriod,limitCount,...effect}=Object.fromEntries(controls.map(x=>[x.name,x.type==='number'?Number(x.value):x.value]));
  if(effect.kind==='vanishCards')effect.vanishAll=effect.vanishAll==='all';
  if(effect.kind==='changeCardTags')effect.changedCardTags=parseCardTags(effect.changedCardTags);
  if(effect.kind==='transferCards'){
    effect.transferTags=parseCardTags(effect.transferTags);
    effect.transferAll=effect.transferMode==='copy'&&effect.transferAll==='all';
  }
  if(effect.autoSource==='createCopy')effect.autoCopyTags=parseCardTags(effect.autoCopyTags);
  else delete effect.autoCopyTags;
  if(effect.autoTarget==='condition')effect.autoTargetCondition=row.autoTargetCondition;
  if(effect.cardFilter!=='specific')delete effect.selectedCardId;
  if(effect.cardFilter!=='named')delete effect.selectedCardName;
  if(row.readCardPatch)Object.assign(effect,row.readCardPatch());
  if(row.readUnitTemplate)Object.assign(effect,row.readUnitTemplate());
  if(!effect.delayWhen){delete effect.delayRounds;delete effect.delayAnchor;}
  else if(effect.delayWhen!=='actionTurn')delete effect.delayAnchor;
  if(!effect.repeatWhen){delete effect.repeatRounds;delete effect.repeatUses;}
  if(!randomEffectRecipients.includes(effect.to))delete effect.recipientCount;
  if(row.conditionScans?.[effect.condition]){
    effect.conditionScan=row.conditionScans[effect.condition].value();
    effect.condition='';
  }
  if(row.recipientScans?.[effect.to])effect.recipientScan=row.recipientScans[effect.to].value();
  if(row.damageReadEditor)effect.damageRead=row.damageReadEditor.value();
  if(effect.to==='keywordHolders')effect.recipientKeyword={tag:effect.recipientKeywordTag,scope:effect.recipientKeywordScope,zone:effect.recipientKeywordZone,mode:effect.recipientKeywordMode,minimum:effect.recipientKeywordMinimum,names:effect.recipientKeywordNames};
  for(const key of Object.keys(effect))if(key.startsWith('recipientKeyword')&&key!=='recipientKeyword')delete effect[key];
  effect.stackAxes=!!row.axesEdited&&effect.consumeAmount!=='all';
  for(const axis of ['axisPower','axisCount'])if(!effect.stackAxes||effect[axis+'Mode']!=='percent'){
    delete effect[axis+'Mode'];delete effect[axis+'Basis'];delete effect[axis+'Tag'];
  }
  if(!effect.ratioBasis?.includes('Stack'))delete effect.ratioStackTag;
  for(const key of ['axisPower','axisCount'])if(!effect.stackAxes||row.querySelector('[name='+key+']')?.value==='')delete effect[key];
  if(effect.kind==='stack'&&effect.tag==='탐닉'){
    delete effect.axisPower;
    delete effect.axisPowerMode;
    delete effect.axisPowerBasis;
    delete effect.axisPowerTag;
  }
  if(effect.kind==='transferApplierStack')effect.amount=1;
  const all=effect.kind==='consume'&&effect.consumeAmount==='all';
  if(all||unnumberedEffects.includes(effect.kind))effect.amount=1;
  if(!effect.ratioBasis||effect.amountMode!=='percent')delete effect.ratioBasis;
  effect.gmOnly=row.querySelector('[name=gmOnly]')?.checked===true;
  if(!effect.gmOnly)delete effect.publicHint;
  if(!effect.dotRounds)delete effect.dotRounds;
  if(!effect.shieldCap)delete effect.shieldCap;
  if(effect.durationPolicy==='default'||row.querySelector('[name=durationPolicy]')?.closest('label')?.hidden){
    delete effect.durationPolicy;
    delete effect.durationCap;
  }
  if(!effect.durationCap)delete effect.durationCap;
  if(effect.when!=='beforeStackGrant'){
    delete effect.grantSource;delete effect.grantRecipient;delete effect.grantKeyword;
  }
  if(!damageFilterTimings.includes(effect.when)){
    delete effect.pendingResource;delete effect.pendingType;
    if(effect.when!=='keywordActivated')delete effect.pendingKeyword;
  }
  if(!cardZoneTimings.includes(effect.when)){
    delete effect.zoneCard;
    delete effect.zoneOwner;
  }
  if(effect.zoneCard!=='specific')delete effect.zoneCardId;
  if(effect.zoneCard!=='named')delete effect.zoneCardName;
  if(effect.zoneOwner!=='named')delete effect.zoneOwnerName;
  for(const key of ['stackCap','stackPower','stackPowerCap',...Object.keys(stackGainLimits)])if(!effect[key])delete effect[key];
  if(!all&&effect.discardCountMode!=='all'&&scaleBy){
    if(scaleBy==='discard')effect.scaleDiscard=true;
    else effect.scaleResource=scaleBy;
    if(scaleCostMode)effect.scaleCost={mode:scaleCostMode,amount:scaleCostAmount,healthBasis:scaleHealthBasis};
  }
  if(limitPeriod&&limitPeriod!=='none')effect.limit={period:limitPeriod,count:limitCount};
  else delete effect.limitGroup;
  return effect;
}
function effectTiming(effect){
  const cap=effect.numberExprs?.durationCap?describeValue(effect.numberExprs.durationCap):effect.durationCap;
  return (effect.hitIndex?effect.hitIndex+'타 · ':'')+timings[effect.when]+
    (effect.reactionRounds?' · 사용 라운드부터 '+effect.reactionRounds+'라운드':'')+
    (effect.durationPolicy?' · '+durationPolicies[effect.durationPolicy]:'')+(cap?' · 유지 상한 '+cap+'라운드':'');
}
function effectWorkspace(initial,{scoped=false,passive=false,stack=false,mindKind,onChange}){
  // Events describe when a block runs. They never gate placement of an effect.
  const available=kind=>!mindKind||kind===mindKind;
  const events=timings;
  const families={...effectFamilies};
  const listed=new Set(Object.values(families).flat());
  families['기타 효과']=Object.keys(effects).filter(kind=>!listed.has(kind)&&!legacyCriticalStackEffects.includes(kind));
  return blockWorkspace({
    events,effects,families,initial:initial.map(effect=>normalizeIncomingDamage(normalizeStackTransfer(normalizeStackGrantAdjustment(normalizeDamageTiming(effect))))),available,readEffect,
    stackSelect:(value,onChange)=>searchableSelect('조건 중첩',stackSelect(value,onChange)),
    cardChoices:Object.fromEntries((passive?effectCards():[...state.defaults,...state.profile.cards]).map(card=>[card.id,card.name])),
    defaultEffect(kind,when){
      const config=newEffects[kind];
      const preferred=config?.[1]||suggestedTiming[kind]||'hit';
      return {kind,...(when==='beforeStackGrant'?{grantSource:'any',grantRecipient:'any'}:{}),when:when||(legacyHitEvents.includes(preferred)?'hit':preferred),
        to:mindKind||cardZoneTimings.includes(when)||['replayHit','amplifyHit',...stagedPowerEffects].includes(kind)?'self':config?.[2]||(selfEffects.has(kind)?'self':'target'),
        amount:['amplifyHit','healCut','hitLeech','lifeSteal','shieldConversion'].includes(kind)?50:1,...(kind==='poison'?{dotRounds:2}:{}),
        ...(kind==='amplifyHit'?{amountMode:'percent'}:{})};
    },
    makeEffect:(row,when,testEditor,numberSocket)=>effectRow({...row,when},onChange,scoped,passive,stack,mindKind,testEditor,numberSocket),onChange
  });
}
function effectRow(row,refresh,scoped,passive,stack,mindKind,testEditor,numberSocket){
  const x=el('details',undefined,{class:'effect-tile'});
  const title=el('summary');
  const fields=el('div',undefined,{class:'effect'});
  const staged=stagedPowerEffects.includes(row.kind);
  const powerAdjustment=Object.hasOwn(powerAdjustmentStages,row.kind);
  const cardPropertyChange=row.kind==='modifyCardProperties';
  const powerMode=select('powerMode',Object.entries(powerAdjustmentModes),row.powerMode||'status');
  const powerStacking=select('powerStacking',Object.entries(powerAdjustmentStacking),row.powerStacking||'replace');
  const powerLifetime=group(field('재적용 방식',powerStacking));
  const cardGeometry=el('fieldset',undefined,{class:'stack full'});
  const replace=row.kind==='replaceCard';
  const when=input('when',row.when,'hidden');
  const pendingResource=select('pendingResource',Object.entries(pendingDamageResources),
    row.pendingResource||(row.kind==='damageFloor'?'hp':row.kind==='mindDamageFloor'?'mind':'any'));
  const pendingType=select('pendingType',Object.entries(pendingDamageTypes),row.pendingType||'any');
  const pendingKeyword=stackSelect(row.pendingKeyword||'',undefined,'pendingKeyword');
  pendingKeyword.required=false;
  const damageFilters=group(field('피해 자원',pendingResource),field('피해 유형',pendingType),
    searchableSelect('피해를 일으킨 키워드 (선택)',pendingKeyword));
  const grantSource=select('grantSource',Object.entries(stackGrantSources),row.grantSource||'card');
  const grantRecipient=select('grantRecipient',Object.entries(stackGrantRecipients),row.grantRecipient||'enemy');
  const grantKeyword=stackSelect(row.grantKeyword||'',undefined,'grantKeyword');
  grantKeyword.required=false;
  const grantKeywordField=searchableSelect('부여 효과를 낸 키워드 (선택)',grantKeyword);
  const grantFilters=group(field('부여 출처',grantSource),field('중첩을 받는 대상',grantRecipient),grantKeywordField);
  const reactionRounds=input('reactionRounds',row.reactionRounds??0,'number',{min:0,max:maxStatusRounds,required:true});
  const reactionField=field('카드 발동 후 지속 라운드 (0이면 예약·대기 중만)',reactionRounds);
  const stackScale=stack?[field('효과 수치',select('scaleStack',[['fixed','입력한 수치'],['count','입력한 수치 × 보유 중첩 수']],row.scaleStack||'fixed'))]:[];
  const ratio=ratioEffects[row.kind];
  const amplify=row.kind==='amplifyHit';
  const canSign=signedEffects.includes(row.kind)||ratio?.[1]===0;
  const unitCap=['modifyUnitStat','healingCeiling','damageCeiling'].includes(row.kind);
  const legacyAwakening=['awakenBody','inscribeMeaning'].includes(row.kind);
  const amount=input('amount',(row.amount??1)*(legacyAwakening?(row.perStack??1):1),'number',
    {min:canSign?(scalableDamageEffects.includes(row.kind)?-maxBattleNumber:unitCap?-99999:-100):unitCap?0:1,max:scalableDamageEffects.includes(row.kind)?maxBattleNumber:unitCap?99999:legacyAwakening?10000:amplify?300:row.kind==='blockAction'?maxStatusRounds:row.kind==='reduceActions'?maxActions:row.kind==='damageFloor'?999:row.kind==='triggerKeyword'?maxKeywordTriggers:100,required:true});
  const mode=select('amountMode',[['fixed','고정값'],['percent','비율 (%)']],row.amountMode||(row.kind==='damageDebt'||percentageDefaults.includes(row.kind)?'percent':'fixed'));
  const duration=row.kind==='damageDebt'
    ?[field('분할 라운드 수',input('deferRounds',row.deferRounds??1,'number',{min:1,max:maxDeferralRounds,required:true}))]
    :row.kind==='poison'
    ?[field('지속 라운드 (이번 라운드 포함)',input('dotRounds',row.dotRounds??'','number',{min:1,max:maxStatusRounds,placeholder:'비우면 매 라운드 피해 1 감소'}))]
    :[];
  const settings=Object.entries(effectSettings[row.kind]||{}).map(([key,[label,defaultValue,min,max]])=>
    field(label,input(key,row[key]??defaultValue,'number',{min,max,required:true})));
  if(powerAdjustment||cardPropertyChange)powerLifetime.append(...settings.splice(0,3));
  const coefficient=row.kind==='modifyCoefficientPower';
  const powerOptions=powerAdjustment||cardPropertyChange?[
    field('적용 기간',powerMode),
    ...(powerAdjustment?[field('판정 종류',select('powerCheck',Object.entries(powerAdjustmentChecks),row.powerCheck||'any'))]:[]),
    ...(coefficient?[field('증감할 능력치 계수',select('powerStat',Object.entries(powerCoefficientStats),row.powerStat||'strength')),
      note('고정값은 계수에 퍼센트포인트를 더하거나 빼고, 비율은 계수 자체를 비례 조정해요. 해당 계수가 들어간 위력 수식에만 적용돼요.')]:[]),
    field('카드 유형 제한',select('powerCardRole',[['any','모든 카드 유형'],...Object.entries(roles)],row.powerCardRole||'any')),
    powerLifetime,
    note(cardPropertyChange?'조건에 맞는 카드를 실제로 발동할 때 1회 소모돼요.':'유지 효과는 조건을 만족한 행동 판정마다 1회 소모돼요. 같은 합을 다시 굴리거나 여러 타수에 적용해도 1회만 소모돼요.')
  ]:[];
  const attackRule=Object.hasOwn(attackRuleOptions,row.kind);
  const attackRuleFields=attackRule?[field('적용 방식',select('attackOption',Object.entries(attackRuleOptions[row.kind]),
    row.attackOption??Object.keys(attackRuleOptions[row.kind])[0])),note('발동할 때 처리 중인 카드가 있으면 그 카드에 적용해요.')]:[];
  const incomingMode=select('incomingMode',[['round','이번 라운드 동안'],['limited','적용 횟수와 기간 지정']],row.incomingMode||'round');
  const incomingTrigger=field('횟수를 소모할 피해',select('incomingTrigger',Object.entries(incomingDamageTriggers),row.incomingTrigger||'strike'));
  const incomingFields=row.kind==='incomingDamage'?[field('적용 기간',incomingMode),incomingTrigger]:[];
  const syncIncoming=()=>{
    const limited=incomingMode.value==='limited'&&when.value!=='held';
    incomingTrigger.hidden=!limited;
    for(const label of settings)label.hidden=!limited;
  };
  const mindDiscountFields=row.kind==='mindCostDiscount'?[
    field('감소 방식',select('mindDiscountMode',Object.entries(mindDiscountModes),row.mindDiscountMode||'fixed')),
    field('감소시킬 비용',select('mindDiscountScope',Object.entries(mindDiscountScopes),row.mindDiscountScope||'both')),
    note('실제로 줄인 결제마다 적용 횟수 1을 소모해요. 같은 블록의 재부여는 기간과 횟수를 갱신해요.')
  ]:[];
  const adjustmentFields=row.kind==='adjustStackGrant'?group(...[
    ['powerAdjustMode','위력 보정 방식'],['countAdjustMode','횟수 보정 방식']
  ].map(([key,label],index)=>{
    const axis=el('div',undefined,{class:'stack'});
    axis.append(field(label,select(key,Object.entries(stackGrantAdjustModes),row[key]||'add')),settings[index]);
    return axis;
  })):null;
  const keywordTriggerFields=row.kind==='triggerKeyword'?[
    field('실행할 키워드 이벤트',select('keywordTriggerWhen',Object.entries(keywordTriggerTimings),row.keywordTriggerWhen||'turnEnd')),
    field('키워드 효과의 상대',select('keywordTriggerTarget',Object.entries(keywordTriggerTargets),row.keywordTriggerTarget||'source')),
    note('지정한 이벤트의 효과만 실행해요. 차감량을 설정하면 발동 직후마다 횟수를 줄이고, 남은 중첩이 없으면 반복을 멈춰요.')
  ]:[];
  const moveFields=[];
  let syncMoveFields=()=>{};
  if(row.kind==='move'){
    const menu=(name,options,fallback)=>select(name,Object.entries(options),row[name]||fallback);
    const moveMode=menu('moveMode',instantMoveModes,'approach');
    const direction=field('전장 기준 이동 방향',menu('moveDirection',instantMoveDirections,'e'));
    const order=menu('moveOrder',instantMoveOrders,'nearest');
    const test=menu('moveTest',instantMoveStackTests,'any');
    const tag=stackSelect(row.moveTag||'',undefined,'moveTag');
    const tagField=searchableSelect('기준 중첩',tag);
    const metric=field('중첩 수치 기준',menu('moveMetric',instantMoveStackMetrics,'count'));
    const minimum=field('중첩 최소값',input('moveMin',row.moveMin??1,'number',{min:0,max:9999}));
    const maximum=field('중첩 최대값',input('moveMax',row.moveMax??999,'number',{min:0,max:9999}));
    const relative=group(field('어떤 유닛을 기준으로?',menu('moveAnchor',instantMoveAnchors,'enemy')),
      field('후보 중 우선순위',order),field('기준 유닛의 어느 쪽?',menu('moveOffset',instantMoveOffsets,'behind')),
      field('중첩 필터',test),tagField,metric,minimum,maximum,
      note('앞·뒤·왼쪽·오른쪽은 이동 유닛에서 기준 유닛을 향하는 방향 기준이에요. 수치는 기준 유닛과 떨어질 칸 수예요.'));
    const choosing=note('공격 후 효과 처리에서 이동할 칸을 선택하고 ‘즉시 이동 확정’을 누르세요. 움직인 거리만큼 즉시 이동력이 줄어요.');
    syncMoveFields=()=>{
      direction.hidden=moveMode.value!=='direction';
      relative.hidden=moveMode.value!=='relative';
      const range=['inside','outside'].includes(test.value);
      const stackOrder=['mostStacks','fewestStacks'].includes(order.value);
      tagField.hidden=test.value==='any'&&!stackOrder;
      tag.required=!relative.hidden&&!tagField.hidden;
      metric.hidden=!range&&!stackOrder;
      minimum.hidden=maximum.hidden=!range;
      choosing.hidden=moveMode.value!=='choose';
    };
    moveFields.push(field('즉시 이동 방식',moveMode),direction,relative,choosing);
  }
  if(['push','pull'].includes(row.kind)){
    const origin=select('displacementOrigin',Object.entries(displacementOrigins),row.displacementOrigin||'caster');
    const direction=select('displacementDirection',Object.entries(instantMoveDirections),row.displacementDirection||'e');
    const directionField=field('이동할 전장 방향',direction);
    const areaHint=note('보조 사거리가 있는 카드에서 지정한 대상이나 타일을 기준으로 적용해요. 중심 칸 자체의 대상에는 방향이 생기지 않아요.');
    syncMoveFields=()=>{
      directionField.hidden=direction.disabled=origin.value!=='direction';
      areaHint.hidden=origin.value!=='area';
    };
    moveFields.push(field(row.kind==='push'?'넉백 기준':'끌어오기 기준',origin),directionField,areaHint);
  }
  const saveDamageFields=[];
  if(row.kind==='saveDamageRecord'){
    x.damageReadEditor=damageRecordEditor(row.damageRead,undefined,{memory:false});
    saveDamageFields.push(field('기록 이름',input('damageName',row.damageName||'피해 기록','text',{required:true,maxlength:maxDamageMemoryName})),
      field('어느 유닛의 피해를 저장?',select('damageFrom',[['self','자신'],['target','현재 카드 대상'],['recipient','효과를 받을 유닛']],row.damageFrom||'self')),
      field('같은 이름에 저장할 때',select('damageMode',Object.entries(damageMemoryModes),row.damageMode||'replace')),
      x.damageReadEditor, note('지정한 피해 수치를 효과를 받은 유닛에게 기록해요. 조건과 연산 파츠에서 같은 이름으로 읽을 수 있어요.'));
  }
  const shieldConversion=row.kind==='shieldConversion';
  const leech=shieldConversion||row.kind==='lifeSteal';
  const leechResource=leech&&!shieldConversion?select('leechResource',Object.entries(lifeStealDamageResources),row.leechResource||'hp'):null;
  const leechShield=leechResource?field('방어막에 막힌 피해',select('leechShield',Object.entries(lifeStealShieldModes),row.leechShield||'exclude')):null;
  const output=leech?select('leechRecovery',Object.entries(shieldConversion?shieldConversionOutputs:lifeStealRecoveryResources),row.leechRecovery||'hp'):null;
  const formula=leech?select('leechFormula',Object.entries(damageConversionFormulaModes),row.leechFormula||'shared'):null;
  const formulaField=leech?field('두 자원의 계산 방식',formula):null;
  const victim=leech?select('leechVictim',Object.entries(lifeStealVictims),row.leechVictim||'enemy'):null;
  const victimName=leech?input('leechVictimName',row.leechVictimName||'','text',{maxlength:80}):null;
  const victimNameField=leech?field('피해를 입는 캐릭터 이름',victimName):null;
  const unitField=(label,key,fallback)=>field(label,select(key,Object.entries(damageConversionUnits),row[key]||fallback));
  const mentalFields=leech?[
    unitField('정신력 변환 단위','mindMode','percent'),unitField('정신력 상한 단위','mindCapMode','fixed')
  ]:[];
  const leechFields=leech?[
    ...(leechResource?[field('입힌 피해 유형',leechResource),
      field('흡수량을 계산할 기준',select('leechBasis',Object.entries(lifeStealBases),row.leechBasis||'actual')),leechShield]:[]),
    field('피해 출처',select('leechDamage',Object.entries(lifeStealDamageTypes),row.leechDamage||'any')),
    field(shieldConversion?'누구의 방어막이 막을 때?':'누가 피해를 입을 때?',victim),victimNameField,
    field('누구에게 적용할까?',select('leechHeal',[...Object.entries(lifeStealHealers),
      ...Object.entries(effectRecipients).filter(([key])=>!['target','primary','secondary','self','keywordHolders'].includes(key))],row.leechHeal||'dealer')),
    field(shieldConversion?'변환할 자원':'회복할 자원',output),formulaField,
    unitField('피해 1회당 상한 단위','capMode','fixed'),...mentalFields,
    note(shieldConversion?'방어막이 실제로 막은 피해량을 변환해요.':
      '피해 감소 적용 후는 줄어든 체력·정신력을 기준으로 해요. 상한을 비율로 지정하면 선택한 기준 피해량에 적용해요.')
  ]:[];
  const grantsShield=shieldGrantEffects.includes(row.kind);
  const shieldFields=grantsShield?[
    field('보호막 유지 라운드 (0은 만료 없음)',input('shieldDuration',row.shieldDuration??0,'number',{min:0,max:maxStatusRounds,required:true})),
    field('보호막 합산 방식',select('stackMode',Object.entries(shieldStackModes),row.stackMode||'add')),
    field('출처별 보호막 상한',input('shieldCap',row.shieldCap??'','number',{min:1,max:999,placeholder:'제한 없음'})),
    field('같은 슬롯으로 합칠 출처 이름',input('shieldSource',row.shieldSource||'','text',{maxlength:40}))
  ]:[];
  const durationPolicy=select('durationPolicy',Object.entries(durationPolicies),row.durationPolicy||'default');
  const durationCap=input('durationCap',row.durationCap??0,'number',{min:0,max:maxDurationCap,required:true});
  const durationPolicyField=field('재적용 시 유지 라운드',durationPolicy);
  const durationCapField=field('최대 유지 라운드 (0은 제한 없음)',durationCap);
  const consuming=row.kind==='consume';
  const consumeAmount=select('consumeAmount',Object.entries(stackConsumeAmounts),row.consumeAmount||'fixed');
  const consumeScope=select('consumeScope',Object.entries(stackConsumeScopes),row.consumeScope||'each');
  const consumePriority=select('consumePriority',Object.entries(stackConsumePriorities),row.consumePriority||'lowestHp');
  const scopeField=field('적 전원 소모 기준',consumeScope);
  const priorityField=field('어느 적을 우선할까?',consumePriority);
  const totalHelp=note('우선 대상부터 중첩을 소모해요. ‘중첩 소모 시 → 카드 대상’ 효과는 소모한 총량을 기준으로 우선 대상에게 한 번 적용돼요.');
  const consumeFields=consuming?[field('얼마나?',consumeAmount),scopeField,priorityField,totalHelp]:[];
  const transferring=row.kind==='transferApplierStack';
  const dualAxes=transferring||['stack','consume','remove'].includes(row.kind);
  x.axesEdited=transferring||row.stackAxes===true;
  const axesPower=input('axisPower',row.axisPower??(row.kind==='stack'&&row.amountMode!=='percent'?(row.amount??1)*(row.stackPower??1):''),'number',{min:row.kind==='stack'?0:1,max:maxStackPotency,placeholder:'비워두면 유지'});
  const axesCount=input('axisCount',row.axisCount??(!row.stackAxes?row.amount??1:''),'number',{min:1,max:maxStatusStacks,placeholder:'비워두면 유지'});
  const axisFields=el('div',undefined,{class:'stack'});
  const axisParts=[];
  for(const [control,label] of [[axesPower,'중첩 위력 합계'],[axesCount,'중첩 횟수']]){
    const key=control.name;
    const unit=select(key+'Mode',[['fixed','고정값'],['percent','비율 (%)']],row[key+'Mode']||(key==='axisCount'?row.amountMode:'')||'fixed');
    const stackBases=Object.entries(stackRatioBases).map(([key,label])=>[key,transferring?label.replace('자신의','부여자의').replace('대상의','보유자의'):label]);
    const basis=select(key+'Basis',stackBases,row[key+'Basis']||row.ratioBasis||'ownStackCurrent');
    const basisTag=stackSelect(row[key+'Tag']||row.ratioStackTag||'',undefined,key+'Tag');
    basisTag.required=false;
    const ratioOptions=el('div',undefined,{class:'stack'});
    ratioOptions.append(field('비율 계산 기준',basis),searchableSelect('비율 기준 중첩',basisTag));
    const part=el('fieldset',undefined,{class:'effect-block effect-amount-part','data-part':'amount'});
    const legend=el('legend',label);
    part.append(legend,field('수치 단위',unit),field(label,control),ratioOptions);
    axisParts.push({part,legend,label,unit,ratioOptions,basisTag});
    axisFields.append(part);
  }
  const capFields=stackGrantEffects.includes(row.kind)
    ?[
      ...(!dualAxes?[field('중첩 위력',input('stackPower',row.stackPower??'','number',{min:1,max:maxStackPotency}))]:[]),
      field('중첩 위력 한도 (1회당)',input('stackPowerCap',row.stackPowerCap??'','number',{min:1,max:maxStackPotency,placeholder:'기본 '+maxStackPotency})),
      field('중첩 횟수 한도',input('stackCap',row.stackCap??'','number',{min:1,max:maxStatusStacks,placeholder:'기본 '+maxStatusStacks})),
      stackGainFields(row),
      note('중첩 비례 효과는 보유하거나 소모한 중첩의 위력을 합산해 계산해요.')
    ]:[];
  const amountLabel=field(row.kind==='fixDice'?'고정할 주사위 눈':row.kind==='triggerKeyword'?'강제 발동 횟수':leech?'회복 수치':consuming?'소모 수량':row.kind==='stack'?'부여 횟수':row.kind==='blockAction'?'행동 불가 라운드 수':row.kind==='reduceActions'?'줄일 행동량':['healCut','hitLeech'].includes(row.kind)?'비율 (%)':'얼마나?',amount);
  const modeLabel=field('수치 단위',mode);
  modeLabel.hidden=!ratio&&!amplify;
  const ampTarget=select('amplifyTarget',Object.entries(amplifyHitTargets),row.amplifyTarget||'next');
  const ampNumber=input('amplifyIndex',row.amplifyIndex??2,'number',{min:2,max:maxCardHits,required:true});
  const ampNumberField=field('증폭할 타수',ampNumber);
  const ampFields=amplify?[field('증폭할 타격',ampTarget),ampNumberField,
    note('지정한 타격에 붙은 효과 수치를 높여요. 예를 들어 상처 4에 +50%를 적용하면 상처 6이 돼요.')]:[];
  const healthBasis=select('healthBasis',Object.entries(healthBases),row.healthBasis||'max');
  const healthField=field('체력 기준',healthBasis);
  const customizable=configurableRatioEffects.includes(row.kind);
  const stackRatio=stackRatioEffects.includes(row.kind);
  const bases=Object.entries(effectRatioBases).filter(([key])=>Object.hasOwn(stackRatioBases,key)===stackRatio);
  const ratioBasis=select('ratioBasis',[...(stackRatio?[]:[['','기본 계산 방식']]),...bases],row.ratioBasis||(stackRatio?'ownStackCurrent':''));
  const ratioStackTag=stackSelect(row.ratioStackTag||'',undefined,'ratioStackTag');
  ratioStackTag.required=false;
  const ratioStackField=searchableSelect('비율 기준 중첩',ratioStackTag);
  const ratioBasisField=field('비율 계산 기준',ratioBasis);
  const basis=el('small','',{class:'minor'});
  basis.hidden=true;
  const tagControl=stackSelect(row.tag,undefined,'tag');
  const tag=searchableSelect(row.kind==='stack'?'부여할 중첩':'효과에 사용할 중첩',tagControl);
  const conditionStackControl=stackSelect(row.conditionStackTag||(row.condition==='stack'?row.tag:''),undefined,'conditionStackTag');
  const conditionStack=searchableSelect('조건에서 확인할 중첩',conditionStackControl);
  const tagHelp=el('small','',{class:'minor'});
  tag.append(tagHelp);
  const toOptions=attackRule||mindKind||['damageFloor','mindDamageFloor','damageStasis','adjustStackGrant','focusedAreaDamage'].includes(row.kind)?[['self','자신']]:replace?[['self','자신'],['target','원래 대상']]:
    Object.entries(effectRecipients).map(([id,label])=>[id,(passive||['struck','hurt','clash'].includes(row.when))&&id==='target'?'전투 상대':label]);
  const to=select('to',toOptions,transferring?'self':row.to||'target');
  const recipient=row.recipientKeyword||{};
  const recipientTag=input('recipientKeywordTag',recipient.tag||'','text',{maxlength:24,placeholder:'예: 출혈, 하루살이'});
  const recipientScope=select('recipientKeywordScope',Object.entries(stackScanScopes),recipient.scope||'allies');
  const recipientNames=input('recipientKeywordNames',recipient.names||'','text',{placeholder:'이름을 쉼표로 구분'});
  const recipientNamesField=field('감지할 유닛 이름',recipientNames);
  const distanceOrigins=Object.entries(effectDistanceOrigins).filter(([key])=>key!=='relative');
  const recipientDistanceOrigin=field('대상을 찾을 거리 기준',select('recipientDistanceOrigin',distanceOrigins,row.recipientDistanceOrigin||'caster'));
  const recipientRange=select('recipientRange',Object.entries(effectRecipientRanges),row.recipientRange||'distance');
  const recipientRangeField=field('어떤 범위를 사용할까요?',recipientRange);
  const recipientDistance=field('범위 거리 (칸)',input('recipientDistance',row.recipientDistance??1,'number',{min:0,max:12}));
  const recipientCount=field('뽑을 인원수 (명)',input('recipientCount',row.recipientCount??1,'number',{min:0,max:effectNumberBounds(row.kind,'recipientCount')[1]}));
  const recipientDistanceFaction=field('대상 진영',select('recipientDistanceFaction',Object.entries(cardTargetFactions),row.recipientDistanceFaction||'enemy'));
  const distanceCondition=field('거리 조건 기준',select('distanceOrigin',Object.entries(effectDistanceOrigins),row.distanceOrigin||'relative'));
  const recipientFields=el('div',undefined,{class:'stack'});
  recipientFields.append(field('키워드 또는 카드 태그 이름',recipientTag),field('감지 범위',recipientScope),recipientNamesField,
    field('카드 위치',select('recipientKeywordZone',Object.entries(keywordOwnedZones),recipient.zone||'active')),
    field('키워드 처리 방식',select('recipientKeywordMode',Object.entries(keywordScanModes),recipient.mode||'any')),
    field('유닛당 최소 보유 카드 수',input('recipientKeywordMinimum',recipient.minimum??1,'number',{min:1,max:9999})));
  const targetOption=[...to.options].find(option=>option.value==='target');
  to.title='카드 대상 이외의 자동 대상은 효과 발동 시 전장 전체에서 정해요.';
  const condition=select('condition',Object.entries({...effectConditions,...combatScanConditions}).filter(([key])=>
    (!replace||replacementConditions.includes(key)||Object.hasOwn(combatScanConditions,key))&&(!['criticalStacks','criticalSpent'].includes(key)||row.condition===key)),row.conditionScan?.condition||row.condition||'');
  const gainMode=select('keywordGainMode',Object.entries(keywordGainModes),row.keywordGainMode||'any');
  const gainRecipient=select('keywordGainRecipient',Object.entries(keywordGainRecipients),row.keywordGainRecipient||'any');
  const gainTag=stackSelect(row.keywordGainTag||'',undefined,'keywordGainTag');
  const gainTagField=searchableSelect('특정 키워드',gainTag);
  const gainName=input('keywordGainName',row.keywordGainName||'','text',{maxlength:100});
  const gainNameField=field('대상 유닛 이름',gainName);
  const gainFields=document.createElement('fieldset');
  gainFields.append(field('키워드 범위',gainMode),gainTagField,field('키워드를 받을 대상',gainRecipient),gainNameField);
  const scanEditors=Object.fromEntries(Object.keys(combatScanConditions).map(kind=>[kind,
    combatScanEditor(kind,row.conditionScan?.condition===kind?row.conditionScan:undefined)]));
  const recipientScans={
    stackClassHolders:combatScanEditor('stackClassScan',row.to==='stackClassHolders'?row.recipientScan:undefined,undefined,{comparison:false}),
    damageRecordHolders:combatScanEditor('damageScan',row.to==='damageRecordHolders'?row.recipientScan:undefined,undefined,{comparison:false})
  };
  x.conditionScans=scanEditors;
  x.recipientScans=recipientScans;
  const thresholdValue=input('threshold',row.threshold??1,'number',{min:1,max:100,required:true});
  const threshold=field('조건 수치',thresholdValue);
  const diceHelp=note((scoped?'이 타격의 주사위 눈만 더해요.':'카드의 모든 타격에서 굴린 주사위 눈을 더해요.')+' 고정 위력이나 +5 같은 보정값은 빠져요.');
  const limit=select('limitPeriod',Object.entries(effectLimitPeriods),row.limit?.period||'none');
  const limitCount=input('limitCount',row.limit?.count??1,'number',{min:1,max:maxEffectActivations,required:true});
  const limitCountField=field('최대 발동 횟수',limitCount);
  const limitGroupField=field('발동 횟수를 공유할 이름',input('limitGroup',row.limitGroup||'','text',{maxlength:36,placeholder:'선택 사항'}));
  const isCost=discardCosts.includes(row.kind)||resourceCosts.includes(row.kind);
  const fixed=select('copyId',[['','카드를 골라 주세요'],...[...state.defaults,...state.profile.cards].map(c=>[c.id,c.name])],row.copyId||'');
  fixed.required=row.kind==='copyFixed';
  const availableCards=passive?effectCards():[...state.defaults,...state.profile.cards];
  const replacement=select('replacementId',[
    ['', '카드를 골라 주세요'],
    ...availableCards.filter(card=>passive||card.id!==edit).map(card=>[card.id,card.name])
  ],row.replacementId||'');
  const cardOptions=[['','카드를 골라 주세요'],...availableCards.map(card=>[card.id,card.name])];
  const unitOptions=[];
  const unitMenu=(name,label,items,fallback)=>field(label,select(name,Object.entries(items),row[name]??fallback));
  if(['summonUnit','splitUnit'].includes(row.kind)){
    const unitCards=el('fieldset',undefined,{class:'stack'});
    unitCards.append(el('legend','개체 행동 순서'));
    const cardRows=el('div',undefined,{class:'stack'});
    const addCard=cardId=>{
      const control=select(undefined,[['','카드를 선택하세요'],...availableCards.map(card=>[card.id,card.name])],cardId);
      const cardRow=el('div',undefined,{class:'row'});
      cardRow.append(field('행동 카드',control),
        button('위로',()=>{const before=cardRow.previousElementSibling;if(before)cardRows.insertBefore(cardRow,before);refresh();}),
        button('삭제',()=>{cardRow.remove();refresh();}));
      cardRows.append(cardRow);
    };
    for(const id of row.unitCards||[])addCard(id);
    unitCards.append(cardRows,button('＋ 행동 카드 추가',()=>{addCard('');refresh();}));
    const attributes=Object.fromEntries(powerAbilityStats.map(stat=>[stat,
      input(undefined,row.unitStats?.[stat]??50,'number',{min:0,max:999,required:true})]));
    unitOptions.push(field('소환 개체 이름',input('unitName',row.unitName||'','text',{maxlength:40})),unitCards,
      unitMenu('unitPattern','개체 행동 패턴',unitSummonPatterns,'idle'),unitMenu('unitTarget','개체 공격 대상 우선순위',unitSummonTargets,'nearest'),
      ...Object.entries(attributes).map(([stat,control])=>field(unitStatOptions[stat],control)));
    x.readUnitTemplate=()=>({unitCards:[...cardRows.querySelectorAll('select')].map(control=>control.value).filter(Boolean),
      unitStats:Object.fromEntries(Object.entries(attributes).map(([stat,control])=>[stat,Number(control.value)]))});
  }
  if(row.kind==='summonUnit')unitOptions.push(unitMenu('unitSide','소환 개체 진영',unitSummonSides,'self'));
  if(['splitUnit','suspendUnit'].includes(row.kind))unitOptions.push(unitMenu('unitClock','제외 중 중첩과 효과',unitSuspensionModes,'freeze'));
  if(['summonUnit','splitUnit','suspendUnit','returnUnit','damageCeiling'].includes(row.kind))
    unitOptions.push(field(row.kind==='damageCeiling'?'초과분으로 부여할 중첩 이름':row.kind==='splitUnit'?'성공 시 부여할 채무 키워드':'소환·제외 식별 이름',
      input('unitTag',row.unitTag||'','text',{maxlength:maxStackNameLength})));
  if(row.kind==='splitUnit'){
    const splitStack=stackSelect(row.splitStack||'',undefined,'splitStack');
    splitStack.required=false;
    unitOptions.push(unitMenu('splitHealth','분리 개체 체력 기준',splitHealthModes,'divide'),searchableSelect('성공 피해에 사용할 중첩',splitStack));
  }
  if(row.kind==='consumeConceptTool'){
    const selector=select('toolSelector',Object.entries(conceptToolSelectors),row.toolSelector||'current');
    const name=input('toolName',row.toolName||'','text',{maxlength:36});
    const nameField=field('소모할 도구 이름',name);
    const sync=()=>{name.required=!(nameField.hidden=name.disabled=selector.value!=='named');};
    selector.addEventListener('change',sync);
    sync();
    unitOptions.push(field('소모할 도구',selector),nameField);
  }
  if(row.kind==='modifyUnitStat'){
    const stat=unitMenu('unitStat','변경할 능력치',unitStatOptions,'maxHp');
    const mode=unitMenu('unitStatMode','능력치 변경 방식',unitStatModes,'add');
    const basis=unitMenu('unitStatPercentBasis','비율 기준',unitStatPercentBases,'current');
    const help=note('');
    const sync=()=>{
      const immediate=Object.hasOwn(currentUnitStats,stat.querySelector('select').value);
      basis.hidden=basis.querySelector('select').disabled=!immediate||mode.querySelector('select').value!=='percent';
      for(const field of settings)field.hidden=immediate;
      help.textContent=immediate?'현재 수치는 발동 즉시 바뀝니다. 반복하려면 지속 반복이나 턴 이벤트를 사용하세요.':
        '장착 중 유지하려면 보유 시 → 자신을 선택하고 유지 라운드와 횟수를 0으로 두세요.';
    };
    stat.addEventListener('change',sync);
    mode.addEventListener('change',sync);
    sync();
    unitOptions.push(stat,mode,basis,help);
  }
  if(row.kind==='healingCeiling')unitOptions.push(unitMenu('unitHealCeiling','체력 한도 방식',unitHealCeilingModes,'maximum'));
  if(row.kind==='damageCeiling')unitOptions.push(unitMenu('unitDamageDirection','피해 방향',unitDamageDirections,'incoming'),
    unitMenu('unitDamageResource','피해 자원',pendingDamageResources,'any'),unitMenu('unitDamageFilter','한도를 적용할 피해',unitDamageFilters,'ratio'),
    unitMenu('unitOverflow','한도 초과분 처리',unitOverflowModes,'discard'));
  const musicFields=[];
  if(row.kind==='battleMusicCue'){
    const tracks=(state.roomMusic||[]).map(track=>[track.id,track.title]);
    if(row.musicTrack&&!tracks.some(([id])=>id===row.musicTrack))tracks.push([row.musicTrack,'다른 방에서 등록한 곡']);
    const track=select('musicTrack',[['','곡을 선택하세요'],...tracks],row.musicTrack||'');
    track.required=true;
    const mode=select('musicMode',Object.entries(battleMusicCueModes),row.musicMode||'replace');
    const end=select('musicEnd',Object.entries(battleMusicCueEnds),row.musicEnd||'battleEnd');
    const endField=field('종료 시점',end);
    const syncMusicFields=()=>{
      endField.hidden=mode.value==='stop';
      for(const control of settings){
        const numeric=control.querySelector('input');
        control.hidden=mode.value==='stop'||numeric?.name==='musicRounds'&&['battleEnd','trackEnd'].includes(end.value);
      }
    };
    mode.addEventListener('change',syncMusicFields);
    end.addEventListener('change',syncMusicFields);
    syncMusicFields();
    musicFields.push(field('방에 올린 음악',track),field('재생 방식',mode),endField);
    if(!tracks.length)musicFields.push(note('전투 설정에서 GM이 커스텀 BGM을 올리면 선택할 수 있어요.'));
    musicFields.push(note('우선순위가 높은 곡이 먼저 재생됩니다. 적 전용곡은 10, 방에서 선택한 기본곡은 0이에요.'));
  }
  const delayWhen=select('delayWhen',[['','당장 적용'],...Object.entries(delayedEffectPhases)],row.delayWhen||'');
  const delayRounds=field('몇 턴 후 (0이면 같은 턴부터)',input('delayRounds',row.delayRounds??0,'number',{min:0,max:maxEffectDelayRounds}));
  const delayAnchor=field('누구의 행동 차례?',select('delayAnchor',Object.entries(delayedEffectAnchors),row.delayAnchor||'actor'));
  const syncDelay=()=>{
    delayRounds.hidden=!delayWhen.value;
    delayRounds.querySelector('input').disabled=!delayWhen.value;
    delayAnchor.hidden=delayWhen.value!=='actionTurn';
    delayAnchor.querySelector('select').disabled=delayAnchor.hidden;
  };
  delayWhen.addEventListener('change',syncDelay);
  syncDelay();
  const repeatWhen=select('repeatWhen',[['','반복 없음'],['turnStart','이후 턴 시작 시'],['turnEnd','이후 턴 종료 시']],row.repeatWhen||'');
  const repeatFields=el('fieldset',undefined,{class:'repeat-effect-fields'});
  repeatFields.append(field('반복 유지 라운드 (0이면 전투 종료까지)',input('repeatRounds',row.repeatRounds??0,'number',{min:0,max:999})),
    field('반복 횟수 (0이면 무제한)',input('repeatUses',row.repeatUses??1,'number',{min:0,max:999})));
  const syncRepeat=()=>{repeatFields.hidden=repeatFields.disabled=!repeatWhen.value;};
  repeatWhen.addEventListener('change',syncRepeat);
  syncRepeat();
  const cardSelectionFields=[];
  let discardCount;
  if(cardPropertyChange){
    const patch=row.cardPatch||{};
    const modes=[['','기존 설정 따르기']];
    const target=select(undefined,[...modes,...Object.entries(cardChangeTargets)],patch.target);
    const faction=select(undefined,[...modes,...Object.entries(cardTargetFactions)],patch.faction);
    const hitMode=select(undefined,[...modes,...Object.entries(hitTargetModes)],patch.hitMode);
    const damageMode=select(undefined,[...modes,...Object.entries(attackRuleOptions.attackDamage)],patch.noAttackDamage);
    const match=select(undefined,[['','모든 카드'],...cardOptions.filter(([id])=>id)],row.selectedCardId);
    const ranges=[['range','주 사거리','cardRangePatch'],['splash','광역 범위','cardSplashPatch']].map(([key,label,prefix],index)=>{
      const selector=select(undefined,Object.entries(cardChangeRangeModes),patch[key]?.mode||'keep');
      const replacement=rangeEditor(patch[key]||{range:'1'},refresh,{prefix,label,origin:index?'광역의 중심':'시전자'});
      const editor=el('fieldset',undefined,{class:'stack full'});
      const delta=settings[index];
      const sync=()=>{
        editor.hidden=editor.disabled=selector.value!=='set';
        delta.hidden=selector.value!=='add';
      };
      editor.append(replacement.node);
      selector.addEventListener('change',sync);
      sync();
      cardSelectionFields.push(field(label+' 변경 방식',selector),delta,editor);
      return [key,()=>selector.value==='set'?{mode:'set',range:replacement.range.value,rangeShape:replacement.value()}:
        selector.value==='add'?{mode:'add'}:undefined];
    });
    settings.length=0;
    const flags=Object.entries(cardChangeFlags).map(([key,label])=>{
      const choice=select(undefined,[...modes,['on','켜기'],['off','끄기']],key in (patch.flags||{})?(patch.flags[key]?'on':'off'):'');
      cardSelectionFields.push(field(label,choice));
      return [key,choice];
    });
    cardSelectionFields.unshift(
      field('발동 출처',select('cardChangeScope',Object.entries(cardChangeScopes),row.cardChangeScope||'any')),
      searchableSelect('바꿀 카드 지정',match,{showList:true}),
      field('필수 카드 태그',input('selectedCardTag',row.selectedCardTag||'','text',{maxlength:24})),
      field('대상 형태',target),field('대상 진영',faction),field('타격별 대상 배분',hitMode),field('공격 피해 설정',damageMode)
    );
    const coefficientRows=[];
    const coefficients=el('div',undefined,{class:'stack full'});
    function addCoefficient(data={}){
      const block=el('fieldset',undefined,{class:'effect-block'});
      const hit=select(undefined,Object.entries(cardCoefficientHits),data.hit||'first');
      const hitIndex=input(undefined,data.hitIndex??1,'number',{min:1,max:maxCardHits,required:true});
      const hitIndexLabel=field('타격 번호',hitIndex);
      const from=select(undefined,[['any','모든 능력치'],...Object.entries(powerCoefficientStats)],data.from||'strength');
      const next=select(undefined,[['','능력치 종류 유지'],...Object.entries(powerCoefficientStats)],data.to??'agility');
      const occurrence=input(undefined,data.occurrence??0,'number',{min:0,max:maxMathParts,required:true});
      const rateMode=select(undefined,Object.entries(cardCoefficientRateModes),data.rateMode||'keep');
      const rate=input(undefined,data.rate??0,'number',{min:-10000,max:10000,step:'any',required:true});
      const rateLabel=field('계수 설정 수치',rate);
      let rateExpr=data.rateExpr?structuredClone(data.rateExpr):null;
      const rateSocket=numberSocket(rate,rateExpr,value=>{rateExpr=value;});
      const read=()=>({hit:hit.value,hitIndex:Number(hitIndex.value),from:from.value,to:next.value,
        occurrence:Number(occurrence.value),rateMode:rateMode.value,rate:Number(rate.value),
        ...(rateMode.value!=='keep'&&rateExpr?{rateExpr}:{})});
      const sync=()=>{
        hitIndexLabel.hidden=hitIndex.disabled=hit.value!=='number';
        rateSocket.hidden=rateLabel.hidden=rate.disabled=rateMode.value==='keep';
      };
      hit.addEventListener('change',sync);
      rateMode.addEventListener('change',sync);
      coefficientRows.push(read);
      block.append(field('적용할 타격',hit),hitIndexLabel,field('기존 계수 종류',from),field('새 계수 종류',next),
        field('일치하는 몇 번째 항 (0이면 전부)',occurrence),field('계수 수치 처리',rateMode),rateLabel,rateSocket,
        button('계수 변경 삭제',()=>{coefficientRows.splice(coefficientRows.indexOf(read),1);block.remove();refresh();}));
      coefficients.append(block);
      sync();
    }
    for(const rule of patch.coefficients||[])addCoefficient(rule);
    const filters=cardSelectionFields.splice(0,3);
    cardGeometry.append(...cardSelectionFields.splice(0));
    cardSelectionFields.push(...filters,cardGeometry,coefficients,
      button('＋ 타격별 계수 변경 추가',()=>{addCoefficient();refresh();}));
    x.readCardPatch=()=>({selectedCardId:match.value,cardPatch:{
      coefficients:coefficientRows.map(read=>read()),
      ...(powerMode.value==='action'?{}:{
      ...Object.fromEntries(ranges.map(([key,read])=>[key,read()])),
      target:target.value?Number(target.value)||target.value:undefined,faction:faction.value||undefined,
      hitMode:hitMode.value||undefined,noAttackDamage:damageMode.value||undefined,
      flags:Object.fromEntries(flags.filter(([,choice])=>choice.value).map(([key,choice])=>[key,choice.value==='on']))
      })
    }});
  }
  if(row.kind==='discard'){
    discardCount=select('discardCountMode',Object.entries(discardCountModes),row.discardCountMode||'count');
    const filter=select('cardFilter',Object.entries(cardSelectionFilters),row.cardFilter||'any');
    const fixedCard=select('selectedCardId',cardOptions,row.selectedCardId||'');
    const namedCard=input('selectedCardName',row.selectedCardName||'','text',{maxlength:80});
    const keyword=stackSelect(row.discardKeyword||'',undefined,'discardKeyword');
    keyword.required=false;
    const keywordMode=select('discardKeywordMode',Object.entries(keywordScanModes),row.discardKeywordMode||'any');
    const fixedLabel=searchableSelect('버릴 카드',fixedCard,{showList:true});
    const nameLabel=searchableCardName('버릴 카드의 정확한 이름',namedCard,availableCards);
    const keywordModeField=field('키워드를 다루는 방식',keywordMode);
    const syncDiscardFilters=()=>{
      fixedLabel.hidden=fixedCard.disabled=filter.value!=='specific';
      namedCard.required=!(nameLabel.hidden=namedCard.disabled=filter.value!=='named');
      fixedCard.required=!fixedCard.disabled;
      keywordModeField.hidden=keywordMode.disabled=!keyword.value;
    };
    filter.addEventListener('change',syncDiscardFilters);
    keyword.addEventListener('change',syncDiscardFilters);
    syncDiscardFilters();
    cardSelectionFields.push(
      field('고르는 순서',select('discardOrder',Object.entries(discardOrders),row.discardOrder||'front')),
      field('손패 위치',select('discardPosition',Object.entries(discardPositions),row.discardPosition||'any')),
      field('몇 장을 버릴까요?',discardCount),field('카드 조건',filter),fixedLabel,nameLabel,
      field('카드 유형',select('discardRole',Object.entries({any:'모든 유형',...roles}),row.discardRole||'any')),
      field('필수 태그',input('selectedCardTag',row.selectedCardTag||'','text',{maxlength:24})),
      searchableSelect('효과에 포함할 키워드',keyword),keywordModeField,
      note('홀수·짝수는 손패 왼쪽 첫 카드를 1번째로 셉니다. 카드 조건을 여러 개 지정하면 모두 충족해야 합니다.'));
  }
  if(['autoPlayCard','changeCardTags','transferCards','vanishCards'].includes(row.kind)){
    const zone=select('cardZone',Object.entries(row.kind==='vanishCards'?vanishCardZones:cardSelectionZones),row.cardZone||'hand');
    const filter=select('cardFilter',Object.entries(cardSelectionFilters),row.cardFilter||'any');
    const fixedCard=select('selectedCardId',cardOptions,row.selectedCardId||'');
    const namedCard=input('selectedCardName',row.selectedCardName||'','text',{maxlength:80});
    const fixedLabel=searchableSelect('선택할 카드',fixedCard,{showList:true});
    const nameLabel=searchableCardName('선택할 정확한 카드명',namedCard,availableCards);
    const syncFilter=()=>{
      fixedCard.required=filter.value==='specific';
      fixedLabel.hidden=!fixedCard.required&&!(zone.value==='library'&&filter.value==='any');
      nameLabel.hidden=!(namedCard.required=filter.value==='named');
    };
    filter.addEventListener('change',syncFilter);
    zone.addEventListener('change',syncFilter);
    fixedCard.addEventListener('change',()=>{
      if(zone.value==='library'&&filter.value==='any'&&fixedCard.value){
        filter.value='specific';
        syncFilter();
      }
    });
    syncFilter();
    const order=select('cardOrder',Object.entries({...cardSelectionOrders,
      ...(row.kind==='changeCardTags'&&!passive?{manual:'직접 선택'}:{})}),row.cardOrder||'front');
    const ordinal=settings[0];
    const syncOrder=()=>{
      const manual=order.querySelector('option[value="manual"]');
      if(manual)manual.disabled=to.value!=='self';
      if(manual?.disabled&&order.value==='manual')order.value='front';
      ordinal.hidden=order.value==='manual';
    };
    order.addEventListener('change',syncOrder);
    to.addEventListener('change',syncOrder);
    syncOrder();
    cardSelectionFields.push(
      field(row.kind==='transferCards'?'가져올 카드 구역':'카드 구역',zone),
      field('카드 조건',filter),fixedLabel,nameLabel,
      field('필수 태그',input('selectedCardTag',row.selectedCardTag||'','text',{maxlength:24,placeholder:'비우면 태그 제한 없음'})),
      field('카드 선택 방식',order));
    if(row.kind==='autoPlayCard'){
      const target=select('autoTarget',Object.entries(autoCardTargets),row.autoTarget||'event');
      const stackTest=select('autoTargetStackTest',Object.entries(instantMoveStackTests),row.autoTargetStackTest||'any');
      const unitNames=input('autoTargetNames',row.autoTargetNames||'','text',{maxlength:360,placeholder:'이름을 쉼표로 구분'});
      const namesField=field('유닛 이름 · 적은 순서로 우선',unitNames);
      const stackName=stackSelect(row.autoTargetStack||'',undefined,'autoTargetStack');
      const stackField=searchableSelect('기준 중첩',stackName);
      const metricField=field('중첩 비교 기준',select('autoTargetStackMetric',Object.entries(instantMoveStackMetrics),row.autoTargetStackMetric||'count'));
      const numericFields=Object.fromEntries(settings.splice(2).map(label=>[label.querySelector('input').name,label]));
      const wrap=key=>{const node=el('div');node.append(numericFields[key]);return node;};
      const score=wrap('autoTargetScore'),minimum=wrap('autoTargetStackMin'),maximum=wrap('autoTargetStackMax');
      const hint=note('연산의 ‘대상’은 순위를 계산 중인 후보예요. 예를 들어 대상 정신력과 중첩의 합을 비교할 수 있어요.');
      const manualHint=note('전투의 ‘자동 발동 대상 직접 지정’에서 유닛이나 중심 칸을 고른 다음 행동을 확정하세요.');
      const candidateTest=el('fieldset',undefined,{class:'effect-block'});
      x.autoTargetCondition=upgradeTest(row.autoTargetCondition||{type:'compare',op:'gt',
        left:{type:'stat',stat:'targetHp'},right:{type:'number',value:0}});
      candidateTest.append(el('legend','후보가 충족해야 하는 조건'),
        note('조건 블록에서 ‘대상’은 지금 확인 중인 후보예요. 조건을 만족한 후보 중 가까운 순서로 선택해요.'),
        testEditor(x.autoTargetCondition,value=>{x.autoTargetCondition=value;},row.when));
      const options=el('fieldset',undefined,{class:'effect-block'});
      options.append(el('legend','자동 전투 대상'),field('대상 선택 방식',target),namesField,manualHint,candidateTest,
        field('대상 범위 필터',select('autoTargetSide',Object.entries(autoCardTargetSides),row.autoTargetSide||'card')),
        field('자동 대상 거리 기준',select('autoDistanceOrigin',distanceOrigins,row.autoDistanceOrigin||'caster')),
        field('조건에 맞는 대상이 없을 때',select('autoTargetFallback',Object.entries(autoCardTargetFallbacks),row.autoTargetFallback||'skip')),
        wrap('autoTargetCount'),score,hint,field('대상 중첩 필터',stackTest),stackField,metricField,minimum,maximum);
      function syncTarget(){
        const useStack=stackTest.value!=='any'||['mostStacks','fewestStacks'].includes(target.value);
        namesField.hidden=!(unitNames.required=target.value==='named');
        stackField.hidden=metricField.hidden=!(stackName.required=useStack);
        minimum.hidden=maximum.hidden=!['inside','outside'].includes(stackTest.value);
        score.hidden=hint.hidden=!['highestValue','lowestValue'].includes(target.value);
        manualHint.hidden=target.value!=='manual';
        candidateTest.hidden=candidateTest.disabled=target.value!=='condition';
      }
      target.addEventListener('change',syncTarget);
      stackTest.addEventListener('change',syncTarget);
      syncTarget();
      const source=select('autoSource',[['move','원본 카드 사용'],['copy','사본 사용 · 원본 유지'],['createCopy','사본 생성 후 발동']],row.autoSource||'move');
      const tags=field('생성한 사본에 부여할 태그',input('autoCopyTags',(row.autoCopyTags||[]).join(', '),'text',
        {maxlength:300,placeholder:'소멸, 하루살이, 휘발, 사용자 태그'}));
      const syncSource=()=>{tags.hidden=source.value!=='createCopy';};
      source.addEventListener('change',syncSource);
      syncSource();
      cardSelectionFields.push(
        field('원본 처리',source),tags,
        options,field('행동력 대가',select('autoCost',Object.entries(autoCardCosts),row.autoCost||'free')),
        field('행동력을 낼 유닛',select('autoPayer',[['owner','발동할 카드의 주인'],['self','이 효과의 시전자']],row.autoPayer||'owner')),
        note('보관함과 발동 중인 카드는 사본으로 사용해요. 행동력이 부족하거나 유효한 대상이 없으면 건너뛰어요.'));
    }else if(row.kind==='transferCards'){
      const mode=select('transferMode',Object.entries(cardTransferModes),row.transferMode||'move');
      const receiver=select('transferTo',Object.entries(cardTransferRecipients),row.transferTo||'self');
      const name=input('transferName',row.transferName||'','text',{maxlength:80});
      const nameField=field('받는 유닛의 정확한 이름',name);
      const allField=field('여러 명이 조건을 충족할 때',select('transferAll',
        [['one','가까운 한 명'],['all','전원에게 각각 사본 지급']],row.transferAll?'all':'one'));
      const syncTransfer=()=>{
        nameField.hidden=!(name.required=receiver.value==='named');
        allField.hidden=mode.value!=='copy';
      };
      mode.addEventListener('change',syncTransfer);
      receiver.addEventListener('change',syncTransfer);
      syncTransfer();
      cardSelectionFields.push(
        field('가져올 카드 유형',select('transferRole',[['any','모든 유형'],...Object.entries(roles)],row.transferRole||'any')),
        field('원본 처리',mode),field('카드를 받을 유닛',receiver),nameField,allField,
        field('보낼 카드 구역',select('transferZone',Object.entries(cardTransferZones),row.transferZone||'hand')),
        field('넣을 위치',select('transferPosition',Object.entries(cardTransferPositions),row.transferPosition||'front')),
        field('가져온 카드에 추가할 태그',input('transferTags',(row.transferTags||[]).join(', '),'text',
          {maxlength:300,placeholder:'태그 이름을 쉼표로 구분'})),
        note('보관함 정의와 가상 손패는 사본으로 가져올 수 있어요. 원본은 받을 손패에 자리가 있을 때 이동해요.'));
    }else if(row.kind==='vanishCards'){
      const keyword=stackSelect(row.discardKeyword||'',undefined,'discardKeyword');
      keyword.required=false;
      cardSelectionFields.push(
        field('대상 이름 제한',input('vanishOwnerName',row.vanishOwnerName||'','text',{maxlength:80})),
        field('카드 유형',select('transferRole',[['any','모든 유형'],...Object.entries(roles)],row.transferRole||'any')),
        searchableSelect('필수 키워드',keyword),
        field('소멸 수량',select('vanishAll',[['count','수치 파츠의 장수'],['all','조건에 맞는 카드 전부']],row.vanishAll?'all':'count')));
    }else cardSelectionFields.push(
      field('태그 처리',select('cardTagMode',[['add','태그 부여'],['remove','태그 제거']],row.cardTagMode||'add')),
      field('태그 이름',input('changedCardTags',(row.changedCardTags||[]).join(', '),'text',{required:true,maxlength:300,placeholder:'소멸, 하루살이, 휘발, 사용자 태그'})));
  }
  const zoneCard=select('zoneCard',Object.entries(zoneCardFilters).filter(([key])=>!passive||!['same','other'].includes(key)),row.zoneCard||(passive?'any':'same'));
  const zoneOwner=select('zoneOwner',Object.entries(zoneOwnerFilters),row.zoneOwner||'self');
  const zoneId=select('zoneCardId',cardOptions,row.zoneCardId||'');
  const zoneName=input('zoneCardName',row.zoneCardName||'','text',{maxlength:80});
  const ownerName=input('zoneOwnerName',row.zoneOwnerName||'','text',{maxlength:80});
  const zoneIdField=searchableSelect('어떤 카드?',zoneId,{showList:true});
  const zoneNameField=searchableCardName('이동한 카드의 정확한 이름',zoneName,availableCards);
  const ownerNameField=field('카드 주인의 정확한 이름',ownerName);
  const zoneFields=el('fieldset',undefined,{class:'effect-block','data-part':'condition'});
  zoneFields.append(el('legend','카드 이동 조건'),field('어떤 카드가 이동하면?',zoneCard),zoneIdField,zoneNameField,
    field('누구의 카드가 이동하면?',zoneOwner),ownerNameField);
  if(!passive)zoneFields.append(note('다른 카드의 이동을 감지하는 효과는 전투 덱에 등록되었거나 전투 중 얻은 카드에서 작동해요. 같은 카드가 여러 장 있어도 효과는 이동한 카드 한 장당 한 번씩 발동해요.'));
  const give=select('givenCardId',cardOptions,row.givenCardId||'');
  const conditionCard=select('conditionCardId',cardOptions,row.conditionCardId||'');
  give.required=row.kind==='giveCard';
  const giveField=searchableSelect('손패에 지급할 카드',give);
  const conditionCardField=searchableSelect('사용 조건 카드',conditionCard);
  const original=select('fromCardId',[['','모든 카드'],...availableCards.map(card=>[card.id,card.name])],row.fromCardId||'');
  replacement.required=replace||row.kind==='replaceGrantedCard';
  const replacementFields=row.kind==='replaceGrantedCard'?[searchableSelect('대신 지급할 카드',replacement)]:replace?[
    ...(passive?[searchableSelect('교체할 원래 카드',original)]:[]),searchableSelect('대신 발동할 카드',replacement),
    note('조건은 위력 판정 전에 확인해요. 원래 대상이 사거리 안에 있으면 우선하고, 필요하면 가장 가까운 대상을 골라요.')
  ]:[];
  const actionValueFields=row.kind==='saveActionValue'?[field('기록 방식',select('actionValueMode',
    [['add','이 행동의 기존 값에 합산'],['set','지정 값으로 바꾸기']],row.actionValueMode||'add'))]:[];
  const replayHitFields=row.kind==='replayHit'?[field('재사용 대상',select('replayHitMode',
    [['target','현재 대상'],['allTargets','이 타수의 대상 전체 · 행동당 한 번']],row.replayHitMode||'target'))]:[];
  const fixedField=searchableSelect('복제할 카드',fixed);
  fixedField.hidden=row.kind!=='copyFixed';
  const scale=select('scaleBy',[['','없음'],['discard','대가로 버린 카드 수'],...Object.entries(resourceScales)],row.scaleResource||(row.scaleDiscard?'discard':''));
  const scaleField=field('수치에 곱할 대가',scale);
  scaleField.hidden=amplify||isCost||unnumberedEffects.includes(row.kind);
  const scaleCostMode=select('scaleCostMode',[['fixed','고정값'],['percent','비율 (%)'],['','같은 카드의 별도 대가']],row.scaleCost?.mode??(scale.value?'':'fixed'));
  const scaleCostAmount=input('scaleCostAmount',row.scaleCost?.amount??1,'number',{min:1,max:100,required:true});
  const scaleHealthBasis=select('scaleHealthBasis',Object.entries(healthBases),row.scaleCost?.healthBasis||'max');
  const scaleModeField=field('소비량 단위',scaleCostMode);
  const scaleAmountField=field('소비량',scaleCostAmount);
  const scaleBasisField=field('대가 체력 기준',scaleHealthBasis);
  if(isCost){when.disabled=true;condition.disabled=true;}
  if(transferring||staged||amplify||isCost||row.kind==='replayHit'||copyEffects.includes(row.kind)||teamEffects.includes(row.kind))to.disabled=true;
  const show=()=>{
    if(row.kind==='incomingDamage')syncIncoming();
    damageFilters.hidden=!damageFilterTimings.includes(when.value)&&when.value!=='keywordActivated';
    for(const field of [...damageFilters.children].slice(0,2))field.hidden=when.value==='keywordActivated';
    grantFilters.hidden=when.value!=='beforeStackGrant';
    grantKeywordField.hidden=grantSource.value!=='keyword'&&grantSource.value!=='any';
    if(grantKeywordField.hidden)grantKeyword.value='';
    syncMoveFields();
    if(powerAdjustment||cardPropertyChange){
      const current=powerMode.querySelector('[value="action"]');
      current.disabled=to.value!=='self';
      if(powerMode.value==='action'&&current.disabled)powerMode.value='status';
      powerLifetime.hidden=powerMode.value==='action';
      if(cardPropertyChange)cardGeometry.hidden=cardGeometry.disabled=powerMode.value==='action';
    }
    const timed=grantsShield||(cardPropertyChange||powerAdjustment)&&powerMode.value==='status'||durationPolicyKinds.includes(row.kind)||!passive&&!scoped&&['struck','hurt'].includes(when.value);
    durationPolicyField.hidden=durationCapField.hidden=!(timed||unitEffectKinds.includes(row.kind));
    if(leech){
      if(leechShield)leechShield.hidden=leechResource.value==='mind';
      formulaField.hidden=output.value!=='both';
      victimNameField.hidden=victimName.disabled=victim.value!=='named';
      victimName.required=!victimName.disabled;
      const split=output.value==='both'&&formula.value==='split';
      for(const field of [...mentalFields,...settings.filter(field=>field.querySelector('[name=mindAmount],[name=mindCap]'))])field.hidden=!split;
    }
    limitGroupField.hidden=limitCountField.hidden=limit.value==='none';
    limitCount.disabled=limitCountField.hidden;
    when.title=when.value==='unopposed'?'합 없이 공격하기 직전에 발동해요.':'';
    if(amplify){
      ampNumberField.hidden=ampNumber.disabled=ampTarget.value!=='number';
      amount.max=mode.value==='percent'?300:100;
    }
    const all=consuming&&consumeAmount.value==='all';
    const group=consuming&&to.value==='allEnemies';
    const total=group&&consumeScope.value==='total';
    scopeField.hidden=!group;
    priorityField.hidden=totalHelp.hidden=!total;
    if(consuming){
      amount.max=total?maxCollectiveStackConsume:maxStatusStacks;
      amountLabel.hidden=all;
      amount.disabled=dualAxes||all;
      if(!total&&Number(amount.value)>maxStatusStacks)amount.value=maxStatusStacks;
    }
    const discardAll=discardCount?.value==='all';
    if(discardCount)amount.disabled=discardAll;
    const showScale=!all&&!discardAll&&!!scale.value;
    scaleField.hidden=passive||all||discardAll||amplify||isCost||unnumberedEffects.includes(row.kind);
    reactionField.hidden=reactionRounds.disabled=passive||scoped||!['struck','hurt'].includes(when.value);
    const dice=Object.hasOwn(diceConditions,condition.value);
    thresholdValue.max=dice?maxDiceTotal:100;
    if(!dice&&Number(thresholdValue.value)>100)thresholdValue.value=100;
    diceHelp.hidden=!dice;
    for(const [kind,editor] of Object.entries(scanEditors))editor.disabled=editor.hidden=condition.value!==kind;
    for(const [kind,editor] of Object.entries(recipientScans))editor.disabled=editor.hidden=to.value!==kind;
    recipientFields.hidden=to.value!=='keywordHolders';
    recipientDistanceOrigin.hidden=!distanceRecipients.includes(to.value);
    const boundedRecipient=Object.hasOwn(rangeEffectRecipients,to.value)&&rangeEffectRecipients[to.value].mode!=='ignore';
    recipientRangeField.hidden=!boundedRecipient;
    recipientDistance.hidden=to.value!=='nearby'&&(!boundedRecipient||recipientRange.value!=='distance');
    const randomRecipient=randomEffectRecipients.includes(to.value);
    recipientCount.hidden=!randomRecipient;
    recipientDistanceFaction.hidden=to.value!=='nearby'&&!randomRecipient;
    distanceCondition.hidden=!['near','far'].includes(condition.value);
    recipientNamesField.hidden=recipientFields.hidden||recipientScope.value!=='named';
    recipientNames.required=!recipientNamesField.hidden;
    recipientTag.required=!recipientFields.hidden;
    const zone=cardZoneTimings.includes(when.value);
    zoneFields.hidden=!zone;
    zoneIdField.hidden=zoneId.disabled=!zone||zoneCard.value!=='specific';
    zoneNameField.hidden=zoneName.disabled=!zone||zoneCard.value!=='named';
    ownerNameField.hidden=ownerName.disabled=!zone||zoneOwner.value!=='named';
    for(const control of [zoneId,zoneName,ownerName])control.required=!control.disabled;
    if(targetOption)targetOption.textContent=zone?'이동한 카드의 주인':
      (passive||['struck','hurt','clash'].includes(when.value))&&!replace?'전투 상대':
      replace?'원래 대상':effectRecipients.target;
    conditionCardField.hidden=conditionCard.disabled=condition.value!=='cardUsed';
    conditionCard.required=!conditionCard.disabled;
    ratioBasisField.hidden=ratioBasis.disabled=!customizable||mode.value!=='percent';
    const e=readEffect(x);
    healthField.hidden=!healthRatioEffects.includes(e.kind)||e.amountMode!=='percent'||!!e.ratioBasis;
    basis.hidden=leech||!ratio||e.amountMode!=='percent'||!healthField.hidden||!!e.ratioBasis;
    scaleModeField.hidden=!showScale;
    scaleAmountField.hidden=!showScale||!scaleCostMode.value;
    scaleCostAmount.disabled=scaleAmountField.hidden;
    scaleBasisField.hidden=!showScale||scale.value!=='health'||scaleCostMode.value!=='percent';
    basis.textContent=e.kind==='modifyDicePower'?'타격별로 굴린 주사위 눈의 합 기준':e.kind==='basePower'||e.kind==='modifyBasePower'?'주사위 합과 카드 고정값 기준':e.kind==='finalPower'||e.kind==='modifyFinalPower'?'정신력과 다른 위력 보정을 적용한 결과 기준':ratio?.[3]?'고정 피해 보정을 적용한 뒤, 보호막 적용 전 피해 기준':ratio?.[2] ? ratio[2]+' 기준' :'주사위와 고정 보정을 합친 판정 위력 기준';
    amount.setCustomValidity(canSign&&!unitCap&&amount.value==='0'?'0이 아닌 수치를 입력하세요.':'');
    tag.hidden=tagControl.disabled=!taggedEffects.includes(e.kind);
    conditionStack.hidden=conditionStackControl.disabled=e.condition!=='stack';
    tagHelp.textContent=basicStacks[e.tag]?basicStackInfo(basicStacks[e.tag]).join(" · "):conceptStacks[e.tag]?.description||'';
    gainFields.hidden=gainFields.disabled=!Object.hasOwn(keywordGainConditions,e.condition);
    gainTagField.hidden=gainTag.disabled=gainMode.value!=='specific';
    gainNameField.hidden=gainName.disabled=gainRecipient.value!=='named';
    threshold.style.display=e.condition&&!flagConditions.includes(e.condition)?'':'none';
    axisFields.hidden=all;
    ratioStackField.hidden=ratioStackTag.disabled=ratioBasis.disabled||!Object.hasOwn(stackRatioBases,ratioBasis.value);
    for(const {part,legend,label,unit,ratioOptions,basisTag} of axisParts){
      part.hidden=e.kind==='stack'&&e.tag==='탐닉'&&unit.name==='axisPowerMode';
      const percent=unit.value==='percent';
      part.dataset.unit=percent?'percent':'fixed';
      legend.textContent=label+' · '+(percent?'비율값 파츠':'고정값 파츠');
      ratioOptions.hidden=basisTag.disabled=!percent||all;
    }
    if(x.amountPart&&!dualAxes){
      x.amountPart.hidden=all||discardAll;
      const isPercent=mode.value==='percent'||['percent','healPercent','healMissing','healCut','hitLeech'].includes(e.kind);
      x.amountPart.dataset.unit=isPercent?'percent':'fixed';
      x.amountPart.firstElementChild.textContent=isPercent?'비율값 파츠':'고정값 파츠';
    }
    renderEffectTitle(e);
    if(x.isConnected)refresh();
  };
  const renderEffectTitle=e=>{
    if(x.blockAmountExpr)e={...e,amountExpr:x.blockAmountExpr};
    title.textContent=(e.gmOnly?'[GM 전용] ':'')+effectConditionText(e)+effectTiming(e)+' · '+effectSentence(e);
  };
  x.addEventListener('block-value-change',event=>{x.blockAmountExpr=event.detail;renderEffectTitle(readEffect(x));});
  const part=(label,color,...controls)=>{
    const block=el('fieldset',undefined,{class:'effect-block','data-part':color});
    block.append(el('legend',label),...controls);
    return block;
  };
  if(unnumberedEffects.includes(row.kind))amount.type='hidden';
  else{
    const partNode=dualAxes?axisFields:part('수치 파츠','amount',modeLabel,amountLabel,ratioBasisField,ratioStackField,healthField,basis);
    if(dualAxes){
      const legacy=el('div',undefined,{hidden:true});
      amount.disabled=true;
      legacy.append(modeLabel,amountLabel,ratioBasisField,ratioStackField,healthField,basis);
      partNode.append(legacy);
      x.dualAxes=true;
      partNode.addEventListener('input',()=>{x.axesEdited=true;});
      partNode.addEventListener('change',()=>{x.axesEdited=true;});
    }
    if(!dualAxes)partNode.classList.add('effect-amount-part');
    partNode.expressionSlot=el('div');
    partNode.append(partNode.expressionSlot);
    partNode.setUnit=unit=>{
      if(!ratio&&!amplify)return unit===partNode.dataset.unit;
      if(unit===mode.value)return true;
      mode.value=unit;show();draftDirty=true;return true;
    };
    partNode.setExpression=active=>{
      if(active&&!amount.checkValidity()){amount.value=1;amount.setCustomValidity('');}
      partNode.classList.toggle('has-block-value',active);
    };
    partNode.addEventListener('input',show);
    partNode.addEventListener('change',show);
    x.amountPart=partNode;
  }
  fields.append(input('kind',row.kind,'hidden'),when,...(x.amountPart?[]:[amount]),
    zoneFields,damageFilters,grantFilters,part('대상','target',field(row.kind==='transferCards'?'누구에게서 가져올까요?':leech?'누가 피해를 줄 때?':replace?'조건을 확인할 대상':'누구에게?',to),recipientDistanceOrigin,recipientRangeField,recipientDistance,recipientDistanceFaction,recipientCount,recipientFields,...Object.values(recipientScans)),
    ...(row.kind==='stack'?[part('중첩 부여','effect',tag)]:[]),
    part('효과 옵션','effect',...musicFields,...unitOptions,...attackRuleFields,...powerOptions,...incomingFields,...cardSelectionFields,...replacementFields,...actionValueFields,...replayHitFields,...consumeFields,...(row.kind==='giveCard'?[giveField]:[]),
      ...(dualAxes&&stackGrantEffects.includes(row.kind)?[input('stackPower',row.stackPower??'','hidden')]:[]),...capFields,...ampFields,...shieldFields,...leechFields,...duration,...keywordTriggerFields,...mindDiscountFields,...(adjustmentFields?[adjustmentFields]:settings),...moveFields,...saveDamageFields,durationPolicyField,durationCapField,...stackScale,reactionField,...(row.kind==='stack'?[]:[tag]),fixedField),
    part('적용 시점','repeat-options',field('효과가 예약된 뒤 언제 적용할까요?',delayWhen),delayRounds,delayAnchor),
    part('지속 반복','repeat-options',field('추가로 반복할 이벤트',repeatWhen),repeatFields),
    field('효과 플레이버 텍스트',area('flavor',row.flavor||'',180),'full'),
    ...(attackRule?[]:[part('대가와 발동 제한','limit',field('발동 제한',limit),limitCountField,limitGroupField,scaleField,scaleModeField,scaleAmountField,scaleBasisField)]));
  if(state.manager){
    const secret=input('gmOnly','1','checkbox');
    secret.checked=row.gmOnly===true;
    fields.append(field('GM 전용 효과',secret,'inline'),field('참가자에게 보일 힌트',input('publicHint',row.publicHint||'','text',{maxlength:120})));
  }
  if(!attackRule)fields.append(part('효과 자체 조건','condition',field('어떤 조건에서?',condition),conditionCardField,conditionStack,gainFields,threshold,distanceCondition,diceHelp,...Object.values(scanEditors)));
  x.append(title,fields);
  x.addEventListener('input',show);
  x.addEventListener('change',show);
  x.addEventListener('block-phase-change',event=>{
    if(when.value!=='beforeStackGrant'&&event.detail==='beforeStackGrant'){
      grantSource.value=grantRecipient.value='any';
    }
    when.value=event.detail;
    show();
  });
  show();
  return x;
}
async function imageData(file,maxSize=32000,maxSide=280,quality=.66){
  if(!file?.size)return '';
  if(!/^image\/(png|jpeg|webp)$/.test(file.type)||file.size>10*1024*1024)throw new Error('10MB 이하의 PNG, JPEG 또는 WebP를 선택하세요.');
  const bitmap=await createImageBitmap(file);
  if(quality>=.9&&Math.max(bitmap.width,bitmap.height)<=maxSide&&4*Math.ceil(file.size/3)+32<=maxSize){
    bitmap.close();
    return new Promise((resolve,reject)=>{
      const reader=new FileReader();
      reader.onload=()=>resolve(reader.result);
      reader.onerror=()=>reject(new Error('이미지 파일을 읽을 수 없어요.'));
      reader.readAsDataURL(file);
    });
  }
  const canvas=document.createElement('canvas');
  let result='';
  let scale=Math.min(1,maxSide/Math.max(bitmap.width,bitmap.height));
  for(let attempt=0;attempt<6;attempt++){
    canvas.width=Math.max(1,Math.round(bitmap.width*scale));
    canvas.height=Math.max(1,Math.round(bitmap.height*scale));
    canvas.getContext('2d').drawImage(bitmap,0,0,canvas.width,canvas.height);
    result=canvas.toDataURL('image/webp',quality);
    if(quality>.66&&result.length>maxSize){
      for(const reduced of [.77,.68,.59]){
        result=canvas.toDataURL('image/webp',reduced);
        if(result.length<=maxSize)break;
      }
    }
    if(result.length<=maxSize)break;
    scale*=.8;
  }
  bitmap.close();
  if(result.length>maxSize)throw new Error('좀 더 단순하거나 작은 이미지를 선택하세요.');
  return result;
}
function rangeEditor(card,changed,{origin='시전자',prefix='range',label='사거리',shapeLabel='범위 모양'}={}){
  const shape=card.rangeShape;
  const kind=select(prefix+'Kind',Object.entries(rangeShapes),shape?.kind||'distance');
  const range=input(prefix,shape?'2, 4':card.range||'2, 4','text',{required:true,maxlength:36});
  const x=input(prefix+'X',shape?.x??2,'number',{min:0,max:maxRangeX,required:true});
  const y=input(prefix+'Y',shape?.y??1,'number',{min:0,max:maxRangeY,required:true});
  const radius=input(prefix+'Radius',shape?.radius??2,'number',{min:1,max:maxRangeRadius,required:true});
  const cells=new Map((shape?.cells||[]).map(cell=>[cell.join(','),cell]));
  const numberField=field(label,range);
  const rectangle=group(field('좌우로 몇 칸',x),field('상하로 몇 칸',y));
  const radiusField=field('중심에서 몇 칸',radius);
  const map=el('div',undefined,{class:'range-map',role:'group','aria-label':origin+' 기준 범위 격자'});
  const guide=note('가운데 표시는 '+origin+' 위치예요. 전투 지도의 방향을 기준으로 범위를 정해요.');
  const clear=button('선택한 칸 지우기',()=>{cells.clear();update();changed();});
  const tiles=[];
  function value(){
    switch(kind.value){
      case 'rectangle': return {kind:kind.value,x:Number(x.value),y:Number(y.value)};
      case 'circle':
      case 'cross': return {kind:kind.value,radius:Number(radius.value)};
      case 'custom': return {kind:kind.value,cells:[...cells.values()]};
    }
  }
  function update(){
    const current=value(), custom=current?.kind==='custom';
    numberField.hidden=range.disabled=!!current;
    rectangle.hidden=x.disabled=y.disabled=current?.kind!=='rectangle';
    radiusField.hidden=radius.disabled=!['circle','cross'].includes(current?.kind);
    map.hidden=guide.hidden=!current;
    clear.hidden=!custom;
    for(const [dx,dy,tile] of tiles){
      tile.hidden=!custom&&(Math.abs(dx)>maxRangeX||Math.abs(dy)>maxRangeY);
      const lit=!!current&&gridShapeAt(current,dx,dy);
      tile.classList.toggle('lit',lit);
      tile.disabled=!custom;
      if(custom)tile.setAttribute('aria-pressed',String(lit));
      else tile.removeAttribute('aria-pressed');
    }
  }
  for(let dy=-customRangeRadius;dy<=customRangeRadius;dy++){
    for(let dx=-customRangeRadius;dx<=customRangeRadius;dx++){
      if(!dx&&!dy){map.append(el('span','◆',{class:'range-map-origin',title:origin,'aria-label':origin}));continue;}
      const key=[dx,dy].join(',');
      const tile=button('',()=>{
        if(cells.has(key))cells.delete(key);
        else cells.set(key,[dx,dy]);
        update();changed();
      });
      tile.setAttribute('aria-label',[(dx?((dx>0?'오른쪽 ':'왼쪽 ')+Math.abs(dx)+'칸'):''),(dy?((dy>0?'아래 ':'위 ')+Math.abs(dy)+'칸'):'')].filter(Boolean).join(', '));
      tiles.push([dx,dy,tile]);
      map.append(tile);
    }
  }
  const node=el('section',undefined,{class:'stack full range-editor'});
  node.append(field(shapeLabel,kind),numberField,rectangle,radiusField,guide,map,clear);
  node.addEventListener('input',update);
  node.addEventListener('change',update);
  update();
  return {node,value,range};
}
function placeAnchoredPopup(popup,trigger){
  const visual=window.visualViewport;
  const viewport={left:visual?.offsetLeft??0,top:visual?.offsetTop??0,
    width:visual?.width??document.documentElement.clientWidth,height:visual?.height??document.documentElement.clientHeight};
  const margin=Math.min(8,viewport.width/2,viewport.height/2);
  popup.style.maxWidth=(viewport.width-2*margin)+'px';
  popup.style.maxHeight=(viewport.height-2*margin)+'px';
  const {width,height}=popup.getBoundingClientRect();
  const position=positionKeywordHelp(trigger.getBoundingClientRect(),{width,height},viewport);
  popup.style.left=position.left+'px';
  popup.style.top=position.top+'px';
}

const keywordPopupTriggers=new WeakMap();
let keywordPopupFrame=0;
function updateKeywordPopup(){
  if(keywordPopupFrame||!document.querySelector('.card-keyword-help:popover-open'))return;
  keywordPopupFrame=requestAnimationFrame(()=>{
    keywordPopupFrame=0;
    const popup=document.querySelector('.card-keyword-help:popover-open');
    const trigger=keywordPopupTriggers.get(popup);
    if(trigger)placeAnchoredPopup(popup,trigger);
  });
}
window.addEventListener('scroll',event=>{
  if(!event.target.closest?.('.card-keyword-help'))updateKeywordPopup();
},true);
window.addEventListener('resize',updateKeywordPopup);
window.visualViewport?.addEventListener('resize',updateKeywordPopup);
window.visualViewport?.addEventListener('scroll',updateKeywordPopup);

function cardKeywordHelp(){
  const popup=el('aside',undefined,{class:'card-keyword-help',popover:'auto','aria-label':'키워드 설명'});
  const title=el('strong');
  const description=el('div',undefined,{class:'card-keyword-description',tabindex:0});
  let active;
  const close=button('닫기',()=>{
    popup.hidePopover();
    active?.focus({preventScroll:true});
  });
  const header=el('div',undefined,{class:'row'});
  header.append(title,close);
  popup.append(header,description);
  description.addEventListener('toggle',updateKeywordPopup,true);
  popup.addEventListener('toggle',()=>{
    if(popup.matches(':popover-open'))updateKeywordPopup();
    else active?.setAttribute('aria-expanded','false');
  });
  const keyword=(name,content,kind='effect')=>{
    const trigger=button(name,()=>{
      if(active===trigger&&popup.matches(':popover-open')){
        popup.hidePopover();
        return;
      }
      active?.setAttribute('aria-expanded','false');
      active=trigger;
      keywordPopupTriggers.set(popup,trigger);
      title.textContent=name;
      description.replaceChildren(...content().map(line=>typeof line==='string'?el('p',line):line));
      description.scrollTop=0;
      if(!popup.matches(':popover-open'))popup.showPopover({source:trigger});
      trigger.setAttribute('aria-expanded','true');
      placeAnchoredPopup(popup,trigger);
    });
    trigger.className='card-keyword '+kind;
    trigger.setAttribute('aria-expanded','false');
    return trigger;
  };
  return {popup,keyword};
}
function previewHitSequence(values,label){
  const line=el('p',undefined,{class:'notice minor forge-hit-sequence'});
  if(label)line.append(el('span',label+': '));
  values.forEach((value,index)=>{
    const entry=el('span',undefined,{class:'forge-hit-entry'});
    if(index)entry.append(el('span',' | ',{class:'forge-hit-divider','aria-hidden':'true'}));
    entry.append(value);
    line.append(entry);
  });
  return line;
}

const cardFaceArtwork=new WeakMap();
function renderCardFace(preview,card,ownerStacks){
  const rows=card.effects||[];
  const {role,target,clash,unstoppable,splash,requiredState,image,cost}=card;
  const powers=cardHitPowers(card);
  const customPower=card.hitPowerExpressions?.some(Boolean);
  const multiHit=powers.length>1;
  preview.dataset.kind=role;
  const previousArt=cardFaceArtwork.get(preview);
  const artworkKey=image||role;
  let art=previousArt?.key===artworkKey&&previousArt.cardId===card.id?previousArt.node:null;
  if(!art){
    art=el('div',undefined,{class:'forge-art'});
    if(image)art.append(cardArtImage(image,{cardId:card.id}));
    else art.append(el('span',role==='overload'?'✹':role==='guard'?'◇':'✦',{'aria-hidden':'true'}));
    cardFaceArtwork.set(preview,{key:artworkKey,cardId:card.id,node:art});
  }
  const body=el('div',undefined,{class:'forge-face'});
  const strip=el('div',undefined,{class:'forge-strip'});
  strip.append(el('span',card.concept?'개념물 · '+roles[role]:roles[role]));
  if(role!=='defense'){
    if(multiHit)strip.append(el('strong',powers.length+'타'));
    else if(!customPower)strip.append(el('strong',powers[0]||'—'));
  }
  strip.append(el('span',role==='guard'?(clash?'합 가능':'자동 엄호'):role==='counter'?'자동 반격':role==='evade'?'자동 회피':role==='defense'?'효과 발동':clash?'합 가능':'합 불가'));
  const rangeLabel=role==='guard'?'원호 범위':role==='counter'?'반격 범위':target==='area'?'시전자 기준 광역':
    target==='tile'||target==='splash'?'주 사거리':'사거리';
  const countLabel=target==='self'?'자신':gridRandomTarget(card)?'무작위 최대 '+target+'명':target+'명';
  const rangeText=rangeLabel+': '+gridCardRangeLabel(card);
  body.append(strip,el('h3',card.name||'이름 없는 카드'),note(
    rangeLabel==='사거리'?'지정 대상: '+countLabel+' · '+rangeText:rangeText));
  const faction=card.targetFaction||card.targetSide||rows.find(effect=>effect.kind==='attackAllies')?.attackOption;
  if(target!=='self'&&!['guard','counter','evade'].includes(role)&&Object.hasOwn(cardTargetFactions,faction))
    body.append(note('대상 진영: '+cardTargetFactions[faction]));
  if(requiredState&&requiredState!=='any')body.append(note('사용 상태: '+cardStates[requiredState]));
  if(splash)body.append(note('보조 사거리: '+gridCardRangeLabel(splash)));
  if(role!=='defense'&&card.hitTargets?.some(Boolean)){
    body.append(previewHitSequence(card.hitTargets.map(mode=>hitTargetModes[mode||'all']),'타격 대상'));
  }
  if(role!=='defense'&&!customPower&&powers.every(power=>parsePower(power)))body.append(note('보정 전 총 위력: '+formatPowerRange(powerBounds(card))));
  if(role!=='defense'&&(customPower||multiHit)){
    body.append(previewHitSequence(powers.map((power,index)=>{
      const expression=card.hitPowerExpressions?.[index];
      return expression?describeValue(expression,{powerBase:power||'—',group:false}):power||'—';
    }),'타격 위력'));
  }
  if(card.autoNearest)body.append(note('가장 가까운 적 하나를 자동 지정'));
  if(card.stackCost)body.append(note(card.stackCost.tag+' 횟수 '+card.stackCost.count+' 소모'));
  if(card.stackRequirement)body.append(note(card.stackRequirement.tag+' 횟수 '+card.stackRequirement.count+
    (card.stackRequirement.max!=null?'~'+card.stackRequirement.max:' 이상')+' 필요'));
  if(card.cooldown)body.append(note('재사용 대기: '+card.cooldown+'턴'));
  if(card.unredirectable)body.append(note('대상 변경 불가'));
  if(unstoppable)body.append(note('저지불가 · 합 패배 시 최소 위력으로 공격'));
  if(role==='guard')body.append(note(coverHelp+(clash?' 공격 예고에 직접 합을 걸어 이기면 그 공격을 취소해요.':'')));
  if(role==='counter')body.append(note(counterHelp));
  if(role==='evade')body.append(note(evadeHelp));
  if(role==='defense')body.append(note('위력 판정 없이 설정한 효과를 발동해요.'));
  else if(card.baseDamageType==='both')body.append(note('기본 피해: 체력 '+(card.hpDamagePercent??100)+'% · 정신력 '+(card.mindDamagePercent??100)+'%'));
  else if(card.baseDamageType)body.append(note('기본 피해: '+cardBaseDamageTypes[card.baseDamageType]));
  if(!(card.revealHidden||[]).includes('cost')&&(role==='overload'||cost&&card.concept))body.append(note('정신력 소모: '+cost+(card.concept?' · 부족하면 사용 불가':'')));
  const {popup,keyword}=cardKeywordHelp();
  if(card.cardTags?.length){
    const tags=el('div',undefined,{class:'row','aria-label':'카드 태그'});
    for(const tag of card.cardTags)tags.append(Object.hasOwn(cardTagRules,tag)?keyword(tag,()=>[cardTagRules[tag]]):el('span',tag,{class:'badge'}));
    body.append(tags);
  }
  const description=cardDescription(card,ownerStacks,keyword);
  if(description.childElementCount)body.append(description);
  const reference=state.conceptCardReference;
  if(reference){
    const linked=reference.links.filter(link=>link.from===card.id||link.to===card.id);
    if(linked.length){
      const relations=el('div',undefined,{class:'concept-card-relations','aria-label':'연결된 개념물 카드'});
      for(const link of linked){
        const forward=link.from===card.id;
        const related=reference.cards.find(entry=>entry.id===(forward?link.to:link.from));
        if(!related)continue;
        const control=button(related.name,()=>{
          renderCardFace(preview,related,ownerStacks);
          preview.querySelector('.concept-card-relations button')?.focus({preventScroll:true});
          preview.dispatchEvent(new Event('cardpreviewchange',{bubbles:true}));
        });
        relations.append(note(forward?link.when:'원본 카드'),control);
      }
      if(relations.childElementCount)body.append(relations);
    }
  }
  if(art.parentNode===preview){
    while(art.nextSibling)art.nextSibling.remove();
    preview.append(body,popup);
  }else preview.replaceChildren(art,body,popup);
}

function cardDescription(card,ownerStacks,keyword,compact=false){
  const {effects:rows=[],notes}=card;
  const description=el('div',undefined,{class:'forge-description',tabindex:compact?undefined:0,role:'region','aria-label':'카드 설명'});
  const custom=ownerStacks??Object.fromEntries((state.profile?.stackTraits||[]).map(trait=>[trait.name,trait]));
  const definitions=new Map(Object.entries({...encounterKeywordTraits,...basicStacks,...conceptStacks,...blockStackDefaults,...cardBodyKeywordTraits(card.id),...custom,...card.keywordDefinitions,
    ...(card.concept?conceptStacks:{}),'출혈':blockStackDefaults['출혈']}));
  const references=new Set(rows.flatMap(effectStackNames));
  const matches=cardKeywordPattern([...definitions.keys(),...references]);
  const inline=(node,text)=>{
    let start=0;
    for(const match of text.matchAll(matches)){
      const [name]=match;
      const trait=definitions.get(name);
      node.append(text.slice(start,match.index),keyword(name,
        ()=>trait?stackDescription(trait):['등록된 중첩 효과 설명이 없습니다.'],'stack-tag'));
      start=match.index+name.length;
    }
    node.append(text.slice(start));
    return node;
  };
  if(notes){
    const authored=el('div',undefined,{class:'card-authored-effects'});
    let bullets;
    for(const rawLine of notes.split(/\r?\n/)){
      const line=rawLine.trim();
      if(/^[•-]\s/.test(line)){
        if(!bullets){
          bullets=el('ul');
          authored.append(bullets);
        }
        bullets.append(inline(el('li'),line.slice(2)));
      }else{
        bullets=null;
        if(line)authored.append(inline(el('p'),line));
      }
    }
    if(authored.childElementCount)description.append(authored);
  }
  if(!compact&&card.flavor)description.append(inline(flavorText(''),card.flavor));
  for(const [index,text] of (compact?[]:card.hitFlavors||[]).entries()){
    if(text)description.append(inline(flavorText(''),(index+1)+'타 · '+text));
  }
  for(const hint of card.publicHints||[])description.append(inline(note(''),hint));
  if(card.revealHidden?.includes('effects'))description.append(note('효과는 관찰이 쌓이면 열립니다.'));
  const relatedCards=state.conceptCardReference?.cards||[];
  description.append(...effectDetails(rows,{
    cards:relatedCards,
    renderHeading:label=>inline(el('span'),label),
    render:effect=>{
      const line=el('li',undefined,{class:'forge-effect'});
      const name=effects[effect.kind]||effect.blockLabel||(effect.publicLabel?'고유 효과':effect.kind);
      const help=explainCardEffect(effect);
      const title=help?keyword(name,()=>[help]):el('strong',name);
      title.classList.add('forge-effect-name');
      const clauses=splitEffectClauses(effectSentence(effect,relatedCards));
      line.append(title,inline(el('span',undefined,{class:'forge-effect-main'}),clauses.slice(0,2).join(' · ')));
      if(clauses.length>2){
        const parameters=el('ul',undefined,{class:'forge-effect-parameters'});
        parameters.append(...clauses.slice(2).map(clause=>inline(el('li'),clause)));
        line.append(parameters);
      }
      if(!compact&&effect.flavor)line.append(inline(flavorText(''),effect.flavor));
      return line;
    }
  }));
  if(compact){
    for(const detail of description.querySelectorAll('details'))detail.open=true;
  }
  return description;
}

function libraryPreview(){
  const popup=el('aside',undefined,{class:'library-card-preview',popover:'auto',id:'library-card-preview','aria-label':'카드 목록 미리보기'});
  const close=button('닫기',()=>dismiss(true));
  close.className='library-preview-close';
  const face=el('article',undefined,{class:'forge-preview'});
  popup.append(close,face);
  let current,locked=false,hideTimer;
  const layout=attachCardPreviewResize(popup,{mode:'side',onResizeStart:()=>{
    locked=true;
    clearTimeout(hideTimer);
  }});
  const isOpen=()=>popup.matches(':popover-open');
  function dismiss(restoreFocus=false){
    clearTimeout(hideTimer);
    const trigger=current;
    if(isOpen())popup.hidePopover();
    if(restoreFocus)trigger?.focus({preventScroll:true});
  }
  function show(card,control,ownerStacks){
    clearTimeout(hideTimer);
    if(current!==control)current?.setAttribute('aria-expanded','false');
    current=control;
    renderCardFace(face,card,ownerStacks);
    if(!isOpen())popup.showPopover();
    control.setAttribute('aria-expanded','true');
    layout.show(control);
  }
  function scheduleHide(){
    if(!locked&&isOpen())hideTimer=setTimeout(()=>dismiss(),180);
  }
  function trigger(card,hoverArea,ownerStacks){
    const control=button('미리보기',()=>{
      if(current===control&&locked&&isOpen()){dismiss();return;}
      locked=true;
      show(card,control,ownerStacks);
    });
    control.setAttribute('aria-label',card.name+' 미리보기');
    control.setAttribute('aria-controls',popup.id);
    control.setAttribute('aria-expanded','false');
    for(const area of [hoverArea,control]){
      area?.addEventListener('pointerenter',event=>{
        if(event.pointerType==='mouse'&&(!locked||!isOpen())){
          if(current===control&&isOpen())clearTimeout(hideTimer);
          else show(card,control,ownerStacks);
        }
      });
      area?.addEventListener('pointerleave',scheduleHide);
    }
    return control;
  }
  popup.addEventListener('pointerenter',()=>clearTimeout(hideTimer));
  popup.addEventListener('pointerleave',scheduleHide);
  popup.addEventListener('toggle',()=>{
    if(isOpen())return;
    current?.setAttribute('aria-expanded','false');
    current=null;
    locked=false;
  });
  return {popup,trigger,dismiss};
}
function cardList(label,preview){
  const list=el('div',undefined,{class:'card-list-scroll',role:'region','aria-label':label,tabindex:'0'});
  list.addEventListener('scroll',()=>preview.dismiss());
  return list;
}
async function downloadCharacterFile(kind,id){
  try{
    const data=await request({action:kind+'Export',...(kind==='stack'?{name:id}:{id})});
    const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));
    const name=data.character?.name||data.passives?.[0]?.name||data.conceptTools?.[0]?.name||(data.stacks?.length===1?data.stacks[0].name:null)||'콘셉트테라';
    const anchor=el('a',undefined,{href:url,download:name.replace(/[<>:"/\\|?*]/g,'_')+'-'+kind+'.json'});
    document.body.append(anchor);anchor.click();anchor.remove();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  }catch(err){errors.textContent=err.message;}
}
const characterJsonDrafts=new Map();
const authoringReports=new Map();
function authoringJsonEditor(kind,label,format,locked,importJson){
  const draft=characterJsonDrafts.get(kind)||'';
  const paste=el('details',undefined,{class:'character-json-import'});
  paste.open=!!draft;
  const json=el('textarea',draft,{rows:7,wrap:'off',spellcheck:'false',autocapitalize:'off',autocomplete:'off',
    'aria-label':label+' JSON',placeholder:'{ "format": "'+format+'", "version": 1, … }'});
  json.disabled=locked;
  const box=el('div',undefined,{class:'authoring-json-editor'});
  const gutter=el('div',undefined,{class:'authoring-json-gutter','aria-hidden':'true'});
  const numbers=el('pre');
  gutter.append(numbers);
  box.append(gutter,json);
  let lineCount=0;
  const syncNumbers=()=>{
    const lines=(json.value.match(/\n/g)?.length??0)+1;
    if(lines!==lineCount){
      lineCount=lines;
      numbers.textContent=Array.from({length:lines},(_,i)=>i+1).join('\n');
      gutter.style.minWidth=Math.max(2,String(lines).length)+2+'ch';
    }
    gutter.scrollTop=json.scrollTop;
  };
  const report=el('div',undefined,{class:'authoring-json-report','aria-live':'polite'});
  function selectLine(line,text){
    text=text.replace(/\r\n?/g,'\n');
    if(json.value&&json.value!==text){
      showFeedback('로그의 줄 번호는 가져올 때 사용한 JSON 원본을 기준으로 해요.');
      return;
    }
    paste.open=true;
    if(json.value!==text){
      json.value=text;
      characterJsonDrafts.set(kind,json.value);
    }
    const lines=json.value.split('\n');
    let start=0;
    for(let i=0;i<line-1;i++)start+=lines[i].length+1;
    json.focus({preventScroll:true});
    json.setSelectionRange(start,start+lines[line-1].length);
    syncNumbers();
    json.scrollTop=(line-1)*parseFloat(getComputedStyle(json).lineHeight);
    syncNumbers();
    json.scrollIntoView({block:'nearest'});
  }
  function showReport(){
    report.replaceChildren();
    const result=authoringReports.get(kind);
    if(!result)return;
    if(result.error)report.append(el('p',result.error,{class:'error'}));
    if(!result.rows.length)return;
    report.append(el('strong',result.error?'JSON 검증 로그 · 가져오기 실패':'JSON 가져오기 로그'));
    const list=el('ul',undefined,{class:'log'});
    for(const row of result.rows){
      const path=row.path.map((part,index)=>typeof part==='number'?'['+part+']':(index?'.':'')+part).join('');
      const location=row.line?button(row.line+'줄',()=>selectLine(row.line,result.text)):el('span','위치');
      const meta=[row.action==='normalized'?(result.error?'변환 예정':'변환'):'건너뜀',row.name,
        path,row.kind,row.when===undefined&&row.kind?'when 누락':row.when].filter(Boolean).join(' · ');
      const item=el('li');
      item.append(location,el('span',meta+' — '+row.message));
      list.append(item);
    }
    report.append(list);
  }
  paste.dataset.authoringEditor=kind;
  paste.addEventListener('authoring-refresh',()=>{
    json.value=characterJsonDrafts.get(kind)||'';
    if(json.value)paste.open=true;
    syncNumbers();
    showReport();
  });
  json.addEventListener('scroll',syncNumbers,{passive:true});
  json.addEventListener('input',()=>{
    characterJsonDrafts.set(kind,json.value);
    syncNumbers();
  });
  const save=button('JSON 저장',async()=>{
    save.disabled=true;
    try{await importJson(json.value,new Blob([json.value]).size);}
    finally{save.disabled=locked;}
  },true);
  save.disabled=locked;
  paste.append(el('summary','JSON 직접 입력'),box,save);
  if(locked)paste.append(note('현재는 JSON을 가져올 수 없어요. 전투 상태 또는 보관 한도를 확인하세요.'));
  syncNumbers();
  showReport();
  return {paste,report};
}
function characterFileControls(kind,locked,empty=false){
  const {label,format}={
    card:{label:'카드 목록',format:cardFileFormat},
    character:{label:'캐릭터 전체',format:characterFileFormat},
    stack:{label:'중첩',format:stackFileFormat},
    passive:{label:'패시브',format:passiveFileFormat},
    conceptTool:{label:'개념 도구',format:conceptToolFileFormat}
  }[kind];
  const actions=el('div',undefined,{class:'row library-file-actions'});
  const download=button((kind==='stack'?'전체 중첩':label)+' 다운로드',()=>{
    if(kind!=='card')return downloadCharacterFile(kind);
    const data=JSON.stringify({format,version:1,cards:state.profile.cards},null,2);
    const url=URL.createObjectURL(new Blob([data],{type:'application/json'}));
    const link=el('a',undefined,{href:url,download:'conceptterra-cards.json'});
    document.body.append(link);link.click();link.remove();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  });
  download.disabled=empty;
  if(kind==='stack')download.dataset.downloadStacks='';
  const file=input(undefined,'','file',{accept:'.json,application/json',hidden:true});
  const upload=button(label+' 업로드',()=>file.click());
  file.disabled=upload.disabled=locked;
  const refresh=()=>panel.querySelector('[data-authoring-editor="'+kind+'"]')?.dispatchEvent(new Event('authoring-refresh'));
  const importJson=async(text,size)=>{
    if(busy)return;
    const draft=characterJsonDrafts.get(kind)||'';
    const source=text.replace(/^\uFEFF/,'');
    try{
      if(size>maxCardFileBytes)throw new Error('JSON은 1.2MB 이하여야 해요.');
      if(!source.trim())throw new Error('저장할 JSON을 입력하세요.');
      const data=JSON.parse(source);
      if(data?.format!==format||data.version!==1)
        throw new Error('콘셉트테라 '+label+' JSON 형식과 버전(1)을 확인하세요.');
      if(kind==='character'&&!confirm('현재 캐릭터 시트, 일러스트, 패시브를 입력 내용으로 교체할까요?'))return;
      const saved=await send(kind+'Import',{file:data},true);
      if(!saved)return;
      const rows=jsonDiagnosticLines(source,saved.importDiagnostics||[]);
      authoringReports.set(kind,{rows,text:rows.length?source:''});
      if((characterJsonDrafts.get(kind)||'')===draft){
        if(rows.length)characterJsonDrafts.set(kind,source.replace(/\r\n?/g,'\n'));
        else if(draft===text)characterJsonDrafts.delete(kind);
      }
    }catch(err){
      const message=err instanceof SyntaxError?jsonSyntaxMessage(source,err):err.message;
      authoringReports.set(kind,{rows:jsonDiagnosticLines(source,err.importDiagnostics||[]),text:source,error:message});
      showSaveStatus('error','가져오기 실패 · '+message);
    }
    refresh();
  };
  file.onchange=async()=>{
    const selected=file.files?.[0];
    file.value='';
    if(!selected)return;
    try{
      if(selected.size>maxCardFileBytes){await importJson(' ',selected.size);return;}
      await importJson(await selected.text(),selected.size);
    }catch(err){errors.textContent=err.message;}
  };
  actions.append(file,download,fileDropField(upload,file));
  const {paste,report}=authoringJsonEditor(kind,label,format,locked,importJson);
  const root=el('div',undefined,{class:'stack'});
  root.append(actions,paste,report);
  return root;
}
let previewFolded=matchMedia('(max-width: 690px)').matches;
function cardLibraryFilter(entries){
  const {values,effects:effectTags,stacks:stackTags}=libraryFilters;
  const index=entries.map(({card,line})=>{
    const powers=cardHitPowers(card).map(parsePower);
    const rows=card.effects||[];
    const stacks=new Set(rows.flatMap(effectStackNames));
    const kinds=new Set(rows.map(effect=>effect.kind));
    return {line,card,powers,range:powers.every(Boolean)?powerBounds(card):null,stacks,kinds,
      text:[card.name,card.notes,card.flavor,...(card.cardTags||[]),...(card.hitFlavors||[]),...rows.map(effect=>effect.flavor),card.concept?'개념물 개념구':'',...stacks,...[...kinds].map(kind=>effects[kind])].join(' ').normalize('NFKC').toLocaleLowerCase()};
  });
  const controls=[];
  const search=input(undefined,values.search||'','search',{placeholder:'카드 이름, 태그, 설명, 중첩, 효과 검색'});
  const result=el('output','',{class:'minor','aria-live':'polite'});
  const root=el('div',undefined,{class:'stack card-library-search'});
  const advanced=el('details',undefined,{class:'card-library-filters'});
  advanced.open=!!libraryFilters.open;
  advanced.ontoggle=()=>{libraryFilters.open=advanced.open;};
  const grid=el('div',undefined,{class:'card-filter-grid'});
  const query=key=>values[key]===''||values[key]==null?null:Number(values[key]);
  const update=()=>{
    const terms=(values.search||'').normalize('NFKC').toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
    const min=query('min'),max=query('max'),base=query('base'),dice=query('dice'),faces=query('faces'),offset=query('offset');
    const reversed=min!=null&&max!=null&&min>max;
    let visible=0;
    for(const item of index){
      const {line,card,powers,range,stacks,kinds,text}=item;
      const matchesPower=min===null&&max===null||range&&!reversed&&(min===null||range[1]>=min)&&(max===null||range[0]<=max);
      const matchesDice=dice===null&&faces===null&&offset===null||powers.some(power=>power?.count&&
        (dice===null||power.count===dice)&&(faces===null||power.sides===faces)&&(offset===null||power.bonus===offset));
      const match=terms.every(term=>text.includes(term))&&(!values.hits||powers.length===Number(values.hits))&&
        (!values.cardTag||card.cardTags?.includes(values.cardTag))&&
        (!values.category||(values.category==='concept')===!!card.concept)&&
        (!values.role||card.role===values.role)&&matchesPower&&matchesDice&&
        (base===null||powers.every(Boolean)&&powers.reduce((sum,power)=>sum+power.bonus,0)===base)&&
        [...effectTags].every(tag=>kinds.has(tag))&&[...stackTags].every(tag=>stacks.has(tag));
      line.hidden=!match;
      if(match)visible++;
    }
    result.textContent=reversed?'총 위력의 최솟값은 최댓값 이하여야 해요.':visible?
      visible+' / '+index.length+'장 표시':'조건에 맞는 카드가 없어요.';
  };
  const bind=(key,control)=>{
    controls.push([key,control]);
    control.addEventListener('input',()=>{values[key]=control.value;update();});
    return control;
  };
  const number=(key,label,min)=>field(label,bind(key,input(undefined,values[key]??'','number',{min,step:1,placeholder:'전체'})));
  grid.append(
    field('카드 분류',bind('category',select(undefined,[['','전체'],['basic','일반 카드'],['concept','개념물 카드']],values.category||''))),
    field('타수',bind('hits',select(undefined,[['','전체'],...Array.from({length:maxCardHits},(_,i)=>[i+1,(i+1)+'타'])],values.hits||''))),
    field('카드 종류',bind('role',select(undefined,[['','전체'],...Object.entries(roles)],values.role||''))),
    number('min','총 위력 범위 · 최솟값',0),number('max','총 위력 범위 · 최댓값',0),
    number('base','기본 고정 위력 합'),
    number('dice','한 타격의 주사위 개수',1),number('faces','한 타격의 주사위 면수',2),
    number('offset','한 타격의 주사위 증감값'));
  const refreshTags=[];
  const tags=(label,options,selected)=>{
    const wrap=el('details',undefined,{class:'card-tag-picker'});
    const picker=input(undefined,'','search',{placeholder:label+' 검색'});
    const choices=el('div',undefined,{class:'card-tag-options',role:'group','aria-label':label+' 검색 결과'});
    const chips=el('div',undefined,{class:'row'});
    const refreshChoices=()=>{
      const query=picker.value.normalize('NFKC').toLocaleLowerCase().trim();
      const matches=options.filter(([id,name])=>!selected.has(id)&&name.normalize('NFKC').toLocaleLowerCase().includes(query));
      choices.replaceChildren(...(matches.length?matches.map(([id,name])=>button(name,()=>{
        selected.add(id);refresh();update();picker.focus();
      })):[el('small',query?'일치하는 태그가 없어요.':'추가할 태그가 없어요.')]));
    };
    const refresh=()=>{
      chips.replaceChildren(...[...selected].map(id=>{
        const name=options.find(option=>option[0]===id)?.[1]||id;
        const remove=button(name+' ×',()=>{selected.delete(id);refresh();update();picker.focus();});
        remove.setAttribute('aria-label',name+' 태그 제거');
        return remove;
      }));
      refreshChoices();
    };
    picker.addEventListener('input',refreshChoices);
    refreshTags.push(refresh);refresh();
    wrap.append(el('summary',label+' 추가'),field(label+' 검색',picker),choices);
    const group=el('div',undefined,{class:'stack'});
    group.append(wrap,chips);
    return group;
  };
  const sharedStacks=(state.sharedCards||[]).flatMap(({card})=>(card.effects||[]).flatMap(effectStackNames));
  const stackNames=[...new Set([...Object.keys(basicStacks),...(state.profile.customStacks||[]),...sharedStacks,
    ...index.flatMap(item=>[...item.stacks])])].sort((a,b)=>a.localeCompare(b,'ko'));
  const effectOptions=Object.entries(effects).filter(([kind])=>!legacyCriticalStackEffects.includes(kind)).sort(([,a],[,b])=>a.localeCompare(b,'ko'));
  advanced.append(el('summary','상세 필터'),grid,
    note('총 위력은 전투 보정 전 범위와 겹치는 카드를 찾아요. 기본 고정 위력은 모든 타격의 고정값과 주사위 뒤 증감값을 더한 값이에요.'),
    tags('중첩 태그',opts(stackNames),stackTags),tags('효과 태그',effectOptions,effectTags));
  const cardTags=[...new Set(index.flatMap(({card})=>card.cardTags||[]))].sort((a,b)=>a.localeCompare(b,'ko'));
  const tagOptions=[['','전체'],...opts(cardTags)];
  if(values.cardTag&&!cardTags.includes(values.cardTag))delete values.cardTag;
  root.append(field('카드 검색',bind('search',search)),
    field('카드 태그',bind('cardTag',select(undefined,tagOptions,values.cardTag||''))),advanced,
    el('div',undefined,{class:'row card-filter-status'}));
  root.lastChild.append(result,button('검색·필터 초기화',()=>{
    for(const [key,control] of controls){delete values[key];control.value='';}
    effectTags.clear();stackTags.clear();refreshTags.forEach(refresh=>refresh());update();
  }));
  update();
  return root;
}

const uploadedCardGifs=new WeakMap();
async function uploadCardImage(file){
  if(!isCardGifFile(file))return imageData(file);
  if(file.size>maxCardGifBytes)throw new Error(`GIF는 ${maxCardGifMB}MB 이하로 올려 주세요.`);
  if(uploadedCardGifs.has(file))return uploadedCardGifs.get(file);
  await validateCardGif(file);
  const response=await serverFetch(endpoint+'?'+new URLSearchParams({cardGif:'1',size:String(file.size)}),{method:'POST',body:file});
  const data=await response.json().catch(()=>null);
  if(!response.ok||!cardGifPath(data?.image))throw new Error(data?.error||'GIF를 저장하지 못했어요.');
  uploadedCardGifs.set(file,data.image);
  return data.image;
}
function cardGifSetting(){
  const setting=select('cardGifMode',cardGifModes,cardGifMode());
  setting.onchange=()=>setCardGifMode(setting.value);
  return field('카드 GIF 재생',setting);
}

function cards(){
  const p=state.profile, c=p.cards.find(x=>x.id===edit)||{};
  const role=select('role',Object.entries(roles),c.role||'normal');
  const baseDamageType=select('baseDamageType',Object.entries(cardBaseDamageTypes),c.baseDamageType||'hp');
  const hpDamagePercent=input('hpDamagePercent',c.hpDamagePercent??100,'number',{min:0,max:100,required:true});
  const mindDamagePercent=input('mindDamagePercent',c.mindDamagePercent??100,'number',{min:0,max:100,required:true});
  const damageRatios=el('fieldset',undefined,{class:'stack card-damage-ratios'});
  damageRatios.append(field('체력 피해 비율 (%)',hpDamagePercent),field('정신력 피해 비율 (%)',mindDamagePercent),
    note('각 비율은 타격의 판정 위력에 따로 적용돼요.'));
  const damageTypeField=field('기본 피해 유형',baseDamageType);
  const cardTypeFields=el('div',undefined,{class:'stack'});
  cardTypeFields.append(field('카드 유형',role),damageTypeField,damageRatios);
  let clashPreference=c.clash??true;
  const clashControl=input('clash','1','checkbox',{checked:clashPreference});
  const clashField=field('합 가능',clashControl,'inline');
  clashControl.addEventListener('change',()=>{clashPreference=clashControl.checked;});
  const hitEditor=el('fieldset',undefined,{class:'stack full'});
  const hitList=el('div',undefined,{class:'stack full'});
  const hits=[];
  let nextHitId=0;
  let refresh=()=>{};
  const changed=()=>{draftDirty=true;refresh();};
  const workspace=effectWorkspace((c.effects||[]).filter(effect=>!effect.hitIndex),{role,onChange:changed});
  const powers=()=>hits.map(hit=>hit.power.value);
  const allEffects=()=>[...workspace.rows(),...hits.flatMap((hit,index)=>hit.workspace.rows().map(effect=>({...effect,hitIndex:index+1})))];
  const syncHits=()=>{
    hits.forEach(({legend,label,power,up,down,remove},i)=>{
      const number=i+1;
      legend.textContent=number+'타';
      label.firstChild.textContent=number+'타 위력';
      power.setAttribute('aria-label',number+'타 위력');
      up.setAttribute('aria-label',number+'타 위로');
      down.setAttribute('aria-label',number+'타 아래로');
      remove.setAttribute('aria-label',number+'타 삭제');
      up.disabled=i===0;
      down.disabled=i===hits.length-1;
      remove.disabled=hits.length===1;
    });
    addHit.disabled=hits.length>=maxCardHits;
  };
  function addHitRow(formula,effects=[],targetMode='',text='',expression=null){
    const id='hit-power-'+(++nextHitId);
    const node=el('fieldset',undefined,{class:'hit-editor stack'});
    const legend=el('legend');
    const power=input(id,formula,'text',{
      required:true,maxlength:18,placeholder:'예: 2d+5',spellcheck:'false',autocapitalize:'off',
      'aria-describedby':'power-formula-guide '+id+'-feedback'
    });
    const feedback=el('small','',{id:id+'-feedback',class:'power-formula-feedback'});
    const label=field('타격 위력',power);
    const targetModeControl=select(id+'-target',[['','기본 처리'],...Object.entries(hitTargetModes)],targetMode);
    const targetModeField=field('타격 대상',targetModeControl);
    label.append(feedback);
    const update=()=>{
      const valid=parsePower(power.value);
      power.setCustomValidity(power.value&&!valid?'주사위식(예: 2d+5)이나 고정값(예: 7)을 입력하세요.':'');
      feedback.textContent=valid?'기본 위력 '+formatPowerRange(powerBounds({power:power.value})):
        power.value?'주사위식을 확인하세요.':'';
    };
    power.addEventListener('input',update);
    power.addEventListener('change',update);
    update();
    const workspace=effectWorkspace(effects,{scoped:true,role,onChange:changed});
    const powerBlocks=el('details',undefined,{class:'hit-workspace full'});
    const powerSummary=el('summary','위력 계산 블록');
    const powerSlot=el('div',undefined,{class:'stack'});
    const baseBlock=el('fieldset',undefined,{class:'block-reporter'});
    baseBlock.append(el('legend','기본 위력 파츠'));
    const baseKind=select(undefined,[['dice','주사위'],['fixed','고정 위력']],'dice');
    const diceCount=input(undefined,'1','number',{min:1,max:12,step:1});
    const diceSides=input(undefined,'6','number',{min:2,max:100,step:1});
    const diceBonus=input(undefined,'0','number',{min:-999,max:999,step:1});
    const fixedValue=input(undefined,'0','number',{min:0,max:999,step:1});
    const diceFields=el('div',undefined,{class:'row'});
    diceFields.append(field('주사위 개수',diceCount),field('면 수',diceSides),field('고정 보정',diceBonus));
    const fixedField=field('고정 위력',fixedValue);
    baseBlock.append(field('기본 위력 종류',baseKind),diceFields,fixedField);
    const syncBaseBlock=()=>{
      if(!expression)return;
      const parsed=parsePower(power.value);
      if(!parsed)return;
      baseKind.value=parsed.count?'dice':'fixed';
      if(parsed.count){
        diceCount.value=parsed.count;diceSides.value=parsed.sides;diceBonus.value=parsed.bonus;
      }else fixedValue.value=parsed.bonus;
      for(const control of [diceCount,diceSides,diceBonus])control.disabled=!parsed.count;
      diceFields.hidden=!parsed.count;
      fixedField.hidden=Boolean(parsed.count);
      fixedValue.disabled=Boolean(parsed.count);
    };
    const applyBaseBlock=()=>{
      if(baseKind.value==='fixed'){
        if(!fixedValue.value||!fixedValue.validity.valid)return;
        power.value=fixedValue.value;
      }else{
        if([diceCount,diceSides,diceBonus].some(control=>!control.value||!control.validity.valid))return;
        const bonus=Number(diceBonus.value);
        power.value=diceCount.value+'d'+diceSides.value+(bonus>0?'+'+bonus:bonus<0?String(bonus):'');
      }
      update();
      syncBaseBlock();
      changed();
    };
    for(const control of [baseKind,diceCount,diceSides,diceBonus,fixedValue])control.addEventListener('change',applyBaseBlock);
    power.addEventListener('input',syncBaseBlock);
    syncBaseBlock();
    const powerEnabled=input(undefined,'1','checkbox');
    powerEnabled.checked=Boolean(expression);
    powerBlocks.open=powerEnabled.checked;
    const refreshPower=()=>{
      powerSlot.replaceChildren();
      baseBlock.hidden=!expression;
      for(const control of [baseKind,diceCount,diceSides,diceBonus,fixedValue])control.disabled=!expression;
      if(!expression)return;
      syncBaseBlock();
      powerSlot.append(workspace.powerEditor(expression,value=>{expression=value;}));
    };
    powerEnabled.onchange=()=>{
      expression=powerEnabled.checked?{type:'math',op:'add',terms:[{type:'powerBase'},{type:'powerCoefficient',stat:'strength',rate:50}]}:null;
      refreshPower();
      changed();
    };
    powerBlocks.append(powerSummary,field('이 타격에 위력 계산식 사용',powerEnabled,'inline'),baseBlock,powerSlot);
    refreshPower();
    const effectRows=el('details',undefined,{class:'hit-workspace full'});
    effectRows.open=effects.length>0;
    effectRows.append(el('summary','이 타격의 스크립트'),workspace.node);
    const move=direction=>{
      const index=hits.indexOf(hit), next=index+direction;
      if(next<0||next>=hits.length)return;
      const other=hits[next];
      [hits[index],hits[next]]=[other,hit];
      if(direction<0)hitList.insertBefore(node,other.node);
      else hitList.insertBefore(other.node,node);
      syncHits();
      (direction<0&&!up.disabled?up:direction>0&&!down.disabled?down:power).focus();
      changed();
    };
    const actions=el('div',undefined,{class:'row hit-editor-actions'});
    const up=button('↑',()=>move(-1));
    const down=button('↓',()=>move(1));
    const remove=button('삭제',()=>{
      const index=hits.indexOf(hit);
      if(hits.length===1)return;
      hits.splice(index,1);
      node.remove();
      syncHits();
      hits[Math.min(index,hits.length-1)].power.focus();
      changed();
    });
    const flavor=area(undefined,text,180);
    const hit={node,legend,label,power,flavor,targetModeControl,targetModeField,up,down,remove,workspace,expression:()=>expression};
    actions.append(up,down,remove);
    node.append(legend,actions,label,powerBlocks,targetModeField,field('타격 플레이버 텍스트',flavor),effectRows);
    hits.push(hit);
    hitList.append(node);
    return hit;
  }
  const addHit=button('＋ 타수 추가',()=>{
    if(hits.length>=maxCardHits)return;
    const hit=addHitRow('1d');
    sync();syncHits();
    hit.power.focus();
    changed();
  });
  cardHitPowers(c).forEach((formula,index)=>addHitRow(formula??'2d+5',(c.effects||[]).filter(effect=>effect.hitIndex===index+1),c.hitTargets?.[index],c.hitFlavors?.[index],c.hitPowerExpressions?.[index]));
  syncHits();
  const rangeForm=rangeEditor(c,changed,{label:'주 사거리 · 시전자 기준',shapeLabel:'주 사거리 모양'});
  const splashForm=rangeEditor(c.splash||{range:'1'},changed,{
    origin:'지정한 광역 중심',prefix:'splashRange',label:'보조 사거리 · 지정 위치 기준',shapeLabel:'보조 사거리 모양'
  });
  const splashEnabled=input('splashEnabled','1','checkbox');
  const targetCount=input('targetCount',typeof c.target==='number'?c.target:1,'number',{min:1,max:gridSize,step:1,required:true});
  const targetCountField=field('최대 대상 인원',targetCount,'full');
  const targetValue=choice=>['custom','random'].includes(choice)?Number(targetCount.value):/^\d+$/.test(choice)?Number(choice):choice;
  const targetFaction=select('targetFaction',[['','효과 블록 설정 따르기'],...Object.entries(cardTargetFactions)],c.targetFaction||'');
  const splashSettings=el('fieldset',undefined,{class:'stack'});
  splashSettings.append(splashForm.node);
  const splashGuide=note('');
  const ranges=el('section',undefined,{class:'stack full'});
  ranges.append(rangeForm.node,el('h3','보조 사거리'),field('보조 사거리 사용',splashEnabled,'inline'),
    splashGuide,splashSettings);
  const isSplashTarget=value=>['splash','tile'].includes(value);
  let previousTarget='1';
  const makeCard=formFor('card',async(form,data)=>{
    const chosen=data.get('target');
    const effects=allEffects();
    const hitPowers=powers();
    const modes=hits.map(hit=>hit.targetModeControl.disabled?'':hit.targetModeControl.value);
    const hitTargets=modes.some(Boolean)?modes.map(mode=>mode||'all'):undefined;
    for(const effect of effects){
      if(effect.kind!=='amplifyHit')continue;
      if(effect.hitIndex>=hitPowers.length||effect.amplifyTarget==='number'&&
        !effect.numberExprs?.amplifyIndex&&(effect.amplifyIndex<=effect.hitIndex||effect.amplifyIndex>hitPowers.length)){
        throw new Error(effect.hitIndex+'타: 증폭할 타격은 이 타격보다 뒤에 있어야 해요.');
      }
    }
    const image=await uploadCardImage(data.get('image'));
    const splash=isSplashTarget(chosen)?{range:splashForm.range.value,rangeShape:splashForm.value()}:undefined;
    return {card:{id:c.id,name:data.get('name'),cardTags:parseCardTags(data.get('cardTags')),gmOnly:data.has('gmOnly'),publicName:data.get('publicName'),publicHint:data.get('publicHint'),hitPowers,hitTargets,hitFlavors:hits.map(hit=>hit.flavor.value),flavor:data.get('flavor'),target:['guard','counter','evade'].includes(role.value)?'self':targetValue(chosen),randomTarget:chosen==='random'&&!['guard','counter','evade'].includes(role.value),targetFaction:data.get('targetFaction'),
      baseDamageType:data.get('baseDamageType')||undefined,
      ...(data.get('baseDamageType')==='both'?{hpDamagePercent:Number(data.get('hpDamagePercent')),mindDamagePercent:Number(data.get('mindDamagePercent'))}:{}),
      stackCost:data.get('stackCostTag')?{tag:data.get('stackCostTag'),count:Number(data.get('stackCostCount'))}:undefined,
      stackRequirement:data.get('stackRequirementTag')?{tag:data.get('stackRequirementTag'),count:Number(data.get('stackRequirementCount')),
        max:data.get('stackRequirementMax')?Number(data.get('stackRequirementMax')):undefined}:undefined,
      autoNearest:data.has('autoNearest'),cooldown:Number(data.get('cooldown')),cooldownGroup:data.get('cooldownGroup'),range:rangeForm.range.value,rangeShape:rangeForm.value(),splash,clash:!clashControl.disabled&&clashControl.checked,unstoppable:data.has('unstoppable'),unredirectable:data.has('unredirectable'),role:data.get('role'),requiredState:data.get('requiredState'),cost:Number(data.get('cost')),notes:data.get('notes'),effects,image:image||(!data.has('clearImage')?c.image:'')}};
  });
  const costInput=input('cost',c.role==='overload'?(c.cost??defaultOverloadCost):defaultOverloadCost,'number',{min:0,max:maxOverloadCost,step:1,required:true});
  const cost=field('혹사 정신력 소모',costInput);
  const stackCostTag=stackSelect(c.stackCost?.tag||'',undefined,'stackCostTag');
  const stackRequirementTag=stackSelect(c.stackRequirement?.tag||'',undefined,'stackRequirementTag');
  for(const control of [stackCostTag,stackRequirementTag])control.required=false;
  const cardUseSettings=el('details',undefined,{class:'full'});
  cardUseSettings.append(el('summary','중첩 사용 조건과 재사용 대기'),
    searchableSelect('소모할 중첩',stackCostTag),
    field('소모 횟수',input('stackCostCount',c.stackCost?.count??1,'number',{min:1,max:maxStatusStacks})),
    searchableSelect('사용에 필요한 중첩',stackRequirementTag),
    field('최소 보유 횟수',input('stackRequirementCount',c.stackRequirement?.count??1,'number',{min:0,max:maxStatusStacks})),
    field('최대 보유 횟수',input('stackRequirementMax',c.stackRequirement?.max??'','number',{min:0,max:maxStatusStacks})),
    field('재사용 대기 턴',input('cooldown',c.cooldown??0,'number',{min:0,max:20})),
    field('대기 시간을 공유할 이름',input('cooldownGroup',c.cooldownGroup||'','text',{maxlength:36})));

  function syncDamageType(){
    damageTypeField.hidden=baseDamageType.disabled=role.value==='defense';
    damageRatios.hidden=damageRatios.disabled=baseDamageType.disabled||baseDamageType.value!=='both';
  }
  const sync=()=>{
    cost.hidden=costInput.disabled=role.value!=='overload';
    hitEditor.hidden=hitEditor.disabled=role.value==='defense';
    syncDamageType();
    const form=makeCard.elements;
    form.target.disabled=['guard','counter','evade'].includes(role.value);
    targetFaction.disabled=form.target.disabled||form.target.value==='self';
    targetCountField.hidden=targetCount.disabled=form.target.disabled||!['custom','random'].includes(form.target.value);
    autoNearest.hidden=form.autoNearest.disabled=form.target.disabled||form.target.value!=='area';
    const clashUnavailable=['counter','evade','defense'].includes(role.value)?'이 카드 유형은 합을 걸 수 없어요.':
      !form.target.disabled&&form.target.value==='tile'?'타일을 지정하는 카드는 합을 걸 수 없어요.':
      !form.target.disabled&&form.target.value==='random'?'무작위 대상 카드는 직접 합을 걸 수 없어요.':'';
    clashControl.disabled=!!clashUnavailable;
    clashControl.checked=!clashUnavailable&&clashPreference;
    clashField.title=clashUnavailable;
    splashEnabled.disabled=form.target.disabled;
    splashEnabled.checked=!form.target.disabled&&isSplashTarget(form.target.value);
    splashSettings.disabled=!splashEnabled.checked;
    if(!form.target.disabled&&!splashEnabled.checked)previousTarget=form.target.value;
    splashGuide.textContent=form.target.disabled?'원호 방어·반격·회피는 보조 사거리를 사용할 수 없어요.':
      '보조 사거리를 사용하면 주 사거리 안에서 고른 대상이나 타일을 중심으로 주변에 효과가 닿아요.';
    for(const hit of hits){
      hit.targetModeField.hidden=hit.targetModeControl.disabled=form.target.disabled||form.target.value==='self';
    }
    for(const control of [form.target,form.clash,form.unstoppable])control.parentElement.hidden=['counter','evade'].includes(role.value);
    form.unstoppable.disabled=['guard','assist','counter','evade','defense'].includes(role.value)||form.target.value==='self'||form.target.value==='tile';
  };
  baseDamageType.addEventListener('change',syncDamageType);
  role.onchange=()=>{
    sync();
    for(const ws of [workspace,...hits.map(hit=>hit.workspace)])ws.refreshTools();
  };
  splashEnabled.onchange=()=>{
    const target=makeCard.elements.target;
    if(!splashEnabled.checked)target.value=previousTarget;
    else if(!isSplashTarget(target.value))target.value='splash';
    sync();
  };
  const targetFields=el('div',undefined,{class:'card-target-fields full'});
  targetFields.append(field('대상',select('target',[[1,'1명'],[2,'최대 2명'],[3,'최대 3명'],[4,'최대 4명'],['custom','인원 직접 입력'],['random','무작위 대상'],['area','시전자 기준 광역'],['splash','대상 또는 타일 지정 광역'],['tile','타일 지정 광역'],['self','자신']],c.randomTarget?'random':typeof c.target==='number'&&c.target>4?'custom':c.target||1)),field('대상 진영',targetFaction),targetCountField);
  const autoNearest=field('광역 대신 가장 가까운 적 하나 자동 지정',input('autoNearest','1','checkbox',{checked:!!c.autoNearest}),'inline full');
  const factionHelp=note('직접 고른 진영은 카드와 광역 범위에 적용되며, 아군 공격 대상 설정 블록보다 우선해요.');
  factionHelp.classList.add('full');
  makeCard.append(field('카드명',input('name',c.name,'text',{required:true,maxlength:36})),
    field('카드 태그',input('cardTags',(c.cardTags||[]).join(', '),'text',{maxlength:300,placeholder:'쉼표로 구분 · 소멸, 하루살이, 휘발, 사용자 태그'})),
    targetFields,
    factionHelp,
    autoNearest,
    cardUseSettings,
    ranges,
    cardTypeFields,field('사용 가능 상태',select('requiredState',Object.entries(cardStates),c.requiredState||'any')),cost,clashField,
    field('대상 변경 불가',input('unredirectable','1','checkbox',{checked:!!c.unredirectable}),'inline'),
    field('저지불가',input('unstoppable','1','checkbox',{checked:!!c.unstoppable,'aria-describedby':'unstoppable-guide'}),'inline'),
    el('p','합에서 패배해도 전투를 계속할 수 있으면 최소 위력으로 공격해요.',{id:'unstoppable-guide',class:'notice minor full'}),
    field(`카드 이미지 · GIF 최대 ${maxCardGifMB}MB`,input('image','','file',{accept:'image/png,image/jpeg,image/webp,image/gif,.gif'})),
    field('카드 플레이버 텍스트',area('flavor',c.flavor||'',300),'full'),field('카드 설명',area('notes',c.notes||'',300),'full'));
  if(state.manager){
    const secret=input('gmOnly','1','checkbox');
    secret.checked=c.gmOnly===true;
    makeCard.append(field('카드 전체를 GM 전용으로 표시',secret,'inline'),
      field('참가자에게 보일 카드 이름',input('publicName',c.publicName||'','text',{maxlength:40})),
      field('참가자에게 보일 카드 힌트',input('publicHint',c.publicHint||'','text',{maxlength:120})));
  }
  makeCard.elements.target.addEventListener('change',sync);
  makeCard.elements.clash.addEventListener('change',sync);
  sync();
  if(c.image)makeCard.append(cardArtImage(c.image,{alt:'현재 카드 이미지',className:'picture'}),field('현재 이미지 제거',input('clearImage','1','checkbox'),'inline'));
  let artwork=c.image||'';
  const live=el('article',undefined,{class:'forge-preview','aria-label':'완성 카드 미리보기'});
  const rangeGuide=el('div',undefined,{class:'range-guide'});
  const rangeHint=note('빛난 숫자가 닿는 거리예요. 2, 4는 두 거리만, 2~4는 사이 거리까지 포함해요.');
  let renderedRange;
  const renderPreview=()=>{
    const form=makeCard.elements;
    if(!form.name)return;
    const {range, value:shape}=rangeForm;
    const rangeShape=shape();
    const modes=hits.map(hit=>hit.targetModeControl.disabled?'':hit.targetModeControl.value);
    renderCardFace(live,{
      baseDamageType:baseDamageType.value,hpDamagePercent:Number(hpDamagePercent.value),mindDamagePercent:Number(mindDamagePercent.value),
      name:form.name.value,role:form.role.value,target:form.target.disabled?'self':targetValue(form.target.value),randomTarget:!form.target.disabled&&form.target.value==='random',targetFaction:targetFaction.disabled?'':targetFaction.value,
      cardTags:parseCardTags(form.cardTags.value),
      range:range.value,rangeShape,hitPowers:powers(),hitPowerExpressions:hits.map(hit=>hit.expression()),hitTargets:modes,hitFlavors:hits.map(hit=>hit.flavor.value),flavor:form.flavor.value,
      splash:splashSettings.disabled?undefined:{range:splashForm.range.value,rangeShape:splashForm.value()},
      clash:!clashControl.disabled&&clashControl.checked,unstoppable:!form.unstoppable.disabled&&form.unstoppable.checked,unredirectable:form.unredirectable.checked,
      requiredState:form.requiredState.value,cost:role.value==='overload'?Number(form.cost.value):0,
      image:form.clearImage?.checked?'':artwork,effects:allEffects(),notes:form.notes.value
    });
    const rangeKey=rangeShape?'shape':range.value;
    if(renderedRange!==rangeKey){
      renderedRange=rangeKey;
      rangeGuide.hidden=rangeHint.hidden=!!rangeShape;
      rangeGuide.replaceChildren(...(rangeShape?[]:Array.from({length:13},(_,i)=>el('span',String(i),{class:gridRangeAt(range.value,i)?'lit':''}))));
    }
  };
  let previewFrame;
  refresh=()=>{
    if(previewFrame!==undefined)return;
    previewFrame=requestAnimationFrame(()=>{
      previewFrame=undefined;
      if(makeCard.isConnected)renderPreview();
    });
  };
  const file=makeCard.elements.image;
  let imageVersion=0;
  file.onchange=async()=>{
    const version=++imageVersion;
    try{
      const source=file.files[0];
      if(isCardGifFile(source)&&source.size>maxCardGifBytes)throw new Error(`GIF는 ${maxCardGifMB}MB 이하로 올려 주세요.`);
      if(isCardGifFile(source))await validateCardGif(source);
      const next=isCardGifFile(source)?source:await imageData(source);
      if(version===imageVersion){artwork=next||c.image||'';refresh();}
    }
    catch(err){if(version===imageVersion){file.value='';errors.textContent=err.message;}}
  };
  const globalEditor=el('section',undefined,{class:'stack full'});
  globalEditor.append(el('h3','카드 스크립트'),
    note('이벤트 아래에 효과와 제어 블록을 끼워 넣으세요. 모바일에서는 연결 칸을 누른 뒤 도구함의 블록을 누르면 돼요.'),
    note('턴 시작 시는 새 라운드의 행동을 고르기 전에 발동해요. 전투 시작 시는 행동 확정이 끝나고 라운드 진행을 눌렀을 때, 이동과 공격 전에 발동해요.'),workspace.node);
  hitEditor.append(el('h3','타격'),el('p','각 타격의 위력을 더해 합을 판정해요. 2d+5는 6면체 주사위 2개에 5를 더한다는 뜻이에요.',{id:'power-formula-guide',class:'notice minor'}),hitList,addHit);
  const saveCard=submit(c.id?'변경한 카드 저장':'카드 완성');
  const saveError=el('p','',{class:'error full',role:'alert',hidden:true});
  const showSaveError=message=>{
    saveError.textContent=message;
    saveError.hidden=!message;
  };
  makeCard.addEventListener('invalid',event=>{
    const control=event.target;
    if(makeCard.querySelector(':invalid:not(form):not(fieldset)')!==control)return;
    const label=control.labels?.[0]?.firstChild?.textContent.trim()||control.getAttribute('aria-label');
    showSaveError((label?label+' · ':'')+control.validationMessage);
    for(let parent=control.parentElement;parent&&parent!==makeCard;parent=parent.parentElement){
      if(parent.tagName==='DETAILS')parent.open=true;
    }
  },true);
  const save=makeCard.onsubmit;
  makeCard.onsubmit=async event=>{
    if(busy){event.preventDefault();return;}
    showSaveError('');
    errors.textContent='';
    saveCard.disabled=true;
    try{
      await save(event);
      if(makeCard.isConnected)showSaveError(errors.textContent);
    }finally{saveCard.disabled=false;}
  };
  makeCard.append(globalEditor,hitEditor,saveCard,saveError);
  makeCard.addEventListener('input',refresh);makeCard.addEventListener('change',refresh);renderPreview();
  const shop=state.trainShop;
  const deck=formFor(shop?.locked?'trainDeckRequest':'deck',(_,data)=>({
    cards:[...data].flatMap(([id,count])=>Array(Number(count)).fill(id))
  }));
  deck.className='stack';
  const selected=new Map();
  for(const id of shop?.draft||p.deck)selected.set(id,(selected.get(id)||0)+1);
  const count=el('output','',{class:'deck-count','aria-live':'polite'});
  const auxiliaryCount=el('output','',{class:'deck-count','aria-live':'polite'});
  const saveDeck=submit(shop?.locked?'덱 저장 및 GM 승인 요청':'덱 저장');
  const quantities=[];
  const clearDeck=button('덱 선택 전체 취소',()=>{
    for(const {control} of quantities)control.value='0';
    draftDirty=true;
    update();
  });
  const update=()=>{
    let total=0, auxiliary=0;
    for(const {control,usesAuxiliaryHand} of quantities){
      if(usesAuxiliaryHand)auxiliary+=Number(control.value);
      else total+=Number(control.value);
    }
    count.textContent='일반 덱 '+total+' / '+deckSize+'장';
    auxiliaryCount.textContent='보조 패 '+auxiliary+'장';
    saveDeck.disabled=total!==deckSize||!!(shop?.locked&&(!shop.ready||!shop.permits));
    clearDeck.disabled=total+auxiliary===0;
  };
  deck.append(el('div',undefined,{class:'row deck-summary'}));
  deck.firstChild.append(count,auxiliaryCount,note('카드 한 종류당 최대 '+deckCopyLimit+'장'),clearDeck);
  const cataloguePreview=libraryPreview();
  const ownedList=cardList('보관함 카드 목록',cataloguePreview);
  if(shop?.locked)deck.append(note(
    '덱 수정권 '+shop.permits+'장 · 열차에서 GM이 승인하면 한 장을 사용합니다.'+
    (shop.draft?' · 승인 대기 중':'')+(!shop.ready?' · 전투가 끝나면 요청할 수 있습니다.':'')
  ));
  deck.append(ownedList);
  const shares=state.sharedCards||[];
  const libraryEntries=[];
  for(const card of [...state.defaults,...p.cards]){
    if(card.generated||card.temporary)continue;
    const usesAuxiliaryHand=cardUsesAuxiliaryHand(card);
    const line=el('div',undefined,{class:'deck-row'});
    const stateLabel=card.requiredState&&card.requiredState!=='any'?' · '+cardStates[card.requiredState]:'';
    const details=el('div',undefined,{class:'deck-card-text'});
    details.append(el('strong',card.name),el('small',cardHitPowers(card).join(' + ')+stateLabel+
      (usesAuxiliaryHand?' · 보조 패':'')+(card.concept?' · 개념물 · 정신력 −'+card.cost:'')));
    const quantity=select(card.id,Array.from({length:deckCopyLimit+1},(_,i)=>[i,i+'장']),selected.get(card.id)||0);
    quantity.setAttribute('aria-label',card.name+' 수량');
    quantities.push({control:quantity,usesAuxiliaryHand});
    const controls=el('div',undefined,{class:'row deck-card-controls'});
    controls.append(cataloguePreview.trigger(card,details),quantity);
    if(p.cards.includes(card)){
      const posted=shares.some(share=>share.owner===state.me&&share.card.id===card.id);
      controls.append(button('편집',()=>{
        edit=card.id;draftDirty=false;render();
        panel.querySelector('input[name="name"]')?.focus();
      }),
        button('복제',()=>send('cardClone',{id:card.id})),
        button('삭제',()=>{
          const detail=selected.has(card.id)?' 덱에 든 장수는 기본 카드로 채워요.':'';
          if(confirm('「'+card.name+'」 카드를 삭제할까요?'+detail))send('cardDelete',{id:card.id});
        }));
      if(!studio)controls.append(button(posted?'공유 갱신':'이 방에 공유',()=>{
          if(card.effects.some(effect=>p.cards.some(owned=>owned.id!==card.id&&effectCardReferences(effect).includes(owned.id)))&&
            !confirm('이 카드의 효과가 참조하는 제작 카드도 함께 공유할까요?'))return;
          send('cardShare',{id:card.id});
        }));
    }
    if(card.image)line.append(cardArtImage(card.image,{className:'picture',cardId:card.id,lazy:true}));
    line.append(details,controls);
    ownedList.append(line);
    libraryEntries.push({card,line});
  }
  const available=new Set(libraryEntries.map(({card})=>card.id));
  for(const card of state.conceptCardReference?.cards||[]){
    if(available.has(card.id))continue;
    const line=el('div',undefined,{class:'deck-row'});
    const details=el('div',undefined,{class:'deck-card-text'});
    details.append(el('strong',card.name),el('small',cardHitPowers(card).join(' + ')+' · 정신력 −'+card.cost+
      (card.generated?' · 전투 중 생성 · 덱 편성 불가':' · 개념구 획득 후 덱 편성 가능')));
    line.append(details,cataloguePreview.trigger(card,details));
    ownedList.append(line);
    libraryEntries.push({card,line});
  }
  deck.addEventListener('change',update);update();deck.append(saveDeck);
  const liveFrame=el('div',undefined,{class:'forge-live-frame'});
  liveFrame.append(live);
  attachCardPreviewResize(liveFrame);
  const preview=section('카드 미리보기',liveFrame,rangeGuide,rangeHint);
  preview.classList.add('forge-display','full');
  const syncPreview=()=>{
    preview.classList.toggle('folded',previewFolded);
    previewToggle.textContent=previewFolded?'미리보기 펼치기':'미리보기 접기';
    previewToggle.setAttribute('aria-expanded',String(!previewFolded));
  };
  const previewToggle=button('미리보기 접기',()=>{
    previewFolded=!previewFolded;
    syncPreview();
  });
  syncPreview();
  preview.insertBefore(previewToggle,liveFrame);
  preview.insertBefore(cardGifSetting(),liveFrame);
  const editor=section(c.id?'카드 다듬기':'새 카드 만들기',stackManager(),makeCard,...(c.id?[button('새 카드 제작',()=>{edit=null;render();})]:[]));
  editor.classList.add('full');
  const library=section('카드 보관함 · 전투 덱',note('카드 목록 파일에는 제작 카드와 이미지가 들어가요. 가져온 카드는 보관함에 추가돼요.'),characterFileControls('card',false,!p.cards.length),cardLibraryFilter(libraryEntries),deck);library.classList.add('full');
  library.insertBefore(note('개념물 카드는 정신력을 소모하고 전용 중첩을 부여해요. 카드 미리보기에서 중첩 이름을 누르면 지속 효과를 확인할 수 있어요. 중첩은 제거되거나 전투가 끝날 때 해제돼요.'),library.children[1]);
  const shared=section('이 방의 공유 카드');
  shared.classList.add('full');
  if(!shares.length)shared.append(note('아직 공유된 카드가 없어요.'));
  const sharedList=shares.length?cardList('공유 카드 목록',cataloguePreview):null;
  for(const share of shares){
    const line=el('div',undefined,{class:'deck-row'});
    const details=el('div',undefined,{class:'deck-card-text'});
    details.append(el('strong',share.card.name),el('small',share.author+(share.included.length?' · 함께 가져오는 카드: '+share.included.join(', '):'')));
    const actions=el('div',undefined,{class:'row deck-card-controls'});
    actions.append(cataloguePreview.trigger(share.card,details,share.stackDefinitions),share.owner===state.me
      ?button('공유 해제',()=>send('cardUnshare',{id:share.id}))
      :button('내 보관함에 가져오기',()=>send('cardTake',{id:share.id})));
    line.append(details,actions);
    sharedList.append(line);
  }
  if(sharedList)shared.append(sharedList);
  const layout=group(preview,editor,library,...(studio?[]:[shared]));
  layout.append(cataloguePreview.popup);layout.classList.add('forge');return layout;
}
function saveSlotsPanel(){
  if(state.iruda)return null;
  if(!state.manager||studio)return null;
  const panel=el('details',undefined,{class:'stack campaign-saves'});
  panel.append(el('summary','캠페인 저장 · 불러오기'));
  if(state.savedAt)panel.append(note('자동 저장됨 · '+new Date(state.savedAt).toLocaleString()));
  for(let slot=1;slot<=3;slot++){
    const saved=state.saveSlots?.find(item=>item.slot===slot);
    const entry=section(slot+'번 슬롯',note(saved?saved.label+(saved.round?' · '+saved.round+'라운드':'')+
      ' · '+new Date(saved.updated_at).toLocaleString():'빈 슬롯'));
    const actions=el('div',undefined,{class:'row'});
    const write=button('현재 진행 저장',()=>{
      if(saved&&!window.confirm(slot+'번 저장을 덮어쓸까요?'))return;
      return send('saveSlot',{slot});
    });
    write.disabled=!state.battle&&!state.campaign;
    actions.append(write);
    if(saved)actions.append(
      button('이어하기',()=>{if(window.confirm('현재 진행을 이 저장으로 바꿀까요?'))return send('loadSlot',{slot});}),
      button('JSON 내보내기',async()=>{
        try{
          const file=await request({action:'exportSave',slot});
          const blob=new Blob([JSON.stringify(file)],{type:'application/json'});
          const url=URL.createObjectURL(blob);
          const link=el('a',undefined,{href:url,download:'conceptterra-save-'+code+'-'+slot+'.json'});
          document.body.append(link);link.click();link.remove();
          setTimeout(()=>URL.revokeObjectURL(url),1000);
        }catch(error){errors.textContent=error.message;}
      }),
      button('슬롯 삭제',()=>{if(window.confirm(slot+'번 저장을 삭제할까요?'))return send('deleteSlot',{slot});})
    );
    entry.append(actions);
    panel.append(entry);
  }
  const inputFile=input(undefined,'','file',{accept:'.json,application/json'});
  inputFile.hidden=true;
  inputFile.onchange=async()=>{
    try{
      const file=inputFile.files[0];
      if(!file)return;
      if(file.size>1250000)throw new Error('저장 파일이 너무 커요.');
      const data=JSON.parse(await file.text());
      if(window.confirm('이 파일의 진행으로 현재 진행을 바꿀까요?'))await send('importSave',{file:data});
    }catch(error){errors.textContent=error.message;}
    finally{inputFile.value='';}
  };
  panel.append(note('JSON 파일은 이 세션의 GM 또는 방장이 같은 방에서 다시 열 수 있어요.'),
    fileDropField(button('JSON 불러오기',()=>inputFile.click()),inputFile),inputFile);
  return panel;
}
function trainVendingMachine(){
  const shop=state.trainShop;
  if(state.battle||!shop||!shop.ready&&!shop.requests.length)return null;
  const box=section('북 마스크의 자판기');
  if(shop.ready){
    box.append(note('잔향 조각 '+shop.balance+'개 · 덱 수정권 '+shop.permits+'장'));
    for(const item of shop.items){
      const buy=button(item.bought?'구매 완료':'잔향 조각 '+item.cost+'개로 구매',()=>send('trainPurchase',{item:item.id}));
      buy.disabled=item.bought||shop.balance<item.cost;
      const row=el('article',undefined,{class:'train-shop-item'});
      row.append(el('strong',item.name+' · '+item.type),note(item.description),buy);
      box.append(row);
    }
  }
  if(state.manager)for(const entry of shop.requests){
    const row=section(entry.name+' · 덱 변경 요청',el('p',entry.cardNames.join(' / ')));
    const controls=el('div',undefined,{class:'row'});
    controls.append(button('승인 · 수정권 1장 사용',()=>send('trainDeckReview',{id:entry.id,approve:true})),
      button('반려',()=>send('trainDeckReview',{id:entry.id,approve:false})));
    row.append(controls);box.append(row);
  }
  return box;
}
function trainCheckpoints(){
  const campaign=state.campaign;
  if(!campaign?.checkpoints.length)return null;
  const box=section('열차 책갈피',note('복귀 '+campaign.station+'회 기록 · 회귀 '+campaign.loopCount+'/12 · 잔재 '+campaign.residue));
  if(state.manager){
    const mark=formFor('loopCheckpoint',(_,data)=>({label:data.get('label')}));
    mark.append(field('책갈피 이름',input('label','','text',{maxlength:40})),submit('수동 책갈피 남기기'));
    box.append(mark);
    if(campaign.loopCount<12){
      const form=formFor('loopRevert',(_,data)=>({checkpointId:data.get('checkpointId'),target:data.get('target'),cardId:data.get('cardId')}));
      const bookmark=select('checkpointId',campaign.checkpoints.map(item=>[item.id,item.label]),campaign.checkpoints.at(-1).id);
      const target=select('target',[],'');
      const card=select('cardId',[],'');
      const populate=()=>{
        const entry=campaign.checkpoints.find(item=>item.id===bookmark.value);
        const candidates=entry?.candidates||[];
        target.replaceChildren(el('option','자동 선택',{value:''}),...candidates.map(item=>el('option',item.name,{value:item.id})));
        updateCards();
      };
      const updateCards=()=>{
        const candidates=campaign.checkpoints.find(item=>item.id===bookmark.value)?.candidates||[];
        const cards=candidates.find(item=>item.id===target.value)?.cards||[];
        card.replaceChildren(el('option','덱에서 자동 선택',{value:''}),...[...new Map(cards.map(item=>[item.id,item.name]))].map(([id,name])=>el('option',name,{value:id})));
      };
      target.onchange=updateCards;
      bookmark.onchange=populate;
      populate();
      form.append(field('돌아갈 책갈피',bookmark),field('대가를 낼 승객',target),field('영구히 소실될 카드 1장',card),
        note('관찰 기록을 유지하고 저장점으로 돌아갑니다. 덱에서 일반 카드 한 장이 영구히 사라집니다.'),submit('카드를 지불하고 회귀'));
      form.addEventListener('submit',event=>{
        if(!window.confirm('선택한 책갈피로 돌아가고 일반 카드 한 장을 영구 소실할까요?'))event.preventDefault();
      },true);
      box.append(form);
    }else box.append(note('회귀가 봉인되었습니다.'));
  }
  const loss=campaign.lostCards.find(entry=>entry.actor===state.me&&!entry.replacedBy);
  if(loss){
    box.append(note('「'+loss.name+'」 소실 · 새 일반 카드를 작성해야 출발할 수 있습니다.'));
    const refill=formFor('loopRefill',(_,data)=>Object.fromEntries(data));
    refill.append(field('새 카드 이름',input('name','','text',{maxlength:20,required:true})),
      field('위력',input('power','1d6+2','text',{maxlength:18,required:true})),
      field('사거리',input('range',1,'number',{min:1,max:5,required:true})),
      field('정신력 대가',input('cost',0,'number',{min:0,max:5,required:true})),
      field('카드 문구',area('text','',120)),submit('빈자리에 새 카드 작성'));
    box.append(refill);
  }
  return box;
}
let lastStorySection='0',lastRuleSection='0';
async function openStoryReader(story){
  if(!story&&!state.canManageStory)return;
  if(paperLocksNavigation()){showPaperTabBlock();return;}
  const title=story?'스토리 대본':'룰북';
  const content=el('div',undefined,{class:'stack'});
  const dialog=battleDialog(title,content);
  dialog.classList.add('session-story-reader');
  if(state.canManageStory)dialog.dataset.storyPrivate='true';
  content.append(note(title+'을 불러오는 중입니다.'));
  document.body.append(dialog);
  dialog.addEventListener('close',()=>dialog.remove(),{once:true});
  dialog.showModal();
  try{
    const {sections}=await request({action:story?'sessionStory':'storyGuide'});
    if(!sections.length){content.replaceChildren(note('아직 공개된 장면이 없습니다.'));return;}
    if(!dialog.open)return;
    const manager=state.canManageStory;
    const selected=story?(manager?lastStorySection:String(sections.length-1)):lastRuleSection;
    const chapters=select('storyChapter',sections.map((section,i)=>[String(i),section.heading]),selected);
    const body=el(story?'div':'pre',undefined,{class:story?'story-reading':'story-guide-text',tabindex:'0'});
    const scene=()=>story?sections[Number(chapters.value)]?.scene:Number(chapters.value);
    const cue=select('storyCue',[],'');
    const cueField=field('낭독 대목으로 이동',cue);
    cue.onchange=()=>{
      if(!cue.value)return;
      const target=body.children[Number(cue.value)-1];
      if(target)body.scrollTop+=target.getBoundingClientRect().top-body.getBoundingClientRect().top;
    };
    const controls=el('div',undefined,{class:'story-scene-controls'});
    const navigate=delta=>{
      const index=Number(chapters.value)+delta;
      if(!sections[index])return;
      const search=chapters.closest('.searchable-effect-select')?.querySelector('input[type=search]');
      if(search?.value){search.value='';search.dispatchEvent(new Event('input'));}
      chapters.value=String(index);update();
    };
    const back=button('이전',()=>navigate(-1)),next=button('다음',()=>navigate(1));
    const step=el('div',undefined,{class:'row'});
    if(story)step.append(back,next);
    controls.append(
      button('이 장면에 판정 예약',()=>openDialogueCheck(scene())),
      button('이 장면 시작',async()=>{
        if(await send('dialogueSceneStart',{scene:scene()})){
          dialog.close();openDialogue();
        }
      })
    );
    const update=()=>{
      const current=sections[Number(chapters.value)];
      if(story){
        if(manager)lastStorySection=chapters.value;
        body.replaceChildren(...(current?.blocks||[]).flatMap((block,index)=>{
          if(block.label==='정리됨')return [];
          const text=el('p',block.text);
          const part=el('section',undefined,{class:block.label==='GM 메모'?'story-gm-note':'story-read-block'});
          part.append(el('h4',block.label),text);
          const released=state.storyPublished?.find(entry=>entry.scene===current.scene);
          if(manager&&released&&block.label!=='GM 메모'){
            const published=released.blocks.includes(index);
            const publish=button(published?'공개됨':'이 문단 공개',async()=>{
              if(await send('storyPublish',{scene:current.scene,block:index})){
                publish.textContent='공개됨';
                publish.disabled=true;
              }
            });
            publish.disabled=published;
            part.append(publish);
          }
          return part;
        }));
        cueField.hidden=(current?.blocks.length||0)<2;
        cue.replaceChildren(el('option','대목 선택',{value:''}),
          ...(current?.blocks||[]).map((block,index)=>el('option',(index+1)+'. '+block.label,{value:index+1})));
        back.disabled=chapters.value==='0';
        next.disabled=Number(chapters.value)===sections.length-1;
      }else{
        lastRuleSection=chapters.value;
        body.textContent=current?.text||'';
      }
      controls.hidden=!manager||scene()==null;
      body.scrollTop=0;
    };
    chapters.onchange=update;update();
    content.replaceChildren(searchableSelect(story?'장면':'룰북 항목',chapters),step,...(story?[cueField]:[]),body,controls);
  }catch(error){content.replaceChildren(note(error.message));}
}
const openStoryGuide=()=>openStoryReader(false);
const openSessionStory=()=>openStoryReader(true);
function addStoryButtons(container){
  if(state.canManageStory)container.append(button('룰북',openStoryGuide),button('스토리 대본',openSessionStory));
  else if(state.roster.some(player=>player.id===state.me))
    container.append(button('공개된 스토리 대본',openSessionStory));
}
let selectedBattleMode;
function startPanel(){
  const showReport=()=>button('전투 통계',openBattleReport);
  if(state.storyOpening||state.storyFinale&&state.storyFinale.phase!=='complete')return section(state.storyOpening?.title||'종막',
    button('대화창에서 장면 진행',openDialogue,true),...(state.battleReport?[showReport()]:[]));
  const root=section('빈 객차',note('눈을 뜨자 객차에는 남은 승객들뿐입니다. 존속의 집행체가 열차에 들어옵니다.'));
  if(state.battleReport)root.append(showReport());
  const saves=saveSlotsPanel();
  if(saves)root.append(saves);
  root.append(battleSettingsButton());
  const train=trainCheckpoints();
  if(train)root.append(train);
  const shop=trainVendingMachine();
  if(shop)root.append(shop);
  addStoryButtons(root);
  if(!state.manager){root.append(note('GM 또는 방장이 전투를 시작할 때까지 기다려 주세요.'));return root;}
  if(state.canGrantRewards)root.append(button('GM 보상 지급',openRewardGrant));
  const progress=state.storyMode;
  const modes=el('div',undefined,{class:'row'});
  const chooseMode=mode=>{selectedBattleMode=mode;render();};
  const story=button('스토리 모드',()=>chooseMode('story'),selectedBattleMode==='story');
  const custom=button('커스텀 모드',()=>chooseMode('custom'),selectedBattleMode==='custom');
  story.setAttribute('aria-pressed',String(selectedBattleMode==='story'));
  custom.setAttribute('aria-pressed',String(selectedBattleMode==='custom'));
  if(state.canManageStory)modes.append(story);
  else if(selectedBattleMode==='story')selectedBattleMode=null;
  modes.append(custom);
  root.append(modes);
  if(!selectedBattleMode)return root;
  const storyMode=selectedBattleMode==='story';
  if(storyMode)root.append(note('기믹으로 얻은 개념구 '+progress.puzzleOrbs+' / '+progress.requiredOrbs));
  if(storyMode&&progress.index===progress.length){root.append(note('스토리 모드의 모든 장면을 마쳤습니다.'));return root;}
  const form=formFor('start',async(_,data)=>{
    const visuals=storyMode?[]:await Promise.all(Object.entries(battleVisualLimits).map(async([key,{bytes,side}])=>
      [key,await imageData(data.get(key+'Image'),bytes,side,.93)]));
    const images=Object.fromEntries(visuals.filter(([,image])=>image));
    return {mode:storyMode?'story':'custom',opening:storyMode,route:data.get('route'),solo:data.has('solo'),
      bots:Number(data.get('bots')),encounter:data.get('encounter'),paperOrigin:data.get('paperOrigin')||undefined,
      ...(Object.keys(images).length?{visuals:images}:{})};
  });
  const solo=input('solo','1','checkbox',{checked:!state.roster.length,disabled:!!state.roster.length});
  const bots=select('bots',[],0);
  const refresh=()=>{
    const max=4-state.roster.length-Number(solo.checked);
    const old=Number(bots.value);
    bots.replaceChildren(...Array.from({length:max+1},(_,i)=>el('option',i+'명',{value:i})));
    bots.value=String(Math.min(old,max));
  };
  solo.onchange=refresh;refresh();bots.value=String(4-state.roster.length-Number(solo.checked));
  const encounter=select('encounter',[
    ['','객차 연습 전투'],
    ['wingedCatDummy','윙드캣 인형 · 체력 99,999'],
    ['survival01','3막 · 종착역 「존속」'],
    ['paperMask01','4막 · 페이퍼 마스크 시스템 파괴전'],
    ['stop01','첫 정류장 · 불 꺼진 제6국 외곽 막다른 골목'],
    ['collector01','외상 장부의 수금원 · 잿빛 세관 창고'],
    ['judge01','눈 먼 심판자 · 법원 지하 보관고'],
    ['railguard01','선로 보안반 · 신호가 끊긴 폐선로'],
    ['blight01','밝은 곳에서 더더욱 빛나는 · 빛이 남은 광장'],
    ["commute01","출근 확인반 · 야간 당직실 앞 복도"],
    ["guest01","언제나 초대받는 사람 · 국경 외곽 공동주택 · 식탁이 남은 거실"],
    ["applause01","수억 가지의 시선과 하나의 경멸 · 폐쇄된 공개 심사장 · 비어 있는 객석"],
    ["maze01","흰색 미로 · 증축된 폐쇄 병동 · 이음새 없는 복도"],
    ["flesh01","붉은 손톱의 살덩이 · 폐기물 처리실 · 마르지 않는 하수조"],
    ["scribe01","되감기 속기사 · 법정 기록 보관소 · 끝나지 않는 서가"],
    ["census01","마모된 이름의 호적부 · 제8국 방벽 너머 · 이름이 빠진 마을"],
    ["artist01","예술가 · 제8국 외곽 · 구덩이 바닥"],
    ["decomposer01","세계의 분해자 · 제8국 외곽 · 구덩이 바닥"],
  ],'');
  const origin=select('paperOrigin',[['','직전 종착역 결과'],['pioneer','개척 · 0'],['settle','순응 · 2'],['grind','존속 격파 · 3'],['collapse','전멸 · 5']],'');
  const originField=field('시작 공명',origin);
  const syncOrigin=()=>{originField.hidden=origin.disabled=encounter.value!=='paperMask01';};
  encounter.onchange=syncOrigin;syncOrigin();
  if(storyMode){
    const needsRoute=progress.index===1&&!progress.route;
    const route=select('route',[['obedience','순응'],['pioneer','개척']],progress.route||'obedience');
    form.append(el('strong',(progress.index+1)+' / '+progress.length+' · '+progress.title));
    if(needsRoute)form.append(field('진행 노선',route));
  }else{
    const art=el('details',undefined,{class:'stack full'});
    art.append(el('summary','전투 이미지 설정'),note('PNG, JPEG, WebP를 올릴 수 있어요. 대화창 배경을 비워 두면 전투의 배경을 사용해요.'));
    for(const [key,label] of [['background','전투 배경'],['tile','전투 타일'],['enemy','대표 적 일러스트'],['dialogue','세션 대화창 배경']])
      art.append(field(label,input(key+'Image','','file',{accept:'image/png,image/jpeg,image/webp'})));
    form.append(searchableSelect('상대',encounter),originField,art);
  }
  form.append(field('내 캐릭터로 혼자 연습',solo,'inline'),field('자동 행동 봇 동료',bots),submit(storyMode?'스테이지 시작':'전투 시작'));
  root.append(form,note('봇은 빈 플레이어 자리를 채우고 라운드 처리 시 이동·공격·합·원호를 자동 선택합니다.'));
  return root;
}
function boardArrow(overlay,from,to,tone){
  if(from===to)return;
  const a=gridPoint(from), b=gridPoint(to);
  const x=a.x+.5,y=a.y+.5,u=b.x+.5,v=b.y+.5;
  const distance=Math.hypot(u-x,v-y)||1;
  const cx=(x+u)/2-(v-y)/distance*.55, cy=(y+v)/2+(u-x)/distance*.55;
  const svg=(tag,attrs)=>{const n=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,val] of Object.entries(attrs))n.setAttribute(k,val);return n;};
  const tipX=u+(cx-u)*.18,tipY=v+(cy-v)*.18;
  const angle=Math.atan2(tipY-cy,tipX-cx)*180/Math.PI;
  overlay.append(svg('path',{d:`M ${x} ${y} Q ${cx} ${cy} ${tipX} ${tipY}`,class:tone}),svg('path',{d:'M -.15 -.11 L 0 0 L -.15 .11',transform:`translate(${tipX} ${tipY}) rotate(${angle})`,class:tone}));
}
const battleSprites = {'이루어질':'00','이루어져':'01','이루어라':'02','이루소서':'03','이루어도':'05','이루게나':'06','이루도록':'07','이루려나':'08','이루겠네':'09'};
function battleIcon(card){
  return assetPath('/battle-art/hit-'+(['guard','defense'].includes(card.role)?'shield':'sword')+'.png');
}
function formatPowerRange([min,max]){
  return min===max?String(min):min+'~'+max;
}
function powerBounds(card, modifier=0) {
  const formulas=cardHitPowers(card);
  const [min,max]=formulas.reduce(([min,max],formula)=>{
    const {count,sides,bonus}=parsePower(formula);
    const floor=formulas.length>1?0:-Infinity;
    return [min+Math.max(floor,bonus+count),max+Math.max(floor,bonus+count*sides)];
  },[0,0]);
  return [Math.max(0,min+modifier),Math.max(0,max+modifier)];
}
const forecastScrollSpeeds=[[0,'끔'],[10,'아주 느리게'],[18,'느리게'],[30,'보통'],[48,'빠르게']];
const forecastScrollKey='conceptterra.forecastScrollSpeed';
const forecastScrollFrames=new WeakMap();
function forecastScrollSpeed(){
  try{
    const saved=localStorage.getItem(forecastScrollKey);
    if(saved!==null&&forecastScrollSpeeds.some(([speed])=>String(speed)===saved))return Number(saved);
  }catch{}
  return matchMedia('(prefers-reduced-motion: reduce)').matches?0:18;
}
function stopForecastScroll(panel){
  cancelAnimationFrame(forecastScrollFrames.get(panel));
  forecastScrollFrames.delete(panel);
}
function scrollActionForecast(panel){
  stopForecastScroll(panel);
  const speed=forecastScrollSpeed();
  if(!speed)return;
  const panes=[...panel.querySelectorAll('.forecast-scroll')];
  const start=performance.now();
  const scroll=now=>{
    if(!panel.isConnected||panel.hidden){stopForecastScroll(panel);return;}
    const positions=panes.map(pane=>forecastScrollPosition(now-start,pane.scrollHeight-pane.clientHeight,speed));
    panes.forEach((pane,index)=>{pane.scrollTop=positions[index];});
    forecastScrollFrames.set(panel,requestAnimationFrame(scroll));
  };
  forecastScrollFrames.set(panel,requestAnimationFrame(scroll));
}
function renderActionForecast(panel,{left,right,target,targets,centerTile,related=[],clash,intercept},round){
  const leftTarget=clash?right?.unit:target||right?.unit;
  const rightTarget=clash?left.unit:right?.target;
  const ours=forecastAction(left.intent.card,left.unit,leftTarget,{round,clash,intercept,distribution:clash});
  const theirs=right&&forecastAction(right.intent.card,right.unit,rightTarget,{round,clash,distribution:clash});
  const win=clash?forecastWin(ours?.outcomes,theirs?.outcomes):null;
  const loss=clash?forecastWin(theirs?.outcomes,ours?.outcomes):null;
  const percent=value=>new Intl.NumberFormat('ko-KR',{style:'percent',maximumFractionDigits:1}).format(value);
  const range=values=>values?values.map(value=>value.toLocaleString('ko-KR')).join('–'):'—';
  const metric=(label,value,kind)=>{
    const item=el('div',undefined,{class:'forecast-metric '+kind});
    item.append(el('span',label),el('strong',value));
    return item;
  };
  const score=(entry,stats,side)=>{
    const column=el('div',undefined,{class:'forecast-score '+side});
    const damage=!stats?'—':[
      stats.mind[1]>0?'정신력 '+range(stats.mind):'',
      stats.hp[1]>0||!stats.mind[1]?range(stats.hp):''
    ].filter(Boolean).join(' / ');
    column.append(metric('피해',damage,'damage'),metric(clash?'합 위력':'위력',stats?range(stats.power):'—','power'));
    if(!entry)column.classList.add('empty');
    return column;
  };
  const center=el('div',undefined,{class:'forecast-center'});
  center.append(el('span',clash?'합 승률':right?'일방행동':'행동 예고',{class:'forecast-center-label'}),
    el('strong',win!==null?percent(win):clash?'—':right?'별도 판정':'위력 예고',
      {class:clash?'forecast-odds':'forecast-mode'}));
  if(win!==null&&loss!==null&&1-win-loss>0.0005)center.append(el('small','동률 '+percent(1-win-loss)));
  const scores=el('div',undefined,{class:'forecast-scores'});
  scores.append(score(left,ours,'left'),center,score(right,theirs,'right'));
  const details=(entry,victim,side)=>{
    const {unit,intent:{card}}=entry;
    const item=el('article',undefined,{class:'forecast-card '+side});
    const main=el('div',undefined,{class:'forecast-card-main'});
    const art=card.image||(!unit.enemy&&unit.id===state.me&&state.profile.cards.find(item=>item.id===card.id)?.image);
    const portrait=el('div',undefined,{class:'forecast-portrait'+(art?'':' forecast-portrait-icon')});
    portrait.append(cardArtImage(art||battleIcon(card),{cardId:card.id}));
    main.append(portrait);
    const meta=el('div',undefined,{class:'forecast-card-meta'});
    meta.append(el('small',unit.name+(victim&&victim!==unit?' → '+victim.name:''),{class:'forecast-actor'}),el('strong',card.name));
    const formulas=cardHitPowers(card);
    const power=formulas.map((formula,index)=>{
      const parsed=parsePower(formula);
      if(!parsed)return '위력식 미공개';
      const {bonus,count,sides}=parsed;
      const expression=card.hitPowerExpressions?.[index];
      const value=(count?'기본 '+bonus+' · 주사위 '+count+'d'+sides:'기본 '+bonus);
      return (formulas.length>1?(index+1)+'타 ': '')+value+(expression?' · '+describeValue(expression):'');
    });
    const formula=el('div',undefined,{class:'forecast-formula'});
    formula.append(...power.map(line=>el('span',line)));
    meta.append(formula);
    main.append(meta);
    const keywords=new Map();
    const inlineKeyword=(name,describe,kind)=>{
      if(kind==='stack-tag'&&!keywords.has(name))keywords.set(name,describe);
      return el('span',name,{class:'card-keyword'+(kind?' '+kind:'')});
    };
    for(const tag of card.cardTags||[]){
      if(Object.hasOwn(cardTagRules,tag))keywords.set(tag,()=>[cardTagRules[tag]]);
    }
    const description=cardDescription(card,unit.stackDefinitions||{},inlineKeyword,true);
    description.classList.add('forecast-scroll');
    if(!description.childElementCount)description.append(note('추가 효과 없음'));
    const effectBox=el('section',undefined,{class:'forecast-effects'});
    effectBox.append(el('strong','카드 효과',{class:'forecast-effects-title'}),description);
    item.append(main,effectBox);
    if(keywords.size){
      const glossary=el('aside',undefined,{class:'forecast-keywords','aria-label':'키워드 설명'});
      const entries=el('div',undefined,{class:'forecast-scroll'});
      for(const [name,describe] of keywords){
        const definition=el('section',undefined,{class:'forecast-keyword'});
        definition.append(el('strong',name),...describe().map(line=>typeof line==='string'?el('p',line):line));
        for(const detail of definition.querySelectorAll('details'))detail.open=true;
        entries.append(definition);
      }
      glossary.append(el('strong','키워드',{class:'forecast-effects-title'}),entries);
      item.append(glossary);
    }
    return item;
  };
  const cards=el('div',undefined,{class:'forecast-cards'});
  const allies=el('div',undefined,{class:'forecast-side left'});
  allies.append(details(left,leftTarget,'left'),...related.map(entry=>details(entry,right?.unit,'left')));
  cards.append(allies);
  if(right)cards.append(details(right,rightTarget,'right'));
  else cards.classList.add('forecast-single');
  const point=centerTile==null?null:gridPoint(centerTile);
  const aimed=[point&&'광역 중심 '+String.fromCharCode(65+point.x)+(point.y+1),
    targets?.length&&targets.map(unit=>unit.name).join(' · ')].filter(Boolean).join(' / ');
  const caption=el('small',[aimed,clash?'왼쪽 기준':'','예상 수치 · 기본 타격 적중 기준'].filter(Boolean).join(' · '),{class:'forecast-footnote'});
  panel.replaceChildren(scores,cards,caption);
  panel.hidden=false;
  scrollActionForecast(panel);
}
function battleDialog(title,content){
  const dialog=el('dialog',undefined,{class:'vn-log-modal','aria-label':title});
  const window=el('div',undefined,{class:'vn-log-window'});
  const close=button('닫기',()=>dialog.close());
  close.className='vn-log-close';
  window.append(close,el('h3',title),content);
  dialog.append(window);
  dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
  return dialog;
}
function openBattleReport(){
  const report=state.battleReport;
  if(!report)return;
  const content=el('div',undefined,{class:'battle-report stack'});
  content.append(el('p',[report.name,report.result].filter(Boolean).join(' · ')),
    note('피해는 실제 차감량입니다. 보호막에 막힌 피해는 따로 표시합니다. 회복은 각 대상이 실제로 받은 양입니다.'));
  if(!report.recoveryFromRound)content.append(note('이전 버전에서 끝난 전투라 회복·보호막 획득 기록이 없어요.'));
  else if(report.recoveryPartial)content.append(note('회복·보호막 획득은 '+report.recoveryFromRound+'라운드의 업데이트 이후 기록만 포함해요.'));
  const format=new Intl.NumberFormat('ko-KR');
  const meter=(list,label,value,description)=>{
    const item=el('div');
    item.append(el('dt',label),el('dd',value==null?'—':format.format(value)));
    if(description)item.append(el('dd',description,{class:'battle-report-breakdown'}));
    list.append(item);
  };
  const damage=(list,label,{hp=0,mind=0,shield=0})=>meter(list,label,hp+mind,
    '체력 '+format.format(hp)+' · 정신력 '+format.format(mind)+' · 보호막 '+format.format(shield));
  const row=(name,stats,heading='h5')=>{
    const box=el('article',undefined,{class:'battle-report-row'});
    const list=el('dl',undefined,{class:'battle-report-metrics'});
    damage(list,'입힌 피해',stats.dealt);
    damage(list,'받은 피해',stats.taken);
    for(const [key,label] of [['hp','체력 회복'],['mind','정신력 회복'],['shield','보호막 획득']]){
      meter(list,label,report.recoveryFromRound?(stats.recovery[key]||0):null);
    }
    box.append(el(heading,name),list);
    return box;
  };
  for(const enemy of [false,true]){
    const units=report.units.filter(unit=>unit.enemy===enemy);
    if(!units.length)continue;
    const totals={dealt:{},taken:{},recovery:{}};
    for(const unit of units){
      for(const kind of Object.keys(totals)){
        for(const [resource,value] of Object.entries(unit[kind])){
          totals[kind][resource]=(totals[kind][resource]||0)+value;
        }
      }
    }
    const team=el('section',undefined,{class:'battle-report-team stack'});
    team.append(row(enemy?'적군 합계':'아군 합계',totals,'h4'),
      ...units.map(unit=>row(unit.name+(unit.id===state.me?' · 나':unit.bot&&!unit.enemy?' · 봇':''),unit)));
    content.append(team);
  }
  const dialog=battleDialog('전투 통계',content);
  dialog.classList.add('battle-report-modal');
  dialog.addEventListener('close',()=>dialog.remove(),{once:true});
  document.body.append(dialog);
  dialog.showModal();
}
function openBattleCard(card,unit){
  const face=el('article',undefined,{class:'forge-preview'});
  renderCardFace(face,card,unit.stackDefinitions||{});
  const dialog=battleDialog(card.name,face);
  dialog.classList.add('battle-card-detail');
  const layout=attachCardPreviewResize(dialog,{mode:'center'});
  dialog.addEventListener('close',()=>dialog.remove(),{once:true});
  document.body.append(dialog);
  dialog.showModal();
  layout.show();
}
const darkHaloName='어두운 곳에서 더욱 빛나는';
const darkHaloPoses=new Set(['ready','attack','hurt','guard','down','clash','shift']);
const darkHaloPoseArt=pose=>assetPath('/battle-art/dark-halo-'+pose+'.webp');
let darkHaloPreloaded=false;
function preloadDarkHaloArt(){
  if(darkHaloPreloaded)return;
  darkHaloPreloaded=true;
  for(const pose of darkHaloPoses){
    const image=new Image();
    image.src=darkHaloPoseArt(pose);
  }
}
function battleArt(unit,pose,form=unit.collapsed?'concept':unit.zero==='crisis'?'crisis':unit.awakening?'awakened':'normal'){
  if(unit.id==='enemy'&&state.battle?.visuals?.includes('enemy'))
    return artUrl(unit.id,'battle.enemy',state.battle.id);
  const fallback=pose==='shift'?[]:pose==='clash'?[form+'.ready',form+'.idle','normal.clash','normal.ready']:
    [form+'.idle','normal.'+pose];
  const slot=[form+'.'+pose,...fallback,form+'.idle','normal.idle'].find(key=>unit.artSlots?.includes(key));
  const sprite=Object.hasOwn(battleSprites,unit.name)?battleSprites[unit.name]:null;
  if(slot)return artUrl(unit.id,slot,unit.artVersion);
  if(unit.name===darkHaloName)return darkHaloPoses.has(pose)?darkHaloPoseArt(pose):assetPath('/battle-art/dark-halo-standing.png?v=2');
  return sprite?assetPath('/battle-art/unit-'+sprite+'.png'):null;
}
const battleStageArt={
  stop01:'alley',commute01:'office',guest01:'dining',railguard01:'rail',applause01:'theatre',
  maze01:'hospital',flesh01:'sewer',judge01:'court',scribe01:'records',blight01:'plaza',
  survival01:'cabin',paperMask01:'paper',census01:'village',artist01:'pit',decomposer01:'pit',collector01:'ticket'
};
const battleHdStages=new Set(['train','alley','office','dining','rail','theatre','hospital','sewer','court','plaza','cabin','paper']);
const compactBattleScreen=matchMedia('(max-width: 740px), (max-width: 1000px) and (max-height: 540px)');
let battleSpriteObserver, battleLayoutObserver;
function battleGrid(b,self,openKeyword){
  const frame=el('div',undefined,{class:'field-frame'});
  const tools=el('nav',undefined,{class:'battle-camera-tools','aria-label':'카메라 조작'});
  const modes=el('div',undefined,{role:'group','aria-label':'드래그 모드'});
  const cameraButton=(label,attrs)=>el('button',label,{type:'button',...attrs});
  modes.append(cameraButton('회전',{'data-camera-mode':'rotate'}),cameraButton('이동',{'data-camera-mode':'move'}));
  tools.append(modes,cameraButton('＋',{'data-camera-zoom':'.08','aria-label':'카메라 확대'}),cameraButton('−',{'data-camera-zoom':'-.08','aria-label':'카메라 축소'}),cameraButton('초기화',{'data-camera-reset':true,'aria-label':'카메라 초기화'}));
  const field=el('div',undefined,{class:'battle-field'});
  const theme=battleStageArt[b.encounter?.id]||'train';
  for(const [kind,control,variable] of [['background',field,'--battle-backdrop'],['tile',frame,'--battle-tile']]){
    const asset=kind==='background'&&battleHdStages.has(theme)?theme+'-battle-hd':theme+'-'+kind;
    const url=b.visuals?.includes(kind)?artUrl('board','battle.'+kind,b.id):assetPath('/battle-stage/'+asset+'.webp');
    control.style.setProperty(variable,'url('+JSON.stringify(url)+')');
  }
  const world=el('div',undefined,{class:'battle-world'});
  const scenery=el('div',undefined,{class:'battle-scenery'});
  const camera=el('div',undefined,{class:'battle-camera'});
  const spriteLayer=el('div',undefined,{class:'battle-sprite-layer','aria-hidden':'true'});
  const sprites=[];
  const grid=el('div',undefined,{class:'battle-grid battle-board-3d','aria-label':'객차 전장 8열 5행'});
  const overlay=document.createElementNS('http://www.w3.org/2000/svg','svg');
  overlay.setAttribute('viewBox','0 0 8 5');overlay.setAttribute('class','battle-lines');overlay.setAttribute('aria-hidden','true');
  const tiles=[],tokens=new Map(),actors=new Map(),nodes=[];
  const intents=b.phase==='planning'&&!b.postAttackMovement&&!b.discardPhase?[...(b.intentQueue||[b.intent].filter(Boolean)),...(b.allyActions||[])]:[];
  for(let i=0;i<gridSize;i++){
    const {x,y}=gridPoint(i), temporaryWall=b.extraWalls?.find(item=>item.index===i);
    const wall=b.walls.includes(i)||!!temporaryWall&&(!self||temporaryWall.ownerSide!==self.enemy);
    const unit=b.units.find(u=>u.pos===i&&u.hp>0)||b.units.find(u=>u.pos===i&&!u.hp);
    const tile=el('div',undefined,{role:'button',tabindex:0});
    tile.dataset.tile=String(i);
    tile.onkeydown=event=>{if(event.target===tile&&['Enter',' '].includes(event.key)){event.preventDefault();tile.click();}};
    const sniper=b.units.find(unit=>unit.id===b.aimLine?.sourceId);
    const aim=sniper&&b.aimLine.index===y&&!wall&&gridLineOfSight(sniper.pos,i,b.walls);
    tile.className='battle-cell'+(wall?' wall':'')+(aim?' rail-aim':'')+(b.zones?.includes(i)?' sanctuary-zone':'')+(b.tiles?.[i]?.kind==='spring'?' spring-tile':b.tiles?.[i]?' slime-trail':'');
    if(b.tiles?.[i]?.kind==='spring')tile.title='물웅덩이 · '+(b.tiles[i].through-b.round+1)+'라운드 남음';
    else if(b.tiles?.[i])tile.title='점액 흙길 · 통과 시 다음 라운드 이동력 감소';
    if(temporaryWall){tile.classList.add('temporary-wall');tile.title='임시 벽 · '+(temporaryWall.through-b.round+1)+'라운드 남음';}
    const mechanic=b.encounter?.mechanic;
    if(mechanic?.elevator?.tiles.includes(i)){tile.classList.add('pit-elevator');tile.title='비상 승강기';}
    else if(mechanic?.monuments?.includes(i)){tile.classList.add('maze-entry');tile.title='비석 · 공격하지 않고 턴을 마치면 개인 봉인 하나 해제';}
    else if(mechanic?.entry===i){tile.classList.add('maze-entry');tile.title='미로 입구';}
    else if(b.tiles?.[i]?.kind==='corrosion'){tile.classList.add('concept-corrosion');tile.title='부식 지대';}
    else if(b.tiles?.[i]?.kind==='canvas'){tile.classList.add('concept-canvas');tile.title='물감 캔버스';}
    else if(b.zones?.includes(i))tile.title=mechanic?.elevator?'구덩이 · 이동력 2':mechanic?.recorded!=null?'빈칸 지대':i===22?'성역':'포근한 광배';
    tile.setAttribute('aria-label',`${x+1}열 ${y+1}행${wall?' · 벽':unit?' · '+unit.name:''}`);
    tile.append(el('small',String.fromCharCode(65+x)+(y+1),{class:'coordinate'}));
    if(unit){
      const title=unit.enemy?'적':unit.id===self?.id?'나':unit.bot?'봇':'아군';
      const token=el('span',undefined,{class:'battle-token'+(unit.enemy?' enemy':'')+(unit.id===self?.id?' self':'')});
      const art=battleArt(unit,unit.ready?'ready':unit.pose||'idle');
      const builtInDarkHalo=art?.includes('/battle-art/dark-halo-');
      const actor={pos:i,token,enemy:unit.enemy,nativeFacing:builtInDarkHalo||unit.enemy?-1:1};
      if(builtInDarkHalo)preloadDarkHaloArt();
      actors.set(unit.id,actor);
      if(art){
        const box=el('span',undefined,{class:'battle-unit-sprite'+(builtInDarkHalo?' dark-halo-sprite':''),'aria-hidden':'true'});
        const sprite=el('img',undefined,{src:art,alt:'',class:'battle-sprite'+(art.includes('/battle-art/unit-')?' pixel-sprite':''),
          draggable:'false',decoding:'async'});
        sprite.onerror=()=>{
          if(token.classList.contains('battle-cinematic-token'))return;
          sprite.remove();
          box.replaceWith(el('b',unit.collapsed?'개념화':unit.hp?title:'전투 불능',{class:unit.enemy?'enemy-core':''}));
        };
        token.append(box);
        spriteLayer.append(sprite);
        sprites.push({box,sprite});
        Object.assign(actor,{box,sprite});
      }else token.append(el('b',unit.collapsed?'개념화':unit.hp?title:'전투 불능',{class:unit.enemy?'enemy-core':''}));
      tokens.set(unit.id,token);
      token.dataset.unitId=unit.id;
      const vitals=el('div',undefined,{class:'battle-unit-vitals'});
      vitals.append(el('progress',undefined,{value:unit.hp,max:unit.maxHp,'aria-label':unit.name+' 체력'}));
      if(unit.shield>0)vitals.append(el('small','⬟ '+unit.shield,{class:'battle-unit-shield',title:'보호막 '+unit.shield,'aria-label':'보호막 '+unit.shield}));
      token.append(el('span',unit.name.split(' · ')[0]),vitals);
      const keywords=activeKeywords(unit);
      if(keywords.length){
        const strip=el('div',undefined,{class:'battle-keyword-strip','aria-label':unit.name+' 적용 키워드'});
        for(const item of keywords.slice(0,5)){
          const chip=formatKeywordBadge(button('',event=>{
            event.stopPropagation();
            openKeyword(unit,item.name);
          }),item);
          chip.onpointerdown=event=>event.stopPropagation();
          strip.append(chip);
        }
        if(keywords.length>5){
          const more=button('…',event=>{event.stopPropagation();openKeyword(unit,keywords[5].name);});
          more.className='active-keyword-badge battle-keyword-more';
          more.setAttribute('aria-label','나머지 키워드 '+(keywords.length-5)+'개 보기');
          more.title='나머지 키워드 '+(keywords.length-5)+'개 보기';
          more.onpointerdown=event=>event.stopPropagation();
          strip.append(more);
        }
        token.append(strip);
      }
      if(!unit.enemy)token.append(el('small',unit.mind,{class:'unit-sp',title:'정신력'}));
      const actions=intents.filter(intent=>(intent.attacker||'enemy')===unit.id);
      if(unit.hp&&actions.length){
        const row=el('div',undefined,{class:'battle-intent-nodes'});
        for(const [index,intent] of actions.entries()){
          const node=el('button',String(index+1),{type:'button',class:'battle-intent-node'+(unit.enemy?'':' allied'),'aria-label':unit.name+' 예고 '+(index+1)+' · '+intent.card.name});
          node.onpointerdown=event=>event.stopPropagation();
          node.dataset.intentId=intent.id||'enemy';
          nodes.push({node,intent,unit});
          row.append(node);
        }
        token.append(row);
      }
      tile.append(token);
    }
    grid.append(tile);tiles.push(tile);
  }
  grid.append(overlay);
  camera.append(grid);scenery.append(camera,spriteLayer);world.append(scenery);field.append(world);frame.append(field);
  let framePending=false;
  const positionSprites=()=>{
    if(!sprites.length||framePending)return;
    framePending=true;
    requestAnimationFrame(()=>{
      framePending=false;
      if(!field.isConnected||field.closest('[data-cinematic]'))return;
      const origin=field.getBoundingClientRect();
      const projected=sprites.map(({box,sprite})=>({sprite,rect:box.getBoundingClientRect()}));
      const ratio=window.devicePixelRatio||1;
      const pixels=value=>Math.round(value*ratio)/ratio+'px';
      for(const {sprite,rect} of projected){
        sprite.style.left=pixels(rect.left-origin.left);
        sprite.style.top=pixels(rect.top-origin.top);
        sprite.style.width=pixels(rect.width);
        sprite.style.height=pixels(rect.height);
      }
    });
  };
  const resizeProjection=bindBattleBoardControls(field,camera,tools,positionSprites,compactBattleScreen.matches);
  battleSpriteObserver=new ResizeObserver(()=>resizeProjection(grid));
  battleSpriteObserver.observe(field);
  return {frame,tools,tiles,overlay,tokens,nodes,field,world,actors,reproject:positionSprites};
}

function enemyIntelGauge(unit){
  const box=el('div',undefined,{class:'enemy-intel-gauge'});
  const progress=unit.intelProgress??0;
  box.append(el('span','관찰 '+progress+'/100 · '+(unit.revealTier??0)+'단계'),
    el('progress',undefined,{max:100,value:progress,'aria-label':unit.name+' 정보 해금도'}));
  if(state.manager)box.append(el('small','GM 전체 열람'));
  return box;
}
function unitIntelInspection(unit){
  const info=(unit.enemy?unit.enemyIntel:unit.allyIntel)||{};
  const content=el('div',undefined,{class:'unit-intel stack'});
  if(unit.enemy)content.append(enemyIntelGauge(unit));
  const tabs=el('div',undefined,{class:'unit-intel-tabs',role:'group','aria-label':'대상 정보'});
  const overview=el('div',undefined,{class:'unit-intel-pane stack'});
  const actions=el('div',undefined,{class:'unit-intel-pane stack'});
  const passivePane=el('div',undefined,{class:'unit-intel-pane stack'});
  const mind=el('div',undefined,{class:'unit-intel-pane stack'});
  const views=[['상태',overview],['대상 카드',actions],['패시브',passivePane],['정신력 조건',mind]].map(([label,pane])=>{
    const trigger=button(label,()=>selectPane(pane));
    tabs.append(trigger);
    return {trigger,pane};
  });
  function selectPane(selected){
    for(const {trigger,pane} of views){
      pane.hidden=pane!==selected;
      trigger.setAttribute('aria-pressed',String(pane===selected));
    }
    content.closest('dialog')?.scrollTo({top:0});
  }
  content.append(tabs,overview,actions,passivePane,mind);
  selectPane(overview);
  const group=(title,unlock)=>section(title,note('관찰도 '+unlock+'에서 해금'));
  if(info.stats){
    const {hp,maxHp,move,actions}=info.stats;
    overview.append(section('능력치',note(unitHealthText(hp,maxHp,unit.shield)+' · 이동력 '+move+' · 행동력 '+actions),
      ...(!unit.enemy?[note('정신력 '+unit.mind+'/100 · 위력 '+signed(mentalPower(unit.mind)))]:[])));
  }else overview.append(group('능력치',25));
  const keywords=activeKeywords(unit);
  if(keywords.length){
    const area=section('적용된 키워드');
    const list=el('div',undefined,{class:'active-keyword-list'});
    const {popup,keyword}=cardKeywordHelp();
    for(const item of keywords){
      const {name,trait}=item;
      const trigger=formatKeywordBadge(keyword(name,
        ()=>trait?stackDescription(trait):['등록된 키워드 효과 설명이 없어요.'],'stack-tag'),item);
      trigger.dataset.activeKeyword=name;
      trigger.append(el('span',name,{class:'active-keyword-name'}));
      list.append(trigger);
    }
    area.append(list,popup);
    overview.append(area);
  }
  if(info.actions){
    const cards=el('div',undefined,{class:'enemy-intel-cards'});
    for(const card of info.actions){
      const face=el('article',undefined,{class:'forge-preview'});
      renderCardFace(face,card,unit.stackDefinitions||{});
      cards.append(face);
    }
    actions.append(info.actions.length?cards:note('공개된 카드가 없어요.'));
  }else actions.append(group('대상 카드',50));
  if(info.passives){
    const passives=section('패시브');
    for(const passive of info.passives){
      const detail=el('div',undefined,{class:'stack'});
      detail.append(el('strong',passive.name));
      detail.append(...authoredEffects(passive));
      passives.append(detail);
    }
    if(!info.passives.length)passives.append(note('공개된 패시브가 없어요.'));
    const recover=info.mind?.managed?[
      '전투 승리 시 +10',
      '체력 25% 이하에서 25%를 넘겨 회복하면 전투당 한 번 +5',
      '아군을 향한 공격을 가로채 합에서 이기면 +5',
      '정신력 회복 효과와 지속 회복 적용'
    ]:[info.mind?.managed===false?'이 적은 전투에서 정신력을 회복하지 않습니다. 정신력 회복 효과를 받아도 수치가 변하지 않습니다.':'공개된 조건이 없어요.'];
    const loss=info.mind?.managed?[
      '한 번에 최대 체력의 25% 이상 체력 피해를 받으면 −10',
      '카드의 정신력 소모, 정신 피해, 지속 정신 피해 적용'
    ]:[info.mind?.managed===false?'이 적은 정신 피해나 정신력 감소 효과를 받아도 정신력이 줄지 않습니다. 정신력 0으로 인한 붕괴도 발생하지 않습니다.':'공개된 조건이 없어요.'];
    const mindConditions=kind=>effectDetails((info.mind?.rules||[]).filter(effect=>effect.kind===kind));
    passivePane.append(passives);
    mind.append(section('정신력 회복 조건',...recover.map(note),...mindConditions('mind')),
      section('정신력 감소 조건',...loss.map(note),...mindConditions('drain')));
  }else{
    passivePane.append(group('패시브',100));
    mind.append(group('정신력 조건',100));
  }
  return {content,overview};
}
function battleSettingsButton(){
  return button('⚙ 설정',()=>{
    const content=el('div',undefined,{class:'stack'});
    content.append(battleMusicSettings(()=>state,track=>send('battleMusic',{track}),{el,button,field,input,select},(title,musicFile)=>send('battleMusicUpload',{title,musicFile})));
    const speed=select('forecastScrollSpeed',forecastScrollSpeeds,forecastScrollSpeed());
    speed.onchange=()=>{
      try{localStorage.setItem(forecastScrollKey,speed.value);}catch{}
    };
    content.append(field('행동 예고 자동 스크롤 속도',speed),cardGifSetting());
    const dialog=battleDialog('전투 설정',content);
    if(state.canManageStory)content.append(button('룰북',()=>{dialog.close();openStoryGuide();}));
    dialog.addEventListener('close',()=>{closeBattleMusicSettings(state.battle,state.battleMusic);dialog.remove();},{once:true});
    document.body.append(dialog);
    dialog.showModal();
  });
}
const battlePileNames={deck:'덱',grave:'묘지',exile:'제외'};
const battleZoneGlyphs={
  deck:'M6 6H3v14h10v-3 M7 3h12v14H7z M10 7h6 M10 10h6',
  grave:'M5 19h14 M7 19V9a5 5 0 0 1 10 0v10 M12 7v7 M9.5 10h5',
  exile:'M5 4h11v16H5z M9 9l4 6m0-6-4 6 M19 8v8',
  aux:'M4 8h15m-4-4 4 4-4 4 M20 16H5m4-4-4 4 4 4'
};
function battleZoneIcon(zone){
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox','0 0 24 24');
  svg.setAttribute('aria-hidden','true');
  const path=document.createElementNS(svg.namespaceURI,'path');
  path.setAttribute('d',battleZoneGlyphs[zone]);
  svg.append(path);
  return svg;
}
function battlePileDialog(zone,unit){
  const cards=unit.piles?.[zone]||[];
  const list=el('div',undefined,{class:'battle-pile-list'});
  for(const card of cards){
    const entry=button('',()=>openBattleCard(card,unit));
    entry.className='battle-pile-card';
    entry.dataset.kind=card.role||'normal';
    const art=card.image||state.profile.cards.find(item=>item.id===card.id)?.image;
    if(art)entry.append(cardArtImage(art,{cardId:card.id}));
    entry.append(el('small',card.concept?'개념 카드':roles[card.role]||'카드'),
      el('strong',card.name),el('span',card.power));
    list.append(entry);
  }
  if(!cards.length)list.append(note(battlePileNames[zone]+'에 카드가 없습니다.'));
  const dialog=battleDialog(battlePileNames[zone]+' · '+cards.length+'장',list);
  dialog.classList.add('battle-pile-modal');
  dialog.addEventListener('close',()=>dialog.remove(),{once:true});
  document.body.append(dialog);
  dialog.showModal();
}
let battleHandView, battleMoveCursor;
function addBattleCardZones(board,footer,b,unit){
  const key=b.id+':'+unit.id;
  const mentalState=unit.collapsed?'collapsed':unit.zero==='crisis'?'crisis':unit.awakening?'awakened':'normal';
  if(battleHandView?.key!==key||battleHandView.mentalState!==mentalState){
    battleHandView={key,mentalState,aux:mentalState!=='normal',scroll:[0,0]};
  }
  const controls={};
  const left=el('div',undefined,{class:'battle-zone-stack battle-zone-left'});
  const right=el('div',undefined,{class:'battle-zone-stack battle-zone-right'});
  const makeZone=(zone,action)=>{
    const control=button('',action);
    control.className='battle-zone-button';
    control.dataset.zone=zone;
    control.append(battleZoneIcon(zone),el('span',battlePileNames[zone]||'보조 패',{class:'battle-zone-name'}));
    controls[zone]=control;
    return control;
  };
  let updateHand;
  const switcher=makeZone('aux',()=>{
    battleHandView.aux=!battleHandView.aux;
    update();
  });
  switcher.disabled=!!b.discardPhase?.canConfirm;
  const update=()=>{
    const aux=battleHandView.aux;
    switcher.setAttribute('aria-pressed',String(aux));
    switcher.setAttribute('aria-label',aux?'기존 패로 전환':'보조 패로 전환');
    switcher.title=switcher.disabled?'손패 버리기가 끝난 뒤 전환할 수 있어요.':switcher.getAttribute('aria-label');
    switcher.querySelector('.battle-zone-name').textContent=aux?'기존 패':'보조 패';
    updateHand?.(aux);
  };
  left.append(switcher);
  for(const zone of ['deck','exile','grave']){
    const count=unit[zone+'Count']??0;
    const control=makeZone(zone,()=>battlePileDialog(zone,unit));
    control.setAttribute('aria-label',battlePileNames[zone]+' '+count+'장 보기');
    control.append(el('span',String(count),{class:'battle-zone-count','aria-hidden':'true'}));
    (zone==='deck'?left:right).append(control);
  }
  footer.prepend(left);
  footer.append(right);
  board.classList.add('has-card-zones');
  update();
  const moves=unit.cardMoves||[], last=moves.at(-1)?.seq??0;
  const prior=battleMoveCursor?.key===key?battleMoveCursor.seq:b.round===1&&!b.judgmentRound?0:last;
  battleMoveCursor={key,seq:last};
  if(last>prior){
    const entries=moves.filter(move=>move.seq>prior).slice(0,18);
    requestAnimationFrame(()=>{
      if(!board.isConnected)return;
      for(const move of entries){
        if(move.from==='deck'&&['hand','aux'].includes(move.to))playCardGif(board,move.id);
      }
      animateBattleCardMoves(board,controls,entries);
    });
  }
  return callback=>{updateHand=callback;update();};
}
function animateBattleCardMoves(board,controls,moves){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const rect=board.getBoundingClientRect();
  const field=board.querySelector('.battle-field')?.getBoundingClientRect()||rect;
  const point=(zone,id)=>{
    if(zone==='field')return [field.left+field.width*.5,field.top+field.height*.49];
    const fan=board.querySelector('.battle-card-fan');
    let anchor=controls[zone];
    if(zone==='hand'){
      const card=[...(fan?.querySelectorAll('.battle-skill')||[])].find(button=>button.dataset.card===id&&!button.parentElement.hidden);
      anchor=card||fan;
    }
    const box=anchor?.getBoundingClientRect();
    if(!box?.width||!box.height)return [rect.left+rect.width*.5,rect.bottom-92];
    return [box.left+box.width*.5,box.top+box.height*.5];
  };
  const pulse=zone=>{
    if(!controls[zone]?.isConnected)return;
    controls[zone].animate([{filter:'brightness(1.7)'},{filter:'brightness(1)'}],{duration:300});
  };
  let start=0;
  const played=new Map();
  for(const move of moves){
    if(move.from==='field'&&played.has(move.id))start=Math.max(start,played.get(move.id)+340);
    if(move.to==='field')played.set(move.id,start);
    const [x,y]=point(move.from,move.id), [endX,endY]=point(move.to,move.id);
    const dx=endX-x,dy=endY-y;
    const tile=el('div',undefined,{class:'battle-card-flight','aria-hidden':'true'});
    tile.dataset.zone=move.to;
    tile.dataset.kind=move.role;
    tile.style.left=x+'px';
    tile.style.top=y+'px';
    tile.append(el('span',move.name));
    document.body.append(tile);
    const angle=dx<0?-1:1;
    const flip=move.from==='deck'&&move.to==='hand'?92:0;
    const transform=(tx,ty,rotation,turn,scale)=>
      'translate3d('+tx+'px,'+ty+'px,0) perspective(430px) rotate('+rotation+'deg) rotateY('+turn+'deg) scale('+scale+')';
    const animation=tile.animate([
      {transform:transform(0,0,-angle*12,flip,.45),opacity:0,offset:0},
      {transform:transform(dx*.12,dy*.12-18,-angle*16,flip*.7,.78),opacity:1,offset:.17},
      {transform:transform(dx*.60,dy*.60-42,angle*10,0,1),opacity:1,offset:.58},
      {transform:transform(dx,dy,angle*14,0,.30),opacity:0,offset:1}
    ],{duration:510,delay:start,easing:'cubic-bezier(.22,.65,.36,1)'});
    animation.onfinish=()=>{pulse(move.to);tile.remove();};
    animation.oncancel=()=>tile.remove();
    start+=85;
  }
}
function mobileBattleDisclosure(text,content){
  const control=button(text,()=>{
    const open=control.getAttribute('aria-expanded')==='true';
    control.setAttribute('aria-expanded',String(!open));
  });
  control.className='battle-mobile-toggle';
  control.setAttribute('aria-expanded','false');
  control.setAttribute('aria-controls',content.id);
  return control;
}
let instantMoveDraft;
let discardDraft;
function fillBattleHandCard(control,card,unit){
  const art=card.image||state.profile.cards.find(entry=>entry.id===card.id)?.image;
  const heading=el('span',card.concept?'개념 카드':card.role?roles[card.role]:'기본 행동',{class:'compact-card-header'});
  if(card.role)heading.append(el('img',undefined,{src:battleIcon(card),alt:''}));
  const frame=el('span',undefined,{class:'hand-art-frame'});
  if(art)frame.append(cardArtImage(art,{className:'hand-art',cardId:card.id}));
  else frame.classList.add('hand-art-placeholder');
  const tags=el('span',undefined,{class:'compact-card-tags'});
  if(card.requiredState&&card.requiredState!=='any')tags.append(el('small',cardStates[card.requiredState]));
  if(card.concept||card.role==='overload')tags.append(el('small','정신력 '+effectiveCardCost(unit,card,state.battle.round)));
  if(unit.cardMarks?.[card.id])tags.append(el('small','피해 표식 '+unit.cardMarks[card.id]));
  if(tags.childElementCount)frame.append(tags);
  const name=el('strong',card.name,{class:'compact-card-name',title:card.name});
  control.append(heading,frame,name);
  if(!card.power)return;
  const stance=({counter:'자동 반격',evade:'자동 회피',defense:'효과 발동'})[card.role]||
    (card.role==='guard'&&!card.clash?'자동 엄호':card.clash&&card.role!=='assist'?'합 가능':'합 불가');
  const values=el('span',undefined,{class:'compact-card-values'});
  if(card.role!=='defense'){
    const hits=cardHitPowers(card);
    values.append(el('strong',hits.length>1?hits.length+'타':card.power,{class:'compact-card-power'}));
  }
  const meta=el('span',undefined,{class:'compact-card-meta'});
  meta.append(el('span','사거리 '+gridCardRangeLabel(card)),el('span',stance,{class:'compact-card-stance'}));
  values.append(meta);
  control.append(values);
}

function renderBattleDiscard(b,unit,dock,footer,controls,status){
  const {minimum}=b.discardPhase;
  const key=JSON.stringify([b.id,b.round,unit.id,unit.hand.map(card=>card.id)]);
  if(discardDraft?.key!==key)discardDraft={key,selected:new Set()};
  const {selected}=discardDraft;
  const hand=el('fieldset',undefined,{class:'battle-hand'});
  const row=el('div',undefined,{class:'battle-card-fan'});
  const confirm=battleSubmitButton('버리기 확정','버리기 처리 중…','confirmDiscard',()=>({
    battleId:b.id,round:b.round,cards:unit.hand.flatMap((card,index)=>selected.has(index)?[card.id]:[])
  }));
  const refresh=()=>{
    confirm.disabled=selected.size<minimum||!!b.paper?.paused;
    status.textContent='손패 '+unit.hand.length+'장 · '+selected.size+'장 선택 · '+(minimum?
      minimum+'장 이상 버리세요.':'버릴 카드가 없으면 바로 확정하세요.');
  };
  unit.hand.forEach((card,index)=>{
    const choose=button('',()=>{
      if(confirm.hasAttribute('aria-busy'))return;
      if(selected.has(index))selected.delete(index);
      else selected.add(index);
      choose.setAttribute('aria-pressed',String(selected.has(index)));
      refresh();
    });
    choose.className='battle-skill';
    choose.dataset.kind=card.role;
    choose.dataset.card=card.id;
    choose.setAttribute('aria-pressed',String(selected.has(index)));
    fillBattleHandCard(choose,card,unit);
    const detail=button('상세',()=>openBattleCard(card,unit));
    detail.className='battle-hand-detail';
    detail.setAttribute('aria-label',card.name+' 상세');
    const item=el('div',undefined,{class:'battle-hand-item'});
    item.append(choose,detail);
    row.append(item);
  });
  hand.append(el('legend','버릴 손패'),row);
  dock.insertBefore(hand,footer);
  controls.prepend(confirm);
  refresh();
}
function battlePanel(){
  const b=state.battle;
  if(!b||b.phase==='finished'&&(state.storyOpening||state.storyFinale||state.storyMode?.lastPeaceful))return startPanel();
  const self=b.units.find(u=>u.id===state.me), foe=b.units.find(u=>u.enemy), target=b.units.find(u=>u.id===b.intent?.target);
  const crisis=self?.zero==='crisis', collapsed=!!self?.collapsed;
  const moving=b.instantMoveAwaiting||[];
  const discardPhase=b.discardPhase;
  const movementPhase=!discardPhase&&(b.postAttackMovement||moving.length>0);
  const active=self&&b.phase==='planning'&&!movementPhase&&!discardPhase&&self.hp>0&&!self.blockedRounds&&(!self.zero||crisis||collapsed);
  const occupied=new Set([...b.walls,...b.units.filter(u=>u.id!==self?.id&&u.hp>0).map(u=>u.pos)]);
  const terrain=b.encounter?.mechanic?.elevator?b.zones:[];
  const paths=active?gridPaths(self.pos,self.move,occupied,terrain):new Map();
  const awaiting=b.awaiting||[];
  const fieldView=battleGrid(b,self,(unit,name)=>inspect(unit,name));
  if(b.phase==='planning'&&!b.postAttackMovement&&!discardPhase&&target&&foe&&b.intent.reachable)boardArrow(fieldView.overlay,foe.pos,target.pos,'incoming');
  const controls=el('div',undefined,{class:'battle-footer-controls row'});
  if(b.paper){
    controls.append(note('공명 '+b.paper.gauge+'/10 · '+Math.min(b.round,3)+'/3라운드'));
    if(state.manager&&b.phase==='planning'){
      controls.append(button(b.paper.paused?'시스템전 재개':'시스템전 일시정지',()=>send('paperControl',{command:'pause'})),
        button('미덕 −1',()=>send('paperControl',{command:'virtue'})),
        button('북 마스크 메모 −1',()=>send('paperControl',{command:'note'})),
        button('존속의 잔향 −2',()=>send('paperControl',{command:'echo'})));
    }
  }
  if(self?.sealedHighest?.round===b.round){
    const locked=self.hand?.[self.sealedHighest.index];
    if(locked)controls.append(note('압류 표식 · '+locked.name+' 사본 1장 봉인 · 기대 위력 '+self.sealedHighest.power));
  }
  if(state.manager&&b.phase==='planning'){
    const advance=battleSubmitButton(discardPhase?'라운드 종료':b.postAttackMovement?'효과 처리 마치기':'라운드 진행',
      '라운드 계산 중…','round');
    advance.disabled=awaiting.length>0||moving.length>0;
    if(!discardPhase?.awaiting.length)controls.append(advance);
  }
  if(b.phase==='finished'&&state.battleReport)controls.append(button('전투 통계',openBattleReport));
  if(state.manager&&b.phase==='finished')controls.append(button(state.tutorial&&b.result==='승리'?'스토리 계속':state.tutorial&&b.result==='패배'?'재도전':'전투 종료',()=>send('reset'),true));
  if(b.encounter?.subdueOrder?.length)controls.append(note('제압 순서 · '+b.encounter.subdueOrder.map(key=>({leader:'지휘관',shield:'방패병',sniper:'저격수'})[key]).join(' → ')));
  if(self?.judgmentMark)controls.append(note('죄인의 표식 · 심판자에게 받는 피해 +35% · 직접 합 위력 −6'));
  if(Array.isArray(b.encounter?.rank)&&b.encounter.rank.length)controls.append(note('직전 라운드 피해 순위 · '+b.encounter.rank.map(item=>item.name+' '+item.damage).join(' / ')));
  if(b.encounter?.negotiating)controls.append(note('협상 파훼 · 수금원 공격 정지 · 받는 피해 +25%'));
  const mechanic=b.encounter?.mechanic;
  if(mechanic?.proof!=null)controls.append(note('근무 증명 '+mechanic.proof+'/3'));
  if(mechanic?.elevator)controls.append(note('비상 승강기 · 동력 '+mechanic.elevator.power+'/'+mechanic.elevator.need));
  if(mechanic?.recorded!=null)controls.append(note('기록된 이름 '+mechanic.recorded+'/12'));
  if(mechanic?.coreExposed)controls.append(note('중심 핵 노출 · 적중 '+mechanic.coreHits+'/3'));
  if(mechanic?.warm)controls.append(note('미완의 걸작 · 예열 중'));
  if(b.outcome){
    const result=({proof:'근무 증명 완료',retreat:'손님이 물러남',withdraw:'시작 열로 철수',entry:'미로 입구로 복귀',kindle:'불을 붙이다',clean:'해방의 틈 정화',unseam:'미로의 이음새',dry:'피를 말리다',untie:'테이프를 엉키게 하다',outside:'기록 밖으로',overload:'기록 과부하',wear:'빈칸 잔류',escape:'승강기 탈출',subdue:'중심 핵 분리',stain:'오점 역전',peace:'평화 해소',break:'강제 격파',paid:'완납',seized:'강제 회수',installment:'분할 납부',balance:'균형 회복',blunt:'강제 판결',level:'수평의 정적',clearLine:'조준선 해제',cutCommand:'지휘 차단',railSubdued:'보안반 제압',inspect:'검문 응답'})[b.outcome.kind]||'조우 실패';
    controls.append(note(result+(b.outcome.extract?' · 추출 '+b.outcome.extract.total+'/'+b.outcome.extract.need:'')+
      (b.outcome.orb?' · 개념구 획득':'')));
  }
  const menu=el('details',undefined,{class:'battle-menu'});
  const menuItems=el('div');
  menu.append(el('summary','☰ 전투 메뉴'),menuItems);
  const editControls=battleEditControls();
  if(editControls)menuItems.append(editControls);
  const saves=saveSlotsPanel();
  if(saves)menuItems.append(saves);
  if(!state.iruda&&state.manager&&b.phase==='planning'&&!discardPhase&&!b.postAttackMovement){
    const choices=b.units.filter(u=>!u.enemy&&u.hp>0);
    const settings=formFor('intent',(_,data)=>({target:data.get('target'),foeIntent:data.get('foeIntent')}));
    if(b.intentQueue?.length)settings.append(field('대상을 바꿀 예고',select('foeIntent',
      b.intentQueue.map(intent=>[intent.id,intent.card.name]),b.intentQueue[0].id)));
    settings.append(field('적의 공격 대상',select('target',choices.map(u=>[u.id,u.name]),target?.id)),submit('예고 변경'));
    const adjust=formFor('adjust',(_,data)=>({target:data.get('target'),mind:Number(data.get('mind'))}));
    adjust.append(field('정신력 조정 대상',select('target',choices.filter(u=>!u.collapsed).map(u=>[u.id,u.name]),choices.find(u=>!u.collapsed)?.id)),field('변화량',input('mind',5,'number',{min:-100,max:100,required:true})),submit('정신력 반영'));
    const actions=formFor('adjustActions',(_,data)=>({target:data.get('target'),baseActions:Number(data.get('baseActions'))}));
    const actionTarget=select('target',choices.map(u=>[u.id,u.name]),self?.id||choices[0]?.id);
    const actionAmount=input('baseActions',choices.find(u=>u.id===actionTarget.value)?.baseActions??baseActions,'number',{min:baseActions,max:maxActions,required:true});
    actionTarget.onchange=()=>{actionAmount.value=choices.find(u=>u.id===actionTarget.value)?.baseActions??baseActions;};
    actions.append(field('행동량 조정 대상',actionTarget),field('기본 행동량',actionAmount),submit('행동량 반영'));
    const gm=el('details');gm.append(el('summary','GM 조정'),settings,adjust,actions,button('전투 중단',()=>{if(confirm('현재 전투를 정리할까요?'))send('reset');}));menuItems.append(gm);
  }
  const board=el('section',undefined,{class:'battle-dummy'});
  const topbar=el('div',undefined,{class:'battle-topbar'});
  const heading=el('div');
  heading.append(el('p',b.encounter?.name||'빈 객차',{class:'tag'}),el('h2',b.phase==='finished'?'전투 '+b.result:
    discardPhase?'라운드 '+b.round+' · 손패 버리기':b.postAttackMovement?'라운드 '+b.round+' · 공격 후 효과 처리':'라운드 '+b.round));
  const meters=el('div',undefined,{class:'battle-meters'});
  if(self)meters.append(el('span','체력 '+self.hp+'/'+self.maxHp),el('span','정신력 '+self.mind+'/100'),el('span','위력 '+signed(mentalPower(self.mind)+(self.awakening?awakeningPower:0))));
  if(self)meters.append(el('span','행동량 '+(self.actionLimit??baseActions)),el('span','속도 '+(self.speed??5)));
  if(self?.zero==='crisis')meters.append(el('span','붕괴 직전 · '+self.collapseRound+'라운드 종료'));
  if(collapsed)meters.append(el('span','붕괴 · 자동 표적'));
  if(self?.awakening)meters.append(el('span','각성'));
  if(self?.temptation)meters.append(el('span','유혹 '+self.temptation));
  if(self?.coverCount)meters.append(el('span','원호 방어 '+self.coverCount));
  if(awaiting.length&&b.phase==='planning')meters.append(el('span','행동 대기 '+awaiting.length,{title:awaiting.join(', ')}));
  if (state.iruda) {
    const operator=select('operator',state.roster.map(member=>{
      const unit=b.units.find(candidate=>candidate.id===member.id);
      const indicator=!unit?.hp?' · 전투 불능':unit.ready?' · 확정':'';
      return [member.id,member.name+indicator];
    }),state.me);
    operator.setAttribute('aria-label','조작할 대원');
    operator.className='iruda-operator';
    operator.addEventListener('change',()=>send('switchActor',{target:operator.value}));
    topbar.append(heading,operator,meters,menu);
    const deck=el('dialog',undefined,{'aria-label':'고정 덱'});
    const deckList=el('ul');
    for(const {card,count} of state.fixedDeck)deckList.append(el('li',card.name+' · '+(count?count+'장':'보조 패')));
    deck.append(el('h3',(self?.name||'대원')+' 고정 덱'),deckList,button('닫기',()=>deck.close()));
    menuItems.append(button('고정 덱 보기',()=>deck.showModal()),
      button('전투 나가기',()=>{if(b.phase==='finished'||confirm('전투를 중단할까요?'))send('reset');}));
    board.append(deck);
  }else topbar.append(heading,meters,menu);
  const links=document.createElementNS('http://www.w3.org/2000/svg','svg');
  links.setAttribute('class','battle-action-links');links.setAttribute('aria-hidden','true');
  const forecast=el('section',undefined,{class:'battle-action-forecast',hidden:true,'aria-label':'행동 예고'});
  const renderForecast=match=>{
    if(match)renderActionForecast(forecast,match,b.round);
    else if(!forecast.hidden){
      stopForecastScroll(forecast);
      forecast.hidden=true;
      forecast.replaceChildren();
    }
  };
  const findUnit=id=>b.units.find(unit=>unit.id===id);
  const intentCanClash=(intent,unit)=>!!(intent&&!intent.vanished&&!intent.card.support&&unit?.hp>0&&!unit.blockedRounds&&
    (unit.actionLimit??1)>0&&intent.clashAvailable!==false);
  const victimOf=intent=>findUnit(intent.target??intent.targets?.[0]);
  const allActionNodes=()=>[...fieldView.nodes,...localNodes];
  const linkedId=intent=>intent.actionLink||(intent.clash?(intent.foeIntent||'enemy'):'');
  const pairFor=entry=>{
    const {intent,unit}=entry;
    const enemy=unit.enemy?entry:fieldView.nodes.find(other=>other.unit.enemy&&(other.intent.id||'enemy')===linkedId(intent));
    const linked=enemy?allActionNodes().filter(other=>!other.unit.enemy&&linkedId(other.intent)===(enemy.intent.id||'enemy')):[];
    const left=unit.enemy?(linked.find(other=>other.intent.clash)||linked[0]||entry):entry;
    const right=enemy!==left?enemy:null;
    const clash=!!(right&&left.intent.clash);
    const centerTile=left.intent.targetTile;
    const target=left.intent.card.target==='self'?left.unit:
      victimOf(left.intent)||(centerTile!=null&&gridTileGroups(left.intent.card,left.unit,centerTile,b.units,b.walls).primary);
    return {left,right:right&&{...right,target:victimOf(right.intent)},target,centerTile,clash,
      targets:left.intent.targets?.map(findUnit).filter(Boolean),
      related:clash?linked.filter(other=>other!==left):[],
      intercept:clash&&right.intent.target!==left.unit.id};
  };
  let hoverNode,dragging=false;
  const bindIntentPreview=entry=>{
    const {node}=entry;
    const show=()=>{
      if(dragging)return;
      hoverNode=node;
      renderForecast(pairFor(entry));
    };
    const leave=()=>{
      if(hoverNode!==node)return;
      hoverNode=null;
      renderForecast(null);
    };
    node.addEventListener('pointerenter',event=>{if(event.pointerType!=='touch')show();});
    node.addEventListener('pointerleave',leave);
    node.addEventListener('pointerdown',event=>{
      if(event.pointerType==='touch'){
        show();
        node.setPointerCapture(event.pointerId);
      }
    });
    for(const type of ['pointerup','pointercancel','lostpointercapture']){
      node.addEventListener(type,event=>{if(event.pointerType==='touch')leave();});
    }
    node.addEventListener('focus',()=>{if(node.matches(':focus-visible'))show();});
    node.addEventListener('blur',leave);
    node.addEventListener('click',event=>{
      event.stopPropagation();
      if(!node.onclick)openBattleCard(entry.intent.card,entry.unit);
    });
  };
  for(const entry of fieldView.nodes)bindIntentPreview(entry);
  const nav=el('nav',undefined,{class:'battle-session-nav','aria-label':'전투 중 세션 메뉴'});
  const navItems=el('div',undefined,{id:'battle-session-links',class:'battle-session-links'});
  if(state.iruda){
    navItems.append(button('전투 나가기',()=>{if(b.phase==='finished'||confirm('전투를 중단할까요?'))send('reset');}));
  }else{
    navItems.append(el('a','← 방으로',{href:roomPath(code)}));
    for(const [key,label] of [['character','캐릭터'],['cards','카드 · 덱'],['dialogue','대화창 열기']]){
      navItems.append(button(label,()=>document.querySelector('#tabs [data-tab="'+key+'"]').click()));
    }
  }
  navItems.append(battleSettingsButton());
  nav.append(mobileBattleDisclosure('세션',navItems),navItems);
  const stage=el('div',undefined,{class:'battle-stage-view'});
  const fieldActions=el('div',undefined,{class:'battle-field-actions'});
  fieldView.tools.id='battle-camera-options';
  const cameraActions=el('div',undefined,{class:'battle-camera-actions'});
  cameraActions.append(mobileBattleDisclosure('카메라',fieldView.tools),fieldView.tools);
  fieldActions.append(cameraActions,battleDialoguePanel());
  stage.append(fieldView.frame,links,fieldActions,forecast);
  board.append(topbar,nav,stage);
  board.addEventListener('click',event=>{
    for(const toggle of board.querySelectorAll('.battle-mobile-toggle[aria-expanded=true]')){
      if(!toggle.parentElement.contains(event.target))toggle.setAttribute('aria-expanded','false');
    }
  });
  board.addEventListener('keydown',event=>{
    if(event.key!=='Escape')return;
    renderForecast(null);
    const toggle=event.target.closest('.battle-session-nav,.battle-camera-actions')?.querySelector('.battle-mobile-toggle[aria-expanded=true]');
    if(toggle){toggle.setAttribute('aria-expanded','false');toggle.focus();}
  });
  const poisonAmount=u=>(u.poison||0)+(u.damageOverTime||[]).reduce((sum,dot)=>sum+dot.amount,0);
  const unitStats=el('div',undefined,{class:'stack'});
  for(const u of b.units){
    const chips=el('div',undefined,{class:'chips'});
    const stats=u.enemy?u.enemyIntel?.stats:u;
    const tags=stats?[unitHealthText(stats.hp,stats.maxHp,u.shield)]:['관찰 '+u.intelProgress+'/100'];
    if(!stats&&u.shield>0)tags.push('보호막 '+u.shield);
    if(u.inks)tags.push('영감 · 마젠타 '+u.inks.magenta+' · 시안 '+u.inks.cyan+' · 옐로우 '+u.inks.yellow+' · 블랙 '+u.inks.black);
    if(u.scribeRecord?.through>=b.round)tags.push('녹음 중 · 체력 '+u.scribeRecord.hp+' · 정신력 '+u.scribeRecord.mind);
    if(u.whiteMaze?.through>=b.round)tags.push('하얀 복도 · '+(u.whiteMaze.through-b.round)+'라운드');
    if(u.redBleed)tags.push('출혈 · 위력 '+u.redBleed.power+' · 횟수 '+u.redBleed.count);
    tags.push('속도 '+(u.speed??5));
    if(!u.enemy)tags.push('정신력 '+u.mind+' · 위력 '+signed(mentalPower(u.mind)),'행동량 '+(u.actionLimit??baseActions));
    if(u.coverCount)tags.push('원호 방어 '+u.coverCount);
    for(const name of u.passiveNames||[])tags.push('패시브 · '+name);
    if(u.lethalGuard)tags.push('치명상 방지 '+u.lethalGuard);
    if(u.lateDraw)tags.push('다음 라운드 추가 드로우 '+u.lateDraw);
    if(u.expose)tags.push('취약 '+u.expose);
    if(u.thorns)tags.push('반격 태세 '+u.thorns);
    if(u.rooted)tags.push('속박');
    if(u.commuteDelay)tags.push('지연 '+u.commuteDelay+'/3');
    if(u.whiteMaze?.enemy&&u.whiteMaze.through>=b.round)tags.push('백색 미궁');
    if(u.conceptTape?.through>=b.round)tags.push('릴 테이프 각인');
    if(u.satiety!=null)tags.push('포만감 '+u.satiety+'/5');
    if(u.redBleed?.count)tags.push('출혈 위력 '+u.redBleed.power+' · 횟수 '+u.redBleed.count);
    if(u.temporaryShield)tags.push('이번 라운드 보호막 '+u.temporaryShield);
    if(poisonAmount(u))tags.push('지속 피해 '+poisonAmount(u));
    if(u.blockedRounds)tags.push('행동 불가 · '+u.blockedRounds+'라운드');
    if(u.actionPenalty)tags.push('행동량 −'+u.actionPenalty);
    if(u.regen)tags.push('지속 회복 '+u.regen);
    for(const [label,value,unit] of [
      ['입히는 피해',u.outgoingDamage,''],['입히는 피해',u.outgoingDamagePercent,'%'],
      ['받는 피해',u.incomingDamage,''],['받는 피해',u.incomingDamagePercent,'%']
    ])if(value)tags.push(label+' '+signed(value)+unit);
    tags.push(...combatStatusLabels(u));
    if(u.temptation)tags.push('유혹 '+u.temptation);
    if(u.awakening)tags.push('각성 · 위력 +'+awakeningPower);
    if(u.clashStreak)tags.push('합 연승 '+u.clashStreak);
    if(u.clashMemory)tags.push('다음 합 '+signed(u.clashMemory));
    if(u.delayedStrike?.length)tags.push('지연 타격 예약 '+u.delayedStrike.reduce((sum,entry)=>sum+entry.amount,0));
    if(u.damageDebt?.length)tags.push('유예 피해 '+u.damageDebt.reduce((total,entry)=>total+entry.amount,0));
    if(u.nextPowerPercent)tags.push('다음 판정 '+signed(u.nextPowerPercent)+'%');
    if(u.nextPower)tags.push('다음 판정 '+signed(u.nextPower));
    if(u.collapsed||u.zero)tags.push(u.collapsed?'붕괴 · 개념화':u.zero==='crisis'?'붕괴 직전 · '+u.collapseRound+'라운드 종료':'폭주 위기');
    tags.push(...stackLabels(u));
    chips.append(...tags.map(t=>el('span',t)));
    unitStats.append(button(u.name+(u.bot&&!u.enemy?' · 봇':''),()=>{participants.close();inspect(u);}),chips);
  }
  const log=el('ol',undefined,{class:'log'});
  log.append(...b.log.slice().reverse().map(t=>el('li',t)));
  const activity=battleDialog('전투 기록',log), participants=battleDialog('참가자 상태',unitStats);
  menuItems.append(button('전투 기록',()=>activity.showModal()),button('참가자 상태',()=>participants.showModal()));
  if(!state.iruda)addStoryButtons(menuItems);
  if(state.canGrantRewards)menuItems.append(button('GM 보상 지급',openRewardGrant));
  if(b.paper){
    const mechanics=battleDialog('시스템 파괴전 규칙',section('페이퍼 마스크',
      note('3라운드가 끝나거나 공명이 10에 도달하면 전원이 흡수됩니다.'),
      note('대화·캐릭터·카드·덱 탭 이동은 즉시 차단됩니다. 보스 정보를 오래 열면 정보창이 봉인됩니다.'),
      note('2·3라운드 시작에 저지불가 카드부터 파괴됩니다. 대화가 몰리면 그 라운드 동안 입력이 잠깁니다.'),
      note('계획이 90초 동안 확정되지 않으면 미확정 행동은 카드 미사용으로 처리됩니다.')));
    menuItems.append(button('시스템 파괴전 규칙',()=>mechanics.showModal()));
    board.append(mechanics);
  }
  board.append(activity,participants);
  const inspect=(u,keywordName)=>{
    const focusKeyword=modal=>{
      if(!keywordName)return;
      const target=[...modal.querySelectorAll('[data-active-keyword]')].find(node=>node.dataset.activeKeyword===keywordName);
      target?.focus({preventScroll:true});
      target?.scrollIntoView({block:'nearest'});
      target?.click();
    };
    if(b.paper&&u.enemy){
      if(state.battle.paper.intelSealed){paperOverlay('notice','더 볼 것이 없습니다.',1700);return;}
      paperIntel?.remove();
      const present=state.battle.units.find(unit=>unit.id===u.id);
      const detail=el('div',undefined,{class:'paper-intel-content'});
      detail.append(unitIntelInspection(present).content);
      const modal=battleDialog(present.enemyIntel?.displayName||present.name,detail);
      modal.classList.add('unit-inspection');
      modal.dataset.stage=state.battle.paper.intelStage;
      modal.classList.toggle('paper-intel-distorted',state.battle.paper.intelStage>0);
      paperIntel=modal;
      modal.addEventListener('close',()=>{modal.remove();if(paperIntel===modal)paperIntel=null;paperHeartbeat();},{once:true});
      document.body.append(modal);modal.showModal();focusKeyword(modal);paperHeartbeat();
      return;
    }
    const {content,overview:detail}=unitIntelInspection(u);
    const portrait=battleArt(u,u.pose||'idle');
    if(portrait)detail.prepend(el('img',undefined,{src:portrait,alt:u.name,class:'character-art-preview-image'}));
    if(u.lethalGuard)detail.append(note('치명상 방지 '+u.lethalGuard));
    if(u.lateDraw)detail.append(note('다음 라운드 추가 드로우 '+u.lateDraw));
    if(u.expose)detail.append(note('취약 '+u.expose));
    if(u.thorns)detail.append(note('반격 태세 '+u.thorns));
    if(u.rooted)detail.append(note('속박'));
    if(u.temporaryShield)detail.append(note('이번 라운드 보호막 '+u.temporaryShield));
    if(poisonAmount(u))detail.append(note('지속 피해 '+poisonAmount(u)));
    if(u.blockedRounds)detail.append(note('행동 불가 · '+u.blockedRounds+'라운드'));
    if(u.actionPenalty)detail.append(note('행동량 −'+u.actionPenalty));
    if(u.regen)detail.append(note('지속 회복 '+u.regen));
    detail.append(...combatStatusLabels(u).map(note));
    if(u.temptation)detail.append(note('유혹 '+u.temptation+' · 종료 시 정신력 '+mentalCrisisThreshold+' 이하이고 유혹 '+temptationLimit+' 이상이면 정신력 −'+temptationStrain));
    if(u.awakening)detail.append(note('각성 · 판정 위력 +'+awakeningPower));
    if(u.clashStreak)detail.append(note('합 연승 '+u.clashStreak));
    if(u.clashMemory)detail.append(note('다음 합 '+signed(u.clashMemory)));
    if(u.delayedStrike?.length)detail.append(note('지연 타격 · '+u.delayedStrike.map(({round,amount})=>round+'라운드 종료 '+amount).join(' / ')));
    if(u.damageDebt?.length){
      const installments=new Map();
      for(const {round,amount} of u.damageDebt)installments.set(round,(installments.get(round)||0)+amount);
      detail.append(note('유예 피해 · '+[...installments].map(([round,amount])=>round+'라운드 종료 '+amount).join(' / ')));
    }
    if(u.nextPowerPercent)detail.append(note('다음 판정 '+signed(u.nextPowerPercent)+'%'));
    if(u.nextPower)detail.append(note('다음 판정 '+signed(u.nextPower)));
    if(u.coverCount)detail.append(note('원호 방어 '+u.coverCount));
    for(const slot of u.shieldSlots||[]){
      detail.append(note('보호막 '+slot.amount+(slot.cap?'/'+slot.cap:'')+
        (slot.temporary?' · 이번 라운드':slot.through!=null?' · '+(slot.through-b.round+1)+'라운드':'')));
    }
    const old=board.querySelector('.unit-inspection');
    old?.remove();
    const dialog=battleDialog(u.name,content);
    dialog.classList.add('unit-inspection');
    board.append(dialog);dialog.showModal();focusKeyword(dialog);
  };
  const unitAt=i=>b.units.find(u=>u.pos===i&&u.hp>0)||b.units.find(u=>u.pos===i);
  const dock=el('div',undefined,{class:'battle-dock'});
  const status=el('p','',{class:'battle-turn-status','aria-live':'polite'});
  if(b.survival){
    const {stage,count,available}=b.survival;
    const status=note('존속 '+stage+'/3단계 · 내보인 개념구 '+count+'/3');
    controls.append(status);
    if(b.phase==='planning'&&available.length){
      const orbNames={orbDarkHalo:'어둠의 고리',orbSurvivalNail:'존속의 못'};
      const orb=select('survivalOrb',available.map(id=>[id,orbNames[id]||id]),available[0]);
      controls.append(field('내보일 개념구',orb),button('개념구 내보이기',()=>send('survivalPresent',{orb:orb.value})));
    }
  }
  const footer=el('div',undefined,{class:'battle-dock-footer'});
  footer.append(controls);
  dock.append(status,footer);
  board.append(dock);
  const bindHandView=self&&addBattleCardZones(board,footer,b,self);
  if(self&&!active&&!discardPhase?.canConfirm){
    const readOnly=el('fieldset',undefined,{class:'battle-hand battle-hand-readonly'});
    const legend=el('legend',undefined,{'aria-live':'polite'});
    const row=el('div',undefined,{class:'battle-card-fan'});
    readOnly.append(legend,row);
    dock.insertBefore(readOnly,footer);
    bindHandView(aux=>{
      const cards=aux?self.auxHand||[]:self.hand;
      legend.textContent=(aux?'보조 패 ':'손패 ')+cards.length+'장';
      row.replaceChildren(...cards.map(card=>{
        const detail=button('',()=>openBattleCard(card,self));
        detail.className='battle-skill';
        detail.dataset.kind=card.role;
        detail.dataset.card=card.id;
        fillBattleHandCard(detail,card,self);
        return detail;
      }));
    });
  }
  const lastRound=b.log.findLastIndex(line=>/^라운드 \d+ 처리$/.test(line));
  if(lastRound>=0){
    const latest=b.log.slice(lastRound);
    const result=el('div',undefined,{class:'battle-result-strip'});
    result.append(el('span',latest.at(-1)),button('전투 기록',()=>activity.showModal()));
    fieldActions.append(result);
  }
  const judgmentArt=(entry,pose)=>battleArt(b.units.find(unit=>unit.id===entry.id)||entry,pose,entry.form);
  const cinematic=battleCinematic({...fieldView,board},judgmentArt);
  board.addEventListener('battle-playback-end',()=>queueMicrotask(flushRemoteRender));
  if(b.judgments?.length)menuItems.append(button('지난 판정 다시 보기',()=>openBattleJudgments(b.judgments,cinematic,effectSentence)));
  queueBattleJudgments(b,cinematic,effectSentence);
  if(b.poses?.length){
    const frames=b.poses.map(event=>{
      const unit=b.units.find(entry=>entry.id===event.id);
      return {unit,event,src:unit&&battleArt(unit,event.pose,event.form)};
    }).filter(frame=>frame.src);
    if(frames.length){
      const content=el('div',undefined,{class:'stack'}), visual=el('div',undefined,{class:'character-art-preview'});
      const caption=el('p',undefined,{'aria-live':'polite'});
      let index=0;
      const show=()=>{
        const {src,unit,event}=frames[index];
        const label=artPoseLabel(event.form,event.pose);
        visual.replaceChildren(el('img',undefined,{src,alt:unit.name+' '+label}));
        caption.textContent=(index+1)+'/'+frames.length+' · '+unit.name+' · '+artForms[event.form]+' · '+label;
      };
      content.append(visual,caption,button('다음 자세',()=>{index=(index+1)%frames.length;show();}));
      const replay=battleDialog('지난 라운드 연출',content);
      board.append(replay);
      menuItems.append(button('지난 라운드 연출',()=>{index=0;show();replay.showModal();}));
    }
  }
  let linkFrame=0;
  function drawActionLinks(){
    linkFrame=0;
    if(!board.isConnected)return;
    links.replaceChildren();
    const bounds=links.getBoundingClientRect();
    const centerOf=element=>{
      if(!element)return null;
      const rect=element.getBoundingClientRect();
      return [rect.left+rect.width/2-bounds.left,rect.top+rect.height/2-bounds.top];
    };
    const arrow=(from,to,tone)=>{
      if(!from||!to)return;
      const [x,y]=from,[u,v]=to,angle=Math.atan2(v-y,u-x);
      const path=document.createElementNS('http://www.w3.org/2000/svg','path');
      const wing=offset=>[u-9*Math.cos(angle+offset),v-9*Math.sin(angle+offset)].join(' ');
      path.setAttribute('d',`M ${x} ${y} L ${u} ${v} M ${wing(-.5)} L ${u} ${v} L ${wing(.5)}`);
      path.setAttribute('class',tone);
      links.append(path);
    };
    const nodes=new Map(fieldView.nodes.map(entry=>[entry.intent.id||'enemy',entry]));
    for(const entry of localNodes)nodes.set(entry.intent.id,entry);
    const positionOf=id=>id===self?.id?linkPosition:b.allyActions?.find(action=>action.attacker===id)?.pos??b.units.find(unit=>unit.id===id)?.pos;
    const anchored=new Set();
    const replies=new Map();
    for(const entry of nodes.values()){
      if(entry.unit.enemy)continue;
      const action=entry.intent,position=positionOf(entry.unit.id);
      const from=position!==entry.unit.pos?centerOf(fieldView.tiles[position])||centerOf(entry.node):centerOf(entry.node);
      const opposing=nodes.get(action.actionLink||(action.clash?(action.foeIntent||'enemy'):''));
      if(opposing){
        const other=centerOf(opposing.node);
        if(opposing.unit.enemy&&(action.clash||action.card.role==='guard')){
          const mid=from.map((value,index)=>(value+other[index])/2);
          arrow(from,mid,action.clash?'clashing':'outgoing');
          arrow(other,mid,action.clash?'clashing':'incoming');
          anchored.add(opposing.intent.id||'enemy');
        }else{
          arrow(from,other,'outgoing');
          if(opposing.unit.enemy&&opposing.intent.target===entry.unit.id)replies.set(opposing.intent.id||'enemy',from);
        }
      }else if(action.targetTile!=null)arrow(from,centerOf(fieldView.tiles[action.targetTile]),'outgoing');
      else for(const id of action.targets||[])arrow(from,centerOf(fieldView.tiles[positionOf(id)]),'outgoing');
    }
    for(const [id,entry] of nodes)if(entry.unit.enemy&&!anchored.has(id)){
      const to=positionOf(entry.intent.target);
      if((entry.intent.reachable||intentCanClash(entry.intent,entry.unit))&&gridCardHasReach(entry.intent.card,entry.unit.pos,to,b.walls))
        arrow(centerOf(entry.node),replies.get(id)||centerOf(fieldView.tiles[to]),'incoming');
    }
  }
  const scheduleLinks=()=>{if(!linkFrame)linkFrame=requestAnimationFrame(drawActionLinks);};
  battleLayoutObserver=new ResizeObserver(scheduleLinks);
  battleLayoutObserver.observe(fieldView.frame);
  let localNodes=[];
  let linkPosition=self?.pos;
  board.addEventListener('pointermove',scheduleLinks);
  board.addEventListener('wheel',scheduleLinks);
  fieldView.tools.addEventListener('click',scheduleLinks);
  if(b.phase==='planning'&&!discardPhase&&self?.hp&&self.instantMove>0){
    const barriers=new Set([...occupied,...(b.extraWalls||[]).filter(wall=>wall.ownerSide!==self.enemy).map(wall=>wall.index)]);
    const routes=self.rooted||self.blockedRounds?new Map():gridPaths(self.pos,self.instantMove,barriers,terrain);
    const key=[b.id,b.round,self.pos,self.instantMove].join(':');
    if(instantMoveDraft?.key!==key)instantMoveDraft={key,pos:null};
    if(!routes.get(instantMoveDraft.pos)?.length)instantMoveDraft.pos=null;
    const commit=button('즉시 이동 확정',()=>{battleDraft=null;send('instantMove',{pos:instantMoveDraft.pos});},true);
    controls.append(commit,button('남은 즉시 이동력 넘기기',()=>send('instantMove',{skip:true})));
    const showSelection=()=>{
      const selected=instantMoveDraft.pos;
      const path=routes.get(selected)||[];
      commit.disabled=!path.length;
      for(const [pos,tile] of fieldView.tiles.entries()){
        tile.classList.toggle('picked',pos===selected);
        tile.classList.toggle('path-cell',path.includes(pos));
        if(routes.get(pos)?.length)tile.setAttribute('aria-pressed',String(pos===selected));
      }
      status.textContent='즉시 이동력 '+self.instantMove+' · '+(path.length?
        '이동력 '+gridTravelCost(path,terrain)+'을 사용합니다. 즉시 이동을 확정하세요.':'이동할 칸을 선택하세요.');
    };
    for(const [pos,path] of routes){
      if(!path.length)continue;
      const tile=fieldView.tiles[pos];
      tile.classList.add('instant-move-tile');
      tile.setAttribute('aria-label','즉시 이동 · 이동력 '+gridTravelCost(path,terrain)+' 사용');
      tile.onclick=()=>{instantMoveDraft.pos=pos;showSelection();};
    }
    showSelection();
    scheduleLinks();
    return board;
  }
  if(!active){
    fieldView.overlay.replaceChildren();scheduleLinks();
    fieldView.tiles.forEach((tile,i)=>{const u=unitAt(i);tile.setAttribute('aria-disabled',String(!u));if(u)tile.onclick=()=>inspect(u);});
    if(discardPhase?.canConfirm)renderBattleDiscard(b,self,dock,footer,controls,status);
    else if(discardPhase)status.textContent=discardPhase.awaiting.length?
      (discardPhase.confirmed?'버리기 확정 · ':'')+'버리기 대기 · '+discardPhase.awaiting.join(', '):'라운드 종료 대기';
    else status.textContent=b.phase==='finished'?'전투 '+b.result:movementPhase?
      (moving.length?'즉시 이동 대기 · '+moving.join(', '):'GM이 공격 후 효과 처리를 마칠 때까지 기다려 주세요.'):
      self?.blockedRounds?'행동 불가 · 이번 라운드에는 이동하거나 행동할 수 없어요.':awaiting.length?'행동 확정 대기 · '+awaiting.join(', '):state.manager?'라운드를 진행할 수 있어요.':'GM이 라운드를 진행할 때까지 기다려 주세요.';
    return board;
  }
  const planned=self.plan;
  const draftKey=b.round+':'+self.id+(collapsed?':collapsed':crisis?':crisis':'');
  if(!battleDraft||battleDraft.key!==draftKey){
    battleDraft={key:draftKey,card:planned?.card??(planned?'':null),handChoice:planned?.handChoice??null,targetTile:planned?.targetTile??null,pos:planned?.pos??self.pos,targets:planned?.targets??[],clash:!!planned?.clash,stance:planned?.stance||(planned?.clash?'clash':'unopposed'),copyId:planned?.copyId||'',vow:planned?.vow||self.crisisVow||''};
    battleDraft.foeIntent=planned?.foeIntent||'';
    battleDraft.actionLink=planned?.actionLink||'';
    battleDraft.tagSelections=planned?.tagSelections;
    battleDraft.autoTargets=[...(planned?.autoTargets||[])];
    battleDraft.autoTargetTile=planned?.autoTargetTile??null;
  }
  const editable=!self.ready;
  const actionLimit=self.actionLimit??baseActions;
  const realHand=self.hand, auxHand=self.auxHand||[], battleCards=[...realHand,...auxHand];
  const freeActions=Number(battleCards.some(card=>card.freeAction));
  const slotCount=Math.max(1,actionLimit+freeActions);
  const actionFields=({card=null,handChoice=null,targets=[],clash=false,stance,foeIntent='',copyId='',targetTile=null,actionLink='',tagSelections}={})=>({card,handChoice,targets,clash,foeIntent,actionLink,stance:stance||(clash?'clash':'unopposed'),copyId,targetTile,tagSelections});
  const draft=editable?battleDraft:{...planned};
  draft.slots??=(draft.cards||[draft]).map(actionFields);
  draft.slots.length=Math.min(draft.slots.length,slotCount);
  while(draft.slots.length<slotCount)draft.slots.push(actionFields());
  if(!actionLimit&&!freeActions)Object.assign(draft,actionFields({card:''}));
  if(draft.slot==null||draft.slot>=slotCount){
    draft.slot=0;
    Object.assign(draft,actionLimit||freeActions?draft.slots[0]:actionFields({card:''}));
  }
  const slotChoices=()=>draft.slots.map((slot,index)=>index===draft.slot?actionFields(draft):slot);
  const otherCards=()=>slotChoices().filter((_,i)=>i!==draft.slot);
  function projectedCards(slots){
    let active=self.cardAdjustments;
    return slots.map(slot=>{
      const original=battleCards.find(card=>card.id===slot.card);
      const {card,used}=projectBattleCard(original,active,b.round);
      active=spendBattleCardChanges(active,used);
      return card;
    });
  }
  const queue=el('div',undefined,{class:'battle-action-queue','aria-label':'예약한 카드 순서'});
  const queueSlots=draft.slots.map((_,index)=>button('',()=>{
    draft.slots[draft.slot]=actionFields(draft);
    draft.slot=index;
    Object.assign(draft,draft.slots[index]);
    refresh();
  }));
  queue.append(...queueSlots);
  queue.hidden=slotCount<=1;
  const canMove=pos=>paths.has(pos);
  let moveMode=false;
  const hand=el('fieldset',undefined,{class:'battle-hand'}), handRows=el('div',undefined,{class:'battle-card-fan'});
  const handTitle=el('legend',undefined,{'aria-live':'polite'});
  const emptyHand=note('보조 패에 카드가 없습니다.');
  emptyHand.hidden=true;
  hand.append(handTitle,handRows,emptyHand);
  const handItems=[];
  let touchCardDrag=null,lastTouchCard=null;
  for(const [cards,aux] of [[realHand,false],[auxHand,true]]){
    const zone=aux?'aux':'hand';
    const entries=cards.map((card,index)=>({card,key:zone+':'+index,locked:!aux&&self.sealedHighest?.round===b.round&&self.sealedHighest.index===index}));
    entries.sort((a,c)=>Number(a.locked||!cardUsable(self,a.card,b.round))-Number(c.locked||!cardUsable(self,c.card,b.round)));
    const selection=[{card:{id:'',name:'이동만 / 대기'},key:'pass'},...entries];
    for(const [index,{card,key,locked}] of selection.entries()){
      const label=el('button',undefined,{type:'button',class:'battle-skill',disabled:!editable||!!card.id&&!cardUsable(self,card)});
      label.dataset.kind=card.role||'pass';
      label.dataset.card=card.id;
      label.dataset.handChoice=key;
      if(locked)label.dataset.locked='true';
      label.draggable=editable&&!!card.id;
      const selectForDrag=()=>{
        if(draft.handChoice===key)return;
        Object.assign(draft,actionFields({card:card.id,handChoice:key}));
        moveMode=false;
        refresh();
      };
      label.ondragstart=event=>{
        if(label.disabled||!card.id||touchCardDrag){event.preventDefault();return;}
        selectForDrag();
        event.dataTransfer.setData('application/x-conceptterra-action',card.id);
        event.dataTransfer.effectAllowed='link';
      };
      if(editable&&card.id)bindTouchCardDrag(label,card.name,selectForDrag);
      label.onclick=event=>{
        if(event.detail&&lastTouchCard===label){lastTouchCard=null;return;}
        const next=draft.handChoice===key?null:card.id;
        Object.assign(draft,actionFields({card:next,handChoice:next===null?null:key}));
        moveMode=false;

        refresh();
      };
      fillBattleHandCard(label,card,self);
      const direction=index-(selection.length-1)/2;
      label.style.setProperty('--fan-position',String(Math.max(-3,Math.min(3,direction))));
      label.style.setProperty('--fan-bend',String(Math.min(3,Math.abs(direction))));
      const item=el('div',undefined,{class:'battle-hand-item'});
      item.append(label);
      if(card.id){
        const detail=button('상세',()=>{
          const slots=slotChoices();
          if(draft.handChoice!==key)slots[draft.slot]={card:card.id,handChoice:key};
          openBattleCard(projectedCards(slots)[draft.slot]||card,self);
        });
        detail.className='battle-hand-detail';
        detail.setAttribute('aria-label',card.name+' 상세');
        item.append(detail);
      }
      handItems.push({item,aux});
      handRows.append(item);
    }
  }
  let visibleHand=0;
  handRows.addEventListener('scroll',()=>{battleHandView.scroll[visibleHand]=handRows.scrollLeft;});
  bindHandView(aux=>{
    visibleHand=Number(aux);
    const cards=aux?auxHand:realHand;
    handTitle.textContent=(aux?'보조 패 ':'손패 ')+cards.length+'장';
    emptyHand.hidden=!aux||cards.length>0;
    for(const entry of handItems)entry.item.hidden=entry.aux!==aux;
    const scroll=battleHandView.scroll[visibleHand];
    if(handRows.isConnected)handRows.scrollLeft=scroll;
    else if(scroll)requestAnimationFrame(()=>{if(handRows.isConnected)handRows.scrollLeft=scroll;});
  });
  const marker=el('span','이동 예정',{class:'battle-move-marker','aria-hidden':'true'});
  const setup=el('div',undefined,{class:'battle-selection'});
  const moveInfo=el('span');
  const tileMode=button('이동 칸 선택',()=>{moveMode=!moveMode;refresh();});
  const clash=select('stance',[['unopposed','일방행동'],['clash','합'],['intercept','가로채기']],draft.stance||'unopposed');
  const clashLabel=field('공격 방식',clash,'inline');
  const foeIntent=select('foeIntent',(b.intentQueue||[]).map(intent=>[intent.id,
    (b.units.find(unit=>unit.id===intent.attacker)?.name||'적')+' · '+intent.card.name]),draft.foeIntent||'');
  const foeIntentLabel=field('합을 걸 예고',foeIntent,'inline');
  foeIntentLabel.hidden=!b.intentQueue;
  foeIntent.disabled=!editable;
  foeIntent.onchange=()=>{draft.foeIntent=foeIntent.value;refresh();};
  const copy=select('copyId',[['','선택']],draft.copyId||'');
  copy.disabled=!editable;
  const copyLabel=field('복제할 손패 카드',copy,'battle-discard');
  const vow=select('crisisVow',[['','지킬 뜻을 선택하세요'],...Object.entries(crisisVows)],draft.vow||'');
  vow.disabled=!editable||!!self.crisisVow;
  const vowLabel=field('지킬 뜻',vow,'battle-discard');
  const vowInfo=el('p',undefined,{class:'battle-turn-status'});
  if(crisis||collapsed)dock.prepend(vowInfo);
  if(collapsed)vowInfo.textContent='붕괴 · 카드와 이동 위치를 선택할 수 있어요. 공격 표적은 피아 구분 없이 사거리 내에서 가까운 순서로 결정돼요.';
  vow.onchange=()=>{draft.vow=vow.value;refresh();};
  const commit=battleSubmitButton('행동 확정','행동 확정 중…','plan',()=>({
    vow:draft.vow,cards:slotChoices().filter(slot=>slot.card),pos:draft.pos,
    autoTargets:draft.autoTargets,autoTargetTile:draft.autoTargetTile
  }));
  const direct=el('details',undefined,{class:'battle-selection battle-auto-targets'});
  const directList=el('div',undefined,{class:'row'});
  const directUnits=b.units.filter(unit=>unit.hp>0);
  const addTarget=select(undefined,[['','고르기'],...directUnits.map(unit=>[unit.id,unit.name])],'');
  const tileOptions=Array.from({length:gridSize},(_,tile)=>{
    const {x,y}=gridPoint(tile);
    return [tile,String.fromCharCode(65+x)+(y+1)];
  }).filter(([tile])=>!b.walls.includes(tile));
  const directTile=select(undefined,[['','고르기'],...tileOptions],draft.autoTargetTile??'');
  directTile.disabled=!editable;
  directTile.onchange=()=>{draft.autoTargetTile=directTile.value===''?null:Number(directTile.value);};
  const refreshDirect=()=>{
    const ids=draft.autoTargets||[];
    directList.replaceChildren(...ids.map((id,index)=>{
      const label=(index+1)+'. '+(directUnits.find(unit=>unit.id===id)?.name||'대상');
      if(!editable)return el('span',label);
      const remove=button(label+' 삭제',()=>{
        draft.autoTargets=ids.filter(selected=>selected!==id);
        refreshDirect();
        addTarget.focus();
      });
      return remove;
    }));
    for(const option of addTarget.options)option.disabled=ids.includes(option.value);
    addTarget.disabled=!editable||ids.length>=8;
  };
  addTarget.onchange=()=>{
    if(!addTarget.value)return;
    draft.autoTargets=[...(draft.autoTargets||[]),addTarget.value];
    addTarget.value='';
    refreshDirect();
  };
  direct.open=!!(draft.autoTargets?.length||draft.autoTargetTile!=null);
  direct.append(el('summary','자동 발동 대상 직접 지정'),
    note('직접 지정 방식으로 설정한 효과에만 적용돼요. 유닛은 추가한 순서대로 시도합니다.'),
    field('자동 발동 대상 추가',addTarget),directList,field('자동 발동 광역 중심 칸',directTile));
  refreshDirect();
  const cancel=button('선택 초기화',()=>{
    draft.slots=Array.from({length:slotCount},()=>actionFields());
    Object.assign(draft,actionFields({card:actionLimit||freeActions?null:''}),{slot:0,pos:self.pos});
    draft.autoTargets=[];
    draft.autoTargetTile=null;
    directTile.value='';
    refreshDirect();
    moveMode=false;
    refresh();
  });
  const tagPicker=el('div',undefined,{class:'stack battle-card-tag-picker'});
  setup.append(moveInfo,tileMode,clashLabel,foeIntentLabel,copyLabel,tagPicker);
  function renderTagPicker(card){
    tagPicker.replaceChildren();
    tagPicker.hidden=true;
    if(!editable)return;
    const zones={hand:realHand,deck:self.piles?.deck||[],grave:[...(self.piles?.grave||[])].reverse(),
      ...self.tagCardZones,field:card?[card]:[]};
    for(const [index,effect] of (card?.effects||[]).entries()){
      if(effect.kind!=='changeCardTags'||effect.cardOrder!=='manual')continue;
      tagPicker.hidden=false;
      const allowed=effect.cardZone==='any'?Object.keys(zones).filter(zone=>zone!=='library'):[effect.cardZone];
      const values=[];
      const options=[['','선택 안 함']];
      const matches=c=>(effect.cardFilter!=='specific'||[c.id,c.tagOrigin,c.shareOrigin].includes(effect.selectedCardId))&&
        (effect.cardFilter!=='named'||c.name===effect.selectedCardName)&&
        (!effect.selectedCardTag||c.cardTags?.includes(effect.selectedCardTag));
      for(const zone of allowed){
        const pile=zones[zone]||[];
        const prefix=zone==='hand'?'hand':zone==='auxHand'?'aux':null;
        const available=prefix?pile.filter((_,i)=>!slotChoices().some(slot=>slot.handChoice===prefix+':'+i)):pile;
        const counts=new Map(),ordinals=new Map();
        for(const c of available)counts.set(c.id,(counts.get(c.id)||0)+1);
        for(const c of available){
          const ordinal=ordinals.get(c.id)||0;
          ordinals.set(c.id,ordinal+1);
          if(!matches(c))continue;
          const count=counts.get(c.id);
          values.push({zone,id:c.id,ordinal,count});
          options.push([String(values.length),cardSelectionZones[zone]+' · '+c.name+(count>1?' · '+(ordinal+1)+'번째':'')]);
        }
      }
      const selected=draft.tagSelections?.[index];
      const selectedIndex=values.findIndex(choice=>choice.zone===selected?.zone&&
        (choice.zone==='field'||choice.id===selected.id&&choice.ordinal===selected.ordinal&&choice.count===selected.count));
      if(selected&&selectedIndex<0)delete draft.tagSelections[index];
      const picker=select(undefined,options,selectedIndex<0?'':String(selectedIndex+1));
      picker.disabled=!values.length;
      picker.onchange=()=>{
        const selections=draft.tagSelections??={};
        if(picker.value)selections[index]=values[Number(picker.value)-1];
        else delete selections[index];
      };
      tagPicker.append(field('직접 선택 · '+effect.changedCardTags.join(', ')+' '+(effect.cardTagMode==='remove'?'제거':'부여'),picker));
      if(!values.length)tagPicker.append(note('설정한 구역에 조건과 일치하는 카드가 없어요.'));
    }
  }
  if(crisis)setup.prepend(vowLabel);
  const planning=el('div',undefined,{class:'battle-planning-controls'});
  planning.append(queue,setup,direct);
  dock.insertBefore(planning,footer);
  dock.insertBefore(hand,footer);
  if(editable)controls.prepend(cancel,commit);
  else controls.prepend(button('확정 취소 · 수정',()=>send('unplan')));
  clash.onchange=()=>{
    draft.stance=clash.value;draft.clash=draft.stance!=='unopposed';
    if(projectedCards(slotChoices())[draft.slot]?.role==='guard'){
      if(draft.clash)draft.targets=[];
      draft.actionLink=draft.clash?(draft.foeIntent||'enemy'):'';
    }
    refresh();
  };
  copy.onchange=()=>{draft.copyId=copy.value;refresh();};


  let localSignature='';
  function updateActionLinks(slots){
    const signature=JSON.stringify(slots);
    if(editable&&signature!==localSignature){
      localSignature=signature;
      for(const entry of localNodes){
        if(hoverNode===entry.node){hoverNode=null;renderForecast(null);}
        entry.node.remove();
      }
      localNodes=[];
      const token=fieldView.tokens.get(self.id);
      if(token){
        token.querySelector('.battle-draft-nodes')?.remove();
        const row=el('div',undefined,{class:'battle-intent-nodes battle-draft-nodes'});
        const projected=projectedCards(slots);
        for(const [index,slot] of slots.entries()){
          const card=projected[index];
          if(!card)continue;
          const node=el('button',String(index+1),{type:'button',class:'battle-intent-node allied','aria-label':'내 행동 '+(index+1)+' · '+card.name,draggable:'true'});
          node.onpointerdown=event=>event.stopPropagation();
          const chooseSlot=()=>{draft.slots[draft.slot]=actionFields(draft);draft.slot=index;Object.assign(draft,slot);};
          node.onclick=event=>{event.stopPropagation();chooseSlot();refresh();};
          node.ondragstart=event=>{chooseSlot();refresh();event.dataTransfer.setData('application/x-conceptterra-action',card.id);event.dataTransfer.effectAllowed='link';};
          row.append(node);
          const entry={unit:self,node,intent:{...slot,id:'draft:'+index,card}};
          localNodes.push(entry);
          bindIntentPreview(entry);
        }
        if(row.childElementCount)token.append(row);
      }
    }
    scheduleLinks();
  }
  const dropTargets=new WeakMap();
  const dropTargetFor=element=>{
    const target=element?.closest('[data-intent-id],[data-unit-id],[data-tile]');
    return dropTargets.has(target)?target:null;
  };
  const targetAt=(x,y)=>dropTargetFor(document.elementFromPoint(x,y));
  let dragTarget=null;
  function previewDrop(target){
    if(dragTarget===target)return;
    dragTarget=target;
    renderForecast(dropTargets.get(target)?.preview()||null);
  }
  function endDragPreview(){
    dragging=false;
    dragTarget=null;
    renderForecast(null);
  }
  function bindTouchCardDrag(label,name,selectForDrag){
    label.classList.add('touch-target-card');
    label.addEventListener('pointerdown',event=>{
      if(event.pointerType!=='touch'||!event.isPrimary||label.disabled||touchCardDrag)return;
      lastTouchCard=null;
      touchCardDrag={id:event.pointerId,label,x:event.clientX,y:event.clientY};
      label.setPointerCapture(event.pointerId);
    });
    const owns=event=>touchCardDrag?.id===event.pointerId&&touchCardDrag.label===label;
    label.addEventListener('pointermove',event=>{
      if(!owns(event))return;
      const drag=touchCardDrag;
      if(!drag.ghost){
        if(label.disabled||Math.abs(event.clientY-drag.y)<9||Math.abs(event.clientY-drag.y)<=Math.abs(event.clientX-drag.x))return;
        dragging=true;
        hoverNode=null;
        renderForecast(null);
        drag.previous=actionFields(draft);
        drag.moveMode=moveMode;
        selectForDrag();
        drag.ghost=el('div',name,{class:'battle-touch-card-ghost','aria-hidden':'true'});
        board.append(drag.ghost);
        label.classList.add('touch-card-dragging');
      }
      event.preventDefault();
      drag.ghost.style.left=event.clientX+'px';
      drag.ghost.style.top=event.clientY+'px';
      const target=targetAt(event.clientX,event.clientY);
      if(target!==drag.target){
        previewDrop(target);
        drag.target?.classList.remove('touch-card-drop-target');
        target?.classList.add('touch-card-drop-target');
        drag.target=target;
      }
    },{passive:false});
    const finish=(event,drop)=>{
      if(!owns(event))return;
      const drag=touchCardDrag;
      touchCardDrag=null;
      if(!drag.ghost)return;
      endDragPreview();
      drag.ghost.remove();
      drag.target?.classList.remove('touch-card-drop-target');
      label.classList.remove('touch-card-dragging');
      lastTouchCard=label;
      if(drop){
        event.preventDefault();
        const target=targetAt(event.clientX,event.clientY);
        if(dropTargets.get(target)?.apply())return;
      }
      Object.assign(draft,drag.previous);
      moveMode=drag.moveMode;
      refresh();
      if(drop)status.textContent='그곳에 카드를 놓을 수 없어요. 대상과 사거리를 확인하세요.';
    };
    label.addEventListener('pointerup',event=>finish(event,true));
    label.addEventListener('pointercancel',event=>finish(event,false));
    label.addEventListener('lostpointercapture',event=>finish(event,false));
    label.addEventListener('contextmenu',event=>{if(touchCardDrag?.label===label)event.preventDefault();});
  }
  let lastDrop=null;
  board.addEventListener('click',event=>{
    const target=event.target.closest('[data-intent-id],[data-unit-id],[data-tile]');
    if(lastDrop&&target===lastDrop.target&&performance.now()-lastDrop.at<150){
      event.preventDefault();event.stopImmediatePropagation();
    }
    lastDrop=null;
  },true);
  const actionDrag='application/x-conceptterra-action';
  board.addEventListener('dragstart',event=>{
    if(!event.dataTransfer.types.includes(actionDrag))return;
    dragging=true;
    hoverNode=null;
    renderForecast(null);
  });
  board.addEventListener('dragend',endDragPreview);
  board.addEventListener('dragover',event=>{
    if(!event.dataTransfer.types.includes(actionDrag))return;
    dragging=true;
    const target=dropTargetFor(event.target);
    previewDrop(target);
    if(target){
      event.preventDefault();
      event.dataTransfer.dropEffect=forecast.hidden?'none':'link';
    }
  });
  board.addEventListener('dragleave',event=>{
    const bounds=board.getBoundingClientRect();
    if(event.clientX<bounds.left||event.clientX>=bounds.right||event.clientY<bounds.top||event.clientY>=bounds.bottom)
      previewDrop(null);
  });
  board.addEventListener('drop',event=>{
    if(!event.dataTransfer.getData(actionDrag))return;
    const target=dropTargetFor(event.target);
    endDragPreview();
    if(target){
      event.preventDefault();
      lastDrop={target,at:performance.now()};
      dropTargets.get(target).apply();
    }
  });

  function refresh(){
    const slots=slotChoices();
    const others=otherCards();
    const reserved=id=>others.filter(slot=>slot.card===id).length;
    const handCount=id=>realHand.filter(card=>card.id===id).length;
    const playableCount=id=>battleCards.filter(card=>card.id===id).length-Number(self.sealedHighest?.round===b.round&&self.sealedHighest.id===id);
    const handControls=[...handRows.querySelectorAll('.battle-skill')];
    const selectedKey=draft.handChoice??handControls.find(control=>control.dataset.card===draft.card&&!control.dataset.locked)?.dataset.handChoice;
    for(const control of handControls){
      const id=control.dataset.card,choice=battleCards.find(card=>card.id===id);
      const key=control.dataset.handChoice;
      control.setAttribute('aria-pressed',String(id===draft.card&&key===selectedKey));
      const paid=others.filter(slot=>slot.card&&!battleCards.find(card=>card.id===slot.card)?.freeAction).length;
      control.disabled=!editable||!!id&&(control.dataset.locked==='true'||others.some(slot=>slot.handChoice===key)||!choice?.freeAction&&paid>=actionLimit||!cardUsable(self,choice,b.round)||reserved(id)>=playableCount(id));
    }
    queueSlots.forEach((button,index)=>{
      const name=battleCards.find(card=>card.id===slots[index].card)?.name;
      button.textContent=(index+1)+'번 · '+(name||'비어 있음');
      button.setAttribute('aria-pressed',String(index===draft.slot));
    });
    const projected=projectedCards(slots);
    const card=projected[draft.slot];
    renderTagPicker(card);
    const tileCapable=gridCanAimTile(card)&&(!collapsed||card?.target==='tile');
    const aimOnClick=tileCapable&&['splash','tile'].includes(card?.target);
    const targetingTile=card?.target==='tile'||tileCapable&&draft.targetTile!=null;
    tileMode.hidden=!editable||!aimOnClick;
    tileMode.textContent=moveMode?'광역 중심 선택':'이동 칸 선택';
    const guarding=card?.role==='guard';
    const countering=card?.role==='counter';
    const requiresCopy=card?.effects.some(e=>e.kind==='copyChosen');
    copyLabel.hidden=!requiresCopy;
    if(requiresCopy){
      const spent=slots.slice(0,draft.slot+1);
      const choices=new Map(realHand.filter(c=>handCount(c.id)>spent.filter(slot=>slot.card===c.id).length).map(c=>[c.id,c.name]));
      copy.replaceChildren(el('option','선택',{value:''}),...[...choices].map(([id,name])=>el('option',name,{value:id})));
      copy.value=draft.copyId||'';
    }
    const pos=canMove(draft.pos)?draft.pos:self.pos;
    if(editable)draft.pos=pos;
    const targetPos=u=>u.id===self.id?pos:u.pos;
    const automatic=collapsed&&card&&!guarding&&!countering&&!targetingTile;
    const legalTile=(choice,tile)=>gridValid(tile)&&!b.walls.includes(tile)&&gridCardInRange(choice,pos,tile);
    const center=targetingTile&&legalTile(card,draft.targetTile)?draft.targetTile:null;
    const tileGroups=targetingTile?gridTileGroups(card,{...self,pos},center,b.units,b.walls):null;
    const candidatesFor=choice=>{
      if(!choice||choice.target==='tile'||choice.role==='counter')return [];
      if(collapsed&&choice.role!=='guard')return collapseTargets(gridRandomTarget(choice)?{...choice,target:'area'}:choice,{...self,pos},b.units,b.walls);
      return b.units.filter(u=>u.hp>0&&gridCardHasReach(choice,pos,targetPos(u),b.walls)&&
        (choice.role==='guard'?!u.enemy&&u.id!==self.id:choice.target==='self'?u.id===self.id:
          choice.targetSide==='any'?(!choice.allyAttack||choice.includeSelf||u.id!==self.id):choice.targetSide==='ally'?u.enemy===self.enemy&&(choice.includeSelf||u.id!==self.id):u.enemy));
    };
    const candidates=candidatesFor(card);
    const targetLimit=gridTargetLimit(card);
    const randomTarget=gridRandomTarget(card);
    const manual=!randomTarget&&!collapsed&&!targetingTile&&(guarding||targetLimit);
    const chosen=new Set(randomTarget?[]:manual?draft.targets.filter(id=>guarding||candidates.some(u=>u.id===id)):collapsed&&guarding?[]:candidates.map(u=>u.id));
    const primary=targetingTile?tileGroups.primary:card?.splash&&candidates.find(u=>chosen.has(u.id));
    const secondary=targetingTile?tileGroups.secondary:gridSplashTargets(card,self,primary,b.units);
    const splashCenter=targetingTile?center:primary?.pos;
    const designated=guarding&&b.units.find(u=>chosen.has(u.id));
    const coverInRange=designated&&candidates.includes(designated);
    const intentQueue=b.intentQueue||[];
    const intent=intentQueue.find(item=>item.id===draft.foeIntent)||intentQueue[0]||b.intent;
    const foe=b.units.find(unit=>unit.id===(intent?.attacker||'enemy'));
    const target=b.units.find(unit=>unit.id===intent?.target);
    if(intent?.id){draft.foeIntent=intent.id;foeIntent.value=intent.id;}
    const clashTaken=others.some(slot=>slot.clash&&(!intent?.id||slot.foeIntent===intent.id));
    const incoming=intentCanClash(intent,foe)&&target&&gridCardHasReach(intent.card,foe.pos,pos,b.walls);
    const guardClashAllowed=(choice,scheduled,legal=candidates)=>{
      const attacker=b.units.find(unit=>unit.id===(scheduled?.attacker||'enemy'));
      const victim=b.units.find(unit=>unit.id===scheduled?.target);
      return !collapsed&&choice.clash&&attacker?.hp>0&&victim?.hp>0&&intentCanClash(scheduled,attacker)&&
        gridCardHasReach(scheduled.card,attacker.pos,targetPos(victim),b.walls)&&
        gridCardHasReach(scheduled.card,attacker.pos,pos,b.walls)&&
        (victim.id===self.id||!scheduled.card.unredirectable&&legal.includes(victim));
    };
    const canClash=!randomTarget&&!targetingTile&&!collapsed&&card?.clash&&!clashTaken&&(guarding?guardClashAllowed(card,intent):
      !['assist','counter','evade','defense'].includes(card.role)&&incoming&&chosen.has(foe?.id)&&(!intent.card.unredirectable||intent.target===self.id));
    if(editable){
      draft.targets=manual?[...chosen]:[];
      const canIntercept=canClash&&intent.target!==self.id&&
        gridCardHasReach(intent.card,foe.pos,pos,b.walls);
      clash.options[1].disabled=!canClash||guarding&&intent.target!==self.id;
      clash.options[2].disabled=!canIntercept;
      if(!canClash||draft.stance==='intercept'&&!canIntercept||guarding&&draft.stance==='clash'&&clash.options[1].disabled){
        draft.clash=false;
        draft.stance='unopposed';
      }
      const movedToMeet=pos!==self.pos&&!draft.actionLink&&draft.targets.includes(foe?.id);
      if(canClash&&!guarding&&(draft.actionLink===(intent.id||'enemy')||movedToMeet)&&
        (intent.target===self.id||canIntercept)){
        draft.actionLink=intent.id||'enemy';
        draft.clash=true;
        draft.stance=intent.target===self.id?'clash':'intercept';
      }
      if(guarding&&draft.clash)draft.actionLink=intent.id||'enemy';
    }
    clashLabel.hidden=!guarding||!card.clash;
    clashLabel.firstChild.textContent=guarding?'방어 방식':'공격 방식';
    clash.options[0].textContent=guarding?'엄호 준비':'일방행동';
    foeIntentLabel.hidden=!guarding||!card.clash||!intentQueue.length;
    clashLabel.title=clashTaken?'이 예고에 이미 다른 행동을 예약했어요.':'합을 걸려면 적을 선택하세요.';
    clash.value=draft.stance||'unopposed';
    clash.disabled=!editable;
    const selected=slotChoices().filter(slot=>slot.card);
    fieldView.overlay.replaceChildren();
    linkPosition=pos;
    updateActionLinks(slotChoices());
    const path=paths.get(pos)||[],point=gridPoint(pos);
    if(path.length)fieldView.tiles[pos].append(marker);
    else marker.remove();
    moveInfo.textContent='이동 '+gridTravelCost(path,terrain)+'/'+self.move+' · '+String.fromCharCode(65+point.x)+(point.y+1);
    const invalidSlot=slotChoices().findIndex((slot,index,choices)=>{
      if(!slot.card)return false;
      const choice=projected[index];
      if(!cardUsable(self,choice))return true;
      if(choices.filter(other=>other.card===slot.card).length>playableCount(slot.card))return true;
      if(choice.effects.some(effect=>effect.kind==='copyChosen')&&
        (!slot.copyId||handCount(slot.copyId)<=choices.slice(0,index+1).filter(other=>other.card===slot.copyId).length))return true;
      if(choice.target==='tile'||gridCanAimTile(choice)&&slot.targetTile!=null)return !legalTile(choice,slot.targetTile);
      if(choice.role==='counter')return false;
      const legal=candidatesFor(choice);
      if(choice.role==='guard')return slot.clash?!guardClashAllowed(choice,b.intentQueue?intentQueue.find(item=>item.id===slot.foeIntent):b.intent,legal):
        slot.targets.some(id=>!legal.some(u=>u.id===id));
      if(!legal.length)return true;
      if(!collapsed&&!gridRandomTarget(choice)&&gridTargetLimit(choice)){
        if(!slot.targets.length||slot.targets.length>gridTargetLimit(choice)||slot.targets.some(id=>!legal.some(u=>u.id===id)))return true;
      }
      if(!slot.clash)return false;
      if(b.intentQueue){
        const scheduled=b.intentQueue.find(item=>item.id===slot.foeIntent);
        const attacker=findUnit(scheduled?.attacker);
        return !intentCanClash(scheduled,attacker)||!gridCardHasReach(scheduled.card,attacker.pos,pos,b.walls)||!slot.targets.includes(scheduled.attacker);
      }
      return !incoming||clashTaken&&index===draft.slot;
    });
    const paid=selected.filter(slot=>!battleCards.find(card=>card.id===slot.card)?.freeAction).length;
    const ready=paid<=actionLimit&&invalidSlot<0&&(!actionLimit||selected.length>0||slotChoices().some(slot=>slot.card===''));
    commit.disabled=!ready||crisis&&!draft.vow;
    if(crisis)vowInfo.textContent='붕괴 직전 · 연속 '+(self.crisisProofs||0)+'/'+crisisRounds+' · '+self.collapseRound+'라운드 종료까지 · '+(crisisVowRules[draft.vow]||'세 라운드 연속 같은 뜻을 지키세요.');
    const names=countering?'반격 대기':guarding?(designated?.name||'자동 엄호'):candidates.filter(u=>chosen.has(u.id)).map(u=>u.name).join(', ');
    if(!editable)status.textContent='행동 확정 · '+(selected.map(slot=>battleCards.find(card=>card.id===slot.card)?.name).filter(Boolean).join(' → ')||'이동만 / 대기')+(awaiting.length?' · 대기 '+awaiting.length+'명':' · 라운드 진행 대기');
    else if(invalidSlot>=0&&invalidSlot!==draft.slot)status.textContent=(invalidSlot+1)+'번 카드의 대상 또는 선택을 확인하세요.';
    else if(draft.card===null)status.textContent='손패에서 카드를 고르세요. 이동할 칸도 선택할 수 있어요.';
    else if(!actionLimit&&!freeActions)status.textContent='행동량 0 · 카드를 사용할 수 없어요. 이동하거나 대기하세요.';
    else if(!card)status.textContent='이동할 칸을 선택하거나 현재 위치에서 대기하세요.';
    else if(requiresCopy&&!copy.value)status.textContent=copy.options.length>1?'손패에서 복제할 카드를 고르세요.':'복제할 다른 카드가 손패에 없어요.';
    else if(guarding)status.textContent=draft.clash?'원호 방어 합 · 승리하면 예고 공격을 취소해요.':designated
      ?'지정 엄호 · '+designated.name+(coverInRange?' · 다시 누르면 자동 엄호':' · 사거리 밖 · 이동하거나 대상을 다시 눌러 해제하세요.')
      :card.clash?'공격 예고에 직접 합을 걸거나 아군을 지정해 엄호할 수 있어요.':'자동 엄호 · 아군을 눌러 지정하거나 그대로 확정하세요.';
    else if(countering)status.textContent=counterHelp;
    else if(card.role==='evade')status.textContent=evadeHelp;
    else if(aimOnClick&&moveMode)status.textContent='이동할 칸을 누르세요.';
    else if(targetingTile)status.textContent=
      center==null?'주 사거리 안에서 광역 중심 칸을 누르세요. 빈 칸도 지정할 수 있어요.':
        '광역 중심 '+(primary?.name||'빈 칸')+(secondary.length?' · 예상 부 대상 '+secondary.map(unit=>unit.name).join(', '):' · 예상 부 대상 없음');
    else if(card.splash)status.textContent=primary
      ?'주 대상 '+primary.name+(secondary.length?' · 예상 부 대상 '+secondary.map(unit=>unit.name).join(', '):' · 범위 안에 부 대상 없음')
      :'주 사거리 안에서 대상이나 빈 칸을 눌러 광역 중심을 지정하세요.';
    else if(randomTarget&&candidates.length)status.textContent='행동 시 사거리 안에서 무작위로 최대 '+targetLimit+'명 지정';
    else if(automatic&&candidates.length)status.textContent=card.target==='self'?'자신에게 사용':'예상 자동 표적 · '+names+' · 행동 시 다시 계산';
    else if(!candidates.length)status.textContent=tileCapable?'사거리 안의 칸을 지정할 수 있어요.':'사거리 안에 대상이 없어요. 이동할 칸이나 카드를 바꿔 보세요.';
    else if(manual)status.textContent=chosen.size?'대상 '+chosen.size+'/'+card.target+' · '+names:'대상을 누르거나 카드를 끌어다 놓으세요. 최대 '+card.target+'명';
    else status.textContent=(card.target==='area'?'광역 대상 · ':'자신에게 사용 · ')+names;

    const canAddUnit=unit=>!!(editable&&card&&!randomTarget&&(guarding||targetLimit)&&candidates.includes(unit)&&
      (guarding||targetLimit===1||chosen.size<targetLimit||chosen.has(unit.id)));
    const scheduledClash=(unit,scheduled)=>{
      if(!scheduled||others.some(slot=>slot.clash&&(!scheduled.id||slot.foeIntent===scheduled.id)))return false;
      if(guarding)return guardClashAllowed(card,scheduled);
      const victim=victimOf(scheduled);
      return unit.enemy&&!collapsed&&card.clash&&!['assist','counter','evade','defense'].includes(card.role)&&intentCanClash(scheduled,unit)&&
        victim?.hp&&(!scheduled.card.unredirectable||victim.id===self.id)&&
        gridCardHasReach(scheduled.card,unit.pos,pos,b.walls);
    };
    const moveClashIntent=unit=>pos!==self.pos&&unit.enemy?
      (intentQueue.length?intentQueue:[intent]).find(action=>(action?.attacker||'enemy')===unit.id&&scheduledClash(unit,action)):null;
    const previewUnit=(unit,scheduled)=>{
      if(!editable||!card||randomTarget)return null;
      scheduled??=moveClashIntent(unit);
      const victim=scheduled&&victimOf(scheduled);
      if(guarding&&scheduled?!(victim&&(victim.id===self.id||candidates.includes(victim))):!canAddUnit(unit))return null;
      const clash=!!scheduledClash(unit,scheduled);
      return {left:{unit:self,intent:{card}},right:scheduled&&{unit,intent:scheduled,target:victim},
        target:guarding&&scheduled?victim:unit,clash,intercept:clash&&victim?.id!==self.id};
    };
    const previewTile=tile=>{
      if(!editable||!tileCapable||!legalTile(card,tile))return null;
      const {primary,secondary}=gridTileGroups(card,{...self,pos},tile,b.units,b.walls);
      return {left:{unit:self,intent:{card}},target:primary,targets:[primary,...secondary].filter(Boolean),centerTile:tile};
    };
    const pickUnit=(unit,intentNode,drop=false)=>{
      if(!editable||!card||randomTarget)return false;
      intentNode??=moveClashIntent(unit);
      if(intentNode&&guarding){
        const protectedUnit=b.units.find(value=>value.id===intentNode.target);
        if(scheduledClash(unit,intentNode)){
          draft.targets=[];draft.actionLink=intentNode.id||'enemy';draft.foeIntent=intentNode.id||'';
          draft.clash=true;draft.stance=protectedUnit.id===self.id?'clash':'intercept';refresh();return true;
        }
        if(protectedUnit&&!protectedUnit.enemy&&(protectedUnit.id===self.id||candidates.includes(protectedUnit))){
          draft.targets=protectedUnit.id===self.id?[]:[protectedUnit.id];draft.actionLink=intentNode.id||'enemy';draft.clash=false;draft.stance='unopposed';refresh();return true;
        }
      }
      if(!canAddUnit(unit))return false;
      const ids=new Set(draft.targets.filter(id=>candidates.some(candidate=>candidate.id===id)));
      if(!drop&&!intentNode&&ids.has(unit.id)&&draft.targetTile==null&&draft.stance==='unopposed')ids.delete(unit.id);
      else if(guarding||targetLimit===1){ids.clear();ids.add(unit.id);}
      else if(ids.size<targetLimit||ids.has(unit.id))ids.add(unit.id);
      else return false;
      draft.targets=[...ids];
      draft.targetTile=null;
      draft.stance='unopposed';draft.clash=false;draft.foeIntent='';draft.actionLink=intentNode?(intentNode.id||'enemy'):'';
      if(intentNode){
        const victim=victimOf(intentNode);
        if(scheduledClash(unit,intentNode)){
          draft.stance=victim.id===self.id?'clash':'intercept';
          draft.clash=true;
          draft.foeIntent=intentNode.id||'';
        }
      }
      refresh();
      return true;
    };
    const pickCenter=(tile,drop=false)=>{
      if(!editable||!tileCapable||!legalTile(card,tile))return false;
      draft.targetTile=!drop&&center===tile?null:tile;
      draft.targets=[];draft.stance='unopposed';draft.clash=false;draft.foeIntent='';draft.actionLink='';
      refresh();
      return true;
    };
    for(const {node,intent:scheduled,unit} of fieldView.nodes){
      node.setAttribute('aria-pressed',String(draft.clash&&(scheduled.id?scheduled.id===draft.foeIntent:unit.id==='enemy')));
      node.onclick=editable&&card&&unit.enemy?event=>{
        if(pickUnit(unit,scheduled)){
          event.preventDefault();
          event.stopPropagation();
          if(hoverNode===node&&!dragging)renderForecast(pairFor({node,intent:scheduled,unit}));
        }else openBattleCard(scheduled.card,unit);
      }:null;
      dropTargets.set(node,{
        apply:()=>pickUnit(unit,scheduled,true)||card?.target==='tile'&&pickCenter(unit.pos,true),
        preview:()=>previewUnit(unit,scheduled)||(card?.target==='tile'?previewTile(unit.pos):null)
      });
    }
    for(const [id,token] of fieldView.tokens){
      const unit=b.units.find(value=>value.id===id);
      token.onclick=event=>{
        event.stopPropagation();
        if(chooseBoardTarget(unit.pos,unit))return;
        inspect(unit);
      };
      dropTargets.set(token,{
        apply:()=>pickUnit(unit,null,true)||tileCapable&&pickCenter(unit.pos,true),
        preview:()=>previewUnit(unit)||previewTile(unit.pos)
      });
    }
    function chooseBoardTarget(position,unit){
      if(aimOnClick)return !moveMode&&
        (card.target==='splash'&&unit&&pickUnit(unit)||pickCenter(position));
      return !!(manual&&unit&&pickUnit(unit));
    }
    fieldView.tiles.forEach((tile,i)=>{
      const targetUnit=manual?(candidates.find(u=>targetPos(u)===i)||(designated?.pos===i?designated:null)):null;
      const canAimTile=editable&&tileCapable&&legalTile(card,i);
      const isChosen=targetingTile?center===i:guarding?designated?.pos===i:candidates.some(u=>targetPos(u)===i&&chosen.has(u.id));
      const inspected=unitAt(i);
      const canChooseMove=editable&&(!aimOnClick||moveMode)&&canMove(i);
      tile.classList.toggle('reachable',canChooseMove);
      tile.classList.toggle('in-range',!!card&&gridCardHasReach(card,pos,i,b.walls)&&!b.walls.includes(i));
      tile.classList.toggle('path-cell',path.includes(i));
      tile.classList.toggle('picked',i===pos);
      tile.classList.toggle('targetable',canAimTile||editable&&!!targetUnit);
      tile.classList.toggle('tile-center',targetingTile&&isChosen);
      tile.classList.toggle('aimed',isChosen);
      const splashTile=!!card?.splash&&splashCenter!=null&&i!==splashCenter&&gridCardInRange(card.splash,splashCenter,i)&&!b.walls.includes(i);
      const secondaryTarget=secondary.some(u=>u.pos===i);
      tile.classList.toggle('splash-range',splashTile);
      tile.classList.toggle('splash-target',secondaryTarget);
      tile.setAttribute('aria-disabled',String(!inspected&&(!editable||(!canAimTile&&!canChooseMove&&!targetUnit))));
      const position=gridPoint(i),coord=String.fromCharCode(65+position.x)+(position.y+1);
      const occupant=targetUnit||inspected;
      tile.setAttribute('aria-label',coord+(occupant?' · '+occupant.name:'')+(isChosen?(targetingTile?' · 광역 중심':primary?' · 주 대상':automatic?' · 예상 자동 표적':' · 선택된 대상'):secondaryTarget?' · 예상 부 대상':canChooseMove?' · 이동 가능':targetUnit?' · 대상 지정 가능':canAimTile?' · 광역 중심 지정 가능':''));
      dropTargets.set(tile,{
        apply:()=>{
          if(card?.target==='splash'&&inspected&&pickUnit(inspected,null,true))return true;
          if(canAimTile&&pickCenter(i,true))return true;
          return !!(editable&&targetUnit&&!tileCapable&&pickUnit(targetUnit,null,true));
        },
        preview:()=>(card?.target==='splash'&&inspected&&previewUnit(inspected))||
          previewTile(i)||(targetUnit&&!tileCapable&&previewUnit(targetUnit))
      });
      tile.onclick=()=>{
        if(chooseBoardTarget(i,inspected))return;
        if(canChooseMove){draft.pos=i;refresh();return;}
        if(inspected)inspect(inspected);
      };
    });
  }
  refresh();
  return board;
}
let paperSaw, paperSeq=0, paperIntel, paperActivity=false,paperSending=false;
function paperOverlay(kind,text,ms){
  const box=el('div',text,{class:'paper-overlay paper-'+kind,role:'status'});
  document.body.append(box);
  setTimeout(()=>box.remove(),ms);
}
function paperVisuals(){
  const paper=state?.battle?.paper;
  if(!paper||state.battle.phase==='finished'){
    if(paperIntel?.open)paperIntel.close();
    for(const form of document.querySelectorAll('.dialogue-input[data-paper-crack]')){
      delete form.dataset.paperCrack;
      const message=form.elements.message;
      message.disabled=false;
      message.placeholder=message.dataset.normalPlaceholder;
    }
  }
  if(!paper)return;
  if(paperSaw!==paper.id){paperSaw=paper.id;paperSeq=0;}
  for(const field of document.querySelectorAll('.dialogue-input')){
    const locked=paper.chatLocked&&!paper.paused&&(!state.manager||state.battle.units.some(unit=>unit.id===state.me));
    if(state.battle.phase==='finished')break;
    field.dataset.paperCrack=paper.chatStage;
    const message=field.elements.message;
    message.disabled=locked;
    if(locked)message.placeholder='지금 하신 말은 전해지지 않았습니다.';
    else message.placeholder=message.dataset.normalPlaceholder;
  }
  if(paperIntel?.isConnected&&paperIntel.open){
    const foe=state.battle.units.find(unit=>unit.enemy);
    if(paper.intelSealed)paperIntel.close();
    else if(paperIntel.dataset.stage!==String(paper.intelStage)){
      paperIntel.dataset.stage=paper.intelStage;
      paperIntel.classList.toggle('paper-intel-distorted',paper.intelStage>0);
      paperIntel.querySelector('h3').textContent=foe.enemyIntel?.displayName||foe.name;
      const detail=unitIntelInspection(foe);
      paperIntel.querySelector('.paper-intel-content').replaceChildren(detail);
    }
  }
  for(const event of paper.events){
    if(event.seq<=paperSeq)continue;
    paperSeq=event.seq;
    switch(event.kind){
      case 'screenTear':paperOverlay('screen','화면이 찢어졌습니다.',3000);break;
      case 'forceBattle':
        tab='battle';draftDirty=false;
        for(const dialog of document.querySelectorAll('dialog.vn-log-modal[open]'))dialog.close();
        render();
        paperOverlay('residue','돌아오셨습니다.',5000);break;
      case 'intelBreak':paperOverlay('intel','전투에 집중하지?',3000);break;
      case 'cardTear':
        paperOverlay('card',event.payload.none?'손패를 훑는 소리가 났습니다.':event.payload.name+' · 제외',1100);break;
      case 'chatCrack':paperOverlay('chat','대화창에 금이 갔습니다.',1050);break;
      case 'chatLock':paperOverlay('chat','지금 하신 말은 전해지지 않았습니다.',1600);break;
      case 'idleWarn':paperOverlay('notice','남은 시간을 안내드립니다.',2500);break;
      case 'forceRound':paperOverlay('round','준비하지 않음 · 강제 라운드',1200);break;
      case 'absorb':paperOverlay('absorb','종이의 안쪽으로',4400);break;
    }
  }
}
async function paperHeartbeat(){
  if(!state?.battle?.paper||state.battle.phase!=='planning'||busy||paperSending||document.hidden)return;
  paperSending=true;
  const old=state;
  const activity=paperActivity;paperActivity=false;
  try{
    const next=await request({action:'paperUi',revision:state.revision,screen:tab==='battle'&&document.querySelector('dialog.vn-log-modal[open]')?'character':tab,
      intel:!!(paperIntel?.isConnected&&paperIntel.open),activity});
    if(state!==old)return;
    state=next;
    applyRemoteState(old);
  }catch{if(activity)paperActivity=true;}
  finally{paperSending=false;}
}
const cardListPositions=new Map();
function battleEditControls(){
  const pending=state.pendingEdits||[];
  const battle=state.battle;
  const betweenBattles=battle?.phase!=='planning';
  const canRequest=state.canRequestEdit;
  if(!canRequest&&(!state.manager||!pending.length))return null;
  const box=section('캐릭터 변경 요청',note(betweenBattles?
    '저장한 변경 사항을 GM에게 보낼 수 있어요. 다음 전투에서 사용합니다. 여정 덱 변경은 카드 · 덱에서 따로 요청하세요.':
    '캐릭터·카드·덱을 저장한 뒤 적용을 요청하세요. GM이 승인하면 현재 전투에 반영돼요.'));
  box.classList.add('battle-edits');
  if(canRequest&&(tab!=='battle'||betweenBattles))box.append(button(pending.some(edit=>edit.actor===state.me)?
    '변경 적용 요청 갱신':'GM에게 변경 적용 요청',()=>send('requestEdit',{battleId:battle?.id||null})));
  if(state.manager)for(const edit of pending){
    const row=el('div',undefined,{class:'stack'});
    row.append(el('strong',edit.name+'의 적용 요청'),note('덱 '+edit.cardNames.join(', ')+' · 패시브 '+(edit.passiveNames.join(', ')||'없음')));
    const actions=el('div',undefined,{class:'row'});
    actions.append(button(edit.next?'다음 전투용 승인':'승인하고 즉시 적용',()=>send('reviewEdit',{id:edit.id,approve:true}),true),
      button('반려',()=>send('reviewEdit',{id:edit.id,approve:false})));
    row.append(actions);box.append(row);
  }
  return tab==='battle'&&!betweenBattles&&(!state.manager||!pending.length)?null:box;
}


function dialogueForm(label,placeholder,speaker){
  const message=area('message','',500);
  message.required=true;
  message.setAttribute('aria-label',label);
  message.placeholder=placeholder;message.dataset.normalPlaceholder=placeholder;
  const post=submit('보내기');
  const form=el('form',undefined,{class:'dialogue-input'});
  form.append(message,post);
  form.onsubmit=async event=>{
    event.preventDefault();
    const draft=message.value;
    if(busy||post.disabled||!draft.trim())return;
    post.disabled=true;
    try{
      if(await send('dialogue',{message:draft,...(speaker?.value?{speaker:speaker.value}:{})})&&message.value===draft)message.value='';
    }finally{post.disabled=false;if(form.isConnected)message.focus();}
  };
  return form;
}
let battleDialogue;
const battleSpeech=new Map();
let battleSpeechLastId;
let battleSpeechTimer;
let passiveVisualTimer;
function syncPassiveVisuals(){
  clearTimeout(passiveVisualTimer);
  if(tab!=='battle')return;
  const now=Date.now();
  const events=(state.battle?.passiveVisuals||[]).filter(event=>event.at+5000>now);
  for(const token of panel.querySelectorAll('.battle-token[data-unit-id]')){
    const latest=events.filter(event=>event.unit===token.dataset.unitId);
    const show=[...new Map(latest.map(event=>[event.name+event.tone,event])).values()].slice(-3);
    const key=show.map(event=>event.id).join(',');
    const current=token.querySelector('.battle-passive-popups');
    if(current?.dataset.events===key)continue;
    current?.remove();
    if(!key)continue;
    const popups=el('div',undefined,{class:'battle-passive-popups','aria-live':'polite'});
    popups.dataset.events=key;
    for(const event of show){
      const icon=event.tone.startsWith('stack-')?(event.icon||keywordIcon(event.name))+' ':'';
      popups.append(el('small',icon+event.name+(event.detail?' · '+event.detail:''),{class:'battle-passive-popup '+event.tone}));
    }
    token.append(popups);
  }
  if(events.length)passiveVisualTimer=setTimeout(syncPassiveVisuals,Math.min(...events.map(event=>event.at+5000))-now);
}
function syncBattleSpeech(){
  const entries=state.dialogue||[];
  const last=entries.findIndex(entry=>entry.id===battleSpeechLastId);
  const now=Date.now();
  for(const entry of entries.slice(last+1)){
    if(entry.unitId&&entry.battleId===state.battle?.id&&now-entry.at<5000)
      battleSpeech.set(entry.unitId,{...entry,expires:now+4000});
  }
  battleSpeechLastId=entries.at(-1)?.id;
  for(const [id,entry] of battleSpeech)if(entry.expires<=now||entry.battleId!==state.battle?.id)battleSpeech.delete(id);
  for(const token of panel.querySelectorAll('.battle-token[data-unit-id]')){
    const entry=battleSpeech.get(token.dataset.unitId);
    const bubble=token.querySelector('.battle-speech');
    if(!entry)bubble?.remove();
    else if(bubble)bubble.textContent=entry.message;
    else token.append(el('small',entry.message,{class:'battle-speech'}));
  }
  clearTimeout(battleSpeechTimer);
  if(battleSpeech.size)battleSpeechTimer=setTimeout(syncBattleSpeech,Math.min(...[...battleSpeech.values()].map(entry=>entry.expires))-now);
}
function dialogueSpeakerOptions(control){
  const previous=control.value;
  const foes=state.storyOpening?[]:state.dialogueFoes||[];
  control.replaceChildren(el('option','내 캐릭터 / GM',{value:''}),
    el('option','나레이션',{value:'story:narrator'}),el('option','안내방송',{value:'story:announcement'}),
    ...foes.map(foe=>el('option',foe.name+(foe.portrait?' · 스탠딩 등록됨':''),{value:foe.id})));
  if([...control.options].some(option=>option.value===previous))control.value=previous;
  selectSearches.get(control)?.();
}
function battleDialoguePanel(){
  if(!battleDialogue){
    const root=el('details',undefined,{class:'battle-dialogue'});
    const history=el('ol',undefined,{class:'battle-dialogue-log','aria-label':'최근 세션 대화','aria-live':'polite'});
    const speaker=select('battleSpeaker',[],'');
    const speakerField=field('화자',speaker);
    root.append(el('summary','전투 채팅'),history,speakerField,dialogueForm('전투 채팅 대사','전투 중 대사 입력',speaker));
    battleDialogue={root,history,speaker,speakerField,lastId:null};
    root.addEventListener('toggle',()=>{
      if(root.open)restoreBattleChatScroll();
    });
  }
  const {root,history,speaker,speakerField}=battleDialogue;
  speakerField.hidden=!state.manager;
  const speakerKey=JSON.stringify([state.manager,state.storyOpening?.id,state.dialogueFoes]);
  if(state.manager&&speakerKey!==battleDialogue.speakerKey){
    dialogueSpeakerOptions(speaker);
    battleDialogue.speakerKey=speakerKey;
  }
  const entries=(state.dialogue||[]).slice(-12);
  const lastId=entries.at(-1)?.id||'';
  if(battleDialogue.lastId!==lastId){
    rememberBattleChatScroll();
    history.replaceChildren(...entries.map(entry=>{
      const row=el('li',undefined,{'data-message-id':entry.id});
      row.append(el('strong',entry.name),document.createTextNode(' · '+entry.message));
      return row;
    }));
    if(!entries.length)history.append(el('li','아직 대사가 없어요.'));
    restoreBattleChatScroll();
    battleDialogue.lastId=lastId;
  }
  return root;
}
function rememberBattleChatScroll(){
  if(!battleDialogue?.root.open||!battleDialogue.root.isConnected)return;
  const {history}=battleDialogue;
  const bounds=history.getBoundingClientRect();
  const rows=[...history.children].filter(row=>row.getBoundingClientRect().bottom>bounds.top);
  battleDialogue.scroll={
    follow:history.scrollHeight-history.clientHeight-history.scrollTop<18,
    rows:rows.map(row=>[row.dataset.messageId,row.getBoundingClientRect().top-bounds.top])
  };
}
function restoreBattleChatScroll(){
  if(!battleDialogue?.root.open||!battleDialogue.root.isConnected)return;
  const {history,scroll}=battleDialogue;
  if(!scroll||scroll.follow){history.scrollTop=history.scrollHeight;return;}
  const offsets=new Map(scroll.rows);
  const anchor=[...history.children].find(row=>offsets.has(row.dataset.messageId));
  history.scrollTop=anchor?history.scrollTop+anchor.getBoundingClientRect().top-
    history.getBoundingClientRect().top-offsets.get(anchor.dataset.messageId):0;
}
function paperLocksNavigation(){
  return state?.battle?.phase==='planning'&&!!state.battle.paper;
}
function paperBlocksTab(nextTab){
  return nextTab!=='battle'&&paperLocksNavigation();
}
function showPaperTabBlock(){
  document.querySelector('.paper-tab-block')?.remove();
  paperOverlay('tab-block','전투에 집중하지?',1600);
}
function switchTab(nextTab){
  if(paperBlocksTab(nextTab)){showPaperTabBlock();return;}
  tab=nextTab;
  draftDirty=false;
  errors.textContent='';showFeedback();
  render();paperHeartbeat();
}
function openDialogue(){switchTab('dialogue');}
function openDialogueCheck(scene){
  if(!state.canManageStory)return;
  const names=statNames.map((name,i)=>[String(i),name]);
  const players=state.dialogueCheckPlayers||[];
  const targets=[['all','플레이어 전원'],...players.map(player=>[player.id,player.name])];
  const form=el('form');
  const dialog=battleDialog(scene==null?'능력치 판정 요청':'이 장면에 판정 예약',form);
  form.classList.add('dialogue-check-form');
  form.onsubmit=async event=>{
    event.preventDefault();
    const data=new FormData(form);
    if(await send('dialogueCheckCreate',{
      title:data.get('title'),target:data.get('target'),stat:Number(data.get('stat')),
      difficulty:Number(data.get('difficulty')),scene
    }))dialog.close();
  };
  form.append(
    field('판정 내용',input('title','','text',{required:true,maxlength:120,placeholder:'예: 닫힌 객차 문을 열기'}),'full'),
    field('시도할 대상',select('target',targets,'all')),
    field('지정 능력치',select('stat',names,'0')),
    field('난이도',input('difficulty',50,'number',{required:true,min:0,max:100,step:1})),
    submit(scene==null?'대화창에 판정 띄우기':'판정 예약')
  );
  document.body.append(dialog);
  dialog.addEventListener('close',()=>dialog.remove(),{once:true});
  dialog.showModal();
}
function dialogueCheckCard(check,score){
  const row=el('article',undefined,{class:'dialogue-check stack'});
  const status={open:'진행 중',closed:'마감',queued:'장면 시작 대기'}[check.status];
  row.append(el('strong',check.title),note(statNames[check.stat]+' · 난이도 '+check.difficulty+' · '+status));
  const attempts=el('ul',undefined,{class:'dialogue-check-results'});
  for(const target of check.targets){
    const result=check.results.find(entry=>entry.actor===target.id);
    if(!result){
      attempts.append(el('li',target.name+' · '+(check.status==='closed'?'미시도':'대기 중')));
      continue;
    }
    const value=result.stat===check.stat?String(result.value):result.score+' → '+result.value;
    attempts.append(el('li',target.name+' · '+statNames[result.stat]+' '+value+
      ' · '+(result.success?'성공':'실패'),{class:result.success?'check-success':'check-failure'}));
  }
  row.append(attempts);
  if(check.status==='open'&&check.targets.some(target=>target.id===state.me)&&!check.results.some(result=>result.actor===state.me)){
    const options=statNames.map((name,stat)=>{
      const alternative=stat!==check.stat;
      const value=statCheckValue(score[stat]??50,alternative);
      return [String(stat),name+' '+value+(alternative?' (대체 · −25%)':' (지정)')];
    });
    const choose=select('checkStat',options,String(check.stat));
    row.append(field('사용할 능력치',choose),button('판정 시도',()=>send('dialogueCheckAttempt',{id:check.id,stat:Number(choose.value)})));
  }
  if(state.canManageStory&&check.status!=='closed')row.append(button(check.status==='queued'?'예약 취소':'판정 마감',
    ()=>send('dialogueCheckClose',{id:check.id})));
  return row;
}
function updateDialogueChecks(){
  const {checks,checkTools,checkHistory,checkSummary,checkArchive}=dialogue;
  checkTools.hidden=!state.canManageStory;
  const entries=state.dialogueChecks||[];
  const score=state.profile.stats||[];
  const key=JSON.stringify([entries,score,state.me,state.canManageStory]);
  if(dialogue.checkKey===key)return;
  dialogue.checkKey=key;
  const pending=entries.filter(check=>check.status==='open'&&
    check.targets.some(target=>target.id===state.me)&&!check.results.some(result=>result.actor===state.me));
  const pendingIds=new Set(pending.map(check=>check.id));
  const previousSelections=new Map([...checks.querySelectorAll('select[data-check]')].map(select=>[select.dataset.check,select.value]));
  const active=pending.map(check=>{
    const card=dialogueCheckCard(check,score);
    const choice=card.querySelector('select');
    choice.dataset.check=check.id;
    if(previousSelections.has(check.id))choice.value=previousSelections.get(check.id);
    return card;
  });
  checks.replaceChildren(...active);
  const archived=entries.filter(check=>!pendingIds.has(check.id)&&(check.status!=='closed'||check.scene==null||check.started));
  checkHistory.hidden=!archived.length;
  checkSummary.textContent='판정 기록 '+archived.length+'건';
  checkArchive.replaceChildren(...archived.reverse().map(check=>dialogueCheckCard(check,score)));
}
let dialogue;
function openRewardGrant(){
  if(!state.canGrantRewards)return;
  const players=state.dialogueCheckPlayers||[];
  const eligible=players.filter(player=>player.id!==state.me||state.battle?.units.some(unit=>unit.id===state.me)||state.trainShop?.locked||
    state.roster.some(member=>member.id===state.me));
  const form=el('form',undefined,{class:'dialogue-check-form'});
  const modal=battleDialog('GM 보상 지급',form);
  if(!eligible.length)form.append(note('먼저 지급할 플레이어를 세션에 배정하세요.'));
  else{
    const target=select('target',[...eligible.map(player=>[player.id,player.name]),['all','플레이어 전원']],eligible[0].id);
    const kind=select('kind',[['currency','잔향 조각'],['item','덱 수정권·개념 도구'],['card','카드'],['storyItem','이름을 직접 적는 소지품']],'currency');
    const quantity=input('quantity',1,'number',{min:1,max:9999,required:true});
    const item=select('item',[],'');
    const picker=searchableSelect('지급할 보상',item);
    const name=input('name','','text',{maxlength:60});
    const nameField=field('소지품 이름',name);
    const refresh=()=>{
      const category=kind.value;
      picker.hidden=!['item','card'].includes(category);
      nameField.hidden=category!=='storyItem';
      name.required=!nameField.hidden;
      const options=category==='card'?state.rewardOptions.cards:state.rewardOptions.items;
      item.replaceChildren(...options.map(option=>el('option',option.name,{value:option.id})));
      selectSearches.get(item)?.();
      const single=category==='card'||category==='item'&&item.value!=='permit';
      quantity.max=single?'1':category==='currency'?'9999':'99';
      if(Number(quantity.value)>Number(quantity.max))quantity.value=quantity.max;
    };
    kind.onchange=refresh;
    item.onchange=()=>{if(kind.value==='item')refreshQuantity();};
    function refreshQuantity(){
      quantity.max=item.value==='permit'?'99':'1';
      if(Number(quantity.value)>Number(quantity.max))quantity.value=quantity.max;
    }
    refresh();
    form.append(field('지급 대상',target),field('보상 종류',kind),picker,nameField,field('수량',quantity),submit('지급'));
    form.onsubmit=async event=>{
      event.preventDefault();
      if(await send('grantReward',{target:target.value,kind:kind.value,item:item.value,name:name.value,quantity:Number(quantity.value)}))modal.close();
    };
  }
  document.body.append(modal);
  modal.addEventListener('close',()=>modal.remove(),{once:true});
  modal.showModal();
}
function journeyDownloadButton(){
  const download=button('여정 기록 다운로드',async()=>{
    download.disabled=true;
    try{
      const {title,text}=await request({action:'journeyDownload'});
      const file=new Blob(['\ufeff',text],{type:'text/plain;charset=utf-8'});
      const url=URL.createObjectURL(file);
      const name=title.replace(/[<>:"/\\|?*\x00-\x1f]/g,'_').trim()||'라스트 패신저';
      const link=el('a',undefined,{href:url,download:name+' - 여정 기록.txt'});
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(()=>URL.revokeObjectURL(url),1000);
    }catch(error){errors.textContent=error.message;}
    finally{download.disabled=false;}
  });
  return download;
}
function updateStoryOpening(){
  const opening=state.storyOpening, finale=state.storyFinale;
  const key=JSON.stringify([opening,finale,state.canManageStory,state.dialogueCheckPlayers,state.storyMode]);
  if(dialogue.storyKey===key)return;
  dialogue.storyKey=key;
  const peaceful=state.storyMode?.lastPeaceful;
  dialogue.story.hidden=opening?opening.reading:!peaceful&&!finale;
  dialogue.story.replaceChildren();
  const content=dialogue.story;
  if(opening?.tunnel){
    content.append(el('strong','터널 안에서 무엇을 할까요?'));
    if(opening.tunnel.canChoose){
      const choices=el('div',undefined,{class:'row'});
      for(const option of opening.tunnel.options)choices.append(button(option.label,
        ()=>send('storyTunnel',{id:opening.id,choice:option.id})));
      content.append(choices);
    }
    if(opening.tunnel.waiting.length)content.append(note('행동을 고르는 승객 · '+opening.tunnel.waiting.join(', ')));
    if(state.canManageStory)content.append(button('남은 행동 없이 진행',()=>send('storyTunnel',{id:opening.id,choice:'finish'})));
    return;
  }
  if(finale){
    const endingNames={true:'진 엔딩',normal:'노말 엔딩',pacifist:'불살 엔딩'};
    const proceed=label=>button(label,()=>send('storyFinaleAdvance',{phase:finale.phase,step:finale.step}),true);
    if(finale.phase==='complete'){
      content.append(el('strong',endingNames[finale.ending]));
    }else if(finale.phase==='answer'){
      if(finale.canAnswer){
        if(finale.virtues.length){
          const answer=formFor('storyAnswer',(_,data)=>({belief:data.get('belief'),virtue:data.get('virtue')}));
          const belief=area('belief','',240);belief.required=true;
          const virtue=select('virtue',finale.virtues,finale.virtues[0][0]);
          answer.append(field('끝까지 지킬 신념',belief),field('이번 여정에서 얻은 미덕',virtue),submit('페이퍼 마스크에게 대답'));
          content.append(answer);
        }
        content.append(button('침묵한다',()=>send('storyAnswer',{})));
      }
      if(finale.waiting.length){
        content.append(note('아직 답하지 않은 승객 · '+finale.waiting.join(', ')));
        if(state.canManageStory)content.append(button('대답 마감',()=>{
          if(confirm('아직 답하지 않은 승객을 침묵으로 기록하고 진행할까요?'))
            send('storyFinaleAdvance',{phase:finale.phase,step:finale.step,closeAnswers:true});
        }));
      }else if(state.canManageStory)content.append(proceed('일행의 대답을 전한다'));
    }else if(finale.canResist||state.canManageStory){
      content.append(proceed(finale.phase==='resist'?finale.action:'이루다 1팀의 신호를 바라본다'));
    }
    return;
  }
  if(!opening){
    if(!peaceful)return;
    const complete=state.storyMode.index===state.storyMode.length;
    content.append(note(complete?'전투 없이 마지막 장면을 마쳤어요.':'전투 없이 이 장면을 통과했어요.'));
    if(state.canManageStory&&!complete)content.append(button('다음 장면 준비',()=>{selectedBattleMode='story';switchTab('battle');},true));
    return;
  }
  if(opening.choice){
    const {name,label,action,defy}=opening.choice;
    content.append(note(name+' · '+label+(defy?' · '+action:'')));
    if(defy)content.append(note('GM이 이 행동에 응답할 수 있어요. 대화하거나 능력치 판정을 요청한 뒤 진행하세요.'));
    if(state.canManageStory){
      if(opening.masks){
        for(const [mask,label,proposal] of [
          ['paper','페이퍼 마스크','회수 장치에 들어가라는 제안'],
          ['book','북 마스크','내면에서 목소리를 가려낼 메모']
        ]){
          const decision=opening.masks[mask];
          content.append(note(label+' · '+proposal+(decision?(decision==='accept'?' · 수락':' · 거절'):'')));
          if(!decision){
            const choices=el('div',undefined,{class:'row'});
            choices.append(button(label+' 제안 수락',()=>send('storyMask',{id:opening.id,mask,decision:'accept'})),
              button(label+' 제안 거절',()=>send('storyMask',{id:opening.id,mask,decision:'refuse'})));
            content.append(choices);
          }
        }
        if(!opening.masks.paper||!opening.masks.book)return;
      }
      if(!opening.choice.peaceful)content.append(button('전투 시작',()=>send('storyContinue',{id:opening.id}),!defy));
      if(opening.choice.peaceful||defy)content.append(button('전투 없이 진행',
        ()=>send('storyContinue',{id:opening.id,peaceful:true}),true));
    }
  }else if(opening.reading){
    return;
  }else if(!opening.mode&&state.canManageStory){
    const choose=formFor('storyConfigureChoice',(_,data)=>({id:opening.id,mode:data.get('mode'),chooser:data.get('chooser')}));
    const mode=select('mode',[['vote','승객 투표'],['individual','개인 선택']],'vote');
    const player=select('chooser',(state.dialogueCheckPlayers||[]).map(({id,name})=>[id,name]),state.me);
    const playerField=field('선택할 사람',player);
    const sync=()=>{playerField.hidden=player.disabled=mode.value!=='individual';};
    mode.onchange=sync;
    sync();
    choose.append(field('선택 방식',mode),playerField,submit('선택지 열기'));
    content.append(choose);
  }else if(opening.mode){
    const voting=opening.mode==='vote';
    const count=opening.options.reduce((total,option)=>total+option.count,0);
    content.append(el('strong',voting?'무엇을 하시겠어요? · '+count+' / '+opening.voters+'명 투표':
      '무엇을 하시겠어요? · '+(opening.chooser||'지정한 승객')+' 선택'));
    const options=el('div',undefined,{class:'row'});
    const custom=formFor('storyChoice',(_,data)=>({id:opening.id,choice:'defy',message:data.get('message')}));
    const message=area('message','',500);
    message.required=true;
    custom.hidden=true;
    custom.append(field('시도할 행동',message),submit(voting?'투표하기':'행동 보내기'));
    for(const option of opening.options){
      const label=option.label+(voting?' · '+option.count+'표':'');
      const choice=button(label,()=>{
        if(option.id==='defy'){custom.hidden=false;message.focus();return;}
        send('storyChoice',{id:opening.id,choice:option.id});
      },opening.ballot===option.id);
      choice.disabled=!opening.canChoose;
      if(voting)choice.setAttribute('aria-pressed',String(opening.ballot===option.id));
      options.append(choice);
    }
    content.append(options,custom);
    if(voting&&state.canManageStory&&count){
      const most=Math.max(...opening.options.map(option=>option.count));
      const winners=opening.options.filter(option=>option.count===most);
      const resolve=el('div',undefined,{class:'row'});
      if(winners.length>1)content.append(note('동률인 선택지 중 하나를 확정하세요.'));
      for(const option of winners)resolve.append(button('투표 마감 · '+option.label,()=>send('storyResolveVote',{id:opening.id,choice:option.id}),true));
      content.append(resolve);
    }
  }else content.append(note('승객의 선택을 기다리고 있어요.'));
}
function dialoguePanel({preserveStory=false,preserveChecks=false}={}){
  if(!dialogue){
    const stage=el('div',undefined,{class:'dialogue-stage'});
    const portraits=el('div',undefined,{class:'dialogue-portraits','aria-hidden':'true'});
    const speaker=el('strong','대화');
    const words=el('span','첫 대사를 입력해 이야기를 시작하세요.',{class:'dialogue-words'});
    const line=el('div',undefined,{class:'dialogue-line'});
    const reading=button('',advanceDialogue);
    reading.className='dialogue-reading';
    reading.setAttribute('aria-description','클릭하거나 Enter를 눌러 대사를 넘깁니다.');
    const live=el('div',undefined,{'aria-live':'polite','aria-atomic':'true'});
    const story=el('div',undefined,{class:'stack story-dialogue-controls'});
    reading.append(speaker,words);
    live.append(reading);
    line.append(live,story);
    stage.append(portraits);
    const speakerSelect=select('dialogueSpeaker',[],'');
    const controls=el('div',undefined,{class:'dialogue-gm-controls'});
    controls.append(searchableSelect('화자',speakerSelect));
    const portrait=input('dialoguePortrait','','file',{accept:'image/png,image/jpeg,image/webp'});
    const register=button('적 스탠딩 저장',async()=>{
      if(!speakerSelect.value||!portrait.files.length)return;
      const selected=speakerSelect.value;
      try{
        if(await send('dialogueEnemyArt',{speaker:selected,portraitFile:portrait.files[0]}))portrait.value='';
      }catch(error){errors.textContent=error.message;}
    });
    const portraitControl=el('div',undefined,{class:'row'});
    portraitControl.append(field('선택한 적의 스탠딩 (파일당 50MB)',portrait),register);
    controls.append(portraitControl);
    speakerSelect.onchange=()=>{portraitControl.hidden=!(state.dialogueFoes||[]).some(foe=>foe.id===speakerSelect.value);};
    const form=dialogueForm('대사','대사를 입력하세요',speakerSelect);
    form.querySelector('textarea').autofocus=true;
    const compose=el('div',undefined,{class:'dialogue-compose'});
    compose.append(form,controls);
    const composeDialog=el('dialog',undefined,{class:'dialogue-compose-modal',id:'dialogue-compose','aria-labelledby':'dialogue-compose-title'});
    const composeHeader=el('div',undefined,{class:'dialogue-compose-header'});
    composeHeader.append(el('h2','채팅 입력',{id:'dialogue-compose-title'}),button('닫기',()=>composeDialog.close()));
    const composeStatus=el('p',undefined,{class:'dialogue-compose-status',role:'status'});
    const composeBody=el('div',undefined,{class:'dialogue-compose-body'});
    composeBody.append(compose,composeStatus);
    composeDialog.append(composeHeader,composeBody);
    const viewport=window.visualViewport;
    const sizeCompose=()=>{
      const rect=line.getBoundingClientRect();
      const viewportTop=viewport?.offsetTop??0;
      const height=Math.min(rect.height,viewport?.height??innerHeight);
      const bottom=viewportTop+(viewport?.height??innerHeight);
      composeDialog.style.left=rect.left+'px';
      composeDialog.style.top=Math.max(viewportTop,Math.min(rect.top,bottom-height))+'px';
      composeDialog.style.width=rect.width+'px';
      composeDialog.style.height=height+'px';
    };
    const lineSize=new ResizeObserver(sizeCompose);
    const notices=new MutationObserver(()=>{
      composeStatus.textContent=errors.textContent||feedback.textContent;
    });
    const openCompose=button('채팅 입력',()=>{
      composeStatus.textContent='';
      notices.observe(errors,{childList:true});
      notices.observe(feedback,{childList:true});
      sizeCompose();
      lineSize.observe(line);
      window.addEventListener('resize',sizeCompose);
      viewport?.addEventListener('resize',sizeCompose);
      viewport?.addEventListener('scroll',sizeCompose);
      composeDialog.showModal();
    });
    openCompose.setAttribute('aria-haspopup','dialog');
    openCompose.setAttribute('aria-controls',composeDialog.id);
    composeDialog.addEventListener('close',()=>{
      if(composeDialog.open)return;
      notices.disconnect();
      lineSize.disconnect();
      window.removeEventListener('resize',sizeCompose);
      viewport?.removeEventListener('resize',sizeCompose);
      viewport?.removeEventListener('scroll',sizeCompose);
    });
    const transcript=el('div',undefined,{class:'dialogue-history dialogue-overlay-panel',id:'dialogue-history',hidden:true});
    const history=el('ol',undefined,{class:'log','aria-label':'세션 대화 기록'});
    transcript.append(history);
    const chatTools=el('div',undefined,{class:'dialogue-chat-tools','aria-label':'대화 도구'});
    const historyToggle=button('대화 기록',()=>{
      transcript.hidden=!transcript.hidden;
      historyToggle.setAttribute('aria-expanded',String(!transcript.hidden));
      if(!transcript.hidden)history.scrollTop=history.scrollHeight;
    });
    historyToggle.setAttribute('aria-controls',transcript.id);
    historyToggle.setAttribute('aria-expanded','false');
    const reportButton=button('전투 통계',openBattleReport);
    chatTools.append(historyToggle,openCompose,reportButton);
    const dock=el('div',undefined,{class:'dialogue-dock'});
    dock.append(transcript,chatTools,line);
    const checkTools=el('div',undefined,{class:'row'});
    checkTools.append(button('능력치 판정 요청',()=>openDialogueCheck()),button('룰북',openStoryGuide),button('스토리 대본',openSessionStory));
    const rewardGrant=button('GM 보상 지급',openRewardGrant);
    checkTools.append(rewardGrant);
    const checks=el('div',undefined,{class:'stack dialogue-checks','aria-live':'polite','aria-label':'응답할 능력치 판정'});
    stage.append(checks);
    const checkHistory=el('details',undefined,{class:'dialogue-check-history'});
    const checkSummary=el('summary');
    const checkArchive=el('div',undefined,{class:'stack dialogue-check-archive'});
    checkHistory.append(checkSummary,checkArchive);
    const download=journeyDownloadButton();
    const publicStory=button('공개된 스토리 대본',openSessionStory);
    const inventory=el('p',undefined,{class:'notice minor'});
    const menu=el('details',undefined,{class:'dialogue-menu'});
    const menuItems=el('div',undefined,{class:'stack dialogue-menu-items'});
    const navigation=el('nav',undefined,{class:'row','aria-label':'세션 이동'});
    navigation.append(el('a','방으로',{href:roomPath(code)}),...[
      ['battle','전투'],['character','캐릭터'],['cards','카드 · 덱']
    ].map(([key,label])=>button(label,()=>{menu.open=false;switchTab(key);})));
    menuItems.append(navigation,checkTools,publicStory,checkHistory,inventory,download);
    menu.append(el('summary','세션 메뉴'),menuItems);
    const root=el('section',undefined,{class:'dialogue-screen','aria-label':'세션 대화'});
    root.append(stage,dock,menu,composeDialog);
    dialogue={root,stage,line,story,reading,checks,checkTools,rewardGrant,checkHistory,composeDialog,
      checkSummary,checkArchive,download,publicStory,inventory,portraits,speaker,words,history,historyToggle,reportButton,
      controls,speakerSelect,portraitControl,actors:new Map(),latest:null,page:0,pages:[]};
  }
  const {root,history}=dialogue;
  const {controls,speakerSelect,portraitControl}=dialogue;
  const battle=state.battle;
  const customArt=!state.storyOpening&&(battle?.visuals?.includes('dialogue')?'dialogue':
    battle?.visuals?.includes('background')?'background':null);
  const theme=state.dialogueTheme||battleStageArt[battle?.encounter?.id]||'dialogue-train';
  const backdrop=customArt?artUrl('board','battle.'+customArt,battle.id):assetPath('/battle-stage/'+theme+'-background.webp');
  dialogue.stage.style.setProperty('--dialogue-backdrop','url('+JSON.stringify(backdrop)+')');
  if(!preserveStory)updateStoryOpening();
  controls.hidden=!state.manager;
  dialogue.reportButton.hidden=!state.battleReport;
  dialogue.rewardGrant.hidden=!state.canGrantRewards;
  const seated=state.roster.some(player=>player.id===state.me);
  dialogue.download.hidden=!state.manager&&!seated;
  dialogue.publicStory.hidden=state.canManageStory||!seated;
  dialogue.publicStory.textContent=state.storyPublished?.length?'공개된 스토리 대본 · '+state.storyPublished.length+'장면':'공개된 스토리 대본';
  const items=(state.storyInventory||[]).map(item=>item.name+' ×'+item.quantity);
  dialogue.inventory.hidden=!seated&&!state.trainShop?.locked&&!items.length;
  dialogue.inventory.textContent=['잔향 조각 '+(state.trainShop?.balance||0)+'개','덱 수정권 '+(state.trainShop?.permits||0)+'장',...items].join(' · ');
  if(!preserveChecks)updateDialogueChecks();
  const foes=state.manager&&!state.storyOpening?state.dialogueFoes||[]:[];
  const menu=JSON.stringify([state.manager,foes]);
  if(dialogue.foeMenu!==menu){
    dialogue.foeMenu=menu;
    if(state.manager)dialogueSpeakerOptions(speakerSelect);
    else speakerSelect.value='';
  }
  portraitControl.hidden=!foes.some(foe=>foe.id===speakerSelect.value);
  const messages=state.dialogue||[];
  const latest=messages.at(-1);
  const openingId=state.storyOpening?.id;
  const openingChanged=dialogue.openingId!==openingId;
  dialogue.openingId=openingId;
  if(latest?.id===dialogue.latest&&!openingChanged){
    updateDialogueAdvance(messages);
    return root;
  }
  const previousLatest=messages.findIndex(entry=>entry.id===dialogue.latest);
  const following=dialogue.entryId===dialogue.latest&&dialogue.page===dialogue.pages.length-1;
  const current=messages.findIndex(entry=>entry.id===dialogue.entryId);
  const followHistory=history.scrollHeight-history.clientHeight-history.scrollTop<18;
  const top=history.scrollTop;
  dialogue.latest=latest?.id;
  history.replaceChildren(...messages.map((entry,index)=>{
    const row=el('li');
    const read=button('',()=>showDialoguePage(messages,index,0));
    read.append(el('strong',entry.name),document.createTextNode(' · '+entry.message));
    row.append(read);
    return row;
  }));
  if(!messages.length)history.append(el('li','아직 대사가 없어요.'));
  history.scrollTop=followHistory?history.scrollHeight:top;
  const keep=current>=0&&!following&&!openingChanged;
  const next=previousLatest>=0?Math.min(previousLatest+1,messages.length-1):messages.length-1;
  showDialoguePage(messages,keep?current:next,keep?dialogue.page:0);
  return root;
}
function updateDialogueAdvance(messages){
  const opening=state.storyOpening;
  const unread=dialogue.page+1<dialogue.pages.length||dialogue.entryId!==messages.at(-1)?.id;
  const canAdvance=!!(dialogue.entryId&&(unread||opening?.reading&&state.canManageStory)&&!dialogue.advancing);
  dialogue.reading.setAttribute('aria-disabled',String(!canAdvance));
  dialogue.reading.tabIndex=canAdvance||document.activeElement===dialogue.reading?0:-1;
}
async function advanceDialogue(){
  if(dialogue.reading.getAttribute('aria-disabled')==='true')return;
  const messages=state.dialogue||[];
  const index=messages.findIndex(entry=>entry.id===dialogue.entryId);
  if(index<0)return;
  if(dialogue.page+1<dialogue.pages.length){
    showDialoguePage(messages,index,dialogue.page+1);
  }else if(index<messages.length-1){
    showDialoguePage(messages,index+1,0);
  }else if(state.storyOpening?.reading&&state.canManageStory){
    const {id,cursor}=state.storyOpening;
    dialogue.advancing=true;
    updateDialogueAdvance(messages);
    try{
      await send('storyAdvance',{id,cursor});
    }finally{
      dialogue.advancing=false;
      updateDialogueAdvance(state.dialogue||[]);
    }
  }
}
function showDialoguePage(messages,index,page){
  const {root,line,portraits,speaker,words,actors}=dialogue;
  const entry=messages[index];
  const changed=dialogue.entryId!==entry?.id;
  if(changed)dialogue.pages=entry?dialoguePages(entry.message):[];
  dialogue.entryId=entry?.id;
  const lastPage=dialogue.pages.length-1;
  const isLatest=index===messages.length-1;
  dialogue.page=Math.max(0,Math.min(lastPage,page));
  speaker.textContent=entry?.name||'대화';
  words.textContent=dialogue.pages[dialogue.page]||(entry?'':'첫 대사를 입력해 이야기를 시작하세요.');
  updateDialogueAdvance(messages);
  line.scrollTop=0;
  line.dataset.readingEarlier=String(!isLatest||!!(state.storyOpening||state.storyFinale||state.storyMode?.lastPeaceful)&&dialogue.page<lastPage);
  dialogue.historyToggle.textContent=isLatest?'대화 기록':'대화 기록 · 새 대사';
  if(!changed)return;
  const cast=new Map();
  for(let i=0;i<=index;i++){
    const item=messages[i];
    for(const [id,other] of cast)if(id!==item.actor&&item.at-other.at>=10000)cast.delete(id);
    if(!['story:나레이션','story:안내방송'].includes(item.actor))cast.set(item.actor,item);
  }
  const previous=new Map([...actors].map(([id,node])=>[id,node.getBoundingClientRect().left]));
  for(const [id,node] of actors)if(!cast.has(id)){node.remove();actors.delete(id);}
  const animate=!matchMedia('(prefers-reduced-motion: reduce)').matches;
  for(const [id,actorEntry] of cast){
    let node=actors.get(id);
    if(!node){node=el('div',undefined,{class:'dialogue-actor'});actors.set(id,node);portraits.append(node);}
    const art=actorEntry.portraitKey?artUrl(actorEntry.portraitKey,'dialogue.enemy',actorEntry.artVersion):
      actorEntry.enemy?battleArt({id,name:actorEntry.name},'idle'):actorEntry.artVersion!=null?artUrl(id,'normal.idle',actorEntry.artVersion):null;
    if(!node.firstChild||node.dataset.art!==(art||'')||node.dataset.name!==actorEntry.name){
      const fallback=el('span',Array.from(actorEntry.name)[0]||'?',{class:'dialogue-placeholder'});
      if(art){
        const image=el('img',undefined,{src:art,alt:'',class:art.includes('/dark-halo-')?'dark-halo-portrait':undefined});
        image.onerror=()=>image.replaceWith(fallback);
        node.replaceChildren(image);
      }else node.replaceChildren(fallback);
      node.dataset.art=art||'';
      node.dataset.name=actorEntry.name;
    }
    node.classList.toggle('speaking',id===entry?.actor);
  }
  if(root.isConnected&&animate){
    for(const [id,node] of actors){
      const shift=previous.get(id)-node.getBoundingClientRect().left;
      if(Number.isFinite(shift)&&Math.abs(shift)>1)node.animate([{transform:'translateX('+shift+'px)'},{transform:'translateX(0)'}],{duration:500,easing:'ease'});
    }
    actors.get(entry?.actor)?.firstElementChild?.animate([{transform:'translateY(0)'},{transform:'translateY(-14px)',offset:0.38},{transform:'translateY(0)'}],{duration:360,easing:'ease-out'});
  }
}
let currentStoryOpening, inStoryFinale=false, remoteRenderPending=false;
const remoteRenderIgnored=new Set(['revision','collectionRevision','editedCardId','importDiagnostics','dialogue','savedAt','conceptCardReference']);
const openedDisclosures=new WeakSet();
const activePointers=new Set();
const popoversSupported=typeof HTMLElement.prototype.showPopover==='function';

function editingSessionView(){
  const focused=document.activeElement;
  return activePointers.size>0||
    !!document.querySelector('dialog[open]')||
    !!panel.querySelector('.judgment-map')||
    popoversSupported&&!!panel.querySelector(':popover-open')||
    panel.contains(focused)&&focused.matches('textarea, select, input:not([type=hidden]), [contenteditable=true]')||
    [...panel.querySelectorAll('details[open]:not(.battle-dialogue)')].some(node=>openedDisclosures.has(node))||
    [...panel.querySelectorAll('.battle-mobile-toggle[aria-expanded=true]')].some(node=>node.getClientRects().length)||
    !!panel.querySelector('.battle-intent-preview:not([hidden]), .battle-card-tag-picker:not([hidden])')||
    [...panel.querySelectorAll('input[type=file]')].some(node=>node.files?.length)||
    tab!=='battle'&&draftDirty;
}
function flushRemoteRender(){
  if(remoteRenderPending&&!busy&&!paperSending&&!document.hidden&&!editingSessionView())render();
}
function applyRemoteState(previous){
  const before=previous.battle, after=state.battle;
  if(before?.id!==after?.id||before?.round!==after?.round||before?.phase!==after?.phase)battleDraft=null;
  syncBattleMusic(after,state.battleMusic);
  if(tab==='battle'&&battleDialogue?.root.isConnected){
    battleDialoguePanel();
    syncBattleSpeech();
    syncPassiveVisuals();
  }
  paperVisuals();
  const accessChanged=['me','manager','canManageStory','canGrantRewards','canSetBattleMusic'].some(key=>state[key]!==previous[key]);
  if(accessChanged||paperBlocksTab(tab)){render();return;}
  // The dialogue screen updates its existing DOM, including its open composer.
  if(tab==='dialogue'&&dialogue?.root.parentNode===panel&&
    currentStoryOpening===state.storyOpening?.id&&inStoryFinale===!!state.storyFinale){
    const focused=document.activeElement;
    const preserveStory=dialogue.story.contains(focused)||draftDirty&&!!dialogue.story.querySelector('form:not([hidden])');
    const preserveChecks=[dialogue.checks,dialogue.checkArchive].some(node=>node.contains(focused));
    dialoguePanel({preserveStory,preserveChecks});
    remoteRenderPending=preserveStory||preserveChecks;
    return;
  }
  const viewChanged=Object.keys({...previous,...state}).some(key=>!remoteRenderIgnored.has(key)&&state[key]!==previous[key]&&JSON.stringify(state[key])!==JSON.stringify(previous[key]));
  if(tab==='dialogue'||viewChanged)remoteRenderPending=true;
  if(remoteRenderPending&&!editingSessionView())render();
}
function render(){
  remoteRenderPending=false;
  syncBattleMusic(state?.battle,state?.battleMusic);
  if(!state)return;
  battleSpriteObserver?.disconnect();
  battleLayoutObserver?.disconnect();
  if(currentStoryOpening!==state.storyOpening?.id){
    if(state.storyOpening)tab='dialogue';
    else if(tab==='dialogue'&&state.battle?.phase==='planning')tab='battle';
    currentStoryOpening=state.storyOpening?.id;
  }
  if(state.storyFinale&&!inStoryFinale)tab='dialogue';
  inStoryFinale=!!state.storyFinale;
  if(!state.canManageStory){
    for(const reader of document.querySelectorAll('[data-story-private][open]'))reader.close();
  }
  if(paperLocksNavigation()){
    const readers=document.querySelectorAll('.session-story-reader[open]');
    for(const reader of readers)reader.close();
    if(paperBlocksTab(tab)||readers.length){
      tab='battle';draftDirty=false;showPaperTabBlock();
    }
  }
  for(const list of panel.querySelectorAll('.card-list-scroll'))cardListPositions.set(list.ariaLabel,list.scrollTop);
  panel.closest('main').classList.toggle('card-studio-page',tab==='cards');
  for(const x of document.querySelectorAll('#tabs button')){
    x.setAttribute('aria-pressed',String(x.dataset.tab===tab));
    if(x.dataset.tab==='dialogue'){
      const pending=(state.dialogueChecks||[]).filter(check=>check.status==='open'&&
        check.targets.some(target=>target.id===state.me)&&!check.results.some(result=>result.actor===state.me)).length;
      x.textContent=pending?'대화창 · 판정 '+pending:'대화';
    }
  }
  if(tab==='dialogue'){
    const root=dialoguePanel();
    if(root.parentNode!==panel)panel.replaceChildren(root);
    paperVisuals();
    return;
  }
  if(dialogue?.composeDialog.open)dialogue.composeDialog.close();
  if(tab==='battle'){
    displayedBattleTurn=battleTurn(state.battle);
    rememberBattleChatScroll();
  }
  panel.replaceChildren(tab==='battle'?battlePanel():tab==='character'?character():cards());
  if(tab==='battle'){restoreBattleChatScroll();syncBattleSpeech();syncPassiveVisuals();}
  if(tab==='battle'&&state.storyOpening&&state.battle)
    panel.prepend(button('대화창에서 장면 진행',openDialogue,true));
  paperVisuals();
  if(!studio&&!panel.querySelector('.battle-dummy')){
    const editControls=battleEditControls();
    if(editControls)panel.prepend(editControls);
  }
  for(const list of panel.querySelectorAll('.card-list-scroll'))list.scrollTop=cardListPositions.get(list.ariaLabel)||0;
}
for(const x of document.querySelectorAll('#tabs button'))x.onclick=()=>switchTab(x.dataset.tab);
compactBattleScreen.addEventListener('change',()=>{
  if(tab!=='battle'||!state?.battle)return;
  remoteRenderPending=true;
  flushRemoteRender();
});
panel.addEventListener('click',event=>{
  const details=event.target.closest?.('summary')?.parentElement;
  if(details?.tagName==='DETAILS')openedDisclosures.add(details);
},true);
panel.addEventListener('pointerdown',event=>activePointers.add(event.pointerId),true);
for(const event of ['pointerup','pointercancel'])document.addEventListener(event,event=>activePointers.delete(event.pointerId),true);
window.addEventListener('blur',()=>activePointers.clear());
for(const event of ['close','toggle','focusout'])document.addEventListener(event,()=>setTimeout(flushRemoteRender,0),true);
try{
  state=await request();render();
  setInterval(paperHeartbeat,3000);
  for(const event of ['pointerup','keydown','drop'])document.addEventListener(event,event=>{
    if(state?.battle?.paper&&tab==='battle'&&event.target.closest?.('.battle-grid,.battle-hand,.battle-action-queue'))paperActivity=true;
  });
  const fullRefreshInterval=2300;
  const battlePollInterval=200;
  let lastFullRefresh=performance.now();
  // Room membership and collection changes can happen without updating the battle revision.
  const battleIsActive=()=>!studio&&state?.battle?.phase==='planning';
  const pollInterval=()=>battleIsActive()?battlePollInterval:fullRefreshInterval;
  async function pollGameState(){
    const startedAt=performance.now();
    let failed=false;
    try{
      if(busy||paperSending||document.hidden)return;
      const before=state;
      const checkRevision=battleIsActive()&&startedAt-lastFullRefresh<fullRefreshInterval;
      const next=await request(undefined,checkRevision?before.revision:undefined);
      if(busy||paperSending||state!==before)return;
      if(!next){
        flushRemoteRender();
        return;
      }
      lastFullRefresh=performance.now();
      const updated=next.revision!==before.revision||next.collectionRevision!==before.collectionRevision||
        ['manager','canManageStory','canGrantRewards','canSetBattleMusic','roster','saveSlots','unlockedBattleMusic']
          .some(key=>JSON.stringify(next[key])!==JSON.stringify(before[key]));
      if(updated){
        state=next;
        applyRemoteState(before);
      }
      flushRemoteRender();
    }catch{
      failed=true;
    }finally{
      const delay=failed?fullRefreshInterval:pollInterval();
      setTimeout(pollGameState,Math.max(0,delay-(performance.now()-startedAt)));
    }
  }
  if(!state.iruda)setTimeout(pollGameState,pollInterval());
}catch(err){
  errors.textContent=err.message;
  panel.replaceChildren(studio?accountPanel():el('a','방으로 돌아가기',{href:roomPath(code)}));
}
