import {cardGifPath} from '../public/rules.js';
import {maxRoomMusicBytes,battleMusicCueModes,battleMusicCueEnds} from '../public/rules.js';
import {delayedEffectPhases,delayedEffectAnchors,maxEffectDelayRounds} from '../public/rules.js';
import {bossCardBlocks} from './boss-card-blocks.js';
import {cardUsesAuxiliaryHand} from '../public/rules.js';
import {currentUnitStats,unitStatPercentBases} from '../public/rules.js';
import {vanishCardZones} from '../public/rules.js';
import {maxBattleNumber,scalableDamageEffects,safeBattleNumber} from '../public/rules.js';
import {conceptToolSelectors} from '../public/rules.js';
import {discardOrders,discardPositions,discardCountModes} from '../public/rules.js';
import {keywordGainConditions,keywordGainModes,keywordGainRecipients} from '../public/rules.js';
import {projectBattleCard,spendBattleCardChanges,gridCanAimTile,gridIndex,gridValid, gridSize, gridTileGroups, gridDistance, gridPoint, gridLineOfSight, gridPaths, gridTravelCost, gridDisplacement, gridCardInRange,gridActionSeparation,gridCardHasReach, gridTargetLimit, gridSplashTargets, maxRangeX, maxRangeY, customRangeRadius, maxRangeRadius, collapseTargets,gridRandomTarget} from '../public/grid.js';
import {unitEffectKinds,unitStatOptions,unitStatModes,splitHealthModes,unitSummonPatterns,unitSummonSides,unitSummonTargets,unitSuspensionModes,unitDamageDirections,unitDamageFilters,unitOverflowModes,unitHealCeilingModes,cardBaseDamageTypes,effectDistanceOrigins,distanceRecipients,rangeEffectRecipients,randomEffectRecipients,effectRecipientRanges,criticalDamagePercent,displacementOrigins} from '../public/rules.js';
import {cardTransferZones,cardTransferModes,cardTransferPositions,cardTransferRecipients,cardSelectionZones,cardSelectionOrders,cardSelectionFilters,autoCardTargets,autoCardCosts,maxCardTags,parseCardTags} from '../public/rules.js';
import {mindDiscountModes,mindDiscountScopes,baseCardMindCost,discountMindCost} from '../public/rules.js';
import {autoCardTargetSides,autoCardTargetFallbacks} from '../public/rules.js';
import {attackRuleOptions,cardTargetFactions,incomingDamageTriggers,normalizeIncomingDamage} from '../public/rules.js';
import {battleVisualLimits} from '../public/rules.js';
import {conceptToolFileFormat} from '../public/rules.js';
import {canonicalActivityLocation,stackFileFormat} from '../public/rules.js';
import {cardCoefficientHits,cardCoefficientRateModes,cardChangeTargets,cardChangeScopes,cardChangeFlags,cardChangeRangeModes,powerAdjustmentStages,powerAdjustmentModes,powerAdjustmentChecks,powerAdjustmentStacking,observedUnitTimings,innatePassiveDefaults,migrateHanPassives,passiveCombatEvents,evadeTimings,blockStackDefaults,migrateBlockStackTrait,normalizeDamageTiming,pendingDamageResources,pendingDamageTypes,damageFilterTimings,normalizeStackGrantAdjustment,normalizeStackTransfer,stackGrantAdjustModes,stackGrantSources,stackGrantRecipients,keywordTriggerTimings,keywordTriggerTargets,maxKeywordTriggers,actionPreparationEffects} from '../public/rules.js';
import {enemyCardNotes,enemyPassiveNotes,enemyPassiveLists} from './enemy-intel.js';
import {statNames,powerAbilityStats,powerCoefficientStats,statCheckValue,stackClasses,stackClassScanMetrics,combatScanConditions,combatScanResults,damageRecordDirections,damageRecordResources,damageRecordPeriods,damageMemoryModes,maxDamageRecord,maxDamageMemoryName,stackClassification,battleMusicTracks,battleMusicForEncounter,instantMoveModes,instantMoveDirections,instantMoveOffsets,instantMoveAnchors,instantMoveOrders,instantMoveStackTests,instantMoveStackMetrics,maxInstantMove,maxStandingImageBytes,maxPortraitDataLength,maxConceptTools,keywordOwnedZones,keywordScanModes,keywordScanPeriods,stackScanScopes,stackScanMetrics,stackGainLimits,stackGainLimitMax,durationPolicies,durationPolicyKinds,maxDurationCap,shieldGrantEffects,shieldStackModes,locationTags,locationTagAliases,revealThresholds,trainReturnMind,baseHp,characterCombatStats,lifeStealDamageTypes,lifeStealVictims,lifeStealHealers,lifeStealDamageResources,lifeStealBases,lifeStealShieldModes,lifeStealRecoveryResources,shieldConversionOutputs,damageConversionFormulaModes,damageConversionUnits,stackRatioBases,stackRatioEffects,effectNumberBounds,conceptStacks,basicStacks,planningTimings,cardZoneTimings,zoneCardFilters,zoneOwnerFilters,heldStackEffectKinds,hitTargetModes, hitResultTests, flowGates, maxGateInputs, maxGateTests, maxCustomStacks, maxStackNameLength, effectStackNames, effectCardReferences, mapEffectCardReferences, maxFlowDepth, maxFlowRepeat, maxFlowActivations, maxExpressionDepth, maxMathTerms, maxMathParts, flowMathTerms, flowArithmetic, flowComparisons, flowStats, flagConditions, replacementConditions, maxPassives, maxPassiveEffects, passiveRoundTimings, passiveEffectKinds, passiveTimingsFor, baseActions, maxActions, statuses, effects, effectSettings, temptationLimit, temptationStrain, mentalCrisisThreshold, awakeningPower, crisisRecovery, signedEffects, percentageDefaults, ratioEffects, effectRatioBases, configurableRatioEffects,  maxStatusRounds, healthBases, healthRatioEffects, maxDeferralRounds, applyPowerRatio, battleShieldDamage, battlePowerShares, effectRecipients, diceConditions, diceConditionTimings, maxDiceTotal, effectConditions, maxStatusStacks, maxStackPotency, stackPotency, maxCollectiveStackConsume, bossDamageModifiers, stackGrantEffects, stackConsumeAmounts, stackConsumeScopes, stackConsumePriorities, taggedEffects, discardCosts, resourceCosts, resourceScales, teamEffects, copyEffects, unnumberedEffects, stagedPowerEffects, stagedPowerTimings, amplifyHitTargets, effectLimitPeriods, maxEffectActivations, timings, maxCardHits,  hitEffectTimings, cardHitPowers, maxOverloadCost, defaultOverloadCost, roles, cardStates, cardState, crisisRounds, crisisVows, artForms, artPoses, effectiveCardCost, applauseAttack, cardUsable, deckSize, deckCopyLimit, cardFileFormat, passiveFileFormat, characterFileFormat, parsePower, mentalPower} from '../public/rules.js';

const gameFail = message => { throw new GameInputError(message); };
class GameInputError extends Error {}
class GameTimingError extends GameInputError {}
const gameTimingFail=message=>{throw new GameTimingError(message);};
const bounded = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
const gameInt = (x, lo, hi) => Number.isInteger(x) && x >= lo && x <= hi;
const gameText = (x, n) => typeof x === 'string' ? x.trim().slice(0,n) : '';
const gameId = () => crypto.randomUUID();
const gameEmpty = () => ({profiles:{},battle:null});
const gameRoll = (sides) => Math.floor(Math.random()*sides)+1;
function gameShuffle(cards) {
  const result = [...cards];
  for (let i=result.length-1;i>0;i--) {
    const j=gameRoll(i+1)-1;
    [result[i],result[j]]=[result[j],result[i]];
  }
  return result;
}
function gameRollPower(formula,fixedFace){
  const {count,sides,bonus}=parsePower(formula);
  return {sides,bonus,faces:Array.from({length:count},()=>fixedFace?Math.min(fixedFace,sides):gameRoll(sides))};
}
const gameRanges = value => {
  const parts = typeof value === 'string' ? value.split(',').map(p=>p.trim()) : [];
  if (!parts.length || parts.length>8) gameFail('사거리를 확인해 주세요.');
  return parts.map(part=>{
    const m=part.match(/^(\d{1,2})(?:\s*[~–-]\s*(\d{1,2}))?$/);
    if (!m || Number(m[1])>Number(m[2]??m[1]) || Number(m[2]??m[1])>12) gameFail('사거리는 0~12칸에서 1, 3 또는 1~3처럼 입력하세요.');
    return [Number(m[1]),Number(m[2]??m[1])];
  });
};
function gameRangeShape(shape){
  if(shape==null)return;
  if(shape.kind==='rectangle'&&gameInt(shape.x,0,maxRangeX)&&gameInt(shape.y,0,maxRangeY)){
    return {kind:shape.kind,x:shape.x,y:shape.y};
  }
  if(['circle','cross'].includes(shape.kind)&&gameInt(shape.radius,1,maxRangeRadius))return {kind:shape.kind,radius:shape.radius};
  if(shape.kind==='custom'&&Array.isArray(shape.cells)&&shape.cells.length<=(customRangeRadius*2+1)**2-1&&
    shape.cells.every(cell=>Array.isArray(cell)&&cell.length===2&&cell.every(offset=>gameInt(offset,-customRangeRadius,customRangeRadius))&&(cell[0]||cell[1]))){
    return {kind:shape.kind,cells:[...new Map(shape.cells.map(cell=>[cell.join(','),cell])).values()]};
  }
  gameFail('격자 범위의 모양과 칸을 확인하세요.');
}
function gameCardPropertyPatch(raw){
  if(!raw||typeof raw!=='object'||Array.isArray(raw))gameFail('변경할 카드 속성을 설정하세요.');
  const patch={};
  for(const key of ['range','splash']){
    const value=raw[key];
    if(!value)continue;
    if(!Object.hasOwn(cardChangeRangeModes,value.mode)||value.mode==='keep')gameFail('사거리 변경 방식을 확인하세요.');
    if(value.mode==='set'){
      const rangeShape=gameRangeShape(value.rangeShape);
      const range=rangeShape?'0':gameText(value.range,36);
      gameRanges(range);
      patch[key]={mode:'set',range,...(rangeShape?{rangeShape}:{})};
    }else patch[key]={mode:'add'};
  }
  if(raw.target!=null){
    if(!Object.hasOwn(cardChangeTargets,raw.target))gameFail('변경할 대상 형태를 확인하세요.');
    patch.target=Number(raw.target)||raw.target;
  }
  for(const [key,allowed] of Object.entries({faction:cardTargetFactions,hitMode:hitTargetModes,noAttackDamage:attackRuleOptions.attackDamage})){
    if(raw[key]==null)continue;
    if(!Object.hasOwn(allowed,raw[key]))gameFail('변경할 카드 옵션을 확인하세요.');
    patch[key]=raw[key];
  }
  if(raw.coefficients!=null){
    if(!Array.isArray(raw.coefficients))gameFail('타격별 계수 변경 규칙을 확인하세요.');
    const rows=raw.coefficients.map(row=>{
      const {hit='all',hitIndex=1,from='any',to='',occurrence=0,rateMode='keep',rate=0}=row||{};
      if(!Object.hasOwn(cardCoefficientHits,hit)||!gameInt(hitIndex,1,maxCardHits)||
        from!=='any'&&!Object.hasOwn(powerCoefficientStats,from)||to&&!Object.hasOwn(powerCoefficientStats,to)||
        !gameInt(occurrence,0,maxMathParts)||!Object.hasOwn(cardCoefficientRateModes,rateMode)||
        !Number.isFinite(rate)||Math.abs(rate)>10000||!to&&rateMode==='keep')
        gameFail('계수를 변경할 타격과 원래·새 능력치를 확인하세요.');
      return {hit,hitIndex,from,to,occurrence,rateMode,rate,...(rateMode!=='keep'&&row.rateExpr?{rateExpr:gameExpression(row.rateExpr)}:{})};
    });
    if(rows.length)patch.coefficients=rows;
  }
  if(raw.flags)for(const [key,value] of Object.entries(raw.flags)){
    if(!Object.hasOwn(cardChangeFlags,key)||typeof value!=='boolean')gameFail('변경할 카드 속성의 사용 여부를 확인하세요.');
    (patch.flags??={})[key]=value;
  }
  if(!Object.keys(patch).length)gameFail('변경할 카드 속성을 하나 이상 설정하세요.');
  return patch;
}
function gameDamageRead(raw,allowMemory=true){
  const period=raw?.period||'round',direction=raw?.direction||'taken',resource=raw?.resource||'hp';
  const name=gameText(raw?.name,maxDamageMemoryName);
  if(!Object.hasOwn(damageRecordPeriods,period)||!Object.hasOwn(damageRecordDirections,direction)||
     !Object.hasOwn(damageRecordResources,resource)||period==='memory'&&(!allowMemory||!name))
    gameFail('피해 기록의 방향, 종류, 기간 또는 이름을 확인하세요.');
  return {period,direction,resource,...(period==='memory'?{name}:{})};
}
function gameCombatScan(raw,condition){
  const scope=raw?.scope||'party',result=raw?.result||'units',op=raw?.op||'gte';
  const min=raw?.minimum??1,max=raw?.maximum??maxDamageRecord,threshold=raw?.threshold??1;
  const names=typeof raw?.names==='string'?[...new Set(raw.names.split(/[,\n]/).map(name=>name.trim().normalize('NFKC')).filter(Boolean))]:[];
  if(!Object.hasOwn(stackScanScopes,scope)||!Object.hasOwn(combatScanResults,result)||!Object.hasOwn(flowComparisons,op)||
    !gameInt(min,0,maxDamageRecord)||!gameInt(max,min,maxDamageRecord)||!gameInt(threshold,0,maxDamageRecord)||
    scope==='named'&&(!names.length||names.length>12||names.some(name=>name.length>50)))gameFail('감지할 범위와 수치를 확인하세요.');
  const filter=condition==='stackClassScan'?
    {classification:raw?.classification||'negative',metric:raw?.metric||'types'}:
    {damage:gameDamageRead(raw?.damage)};
  if(condition==='stackClassScan'&&(!Object.hasOwn(stackClasses,filter.classification)||!Object.hasOwn(stackClassScanMetrics,filter.metric)))
    gameFail('중첩 분류와 수치 기준을 선택하세요.');
  return {condition,scope,result,op,minimum:min,maximum:max,threshold,...filter,
    ...(scope==='named'?{names:names.join(', ')}:{}),...(raw?.thresholdExpr?{thresholdExpr:gameExpression(raw.thresholdExpr)}:{})};
}
function gameExpression(raw,depth=0,budget={left:maxMathParts}){
  if(--budget.left<0)gameFail('수식 하나에 연결하는 파츠는 최대 '+maxMathParts+'개예요.');
  if(!raw||depth>maxExpressionDepth)gameFail('수치 블록의 연결이 너무 깊거나 비어 있어요.');
  const {type}=raw;
  if(type==='powerBase')return {type};
  if(type==='abilityValue'&&Object.hasOwn(powerCoefficientStats,raw.stat))return {type,stat:raw.stat};
  if(type==='powerCoefficient'&&Object.hasOwn(powerCoefficientStats,raw.stat)&&
    Number.isFinite(raw.rate)&&Math.abs(raw.rate)<=10000)return {type,stat:raw.stat,rate:raw.rate};
  if(['number','percent'].includes(type)&&gameInt(raw.value,-maxBattleNumber,maxBattleNumber))return {type,value:raw.value};
  if(type==='stackValue'&&['self','target'].includes(raw.subject)&&['count','power'].includes(raw.metric)){
    const tag=gameText(raw.tag,maxStackNameLength);
    if(tag&&!Object.hasOwn(Object.prototype,tag))return {type,subject:raw.subject,metric:raw.metric,tag,...(raw.stackOnly===true?{stackOnly:true}:{})};
  }
  if(type==='stat'&&Object.hasOwn(flowStats,raw.stat))return {type,stat:raw.stat};
  if(type==='damageRecord'&&['self','target'].includes(raw.subject))return {type,subject:raw.subject,damage:gameDamageRead(raw.damage)};
  if(type==='math'&&Object.hasOwn(flowArithmetic,raw.op)){
    if(raw.terms!==undefined){
      if(!Array.isArray(raw.terms)||!gameInt(raw.terms.length,2,maxMathTerms))gameFail('연산 블록에는 항을 2~'+maxMathTerms+'개 연결할 수 있어요.');
      return {type,op:raw.op,terms:raw.terms.map(term=>gameExpression(term,depth+1,budget))};
    }
    return {type,op:raw.op,left:gameExpression(raw.left,depth+1,budget),right:gameExpression(raw.right,depth+1,budget)};
  }
  gameFail('수치 블록을 확인하세요.');
}
function gameFlowTest(raw,row,id,owned,depth=0,budget={left:maxGateTests}){
  if(--budget.left<0)gameFail('조건 하나에 연결하는 파츠는 최대 '+maxGateTests+'개예요.');
  if(!raw||depth>maxExpressionDepth)gameFail('조건 블록의 연결이 너무 깊거나 비어 있어요.');
  const {type}=raw;
  if(type==='hitResult'){
    if(!Object.hasOwn(hitResultTests,raw.result))gameFail('적중 결과 조건을 확인하세요.');
    return {type,result:raw.result};
  }
  if(type==='chance'&&Object.hasOwn(flowComparisons,raw.op)){
    return {type,op:raw.op,threshold:gameExpression(raw.threshold)};
  }
  if(type==='compare'&&Object.hasOwn(flowComparisons,raw.op)){
    return {type,op:raw.op,left:gameExpression(raw.left),right:gameExpression(raw.right)};
  }
  if(type==='gate'){
    if(!Object.hasOwn(flowGates,raw.gate)||!Array.isArray(raw.inputs)||!gameInt(raw.inputs.length,2,maxGateInputs))
      gameFail('논리 게이트와 입력 개수를 확인하세요. 입력은 2~'+maxGateInputs+'개까지 가능해요.');
    return {type,gate:raw.gate,inputs:raw.inputs.map(input=>gameFlowTest(input,row,id,owned,depth+1,budget))};
  }
  if(type==='and'||type==='or'){
    return {type,left:gameFlowTest(raw.left,row,id,owned,depth+1,budget),right:gameFlowTest(raw.right,row,id,owned,depth+1,budget)};
  }
  if(type==='not')return {type,test:gameFlowTest(raw.test,row,id,owned,depth+1,budget)};
  if(type==='condition'&&Object.hasOwn(combatScanConditions,raw.condition))return {type,...gameCombatScan(raw,raw.condition)};
  if(type==='condition'&&['stackScan','keywordScan','keywordOwned','keywordOwnedCount'].includes(raw.condition)){
    const holding=raw.condition.startsWith('keywordOwned');
    const keyword=holding||raw.condition==='keywordScan',period=raw.period??'round',mode=raw.mode??'any',zone=raw.zone??'active';
    const tag=gameText(raw.tag,keyword?Math.max(24,maxStackNameLength):maxStackNameLength),scope=raw.scope??'allies',metric=raw.metric??'count',op=raw.op??'gte';
    const minimum=raw.minimum??1,threshold=raw.condition==='keywordOwned'?1:raw.threshold??1;
    const names=typeof raw.names==='string'?[...new Set(raw.names.split(/[,\n]/).map(name=>name.trim().normalize('NFKC')).filter(Boolean))]:[];
    if(!tag||Object.hasOwn(Object.prototype,tag)||!Object.hasOwn(stackScanScopes,scope)||(!keyword&&!Object.hasOwn(stackScanMetrics,metric)||keyword&&(!Object.hasOwn(keywordScanPeriods,period)||!Object.hasOwn(keywordScanModes,mode)))||
      holding&&!Object.hasOwn(keywordOwnedZones,zone)||!Object.hasOwn(flowComparisons,op)||!gameInt(minimum,1,9999)||!gameInt(threshold,0,100)||
      scope==='named'&&(!names.length||names.length>12||names.some(name=>name.length>50)))gameFail('중첩 대상 감지 조건을 확인하세요.');
    return {type,condition:raw.condition,subject:'self',tag,scope,metric,op,minimum,threshold,...(keyword?{period,mode}:{}),...(holding?{zone}:{}),
      ...(scope==='named'?{names:names.join(', ')}:{}),...(raw.thresholdExpr?{thresholdExpr:gameExpression(raw.thresholdExpr)}:{})};
  }
  if(type==='condition'&&Object.hasOwn(keywordGainConditions,raw.condition))
    return {type,condition:raw.condition,subject:'self',threshold:1,...gameKeywordGainSettings(raw,raw.condition)};
  if(type==='condition'&&raw.condition&&Object.hasOwn(effectConditions,raw.condition)&&['self','target'].includes(raw.subject)){
    const {condition,subject}=raw;
    if(condition==='payActions')gameFail('행동력 지불은 효과 자체 조건에 연결하세요.');
    const dice=Object.hasOwn(diceConditions,condition);
    const threshold=flagConditions.includes(condition)?1:raw.threshold;
    if(!gameInt(threshold,dice?1:0,dice?maxDiceTotal:100))gameFail('조건 블록의 수치를 확인하세요.');
    const tag=condition==='stack'?gameText(raw.tag,22):'';
    if(condition==='stack'&&(!tag||Object.hasOwn(Object.prototype,tag)))gameFail('조건 블록에 중첩 이름을 입력하세요.');
    const conditionCardId=condition==='cardUsed'?raw.conditionCardId:undefined;
    if(condition==='cardUsed'&&(!conditionCardId||!owned.some(card=>card.id===conditionCardId)&&conditionCardId!==id))
      gameFail('조건 블록에서 사용할 카드를 확인하세요.');
    return {type,condition,subject,threshold,...gameDistanceSettings(raw,condition),...(!flagConditions.includes(condition)&&raw.thresholdExpr?{thresholdExpr:gameExpression(raw.thresholdExpr)}:{}),...(tag?{tag}:{}),...(conditionCardId?{conditionCardId}:{})};
  }
  gameFail('조건 블록을 확인하세요.');
}
function gameNormalizeFlow(row,id,owned){
  if(row.flow==null)return [];
  if(!Array.isArray(row.flow)||row.flow.length>maxFlowDepth)gameFail('제어 블록은 '+maxFlowDepth+'단까지 연결할 수 있어요.');
  const seen=new Set();
  return row.flow.map(step=>{
    if(!step||!gameInt(step.id,1,10000)||seen.has(step.id))gameFail('연결된 제어 블록을 확인하세요.');
    seen.add(step.id);
    if(step.kind==='repeat'&&gameInt(step.count,1,maxFlowRepeat)&&row.kind!=='replaceCard'&&
      !discardCosts.includes(row.kind)&&!resourceCosts.includes(row.kind))
      return {kind:'repeat',id:step.id,count:step.count,...(step.countExpr?{countExpr:gameExpression(step.countExpr)}:{})};
    if(step.kind==='if'&&['then','else'].includes(step.branch)){
      return {kind:'if',id:step.id,branch:step.branch,test:gameFlowTest(step.test,row,id,owned)};
    }
    gameFail('반복 횟수 또는 제어 블록에 넣은 효과를 확인하세요. 카드 교체와 대가 지불은 반복할 수 없어요.');
  });
}
function gameValidateFlow(rows, limitActivations){
  let activations=0;
  const shapes=new Map();
  for(const row of rows){
    let path=row.when+':'+(row.hitIndex||0), iterations=1;
    for(const step of row.flow||[]){
      const key=path+'/'+step.id;
      const shape=JSON.stringify(step.kind==='if'?[step.kind,step.test]:[step.kind,step.count,step.countExpr]);
      if(shapes.has(key)&&shapes.get(key)!==shape)gameFail('같은 제어 블록에 서로 다른 설정이 연결됐어요.');
      shapes.set(key,shape);
      path=key+(step.branch||'');
      if(step.kind==='repeat')iterations*=step.countExpr?maxFlowRepeat:step.count;
    }
    if(iterations>maxFlowActivations)gameFail('한 효과는 반복을 포함해 최대 '+maxFlowActivations+'회 실행할 수 있어요.');
    activations+=iterations;
  }
  if(limitActivations&&activations>maxFlowActivations)gameFail('반복을 포함해 효과 블록은 최대 '+maxFlowActivations+'회 실행할 수 있어요.');
}
function gameCardTags(value){
  if(value!=null&&(!Array.isArray(value)||value.some(tag=>typeof tag!=='string')))gameFail('카드 태그를 확인하세요.');
  const tags=parseCardTags(value);
  if(tags.length>maxCardTags||tags.some(tag=>tag.length>24))gameFail('카드 태그는 24자씩 최대 '+maxCardTags+'개까지 설정할 수 있어요.');
  return tags;
}
function gameKeywordGainSettings(row,condition){
  if(!Object.hasOwn(keywordGainConditions,condition))return {};
  const keywordGainMode=Object.hasOwn(keywordGainModes,row.keywordGainMode)?row.keywordGainMode:'any';
  const keywordGainRecipient=Object.hasOwn(keywordGainRecipients,row.keywordGainRecipient)?row.keywordGainRecipient:'any';
  return {keywordGainMode,keywordGainRecipient,
    ...(keywordGainMode==='specific'?{keywordGainTag:gameText(row.keywordGainTag,maxStackNameLength)}:{}),
    ...(keywordGainRecipient==='named'?{keywordGainName:gameText(row.keywordGainName,100)}:{})};
}
function gameDistanceSettings(row,condition){
  if(!['near','far'].includes(condition))return {};
  const origin=row.distanceOrigin||'relative';
  if(!Object.hasOwn(effectDistanceOrigins,origin))gameFail('거리 조건의 기준 위치를 확인하세요.');
  return {distanceOrigin:origin};
}
function gameDiscardSettings(row,id,owned){
  const settings={};
  for(const [key,choices,fallback] of [
    ['discardOrder',discardOrders,'front'],['discardPosition',discardPositions,'any'],
    ['discardCountMode',discardCountModes,'count'],['cardFilter',cardSelectionFilters,'any'],
    ['discardKeywordMode',keywordScanModes,'any'],['discardRole',{any:true,...roles},'any']
  ]){
    const value=row[key]||fallback;
    if(!Object.hasOwn(choices,value))gameFail('손패 버리기 조건을 확인하세요.');
    settings[key]=value;
  }
  if(settings.cardFilter==='specific'){
    if(!row.selectedCardId||row.selectedCardId!==id&&!owned.some(card=>card.id===row.selectedCardId))
      gameFail('버릴 카드를 골라 주세요.');
    settings.selectedCardId=row.selectedCardId;
  }else if(settings.cardFilter==='named'){
    settings.selectedCardName=gameText(row.selectedCardName,80);
    if(!settings.selectedCardName)gameFail('버릴 카드의 이름을 입력하세요.');
  }
  const tag=gameText(row.selectedCardTag,24), keyword=gameText(row.discardKeyword,maxStackNameLength);
  if(tag)settings.selectedCardTag=tag;
  if(keyword)settings.discardKeyword=keyword;
  return settings;
}
function gameCardSelectionSettings(row,id,owned){
  const choices={cardZone:cardSelectionZones,cardOrder:cardSelectionOrders,cardFilter:cardSelectionFilters};
  const settings={cardZone:'hand',cardOrder:'front',cardFilter:'any'};
  if(row.kind==='autoPlayCard'){
    Object.assign(choices,{autoTarget:autoCardTargets,autoTargetSide:autoCardTargetSides,autoTargetFallback:autoCardTargetFallbacks,
      autoTargetStackMetric:instantMoveStackMetrics,autoTargetStackTest:instantMoveStackTests,
      autoCost:autoCardCosts,autoSource:{move:true,copy:true,createCopy:true},autoPayer:{owner:true,self:true}});
    Object.assign(settings,{autoTarget:'event',autoTargetSide:'card',autoTargetFallback:'skip',autoTargetStackMetric:'count',
      autoTargetStackTest:'any',autoCost:'free',autoSource:'move',autoPayer:'owner'});
  }else if(row.kind==='vanishCards'){
    Object.assign(choices,{cardZone:vanishCardZones,transferRole:{any:true,...roles}});
    settings.transferRole='any';
    settings.vanishAll=row.vanishAll===true;
    settings.discardKeyword=gameText(row.discardKeyword,maxStackNameLength);
    settings.vanishOwnerName=gameText(row.vanishOwnerName,80).normalize('NFKC');
  }else if(row.kind==='transferCards'){
    Object.assign(choices,{transferMode:cardTransferModes,transferZone:cardTransferZones,
      transferPosition:cardTransferPositions,transferTo:cardTransferRecipients,transferRole:{any:true,...roles}});
    Object.assign(settings,{transferMode:'move',transferZone:'hand',transferPosition:'front',transferTo:'self',transferRole:'any'});
    settings.transferTags=gameCardTags(row.transferTags);
    settings.transferAll=row.transferAll===true;
    if(row.transferTo==='named'){
      settings.transferName=gameText(row.transferName,80).normalize('NFKC');
      if(!settings.transferName)gameFail('카드를 받을 유닛의 이름을 입력하세요.');
    }
  }else{
    choices.cardTagMode={add:true,remove:true};
    if(!row.to||row.to==='self')choices.cardOrder={...cardSelectionOrders,manual:true};
    settings.cardTagMode='add';
    settings.changedCardTags=gameCardTags(row.changedCardTags);
    if(!settings.changedCardTags.length)gameFail('부여하거나 제거할 카드 태그를 입력하세요.');
  }
  for(const [key,options] of Object.entries(choices)){
    settings[key]=row[key]??settings[key];
    if(!Object.hasOwn(options,settings[key]))gameFail('카드 선택 옵션을 확인하세요.');
  }
  if(row.kind==='autoPlayCard'){
    const origin=row.autoDistanceOrigin||'caster';
    if(!Object.hasOwn(effectDistanceOrigins,origin))gameFail('자동 대상의 거리 기준을 확인하세요.');
    settings.autoDistanceOrigin=origin;
    if(settings.autoSource==='createCopy')settings.autoCopyTags=gameCardTags(row.autoCopyTags);
    if(settings.autoTarget==='condition')settings.autoTargetCondition=gameFlowTest(row.autoTargetCondition,row,id,owned);
    if(settings.autoTarget==='named'){
      const names=gameText(row.autoTargetNames,360).split(/[,，\n]/).map(name=>name.trim().normalize('NFKC')).filter(Boolean);
      if(!names.length||names.length>12||names.some(name=>name.length>80))gameFail('자동 발동 대상의 이름을 확인하세요.');
      settings.autoTargetNames=[...new Set(names)].join(', ');
    }
    if(['mostStacks','fewestStacks'].includes(settings.autoTarget)||settings.autoTargetStackTest!=='any'){
      const name=gameText(row.autoTargetStack,maxStackNameLength);
      if(!name||Object.hasOwn(Object.prototype,name))gameFail('자동 발동 대상의 기준 중첩을 선택하세요.');
      settings.autoTargetStack=name;
    }
  }
  if(settings.cardFilter==='specific'){
    if(!row.selectedCardId||row.selectedCardId!==id&&!owned.some(card=>card.id===row.selectedCardId))gameFail('선택할 카드를 지정하세요.');
    settings.selectedCardId=row.selectedCardId;
  }
  if(settings.cardFilter==='named'){
    settings.selectedCardName=gameText(row.selectedCardName,80);
    if(!settings.selectedCardName)gameFail('선택할 카드의 이름을 입력하세요.');
  }
  const filterTag=gameText(row.selectedCardTag,24);
  if(filterTag)settings.selectedCardTag=filterTag;
  return settings;
}
function gameUnitEffectSettings(row,id,owned){
  const choices={};
  if(['summonUnit','splitUnit'].includes(row.kind))Object.assign(choices,{
    unitPattern:[unitSummonPatterns,'idle'],unitSide:[unitSummonSides,'self'],unitTarget:[unitSummonTargets,'nearest']});
  if(row.kind==='splitUnit')choices.splitHealth=[splitHealthModes,'divide'];
  if(['suspendUnit','splitUnit'].includes(row.kind))choices.unitClock=[unitSuspensionModes,'freeze'];
  if(row.kind==='modifyUnitStat'){
    Object.assign(choices,{unitStat:[unitStatOptions,'maxHp'],unitStatMode:[unitStatModes,'add']});
    if(Object.hasOwn(currentUnitStats,row.unitStat)&&row.unitStatMode==='percent')
      choices.unitStatPercentBasis=[unitStatPercentBases,'current'];
  }
  if(row.kind==='healingCeiling')choices.unitHealCeiling=[unitHealCeilingModes,'maximum'];
  if(row.kind==='damageCeiling')Object.assign(choices,{unitDamageDirection:[unitDamageDirections,'incoming'],
    unitDamageFilter:[unitDamageFilters,'ratio'],unitDamageResource:[pendingDamageResources,'any'],unitOverflow:[unitOverflowModes,'discard']});
  const result={};
  for(const [key,[options,defaultValue]] of Object.entries(choices)){
    const value=row[key]??defaultValue;
    if(!Object.hasOwn(options,value))gameFail('개체 또는 한도 설정을 확인하세요.');
    result[key]=value;
  }
  for(const [key,[,fallback,min,max]] of Object.entries(effectSettings[row.kind]||{})){
    const value=row[key]??fallback;
    if(!gameInt(value,min,max))gameFail('개체 수치를 확인하세요.');
    result[key]=value;
  }
  if(['summonUnit','splitUnit'].includes(row.kind)){
    result.unitName=gameText(row.unitName,40)||(row.kind==='splitUnit'?'분리된 개체':'소환 개체');
    const cards=row.unitCards??[];
    if(!Array.isArray(cards)||cards.some(card=>typeof card!=='string'||card!==id&&!owned.some(entry=>entry.id===card)))
      gameFail('개체의 행동 카드를 확인하세요.');
    result.unitCards=cards;
    const stats=row.unitStats??{};
    if(typeof stats!=='object'||Array.isArray(stats)||Object.entries(stats).some(([key,value])=>
      !powerAbilityStats.includes(key)||!gameInt(value,0,999)))gameFail('개체의 능력치를 확인하세요.');
    result.unitStats=stats;
  }
  if(['returnUnit','splitUnit','summonUnit','suspendUnit','damageCeiling'].includes(row.kind))
    result.unitTag=gameText(row.unitTag,maxStackNameLength);
  if(row.kind==='splitUnit')result.splitStack=gameText(row.splitStack,maxStackNameLength);
  return result;
}
const hanIgyeolCardNames=new Set(["붉은 인수증", "증거선 긋기", "혈흔 대조", "붉은 반송표", "무음 소인", "네 번째 압수인", "다섯 줄의 압수 영장", "붉게 집행된 영장", "피로 봉한 증언", "기록 재정리", "최종 압수 집행", "침목에 귀 대기", "접점 절단", "유리등 엄폐", "되감는 신호선", "마지막 청신호", "검붉은 영수증", "거울에 번진 금", "핏소리에 귀 기울이기", "붉은 교차점", "처분 통지서 찢기"]);
const doYeonmuCardNames=new Set(["철문 정권", "연격 · 삼첩보", "승권 · 들어올리기", "붕권 · 축기", "붕권 · 단축", "붕권 · 완충", "반격 · 철문 닫기", "궁극절기 · 철문진천"]);
function gameCharacterCardTag(card){
  const tag=hanIgyeolCardNames.has(card.name)?'한이결':doYeonmuCardNames.has(card.name)?'도연무':null;
  if(!tag)return card;
  const tagged=card.cardTags?.includes(tag)?card:{...card,cardTags:[...(card.cardTags||[]),tag]};
  if(tagged.name==='반격 · 철문 닫기')return {...tagged,name:'궁극절기 · 철문진천'};
  if(tagged.name==='연격 · 삼첩보'&&tagged.target==='area'&&tagged.autoNearest){
    const {autoNearest,...direct}=tagged;
    return {...direct,target:1,targetFaction:'enemy',notes:direct.notes?.replace('가장 가까운 적에게','사거리 내에서 직접 지정한 적에게')};
  }
  return tagged;
}
function gameCard(input,id=gameId(),owned=[],passive=false,stack=false) {
  if(!passive&&input)input=gameCharacterCardTag(input);
  const name=gameText(input.name,36);
  const cardTags=gameCardTags(input.cardTags);
  const readRequirement=(value,cost)=>{
    if(value==null)return null;
    const tag=gameText(value.tag,maxStackNameLength),count=value.count;
    const max=cost?null:value.max??null;
    if(!tag||Object.hasOwn(Object.prototype,tag)||!gameInt(count,cost?1:0,maxStatusStacks)||
      max!==null&&!gameInt(max,count,maxStatusStacks))gameFail('카드 사용에 필요한 중첩 횟수를 확인하세요.');
    return {tag,count,...(max!==null?{max}:{})};
  };
  const stackCost=readRequirement(input.stackCost,true);
  const stackRequirement=readRequirement(input.stackRequirement,false);
  const cooldown=input.cooldown??0;
  const cooldownGroup=gameText(input.cooldownGroup,36);
  if(!gameInt(cooldown,0,20))gameFail('재사용 대기 턴은 0~20으로 설정하세요.');
  const baseDamageType=input.baseDamageType??'hp';
  const hpDamagePercent=input.hpDamagePercent??100,mindDamagePercent=input.mindDamagePercent??100;
  if(!Object.hasOwn(cardBaseDamageTypes,baseDamageType)||baseDamageType==='both'&&
    ![hpDamagePercent,mindDamagePercent].every(n=>gameInt(n,0,100)))gameFail('기본 피해 유형과 비율을 확인하세요.');
  const formulas=input.hitPowers??[input.power??(input.role==='defense'?'0':undefined)];
  if(!Array.isArray(formulas)||!gameInt(formulas.length,1,maxCardHits))gameFail('타수는 1~'+maxCardHits+'타로 설정하세요.');
  const hitTargets=input.hitTargets;
  if(hitTargets!=null&&(!Array.isArray(hitTargets)||hitTargets.length!==formulas.length||
    hitTargets.some(mode=>!Object.hasOwn(hitTargetModes,mode))))gameFail('타격별 대상을 확인하세요.');
  const hitPowers=formulas.map((value,index)=>{
    const power=parsePower(value);
    if(!power)gameFail((index+1)+'타 위력값을 확인하세요. 예: 2d+5, 2d8+3, 7.');
    return power.formula;
  });
  const rawPowerExpressions=input.hitPowerExpressions;
  if(rawPowerExpressions!=null&&(!Array.isArray(rawPowerExpressions)||rawPowerExpressions.length!==hitPowers.length))
    gameFail('타격 위력 블록을 타수에 맞게 입력하세요.');
  const hitPowerExpressions=rawPowerExpressions?.map(node=>node===null?null:gameExpression(node));
  if(!name)gameFail('카드명을 입력하세요.');
  const evade=input.role==='evade';
  const rangeShape=evade?null:gameRangeShape(input.rangeShape);
  const range=evade||rangeShape?'0':gameText(input.range,36);
  gameRanges(range);
  const counter=input.role==='counter';
  const cost=input.role==='overload'?(input.cost??defaultOverloadCost):0;
  if(!gameInt(cost,0,maxOverloadCost))gameFail('혹사 정신력 소모는 0~'+maxOverloadCost+' 사이의 정수로 입력하세요.');
  const target=counter||evade?'self':input.target;
  const randomTarget=typeof target==='number'&&input.randomTarget===true&&input.role!=='guard';
  if ((!['area','splash','tile','self'].includes(target)&&!gameInt(target,1,gridSize)) || !Object.hasOwn(roles,input.role)) gameFail('대상과 카드 유형을 확인하세요.');
  let splash;
  if(['splash','tile'].includes(target)){
    if(input.role==='guard')gameFail('원호 방어 카드의 대상은 자신으로 설정하세요.');
    const shape=gameRangeShape(input.splash?.rangeShape);
    const range=shape?'0':gameText(input.splash?.range,36);
    gameRanges(range);
    if(shape?.kind==='custom'&&!shape.cells.length)gameFail('주 대상 주변의 광역 칸을 하나 이상 선택하세요.');
    splash={range,...(shape?{rangeShape:shape}:{})};
  }
  const image=cardGifPath(input.image)||typeof input.image==='string'&&input.image.length<=32000&&
    /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(input.image)?input.image:'';
  if (input.image && !image) gameFail('이미지 크기 또는 형식을 확인하세요.');
  const requiredState=cardState(input.requiredState);
  if(!Object.hasOwn(cardStates,requiredState))gameFail('카드 사용 상태를 확인하세요.');
  const rows=Array.isArray(input.effects)?input.effects:[];
  if(rows.filter(row=>discardCosts.includes(row?.kind)).length>1)gameFail('손패 버리기 대가는 카드당 하나만 넣을 수 있어요.');
  for(const kind of resourceCosts){
    if(rows.filter(row=>row?.kind===kind).length>1)gameFail('체력과 정신력 지불은 각각 카드당 하나만 넣을 수 있어요.');
  }
  const entries=rows.map(inputEffect=>{
    const row=normalizeIncomingDamage(normalizeStackTransfer(normalizeStackGrantAdjustment(normalizeDamageTiming(inputEffect))));
    if(!row||!Object.hasOwn(effects,row.kind)||!Object.hasOwn(effectRecipients,row.to))gameFail('효과 항목을 확인하세요.');
    if(row.kind==='focusedAreaDamage'&&row.to!=='self')gameFail('광역 피해 합산 집중의 기준은 자신이에요.');
    if(!Object.hasOwn(timings,row.when))gameTimingFail('등록된 발동 시점 키를 입력하세요.');
    const grantSource=row?.grantSource||'card',grantRecipient=row?.grantRecipient||'enemy';
    const grantKeyword=gameText(row?.grantKeyword,maxStackNameLength);
    if(row?.when==='beforeStackGrant'&&(!Object.hasOwn(stackGrantSources,grantSource)||
      !Object.hasOwn(stackGrantRecipients,grantRecipient)||Object.hasOwn(Object.prototype,grantKeyword)))
      gameFail('중첩 부여 직전의 출처와 대상을 확인하세요.');
    const pendingResource=row?.pendingResource||'any',pendingType=row?.pendingType||'any';
    const pendingKeyword=gameText(row?.pendingKeyword,maxStackNameLength);
    if((damageFilterTimings.includes(row?.when)||row?.when==='keywordActivated')&&(!Object.hasOwn(pendingDamageResources,pendingResource)||
      !Object.hasOwn(pendingDamageTypes,pendingType)||Object.hasOwn(Object.prototype,pendingKeyword)))
      gameFail('피해 적용 직전의 조건을 확인하세요.');
    if(row.kind==='transferApplierStack'&&(!stack||row.to!=='self'))gameFail('부여자 중첩 이전은 중첩에서 보유자 자신에게 적용하세요.');
    const grantsShield=shieldGrantEffects.includes(row.kind);
    const shieldDuration=grantsShield?(row.shieldDuration??row.duration??0):0;
    const shieldCap=grantsShield?(row.shieldCap??row.cap??null):null;
    const shieldSource=grantsShield?gameText(row.shieldSource,40):'';
    const stackMode=grantsShield?(row.stackMode??'add'):'add';
    if(grantsShield&&(!gameInt(shieldDuration,0,maxStatusRounds)||shieldCap!==null&&!gameInt(shieldCap,1,999)||
      !Object.hasOwn(shieldStackModes,stackMode)||row.refreshDuration!=null&&typeof row.refreshDuration!=='boolean'))
      gameFail('보호막 옵션을 확인하세요.');
    const cardPropertyChange=row.kind==='modifyCardProperties';
    const powerAdjustment=Object.hasOwn(powerAdjustmentStages,row.kind);
    const timed=grantsShield||powerAdjustment||cardPropertyChange||unitEffectKinds.includes(row.kind)||durationPolicyKinds.includes(row.kind)||!passive&&['struck','hurt'].includes(row.when);
    const durationPolicy=timed?(row.durationPolicy??'default'):'default';
    const durationCap=timed?(row.durationCap??0):0;
    if(timed&&(!Object.hasOwn(durationPolicies,durationPolicy)||!gameInt(durationCap,0,maxDurationCap)))
      gameFail('유지 라운드의 갱신 방식과 최대치를 확인하세요.');
    const reactionRounds=!passive&&['struck','hurt'].includes(row?.when)?row.reactionRounds??0:0;
    if(!gameInt(reactionRounds,0,maxStatusRounds))gameFail('피격 효과의 지속 라운드를 확인하세요.');
    const zone=cardZoneTimings.includes(row.when);
    const zoneCard=zone?(row.zoneCard||(passive?'any':'same')):undefined;
    const zoneOwner=zone?(row.zoneOwner||'self'):undefined;
    if(zone&&(!Object.hasOwn(zoneCardFilters,zoneCard)||!Object.hasOwn(zoneOwnerFilters,zoneOwner)||
      passive&&['same','other'].includes(zoneCard)))gameFail('카드 이동 조건을 확인하세요.');
    const zoneCardId=zoneCard==='specific'?row.zoneCardId:undefined;
    if(zoneCard==='specific'&&(!zoneCardId||zoneCardId!==id&&!owned.some(card=>card.id===zoneCardId)))
      gameFail('이동을 감지할 카드를 지정하세요.');
    const zoneCardName=zoneCard==='named'?gameText(row.zoneCardName,80):'';
    const zoneOwnerName=zoneOwner==='named'?gameText(row.zoneOwnerName,80):'';
    if(zoneCard==='named'&&!zoneCardName||zoneOwner==='named'&&!zoneOwnerName)gameFail('카드 또는 캐릭터 이름을 입력하세요.');
    const hitIndex=row.hitIndex??0;
    if(!gameInt(hitIndex,0,hitPowers.length))gameFail('효과의 타격 번호를 확인하세요.');
    const amplify=row.kind==='amplifyHit';
    const amplifyTarget=row.amplifyTarget??'next';
    const amplifyIndex=row.numberExprs?.amplifyIndex?hitIndex+1:row.amplifyIndex;
    if(amplify&&(
      !Object.hasOwn(amplifyHitTargets,amplifyTarget)||amplifyTarget==='number'&&!gameInt(amplifyIndex,hitIndex+1,hitPowers.length))){
      gameFail('증폭할 타격은 이 효과를 발동하는 타격보다 뒤에 있어야 해요.');
    }
    const shieldConversion=row.kind==='shieldConversion';
    const leech=shieldConversion||row.kind==='lifeSteal';
    const leechFormula=row.leechFormula??'shared',capMode=row.capMode??'fixed',
      mindMode=row.mindMode??'percent',mindCapMode=row.mindCapMode??'fixed';
    const victimName=gameText(row.leechVictimName,80);
    if(leech&&(!Object.hasOwn(damageConversionFormulaModes,leechFormula)||
      [capMode,mindMode,mindCapMode].some(mode=>!Object.hasOwn(damageConversionUnits,mode))||
      row.leechVictim==='named'&&!victimName))gameFail('변환 계산식과 피해 대상 설정을 확인하세요.');
    const leechDamage=row.leechDamage??'any',leechVictim=row.leechVictim??'enemy',leechHeal=row.leechHeal??'dealer';
    const leechResource=row.leechResource??'hp',leechBasis=row.leechBasis??'actual',
      leechShield=row.leechShield??'exclude',leechRecovery=row.leechRecovery??'hp';
    if(leech&&(!Object.hasOwn(lifeStealDamageResources,leechResource)||!Object.hasOwn(lifeStealBases,leechBasis)||
      !Object.hasOwn(lifeStealShieldModes,leechShield)||!Object.hasOwn(shieldConversion?shieldConversionOutputs:lifeStealRecoveryResources,leechRecovery)||
      !Object.hasOwn(lifeStealDamageTypes,leechDamage)||!Object.hasOwn(lifeStealVictims,leechVictim)||
      !Object.hasOwn(lifeStealHealers,leechHeal)&&(!Object.hasOwn(effectRecipients,leechHeal)||['target','primary','secondary','self','keywordHolders'].includes(leechHeal))))
      gameFail('생명력 흡수의 피해 종류와 대상을 확인하세요.');
    const deferral=row.kind==='damageDebt';
    const defaultPercent=deferral||percentageDefaults.includes(row.kind);
    const ratio=row.amountMode==='percent'||defaultPercent&&row.amountMode==null;
    const deferRounds=row.deferRounds??1;
    if(deferral&&!gameInt(deferRounds,1,maxDeferralRounds))gameFail('분할 라운드 수는 1~'+maxDeferralRounds+'로 설정하세요.');
    if(row.amountMode!=null&&!['fixed','percent'].includes(row.amountMode))gameFail('수치 단위를 확인하세요.');
    const ratioBasis=ratio&&row.ratioBasis?row.ratioBasis:undefined;
    if(ratio&&stackRatioEffects.includes(row.kind)&&!Object.hasOwn(stackRatioBases,ratioBasis))gameFail('중첩 비율의 기준을 선택하세요.');
    if(ratioBasis&&(!configurableRatioEffects.includes(row.kind)||!Object.hasOwn(effectRatioBases,ratioBasis)||
      Object.hasOwn(stackRatioBases,ratioBasis)!==stackRatioEffects.includes(row.kind)))
      gameFail('이 발동 시점에 사용할 수 있는 비율 기준을 선택하세요.');
    const dotRounds=row.kind==='poison'?row.dotRounds:undefined;
    if(dotRounds!=null&&!gameInt(dotRounds,1,maxStatusRounds))gameFail('지속 피해는 1~'+maxStatusRounds+'라운드로 설정하세요.');
    const compatible=amplify||Object.hasOwn(ratioEffects,row.kind);
    if(ratio&&!compatible)gameFail('이 효과는 비율값을 지원하지 않아요.');
    const signed=signedEffects.includes(row.kind)||ratioEffects[row.kind]?.[1]===0;
    const consuming=row.kind==='consume';
    const consumeAmount=row.consumeAmount??'fixed';
    const consumeScope=row.to==='allEnemies'?(row.consumeScope??'each'):'each';
    const consumePriority=row.consumePriority??'lowestHp';
    if(consuming&&(!Object.hasOwn(stackConsumeAmounts,consumeAmount)||!Object.hasOwn(stackConsumeScopes,consumeScope)||
      consumeScope==='total'&&!Object.hasOwn(stackConsumePriorities,consumePriority))){
      gameFail('중첩 소모 방식과 우선 대상을 확인하세요.');
    }
    const consumeAll=consuming&&consumeAmount==='all';
    const transferring=row.kind==='transferApplierStack';
    const independent=transferring||row.stackAxes===true&&['stack','consume','remove'].includes(row.kind)&&!consumeAll;
    const axisOptions={};
    const ratioStackTag=gameText(row.ratioStackTag,maxStackNameLength);
    if(independent)for(const key of ['axisPower','axisCount']){
      if(row[key+'Mode']!=='percent')continue;
      const basis=row[key+'Basis'];
      if(!Object.hasOwn(stackRatioBases,basis))gameFail('중첩 비율 기준을 확인하세요.');
      axisOptions[key+'Mode']='percent';axisOptions[key+'Basis']=basis;
      axisOptions[key+'Tag']=gameText(row[key+'Tag'],maxStackNameLength);
    }
    const axisPower=independent?row.axisPower:undefined,axisCount=independent?row.axisCount:undefined;
    if(independent&&([axisPower,axisCount].every(value=>value==null)&&!row.numberExprs?.axisPower&&!row.numberExprs?.axisCount||axisPower!=null&&!gameInt(axisPower,row.kind==='consume'?1:0,maxStackPotency)||axisCount!=null&&!gameInt(axisCount,transferring?0:1,maxStatusStacks)))gameFail('중첩 위력 또는 횟수를 입력하세요.');
    const discardAll=row.kind==='discard'&&row.discardCountMode==='all';
    const amount=consumeAll||independent||discardAll||row.kind==='vanishCards'&&row.vanishAll===true||['killUnit','forceKillUnit'].includes(row.kind)||['adjustStackGrant','autoPlayCard','changeCardTags','modifyCardProperties','battleMusicCue'].includes(row.kind)?1:row.amount;
    const damageAmount=scalableDamageEffects.includes(row.kind);
    const maxAmount=damageAmount?maxBattleNumber:consuming?(consumeScope==='total'?maxCollectiveStackConsume:maxStatusStacks):
      ['awakenBody','inscribeMeaning'].includes(row.kind)?10000:row.kind==='blockAction'?maxStatusRounds:row.kind==='reduceActions'?maxActions:row.kind==='damageFloor'?999:row.kind==='triggerKeyword'?maxKeywordTriggers:amplify&&ratio?300:100;
    const unitAmount=['modifyUnitStat','healingCeiling','damageCeiling'].includes(row.kind);
    if(!gameInt(amount,signed?(damageAmount?-maxBattleNumber:unitAmount?-99999:-100):unitAmount?0:1,damageAmount?maxBattleNumber:unitAmount?99999:maxAmount)||amount===0&&!unitAmount)
      gameFail('효과 수치를 확인하세요.');
    const grantsStacks=stackGrantEffects.includes(row.kind);
    const stackCap=grantsStacks?row.stackCap:undefined;
    const stackPower=grantsStacks?row.stackPower:undefined;
    const stackPowerCap=grantsStacks?row.stackPowerCap:undefined;
    const gainLimits=grantsStacks?gameStackGainLimits(row):{};
    if(stackCap!=null&&!gameInt(stackCap,1,maxStatusStacks))gameFail('중첩 최대 횟수를 확인하세요.');
    if([stackPower,stackPowerCap].some(power=>power!=null&&!gameInt(power,1,maxStackPotency))){
      gameFail('중첩 위력과 위력 한도를 확인하세요.');
    }
    if(consumeAll&&(row.scaleCost||row.scaleDiscard||row.scaleResource))gameFail('전부 소모에는 수치에 곱할 대가를 적용할 수 없어요.');
    const tag=gameText(row.tag,22);
    if (Object.hasOwn(Object.prototype,tag)) gameFail('다른 중첩 이름을 입력하세요.');
    if (taggedEffects.includes(row.kind)&&!tag) gameFail('중첩 이름을 입력하세요.');
    const conditionScan=row.conditionScan?.condition;
    if(row.conditionScan!=null&&!Object.hasOwn(combatScanConditions,conditionScan))gameFail('감지 조건 종류를 확인하세요.');
    const combatCondition=conditionScan?gameCombatScan(row.conditionScan,conditionScan):null;
    const condition=row.condition||'';
    if(!Object.hasOwn(effectConditions,condition)) gameFail('효과 조건을 확인하세요.');
    const conditionCardId=condition==='cardUsed'?row.conditionCardId:undefined;
    if(condition==='cardUsed'&&(!conditionCardId||(!owned.some(card=>card.id===conditionCardId)&&conditionCardId!==id)))
      gameFail('사용 조건에 해당하는 카드를 지정하세요.');
    const givenCardId=row.kind==='giveCard'?row.givenCardId:undefined;
    if(row.kind==='giveCard'&&(!givenCardId||(!owned.some(card=>card.id===givenCardId)&&givenCardId!==id))){
      gameFail('지급할 카드를 지정하세요.');
    }
    const replace=row.kind==='replaceCard';
    const replacementId=replace?row.replacementId:undefined;
    const fromCardId=replace&&passive?row.fromCardId:undefined;
    if(replace){
      if(!replacementId||replacementId===id||!owned.some(card=>card.id===replacementId)){
        gameFail('발동할 다른 카드를 지정하세요.');
      }
      if(fromCardId&&(!owned.some(card=>card.id===fromCardId)||fromCardId===replacementId))gameFail('교체할 원래 카드를 확인하세요.');
    }
    const diceCondition=Object.hasOwn(diceConditions,condition);
    if(diceCondition&&!gameInt(row.threshold,1,maxDiceTotal)){
      gameFail('주사위 조건은 판정 시점 이후에 설정하고 눈의 합을 1~'+maxDiceTotal+' 사이로 입력하세요.');
    }
    const conditionStackTag=condition==='stack'?gameText(row.conditionStackTag,maxStackNameLength)||tag:'';
    if(condition==='stack'&&(!conditionStackTag||Object.hasOwn(Object.prototype,conditionStackTag)))gameFail('중첩 조건에 이름을 입력하세요.');
    const isCost=discardCosts.includes(row.kind)||resourceCosts.includes(row.kind);
    const scaleResource=row.scaleResource||'';
    if(scaleResource&&(!Object.hasOwn(resourceScales,scaleResource)||row.scaleDiscard===true))gameFail('수치 배율은 한 가지 대가를 선택하세요.');
    if(teamEffects.includes(row.kind)&&row.to!=='self')gameFail('동료 전원 효과의 기준은 자신이에요.');
    if(copyEffects.includes(row.kind)&&row.to!=='self')gameFail('사본은 자신의 손패에 추가돼요.');
    if(isCost&&(scaleResource||row.scaleDiscard===true||row.to!=='self'||hitIndex))gameFail('대가는 카드 전체의 자신의 자원에 적용돼요.');
    const limit=row.limit;
    const limitGroup=limit&&gameText(row.limitGroup,36);
    if(limit!=null&&(!Object.hasOwn(effectLimitPeriods,limit.period)||limit.period==='none'||!gameInt(limit.count,1,maxEffectActivations))){
      gameFail('발동 제한의 기간과 횟수를 확인하세요.');
    }
    const healthBasis=row.healthBasis||'max';
    if(!Object.hasOwn(healthBases,healthBasis))gameFail('체력 기준을 확인하세요.');
    const scaleCost=row.scaleCost;
    if(scaleCost&&(!(scaleResource||row.scaleDiscard===true)||!gameInt(scaleCost.amount,1,100)||!['fixed','percent'].includes(scaleCost.mode)||!Object.hasOwn(healthBases,scaleCost.healthBasis||'max')))gameFail('대가의 소비량과 수치 단위를 확인하세요.');
    const copyId=row.kind==='copyFixed'?row.copyId:undefined;
    if(row.kind==='copyFixed'&&!owned.some(card=>card.id===copyId))gameFail('복제할 카드를 지정하세요.');
    const settings=['autoPlayCard','changeCardTags','transferCards','vanishCards'].includes(row.kind)?gameCardSelectionSettings(row,id,owned):{};
    Object.assign(settings,gameDistanceSettings(row,condition),gameKeywordGainSettings(row,condition));
    if(row.kind==='discard')Object.assign(settings,gameDiscardSettings(row,id,owned));
    if(row.kind==='consumeConceptTool'){
      const toolSelector=row.toolSelector||'current', toolName=gameText(row.toolName,36);
      if(!Object.hasOwn(conceptToolSelectors,toolSelector)||toolSelector==='named'&&!toolName)gameFail('소모할 개념 도구를 지정하세요.');
      Object.assign(settings,{toolSelector,...(toolSelector==='named'?{toolName}:{})});
    }
    if(unitEffectKinds.includes(row.kind))Object.assign(settings,gameUnitEffectSettings(row,id,owned));
    if(row.delayWhen){
      if(!Object.hasOwn(delayedEffectPhases,row.delayWhen)||!gameInt(row.delayRounds??0,0,maxEffectDelayRounds)||
        row.delayWhen==='actionTurn'&&!Object.hasOwn(delayedEffectAnchors,row.delayAnchor||'actor'))
        gameFail('효과를 적용할 시점과 지연 턴 수를 확인하세요.');
      Object.assign(settings,{delayWhen:row.delayWhen,delayRounds:row.delayRounds??0,
        ...(row.delayWhen==='actionTurn'?{delayAnchor:row.delayAnchor||'actor'}:{})});
    }
    if(row.kind==='battleMusicCue'){
      const musicTrack=row.musicTrack,musicMode=row.musicMode||'replace',musicEnd=row.musicEnd||'battleEnd';
      if(!gameMusicId(musicTrack)||!Object.hasOwn(battleMusicCueModes,musicMode)||!Object.hasOwn(battleMusicCueEnds,musicEnd))
        gameFail('BGM, 재생 방식과 종료 시점을 확인하세요.');
      Object.assign(settings,{musicTrack,musicMode,musicEnd});
    }
    if(row.repeatWhen){
      if(!['turnStart','turnEnd'].includes(row.repeatWhen)||!gameInt(row.repeatRounds??0,0,999)||
        !gameInt(row.repeatUses??1,0,999))gameFail('반복 적용 시점과 횟수를 확인하세요.');
      Object.assign(settings,{repeatWhen:row.repeatWhen,repeatRounds:row.repeatRounds??0,repeatUses:row.repeatUses??1});
    }
    if(distanceRecipients.includes(row.to)){
      const origin=row.recipientDistanceOrigin||'caster';
      if(!Object.hasOwn(effectDistanceOrigins,origin))gameFail('효과 대상의 거리 기준을 확인하세요.');
      settings.recipientDistanceOrigin=origin;
      if(row.to==='nearby'||Object.hasOwn(rangeEffectRecipients,row.to)){
        const range=row.recipientDistance??1,faction=row.recipientDistanceFaction||'enemy';
        const source=row.to==='nearby'?'distance':row.recipientRange||'distance';
        if(!gameInt(range,0,12)||!Object.hasOwn(cardTargetFactions,faction)||!Object.hasOwn(effectRecipientRanges,source))
          gameFail('거리 대상의 범위와 진영을 확인하세요.');
        Object.assign(settings,{recipientDistance:range,recipientRange:source,recipientDistanceFaction:faction});
      }
    }
    if(randomEffectRecipients.includes(row.to)){
      const count=row.recipientCount??1,faction=row.recipientDistanceFaction||'enemy';
      if(!gameInt(count,...effectNumberBounds(row.kind,'recipientCount'))||!Object.hasOwn(cardTargetFactions,faction))
        gameFail('무작위로 뽑을 인원수와 대상 진영을 확인하세요.');
      Object.assign(settings,{recipientCount:count,recipientDistanceFaction:faction});
    }
    if(powerAdjustment||cardPropertyChange){
      const powerMode=row.powerMode??'status',powerCheck=row.powerCheck??'any',powerCardRole=row.powerCardRole??'any';
      const powerStacking=row.powerStacking??'replace',powerUses=row.powerUses??1,powerRounds=row.powerRounds??0,powerDelay=row.powerDelay??0;
      if(!Object.hasOwn(powerAdjustmentModes,powerMode)||!Object.hasOwn(powerAdjustmentChecks,powerCheck)||
        powerCardRole!=='any'&&!Object.hasOwn(roles,powerCardRole)||!Object.hasOwn(powerAdjustmentStacking,powerStacking)||
        ![powerUses,powerRounds,powerDelay].every(n=>gameInt(n,0,999))||
        powerMode==='action'&&row.to!=='self')
        gameFail('위력 증감의 적용 대상과 유지 방식을 확인하세요.');
      Object.assign(settings,{powerMode,powerCheck,powerCardRole,powerStacking,powerUses,powerRounds,powerDelay});
      if(row.kind==='modifyCoefficientPower'){
        settings.powerStat=row.powerStat??'strength';
        if(!Object.hasOwn(powerCoefficientStats,settings.powerStat))gameFail('조정할 능력치 계수를 확인하세요.');
      }
      if(cardPropertyChange){
        const scope=row.cardChangeScope??'any';
        const cardPatch=gameCardPropertyPatch(row.cardPatch);
        if(powerMode==='action'&&Object.keys(cardPatch).some(key=>key!=='coefficients')||
          !Object.hasOwn(cardChangeScopes,scope)||
          row.selectedCardId&&row.selectedCardId!==id&&!owned.some(card=>card.id===row.selectedCardId)||
          ![row.cardRangeDelta??1,row.cardSplashDelta??1].every(n=>gameInt(n,-12,12)))
          gameFail('속성을 변경할 카드 조건을 확인하세요.');
        Object.assign(settings,{cardChangeScope:scope,cardPatch,
          cardRangeDelta:row.cardRangeDelta??1,cardSplashDelta:row.cardSplashDelta??1,
          ...(row.selectedCardId?{selectedCardId:row.selectedCardId}:{}),selectedCardTag:gameText(row.selectedCardTag,24)});
      }
    }
    if(Object.hasOwn(attackRuleOptions,row.kind)){
      const option=row.attackOption??Object.keys(attackRuleOptions[row.kind])[0];
      if(!Object.hasOwn(attackRuleOptions[row.kind],option))gameFail('공격 설정을 확인하세요.');
      settings.attackOption=option;
    }
    if(row.kind==='incomingDamage'){
      const mode=row.incomingMode||'round',trigger=row.incomingTrigger||'strike';
      if(!['round','limited'].includes(mode)||!Object.hasOwn(incomingDamageTriggers,trigger))
        gameFail('받는 피해의 적용 범위와 소모 조건을 확인하세요.');
      if(mode==='limited')Object.assign(settings,{incomingMode:mode,incomingTrigger:trigger});
    }
    if(row.kind==='mindCostDiscount'){
      const mode=row.mindDiscountMode??'fixed',scope=row.mindDiscountScope??'both';
      if(!Object.hasOwn(mindDiscountModes,mode)||!Object.hasOwn(mindDiscountScopes,scope))gameFail('정신력 비용 감소 방식을 확인하세요.');
      Object.assign(settings,{mindDiscountMode:mode,mindDiscountScope:scope});
    }
    for(const [key,[label,defaultValue,min,max]] of Object.entries(effectSettings[row.kind]||{})){
      if(row.kind==='incomingDamage'&&!settings.incomingMode)continue;
      const value=row[key]??defaultValue;
      if(!gameInt(value,min,max))gameFail(label+' 값은 '+min+'~'+max+'로 설정하세요.');
      settings[key]=value;
    }
    if(row.kind==='autoPlayCard'&&['inside','outside'].includes(settings.autoTargetStackTest)&&
      !row.numberExprs?.autoTargetStackMin&&!row.numberExprs?.autoTargetStackMax&&settings.autoTargetStackMin>settings.autoTargetStackMax)
      gameFail('자동 발동 대상의 중첩 최소값은 최대값을 넘을 수 없어요.');
    if(row.kind==='replaceGrantedCard'){
      if(!owned.some(card=>card.id===row.replacementId)||row.replacementId===id)gameFail('대신 받을 카드를 선택하세요.');
      settings.replacementId=row.replacementId;
    }
    if(row.kind==='replayHit'){
      const mode=row.replayHitMode||'target';
      if(!['target','allTargets'].includes(mode))gameFail('재사용할 타격의 대상을 확인하세요.');
      settings.replayHitMode=mode;
    }
    if(row.kind==='saveActionValue'){
      const mode=row.actionValueMode||'add';
      if(!['add','set'].includes(mode))gameFail('행동 중 수치 기록 방식을 확인하세요.');
      settings.actionValueMode=mode;
    }
    if(row.kind==='triggerKeyword'){
      const when=row.keywordTriggerWhen||'turnEnd',target=row.keywordTriggerTarget||'source';
      if(!Object.hasOwn(keywordTriggerTimings,when)||!Object.hasOwn(keywordTriggerTargets,target))
        gameFail('강제 발동할 키워드의 이벤트와 대상을 확인하세요.');
      settings.keywordTriggerWhen=when;
      settings.keywordTriggerTarget=target;
    }
    if(row.kind==='adjustStackGrant'){
      for(const key of ['powerAdjustMode','countAdjustMode']){
        const mode=row[key]||'add';
        if(!Object.hasOwn(stackGrantAdjustModes,mode))gameFail('중첩 부여 보정 방식을 확인하세요.');
        settings[key]=mode;
      }
    }
    if(row.kind==='move'){
      const choices={moveMode:instantMoveModes,moveDirection:instantMoveDirections,moveOffset:instantMoveOffsets,
        moveAnchor:instantMoveAnchors,moveOrder:instantMoveOrders,moveTest:instantMoveStackTests,moveMetric:instantMoveStackMetrics};
      for(const [key,options] of Object.entries(choices)){
        if(row[key]==null)continue;
        if(!Object.hasOwn(options,row[key]))gameFail('즉시 이동 옵션을 확인하세요.');
        settings[key]=row[key];
      }
      if(settings.moveMode==='relative'){
        const tag=gameText(row.moveTag,maxStackNameLength);
        if((settings.moveTest&&settings.moveTest!=='any'||['mostStacks','fewestStacks'].includes(settings.moveOrder))&&
          (!tag||Object.hasOwn(Object.prototype,tag)))gameFail('즉시 이동의 기준 중첩을 선택하세요.');
        if(tag)settings.moveTag=tag;
        const minimum=row.moveMin??1,maximum=row.moveMax??maxStatusStacks;
        if(!gameInt(minimum,0,9999)||!gameInt(maximum,minimum,9999))gameFail('중첩 수치의 최소값과 최대값을 확인하세요.');
        settings.moveMin=minimum;settings.moveMax=maximum;
      }
    }
    if(['push','pull'].includes(row.kind)&&row.displacementOrigin!=null){
      if(!Object.hasOwn(displacementOrigins,row.displacementOrigin))gameFail('강제 이동 기준을 확인하세요.');
      settings.displacementOrigin=row.displacementOrigin;
      if(row.displacementOrigin==='direction'){
        if(!Object.hasOwn(instantMoveDirections,row.displacementDirection))gameFail('강제 이동 방향을 선택하세요.');
        settings.displacementDirection=row.displacementDirection;
      }
    }
    const flow=gameNormalizeFlow(row,id,owned);
    const amountExpr=!discardAll&&row.amountExpr!=null&&!unnumberedEffects.includes(row.kind)?gameExpression(row.amountExpr):undefined;
    const numberExprs={};
    if(row.numberExprs!=null&&(typeof row.numberExprs!=='object'||Array.isArray(row.numberExprs)))gameFail('숫자 설정의 연산을 확인하세요.');
    for(const [key,expr] of Object.entries(row.numberExprs||{})){
      if(!effectNumberBounds(row.kind,key,hitIndex,hitPowers.length,diceCondition))gameFail('연산을 연결할 수 없는 숫자 설정이에요.');
      if(['shieldDuration','shieldCap'].includes(key)&&!grantsShield)gameFail('보호막 효과에만 연결할 수 있어요.');
      if(key==='durationCap'&&!timed)gameFail('이 효과에는 유지 라운드 상한을 연결할 수 없어요.');
      if(key==='recipientCount'&&!randomEffectRecipients.includes(row.to))continue;
      numberExprs[key]=gameExpression(expr);
    }
    const recipientScan=['stackClassHolders','damageRecordHolders'].includes(row.to)?
      gameCombatScan(row.recipientScan,row.to==='stackClassHolders'?'stackClassScan':'damageScan'):null;
    const damageName=row.kind==='saveDamageRecord'?gameText(row.damageName,maxDamageMemoryName):'';
    const damageMode=row.damageMode||'replace';
    const damageFrom=row.damageFrom||'self';
    if(row.kind==='saveDamageRecord'&&(!damageName||!Object.hasOwn(damageMemoryModes,damageMode)||
      !['self','target','recipient'].includes(damageFrom)))gameFail('저장할 피해 기록 이름과 방식을 확인하세요.');
    const damageRead=row.kind==='saveDamageRecord'?gameDamageRead(row.damageRead,false):null;
    const recipientKeyword=row.to==='keywordHolders'?gameFlowTest({...row.recipientKeyword,type:'condition',condition:'keywordOwned'},row,id,owned):null;
    return {...axisOptions,...(row.when==='beforeStackGrant'?{grantSource,grantRecipient,...(grantKeyword?{grantKeyword}:{})}:{}),...(damageFilterTimings.includes(row.when)?{pendingResource,pendingType,...(pendingKeyword?{pendingKeyword}:{})}:row.when==='keywordActivated'&&pendingKeyword?{pendingKeyword}:{}),...(recipientScan?{recipientScan}:{}),...(combatCondition?{conditionScan:combatCondition}:{}),...(damageRead?{damageRead,damageMode,damageName,damageFrom}:{}),...(ratioStackTag?{ratioStackTag}:{}),...(independent?{stackAxes:true,...(axisPower!=null?{axisPower}:{}),...(axisCount!=null?{axisCount}:{})}:{}),...(recipientKeyword?{recipientKeyword}:{}),...settings,...gainLimits,...(limitGroup?{limitGroup}:{}),...gameVisibility(row),...(Object.keys(numberExprs).length?{numberExprs}:{}),...(gameText(row.flavor,180)?{flavor:gameText(row.flavor,180)}:{}),...(flow.length?{flow}:{}),...(amountExpr?{amountExpr}:{}),...(ratioBasis?{ratioBasis}:{}),...(dotRounds!=null?{dotRounds}:{}),kind:row.kind,when:row.when,amount,to:row.to,tag,condition,threshold:gameInt(row.threshold,1,diceCondition?maxDiceTotal:100)?row.threshold:1,
      ...(grantsShield?{shieldDuration,shieldCap,stackMode,...(shieldSource?{shieldSource}:{}),
        ...(row.refreshDuration===false?{refreshDuration:false}:{})}:{}),
      ...(durationPolicy!=='default'?{durationPolicy}:{}),...(durationCap?{durationCap}:{}),
      ...(conditionStackTag?{conditionStackTag}:{}),...(hitIndex?{hitIndex}:{}),...(reactionRounds?{reactionRounds}:{}),
      ...(givenCardId?{givenCardId}:{}),...(conditionCardId?{conditionCardId}:{}),
      ...(leech?{leechDamage,leechVictim,leechHeal,leechResource,leechBasis,leechShield,leechRecovery,leechFormula,
        capMode,mindMode,mindCapMode,...(leechVictim==='named'?{leechVictimName:victimName}:{})}:{}),
      ...(zone?{zoneCard,zoneOwner}:{}),...(zoneCardId?{zoneCardId}:{}),
      ...(zoneCardName?{zoneCardName}:{}),...(zoneOwnerName?{zoneOwnerName}:{}),
      ...(replace?{replacementId,...(fromCardId?{fromCardId}:{})}:{}),
      ...(consumeAll?{consumeAmount}:{}),
      ...(consuming&&consumeScope==='total'?{consumeScope,consumePriority}:{}),
      ...(stackCap!=null?{stackCap}:{}),
      ...(stackPower!=null?{stackPower}:{}),
      ...(stackPowerCap!=null?{stackPowerCap}:{}),
      ...(amplify?{amplifyTarget,...(amplifyTarget==='number'?{amplifyIndex}:{}),amountMode:ratio?'percent':'fixed'}:{}),
      ...(limit?{limit:{period:limit.period,count:limit.count}}:{}),
      ...(ratio||defaultPercent?{amountMode:ratio?'percent':'fixed'}:{}),
      ...(ratio&&healthRatioEffects.includes(row.kind)?{healthBasis}:{}),
      ...(scaleCost?{scaleCost:{amount:scaleCost.amount,mode:scaleCost.mode,healthBasis:scaleCost.healthBasis||'max'}}:{}),...(deferral?{deferRounds}:{}),...(copyId?{copyId}:{}),...(scaleResource?{scaleResource}:{}),...(row.scaleDiscard===true?{scaleDiscard:true}:{})};
  });
  gameValidateFlow(entries,passive||stack);
  const hitFlavors=Array.isArray(input.hitFlavors)?hitPowers.map((_,index)=>gameText(input.hitFlavors[index],180)):[];
  const flavor=gameText(input.flavor,300);
  const attackOptions=Object.fromEntries(entries.filter(effect=>effect.attackOption&&effect.attackOption!=='off'&&effect.when==='use'&&effect.to==='self'&&
    !effect.hitIndex&&!effect.condition&&!effect.flow?.length&&!effect.limit).map(effect=>[effect.kind,effect.attackOption]));
  const targetFaction=input.targetFaction??'';
  if(typeof targetFaction!=='string'||targetFaction!==''&&!Object.hasOwn(cardTargetFactions,targetFaction))gameFail('카드의 대상 진영을 확인하세요.');
  const faction=target!=='self'&&input.role!=='guard'&&(targetFaction||attackOptions.attackAllies);
  const allyAttack=faction==='ally'||faction==='any'?faction:null;
  return {id,name,...(baseDamageType!=='hp'?{baseDamageType}:{}),
    ...(baseDamageType==='both'?{hpDamagePercent,mindDamagePercent}:{}),...(cardTags.length?{cardTags}:{}),...(stackCost?{stackCost}:{}),...(stackRequirement?{stackRequirement}:{}),
    ...(cooldown?{cooldown,...(cooldownGroup?{cooldownGroup}:{})}:{}),...(input.autoNearest===true&&target==='area'?{autoNearest:true}:{}),...gameVisibility(input,true),unredirectable:input.unredirectable===true,
    ...(targetFaction&&faction?{targetFaction}:{}),...(allyAttack?{allyAttack,targetSide:allyAttack}:{}),...(attackOptions.attackDefense?{suppressDefense:true}:{}),
    ...(attackOptions.attackDamage?{noAttackDamage:attackOptions.attackDamage}:{}),power:hitPowers[0],...(hitPowerExpressions?.some(Boolean)?{hitPowerExpressions}:{}),...(flavor?{flavor}:{}),...(hitFlavors.some(Boolean)?{hitFlavors}:{}),...(hitPowers.length>1?{hitPowers}:{}),...(hitTargets?{hitTargets}:{}),range,...(rangeShape?{rangeShape}:{}),target,...(randomTarget?{randomTarget:true}:{}),...(splash?{splash}:{}),requiredState,clash:!randomTarget&&!counter&&!evade&&input.role!=='defense'&&target!=='tile'&&input.clash===true,unstoppable:!counter&&!evade&&target!=='tile'&&input.unstoppable===true&&!['guard','assist','defense'].includes(input.role)&&target!=='self',role:input.role,cost,notes:gameText(input.notes,300),effects:entries,image};
}
function gamePassive(input,id=gameId(),owned=[],stack=false){
  const limit=maxPassiveEffects+Number(stack);
  if(!Array.isArray(input?.effects)){
    gameFail('패시브 효과를 확인하세요.');
  }
  input=stack?input:migrateHanPassives(input);
  if(!gameInt(input.effects.length,1,limit)){
    gameFail('패시브에는 효과를 1~'+maxPassiveEffects+'개 넣어 주세요.');
  }
  const rows=input.effects.map(effect=>normalizeIncomingDamage(normalizeStackTransfer(normalizeDamageTiming(effect))));
  const card=gameCard({name:input.name,role:'normal',target:'self',range:'0',power:'0',effects:rows},'passive:'+id,owned,true,stack);
  return {id,name:card.name,notes:gameText(input.notes,300),
    ...(gameText(input.flavor,300)?{flavor:gameText(input.flavor,300)}:{}),enabled:input.enabled!==false,effects:card.effects};
}
function gameConceptTool(input,id,owned){
  return {...gamePassive(input,id,owned),usable:input.usable===true,conceptTool:true};
}
function gameUseConceptTool(b,unit,tool,target,when){
  const card=gamePassiveSource(tool);
  const ctx=gameContext(unit,{...card,effects:tool.effects.filter(effect=>effect.when===when)},[target]);
  ctx.usedConceptTool=tool.id;
  gameTriggers(b,ctx,when,target);
}
function gameConsumeConceptTools(b,ctx,unit,effect,count){
  const selector=effect.toolSelector||'current';
  const selected=(unit.conceptTools||[]).filter(tool=>selector==='current'?tool.id===ctx.usedConceptTool:
    selector==='named'?tool.name===effect.toolName:selector==='usable'?tool.usable:selector==='equipped'?tool.enabled:true).slice(0,count);
  for(const tool of selected){
    if(!unit.conceptTools.some(item=>item.id===tool.id))continue;
    unit.conceptTools=unit.conceptTools.filter(item=>item.id!==tool.id);
    unit.passives=(unit.passives||[]).filter(item=>item.id!==tool.id);
    (unit.consumedConceptTools??=[]).push(tool.id);
    gameLog(b,unit.name+' · 개념 도구 소모 · '+tool.name);
    gameUseConceptTool(b,unit,tool,ctx.actor,'conceptToolConsumed');
    gamePassiveEvent(b,unit,'conceptToolConsumed',ctx.actor,{toolName:tool.name,actionCard:ctx.card});
    gameRefreshHeldUnitStats(b,unit);
  }
}
function gameInnateRound(b,unit,when){
  if(when==='turnStart'){
    if(unit.indulgenceHeal===b.round){
      delete unit.indulgenceHeal;
      delete unit.indulgenceGuard;
      const {recover,perPower}=unit.indulgenceRecovery||innatePassiveDefaults('igyeolIndulgence','guard');
      delete unit.indulgenceRecovery;
      const healed=gameHeal(b,unit,Math.floor(unit.maxHp*(recover+perPower*(stackPotency(unit,'출혈')+(unit.redBleed?.power||0)))/100));
      gameWriteStacks(unit,'출혈',[]);
      delete unit.redBleed;
      gamePassiveVisual(b,unit,'죽음 유예','recovery','체력 +'+healed+' · 출혈 제거');
    }
    if(unit.indulgencePower){
      unit.nextPower=(unit.nextPower||0)+unit.indulgencePower;
      delete unit.indulgencePower;
    }
  }
}
const gameMindSources=rules=>['mind','drain'].flatMap(kind=>{
  const effects=(rules||[]).filter(effect=>effect.kind===kind);
  return effects.length?[{id:'mind-rules:'+kind,name:kind==='mind'?'정신력 증가 조건':'정신력 감소 조건',effects,mindRule:true}]:[];
});
function gameCharacterMindRules(rows,owned,mapId=id=>id){
  if(!Array.isArray(rows)||rows.length>maxPassiveEffects*2||
    rows.some(effect=>!effect||!['mind','drain'].includes(effect.kind)||effect.to!=='self')){
    gameFail('캐릭터 정신력 조건은 자신에게 적용할 증가 또는 감소 효과로 설정하세요.');
  }
  return gameMindSources(rows).flatMap(source=>gamePassive({
    name:source.name,effects:source.effects.map(effect=>mapEffectCardReferences(effect,mapId))
  },source.id,owned).effects);
}
const gameEquippedEffects=profile=>[
  ...[...(profile?.passives||[]),...(profile?.conceptTools||[])].filter(entry=>entry.enabled),
  ...gameMindSources(profile?.mindRules)
];
const gamePassiveSource=passive=>({id:'passive:'+passive.id,name:passive.name,effects:migrateHanPassives(passive).effects.filter(effect=>(!passive.conceptTool||effect.when!=='conceptToolConsumed')&&(!passive.usable||effect.when!=='use')).map(normalizeStackGrantAdjustment),passive:true});
function gamePassives(b,actor,when,target,source){
  if(!gameAlive(actor))return;
  const sources=[...(actor.passives||[]).map(gamePassiveSource),...gameHeldStackSources(actor)];
  for(const card of sources){
    if(!gameAlive(actor))break;
    if(card.stackCount&&!gameStackActive(actor,card.name))continue;
    if(!card.effects.some(effect=>effect.when===when||effect.when==='always'))continue;
    const ctx=gameContext(actor,card,[target],source.moved);
    if(source.actor===actor)ctx.powerAction=source;
    Object.assign(ctx,{base:source.base,critical:source.critical,anyCritical:source.anyCritical,
      brokeShield:source.brokeShield,diceRolls:source.diceRolls,clashDifference:source.clashDifference,
      actionCard:source.actionCard||source.card,lastKeywordGrant:source.lastKeywordGrant,zoneEvent:source.zoneEvent,hitIndex:source.hitIndex,hitRolls:source.hitRolls,rawHitRolls:source.rawHitRolls,totalDamage:source.totalDamage,
      paidHealth:source.paidHealth,paidMind:source.paidMind,mindPaymentSucceeded:source.mindPaymentSucceeded,discarded:source.discarded,
      originalTargets:source.originalTargets||source.targets,targetTile:source.targetTile,
      totalDamageUsed:(source.totalDamageUsed??=new Set()),actionGroups:source.actionGroups||gameActionGroups(b,source)});
    if(when==='hit')gameTriggerHit(b,ctx,target);
    else gameTriggers(b,ctx,when,target);
  }
}
function gameObserveUnitEvent(b,subject,event,details){
  for(const observer of Object.values(b.units)){
    if(observer===subject||!gameAlive(observer))continue;
    const side=observer.enemy===subject.enemy?'ally':'enemy';
    gamePassiveEvent(b,observer,side+event,subject,details);
  }
}
function gamePassiveEvent(b,actor,when,target=null,event={},only=null,alreadyRun=null){
  if(!gameAlive(actor))return event;
  const active=b.activePassiveEvents??=new Set();
  const eventKey=actor.id+':'+when;
  if(active.has(eventKey))return event;
  active.add(eventKey);
  try {
    const passives=(actor.passives||[]).map(gamePassiveSource);
    const legacyIndulgence=passives.some(card=>card.name==='죽음 유예'&&card.effects.some(effect=>
      effect.when===when&&(effect.limitGroup==='행동 불가·처치 보상'||effect.kind==='adjustStackGrant'&&effect.tag==='출혈')));
    const stacks=gameHeldStackSources(actor).filter(card=>card.name!=='탐닉'||!legacyIndulgence);
    const actions=(b.activeCards||[]).filter(action=>action.actor===actor&&action!==alreadyRun);
    const sources=[...passives,...stacks,...actions.map(action=>action.card)];
    for(const [index,card] of sources.entries()){
      if(only&&card.id!==only)continue;
      if(!card.effects.some(effect=>effect.when===when||effect.when==='always'))continue;
      const ctx=gameContext(actor,card,target?[target]:[]);
      ctx.powerAction=actions[index-passives.length-stacks.length];
      ctx.targetTile=ctx.powerAction?.targetTile;
      ctx.combatEvent=event;
      ctx.evadeResult=event.evadeResult;
      ctx.actionCard=event.actionCard;
      if(Object.hasOwn(observedUnitTimings,when)){
        ctx.base=event.damage??0;
        ctx.hitIndex=event.hitIndex;
        ctx.critical=event.critical;
      }
      gameTriggers(b,ctx,when,target);
    }
  } finally {
    active.delete(eventKey);
    if(!active.size)delete b.activePassiveEvents;
  }
  return event;
}
const gameBlockStackDefinition=(unit,name)=>name==='출혈'?blockStackDefaults[name]:
  unit.stackDefinitions?.[name]||blockStackDefaults[name];
function gameStackTraits(unit){
  const traits={...unit.stackTraits};
  for(const [name,definition] of Object.entries(blockStackDefaults)){
    if(!unit.stacks[name]&&!stackPotency(unit,name))continue;
    const selected=gameBlockStackDefinition(unit,name);
    traits[name]=selected===definition?definition:migrateBlockStackTrait(selected);
  }
  return traits;
}
const gameStackActive=(unit,name)=>!!(unit.stacks[name]||
  (unit.stackDefinitions?.[name]||unit.stackTraits?.[name])?.stackAxesMode==='power'&&stackPotency(unit,name));
function gameHeldStackSources(unit){
  return Object.entries(gameStackTraits(unit)).filter(([name])=>gameStackActive(unit,name)).map(([name,trait])=>({
    id:'stack:'+name,name,effects:trait.effects.map(effect=>normalizeStackTransfer(normalizeStackGrantAdjustment(normalizeDamageTiming(effect)))),passive:true,stackCount:unit.stacks[name]||stackPotency(unit,name),...gameVisibility(trait)
  }));
}
function gameStackGainLimits(input){
  const result={};
  for(const key of Object.keys(stackGainLimits)){
    const value=input?.[key];
    if(value==null||value==='')continue;
    if(!gameInt(value,1,stackGainLimitMax(key)))gameFail('중첩 획득 한도를 확인하세요.');
    result[key]=value;
  }
  return result;
}
function gameStackName(value){
  const name=typeof value==='string'?value.trim():'';
  if(!name||name.length>maxStackNameLength||Object.hasOwn(Object.prototype,name))
    gameFail('중첩 이름을 '+maxStackNameLength+'자 이내로 입력해 주세요.');
  return name;
}
function gameStackTrait(input,owned){
  const incoming=input.effects??[];
  if(Array.isArray(incoming))input=migrateBlockStackTrait({...input,effects:incoming});
  const effects=input.effects??[];
  if(!Array.isArray(effects)||effects.length>maxPassiveEffects+1||
    effects.some(effect=>!effect||effect.kind==='replaceCard'||effect.kind==='giveCard')){
    gameFail('중첩 효과를 확인하세요.');
  }
  const normalized=effects.length?gamePassive({name:input.name,effects},'stack',owned,true).effects:[];
  const icon=gameText(input.icon,24);
  const flavor=gameText(input.flavor,300);
  const description=gameText(input.description,300);
  const holdLimits={};
  for(const [key,max] of [['holdCount',maxStatusStacks],['holdPower',maxStatusStacks*maxStackPotency]]){
    if(input[key]==null)continue;
    if(!gameInt(input[key],1,max))gameFail('중첩 보유 한도를 확인하세요.');
    holdLimits[key]=input[key];
  }
  const stackAxesMode=['both','power','count'].includes(input.stackAxesMode)?input.stackAxesMode:'both';
  const classification=input.classification??'neutral';
  if(!Object.hasOwn(stackClasses,classification))gameFail('중첩 분류를 선택하세요.');
  return {name:input.name,stackAxesMode,classification,...(icon?{icon}:{}),...gameVisibility(input),...(flavor?{flavor}:{}),...(description?{description}:{}),...holdLimits,gainLimits:gameStackGainLimits(input.gainLimits),effects:normalized.map((effect,index)=>({...effect,
    ...(effects[index].scaleStack==='count'?{scaleStack:'count'}:{})
  }))};
}
function gameUpgradeStackTrait({name,effects,critical,icon,flavor,description,gainLimits,holdCount,holdPower,stackAxesMode,classification,...visibility}){
  const entry={name,effects,...(icon?{icon}:{}),...(classification?{classification}:{}),...(stackAxesMode?{stackAxesMode}:{}),...gameVisibility(visibility),...(flavor?{flavor}:{}),...(description?{description}:{}),...(gainLimits?{gainLimits}:{}),
    ...(holdCount?{holdCount}:{}),...(holdPower?{holdPower}:{})};
  if(!critical)return migrateBlockStackTrait(entry);
  return {...entry,effects:[...effects,{when:'held',kind:'critChance',amount:critical,to:'self',scaleStack:'count'}]};
}
const gameForcedMoveBlocked=(b,unit)=>unit.immovable||!!gameHeldModifiers(b,unit,null).forcedMoveImmune;
function gameHeldModifiers(b,unit,opponent){
  const modifiers={...unit.eventCombatModifiers};
  const sources=Object.entries(gameStackTraits(unit)).map(([name,trait])=>({
    name,count:unit.stacks[name]||(trait.stackAxesMode==='power'?stackPotency(unit,name):0),effects:gameUpgradeStackTrait(trait).effects
  }));
  sources.push(...(unit.passives||[]).map(passive=>({...passive,count:1,passive:true})),
    ...(b.activeCards||[]).filter(action=>action.actor===unit).map(action=>({...action.card,count:1,active:true})));
  for(const {name,count,effects,passive,active} of sources){
    if(!count)continue;
    const entries=effects.filter(effect=>gameContinuousAlways(effect)||!passive&&!active&&!effect.delayWhen&&effect.when==='held'&&heldStackEffectKinds.includes(effect.kind));
    if(!entries.length)continue;
    const ctx=gameContext(unit,{name,effects:entries},opponent?[opponent]:[]);
    for(const effect of gameRunBlocks(b,ctx,opponent,entries)){
      if(!gameEffectCondition(b,ctx,unit,effect,opponent,'held'))continue;
      const raw=effect.amountExpr?Math.trunc(effect.amountMode==='percent'&&effect.amountExpr.type==='percent'?effect.amountExpr.value:gameFlowValue(b,ctx,unit,effect.amountExpr)):effect.amount;
      const signed=signedEffects.includes(effect.kind)||ratioEffects[effect.kind]?.[1]===0;
      const limit=scalableDamageEffects.includes(effect.kind)?maxBattleNumber:999;
      const amount=safeBattleNumber(bounded(raw,signed?-limit:0,limit)*(effect.scaleStack==='count'?count:1));
      const key=effect.kind+(effect.amountMode==='percent'?'Percent':'');
      modifiers[key]=(modifiers[key]||0)+amount;
    }
  }
  return modifiers;
}
function gameSpeed(b,unit){
  if(!unit)return 0;
  const base=unit.speed??unit.combat?.speed??characterCombatStats(unit.stats).speed;
  const {speedMod=0,speedModPercent=0}=gameHeldModifiers(b,unit,null);
  return Math.max(0,Math.round((base*(100+speedModPercent)/100+speedMod)*100)/100);
}
const gamePreset = (id,name,power,range,role='normal',target=1,rows=[],cost=0,clash=true) =>
  ({id,name,power,range,role,target,clash,cost,notes:'',image:'',effects:rows});
const gameEffect = (when,kind,amount,to='target',tag='') => ({when,kind,amount,to,tag,condition:'',threshold:1});
const gameGuard=gamePreset('guard','뒤를 맡겨','2d+3','1~4','guard','self',[],0,false);
const gameDefaults = [
  gamePreset('strike','충격 방출','2d+3','1~3','normal',1,[gameEffect('hit','push',1),gameEffect('wall','percent',50),gameEffect('hit','stack',2,'target','상처')]),
  gamePreset('hold','맞받아치기','2d+4','1~2'),
  gamePreset('shot','엄호 사격','2d+2','2~5','assist'),
  gameGuard,
  gamePreset('trace','틈을 벌려','2d+2','1~3','chain',1,[gameEffect('hit','consume',2,'target','상처'),gameEffect('consume','perStack',2)]),
  gamePreset('draw','잉여 기록','0','0','normal','self',[gameEffect('use','draw',2,'self')],0,false),
  gamePreset('rush','파고들기','2d+1','1~3','normal',1,[gameEffect('hit','move',1,'self')]),
  gamePreset('burn','그릇 밖의 힘','3d+6','1~4','overload',1,[gameEffect('hit','push',2),gameEffect('end','exile',1,'self')],20),
];
const gameCopyPreset={...gamePreset('handCopy','거울 기록','0','0','normal','self',[
  gameEffect('end','copyChosen',1,'self')
],0,false),optional:true};
const gameResourcePresets=[
  gamePreset('bloodResolve','피로 다잡은 정신','0','0','normal','self',[
    gameEffect('use','healthCost',5,'self'),
    {...gameEffect('use','mind',2,'self'),scaleResource:'health'}
  ],0,false),
  gamePreset('mindBlade','정신을 벼린 칼','2d+2','1~3','normal',1,[
    gameEffect('use','mindCost',10,'self'),
    {...gameEffect('use','power',1,'self'),scaleResource:'mind'}
  ]),
  gamePreset('lifeline','생명의 나눔','0','0','normal','self',[
    gameEffect('use','healthCost',6,'self'),
    {...gameEffect('use','allyHeal',2,'woundedAlly'),scaleResource:'health'}
  ],0,false)
].map(card=>({...card,optional:true}));
const gameAwakeningPresets=[
  gamePreset('demonOffer','삼킨 말','2d+2','1~3','normal',1,[
    {...gameEffect('use','hearDemon',3,'self'),powerGain:4}
  ]),
  gamePreset('selfMeaning','내가 새긴 뜻','2d+4','1~3','normal',1,[
    gameEffect('win','shedShell',5,'self')
  ]),
  gamePreset('rebuildShell','벗어낸 자리','0','0','normal','self',[
    gameEffect('use','awakenBody',8,'self'),
    gameEffect('end','inscribeMeaning',3,'self')
  ],0,false)
].map((card,index)=>({...card,optional:true,requiredState:['any','collapsed','awakened'][index]}));
const gameCrisisCards=[
  gamePreset('crisisFace','맞서는 의지','2d+5','1~5','normal',1,[]),
  gamePreset('crisisGuard','지키는 의지','2d+5','1~5','guard','self',[],0,false),
  gamePreset('crisisGive','내어주는 의지','0','0','normal','self',[
    gameEffect('use','healthCost',4,'self'),
    {...gameEffect('use','allyHeal',8,'woundedAlly'),condition:'healthPaid'}
  ],0,false),
  gamePreset('crisisEndure','버티는 의지','0','0','normal','self',[gameEffect('use','shield',3,'self')],0,false),
  gamePreset('crisisAdvance','돌파하는 의지','2d+6','1~4'),
  gamePreset('crisisPrecision','꿰뚫는 의지','2d+6','1~4','normal',1,[gameEffect('use','critCharges',1,'self')])
].map(card=>({...card,trial:true,temporary:true}));
const gameCollapseCard={...gamePreset('collapseStrike','무차별 격발','3d+6','1~5','normal',1,[],0,false),requiredState:'collapsed',temporary:true};
const gameStarterDeck=[...gameDefaults,gameDefaults[0],gameGuard];
const gameCounterPreset={...gamePreset('rebound','빈틈을 되돌려','2d+3','1~3','counter','self',[
  gameEffect('hit','stack',1,'target','상처')
],0,false),optional:true};
const gameConceptStack=(name,to='self',amount=1)=>({
  ...gameEffect(to==='self'?'use':'hit','stack',amount,to,name),stackCap:conceptStacks[name].cap
});
const gameConceptPresets=[
  {...gamePreset('conceptGourmet','미식가 · 대가 지불','3d+8','1~3','normal',1,[
    gameConceptStack('미식가의 식탁'),gameEffect('damage','drainLife',4)
  ],18),notes:'미식가의 식탁을 자신에게 부여. 생명력을 섭취해 치유하며 중첩이 있는 동안 흡수 효과가 지속됩니다.'},
  {...gamePreset('conceptReturn','귀로 · 마지막 귀환','3d+7','1~4','normal',1,[
    gameConceptStack('귀환의 문턱'),gameEffect('use','positionAnchor',1,'self'),gameEffect('end','retreat',2,'self')
  ],16),notes:'공격한 칸에 귀환 좌표를 기록하고 처리 후 후퇴. 다음 라운드 시작에 빈 좌표로 복귀합니다. 귀환의 문턱은 전투 중 지속됩니다.'},
  {...gamePreset('conceptSuture','봉합공 · 백색 수선','3d+7','1~3','normal',1,[
    gameConceptStack('백색 봉합'),gameEffect('use','rallyShield',4,'self')
  ],14),notes:'자신에게 백색 봉합을 부여하고 다른 아군 전원에게 보호막 4. 봉합이 남아 있는 동안 매 턴 보호막과 회복을 얻습니다.'},
  {...gamePreset('conceptClock','정각의 세입자 · 점검 시각','3d+8','1~4','normal',1,[
    gameConceptStack('정각의 거주'),gameEffect('hit','nextSlow',2),gameEffect('hit','weaken',3)
  ],16),notes:'대상의 다음 이동과 판정 위력을 낮춥니다. 정각의 거주가 있는 동안 이동 없이 사용하는 카드에 보호막 보너스를 얻습니다.'},
  {...gamePreset('conceptCoffin','빈 관을 끄는 것 · 만조의 종','3d+8','1~4','normal',1,[
    gameEffect('hit','pull',2),gameConceptStack('인양의 명패','target')
  ],18),notes:'인양의 명패를 적에게 부여. 보유 중 받는 피해가 증가하고 턴 종료마다 고정 피해를 받습니다. 최대 3중첩.'},
  {...gamePreset('conceptDebris','잔해의 대리인 · 파단 증언','3d+7','1~4','normal',1,[
    gameEffect('hit','stripShield',8),gameConceptStack('파단 증언','target',2)
  ],15),notes:'보호막을 깎고 파단 증언 2 부여. 이후 동료의 공격도 중첩당 추가 피해를 줍니다. 최대 3중첩.'},
  {...gamePreset('conceptRespite','말미 장수 · 십 분의 숙고','3d+7','1~4','normal',1,[
    gameConceptStack('숙고의 말미'),gameEffect('use','draw',1,'self')
  ],16),notes:'카드 1장을 뽑고 숙고의 말미를 부여. 이후 턴 시작마다 추가 드로우와 다음 판정 위력 보너스를 얻습니다.'},
  {...gamePreset('conceptMeteor','거슬러 오르는 별똥별 · 역행','3d+9','2~5','normal',1,[
    gameConceptStack('역행하는 별빛'),gameEffect('hit','push',1)
  ],20),notes:'역행하는 별빛이 있는 동안 치명타 확률과 치명타 피해가 증가합니다. 적을 밀어내며 사거리를 유지합니다.'},
  {...gamePreset('conceptPerforate','절취선 사냥개 · 점선 물어뜯기','1d+4','1~3','normal',1,[
    {...gameConceptStack('절취선','target'),hitIndex:1},
    {...gameConceptStack('절취선','target'),hitIndex:2}
  ],14),hitPowers:['1d+4','1d+4'],notes:'2회 타격. 각 타격 적중 시 절취선 1 부여. 중첩당 받는 피해가 5% 증가하며 최대 6중첩까지 전투 중 지속됩니다.'},
  {...gamePreset('conceptTearOpen','절취선 사냥개 · 접힌 상처를 펼쳐라','3d+8','1~3','normal',1,[
    {...gameEffect('hit','consume',1,'target','절취선'),consumeAmount:'all'},
    gameEffect('consume','perStack',4)
  ],20),notes:'기본 공격 뒤 대상의 절취선을 전부 소모하고 총 중첩 위력당 추가 피해 4. 절취선이 없으면 기본 공격만 실행합니다. 남겨서 동료의 공격을 강화할지, 지금 소모할지 선택하세요.'}
].map((card,index)=>({...card,optional:true,concept:true,requiredState:'any',flavor:[
  '조우 기록 · 식탁에는 네 사람 몫의 식기가 있었다. 접시를 뒤집자 각자의 처분 번호가 새겨져 있었다. “빈 접시로 돌아가실 수는 없습니다.”',
  '“문이 닫혀도 문턱을 기억해. 네가 두고 온 한 걸음은 아직 거기 있어.”',
  '조우 기록 · 봉합공은 찢어진 방벽을 꿰매고 있었다. 백색 실은 바늘귀를 지나 대원의 소매 안으로 이어졌다.',
  '“정각입니다. 발을 떼지 마세요. 이 방은 세입자가 움직이는 동안만 무너집니다.”',
  '조우 기록 · 만조의 종이 울리자 빈 관이 물 위로 떠올랐다. 뚜껑 위의 명패에는 아직 살아 있는 승객의 이름이 적혀 있었다.',
  '“누가 먼저 벽을 쳤는지는 몰라. 다만 여기 남은 파편들은 전부 같은 쪽을 향하고 있어.”',
  '“십 분을 더 드리지요. 값을 치르는 건 어렵지 않습니다. 돌아가서 그 십 분을 잊지 마세요.”',
  '조우 기록 · 창밖 별빛이 철로를 거슬러 올라왔다. 곧이어 아직 발사하지 않은 탄환이 손바닥 위로 떨어졌다.',
  '조우 기록 · 금속 이빨이 두 번 닫혔다. 갑옷에는 작은 구멍들만 남았다. 팔을 들자 구멍 사이로 점선이 이어졌다.',
  '“점선을 따라 뜯으시오.” 포장지에 적힌 문장을 읽는 동안, 사냥개는 이미 그 선의 끝을 물고 있었다.'
][index]}));

const defenseEffect=(when,kind,publicLabel,to='target')=>({...gameEffect(when,'defense:'+kind,1,to),publicLabel});
const defenseGenerate=id=>({...gameEffect('use','giveCard',1,'self'),givenCardId:id});
const defenseStarts=[
  {...gamePreset('conceptVaultStart','빗장 잠그기','1d6+4','1~2','normal',1,[
    gameEffect('hit','shield',14),gameConceptStack('철벽 빗장','target',2),
    defenseEffect('hit','coverCut','대상 주변 1칸에서 단일 공격 대리 방어 · 대상에게 들어오는 광역 공격 차단'),
    defenseGenerate('conceptVaultReflect')
  ],11,false),targetSide:'ally'},
  {...gamePreset('conceptSnailStart','단단해지기','1d6+2','1~2','normal',1,[
    gameEffect('hit','shield',16),gameConceptStack('바위 껍질','target',2),
    defenseEffect('hit','cover','대상 주변 1칸에서 단일 공격 대리 방어'),defenseGenerate('conceptSnailRoll')
  ],10,false),targetSide:'ally'},
  gamePreset('conceptSafeStart','돈으로 막기','2d6+3','1~2','normal',1,[
    gameEffect('use','shield',10,'self'),gameConceptStack('비축 금화','self',3),defenseGenerate('conceptSafeStrike')
  ],11)
].map((card,index)=>({...card,concept:true,optional:true,flavor:[
  '“문은 내가 잠글 테니 당신은 뒤에 서요.”',
  '조우 기록 · 돌팽이가 지나간 자리에 젖은 진흙 줄이 남았다.',
  '“금화 한 닢이면 한 대쯤은 막아 드리지요.”'
][index]}));
const defenseGenerated=[
  gamePreset('conceptVaultReflect','충격 반사','2d6+4','1~2','normal',1,[
    defenseEffect('hit','reflect','자신의 보호막 잔량만큼 고정 피해 · 예고 광역 삭제'),
    gameEffect('hit','push',2)
  ],14),
  gamePreset('conceptSnailRoll','구르기','0','1~3','normal',1,[
    gameEffect('hit','push',2),
    defenseEffect('hit','roll','다음 라운드 입히는 피해 −50% · 바위 껍질 4중첩이면 행동 1회 봉쇄')
  ],14,false),
  gamePreset('conceptSafeStrike','돈으로 때리기','2d6+5','1~2','normal',1,[
    defenseEffect('hit','spend','비축 금화 전부 소모 · 개당 고정 피해 5 · 처치 시 절반 올림 환급'),
    gameEffect('hit','weaken',3)
  ],15)
].map((card,index)=>({...card,concept:true,generated:true,flavor:[
  '조우 기록 · 빗장이 울리자 충격이 들어온 길을 되짚었다.',
  '돌이 굴러간 뒤에도 땅은 한동안 흔들렸다.',
  '“이제 계산서를 돌려드릴 차례군요.”'
][index]}));
function gameDefenseEffect(b,ctx,unit,kind){
  const actor=ctx.actor;
  if(kind==='cover'||kind==='coverCut'){
    unit.defenseCover=b.round;
    if(kind==='coverCut')unit.defenseSplashCut=b.round;
  }else if(kind==='reflect'){
    gameDamage(b,unit,actor.shield,actor,false,false,true,{kind:'card'});
    if(b.intent?.attacker===unit.id||unit===b.units.enemy)b.intent.noSplash=true;
    if(actor.stacks['철벽 빗장']>=4)actor.nextShield=(actor.nextShield||0)+10;
  }else if(kind==='roll'){
    unit.defenseWeakenRound=b.round+1;
    if(actor.stacks['바위 껍질']>=4)unit.defenseSkip=(unit.defenseSkip||0)+1;
  }else if(kind==='spend'){
    const tag='비축 금화',count=actor.stacks[tag]||0;
    gameTakeStacks(actor,tag,count);
    gameDamage(b,unit,count*5,actor,false,false,true,{kind:'card'});
    if(!gameAlive(unit)&&count)gameGrantStacks(b,actor,{tag,stackCap:6},Math.ceil(count/2),gameConceptTraits[tag],undefined,actor.id);
  }
}
function gameDefenseRedirect(b,ctx,target){
  if(ctx.card.suppressDefense||ctx.card.unredirectable||ctx.card.splash||ctx.card.target!==1||ctx.card.targetSide==='ally'||ctx.actor.enemy===target.enemy)return target;
  const guard=Object.values(b.units).find(unit=>unit!==target&&unit.enemy===target.enemy&&
    gameAlive(unit)&&!unit.blockedRounds&&unit.defenseCover===b.round&&gameDistance(unit,target)<=1);
  if(!guard)return target;
  delete guard.defenseCover;
  gameLog(b,guard.name+' · '+target.name+' 대신 대리 방어');
  return guard;
}

const fieldEffect=(when,kind,publicLabel,to='target')=>({...gameEffect(when,'field:'+kind,1,to),publicLabel});
const fieldStarts=[
  gamePreset('conceptPlummetStart','조준 고정','1d6+4','2~4','normal',1,[
    gameConceptStack('충전 과압','self',3),fieldEffect('use','dropShield','자신의 보호막 전부 제거','self'),
    defenseGenerate('conceptPlummetDrop')
  ],9),
  gamePreset('conceptTrifaceStart','면 모으기','2d6+4','1~3','normal',1,[
    fieldEffect('hit','gather','삼면점 부여 · 주변 유닛 밀기 · 벽 충돌 시 임시 벽'),defenseGenerate('conceptTrifaceBloom')
  ],11),
  gamePreset('conceptStitchSeam','바늘땀 꿰매기','1d4+2','1~2','normal',1,[
    fieldEffect('hit','stitch','대상의 바늘땀만큼 연타 · 7타째 방어막 관통 고정 피해 14')
  ],11),
  {...gamePreset('conceptHeronSpring','마르지 않는 만조','0','0~4','normal','tile',[
    fieldEffect('use','spring','반경 2칸 아군 회복 및 정화 · 맑은 물결 부여 · 물웅덩이 생성','self')
  ],12,false),targetSide:'ally'}
].map((card,index)=>({...card,concept:true,optional:true,
  flavor:['“세 걸음이면 충분해.”','빈 면이 하나씩 닫힐 때마다 가운데 점이 밝아졌다.',
    '“실이 끊어진 자리는 다시 꿰매면 돼.”','조우 기록 · 마른 바닥 아래에서 맑은 물이 솟았다.'][index]}));
const fieldGenerated=[
  gamePreset('conceptPlummetDrop','수직 낙하','6d6+15','1~4','normal',1,[
    fieldEffect('use','drop','충전 과압 전부 소모 · 위력과 치명타 배율 상승 · 방어막 및 경감 관통','self'),
    fieldEffect('attackEnd','recoil','처치하지 못하면 현재 체력 15% 피해 및 다음 라운드 행동 불가','self')
  ],22),
  gamePreset('conceptTrifaceBloom','개화','3d6+6','1~4','normal',1,[
    fieldEffect('hit','bloom','막힌 면에 따라 피해 상승 · 삼면점 소모 및 이동 불가')
  ],16)
].map((card,index)=>({...card,concept:true,generated:true,
  flavor:['쇠추가 떨어질 때 바닥은 아직 그 그림자를 보지 못했다.','마지막 면이 닫히자 점이 꽃처럼 벌어졌다.'][index]}));
function gameFieldGrant(b,unit,tag,count,actor,power=1){
  return gameGrantStacks(b,unit,{tag,stackCap:conceptStacks[tag]?.cap,stackPower:power},count,gameConceptTraits[tag],undefined,actor.id);
}
function gameClosedFaces(b,unit){
  const {x,y}=gridPoint(unit.pos);
  const blocked=gameBlocked(b,unit);
  return [[-1,0],[1,0],[0,-1],[0,1]].filter(([dx,dy])=>{
    const pos=gridIndex(x+dx,y+dy);
    return !gridValid(pos)||blocked.has(pos);
  }).length;
}
function gameFieldCleanse(unit){
  if(unit.rooted||unit.rootNext){unit.rooted=false;unit.rootNext=false;}
  else if(unit.blockedRounds||unit.nextBlockedRounds){unit.blockedRounds=0;unit.nextBlockedRounds=0;}
  else if(unit.mindStatuses?.mindRecoveryCut)delete unit.mindStatuses.mindRecoveryCut;
  else if(unit.mindStatuses?.mindBurn)delete unit.mindStatuses.mindBurn;
  else if(unit.poison||unit.damageOverTime?.length){
    unit.poison=0;delete unit.poisonSources;delete unit.damageOverTime;
  }else return false;
  return true;
}
function gameFieldEffect(b,ctx,unit,kind){
  const actor=ctx.actor;
  switch(kind){
    case 'dropShield':gameRemoveShield(actor,actor.shield);break;
    case 'drop': {
      const count=actor.stacks['충전 과압']||0;
      gameTakeStacks(actor,'충전 과압',count);
      ctx.mod+=count*5;
      ctx.fieldCrit=count*25;
      const path=b.fieldPaths?.get(actor.id)||[];
      const first=gridPoint(path[0]),last=gridPoint(path.at(-1));
      ctx.fieldStraight=path.length>=4&&(first.x===last.x||first.y===last.y)&&gridDistance(path[0],path.at(-1))===path.length-1;
      break;
    }
    case 'recoil':
      if(ctx.targets.some(gameAlive)){
        gameDamage(b,actor,Math.floor(actor.hp*0.15),actor,false,false,false,{kind:'card'});
        actor.nextBlockedRounds=Math.max(actor.nextBlockedRounds||0,1);
      }
      break;
    case 'gather': {
      gameFieldGrant(b,unit,'삼면점',gameClosedFaces(b,unit)===4?3:1,actor);
      const adjacent=Object.values(b.units).filter(other=>other!==unit&&other!==actor&&gameAlive(other)&&gameDistance(other,unit)<=2)
        .sort((left,right)=>gameDistance(unit,left)-gameDistance(unit,right))[0];
      if(!adjacent||gameForcedMoveBlocked(b,adjacent))break;
      const pos=gridDisplacement(unit.pos,adjacent.pos,false);
      const walls=gameBattleWalls(b,adjacent);
      if(gridValid(pos)&&!walls.includes(pos)){gamePosition(b,adjacent,pos);break;}
      const {x,y}=gridPoint(adjacent.pos),blocked=gameBlocked(b,adjacent);
      const index=[gridIndex(x+1,y),gridIndex(x-1,y),gridIndex(x,y+1),gridIndex(x,y-1)]
        .find(tile=>gridValid(tile)&&!blocked.has(tile));
      if(index!==undefined)(b.extraWalls??=[]).push({index,through:b.round+1,ownerSide:actor.enemy});
      break;
    }
    case 'bloom':
      gameTakeStacks(unit,'삼면점',unit.stacks['삼면점']||0);
      unit.rootNext=true;
      break;
    case 'stitch':
      if(!unit.stacks['바늘땀'])gameFieldGrant(b,unit,'바늘땀',1,actor);
      break;
    case 'spring':
      if(!gridValid(ctx.targetTile)||ctx.fieldSpring)return;
      ctx.fieldSpring=true;
      for(const ally of Object.values(b.units).filter(value=>value.enemy===actor.enemy&&gameAlive(value)&&gridDistance(value.pos,ctx.targetTile)<=2)){
        const scale=ally.hp*2<=ally.maxHp||ally.mind<=5?1.5:1;
        gameHeal(b,ally,Math.floor(18*scale));
        gameMental(b,ally,Math.floor(12*scale));
        gameFieldCleanse(ally);
        gameFieldGrant(b,ally,'맑은 물결',2,actor,4);
      }
      b.tiles??={};
      for(let pos=0;pos<gridSize;pos++)if(!b.walls.includes(pos)&&gridDistance(pos,ctx.targetTile)<=2)
        b.tiles[pos]={kind:'spring',side:actor.enemy,through:b.round+2};
      break;
  }
}
function gameFieldRound(b,when){
  for(const unit of Object.values(b.units).filter(gameAlive)){
    const water=unit.stacks['맑은 물결']||0;
    if(when==='turnStart'){
      if(unit.inkBuff?.includes('cyan'))gameGainShield(b,unit,8,{},'cyanInk');
      if(water&&gameFieldCleanse(unit)){
        gameTakeStacks(unit,'맑은 물결',1);
        gameGainShield(b,unit,4,{},'clearWater');
      }
      continue;
    }
    if(unit.inkBuff?.includes('yellow')){gameHeal(b,unit,8);gameMental(b,unit,5);}
    if(unit.stacks['충전 과압']&&unit.fieldAttackRound!==b.round)gameFieldGrant(b,unit,'충전 과압',1,unit);
    if(unit.stacks['삼면점']&&gameClosedFaces(b,unit)>=3){
      gameFieldGrant(b,unit,'삼면점',1,unit);
      gameDamage(b,unit,unit.stacks['삼면점']*3,unit,false,false,true,{kind:'stack'});
    }
    if(water&&gameAlive(unit)){
      const potency=stackPotency(unit,'맑은 물결');
      gameHeal(b,unit,potency);
      gameMental(b,unit,potency);
      gameTakeStacks(unit,'맑은 물결',1);
    }
    const tile=b.tiles?.[unit.pos];
    if(tile?.kind==='spring'&&tile.side===unit.enemy&&gameAlive(unit))gameMental(b,unit,3);
  }
}

const guestEffect=(when,kind,publicLabel,to='target')=>({...gameEffect(when,'guest:'+kind,1,to),publicLabel});
const redItch='붉은 소양감';
const guestStarts=[
  gamePreset('conceptFleshNails','살덩이 · 붉은 소양감','0','0','normal','self',[
    guestEffect('use','itch','붉은 소양감 1 획득 또는 현재 중첩 2배','self')
  ],10,false),
  gamePreset('conceptBlindJudge','심판 · 눈 먼 천칭의 일격','5d10+18','1~2','normal',1,[
    guestEffect('hit','verdict','치명타 차단 · 위력 감소 무시 · 부정 상태당 위력 +4, 최대 +16 · 홀수 주사위 합이면 인접 1칸에 30% 여파')
  ],16),
  gamePreset('conceptGuestStart','이방인 · 소매 안쪽의 필기','2d6+4','1~3','normal',1,[
    guestEffect('use','rim','인접 아군이 없으면 다음 피격 주사위 상한 절반','self'),
    guestEffect('hit','replay','직전에 다른 유닛이 적용한 카드 부가 효과 재발동'),
    defenseGenerate('conceptGuestAgain')
  ],10)
].map((card,index)=>({...card,concept:true,optional:true,
  flavor:['“긁지 말라고 했지. 손톱이 자라지 않는다고는 안 했어.”','천칭 한쪽에 피고의 죄목이 하나씩 올랐다.',
    '손님은 이름 대신 앞 사람이 쓴 문장을 적어 냈다.'][index]}));
const guestGenerated={...gamePreset('conceptGuestAgain','이방인 · 이번에는 무엇이 다릅니까','2d6+6','1~3','normal',1,[
  guestEffect('hit','penalty','대상의 최다 사용 카드에 불리한 재굴림 및 행동 순서 지연'),
  guestEffect('hit','isolate','아군에게서 멀어지고 다음 라운드까지 근접 지정 면역','self')
],14),concept:true,generated:true,flavor:'“이번에는 무엇이 다릅니까?”'};
const replayableGuestEffects=new Set(['shield','heal','mind','drain','poison','weaken','nextSlow','push','pull','stack']);
function gameItchRound(b,unit,when){
  if(unit.enemy&&b.encounter?.id==='flesh01')return;
  const itch=unit.stacks[redItch]||0;
  if(when==='turnStart'){
    if(itch){
      unit.redBleed={power:itch*4,count:Math.max(2,unit.redBleed?.count||0)};
      unit.stacks[redItch]+=Math.max(1,Math.floor((b.totalBleedHpDamage||0)/40));
    }
    return;
  }
  const bleed=unit.redBleed;
  if(!bleed)return;
  gameDamage(b,unit,bleed.power,b.units[bleed.dealer]||unit,true,false,true,{kind:'stack',bleeding:true});
  const previous=bleed.count;
  bleed.count=Math.max(itch?1:0,bleed.count-1);
  if(!bleed.count){
    delete unit.redBleed;
    gamePassiveVisual(b,unit,'출혈','stack-removed','제거');
  }else if(bleed.count<previous)gamePassiveVisual(b,unit,'출혈','stack-reduced','횟수 −1');
}
function gameItchHit(b,actor,target){
  if(actor.enemy&&b.encounter?.id==='flesh01')return;
  const itch=actor.stacks[redItch]||0;
  if(!itch||!actor.redBleed||actor===target||actor.enemy===target.enemy||!gameAlive(target))return;
  const amount=Math.ceil(actor.redBleed.power/2);
  actor.redBleed.power-=amount;
  target.redBleed={power:(target.redBleed?.power||0)+amount,count:Math.max(itch,target.redBleed?.count||0),dealer:actor.id};
  gameHeal(b,actor,Math.max(3,amount));
}
function gameGuestEffect(b,ctx,unit,kind){
  const actor=ctx.actor;
  switch(kind){
    case 'itch':
      actor.stackTraits??={};
      actor.stackTraits[redItch]=gameConceptTraits[redItch];
      actor.stacks[redItch]=Math.max(1,(actor.stacks[redItch]||0)*2);
      break;
    case 'rim':
      if(!Object.values(b.units).some(other=>other!==actor&&gameAlive(other)&&other.enemy===actor.enemy&&gameDistance(other,actor)<=1))
        actor.guestRim=b.round+1;
      break;
    case 'replay': {
      if(ctx.guestReplayed)return;
      const record=b.guestActions?.findLast(entry=>entry.actor!==actor.id&&entry.card!==ctx.card.id);
      if(!record)return;
      ctx.guestReplayed=true;
      for(const effect of record.effects)gameApplyVisibleEffect(b,ctx,'hit',unit,0,{...effect,to:'target'},unit,new Set());
      gameLog(b,actor.name+' · '+record.effects.length+'개 부가 효과 받아 적음');
      break;
    }
    case 'penalty': {
      const counts=Object.entries(unit.cardUseCounts||{}).sort((left,right)=>right[1]-left[1]);
      if(counts.length)unit.guestPenalty={card:counts[0][0],through:b.round+1};
      break;
    }
    case 'isolate': {
      const allies=Object.values(b.units).filter(other=>other!==actor&&other.enemy===actor.enemy&&gameAlive(other));
      if(allies.length&&!gameForcedMoveBlocked(b,actor)){
        const distance=pos=>Math.min(...allies.map(ally=>gridDistance(ally.pos,pos)));
        const tile=[...gridPaths(actor.pos,1,gameBlocked(b,actor)).keys()].sort((a,c)=>distance(c)-distance(a))[0];
        gamePosition(b,actor,tile);
      }
      actor.guestMelee=b.round+1;
      break;
    }
  }
}
function gameRecordGuestAction(b,ctx){
  if(ctx.guestRecorded||!b.guestActions)return;
  ctx.guestRecorded=true;
  b.guestActions.push({actor:ctx.actor.id,card:ctx.card.id,effects:ctx.guestEffects||[]});
}
function gameCountCardUse(b,ctx){
  const {actor,card}=ctx;
  actor.lastRewardCardName=card.name;
  const usedNames=actor.rewardCardNames??=[];
  if(!usedNames.includes(card.name))usedNames.push(card.name);
  if(actor.rewardDebtSource&&actor.stacks['미수금']>0){
    const interest=actor.rewardDebtInterest??={round:b.round,count:0};
    if(interest.round!==b.round)Object.assign(interest,{round:b.round,count:0});
    if(interest.count<2){
      interest.count++;
      gameCollectorGrant(b,actor,1);
    }
  }
  if(gameNewConcept(b)){
    const {actor,card}=ctx,e=b.encounter;
    actor.conceptLastCard=card.id;actor.conceptLastName=card.name;actor.conceptLastRound=b.round;
    if(!actor.enemy){
      e.playerCards++;
      if(!e.playerNames.includes(card.name))e.playerNames.push(card.name);
    }
    if(e.id==='census01'&&!actor.enemy){
      (e.records??=[]).push({name:card.name,round:b.round,inside:b.zones.includes(actor.pos)});
    }
    if(e.id==='census01'&&!actor.enemy&&!e.names.includes(card.name)){
      e.names.push(card.name);
      if(e.names.length>=12&&!e.overloadFired){
        e.overloadFired=true;e.overloadRound=b.round;
        delete e.censusBan;
        for(const unit of Object.values(b.units))delete unit.censusSeals;
        gameLog(b,'호적부 · 이름 12종 기록 · 이번 라운드 받는 피해 2배');
      }
    }
  }
  if(ctx.card.role!=='defense'&&ctx.card.target!=='self'&&(ctx.card.role==='normal'||ctx.card.hitPowerExpressions?.some(Boolean)||cardHitPowers(ctx.card).some(power=>power!=='0')))ctx.actor.ruleUsedAttack=b.round;
  const counts=ctx.actor.cardUseCounts??={};
  if(typeof counts[ctx.card.id]!=='number')counts[ctx.card.id]=0;
  counts[ctx.card.id]++;
}

const ruleCardEffect=(when,kind,publicLabel,to='target')=>({...gameEffect(when,'rulecard:'+kind,1,to),publicLabel});
const ruleCards=[
  gamePreset('conceptCommuteStart','확인반 · 출근 중이십니까?','1d6+3','1~3','normal',1,[
    ruleCardEffect('hit','attendance','다음 라운드 공격 여부 판정 · 근무 시 정신력 환급 및 드로우 · 지연 시 회중시계 생성')
  ],9),
  gamePreset('conceptDread','괴담 · 눈을 마주친 그림자','2d6+4','1~3','normal',1,[
    ruleCardEffect('hit','dread','정신력 50 이하 4d6+8 · 25 이하 6d6+12 및 밀기 · 80 이상 1d4+2 및 은신')
  ],11),
  gamePreset('conceptMaze','미로 · 끝없는 하얀 복도','1d6+4','1~4','normal',1,[
    ruleCardEffect('hit','maze','2라운드 동안 이동 시 입구로 되돌리고 정신력 −4 · 시전자 +3')
  ],12),
  {...gamePreset('conceptApproach','신비 · 등 뒤의 발소리','3d6+6','1~12','normal',1,[
    ruleCardEffect('use','behind','가장 먼 인접 빈 칸으로 순간이동'),
    ruleCardEffect('hit','confuse','유개념자에게만 다음 라운드까지 지정 제한 · 사거리 1 · 빗나감 50%')
  ],13,false),boardReach:true}
  ,{...gamePreset('conceptScribeStart','속기 · 녹음 시작','0','0~4','normal',1,[
    ruleCardEffect('use','record','체력·정신력·좌표 기록 · 아군 소모 감소 및 이동 증가 · 적 위력과 이동 감소'),
    defenseGenerate('conceptScribeRewind')
  ],10,false),targetSide:'any'}
].map((card,index)=>({...card,concept:true,optional:true,
  flavor:['“오늘도 출근하셨습니까?”','고개를 돌렸을 때 그림자는 벌써 앞에 있었다.',
    '벽에 그은 표식이 몇 걸음 뒤에 다시 나타났다.','발소리가 멎은 뒤에야 바로 뒤에 누군가 있음을 알았다.','“지금부터 기록을 시작합니다.”'][index]}));
const commuteSeize={...gamePreset('conceptCommuteSeize','확인반 · 회중시계 닫기','1d6+3','1~2','normal',1,[
  ruleCardEffect('hit','seize','다음 라운드 이동력 0 · 대상 1칸 끌기')
],0,false),concept:true,generated:true,firstStrike:true,hitPowers:['1d6+3','1d6+3','1d6+3'],
  flavor:'뚜껑이 닫히는 소리와 함께 초침이 멈췄다.'};
const scribeRewind={...gamePreset('conceptScribeRewind','속기 · 되감기 버튼','1d6+2','0~12','normal',1,[
  ruleCardEffect('hit','rewind','기록한 체력·정신력·좌표 복원 · 수치별 최대 40 · 적에게만 피해')
],15,false),concept:true,generated:true,boardReach:true,targetSide:'any',flavor:'목소리는 테이프를 거슬러 올라가도 기억은 그 자리에 남았다.'};
function gameRuleCost(b,unit,card){
  return effectiveCardCost(unit,card,b.round);
}
function gameConsumeMindDiscount(unit,applied){
  if(!applied.length)return;
  for(const rule of applied)if(rule.remaining!=null)rule.remaining--;
  unit.mindCostDiscounts=unit.mindCostDiscounts.filter(rule=>rule.remaining!==0);
}
function gameBeyondTarget(b,actor,target){
  const {x,y}=gridPoint(target.pos),blocked=gameBlocked(b,actor);
  return [[-1,0],[1,0],[0,-1],[0,1]].map(([dx,dy])=>gridIndex(x+dx,y+dy))
    .filter(tile=>gridValid(tile)&&!blocked.has(tile)&&tile!==actor.pos)
    .sort((a,c)=>gridDistance(actor.pos,c)-gridDistance(actor.pos,a))[0];
}
function gameDreadPower(target){
  const mind=target?.mind??50;
  return mind<=25?'6d6+12':mind<=50?'4d6+8':mind>=80?'1d4+2':'2d6+4';
}
function gameRuleCardEffect(b,ctx,unit,kind){
  const actor=ctx.actor;
  switch(kind){
    case 'applause': {
      const existing=gameRewardCardInPlay(b,actor,applauseCards[1].id);
      gameAddApplause(actor,existing?4:3);
      if(!existing)gameGiveRewardCard(b,actor,applauseCards[1]);
      break;
    }
    case 'release': {
      const count=actor.stacks[applause]||0;
      if(!count)break;
      gameWriteStacks(actor,applause,[]);
      ctx.applauseSpent=count;
      actor.applauseRelease={round:b.round+1,power:count*5,crit:count*10};
      actor.move=Math.min(7,actor.move+3);
      actor.applauseMoveStart=Math.min(7,(actor.applauseMoveStart||0)+3);
      gameMental(b,actor,8);
      gameDraw(actor,1,b);
      break;
    }
    case 'contempt':
      if(ctx.applauseSpent){
        actor.contemptThrough=b.round+1;
        gameRemoveShield(actor,Math.floor(actor.shield/2));
        if(ctx.applauseSpent>=3)unit.applauseShieldCut=b.round+1;
      }
      break;
    case 'attendance':
      (unit.attendance??={})[actor.id]={round:b.round,cost:ctx.rulePaid??ctx.card.cost};
      break;
    case 'seize': {
      unit.rootNext=true;
      const dest=gridDisplacement(actor.pos,unit.pos,true);
      if(!gameForcedMoveBlocked(b,unit))gamePosition(b,unit,dest);
      break;
    }
    case 'dread':
      if(ctx.ruleDreadPower==='6d6+12'&&!gameForcedMoveBlocked(b,unit))gamePosition(b,unit,gridDisplacement(actor.pos,unit.pos,false));
      if(ctx.ruleDreadPower==='1d4+2')actor.ruleStealth={through:b.round+1};
      break;
    case 'record':
      unit.scribeRecord={hp:unit.hp,mind:unit.mind,pos:unit.pos,issuer:actor.id,through:b.round+2};
      if(unit.enemy===actor.enemy){unit.scribeDiscount=b.round+2;unit.nextMove++;}
      else{unit.nextPower=(unit.nextPower||0)-3;unit.nextMove--;}
      break;
    case 'rewind': {
      const saved=unit.scribeRecord;
      if(!saved||saved.issuer!==actor.id||saved.through<b.round||!gameAlive(unit))break;
      const {hp,mind}=unit;
      unit.hp=bounded(hp+bounded(saved.hp-hp,-40,40),1,unit.maxHp);
      unit.mind=bounded(mind+bounded(saved.mind-mind,-40,40),0,100);
      gameRecordRecovery(b,unit,'hp',unit.hp-hp);
      gameRecordRecovery(b,unit,'mind',unit.mind-mind);
      gamePosition(b,unit,saved.pos);
      delete unit.scribeRecord;
      gameLog(b,unit.name+' · 기록으로 되감기');
      break;
    }
    case 'maze':unit.whiteMaze={pos:unit.pos,caster:actor.id,through:b.round+2};break;
    case 'behind': {
      const tile=gameBeyondTarget(b,actor,unit);
      if(tile!==undefined)gamePosition(b,actor,tile);
      else ctx.ruleNoTarget=true;
      break;
    }
    case 'confuse':
      if(unit.conceptEntity||Object.entries(unit.stackTraits||{}).some(([tag,trait])=>trait.concept&&unit.stacks[tag]>0)){
        actor.ruleStealth={through:b.round+1,from:unit.id};
        unit.ruleConfusion=b.round+1;
      }
      break;
  }
}
function gameAttendanceEnd(b){
  for(const unit of Object.values(b.units)){
    for(const [issuer,mark] of Object.entries(unit.attendance||{})){
      if(mark.round>=b.round)continue;
      delete unit.attendance[issuer];
      const caster=b.units[issuer];
      if(!gameAlive(caster)||!gameAlive(unit))continue;
      if(unit.ruleUsedAttack===b.round){
        gameMental(b,caster,mark.cost);
        gameDraw(caster,1,b);
        gameLog(b,unit.name+' · 근무 확인');
      }else{
        if(gameRewardCardInPlay(b,caster,commuteSeize.id))gameDamage(b,unit,4,caster,false,false,true,{kind:'card'});
        else gameGiveRewardCard(b,caster,commuteSeize);
        gameLog(b,unit.name+' · 지연');
      }
    }
  }
}
function gameWhiteMazeMove(b,unit){
  const maze=unit.whiteMaze;
  if(!maze||maze.through<b.round)return;
  const destination=maze.enemy?b.encounter?.entry:maze.pos;
  if(maze.enemy&&!gamePosition(b,unit,destination))return;
  if(!maze.enemy)gamePosition(b,unit,destination);
  gameMental(b,unit,-4);
  const caster=b.units[maze.caster];
  if(gameAlive(caster)){
    if(maze.enemy){
      const old=caster.mind;
      caster.mind=Math.min(caster.mindCap,caster.mind+3);
      gameRecordRecovery(b,caster,'mind',caster.mind-old);
    }
    else gameMental(b,caster,3);
  }
  gameLog(b,unit.name+' · 같은 복도로 돌아옴');
}

const inkColors=['magenta','cyan','yellow','black'];
const emptyInk=()=>Object.fromEntries(inkColors.map(color=>[color,0]));
const artistCards=[
  {...gamePreset('conceptArtistStart','예술가 · 큰 그림을 그리자','2d8+4','1~3','normal','tile',[
    ruleCardEffect('hit','artistStart','반경 2칸 피아 광역 · 아군 피해 절반 · 영감과 미완의 걸작 획득','self')
  ],18,false),optional:true,flavor:'“한 명씩은 아무래도 모자랍니다. 큰 그림을 그리죠.”'},
  {...gamePreset('conceptArtistFinish','예술가 · 미완의 걸작','2d10+6','0~4','normal','tile',[
    ruleCardEffect('hit','artistFinish','영감 전부 소모 · 반경 3칸에 체력 피해 60%, 정신력 피해 40% 추가 · 색상별 전투 버프','self')
  ],24,false),generated:true,flavor:'마지막 붓질 직전, 네 가지 색 모두가 서로를 비추고 있었다.'}
].map(card=>({...card,concept:true}));
function gameInk(b,color,amount){
  if(amount<=0)return;
  for(const unit of Object.values(b.units).filter(unit=>gameAlive(unit)&&unit.inks)){
    unit.inks[color]+=amount;
    unit.stacks['영감']=Object.values(unit.inks).reduce((total,value)=>total+value,0);
  }
}
function gameArtistAttack(b,ctx){
  const actor=ctx.actor,opening=ctx.card.id==='conceptArtistStart';
  if(!gridValid(ctx.targetTile)||!gridCardInRange(ctx.card,actor.pos,ctx.targetTile)||b.walls.includes(ctx.targetTile))return;
  let amount=0;
  if(opening){
    actor.inks??=emptyInk();
    actor.stackTraits??={};
    actor.stackTraits['영감']=gameConceptTraits['영감'];
    if(!gameGiveRewardCard(b,actor,artistCards[1])&&gameRewardCardInPlay(b,actor,artistCards[1].id)){
      for(const color of inkColors)actor.inks[color]+=2;
      actor.stacks['영감']=Object.values(actor.inks).reduce((total,value)=>total+value,0);
    }
  }else if(actor.inks){
    const values=inkColors.map(color=>actor.inks[color]);
    amount=values.reduce((total,value)=>total+value,0);
    if(amount){
      const average=amount/4,tolerance=Math.max(4,average*0.2);
      const best=inkColors[values.indexOf(Math.max(...values))];
      actor.inkBuff=values.every(value=>Math.abs(value-average)<=tolerance)?[...inkColors]:[best];
      gameLog(b,actor.name+' · 걸작 영감 '+amount+' 소모');
    }
    delete actor.inks;
    gameWriteStacks(actor,'영감',[]);
  }
  const power=gameActionPower(b,ctx);
  const radius=opening?2:3;
  ctx.targets=Object.values(b.units).filter(unit=>unit!==actor&&gameAlive(unit)&&gridDistance(unit.pos,ctx.targetTile)<=radius);
  gameJudgment(b,'action',ctx,null,[{ours:power,left:ctx.judgment}],'action');
  for(const unit of ctx.targets){
    const ratio=actor.enemy===unit.enemy?0.5:1;
    const hitPower=Math.floor(power*ratio);
    gameRecordJudgmentHit(ctx,unit,hitPower,gameStrike(b,ctx,unit,hitPower));
    if(amount){
      gameDamage(b,unit,Math.floor(amount*60*ratio/100),actor,false,false,true,{kind:'card'});
      if(gameAlive(unit))gameMentalDamage(b,unit,Math.floor(amount*40*ratio/100),actor,
        {kind:'card',baseStrike:true,piercing:true,actionCard:ctx.card});
    }
  }
}

const applause='수억의 박수';
const applauseCards=[
  {...gamePreset('conceptApplauseStart','관객 · 수억 개의 시선','2d6+4','1~3','normal',1,[
    ruleCardEffect('hit','applause','박수 3 획득 · 경멸 생성 · 생성할 수 없으면 박수 1 추가','self')
  ],11),optional:true,flavor:'셀 수 없는 시선이 한 사람의 발목에 모였다.'},
  {...gamePreset('conceptApplauseScorn','관객 · 단 하나의 경멸','3d6+5','1~4','normal',1,[
    ruleCardEffect('hit','release','박수를 전부 소모하고 이동력 3, 정신력 8과 1장 드로우 · 다음 턴 첫 공격 강화','self'),
    ruleCardEffect('hit','contempt','자신이 받는 피해 +15% · 자신의 보호막 절반 · 3중첩 이상 소모 시 대상의 보호막 획득 절반')
  ],13),generated:true,flavor:'“다들 박수치는데, 당신은 왜 웃지 않습니까?”'}
].map(card=>({...card,concept:true}));
function gameAddApplause(unit,count){
  unit.stackTraits??={};
  unit.stackTraits[applause]=gameConceptTraits[applause];
  unit.stacks[applause]=(unit.stacks[applause]||0)+count;
}
function gameApplauseRound(b,when){
  for(const unit of Object.values(b.units).filter(gameAlive)){
    const count=unit.stacks[applause]||0;
    if(when==='turnStart'){
      if(unit.applauseRelease?.round<b.round)delete unit.applauseRelease;
      if(unit.contemptThrough<b.round)delete unit.contemptThrough;
      if(count)gameGainShield(b,unit,3);
    }else if(count){
      const cost=(unit.applauseMoveStart??unit.move)<=0?count*2:2;
      gameMental(b,unit,-cost,true);
    }
  }
}
const gameConceptTraits=Object.fromEntries(Object.entries(conceptStacks).map(([name,trait])=>
  [name,{...trait,name,concept:true,effects:trait.effects.map(effect=>({...gameEffect(effect.when,effect.kind,effect.amount,effect.to),...effect}))}]));
const gameCatalogue=[...gameDefaults,gameCounterPreset,gameCopyPreset,...gameResourcePresets,...gameAwakeningPresets,...gameConceptPresets,...defenseStarts,...fieldStarts,...guestStarts,...ruleCards,artistCards[0],applauseCards[0]];
const darkForgive={...gamePreset('conceptForgive','사면 · 어둠 속의 광배','0','0~3','normal',1,[
  {...gameEffect('hit','shield',14),shieldCap:30,shieldSource:'forgiveHalo'},
  gameEffect('hit','mind',6),gameConceptStack('죄 사함의 광배','target'),
  gameEffect('hit','transferDebuff',1)
],12,false),concept:true,optional:true,targetSide:'ally',includeSelf:true};
const conceptRewardEffect=(when,kind,publicLabel,to='target')=>
  ({...gameEffect(when,'reward:'+kind,1,to),publicLabel});
const conceptRewardCard=(id,name,power,range,target,effects,cost,notes,flavor,options={})=>
  ({...gamePreset(id,name,power,range,'normal',target,effects,cost,target!=='self'),concept:true,notes,flavor,...options});
const rewardDerived={generated:true,cardTags:['소멸']};
const collectorStart=conceptRewardCard('conceptCollectorStart','외상 장부 · 선지급','2d6+5','1~3',1,[
  conceptRewardEffect('hit','credit','미수금 2와 일괄 청구 생성 · 이미 청구가 있으면 미수금만 1')
],10,'적중 시 미수금 2를 부여하고 일괄 청구를 보조 패에 넣습니다. 청구가 이미 손패·보조 패·덱에 있으면 미수금만 1 추가합니다. 최대 5중첩. 보유자가 카드를 쓰면 중첩 +1(턴당 2회), 턴 종료 시 중첩당 고정 피해 1.',
'수금원은 물건보다 영수증을 먼저 내밀었다. 원금 뒤에는 이자를 적을 칸이 있었다.');
const collectorClaim=conceptRewardCard('conceptCollectorClaim','외상 장부 · 일괄 청구','3d6+6','1~3',1,[
  conceptRewardEffect('hit','claim','미수금 전량 회수 · 중첩당 추가 피해 4 · 정신력 2 회복')
],18,'적중 시 대상의 미수금을 전부 소모합니다. 소모한 중첩당 추가 피해 4를 주고 정신력 2를 회복합니다. 사용 후 소멸.',
'잉크가 번지자 모든 납부 기한이 오늘로 바뀌었다.',rewardDerived);
const censusStart=conceptRewardCard('conceptCensusStart','호적부 · 먹으로 지운 이름','2d8+4','1~4',1,[
  conceptRewardEffect('use','censusGenerate','이번 전투에서 서로 다른 카드 4종 사용 시 파생 카드 1장 생성','self'),
  conceptRewardEffect('hit','censusSeal','대상이 가장 최근에 사용한 카드 이름을 다음 라운드 동안 봉인')
],12,'이 카드를 포함해 이번 전투에서 서로 다른 카드 4종을 사용했다면 정신력 소모는 8이며, 전투당 한 번 비워진 호명의 자리를 생성합니다. 적중 시 대상이 마지막으로 사용한 이름의 카드를 다음 라운드 동안 봉인합니다.',
'먹을 한 획 더 긋자, 방금 불렀던 이름을 아무도 발음하지 못했다.');
const censusFinish=conceptRewardCard('conceptCensusFinish','호적부 · 비워진 호명의 자리','3d8+6','1~12',1,[
  conceptRewardEffect('use','censusPower','전투에서 사용한 고유 이름 6·9·12종부터 각각 4d8·5d8·6d8','self'),
  conceptRewardEffect('hit','censusErase','보호막 전부 제거 · 봉인된 이름당 다음 턴 정신력 비용 +2')
],16,'전장의 어느 적이든 지정합니다. 피아를 합쳐 사용한 카드 이름이 6·9·12종이면 각각 4d8+6·5d8+6·6d8+6. 적중 시 보호막을 전부 지우고 봉인된 이름당 다음 턴 카드 비용을 2 올립니다. 사용 후 소멸.',
'이름이 사라진 칸만 남았는데, 그 자리가 전보다 무거웠다.',{...rewardDerived,boardReach:true});
const dissolveStart=conceptRewardCard('conceptDissolveStart','분해 · 점액 덮기','2d6+6','1~2',1,[
  conceptRewardEffect('use','dropShield','자신의 보호막 전부 제거','self'),
  conceptRewardEffect('hit','dissolve','대상 보호막 전부 제거 · 용해 2와 완전 소화 생성 · 이미 있으면 용해 1 추가')
],16,'사용 시 자신의 보호막을 전부 제거합니다. 적중 시 대상의 보호막을 전부 제거하고 용해 2를 부여합니다. 완전 소화를 보조 패에 넣습니다. 이미 있으면 대신 용해를 1 더 부여합니다.',
'점액은 어느 쪽의 갑옷인지 묻지 않았다.');
const dissolveFinish=conceptRewardCard('conceptDissolveFinish','분해 · 완전 소화','4d6+10','1~2',1,[
  conceptRewardEffect('hit','digest','모든 중첩 제거 · 개수당 고정 피해 6 및 그 절반 회복'),
  conceptRewardEffect('end','reflux','빗나가거나 중첩을 2 이하로 제거하면 자신에게 용해 2','self')
],28,'적중 시 대상의 중첩을 모두 제거합니다. 제거한 중첩당 고정 피해 6과 체력 회복 3. 적중 직전 용해 5 이상이면 최대 체력 20%의 고정 피해를 추가하고 이 카드는 덱으로 돌아갑니다. 제거한 중첩이 2 이하이거나 빗나가면 자신에게 용해 2. 그 외에는 소멸.',
'지울 것이 없으면 점액은 자기 손등으로 돌아온다.',{generated:true});
const railReward=conceptRewardCard('conceptRailSignal','신호 · 마지막 녹색등','0','0~3',1,[
  gameEffect('hit','clearRoot',1),gameEffect('hit','shield',10),gameEffect('hit','nextMove',2)
],10,'자신 또는 아군 1명의 현재와 다음 턴 속박을 해제합니다. 보호막 10을 부여하고 다음 턴 이동력을 2 늘립니다.',
'선로 보안반이 불을 바꾼 뒤에야 닫혀 있던 길이 열렸다.',{targetSide:'ally',includeSelf:true,clash:false});
const lampReward=conceptRewardCard('conceptColdLamp','냉등 · 눈을 뜨는 빛','0','0~4',1,[
  gameEffect('hit','heal',12),gameEffect('hit','mind',8),gameEffect('hit','transferDebuff',1)
],12,'자신 또는 아군 1명의 체력을 12, 정신력을 8 회복합니다. 부정 상태 1종을 지우고 그 수치와 지속을 절반(내림)만큼 시전자가 대신 받습니다.',
'눈부심이 걷히고 나서야, 동료의 목소리가 원래 박자로 돌아왔다.',{targetSide:'ally',includeSelf:true,clash:false});
const survivalReward=conceptRewardCard('conceptSurvivalNail','존속 · 마지막 걸쇠','0','0','self',[
  conceptRewardEffect('use','holdDoor','보호막 16 · 체력이 절반 이하라면 추가 보호막 8과 카드 1장 드로우','self')
],14,'자신에게 보호막 16을 부여합니다. 현재 체력이 최대 체력의 50% 이하라면 보호막 8을 더 얻고 카드 1장을 뽑습니다.',
'장부의 마지막 이름을 읽고 나자, 못 하나가 출구 쪽 걸쇠로 남았다.');
const conceptOrbCards={
  orbDarkHalo:darkForgive,conceptCommutePendulum:ruleCards[0],conceptGuestBowl:guestStarts[2],
  conceptApplauseCold:applauseCards[0],orbRailSignal:railReward,conceptMazeCorner:ruleCards[2],
  conceptFleshBead:guestStarts[0],orbJudgeWeight:guestStarts[1],conceptScribeReel:ruleCards[4],
  orbColdLamp:lampReward,orbCollectorSeal:collectorStart,conceptCensusOrb:censusStart,
  conceptArtistPalette:artistCards[0],pitSlimeCore:dissolveStart,orbSurvivalNail:survivalReward
};
Object.assign(darkForgive,{notes:'자신 또는 아군 1명에게 보호막 14(합산 최대 30), 정신력 6 회복, 죄 사함의 광배 1을 부여합니다. 부정 상태 1종을 지우고 그 수치와 지속을 절반(내림)만큼 시전자가 대신 받습니다.'});
Object.assign(ruleCards[0],{notes:'적중한 적을 다음 1라운드 동안 확인합니다. 적이 그 라운드에 공격하면 정신력 9를 돌려받고 1장 드로우. 공격하지 않으면 회중시계 닫기(정신력 0, 1d6+3 × 3타)를 생성합니다. 이미 있으면 적에게 고정 피해 4.'});
Object.assign(guestStarts[2],{notes:'적중하면 이 라운드에 다른 유닛이 마지막으로 적용한 부가 효과를 재현합니다. 사용 시 1칸 내 아군이 없으면 다음 피격의 주사위 상한을 절반으로 낮춥니다. 파생 카드 이번에는 무엇이 다릅니까를 생성합니다.'});
Object.assign(applauseCards[0],{notes:'수억의 박수 3을 얻고 단 하나의 경멸(정신력 13, 3d6+5)을 생성합니다. 파생 카드가 이미 있으면 추가로 박수 1을 얻습니다.'});
Object.assign(ruleCards[2],{notes:'적중한 적의 칸을 미로 입구로 지정하고 백색 미궁을 2라운드 부여합니다. 적이 이동을 마치면 입구로 돌아가고 정신력 4를 잃습니다. 시전자는 정신력 3을 회복합니다. 적이 정신력 70 이상인 채 시전자에게 체력 피해 15 이상을 주면 미궁이 풀립니다.'});
Object.assign(guestStarts[0],{notes:'붉은 소양감이 없으면 1을 얻고, 있으면 두 배로 늘립니다. 중첩당 주는 피해 +5%, 공격 위력 +1. 턴 시작 시 출혈 위력은 중첩 × 4, 횟수는 최소 2가 되며, 이번 전투 전체 출혈 체력 피해의 2.5%(내림, 최소 1)만큼 소양감을 얻습니다. 적중 시 자신 출혈 위력의 절반(올림)을 옮기고 그만큼 체력을 회복합니다(최소 3).'});
Object.assign(guestStarts[1],{notes:'치명타가 발동하지 않고 위력 감소를 무시합니다. 대상의 부정 상태 1종마다 위력 +4(최대 +16). 주사위 합이 홀수면 대상 인접 1칸의 모든 유닛에게 판정 피해의 30%(내림)를 줍니다.'});
Object.assign(ruleCards[4],{notes:'지정 유닛의 체력·정신력·좌표를 2라운드 동안 녹음하고 되감기 버튼을 생성합니다. 아군이라면 다음 턴 카드 정신력 비용 −3, 이동력 +1. 적이라면 공격 위력 −3, 이동력 −1.'});
Object.assign(artistCards[0],{notes:'지정 칸 반경 2칸의 아군과 적을 공격합니다(아군 피해 절반). 영감을 얻고 미완의 걸작(정신력 24, 2d10+6)을 생성합니다. 이미 있으면 네 가지 색을 각각 2 얻습니다.'});
const conceptRewardCards=Object.values(conceptOrbCards);
const conceptFollowups=[...defenseGenerated,...fieldGenerated,guestGenerated,commuteSeize,scribeRewind,
  artistCards[1],applauseCards[1],collectorClaim,censusFinish,dissolveFinish];
for(const card of conceptFollowups){
  if(card!==dissolveFinish)card.cardTags=['소멸'];
}
Object.assign(artistCards[1],{notes:[
  '지정 칸 반경 3칸의 시전자 외 모든 유닛을 공격합니다. 영감을 전부 소모하고, 합계의 60%를 체력 피해, 40%를 정신력 피해로 각각 내림해 추가합니다. 아군에게는 기본 피해와 추가 피해를 각각 절반으로 적용합니다.',
  '영감을 소모하면 가장 많이 소모한 색의 버프를 전투 종료까지 얻습니다. 동률은 마젠타 → 시안 → 옐로우 → 블랙 순으로 정합니다. 네 색 모두 평균의 ±20%(허용차 최소 4) 이내라면 네 버프를 모두 얻습니다.',
  '• 마젠타 · 타격마다 피해 계산 전 타격값 +3. 자신이나 타일을 대상으로 지정하는 카드를 제외하고 마지막 타수를 한 번 더 굴립니다.',
  '• 시안 · 턴 시작 시 보호막 8을 얻습니다. 적에게 받는 경감 가능한 체력 피해를 25% 줄입니다(내림).',
  '• 옐로우 · 자신이 받는 체력 회복량과 보호막 획득량이 30% 증가합니다(내림). 턴 종료 시 기본 체력 8과 정신력 5를 회복합니다. 체력 회복에도 30% 보정이 적용됩니다.',
  '• 블랙 · 카드의 기본 정신력 비용이 30% 감소합니다(내림). 살아 있는 적을 타격할 때마다 보호막을 관통하는 정신력 피해 5를 추가합니다. 아군에게는 발동하지 않습니다.'
].join('\n\n')});
Object.assign(scribeRewind,{notes:'녹음 중이며 살아 있는 대상을 녹음 시점의 체력·정신력·위치로 되돌립니다. 체력 변동은 최대 40입니다. 붕괴·각성 및 중첩은 유지됩니다. 적을 대상으로 쓰면 위력 1d6+2의 공격도 합니다.'});
Object.assign(commuteSeize,{notes:'우선 발동으로 3타를 가합니다. 적중 시 대상의 다음 턴 이동을 막고 시전자 쪽으로 1칸 당깁니다.'});
Object.assign(applauseCards[1],{notes:'박수를 모두 소모하고 이동력 3, 정신력 8, 드로우 1장을 얻습니다. 다음 턴의 첫 공격이 강화됩니다. 자신의 보호막이 절반 감소하고 다음 턴 받는 피해가 15% 증가합니다. 박수를 3 이상 소모했다면 적의 다음 턴 보호막 획득량도 절반이 됩니다.'});
const conceptCardLinks=[
  ...[...defenseStarts,...fieldStarts,...guestStarts,...ruleCards].flatMap(card=>
    card.effects.filter(effect=>effect.kind==='giveCard').map(effect=>({from:card.id,to:effect.givenCardId,when:'카드 사용 시 생성'}))),
  {from:ruleCards[0].id,to:commuteSeize.id,when:'출근 확인 대상이 다음 라운드에 공격하지 않으면 생성'},
  {from:artistCards[0].id,to:artistCards[1].id,when:'캔버스를 펼칠 때 생성'},
  {from:applauseCards[0].id,to:applauseCards[1].id,when:'적중 시 박수를 얻고 생성'},
  {from:collectorStart.id,to:collectorClaim.id,when:'적중하여 미수금을 부여할 때 생성'},
  {from:censusStart.id,to:censusFinish.id,when:'이번 전투에서 서로 다른 이름의 카드 4종 사용 시 전투당 1회 생성'},
  {from:dissolveStart.id,to:dissolveFinish.id,when:'적중하여 용해를 부여할 때 생성'},
  {from:'conceptPerforate',to:'conceptTearOpen',when:'별도 편성 카드 · 점선 물어뜯기로 쌓은 절취선을 소모'}
];
const conceptCardReference={links:conceptCardLinks,
  cards:[...new Map([...conceptRewardCards,...conceptFollowups,
    ...gameCatalogue.filter(card=>conceptCardLinks.some(link=>link.from===card.id||link.to===card.id))]
      .map(card=>[card.id,card])).values()]};
function gameRewardCardInPlay(b,unit,id){
  return [unit.hand,unit.auxHand,unit.deck].some(zone=>zone?.includes(id))||
    [...(b.waitingCards?.get(unit.id)?.values()||[])].some(ctx=>ctx.card.id===id&&!ctx.done);
}
function gameGiveRewardCard(b,unit,card){
  if(unit.enemy||!gameAlive(unit)||gameRewardCardInPlay(b,unit,card.id)||gameCardSpace(unit,card)<1)return false;
  gameTeachCard(unit,unit,card);
  gamePlaceCards(b,unit,'hand',[card.id],false,undefined,'created');
  gameLog(b,unit.name+' · '+card.name+' 1장 획득');
  return true;
}
function gameConceptRewardEffect(b,ctx,unit,kind){
  const actor=ctx.actor;
  switch(kind){
    case 'credit': {
      const already=gameRewardCardInPlay(b,actor,collectorClaim.id);
      gameGrantStacks(b,unit,{tag:'미수금',stackCap:5},already?1:2,undefined,undefined,actor.id,ctx);
      if(unit.stacks['미수금']>0)unit.rewardDebtSource=actor.id;
      if(!already)gameGiveRewardCard(b,actor,collectorClaim);
      break;
    }
    case 'claim': {
      const count=unit.stacks['미수금']||0;
      gameTakeStacks(unit,'미수금',count);
      delete unit.rewardDebtSource;
      delete unit.rewardDebtInterest;
      if(count)gameDamage(b,unit,4*count,actor,false,false,false,{kind:'card'});
      gameMental(b,actor,2);
      break;
    }
    case 'censusGenerate':
      if(actor.rewardCardNames?.length>=4&&!actor.rewardCensusGenerated&&gameGiveRewardCard(b,actor,censusFinish))
        actor.rewardCensusGenerated=true;
      break;
    case 'censusSeal': {
      const name=unit.lastRewardCardName;
      if(!name)break;
      unit.rewardSeals=(unit.rewardSeals||[]).filter(seal=>seal.name!==name&&seal.round>=b.round);
      unit.rewardSeals.push({name,round:b.round+1});
      gameLog(b,unit.name+' · '+name+' 다음 라운드 봉인');
      break;
    }
    case 'censusPower': {
      const names=new Set(Object.values(b.units).flatMap(entry=>entry.rewardCardNames||[])).size;
      const dice=3+[6,9,12].filter(threshold=>names>=threshold).length;
      ctx.card={...ctx.card,power:dice+'d8+6'};
      break;
    }
    case 'censusErase': {
      gameRemoveShield(unit,unit.shield);
      const amount=(unit.rewardSeals||[]).filter(seal=>seal.round>=b.round).length*2;
      if(amount)unit.rewardCensusCost={round:b.round+1,amount};
      break;
    }
    case 'holdDoor': {
      const injured=unit.hp*2<=unit.maxHp;
      gameGainShield(b,unit,injured?24:16);
      if(injured&&!unit.enemy)gameDraw(unit,1,b);
      break;
    }
    case 'dropShield':
      gameRemoveShield(unit,unit.shield);
      break;
    case 'dissolve': {
      gameRemoveShield(unit,unit.shield);
      const already=gameRewardCardInPlay(b,actor,dissolveFinish.id);
      gameFieldGrant(b,unit,'용해',already?3:2,actor);
      if(!already)gameGiveRewardCard(b,actor,dissolveFinish);
      break;
    }
    case 'digest': {
      const dissolved=unit.stacks['용해']||0;
      const entries=Object.entries(unit.stacks).filter(([,count])=>count>0);
      ctx.rewardDigested=entries.reduce((total,[tag,count])=>{
        gameTakeStacks(unit,tag,count);
        return total+count;
      },0);
      if(ctx.rewardDigested){
        gameDamage(b,unit,ctx.rewardDigested*6,actor,false,false,true,{kind:'card'});
        gameHeal(b,actor,ctx.rewardDigested*3);
      }
      if(dissolved>=5){
        gameDamage(b,unit,Math.floor(unit.maxHp*0.2),actor,false,false,true,{kind:'card'});
        ctx.destination='deckTop';
      }
      break;
    }
    case 'reflux':
      if((ctx.rewardDigested||0)<=2)gameFieldGrant(b,actor,'용해',2,actor);
      break;
  }
}
const trainShopCards=[
  {...gamePreset('shopWayfarerLantern','갈 곳 잃은 등불','0','0','normal','self',[
    gameEffect('use','shield',12,'self'),gameEffect('use','mind',4,'self'),
    {...gameEffect('use','draw',1,'self'),condition:'lowMind',threshold:25}
  ],8,false),concept:true,notes:'보호막 12와 정신력 4를 얻습니다. 효과 처리 시 정신력이 25 이하라면 카드 1장을 뽑습니다.',flavor:'가로등이 꺼져도, 누가 돌아오는 길 하나는 남겨 둔다.'},
  {...gamePreset('shopRainCalendar','비가 들지 않는 달력','1d6+5','1~3','normal',1,[
    gameEffect('hit','drain',5),gameEffect('hit','nextSlow',1)
  ],10),concept:true,notes:'적중 시 정신력 피해 5를 주고 다음 턴 이동력을 1 줄입니다.',flavor:'젖지 않은 날짜에만 돌아오지 못한 사람의 이름을 적는다.'}
];
const trainShop={
  lantern:{name:trainShopCards[0].name,type:'개념구 카드',cost:35,card:trainShopCards[0].id,description:trainShopCards[0].notes},
  calendar:{name:trainShopCards[1].name,type:'개념구 카드',cost:40,card:trainShopCards[1].id,description:trainShopCards[1].notes},
  permit:{name:'덱 수정권',type:'소모품',cost:15,description:'전투 밖에서 GM 승인으로 덱 구성을 1회 변경합니다.'},
  brooch:{name:'접힌 책등 브로치',type:'개념 도구',cost:25,description:'전투 시작 시 자신에게 보호막 8.',effect:gameEffect('battleStart','shield',8,'self')},
  needle:{name:'되돌아오는 바늘',type:'개념 도구',cost:30,description:'전투 시작 시 자신의 정신력 6 회복.',effect:gameEffect('battleStart','mind',6,'self')}
};
const gameUnlockedCards=profile=>[
  ...Object.entries(conceptOrbCards).filter(([orb,card])=>profile?.orbs?.includes(orb)&&!gameCatalogue.includes(card))
    .map(([,card])=>card),
  ...trainShopCards.filter(card=>profile?.shopCards?.includes(card.id)),
  ...(profile?.grantedCards||[]).map(card=>conceptRewardCards.find(reward=>reward.id===card.id)||card)
];
function gameTrainReady(state){
  return !gameActive(state.battle)&&!!state.campaign?.checkpoints.length&&
    !gameIsPaper(state.battle);
}
function gameTrainShopView(state,actor,manager){
  const party=state.campaign?.party||[];
  const expenses=state.trainWallets?.[actor];
  const requests=Object.values(state.trainDeckRequests||{});
  return {ready:gameTrainReady(state)&&party.some(unit=>unit.id===actor),balance:expenses?.balance||0,permits:expenses?.permits||0,
    locked:party.some(unit=>unit.id===actor),items:Object.entries(trainShop).map(([id,{effect,...item}])=>({id,...item,
      bought:item.card?state.profiles[actor]?.shopCards?.includes(item.card)===true:effect?expenses?.tools?.includes(id)===true:false})),
    requests:requests.filter(entry=>manager||entry.actor===actor).map(({cards,...entry})=>entry),
    draft:requests.find(entry=>entry.actor===actor)?.cards};
}
function gameTrainWallet(state,actor){
  return (state.trainWallets??={})[actor]??={balance:0,permits:0,tools:[]};
}
function gameDeliverShopItem(profile,wallet,id,quantity=1){
  const item=trainShop[id];
  if(item.card){
    const cards=profile.shopCards??=[];
    if(gameUnlockedCards(profile).some(card=>card.id===item.card))gameFail('이미 보유한 개념구 카드예요.');
    cards.push(item.card);
  }else if(item.effect){
    if(wallet.tools.includes(id))gameFail('이미 보유한 개념 도구예요.');
    const tools=profile.conceptTools??=[];
    if(tools.length>=maxConceptTools)gameFail('개념 도구 보관함에 빈자리가 필요해요.');
    tools.push(gamePassive({name:item.name,notes:item.description,effects:[item.effect],enabled:false}));
    wallet.tools.push(id);
  }else wallet.permits+=quantity;
}
function gameCanSeeStoryBlock(block){
  return !!block&&block.label!=='GM 메모'&&block.label!=='정리됨';
}
function gamePublishedStory(state){
  return (state.publishedStory||[]).flatMap(entry=>{
    const source=gameSessionScenes.find(section=>section.scene===entry.scene);
    if(!source)return [];
    const blocks=source.blocks.filter((block,index)=>entry.blocks.includes(index)&&gameCanSeeStoryBlock(block))
      .map(block=>entry.title?{label:gameMaskStoryText(source,block.label),text:gameMaskStoryText(source,block.text)}:block);
    return blocks.length?[{heading:entry.title||source.heading,blocks}]:[];
  });
}
function gamePublishStory(state,scene,index){
  const source=gameSessionScenes.find(section=>section.scene===scene);
  if(!source||!gameCanSeeStoryBlock(source.blocks[index]))return false;
  const published=state.publishedStory??=[];
  let entry=published.find(section=>section.scene===scene);
  if(!entry){entry={scene,blocks:[]};published.push(entry);}
  if(!entry.blocks.includes(index))entry.blocks.push(index);
  return true;
}
function gameTrainDeck(state,ids,owned){
  const banned=gameLostCardNames(state.campaign);
  const cards=gameValidateDeck(ids,owned,banned);
  if(cards.some(card=>banned.has(gameCardNameKey(card.name))))gameFail('회귀로 소실된 이름의 카드는 넣을 수 없어요.');
  return cards;
}
const firstStop={
  id:'stop01',name:'불 꺼진 제6국 외곽 막다른 골목',foe:'어두운 곳에서 더욱 빛나는',hp:225,start:22,
  walls:[2,12,18,27,7,15,23,31,39],zones:[13,22,14,21,29,30],tags:['제6국 외곽','제8국 외곽'],
  deck:['stopEye','stopEye','stopHand','stopHand','stopSilence','stopSilence','stopTeleport','stopRattle'],
  orb:'orbDarkHalo'
};
const collectorStop={
  id:'collector01',name:'야간 전당포 거리 · 잿빛 세관 창고',foe:'외상 장부의 수금원',hp:340,start:22,
  walls:[11,13,27,29],zones:[],tags:['제6국 외곽'],
  deck:['collectReceipt','collectReceipt','collectAbacus','collectOverdue','collectAbacus','collectOverdue','collectCollateral','collectLump'],
  orb:'orbCollectorSeal'
};
const judgeStop={
  id:'judge01',name:'법원 지하 보관고 · 수평을 찾지 못한 천칭',foe:'눈 먼 심판자',hp:560,start:22,
  walls:[10,14,26,30],zones:[],tags:['제4국 아이젠베르크'],
  deck:['judgeRead','judgeAxe','judgeScales','judgeRead','judgeAxe','judgeNail','judgeScales','judgeVerdict'],
  orb:'orbJudgeWeight'
};
const railStop={
  id:'railguard01',name:'선로변 검문소 · 신호가 끊긴 폐선로',foe:'선로 보안반 지휘관',hp:220,start:20,
  walls:[9,13,27],zones:[],tags:['제6국 외곽'],deck:[],
  squad:[
    {id:'enemy',key:'leader',name:'선로 보안반 지휘관',hp:220,pos:20,deck:['railBlock','railReturn','railBlock','railSignal']},
    {id:'railShield',key:'shield',name:'선로 보안반 방패병',hp:200,pos:12,deck:['railWall','railBash','railBash']},
    {id:'railSniper',key:'sniper',name:'선로 보안반 저격수',hp:150,pos:30,deck:['railScope','railPierce','railPierce']}
  ]
};

const brightStop={
  id:'blight01',name:'제8국 외곽 · 빛이 남은 광장',foe:'밝은 곳에서 더더욱 빛나는',
  hp:666,start:22,walls:[10,14,26,30],zones:[],tags:['제8국 외곽'],
  deck:['blissBless','blissPalm','blissHug','blissWhisper','blissPalm','blissHug','blissBless','blissSun']
};
const brightLight='황홀한 빛';
const gameIsBright=b=>b.encounter?.id===brightStop.id;
const brightPassengers=b=>Object.values(b.units).filter(unit=>!unit.enemy&&gameAlive(unit));
const brightScripted=new Set(['blissBless','blissWhisper','blissSun','blissHymn']);
const brightCards=Object.fromEntries([
  ['blissBless','축복 · 거짓된 행복감','0','0~3'],
  ['blissPalm','눈부신 손바닥','2d8+7','1~3'],
  ['blissHug','유리 같은 포옹','3d6+6','1'],
  ['blissWhisper','가려진 어둠의 속삭임','0','0'],
  ['blissSun','거짓 태양의 강림','3d10+10','0'],
  ['blissVerdict','거짓 광휘의 심판','4d10+14','1~3'],
  ['blissCondemn','파멸자의 규탄','3d10+12','1~4'],
  ['blissCrush','부서진 후광의 압살','4d8+12','1~2'],
  ['blissHymn','절망의 찬가','3d12+10','0'],
  ['blissRush','황홀한 돌진','3d8+10','1~2'],
  ['blissBarrage','빛에 물든 맹공','3d6+8','1~2'],
  ['blissWall','찬란한 방벽','2d8+6','1~2'],
  ['blissCall','구원자의 부름','2d10+8','2~4']
].map(([id,name,power,range])=>[id,{
  ...gamePreset(id,name,power,range,'normal',1,bossCardBlocks[id]||[]),
  ...(['blissBarrage','blissCrush'].includes(id)?{hitPowers:[power,power]}:{}),
  unredirectable:['blissBless','blissBarrage','blissCondemn'].includes(id)
}]));

const brightSecond=['blissVerdict','blissCondemn','blissCrush','blissVerdict','blissCondemn','blissHymn'];
function gameBrightReturnPardon(b,holder){
  if(holder.auxHand?.includes(darkForgive.id))return;
  for(const zone of ['deck','grave','exile']){
    const index=holder[zone].indexOf(darkForgive.id);
    if(index!==-1){holder[zone].splice(index,1);break;}
  }
  gamePlaceCards(b,holder,'hand',[darkForgive.id]);
}
function gameBrightTransition(b){
  const e=b.encounter,holder=b.units[e.holder],enemy=b.units.enemy;
  const free=brightPassengers(b).filter(unit=>unit.id!=='conceptDawn'&&!unit.collapsed);
  if(e.stage===1&&free.length===1&&free[0]===holder){
    const {x,y}=gridPoint(holder.pos);
    const dx=Math.sign(gridPoint(enemy.pos).x-x)||1;
    const pos=[[x-dx,y],[x,y-1],[x,y+1],[x+dx,y]].map(([col,row])=>gridIndex(col,row))
      .find(tile=>gridValid(tile)&&!b.walls.includes(tile)&&!Object.values(b.units).some(unit=>gameAlive(unit)&&unit.pos===tile));
    if(pos===undefined)return;
    const dawn=gameUnit('conceptDawn','어두운 곳에서 더욱 빛나는',pos,[],true);
    Object.assign(dawn,{hp:1225,maxHp:1225,conceptEntity:true});
    b.units[dawn.id]=dawn;
    e.stage=2;
    e.stageRound=b.round;
    b.foeDeck={cards:[...brightSecond],index:0};
    holder.library.conceptForgive={...darkForgive,cost:0,freeAction:true,
      effects:[...darkForgive.effects,{...gameEffect('hit','bright:absolve',1),publicLabel:'세뇌 해제 · 정신력 25 회복'}]};
    gameBrightReturnPardon(b,holder);
    gameLog(b,dawn.name+' · 승객의 뒤에 강림');
    gameJudgmentActivation(b,dawn,{name:'승객의 뒤에 강림',notes:'어두운 곳 개념체가 승객을 지키기 위해 나타납니다.',target:'self'},[holder],true);
  }
  if(e.stage===2&&b.round>e.stageRound&&gameAlive(b.units.conceptDawn)&&
      !brightPassengers(b).some(unit=>unit.brainwashed)){
    const dawn=b.units.conceptDawn;
    dawn.hp=0;
    gameObserveUnitEvent(b,dawn,'Died');
    e.stage=3;
    holder.library.conceptForgive={...darkForgive,cost:0,freeAction:true,name:'사면 · 거짓을 삼키는 밤',power:'666',
      range:'0~4',targetSide:'any',effects:[...darkForgive.effects,
        {...gameEffect('hit','bright:final',1),publicLabel:'거짓된 빛을 지정하면 모든 적에게 방어막 관통 고정 피해 666'}]};
    gameBrightReturnPardon(b,holder);
    gameLog(b,'최후의 광휘 · 어둠이 공격을 대신 맞고 사면이 변했습니다.');
    gameJudgmentActivation(b,dawn,{name:'최후의 광휘',notes:'어둠이 공격을 대신 맞고 사면이 변합니다.',target:'self'},[holder],true);
  }
}
const attackerIsBrightFoe=(b,unit)=>unit===b.units.enemy||!!unit.brainwashed;
function gameBrightSafe(b,unit){
  return gameIsBright(b)&&(unit.id==='conceptDawn'||b.encounter.holder===unit.id&&
    (b.encounter.stage===1||gameAlive(b.units.conceptDawn)));
}
function gameBrightLight(b,unit){
  if(gameBrightSafe(b,unit)||unit.collapsed||!gameAlive(unit))return;
  unit.stacks[brightLight]=Math.min(5,(unit.stacks[brightLight]||0)+1);
  if(unit.stacks[brightLight]!==5)return;
  unit.brainwashed=true;
  unit.collapsed=true;
  unit.mind=0;
  unit.controlledIndex=0;
  delete b.plans?.[unit.id];
  gameLog(b,unit.name+' · 황홀한 빛 5 · 세뇌');
}
function gameBrightIntent(b,enemy,victim){
  const deck=b.foeDeck,controlled=brightPassengers(b).filter(unit=>unit.brainwashed);
  for(let i=0;i<deck.cards.length;i++){
    const id=deck.cards[deck.index];
    const card=enemy.library[id]||brightCards[id];
    deck.index=(deck.index+1)%deck.cards.length;
    const target=card.id==='blissBless'?controlled.find(unit=>gameReach(b,card,enemy,unit)):victim;
    if(!target||card.id==='blissSun'&&controlled.length<2)continue;
    return {target:target.id,card,reachable:!brightScripted.has(card.id)};
  }
  return {target:victim.id,card:firstStopCards.stopWait,reachable:false};
}
function gameBrightShieldBreak(b,unit,actor){
  if(gameIsBright(b)&&actor===b.units.enemy&&unit.stacks[brightLight])
    gameMentalDamage(b,unit,unit.stacks[brightLight]*6,actor,{kind:'other'});
}
function gameBrightHit(b,ctx,unit,id){
  const actor=ctx.actor;
  switch(id){
    case 'absolve':
      if(!unit.brainwashed)break;
      delete unit.brainwashed;
      unit.collapsed=false;
      unit.blockedRounds=1;
      gameClearCrisis(b,unit);
      gameMental(b,unit,25,true);
      if(unit!==actor)gameMental(b,actor,25,true);
      const dawn=b.units.conceptDawn;
      const light=unit.stacks[brightLight]||0;
      if(gameAlive(dawn)&&light){
        dawn.stacks[brightLight]=(dawn.stacks[brightLight]||0)+light;
        gameLog(b,dawn.name+' · '+unit.name+'의 황홀한 빛 '+light+' 대속');
      }
      gameWriteStacks(unit,brightLight,[]);
      for(const ally of brightPassengers(b))if(!ally.brainwashed&&ally.stacks[brightLight]>0)ally.stacks[brightLight]--;
      b.units.enemy.blockedRounds=Math.max(b.units.enemy.blockedRounds||0,1);
      b.units.enemy.nextBlockedRounds=Math.max(b.units.enemy.nextBlockedRounds||0,1);
      gameLog(b,unit.name+' · 사면으로 세뇌 해제');
      break;
    case 'final':
      if(unit!==b.units.enemy)break;
      for(const foe of Object.values(b.units).filter(target=>target.enemy&&gameAlive(target))){
        while(gameAlive(foe))gameDamage(b,foe,666,actor,true,false,true,{kind:'card'});
      }
      b.outcome={kind:'swallowed',tier:'puzzleSolved',orb:'orbColdLamp'};
      break;

  }
}
function gameBrightResolve(b){
  const enemy=b.units.enemy,card=b.intent.card,party=brightPassengers(b);
  const controlled=party.filter(unit=>unit.brainwashed);
  if(gameAlive(enemy)&&gameActionsLeft(enemy)>0&&brightScripted.has(card.id)){
    if(card.id==='blissBless'){
      const target=b.units[b.intent.target];
      if(gameAlive(target)&&gameReach(b,card,enemy,target)){
        gameLog(b,card.name+' → '+target.name);
        gameJudgmentActivation(b,enemy,card,[target]);
        gameTriggers(b,gameContext(enemy,card,[target]),'use',target);
      }
    }else if(card.id==='blissWhisper'){
      gameLog(b,card.name);
      gameJudgmentActivation(b,enemy,card,party);
      gameTriggers(b,gameContext(enemy,card,party),'use',party[0]);
    }else{
      const roll=gameRollPower(card.power);
      const power=roll.faces.reduce((total,value)=>total+value,roll.bonus);
      gameLog(b,card.name);
      const ctx=gameContext(enemy,card,party);
      ctx.judgment={hits:[gameJudgmentDice(roll)],powers:[power],total:power};
      gameJudgment(b,'action',ctx,null,[{ours:power,left:ctx.judgment}],'action');
      for(const unit of party){
        const dealt=gameDamage(b,unit,power,enemy,false,true,false,{kind:'strike'});
        gameRecordJudgmentHit(ctx,unit,power,dealt);
        if(gameAlive(unit))gameTriggerHit(b,ctx,unit);
      }
      gameTriggers(b,ctx,'use',party[0]);
    }
  }
  const deck=['blissRush','blissBarrage','blissWall','blissCall','blissRush','blissBarrage'];
  for(const actor of controlled.filter(unit=>gameAlive(unit)&&gameActionsLeft(unit)>0)){
    const target=party.filter(unit=>gameAlive(unit)&&!unit.brainwashed&&!unit.collapsed)
      .sort((left,right)=>gameDistance(actor,left)-gameDistance(actor,right))[0];
    if(!target)break;
    const move={...brightCards[deck[actor.controlledIndex++%deck.length]],allyAttack:'ally'};
    if(!gameReach(b,move,actor,target)&&!actor.rooted)gameMove(b,actor,target.pos,b.encounter.stage===1?4:2,true);
    if(!gameReach(b,move,actor,target))continue;
    const buff=b.encounter.stage===1;
    for(let i=0;i<(buff?2:1)&&gameAlive(target)&&gameAlive(actor);i++){
      const ctx=gameEnemyAction(b,actor,target,move);
      ctx.mod=(buff?5:0)+(actor.controlledPower||0);
      gameUnopposedAttack(b,ctx);
    }
  }
}
const conceptEncounterSpecs=[
  ["commute01","야간 당직실 앞 복도","출근 확인반",320,"commuteAsk commuteAsk commuteWatch commuteWatch commuteLedger commuteHeel commuteHeel commuteClose",["지연","근무 증명"]],
  ["guest01","국경 외곽 공동주택 · 식탁이 남은 거실","언제나 초대받는 사람",340,"guestSeat guestSeat guestNote guestNote guestHabit guestHabit guestRim guestAsk",["대필","고립 추격"]],
  ["applause01","폐쇄된 공개 심사장 · 비어 있는 객석","수억 가지의 시선과 하나의 경멸",360,"clapGaze clapGaze clapStanding clapStanding clapCenter clapCover clapCover clapScorn",["수억의 박수","해방의 틈"]],
  ["maze01","증축된 폐쇄 병동 · 이음새 없는 복도","흰색 미로",450,"mazeLamp mazeLamp mazeSill mazeDust mazeSill mazeFold mazeDust mazeConverge",["이음새 없는 복도","흰 벽"]],
  ["flesh01","폐기물 처리실 · 마르지 않는 하수조","붉은 손톱의 살덩이",420,"fleshScratch fleshThread fleshNail fleshScratch fleshThread fleshNail fleshToss fleshFrenzy",["붉은 소양감","파고드는 손톱"]],
  ["scribe01","법정 기록 보관소 · 끝나지 않는 서가","되감기 속기사",560,"scribeRecord scribeRecord scribeType scribeSuture scribeType scribeCut scribeSuture scribeOver",["전장 테이프","테이프 엉킴"]],
  ["census01","제8국 방벽 너머 · 이름이 빠진 마을","마모된 이름의 호적부",580,"censusLine censusLine censusWeight censusWeight censusBlank censusCross",["호적 말소","기록 과부하"]],
  ["artist01","제8국 외곽 · 구덩이 바닥","예술가",620,"pitKnife pitKnife pitBucket pitBucket pitTwotone pitTwotone pitApron pitMasterpiece",["최다 색 오라","미완의 걸작"]],
  ["decomposer01","제8국 외곽 · 구덩이 바닥","세계의 분해자",620,"pitDrag pitDrag pitSpray pitSpray pitSwallow pitSwallow pitWave pitReflux",["무정형 외피","부식의 여정","포만감"]]
];
const conceptEncounterPresets=Object.fromEntries(conceptEncounterSpecs.map(([id,name,foe,hp,deck,passives])=>{
  const pit=id==='artist01'||id==='decomposer01';
  const census=id==='census01';
  const walls=pit?[10,13,26,29]:census?[3,4,35,36]:[11,27];
  const zones=pit?[11,12,18,19,20,21,27,28]:census?Array.from({length:40},(_,pos)=>pos)
    .filter(pos=>{const {x,y}=gridPoint(pos);return Math.max(Math.abs(x-3),Math.abs(y-2))<=2&&!(Math.abs(x-3)===2&&Math.abs(y-2)===2);}):[];
  return [id,{id,name,foe,hp,deck:deck.split(' '),passives,walls,zones,start:pit?20:census?19:22,
    conceptEncounter:true,pit,legendary:pit||census||id==='scribe01',tags:['제8국 외곽']}];
}));
const conceptEncounterCards=Object.fromEntries([
  ['commuteAsk','출근 중이십니까?','1d6+4','1~4'],
  ['commuteWatch','회중시계 열기','2d6+6','1~3'],
  ['commuteLedger','출근 대장 기입 · 지연','2d8+6','1~2'],
  ['commuteHeel','구두 뒤축의 재촉','2d6+5','1'],
  ['commuteClose','회중시계 닫기 · 업무 복귀','1d4+2','1'],
  ['guestSeat','초대받지 않은 착석','2d6+5','1~3'],
  ['guestNote','수첩에 받아 적기','2d6+4','1~3'],
  ['guestHabit','익숙한 버릇 지우기','2d8+6','1~4'],
  ['guestRim','흰 테두리의 거리','1d6+4','1~2'],
  ['guestAsk','이번에는 무엇이 다릅니까','3d8+8','1~3'],
  ['clapGaze','쏟아지는 시선','2d6+6','2~4'],
  ['clapStanding','기립 박수의 감옥','2d8+5','1~3'],
  ['clapCenter','무대 중앙의 고립','2d6+7','1~2'],
  ['clapCover','눈동자 가리기','1d8+4','1'],
  ['clapScorn','단 하나의 경멸 · 해방 폭주','4d10+8','0~12'],
  ['mazeLamp','끝없는 형광등','2d6+6','1~4'],
  ['mazeSill','사라진 문턱','2d8+6','1~3'],
  ['mazeFold','복도 접기','3d8+8','2~4'],
  ['mazeDust','흰 가루 장벽','1d8+4','1~2'],
  ['mazeConverge','백색 수렴','3d10+10','0~12'],
  ['fleshScratch','젖은 살점 긁기','0','0'],
  ['fleshThread','붉은 실 전염','2d6+6','1~2'],
  ['fleshNail','자라나는 손톱 휘두르기','3d6+7','1~2'],
  ['fleshToss','살점 찢어 던지기','2d8+8','2~4'],
  ['fleshFrenzy','피의 갈망 · 폭주','4d8+10','1~2'],
  ['scribeRecord','속기 · 현장 녹음','1d6+4','1~4'],
  ['scribeSuture','테이프 되감기 · 상처 봉합','0','0'],
  ['scribeType','■■된 시관의 타건','3d6+8','1~3'],
  ['scribeCut','잘라낸 프레임','2d8+8','2~4'],
  ['scribeOver','오버테이프 · 강제 재생','4d10+10','1~3'],
  ['censusLine','호적 말소 · 사라진 줄','2d8+6','1~4'],
  ['censusWeight','이름 없는 몫','3d8+6','1~4'],
  ['censusBlank','빈칸에 남은 자리','3d8+8','1~4'],
  ['censusCross','호적부 · 마지막 말소','4d8+10','0~12'],
  ['pitKnife','팔레트 나이프 긁기','2d8+8','1~2'],
  ['pitBucket','물감 통 미끄러뜨리기','2d6+6','2~4'],
  ['pitTwotone','마젠타와 시안의 덧칠','3d6+7','1~3'],
  ['pitApron','앞치마 찢어 붓기','3d8+10','1~3'],
  ['pitMasterpiece','궁극기 · 완성된 걸작','3d8+10','0~12'],
  ['pitDrag','점액 끌기','2d6+6','1'],
  ['pitSpray','부식액 흩뿌리기','2d6+5','1~3'],
  ['pitSwallow','반죽 집어삼키기','3d6+7','2~3'],
  ['pitWave','고농도 소화 파동','4d8+10','1~2'],
  ['pitReflux','임계 역류 · 과부하','5d6+12','1~2'],
  ['pitHalt','비상 정지','2d8+8','0~12'],
  ['pitPowerCut','동력 차단','0','0'],
  ['pitMobBite','구덩이의 잡개념물 · 물어뜯기','1d6+4','1']
].map(([id,name,power,range])=>{
  const area=['mazeConverge','censusCross','pitMasterpiece'].includes(id);
  const support=['scribeSuture','fleshScratch','pitPowerCut'].includes(id);
  return [id,{...gamePreset(id,name,power,range,'normal',area?'area':1,bossCardBlocks[id]||[],0,!support),support,boardReach:area||support||id==='pitHalt',
    ...(id==='pitBucket'?{straightLine:true}:{}),
    ...(id==='pitKnife'||id==='pitSpray'?{target:'splash',splash:{range:'0',rangeShape:{kind:'rectangle',x:1,y:1}}}:{}),
    ...(['fleshNail','pitSwallow','pitTwotone'].includes(id)?{hitPowers:[power,power]}:{}),
    unredirectable:['commuteLedger','guestAsk','clapCenter','mazeFold','fleshToss','scribeCut','pitApron','pitSwallow','pitHalt'].includes(id)}];
}));
const pitMasterpieceWarmup={...gamePreset('pitMasterpieceWarmup','미완의 걸작 · 예열','0','0','normal','self',
  bossCardBlocks.pitMasterpieceWarmup,0,false),boardReach:true,support:true};
const paperMaskStop={id:'paperMask01',name:'4막 · 시스템 파괴전',foe:'페이퍼 마스크',hp:1,start:22,
  walls:[],zones:[],tags:['전 구역'],deck:['paperPressure']};
const paperPressure=gamePreset('paperPressure','회수의 압력','0','0~12','normal',1,bossCardBlocks.paperPressure,0,true);
const gameIsPaper=b=>b?.encounter?.id==='paperMask01';
const paperScreenNames=['battle','character','cards','dialogue'];
const paperOrigins={pioneer:0,settle:2,grind:3,collapse:5};
const paperAdjustments={virtue:-1,note:-1,echo:-2};
function gamePaperBegin(b,origin,now=Date.now()){
  b.units.enemy.library={paperPressure};
  b.units.enemy.configuredDeck=['paperPressure'];
  b.units.enemy.passives=[{id:'paperRules',name:'시스템 파괴',notes:'전투를 바라보는 통로를 부순다.',effects:[]}];
  b.paper={id:gameId(),gauge:paperOrigins[origin]??0,nextEvent:0,events:[],players:{},
    intel:{open:{},dwell:0,total:0,ratio:0,sealed:false},chat:{count:0,stage:0},activityAt:now};
}
function gamePaperEvent(b,kind,payload={},actor=null){
  const p=b.paper;
  p.events.push({seq:++p.nextEvent,kind,payload,actor,round:b.round});
  if(p.events.length>48)p.events.shift();
}
function gamePaperGauge(b,delta,label){
  const p=b.paper;
  p.gauge=bounded(p.gauge+delta,0,10);
  gameLog(b,label+' · 공명 '+p.gauge+'/10');
}
function gamePaperFinish(b){
  b.phase='finished';
  b.result='전원 흡수';
  b.outcome={kind:'absorbed',tier:'none',orb:null,cleared:true};
  gamePaperEvent(b,'absorb',{gauge:b.paper.gauge});
  gameJudgmentActivation(b,b.units.enemy,{name:'종이의 안쪽으로',notes:'페이퍼 마스크가 승객을 흡수합니다.',target:'area'},Object.values(b.units).filter(unit=>!unit.enemy),true);
  gameLog(b,'종이의 안쪽으로 · 전원이 흡수되었습니다.');
}
function gamePaperNext(b){
  const p=b.paper;
  if(p.gauge>=10||b.round>3){gamePaperFinish(b);return;}
  const party=Object.values(b.units).filter(unit=>!unit.enemy&&gameAlive(unit));
  if(!party.length){gamePaperFinish(b);return;}
  p.activityAt=Date.now();p.warned=false;
  p.chat={count:0,stage:0};
  b.plans={};
  b.phase='planning';
  if(b.round===1){
    const opening=party.map(unit=>[unit,[...unit.hand]]);
    for(const [unit,ids] of opening)gameCardZoneEvents(b,unit,ids,'cardDrawn');
  }else{
    for(const unit of party)gameDraw(unit,Math.max(0,(unit.combat?.handSize??handTarget)-unit.hand.length),b);
    const ctx=gameContext(b.units.enemy,paperPressure,party);
    gameTriggers(b,ctx,'turnStart');
    gameJudgmentActivation(b,b.units.enemy,{...paperPressure,
      notes:'페이퍼 마스크가 승객의 손패를 찢습니다.'},ctx.tornHands||[],true);
  }
  b.intent={target:party[0].id,card:paperPressure,reachable:true};
  gameDeckEffects(b,'turnStart');
}
function gameBreakCard(b,unit,{canBreakUnstoppable=false,prefer='power'}={}){
  const candidates=unit.hand.map((id,index)=>({id,index,card:unit.library[id]}))
    .filter(({card})=>card&&!card.temporary&&!card.generated&&(canBreakUnstoppable||!card.unstoppable));
  candidates.sort((a,c)=>(prefer==='unstoppable'?Number(c.card.unstoppable)-Number(a.card.unstoppable):0)||
    gameExpectedPower(c.card,unit)-gameExpectedPower(a.card,unit)||a.index-c.index);
  const chosen=candidates[0];
  if(!chosen){if(gameIsPaper(b))gamePaperEvent(b,'cardTear',{none:true},unit.id);return null;}
  gameSpliceHand(unit,chosen.index,1);
  if(gameIsPaper(b)){
    (unit.paperExiled??=[]).push(chosen.id);
    gameCardMove(b,unit,'hand','exile',[chosen.id]);
    gameCardZoneEvents(b,unit,[chosen.id],'toExile');
  }else gamePlaceCards(b,unit,'exile',[chosen.id],false,undefined,'hand');
  (b.brokenCards??=[]).push({unit:unit.id,cardId:chosen.id,name:chosen.card.name,round:b.round});
  if(gameIsPaper(b))gamePaperEvent(b,'cardTear',{name:chosen.card.name},unit.id);
  return chosen.card;
}
function gamePaperUi(b,actor,input,now=Date.now()){
  const p=b.paper;
  if(p.paused)return;
  const slot=p.players[actor]??={screen:'battle',away:0,strikes:0,beat:now};
  const gap=bounded(now-slot.beat,0,10000);
  if(slot.screen!=='battle')slot.away+=gap;
  slot.beat=now;
  if(paperScreenNames.includes(input.screen)){
    if(input.screen==='battle'){slot.away=0;delete slot.forceAt;}
    slot.screen=input.screen;
  }
  if(slot.screen!=='battle'&&!slot.forceAt&&slot.away>=(slot.strikes?12000:20000)){
    const first=!slot.strikes++;
    slot.forceAt=first?now+3000:now;
    if(first)gamePaperEvent(b,'screenTear',{},actor);
  }
  if(slot.forceAt&&now>=slot.forceAt){
    delete slot.forceAt;
    slot.screen='battle';slot.away=0;
    gamePaperEvent(b,'forceBattle',{},actor);
  }
  const intel=p.intel;
  if(!intel.sealed){
    const previous=intel.beat??now;
    const before=Object.values(intel.open).some(time=>previous-time<=10000);
    const elapsed=bounded(now-previous,0,10000);
    if(before&&elapsed>=500){intel.dwell+=elapsed;intel.total+=elapsed;}
    else if(!before){
      intel.dwell=0;intel.total=Math.max(0,intel.total-elapsed/2);
    }
    intel.beat=now;
    if(input.intel===true)intel.open[actor]=now;
    else if(input.intel===false)delete intel.open[actor];
    for(const [id,time] of Object.entries(intel.open))if(now-time>10000)delete intel.open[id];
    const ratio=bounded(Math.round(Math.max(intel.total/25000,intel.dwell/15000)*100),0,100);
    const stage=Math.floor(ratio/25),oldStage=Math.floor(intel.ratio/25);
    intel.ratio=ratio;
    if(ratio>=100){
      intel.sealed=true;intel.open={};
      gamePaperEvent(b,'intelBreak',{text:'전투에 집중하지?'});
    }else if(stage!==oldStage)gamePaperEvent(b,'intelWarp',{stage});
  }
  if(input.activity===true&&now-p.activityAt>=2000){p.activityAt=now;p.warned=false;}
}
function gamePaperChat(b,now){
  const p=b.paper,chat=p.chat;
  if(chat.locked)return false;
  if(now-(chat.started??0)>=60000)Object.assign(chat,{started:now,count:0,stage:0});
  chat.count++;
  if(chat.count===6){chat.stage=1;gamePaperEvent(b,'chatCrack',{stage:1});}
  if(chat.count===(b.round===3?10:8)){chat.stage=2;chat.locked=true;gamePaperEvent(b,'chatLock',{});}
  return true;
}
function gamePaperForce(b,members,now){
  const p=b.paper;
  if(p.paused||b.resolving)return false;
  const awaiting=gameAwaiting(b,members);
  if(!awaiting.length)return false;
  const elapsed=now-p.activityAt;
  if(elapsed>=90000){
    for(const unit of awaiting)b.plans[unit.id]={pos:unit.pos,cards:[],targets:[],clash:false};
    (b.forcedRounds??=[]).push(b.round);
    gamePaperEvent(b,'forceRound',{units:awaiting.map(unit=>unit.id)});
    gameResolve(b,members);
    return true;
  }
  if(elapsed>=60000&&!p.warned){p.warned=true;gamePaperEvent(b,'idleWarn',{});}
  return false;
}
function gamePaperIntelView(b,detail){
  const intel=b.paper.intel;
  if(intel.sealed)return null;
  const mask=text=>Array.from(String(text),(char,index)=>/\s/.test(char)?char:'■▓▒?!#@'[(index*7+char.codePointAt(0))%7]).join('');
  if(intel.ratio>=25)detail.displayName=mask(b.units.enemy.name);
  if(intel.ratio>=50&&detail.stats)detail.stats=Object.fromEntries(Object.entries(detail.stats).map(([key,value])=>[key,mask(value)]));
  if(intel.ratio>=75){
    detail.passives=(detail.passives||[]).map(passive=>({id:passive.id,name:passive.name,notes:mask(passive.notes||'문면 손상'),effects:[]}));
    detail.actions=[];
  }
  return detail;
}
function gamePaperView(b,actor){
  const p=b.paper;
  return {id:p.id,gauge:p.gauge,max:10,rounds:3,paused:!!p.paused,intelSealed:p.intel.sealed,
    intelStage:Math.floor(p.intel.ratio/25),chatStage:p.chat.stage,chatLocked:!!p.chat.locked,
    events:p.events.filter(event=>!event.actor||event.actor===actor)};
}
function gamePaperRebase(b){
  if(!gameIsPaper(b))return;
  const now=Date.now();
  if(!b.paper){gamePaperBegin(b,'pioneer',now);return;}
  b.paper.activityAt=now+5000;
  b.paper.warned=false;
  b.paper.intel.open={};
  b.paper.intel.beat=now;
  for(const slot of Object.values(b.paper.players)){slot.beat=now;if(slot.forceAt)slot.forceAt=now+3000;}
}
const survivalStop={id:'survival01',name:'3막 · 종착역 「존속」',foe:'존속',hp:900,start:22,
  walls:[],zones:[],tags:['전 구역'],deck:['survivalQuiet']};
const survivalQuiet=gamePreset('survivalQuiet','못은 아직 뽑히지 않았다','0','0~12','normal',1,bossCardBlocks.survivalQuiet,0,false);
const survivalWave=gamePreset('survivalWave','종말의 파도','0','0~12','normal','area',bossCardBlocks.survivalWave,0,false);
const gameIsSurvival=b=>b?.encounter?.id==='survival01';
function gameSurvivalBegin(b){
  const foe=b.units.enemy;
  foe.library={survivalQuiet,survivalWave};
  foe.configuredDeck=['survivalQuiet','survivalWave'];
  foe.immovable=true;
  b.survival={stage:1,since:1,presented:[]};
}
function gameSurvivalFinish(b,kind){
  b.phase='finished';
  b.result=kind==='survivalLost'?'패배':'승리';
  b.outcome={kind,tier:kind==='survivalTalk'?'puzzleSolved':'none',orb:kind==='survivalTalk'?'orbSurvivalNail':null};
  gameLog(b,{survivalTalk:'존속은 못을 놓아주었습니다.',survivalBreak:'못이 뽑혔습니다. 세계가 삐걱거립니다.',
    survivalLost:'페이퍼 마스크가 손수 못을 뽑았습니다.'}[kind]);
}
function gameSurvivalNext(b){
  const s=b.survival,foe=b.units.enemy;
  const party=Object.values(b.units).filter(unit=>!unit.enemy&&gameAlive(unit)&&!unit.collapsed);
  if(!gameAlive(foe)){gameSurvivalFinish(b,'survivalBreak');return;}
  if(!party.length){gameSurvivalFinish(b,'survivalLost');return;}
  if(s.talk){gameSurvivalFinish(b,'survivalTalk');return;}
  const stage=s.stage===1&&(s.presented.length||foe.hp<=600)?2:
    s.stage===2&&(s.presented.length>=3||foe.hp<=300)?3:s.stage;
  if(stage!==s.stage){
    s.stage=stage;s.since=b.round;
    if(stage===2)foe.hp=Math.min(foe.hp,600);
    if(stage===3)foe.hp=Math.min(foe.hp,300);
    gameLog(b,stage===2?'존속 · ……왜 아직 서 있지.':'존속 · 나는 못이다. 뽑지 마라.');
  }
  const wave=stage===2&&(b.round-s.since+1)%2===0;
  b.intent={target:party[0].id,card:wave?survivalWave:survivalQuiet,reachable:false};
  b.plans={};b.phase='planning';
  if(b.round===1){
    const opening=party.map(unit=>[unit,[...unit.hand]]);
    for(const [unit,ids] of opening)gameCardZoneEvents(b,unit,ids,'cardDrawn');
  }else for(const unit of party)gameDraw(unit,Math.max(0,(unit.combat?.handSize??handTarget)-unit.hand.length),b);
  gameDeckEffects(b,'turnStart');
}
function gameSurvivalEnd(b,contexts){
  const foe=b.units.enemy,s=b.survival,party=Object.values(b.units).filter(unit=>!unit.enemy&&gameAlive(unit));
  if(!gameAlive(foe))return;
  if(s.stage===1){
    gameJudgmentActivation(b,foe,{...survivalQuiet,notes:'살아 있는 모든 승객의 정신력이 6 감소합니다.'},party);
    gameTriggers(b,gameContext(foe,survivalQuiet,party),'end',party[0]);
  }
  if(b.intent.card.id==='survivalWave'){
    gameLog(b,'존속이 손을 뻗습니다 · 종말의 파도');
    const ctx=gameContext(foe,{...survivalWave,notes:'살아 있는 모든 승객에게 체력 피해 18을 입힙니다.'},party);
    ctx.judgment={hits:[['fixed',18]],powers:[18],total:18};
    gameJudgment(b,'action',ctx,null,[{ours:18,left:ctx.judgment}],'action');
    const before=new Map(party.map(unit=>[unit,unit.hp]));
    gameTriggers(b,ctx,'end',party[0]);
    for(const unit of party)gameRecordJudgmentHit(ctx,unit,18,before.get(unit)-unit.hp);
  }else if(s.stage!==1){
    gameJudgmentActivation(b,foe,{...survivalQuiet,notes:'존속이 다음 행동을 준비합니다.'});
  }
  const attack=contexts.some(ctx=>ctx.card.target!=='self'&&ctx.card.targetSide!=='ally'&&
    !['guard','assist','counter','evade'].includes(ctx.card.role)&&(ctx.card.hitPowerExpressions?.some(Boolean)||cardHitPowers(ctx.card).some(power=>power!=='0')));
  if(s.stage===3&&s.presented.length>=3&&!attack)s.talk=true;
}
const wingedCatDummy={id:'wingedCatDummy',name:'윙드캣 인형',foe:'윙드캣 인형',hp:99999,start:22,tags:[],deck:['stopWait'],zones:[],walls:[]};
const encounterPresets={...conceptEncounterPresets,wingedCatDummy,paperMask01:paperMaskStop,survival01:survivalStop,stop01:firstStop,collector01:collectorStop,judge01:judgeStop,railguard01:railStop,blight01:brightStop};
const storyStops=[
  {default:['stop01','3.1.3']},
  {obedience:['commute01','3.2.1'],pioneer:['guest01','3.2.2']},
  {obedience:['applause01','3.3.1'],pioneer:['railguard01','3.2.3']},
  {default:['maze01','3.3.3']},
  {default:['flesh01','3.3.5']},
  {obedience:['judge01','3.4.1'],pioneer:['scribe01','3.4.2']},
  {default:['blight01','3.4.5']},
  {obedience:['guest01','3.2.2'],pioneer:['commute01','3.2.1']},
  {obedience:['railguard01','3.2.3'],pioneer:['applause01','3.3.1']},
  {obedience:['scribe01','3.4.2'],pioneer:['judge01','3.4.1']},
  {default:['collector01','3.2.4']},
  {default:['census01','3.4.6']},
  {default:['artist01','3.4.4']},
  {default:['decomposer01','3.4.4']},
  {default:['survival01','3.5.3']},
  {default:['paperMask01','3.6.3']}
];
const storyStageTitles=['첫 정류장','갈라지는 길','되돌아가는 길','이어지는 복도','물 아래의 통로',
  '남겨진 기록','그림자 없는 광장','반대편 통로','끊긴 연결로','남은 증언','결제란','빠진 이름','구덩이의 작업장','구덩이의 밑바닥','마지막 칸','찢어진 노선도'];
const storyOpenings={
  '3.1.3':{choices:[['골목을 살핀다','골목 안으로 들어서면'],['무기를 내리고 기다린다',null,'무기가 내려가자 로브가 바닥 가까이 가라앉습니다. 해골은 한 번 여러분을 보고, 한 번 가로등 밖을 봅니다. 그러고는 빛을 여러분의 발치에 멈춰 둡니다.']]},
  '3.2.1':{voice:['출근 확인반','접수 담당자'],choices:[['이름을 말하기 전에 명단을 살핀다','호명'],['서류를 내민 이유를 묻는다','대치가 길어질 때','접수 담당자']]},
  '3.2.2':{voice:['언제나 초대받는 사람','집주인'],choices:[['식탁에 다가간다','식탁에 다가가면'],['식사를 거절한다','식사를 거절하면']]},
  '3.2.3':{voice:['선로 보안반','선로를 지키는 사람들'],choices:[['폐선로를 살핀다','폐선로를 살피면'],['건널 수 있는지 묻는다','말을 걸면','반장']]},
  '3.3.1':{voice:['객석의 목소리','객석의 목소리'],choices:[['무대 끝의 심사표를 살핀다','객석의 반응'],['박수가 나는 쪽에 말을 건다',null,'박수가 한꺼번에 멎습니다. 맨 앞줄의 접힌 좌석 하나가 내려옵니다. 그 자리에서만 여러분이 방금 한 말이 아주 작게 되풀이됩니다.']]},
  '3.3.3':{choices:[['발소리를 따라간다','길이 갈라지면'],['일행을 불러 모은다',null,'복도 한쪽에서 대답이 들리고, 잠시 뒤 다른 모퉁이에서 같은 목소리가 들립니다.']]},
  '3.3.5':{choices:[['난간에서 거리를 벌린다','하수조가 출렁이면'],['배수로의 출구를 찾는다',null,'발판 아래 물길이 둘로 갈라집니다. 한쪽에서는 바람이 올라오고, 다른 쪽에서는 물을 긁는 소리가 가까워집니다. 난간에 걸린 손톱 하나가 미끄러집니다.']]},
  '3.4.1':{voice:['심판자','재판석의 목소리'],choices:[['재판석 앞으로 나아간다','누군가 앞으로 나가면'],['무슨 사실을 기록했는지 묻는다',null,'재판석 위의 손이 빈 종이 한 장을 들어 보입니다. 아직 잉크 자국은 없습니다.']]},
  '3.4.2':{voice:['속기사','서가 너머의 목소리'],choices:[['기록을 펼친다','기록을 펼치면'],['방금과 다른 대답을 한다',null,'연필 끝이 멈춥니다. 속기사는 미리 적힌 대답에 한 줄을 긋습니다. 새 종이를 꺼낸 뒤에야 여러분 쪽으로 고개를 돌립니다.']]},
  '3.4.5':{voice:['밝은 곳에서 더더욱 빛나는','빛 뒤의 목소리'],choices:[['군중 속으로 들어간다','군중 속으로'],['첫 정류장의 빛에 말을 건다',null,'첫 정류장에서 보았던 작은 빛이 이름을 들은 듯 흔들립니다. 앞에 선 인물은 하던 말을 멈추고, 처음으로 자기 뒤를 돌아봅니다.']]},
  '3.2.4':{voice:['수금원','수금원'],choices:[['저울과 장부를 조사한다',null,'수금원이 무게추를 꺼내 빈 접시 옆에 나란히 놓습니다.'],['받은 도움의 값을 묻는다',null,'그는 금액이 적히기 전의 줄을 가리킵니다.']]},
  '3.4.6':{voice:['호적부','호적부'],choices:[['긁힌 이름을 읽는다',null,'종이가 그 이름을 받을 자리를 비워 둡니다.'],['호적부를 펼쳐 둔다',null,'다음 장이 바람 없이 저절로 넘어갑니다.']]},
  '3.4.4':{choices:[['구덩이 벽의 흔적을 조사한다',null,'손을 대자 벽에 남은 자국이 승강기 바로 아래로 이어집니다.'],['승강기까지 길을 연다',null,'철망 뒤에서 도르래가 돌아가기 시작합니다.']]},
  '3.5.3':{voice:['존속 · 처음에는','운전석의 목소리'],choices:[['운전석 옆 장부를 살핀다','운전석의 유리'],['열차의 사정을 묻는다','존속 · 사정을 물으면','운전석의 목소리']]},
  '3.6.3':{voice:['페이퍼 마스크','페이퍼 마스크'],choices:[['찢어진 노선도를 살핀다','회수의 시작'],['동료에게 말을 건넨다',null,'찢어지는 소리 사이로 동료의 대답이 돌아옵니다. 천장에서 역 이름이 하나 지워집니다. 그래도 여러분이 방금 부른 이름은 객차 안에 한 번 더 울립니다.']]}
};
// Additional actions resolve the encounter through a distinct scene response without creating a battle.
const peacefulStoryChoices={
  '3.1.3':[
    ['멀리서 불빛을 향해 인사한다','해골의 빛이 웅덩이에 한 번 비칩니다. 여러분이 문 쪽으로 물러나는 동안 빛은 따라오지 않습니다.'],
    ['선로 옆으로 돌아 열차에 복귀한다','가로등의 빛이 골목 안쪽으로 향한 사이, 여러분은 건물 벽을 따라 되돌아갑니다. 문을 두드리자 안쪽에서 잠금쇠가 풀립니다.'],
    ['비어 있던 좌석의 승차권에 관해 묻는다','빈 좌석 이야기를 듣자 해골의 빛이 잠깐 약해집니다. 대답 대신 열차 문까지 이어지는 웅덩이를 하나씩 비춰 줍니다.']
  ],
  '3.2.1':[
    ['명단을 정정할 창구를 요청한다','접수 담당자는 도장을 내려놓습니다. 정정 서류를 받을 사람은 퇴근했다고 말한 뒤, 접수대 옆의 통로를 열어 줍니다.'],
    ['이름 대신 승차권을 제시한다','담당자는 표의 연방 도장에 시선을 멈춥니다. 출근부를 닫고 방문증을 내밉니다. 빈 줄은 그대로 남습니다.']
  ],
  '3.2.2':[
    ['차 한 잔을 나누고 함께 문까지 간다','주인은 빈잔부터 채웁니다. 여러분이 컵을 내려놓자 먼저 자리에서 일어나 문을 엽니다. 이번에는 배웅할 상대가 있다는 듯합니다.'],
    ['앞 손님의 신발을 챙겨 문가에 둔다','주인은 신발을 한동안 바라봅니다. 발끝을 바깥쪽으로 돌려 놓고 걸쇠를 풉니다. “이번에는 문 앞까지 같이 갈게요.”']
  ],
  '3.2.3':[
    ['끊긴 신호선을 보여 주고 안내를 부탁한다','반장은 끊어진 전선을 들어 봅니다. 잠깐 생각한 뒤 손전등을 켜 안전한 보수 통로를 가리킵니다.'],
    ['선로를 벗어나 보수 통로로 돌아간다','자갈을 밟지 않고 옹벽을 따라 걷습니다. 경비대는 선로에서 눈을 떼지 않습니다. 옹벽 끝에 열차로 돌아가는 계단이 나옵니다.']
  ],
  '3.3.1':[
    ['무대 인사를 하고 공연을 끝낸다','여러분이 인사하자 객석에서 마지막 박수가 울립니다. 조명이 꺼지고 객석 출구의 작은 등만 남습니다.'],
    ['동료와 함께 무대를 내려간다','여러분이 동시에 흰 선을 넘습니다. 따라오던 조명이 어느 쪽을 비춰야 할지 놓친 사이, 객석 뒤의 출구로 나갑니다.']
  ],
  '3.3.3':[
    ['지나온 문마다 표시를 하고 역추적한다','표식이 있는 문만 골라 걷자 복도의 메아리가 하나씩 줄어듭니다. 마지막 표시 아래에 병동 밖으로 통하는 문이 있습니다.'],
    ['한곳에 모여 서로의 목소리를 확인한다','여러분은 자리를 지킨 채 한 사람씩 이름을 부릅니다. 메아리 쪽에서는 다음 사람의 이름을 이어 부르지 못합니다. 실제 목소리를 따라 함께 나갑니다.']
  ],
  '3.3.5':[
    ['수문을 닫고 수위가 내려갈 때까지 기다린다','수문이 닫히면서 난간의 진동이 잦아듭니다. 붉은 손톱이 물러나고 낮은 점검 통로가 드러납니다.'],
    ['소리를 내지 않고 높은 발판으로 돌아간다','여러분은 발판이 맞닿는 곳만 골라 밟습니다. 손톱은 빈 난간을 긁고, 뒤쪽 사다리가 발아래에 닿습니다.']
  ],
  '3.4.1':[
    ['기록에 없는 사실은 증언할 수 없다고 밝힌다','재판석에서 빈 종이 한 장을 밀어 냅니다. 기록할 진술이 없자 심판자는 펜을 내려놓고 옆문을 열어 줍니다.'],
    ['피고석에 서지 않고 기록의 열람만 신청한다','심판자는 사건 번호 대신 열람 번호를 부릅니다. 집행을 기다리던 통로의 발소리가 멎고, 서류 보관실 쪽 문이 열립니다.']
  ],
  '3.4.2':[
    ['미리 적힌 대답을 지워 달라고 요청한다','속기사는 여러분을 한 번 본 뒤 연필을 뒤집습니다. 종이에 남은 빈칸을 손으로 펴고, 서가 옆 통로를 비켜 줍니다.'],
    ['일행이 동시에 다른 한마디를 건넨다','연필 하나로는 여러 목소리를 같은 줄에 담을 수 없습니다. 속기사가 기록 순서를 정하는 사이 일행은 서가를 지나갑니다.']
  ],
  '3.4.5':[
    ['빛에서 한 걸음 벗어나 같이 가자고 제안한다','작은 빛이 인파 바깥으로 움직입니다. 여러분이 따라가자 앞줄 사람들이 길을 냅니다. 광장 가장자리에서 다시 그림자가 생깁니다.'],
    ['눈을 가리고 일행의 손을 잡아 지나간다','눈앞은 어둡지만 잡은 손의 방향은 바뀌지 않습니다. 같은 보폭으로 걷다 보니 광장의 박수가 뒤로 멀어집니다.']
  ],
  '3.2.4':[
    ['장부에서 일행의 채무를 함께 확인한다','수금원이 서로 다른 줄을 맞춰 봅니다. 같은 도움에 값이 두 번 매겨진 걸 발견하고 출구를 열어 줍니다.'],
    ['거래를 거절하고 창고 통로로 돌아간다','그는 저울에 손을 대지 않습니다. 장부가 닫히는 동안 여러분은 물건이 들어오는 옆문으로 빠져나갑니다.']
  ],
  '3.4.6':[
    ['지워진 부름에 일행이 함께 답한다','빈 줄은 여러 목소리를 따라가다 멈춥니다. 아직 이름이 남은 집의 문이 열립니다.'],
    ['호적부의 범위를 벗어나 골목으로 우회한다','책장이 여러분을 따라 몇 번 넘어가다가 마을 경계에서 멈춥니다.']
  ],
  '3.4.4':[
    ['서로 발판을 잡아 주며 비상 사다리로 오른다','마지막 승객이 올라오자 비어 있던 사다리에서 손자국만 사라집니다.'],
    ['철망 앞을 비켜 바닥 배수통로를 찾아간다','여러분은 차례로 철망 아래에서 바람을 확인하고, 사람이 지날 수 있는 배수통로로 빠져나갑니다.']
  ],
  '3.5.3':[
    ['무기를 내려놓고 승객 명부를 건넨다','존속은 여러분이 내민 쪽으로 장부를 돌립니다. 생존한 승객의 이름을 한 줄씩 읽고, 운전석 옆문을 열어 줍니다.'],
    ['벽이 흔들린 기록을 함께 조사하자고 제안한다','존속은 창문을 다시 봅니다. 장부의 맨 아래 한 줄을 여러분에게 보여 준 뒤, 다음 칸으로 가는 걸쇠를 풀어 줍니다.']
  ],
  '3.6.3':[
    ['지워지기 전에 승객의 이름을 함께 읽는다','여러분이 한 사람씩 이름을 읽습니다. 페이퍼 마스크는 마지막 이름이 끝났을 때 찢어진 노선도를 내려놓습니다. 빈 종이 위에 여러분이 말한 이름이 다시 나타납니다.'],
    ['노선도의 두 조각을 맞추고 출구를 연다','노선도의 찢어진 가장자리를 맞대자 지워졌던 출입문의 윤곽이 돌아옵니다. 페이퍼 마스크는 손을 뻗었다가, 일행이 모두 문턱을 넘을 때까지 손잡이를 잡아 줍니다.']
  ]
};
function gameStoryChoices(reference){
  return [...storyOpenings[reference].choices,...peacefulStoryChoices[reference].map(([label,text])=>[label,null,text,true])];
}
function gameStoryStop(index,route){
  const stop=storyStops[index];
  return stop?.[route]||stop?.default;
}
const storyOrbs={
  stop01:'orbDarkHalo',commute01:'conceptCommutePendulum',guest01:'conceptGuestBowl',
  applause01:'conceptApplauseCold',railguard01:'orbRailSignal',maze01:'conceptMazeCorner',
  flesh01:'conceptFleshBead',judge01:'orbJudgeWeight',scribe01:'conceptScribeReel',
  blight01:'orbColdLamp',collector01:'orbCollectorSeal',census01:'conceptCensusOrb',
  artist01:'conceptArtistPalette',decomposer01:'pitSlimeCore',survival01:'orbSurvivalNail'
};
const storyVirtues={
  stop01:'절제 · 두려운 상대에게 먼저 손을 내밀었다',commute01:'성실 · 억지로 주어진 기록을 직접 확인했다',
  guest01:'배려 · 일행과 짝을 지어 고립을 끊었다',applause01:'자존 · 관객의 평가에 자신을 맡기지 않았다',
  railguard01:'인내 · 선로에 신호가 올 때까지 기다렸다',maze01:'신뢰 · 헤어진 일행의 길을 다시 이었다',
  flesh01:'침착 · 물길을 바꿔 위협을 걷어 냈다',judge01:'책임 · 혼자 짊어질 무게를 함께 나눴다',
  scribe01:'용기 · 미리 적힌 대답을 되풀이하지 않았다',blight01:'연대 · 빛에 갇힌 동료를 되찾았다',
  collector01:'공정 · 도움의 값을 제멋대로 정하게 두지 않았다',census01:'기억 · 말소된 이름을 다시 불렀다',
  artist01:'끈기 · 그가 완성이라 부르는 것을 다시 흔들었다',decomposer01:'결단 · 구덩이의 위협 한가운데로 다가갔다',
  survival01:'존중 · 개념구를 내보이고 끝까지 대화를 택했다'
};
const storyMaskNames={paper:'페이퍼 마스크',book:'북 마스크'};
const storyInnerSteps=[
  {label:'안쪽에서 서로의 이름을 부른다',text:'서로의 이름을 끝까지 부르자, 하나로 맞춰지던 목소리가 갈라집니다. 이루다 1팀의 무전이 그 틈을 찾아 들어옵니다. “분리할 수 있어요. 한 사람씩 대답해 주세요.”'},
  {label:'개념구를 연결해 동기화 고리를 끊는다',text:'각기 다른 개념구를 잇자 공명에 박자가 생깁니다. 승객들이 안에서 박자를 어긋나게 하는 동안, 이루다 1팀은 바깥에서 고리가 열리는 순간을 맞춥니다.'},
  {label:'열린 틈을 붙들어 이루다 1팀에 신호를 보낸다',text:'페이퍼 마스크가 틈을 닫기 전에 여러분이 안쪽에서 붙듭니다. 이루다 1팀이 신호를 받아 마지막 연결을 끊습니다.'}
];
function gameStoryParty(b,members,actor,solo){
  if(b)return Object.values(b.units).filter(unit=>!unit.enemy&&!unit.bot).map(({id,name})=>({id,name}));
  return members.filter(member=>member.seat>0||solo&&member.id===actor).map(({id,name})=>({id,name}));
}
function gameRecordStoryOutcome(run,b){
  const id=b.encounter?.id, result=b.outcome;
  const puzzle=!!storyOrbs[id]&&result?.tier==='puzzleSolved'&&result.orb===storyOrbs[id];
  if(puzzle)(run.puzzleOrbs??={})[id]=result.orb;
  if(b.result!=='승리')return;
  for(const {id:member} of gameStoryParty(b)){
    const virtues=((run.virtues??={})[member]??={});
    virtues[id]=puzzle?storyVirtues[id]:'끈기 · '+gameStoryStageName(b)+'에서 끝까지 일행과 버텼다';
  }
}
function gameStoryEpilogue(state,label){
  gameStartPublishedScene(state,'3.7.3');
  gameReadStoryBlock(state,gameStorySection('3.7.3'),label);
}
function gameBeginStoryFinale(state,party){
  const run=state.storyRun;
  if(run.finale)return;
  const peaceful=run.battleStarted!==true&&run.skipped?.length===storyStops.length&&
    Object.values(run.masks||{}).filter(value=>value==='refuse').length===2;
  run.finale={party,answers:{},step:0,phase:peaceful?'complete':'answer'};
  if(peaceful){
    run.finale.ending='pacifist';
    gameStoryEpilogue(state,'불살 엔딩');
    return;
  }
  gameStartPublishedScene(state,'3.7.1');
  gameReadStoryBlock(state,gameStorySection('3.7.1'),'읽어 줄 장면');
  gameReadStoryBlock(state,gameStorySection('3.7.3'),'페이퍼 마스크','페이퍼 마스크');
}
function gameResolveStoryAnswers(state){
  const run=state.storyRun, finale=run.finale;
  const complete=Object.entries(storyOrbs).every(([id,orb])=>run.puzzleOrbs?.[id]===orb);
  const testimony=finale.party.length>0&&finale.party.every(({id})=>finale.answers[id]?.belief&&finale.answers[id]?.virtue);
  if(complete&&testimony){
    finale.phase='resist';
    gameStoryEpilogue(state,'안쪽의 저항');
  }else{
    finale.phase='witness';
    gameStoryEpilogue(state,'노말 엔딩 · 하나의 눈');
  }
}
function gameStorySection(reference){
  const index=gameStorySections.findIndex(section=>section.heading.split(' ')[0]===reference);
  return gameSessionScenes.find(section=>section.scene===index);
}
function gameMaskStoryText(section,text){
  const reference=gameStorySections[section.scene]?.heading.split(' ')[0];
  const stop=storyStops.flatMap(Object.values).find(([,scene])=>scene===reference);
  const foe=stop&&encounterPresets[stop[0]]?.foe;
  return foe?text.replaceAll(foe,'???'):text;
}
function gameAddStoryDialogue(state,name,message,actor='story:'+name){
  const previous=state.dialogue||[];
  state.dialogue=[...previous.slice(-99),{id:gameId(),actor,name,message,at:Math.max(Date.now(),previous.at(-1)?.at||0)}];
}
function gameReadStoryBlock(state,section,label,speaker='나레이션',title){
  const index=section?.blocks.findIndex(block=>block.label===label)??-1;
  if(index<0||!gamePublishStory(state,section.scene,index))return;
  if(title)state.publishedStory.find(entry=>entry.scene===section.scene).title=title;
  gameAddStoryDialogue(state,speaker,title?gameMaskStoryText(section,section.blocks[index].text):section.blocks[index].text);
}
const storyTunnelActions={
  window:{label:'창밖을 지켜본다',text:'창밖에 점점이 지나가던 터널 등이 어느 순간 보이지 않게 됩니다.'},
  rest:{label:'눈을 감고 출발의 진동을 느낀다',text:'등받이 너머로 규칙적인 진동이 전해집니다.'},
  snack:{label:'판매원에게 간식을 산다',name:'객차 간식',notes:'체력을 8 회복하고 소모됩니다.',kind:'heal',amount:8},
  water:{label:'판매원에게 물을 구한다',name:'객차 생수',notes:'정신력을 4 회복하고 소모됩니다.',kind:'mind',amount:4},
  supplies:{label:'카트에서 응급 물품을 구한다',name:'객차 응급 붕대',notes:'자신에게 보호막 6을 부여하고 소모됩니다.',kind:'shield',amount:6},
  brake:{label:'비상 정지 손잡이를 당긴다',panic:true,text:'손잡이가 끝까지 내려갑니다. 객차 저편에서 제동음 대신 스피커가 울부짖습니다.'},
  shout:{label:'통로에 뛰어나가 사람들에게 비키라고 외친다',panic:true,text:'놀란 승객들이 한꺼번에 일어섭니다. 누구도 카트를 붙들지 못해 객차 벽에 부딪힙니다.'}
};
function gameTunnelAftermath(opening){
  const ending=opening.steps.splice(opening.cursor);
  opening.steps.push(...[
    ['정전','나레이션'],['승객 · 첫 반응','승객'],['판매원','판매원'],['승객 · 술렁이는 객차','여러 승객'],
    ['승객 · 공황','여러 승객'],['읽어 줄 장면','나레이션'],['페이퍼 마스크 · 안내방송','안내방송']
  ].map(([label,speaker])=>['3.1.1',label,speaker]),...ending);
}
function gamePrepareStoryOpening(state,run,reference,settings){
  const title=storyStageTitles[run.index];
  const opening=storyOpenings[reference];
  const steps=[
    ...(!run.index?[
      ['3.1.1','불이 꺼지기 전'],['3.1.1','열차 안'],['3.1.1','터널 진입']
    ]:[]),
    [reference,'읽어 줄 장면','나레이션',title],
    ...(opening.voice?[[reference,opening.voice[0],'???',title]]:[])
  ];
  state.storyOpening={id:gameId(),index:run.index,reference,title,solo:settings.solo===true,bots:settings.bots,steps,cursor:0};
  if(!run.index){
    const opening=state.storyOpening;
    if(settings.tunnelParty?.length)opening.tunnel={party:settings.tunnelParty,choices:{},waiting:false};
    else{
      opening.cursor=3;
      gameTunnelAftermath(opening);
      opening.cursor=0;
    }
  }
  gameAdvanceStory(state,state.storyOpening);
}
function gameAdvanceStory(state,opening){
  const [reference,label,speaker,title]=opening.steps[opening.cursor++];
  const section=gameStorySection(reference);
  if(section&&!state.publishedStory?.some(entry=>entry.scene===section.scene))gameOpenStoryScene(state,section.scene);
  gameReadStoryBlock(state,section,label,speaker,title);
  if(label==='터널 진입'&&opening.tunnel)opening.tunnel.waiting=true;
}
const gameStoryReading=opening=>opening?.steps&&!opening.tunnel?.waiting&&opening.cursor<opening.steps.length;
function gameStoryOptions(opening){
  return [...gameStoryChoices(opening.reference).map(([label],index)=>({id:String(index),label})),
    {id:'defy',label:'운명을 거스른다'}];
}
function gameStoryTally(opening){
  return gameStoryOptions(opening).map(option=>({...option,
    count:Object.values(opening.ballots||{}).filter(ballot=>ballot.id===option.id).length}));
}
function gameResolveStoryChoice(state,opening,id,entries){
  const option=gameStoryChoices(opening.reference).find((_,index)=>String(index)===id);
  const defy=id==='defy';
  opening.choice={name:entries.length===1?entries[0].name:'일행',label:defy?'운명을 거스른다':option[0],
    action:entries.map(entry=>entry.action).join('\n'),defy,...(option?.[3]?{peaceful:true}:{})};
  for(const {name,action,actor} of entries)gameAddStoryDialogue(state,name,action,actor);
  if(option?.[1])gameReadStoryBlock(state,gameStorySection(opening.reference),option[1],
    option[2]?'???':'나레이션',opening.title);
  else if(option?.[2])gameAddStoryDialogue(state,'나레이션',option[2]);
}
function gameCurrentStoryOpening(state,id){
  const opening=state.storyOpening;
  if(!opening||opening.id!==id||opening.choice)gameFail('현재 진행 중인 장면을 확인하세요.');
  return opening;
}
const gameStoryStageName=battle=>battle?.mode==='story'?storyStageTitles[battle.storyIndex]:undefined;
const dialogueSceneThemes={
  '3.1.1':'dialogue-train','3.1.3':'alley','3.1.4':'dialogue-return','3.2.0':'dialogue-junction',
  '3.2.1':'office','3.2.2':'dining','3.2.3':'rail','3.2.4':'ticket','3.3.1':'theatre',
  '3.3.2':'ticket','3.3.3':'hospital','3.3.4':'village','3.3.5':'sewer','3.4.1':'court',
  '3.4.2':'records','3.4.4':'pit','3.4.5':'plaza','3.4.6':'village','3.5.3':'cabin',
  '3.6.2':'dialogue-return','3.6.3':'paper','3.7.1':'dialogue-ending','3.7.3':'dialogue-ending'
};
function gameDialogueTheme(state){
  const opening=state.storyOpening;
  if(state.battle?.mode==='custom'&&!opening)return null;
  const step=opening?.steps?.[opening.cursor-1];
  if(step?.[0]==='3.1.1')return step[1]==='페이퍼 마스크 · 안내방송'?'dialogue-announcement':
    ['불이 꺼지기 전','열차 안','터널 진입'].includes(step[1])?'dialogue-train':'dialogue-blackout';
  const reference=step?.[0]??opening?.reference??gameStorySections[state.dialogueScene]?.heading.split(' ')[0];
  return dialogueSceneThemes[reference]||null;
}
function gameStartPublishedScene(state,reference){
  const scene=gameStorySections.findIndex(section=>section.heading.split(' ')[0]===reference);
  if(scene<0)return;
  gameOpenStoryScene(state,scene);
}
function gameOpenStoryScene(state,index){
  state.dialogueScene=index;
  const scene=gameSessionScenes.find(section=>section.scene===index);
  if(scene)gamePublishStory(state,index,scene.blocks.findIndex(gameCanSeeStoryBlock));
  for(const check of state.dialogueChecks||[])if(check.status==='queued'&&check.scene===index){
    check.status='open';check.started=true;
  }
}

const railCards=Object.fromEntries([
  ['railBlock','차단 명령','2d6+6','1~4'],
  ['railReturn','선로 복귀 강제','2d8+6','1~3'],
  ['railSignal','일제 사격 신호','0','0'],
  ['railWall','철제 방패 전개','0','0'],
  ['railBash','방패 밀치기','2d6+8','1'],
  ['railScope','조준경 고정','0','2~5'],
  ['railPierce','관통 실탄','3d8+6','2~5']
].map(([id,name,power,range])=>[id,{...gamePreset(id,name,power,range,'normal',1,bossCardBlocks[id]||[]),
  ...(id==='railPierce'?{baseDamageType:'piercingHp'}:{}),
  unredirectable:['railReturn','railPierce'].includes(id),support:['railSignal','railWall','railScope'].includes(id)}]));
const gameIsRail=b=>b.encounter?.id===railStop.id;
function gameRailAim(b,target){
  const sniper=b.units.railSniper;
  return !!b.aimLine&&gameAlive(sniper)&&gridPoint(target.pos).y===b.aimLine.index&&
    gridLineOfSight(sniper.pos,target.pos,gameBattleWalls(b));
}
function gameRailIntent(b,foe,party){
  const deck=b.foeDecks[foe.id];
  if(!deck.cards.length)return null;
  const id=deck.cards[deck.index];
  let card=foe.library[id]||railCards[id];
  deck.index=(deck.index+1)%deck.cards.length;
  if(b.encounter.leaderDownRound<b.round&&foe.id!=='enemy'&&!['railSignal','railWall'].includes(card.id)){
    const [min,max=min]=card.range.split('~').map(Number);
    card={...card,range:Math.max(1,min-1)+'~'+Math.max(1,max-1)};
  }
  const focus=foe.scope?.round===b.round&&party.find(unit=>unit.id===foe.scope.target);
  const target=focus||[...party].sort((a,c)=>gameDistance(foe,a)-gameDistance(foe,c))[0];
  if(!target)return null;
  const stationary=['railSignal','railWall'].includes(card.id);
  return {attacker:foe.id,id:foe.id,target:target.id,card,
    reachable:!stationary&&gameReach(b,card,foe,target)&&!foe.blockedRounds};
}
function gameRailRound(b,party){
  const sniper=b.units.railSniper;
  const picked=[...party].sort((a,c)=>(c.movedLast||0)-(a.movedLast||0)||gridPoint(a.pos).y-gridPoint(c.pos).y)[0];
  b.aimLine=gameAlive(sniper)&&picked?{round:b.round,index:gridPoint(picked.pos).y,sourceId:sniper.id}:null;
  b.encounter.coverUsed=false;
  b.intentQueue=b.foeOrder.filter(id=>gameAlive(b.units[id])).map(id=>gameRailIntent(b,b.units[id],party)).filter(Boolean);
}
function gameRailSubdue(b,unit){
  if(unit.subdued)return;
  unit.subdued=true;
  b.encounter.subdueOrder.push(unit.railRole);
  if(unit.railRole==='leader')b.encounter.leaderDownRound=b.round;
  if(unit.railRole==='sniper')b.aimLine=null;
  gameLog(b,unit.name+' · 제압');
}
function gameRailOutcome(b,foes,party){
  if(!gameIsRail(b))return false;
  if(!party.length){b.outcome={kind:'wipe',tier:'none'};return false;}
  if(!foes.length){
    const first=b.encounter.subdueOrder[0];
    b.outcome={kind:first==='shield'?'clearLine':first==='leader'?'cutCommand':'railSubdued',
      tier:'none',reward:first==='shield'?'railSupply':first==='leader'?'railIntel':null};
    return false;
  }
  if(b.encounter.inspection>=2){
    b.outcome={kind:'inspect',tier:'puzzleSolved',orb:'orbRailSignal'};
    for(const unit of party)gameMental(b,unit,-5);
    return true;
  }
  return false;
}
const judgeCards=Object.fromEntries([
  ['judgeRead','천칭의 서류 낭독','2d6+6','2~4'],
  ['judgeAxe','무딘 처형도 내리치기','3d10+8','1~2'],
  ['judgeScales','연좌의 저울질','2d8+6','1~3'],
  ['judgeNail','쇠못 박힌 침묵','2d6+5','1~3'],
  ['judgeVerdict','최후의 선고 · 눈 먼 천칭','5d10+12','1~2']
].map(([id,name,power,range])=>[id,{...gamePreset(id,name,power,range,'normal',1,bossCardBlocks[id]||[]),unredirectable:id==='judgeNail'}]));
const gameIsJudge=b=>b.encounter?.id===judgeStop.id;
function gameJudgeRank(b,party){
  const hits=b.encounter.hits||{};
  const foe=b.units.enemy;
  return party.filter(unit=>hits[unit.id]>0).sort((a,c)=>hits[c.id]-hits[a.id]||gameDistance(a,foe)-gameDistance(c,foe)||a.hand.length-c.hand.length);
}
function gameJudgeRound(b,party){
  for(const unit of party)delete unit.judgmentMark;
  const order=gameJudgeRank(b,party);
  b.encounter.rank=order.map(unit=>({id:unit.id,name:unit.name,damage:b.encounter.hits[unit.id]}));
  b.encounter.hits={};
  if(!order.length)return null;
  const mark=order[0];
  mark.judgmentMark=true;
  b.encounter.marks=(b.encounter.marks||0)+1;
  gameLog(b,mark.name+' · 죄인의 표식');
  return mark;
}
const judgeDebuffs={
  이동감소:{test:unit=>unit.nextMove<0,apply:unit=>{unit.nextMove=Math.min(-2,unit.nextMove||0);}},
  위력감소:{test:unit=>unit.nextPower<0,apply:unit=>{unit.nextPower=Math.min(-3,unit.nextPower||0);}},
  행동제한:{test:unit=>unit.blockedRounds||unit.nextBlockedRounds,apply:unit=>{unit.nextBlockedRounds=Math.max(unit.nextBlockedRounds||0,1);}},
  정신피해:{test:unit=>!!unit.mindStatuses?.mindBurn,apply:(unit,b)=>{(unit.mindStatuses??={}).mindBurn={amount:3,through:b.round+1};}}
};
function gameJudgeDebuffKinds(unit){
  return Object.entries(judgeDebuffs).filter(([,rule])=>rule.test(unit)).map(([name])=>name);
}
function gameJudgeDebuffs(b,target,count){
  const options=gameShuffle(Object.keys(judgeDebuffs));
  for(const name of options.slice(0,count)){
    judgeDebuffs[name].apply(target,b);
    gameLog(b,target.name+' · 심판자의 '+name);
  }
}
function gameJudgeScales(b,ctx,target){
  if(target===ctx.actor||ctx.judgeSplash)return;
  const {x,y}=gridPoint(target.pos);
  const left=Math.min(x,6),top=Math.min(y,3);
  const area=Object.values(b.units).filter(unit=>{
    const tile=gridPoint(unit.pos);
    return gameAlive(unit)&&tile.x>=left&&tile.x<=left+1&&tile.y>=top&&tile.y<=top+1;
  });
  const source=[...area].sort((a,c)=>gameJudgeDebuffKinds(c).length-gameJudgeDebuffKinds(a).length)[0];
  const state=source&&gameJudgeDebuffKinds(source)[0];
  for(const unit of area){
    if(unit!==target&&unit!==ctx.actor)gameDamage(b,unit,ctx.judgeLastRoll||0,ctx.actor,false,false,false,{kind:'card',judgeIndirect:true});
    if(state&&unit!==source)judgeDebuffs[state].apply(unit,b);
  }
}
function gameJudgeOutcome(b,foe,party){
  if(!gameIsJudge(b))return false;
  if(!party.length){b.outcome={kind:'wipe',tier:'none'};return false;}
  if(!gameAlive(foe)){
    if(b.encounter.marks>=3&&!b.encounter.chained&&party.some(unit=>unit.judgmentMark))
      b.outcome={kind:'balance',tier:'puzzleSolved',orb:judgeStop.orb};
    else{
      const rolls=[gameRoll(6),gameRoll(6)],total=rolls[0]+rolls[1];
      b.outcome={kind:'blunt',tier:'bruteKill',extract:{rolls,total,need:10},orb:total>=10?judgeStop.orb:null};
    }
    return false;
  }
  if(b.encounter.level){b.outcome={kind:'level',tier:'none'};return true;}
  return false;
}
const collectorCards=Object.fromEntries([
  ['collectReceipt','선지급 영수증 발행','2d6+5','1~3'],
  ['collectAbacus','주판알 튕기기','1d8+4','2~4'],
  ['collectOverdue','연체 가산','2d8+6','1~3'],
  ['collectCollateral','담보물 확인','2d6+6','1~2'],
  ['collectLump','외상 장부 · 일괄 청구','3d8+6','1~3']
].map(([id,name,power,range])=>[id,{...gamePreset(id,name,power,range,'normal',1,bossCardBlocks[id]||[]),unredirectable:id==='collectLump'}]));
const gameIsCollector=b=>b.encounter?.id===collectorStop.id;
const gameIsFirstStop=b=>b.encounter?.id===firstStop.id;
function gameCollectorGrant(b,unit,amount){
  gameGrantStacks(b,unit,{tag:'미수금',stackCap:5},amount);
}
function gameCollectorUse(b,unit){
  if(unit.enemy||!gameIsCollector(b))return;
  const used=b.encounter.used??={};
  const count=used[unit.id]=(used[unit.id]||0)+1;
  if(count<=2)gameCollectorGrant(b,unit,1);
}
function gameExpectedPower(card,unit){
  if(!card||card.role==='defense'||card.target==='self'||card.targetSide==='ally')return 0;
  const rolls=cardHitPowers(card).map(formula=>{
    const data=parsePower(formula);
    return data?Math.floor(data.count*(data.sides+1)/2)+data.bonus:0;
  });
  if(!rolls.some(value=>value>0))return 0;
  const stages={basePower:0,basePowerPercent:0,finalPower:0,finalPowerPercent:0,...unit.nextPowerStages};
  const modifier=mentalPower(unit.mind)+(unit.nextPower||0)+(unit.awakening?awakeningPower:0);
  return battlePowerShares(rolls,modifier,unit.nextPowerPercent||0,stages).reduce((sum,value)=>sum+value,0);
}
function gameCollectorSeal(b,unit){
  const best=unit.hand.map((id,index)=>({id,index,power:gameExpectedPower(unit.library[id],unit)}))
    .filter(card=>card.power>0).sort((a,c)=>c.power-a.power||a.index-c.index)[0];
  if(!best)return;
  unit.sealedHighest={...best,round:b.round+1};
  gameLog(b,unit.name+' · 압류 표식 · 다음 라운드 카드 한 장 봉인');
}
function gameCollectorEndRound(b,party){
  const encounter=b.encounter;
  for(const unit of party.filter(gameAlive)){
    const used=encounter.used?.[unit.id]||0;
    if(used<=1)gameTakeStacks(unit,'미수금',1);
    if(used>=3)gameCollectorGrant(b,unit,1);
    const debt=unit.stacks['미수금']||0;
    if(debt)gameDamage(b,unit,debt,b.units.enemy,false,false,true,{kind:'stack',ongoing:true});
  }
  const alive=party.filter(gameAlive);
  const clear=alive.length>0&&alive.every(unit=>!(unit.stacks['미수금']>0));
  encounter.clearRounds=clear?(encounter.clearRounds||0)+1:0;
  if(clear&&!encounter.breakRound&&gameAlive(b.units.enemy)){
    encounter.breakRound=b.round+1;
    gameLog(b,'수금원 · 협상 파훼 · 다음 라운드 공격 정지 및 받는 피해 +25%');
  }
  delete encounter.used;
  delete encounter.collateralHit;
}
function gameCollectorOutcome(b,foe,party){
  if(!gameIsCollector(b))return false;
  const encounter=b.encounter;
  if(!party.length){b.outcome={kind:'wipe',tier:'none'};return false;}
  if(!gameAlive(foe)){
    if(encounter.breakRound===b.round-1){
      b.outcome={kind:'paid',tier:'puzzleSolved',orb:collectorStop.orb};
    }else{
      const rolls=[gameRoll(6),gameRoll(6)],total=rolls[0]+rolls[1]+Number(!!encounter.breakRound);
      b.outcome={kind:'seized',tier:'bruteKill',extract:{rolls,total,need:10},orb:total>=10?collectorStop.orb:null};
    }
    return false;
  }
  if(encounter.clearRounds>=2){
    b.outcome={kind:'installment',tier:'none'};
    return true;
  }
  return false;
}
const firstStopCards=Object.fromEntries([
  ['stopEye','지긋이 바라보는 빛나는 눈','0','0~12'],
  ['stopHand','머리 위에 내려앉은 손','0','1'],
  ['stopSilence','붉은 얼룩이 번지는 침묵','2d+4','1~2'],
  ['stopTeleport','검은 천 너머의 순간이동','0','0~12'],
  ['stopRattle','구멍 뚫린 두개골의 진동','0','0~12'],
  ['stopWait','골목에서 대기','0','0']
].map(([id,name,power,range])=>[id,gamePreset(id,name,power,range,'normal',1,bossCardBlocks[id]||[],0,false)]));
const firstStopCardText={
  stopEye:[
    '턱 없는 해골이 고개를 돌리자, 눈구멍의 희미한 빛이 한 사람에게 머문다.',
    '정신력이 가장 낮은 승객에게 고백의 시선 표식을 남깁니다. 정신력이 같으면 가까운 승객을 우선합니다.'
  ],
  stopHand:[
    '뼈마디가 머리 위에 닿는다. 차가운 손 아래에서 조금 전까지 들리던 소리가 멎는다.',
    '이번 또는 지난 라운드에 표식이 찍힌 인접 승객이 이번 라운드에 공격하지 않았다면, 일부 약화와 지속 피해를 정화하고 체력 15와 정신력 10을 회복시킵니다. 죄 사함의 광배 1회를 부여합니다.'
  ],
  stopSilence:[
    '검은 천에 붉은 얼룩이 번진다. 그 천이 흔들리는 동안 누구의 목소리도 골목을 나가지 못한다.',
    '직전 라운드에 실제로 잃은 체력이 20 이상이면 예고할 수 있습니다. 주변 2칸 이내 승객마다 2d6+4 정신 피해를 굴립니다. 성역 위에서는 피해가 1 줄고, 정신 피해를 받은 승객에게 죄책감 1회를 부여합니다. 죄책감은 최대 3회입니다.'
  ],
  stopTeleport:[
    '검은 천이 안쪽으로 접힌다. 잠시 뒤 골목의 가장 먼 돌바닥에 빛이 내려앉는다.',
    '적의 덱 순서에서 이 카드가 예고되면, 승객과 거리를 가장 많이 벌릴 수 있는 빈 칸으로 순간이동하고 1라운드 동안 보호막 12를 얻습니다. 다른 카드의 예고 조건에 따라 순서가 달라질 수 있습니다. 부동의 사신의 체력 조건으로 발동하는 순간이동과는 별개입니다.'
  ],
  stopRattle:[
    '말뚝이 꿰뚫은 두개골에서 짧은 진동이 울린다. 닫혀 있던 골목 끝이 조금 밝아진다.',
    '4라운드부터 사용합니다. 평화 해소의 기회를 열고, 생존 승객 전원에게 2라운드 동안 보호막 10을 부여합니다. 각 승객의 죄책감 1회를 제거합니다.'
  ],
  stopWait:[
    '로브 아래의 어둠이 바닥에 머문다. 해골은 먼저 다가오지 않는다.',
    '이번 라운드에는 카드의 직접 효과를 발동하지 않고 대기합니다.'
  ]
};
const firstStopPassiveText={
  '부동의 사신':[
    '발자국이 없었다. 로브가 어디에 있었는지는 눈구멍에 남은 빛으로만 알 수 있었다.',
    '일반 이동을 하지 않으며 넉백과 끌어오기에 움직이지 않습니다. 피해를 받아 체력이 처음 70% 이하가 되었을 때 살아 있다면, 승객에게서 가장 멀어지는 빈 칸으로 즉시 한 번 순간이동합니다. 이 패시브는 카드 순서와 관계없이 발동합니다.'
  ],
  '선공하지 않는 구원자':[
    '그는 먼저 손을 뻗지 않는다. 고백의 시선이 머문 사람이 무기를 내릴 때까지 기다린다.',
    '예고 행동은 일반 공격이나 합으로 처리되지 않고, 승객들의 카드 처리 뒤에 발동합니다. 직전 라운드에 체력을 20 이상 잃어야 ‘붉은 얼룩이 번지는 침묵’을 예고할 수 있습니다.'
  ],
  '성역의 정적':[
    '가로등이 닿지 않는 곳에 조용히 빛이 고인다. 무기를 내리면, 그 안에서 돌아갈 길이 보이기 시작한다.',
    '성역 타일에서는 ‘붉은 얼룩이 번지는 침묵’의 정신 피해가 1 감소합니다. 평화 해소가 열린 뒤에는 ‘머리 위에 내려앉은 손’의 효과를 받으면 평화가 1 진전됩니다. 개념물이 시선, 침묵, 순간이동 또는 대기를 마쳤을 때, 이번 라운드에 공격하지 않은 생존 승객이 개념물의 처음 자리에서 1칸 이내에 있으면 평화가 1 진전됩니다. 평화 진행이 2에 도달하면 조우가 해소됩니다.'
  ]
};
const bossCardVersion=2;
function gameArtistHitBlocks(card){
  const hits=cardHitPowers(card);
  if(hits.length>1&&['pitKnife','pitBucket'].includes(card.id)){
    return {...card,effects:hits.flatMap((_,index)=>bossCardBlocks[card.id].map(effect=>({...effect,hitIndex:index+1})))};
  }
  if(hits.length>2&&card.id==='pitTwotone')return {...card,effects:[...bossCardBlocks.pitTwotone,{...bossCardBlocks.pitTwotone[1],hitIndex:3}]};
  return card;
}
function gameUpgradeBossCards(battle){
  if(!battle?.encounter||battle.bossCardVersion===bossCardVersion)return;
  const refresh=card=>{
    if(!card||!Object.hasOwn(bossCardBlocks,card.id))return card;
    return gameArtistHitBlocks({...card,effects:bossCardBlocks[card.id],
      ...(card.id==='pitBucket'?{straightLine:true}:{}),
      ...(card.id==='pitMasterpiece'?{name:'궁극기 · 완성된 걸작'}:{}),
      ...(card.id==='railPierce'?{baseDamageType:'piercingHp'}:{})});
  };
  for(const unit of Object.values(battle.units).filter(unit=>unit.enemy)){
    for(const [id,card] of Object.entries(unit.library))unit.library[id]=refresh(card);
  }
  for(const intent of new Set([battle.intent,...(battle.intentQueue||[])])){
    if(intent)intent.card=refresh(intent.card);
  }
  battle.bossCardVersion=bossCardVersion;
}
function gameEncounterCardDetail(b,card){
  const text=gameIsFirstStop(b)&&card&&firstStopCardText[card.id];
  if(text)return {...card,flavor:text[0],notes:text[1]};
  const notes=card&&Object.hasOwn(enemyCardNotes,card.id)&&enemyCardNotes[card.id];
  return notes&&!card.notes?{...card,notes}:card;
}
function gameStopFarthest(b,foe){
  const party=Object.values(b.units).filter(unit=>!unit.enemy&&gameAlive(unit));
  const occupied=gameBlocked(b,foe);
  const distance=pos=>Math.min(...party.map(unit=>gridDistance(unit.pos,pos)));
  const options=Array.from({length:gridSize},(_,pos)=>pos).filter(pos=>pos!==foe.pos&&!occupied.has(pos));
  if(options.length)gamePosition(b,foe,options.sort((a,c)=>distance(c)-distance(a)||c-a)[0]);
}
function gameStopIntent(b,foe,party){
  const stop=b.encounter;
  const marked=party.find(unit=>unit.id===stop.marked);
  const deck=b.foeDeck;
  let card=firstStopCards.stopWait;
  for(let i=0;i<deck.cards.length;i++){
    const id=deck.cards[deck.index];
    deck.index=(deck.index+1)%deck.cards.length;
    if(id==='stopHand'&&(!marked||gameDistance(foe,marked)>1)||
      id==='stopSilence'&&(stop.lastDamage||0)<20||id==='stopRattle'&&b.round<4)continue;
    card=foe.library[id]||firstStopCards[id];break;
  }
  const target=card.id==='stopHand'?marked:card.id==='stopEye'?
    [...party].sort((a,c)=>a.mind-c.mind||gameDistance(foe,a)-gameDistance(foe,c))[0]:
    [...party].sort((a,c)=>gameDistance(foe,a)-gameDistance(foe,c))[0];
  return {card,target:target.id,reachable:false};
}
function gameStopCleanup(b,unit){
  for(const key of ['actionPenalty','nextActionPenalty','blockedRounds','nextBlockedRounds','rooted','rootNext','poison','poisonSources','damageOverTime','healCuts','expose','incomingModifiers'])delete unit[key];
  unit.move=unit.move||0;
  for(const [name,stack] of Object.entries(basicStacks))if(stack.damage)gameWriteStacks(unit,name,[]);
  for(const kind of ['mindBurn','mindRecoveryCut'])if(unit.mindStatuses)delete unit.mindStatuses[kind];
}
function gamePardonEligible(b,foe,unit){
  const stop=b.encounter;
  return gameAlive(unit)&&stop.marked===unit.id&&stop.markRound>=b.round-1&&gameDistance(foe,unit)<=1&&!stop.attackers.includes(unit.id);
}
function gameStopAction(b,foe,party){
  if(!gameAlive(foe)||foe.blockedRounds)return;
  const {card,target}=b.intent;
  const unit=b.units[target],stop=b.encounter;
  gameLog(b,foe.name+' · '+card.name);
  const targets=card.id==='stopRattle'?party.filter(gameAlive):
    card.id==='stopSilence'?party.filter(ally=>gameAlive(ally)&&gameDistance(foe,ally)<=2):
    ['stopEye','stopHand'].includes(card.id)&&gameAlive(unit)?[unit]:[];
  const ctx=gameContext(foe,card,targets);
  if(card.id==='stopSilence'&&targets.length)gameJudgment(b,'action',ctx,null,[],'action',true);
  else gameJudgmentActivation(b,foe,card,targets,true);
  gameTriggers(b,ctx,'use',targets[0]);
  if(stop.peaceOpen&&card.id!=='stopRattle'&&card.id!=='stopHand'&&
    party.some(victim=>gameAlive(victim)&&gridDistance(victim.pos,firstStop.start)<=1&&!stop.attackers.includes(victim.id)))stop.peace++;
}
function gameStopOutcome(b,foe,party){
  if(!gameIsFirstStop(b))return false;
  if(b.encounter.peace>=2){
    b.outcome={kind:'peace',tier:'puzzleSolved',orb:firstStop.orb};
    for(const unit of party)if(!unit.collapsed)gameMental(b,unit,100,true);
    return true;
  }
  if(!gameAlive(foe)){
    const rolls=[gameRoll(6),gameRoll(6)];
    const total=rolls[0]+rolls[1]+b.encounter.peace;
    b.outcome={kind:'break',tier:'bruteKill',extract:{rolls,total,need:10},orb:total>=10?firstStop.orb:null};
    gameLog(b,'개념구 추출 · '+total+'/10');
  }else if(!party.length)b.outcome={kind:'wipe',tier:'none'};
  return false;
}
const gameFoe={...gamePreset('reap','징수의 손','2d+2','1~4','normal',1),locationTags:['전 구역']};
const gameRampage=gamePreset('rampage','피아 식별 상실','3d+4','1~7','normal',1,[],0,false);
const gameBots=['서린 · 회수원','가온 · 호송병','유담 · 기록원','해온 · 해결사'];
const gameActive=b=>b?.phase==='planning';
const gameAlive=u=>u&&u.hp>0&&(!u.excluded||u.tickingWhileExcluded===true);
const gameCanPlan=u=>gameAlive(u)&&!u.excluded&&!u.brainwashed&&!u.blockedRounds&&(u.collapsed||!u.zero||u.zero==='crisis');
const gameDistance=(a,b)=>gridDistance(a.pos,b.pos);
const gameBattleWalls=(b,unit)=>[...(b.walls||[]),...(b.extraWalls||[]).filter(wall=>!unit||wall.ownerSide!==unit.enemy).map(wall=>wall.index)];
const gameReach=(b,card,from,to)=>{
  const hostile=from.enemy!==to.enemy;
  const stealth=to.ruleStealth;
  if(hostile&&card.target===1&&!card.splash&&stealth?.through>=b.round&&(!stealth.from||stealth.from===from.id))return false;
  if(hostile&&from.ruleConfusion>=b.round&&gridDistance(from.pos,to.pos)>1)return false;
  if(card.boardReach)return from.id!==to.id||card.targetSide==='any';
  if(hostile&&to.guestMelee>=b.round&&gridDistance(from.pos,to.pos)<=1)return false;
  if(gameIsRail(b)&&card.id==='railPierce'&&gameRailAim(b,to))
    return gridCardHasReach({...card,range:'1~'+card.range.split('~').at(-1)},from.pos,to.pos,gameBattleWalls(b,from));
  return gridCardHasReach(card,from.pos,to.pos,gameBattleWalls(b,from));
};
function gameVisibility(value,card=false){
  if(value.gmOnly!==true&&value.visibility!=='gm')return {};
  const publicHint=gameText(value.publicHint,120);
  const publicName=card?gameText(value.publicName,40):'';
  return {gmOnly:true,...(publicHint?{publicHint}:{}),...(publicName?{publicName}:{})};
}
const journeyBattleLogs=new WeakMap();
const stackVisualBattles=new WeakMap();
function gameLog(b,message){
  const hidden=b.hiddenEffectLog;
  const entry=hidden?{text:message,gmOnly:true,publicHint:hidden.reported?null:hidden.hint,round:b.round}:message;
  if(hidden)hidden.reported=true;
  b.log.push(entry);
  journeyBattleLogs.get(b)?.push(entry);
  b.log=b.log.slice(-65);
}
function gamePassiveVisual(b,unit,name,tone='passive',detail='',icon){
  if(b.hiddenEffectLog)return;
  const id=b.passiveVisualId=(b.passiveVisualId||0)+1;
  const events=b.passiveVisuals??=[];
  events.push({id,unit:unit.id,name,tone,detail,icon,at:Date.now()});
  if(events.length>24)events.shift();
}
function gameVisibleLog(log,manager){
  return log.flatMap(entry=>typeof entry==='string'?[entry]:
    manager?[entry.gmOnly?'[GM 전용] '+entry.text:entry.text]:entry.gmOnly?(entry.publicHint?[entry.publicHint]:[]):[entry.text]);
}
function gamePublicView(value){
  if(Array.isArray(value))return value.map(gamePublicView);
  if(!value||typeof value!=='object')return value;
  if(value.gmOnly){
    const fields=['id','name','power','range','rangeShape','target','role','cost','requiredState','clash','unstoppable','unredirectable','splash','cap'];
    const result=Object.fromEntries(fields.filter(key=>Object.hasOwn(value,key)).map(key=>[key,value[key]]));
    if(value.publicName)result.name=value.publicName;
    if(value.publicHint)result.publicHints=[value.publicHint];
    if(Array.isArray(value.effects))result.effects=[];
    return result;
  }
  const result=Object.fromEntries(Object.entries(value).filter(([key])=>key!=='effects').map(([key,item])=>[key,gamePublicView(item)]));
  if(Array.isArray(value.effects)){
    result.effects=value.effects.filter(effect=>!effect?.gmOnly).map(gamePublicView);
    const hints=value.effects.flatMap(effect=>effect?.gmOnly&&effect.publicHint?[effect.publicHint]:[]);
    if(hints.length)result.publicHints=hints;
  }
  return result;
}

const handTarget=4, handLimit=12;
function gameCardSpace(unit,card){
  if(!card)return 0;
  if(unit.enemy||!cardUsesAuxiliaryHand(card))return handLimit-unit.hand.length;
  const hand=unit.auxHand||[];
  if(card.generated&&hand.includes(card.id))return 0;
  return handLimit-hand.length;
}
function gameAuxHand(unit){
  const stateCards=unit.collapsed?[gameCollapseCard]:unit.zero==='crisis'?gameCrisisCards:[];
  return [...(unit.auxHand||[]),...stateCards.map(card=>card.id).filter(id=>!unit.vanishedVirtualCards?.includes(id))];
}
const gameExilesAfterUse=tags=>tags.includes('소멸')||tags.includes('휘발');
function gameNormalizeAuxHand(unit){
  if(unit.enemy)return;
  for(const card of [...gameCrisisCards,gameCollapseCard])unit.library[card.id]=card;
  unit.auxHand??=[];
  for(const zone of ['hand','deck','grave','exile','paperExiled']){
    const cards=unit[zone];
    for(let index=(cards?.length??0)-1;index>=0;index--){
      const id=cards[index],card=unit.library[id];
      if(!cardUsesAuxiliaryHand(card))continue;
      if(zone!=='hand'&&(card.id===dissolveFinish.id||card.cardTags?.some(tag=>tag==='소멸'||tag==='하루살이'||tag==='휘발')))continue;
      if(zone==='hand')gameSpliceHand(unit,index,1);
      else cards.splice(index,1);
      if(!card.temporary)unit.auxHand.push(id);
    }
  }
}
function gameCardMove(b,unit,from,to,ids){
  if(!b||unit.enemy||unit.bot||from===to||!ids.length)return;
  const history=unit.cardMoves??=[];
  let seq=history.at(-1)?.seq??0;
  for(const id of ids){
    const card=unit.library[id];
    if(card)history.push({seq:++seq,from,to,id,name:card.gmOnly?card.publicName||'숨겨진 카드':card.name,role:card.role,
      ...(!card.gmOnly&&cardGifPath(card.image)?{image:card.image}:{})});
  }
  if(history.length>48)history.splice(0,history.length-48);
}
function gameSpliceHand(unit,start,count){
  for(const [plan,index] of unit.plannedHandSlots||[]){
    if(index<start)continue;
    unit.plannedHandSlots.set(plan,index<start+count?-1:index-count);
  }
  const seal=unit.sealedHighest;
  if(seal){
    if(seal.index>=start&&seal.index<start+count)delete unit.sealedHighest;
    else if(seal.index>=start+count)seal.index-=count;
  }
  return unit.hand.splice(start,count);
}
function gameHandCardIndex(unit,id,round){
  return unit.hand.findIndex((card,index)=>card===id&&
    !(unit.sealedHighest?.round===round&&unit.sealedHighest.index===index&&unit.sealedHighest.id===id));
}
function gameDiscardSelection(hand,ids){
  if(!Array.isArray(ids)||ids.length>hand.length||ids.some(id=>typeof id!=='string'))gameFail('버릴 손패를 확인하세요.');
  const available=[...hand];
  for(const id of ids){
    const index=available.indexOf(id);
    if(index<0)gameFail('현재 손패에 있는 카드와 수량을 확인하세요.');
    available.splice(index,1);
  }
  return ids;
}
function gameDiscardByEffect(unit,effect,count){
  const eligible=unit.hand.map((id,index)=>({card:unit.library[id],index})).filter(({card,index})=>
    (effect.discardPosition!=='odd'||index%2===0)&&(effect.discardPosition!=='even'||index%2===1)&&
    (effect.cardFilter!=='specific'||card&&gameCardMatches(card,effect.selectedCardId))&&
    (effect.cardFilter!=='named'||card?.name===effect.selectedCardName)&&
    (!effect.selectedCardTag||card?.cardTags?.includes(effect.selectedCardTag))&&
    (!effect.discardRole||effect.discardRole==='any'||card?.role===effect.discardRole)&&
    (!effect.discardKeyword||card?.effects?.some(row=>!row.gmOnly&&row.tag===effect.discardKeyword&&
      (!effect.discardKeywordMode||effect.discardKeywordMode==='any'||gameKeywordMode(row)===effect.discardKeywordMode))));
  const ordered=effect.discardOrder==='random'?gameShuffle(eligible):effect.discardOrder==='back'?eligible.reverse():eligible;
  const selected=effect.discardCountMode==='all'?ordered:ordered.slice(0,count);
  const cards=selected.map(({index})=>unit.hand[index]);
  for(const {index} of [...selected].sort((a,c)=>c.index-a.index))gameSpliceHand(unit,index,1);
  return cards;
}
function gameRemoveDiscardedCards(unit,discard){
  const removed=[];
  for(const id of discard||[]){
    const index=unit.hand.indexOf(id);
    if(index>=0)removed.push(...gameSpliceHand(unit,index,1));
  }
  return removed;
}
function gameHandCleanup(b,unit,removed){
  if(removed.length){
    gamePlaceCards(b,unit,'grave',removed,false,undefined,'hand');
    gameLog(b,unit.name+' · 손패 '+removed.length+'장 버림');
  }
  const excess=unit.hand.length-handLimit;
  if(excess>0){
    const lowest=[...unit.hand].sort((a,c)=>(parsePower(unit.library[a]?.power)?.bonus||0)-(parsePower(unit.library[c]?.power)?.bonus||0));
    for(const id of lowest.slice(0,excess))gameSpliceHand(unit,unit.hand.indexOf(id),1);
    gamePlaceCards(b,unit,'grave',lowest.slice(0,excess),false,undefined,'hand');
  }
}
const gameZoneEvents={hand:'toHand',deck:'toDeck',grave:'toGrave',exile:'toExile'};
const gameSelectablePiles=['hand','auxHand','deck','grave','exile','paperExiled','field'];
function gameTransferRotatingDeck(b,unit){
  return unit.enemy?(b.foeDecks?.[unit.id]||(unit.id==='enemy'?b.foeDeck:null)):null;
}
function gameCardCandidates(b,ctx,unit,effect){
  const zones=effect.cardZone==='any'?effect.kind==='vanishCards'?['field','hand','auxHand','deck','grave']:gameSelectablePiles:[effect.cardZone];
  return zones.flatMap(zone=>{
    if(zone==='planned'){
      if(unit.enemy){
        return (b.intentQueue||[b.intent]).filter(intent=>intent?.card&&!intent.vanished&&(intent.attacker||'enemy')===unit.id)
          .map(intent=>({zone,id:intent.card.id,card:intent.card,intent}));
      }
      const pending=b.waitingCards?Array.from(b.waitingCards.get(unit.id)?.keys()||[]):gamePlannedCards(b.plans?.[unit.id]);
      const claimed={hand:new Set(),auxHand:new Set()};
      return pending.filter(plan=>plan.card&&!plan.vanished).map(plan=>{
        const pile=plan.handChoice?.startsWith('aux:')?'auxHand':'hand';
        const cards=unit[pile]||[];
        const slot=unit.plannedHandSlots?.get(plan)??Number(plan.handChoice?.split(':')[1]);
        const index=pile==='hand'&&slot===-1?-1:cards[slot]===plan.card&&!claimed[pile].has(slot)?slot:
          cards.findIndex((id,index)=>id===plan.card&&!claimed[pile].has(index));
        if(index>=0)claimed[pile].add(index);
        return {zone,pile,index,id:plan.card,card:unit.library[plan.card],plan};
      });
    }
    if(zone==='field'){
      const active=(b.activeCards||[]).filter(action=>action.actor===unit);
      if(ctx.inPlay&&ctx.actor===unit&&!active.includes(ctx))active.push(ctx);
      return active.filter(action=>!action.transferred&&(effect.kind!=='vanishCards'||!action.completed)).map(action=>({zone,action,id:action.originId||action.card.id,card:action.card}));
    }
    if(zone==='library')return Object.entries(unit.library).filter(([,card])=>!card.tagOrigin)
      .map(([id,card])=>({zone,id,card}));
    const rotation=zone==='deck'&&['transferCards','vanishCards'].includes(effect.kind)?gameTransferRotatingDeck(b,unit):null;
    if(rotation){
      const catalog=gameNewConcept(b)?conceptEncounterCards:gameIsBright(b)?brightCards:gameIsJudge(b)?judgeCards:
        gameIsCollector(b)?collectorCards:gameIsRail(b)?railCards:firstStopCards;
      return rotation.cards.map((_,offset)=>{
        const index=(rotation.index+offset)%rotation.cards.length;
        const id=rotation.cards[index];
        return {zone,index,id,rotation,card:unit.library[id]||catalog[id]};
      });
    }
    const ids=zone==='auxHand'?gameAuxHand(unit):unit[zone]||[];
    const list=ids.map((id,index)=>({zone,index,id,card:unit.library[id],
      virtual:zone==='auxHand'&&index>=(unit.auxHand?.length||0)}));
    return zone==='deck'||zone==='grave'||zone==='exile'||zone==='paperExiled'?list.reverse():list;
  }).filter(({id,card})=>card&&
    (effect.cardFilter!=='specific'||gameCardMatches(card,effect.selectedCardId)||id===effect.selectedCardId)&&
    (effect.cardFilter!=='named'||card.name===effect.selectedCardName)&&
    (!effect.selectedCardTag||card.cardTags?.includes(effect.selectedCardTag))&&
    (!effect.discardKeyword||card.effects.some(row=>!row.gmOnly&&row.tag===effect.discardKeyword))&&
    (!effect.transferRole||effect.transferRole==='any'||card.role===effect.transferRole));
}
function gameSelectCardInstance(b,ctx,unit,effect,choice){
  const entries=gameCardCandidates(b,ctx,unit,effect);
  if(effect.cardOrder==='manual'){
    if(!choice||unit!==ctx.actor)return null;
    if(choice.zone==='field')return entries.find(entry=>entry.action===ctx);
    const copies=entries.filter(entry=>entry.zone===choice.zone&&entry.id===choice.id&&!entry.virtual)
      .sort((a,c)=>a.index-c.index);
    if(copies.length!==choice.count)return null;
    if(choice.count>1&&unit.cardMoves?.some(move=>move.seq>choice.since&&move.id===choice.id&&
      [move.from,move.to].includes(choice.zone==='auxHand'?'aux':choice.zone)))return null;
    return copies[choice.ordinal];
  }
  if(!effect.cardIndex)return null;
  if(effect.cardOrder==='random')return entries.length?entries[gameRoll(entries.length)-1]:null;
  return entries.at(effect.cardOrder==='back'?-effect.cardIndex:effect.cardIndex-1);
}
function gameVanishCards(b,ctx,unit,effect,count){
  if(!effect.cardIndex||effect.vanishOwnerName&&unit.name.normalize('NFKC')!==effect.vanishOwnerName)return;
  let entries=gameCardCandidates(b,ctx,unit,effect);
  if(effect.cardOrder==='random')entries=gameShuffle(entries);
  if(effect.cardOrder==='back')entries.reverse();
  const start=effect.cardIndex-1;
  const selected=entries.slice(start,effect.vanishAll?undefined:start+count);
  const removed=[];
  for(const entry of selected.sort((a,c)=>(c.index??-1)-(a.index??-1))){
    const {id,zone,plan,action,intent,rotation,index}=entry;
    if(intent){
      intent.vanished=true;
      intent.reachable=false;
      intent.card=firstStopCards.stopWait;
    }else if(action){
      if(action.transferred||action.completed)continue;
      action.transferred=action.done=true;
      if(action.coverCharge)unit.cover=unit.cover?.filter(charge=>charge!==action.coverCharge);
      const aux=action.temporary?unit.auxHand?.indexOf(id)??-1:-1;
      if(aux>=0)unit.auxHand.splice(aux,1);
      else if(action.virtualCard)(unit.vanishedVirtualCards??=[]).push(id);
    }else if(rotation){
      if(rotation.cards[index]!==id)continue;
      rotation.cards.splice(index,1);
      rotation.index=rotation.cards.length?(rotation.index-Number(index<rotation.index)+rotation.cards.length)%rotation.cards.length:0;
    }else{
      const pile=entry.pile||zone;
      const cards=unit[pile]||[];
      if(plan){plan.vanished=true;b.waitingCards?.get(unit.id)?.delete(plan);}
      if(cards[index]===id){
        if(pile==='hand')gameSpliceHand(unit,index,1);
        else cards.splice(index,1);
      }else if(entry.virtual||plan&&index<0&&gameAuxHand(unit).includes(id)){
        (unit.vanishedVirtualCards??=[]).push(id);
      }else continue;
    }
    if(!unit.library[id])unit.library[id]=entry.card;
    removed.push(id);
    gameCardMove(b,unit,zone==='auxHand'?'aux':zone,'exile',[id]);
  }
  if(removed.length){
    (unit.exile??=[]).push(...removed);
    gameLog(b,unit.name+' · 카드 소멸 · '+removed.map(id=>unit.library[id].name).join(', '));
    gameCardZoneEvents(b,unit,removed,'toExile');
  }
}
function gamePlanCardTransfer(b,ctx,source,target,effect,count){
  if(!effect.cardIndex)return;
  const copy=effect.transferMode==='copy';
  let candidates=gameCardCandidates(b,ctx,source,effect).filter(entry=>copy||
    entry.zone!=='library'&&!entry.virtual&&
    (!entry.action||!entry.action.autoCopy&&!entry.action.virtualCard&&!!source.library[entry.id]));
  if(effect.cardOrder==='random')candidates=gameShuffle(candidates);
  else if(effect.cardOrder==='back')candidates.reverse();
  candidates=candidates.slice(effect.cardIndex-1,effect.cardIndex-1+count);
  const actor=ctx.actor;
  const direct={self:actor,source,target,applier:b.units[gameStackRuns(actor,ctx.card.name)[0]?.dealer]};
  const receivers=(Object.hasOwn(direct,effect.transferTo)?[direct[effect.transferTo]]:
    effect.transferTo==='named'?Object.values(b.units).filter(unit=>unit.name.normalize('NFKC')===effect.transferName):
    gameEffectRecipients(b,actor,effect.transferTo)).filter(unit=>gameAlive(unit)&&
      (!['hand','auxHand'].includes(effect.transferZone)||(unit[effect.transferZone]?.length||0)<handLimit||
        !copy&&unit===source&&candidates.some(entry=>entry.zone===effect.transferZone)))
    .sort((a,c)=>gameDistance(actor,a)-gameDistance(actor,c)||a.pos-c.pos);
  if(!candidates.length||!receivers.length)return;
  return {source,candidates,receivers:copy&&effect.transferAll?receivers:receivers.slice(0,1),copy};
}
function gameInstallTransferredCard(source,recipient,entry,tags){
  const original=source.library[entry.id]||entry.card;
  const refs=[...original.effects.flatMap(effectCardReferences)];
  const visited=new Set([original.id]);
  for(const ref of refs){
    if(visited.has(ref))continue;
    visited.add(ref);
    const reference=source.library[ref];
    if(!reference)continue;
    if(!Object.hasOwn(recipient.library,ref))recipient.library[ref]=reference;
    refs.push(...reference.effects.flatMap(effectCardReferences));
  }
  const id=gameId();
  const cardTags=[...new Set([...(entry.card.cardTags||[]),...tags])].slice(0,maxCardTags);
  recipient.library[id]={...original,id,tagOrigin:original.tagOrigin||original.id,cardTags};
  return id;
}
function gameTransferSelectedCards(b,plan,effect){
  const {source,candidates,receivers,copy}=plan;
  const zone=effect.transferZone;
  const shownZone=zone==='auxHand'?'aux':zone;
  for(const receiver of receivers){
    const rotation=zone==='deck'?gameTransferRotatingDeck(b,receiver):null;
    const pile=rotation?.cards||(receiver[zone]??=[]);
    const limited=['hand','auxHand'].includes(zone);
    let room=limited?Math.max(0,handLimit-pile.length):Infinity;
    const selected=candidates.filter(entry=>{
      if(!copy&&source===receiver&&entry.zone===zone)return true;
      if(room<=0)return false;
      room--;
      return true;
    });
    if(!selected.length)continue;
    if(!copy){
      const removed=new Set();
      for(const entry of [...selected].sort((a,c)=>(c.index??-1)-(a.index??-1))){
        const {action,id,index}=entry;
        if(action){
          if(action.transferred)continue;
          action.transferred=true;
          if(action.coverCharge)source.cover=source.cover?.filter(charge=>charge!==action.coverCharge);
          if(action.temporary&&source.auxHand?.includes(id))source.auxHand.splice(source.auxHand.indexOf(id),1);
        }else if(entry.rotation){
          const deck=entry.rotation;
          if(deck.cards.length<=1||deck.cards[index]!==id)continue;
          deck.cards.splice(index,1);
          deck.index=(deck.index-Number(index<deck.index)+deck.cards.length)%deck.cards.length;
        }else{
          if(source[entry.zone]?.[index]!==id)continue;
          if(entry.zone==='hand')gameSpliceHand(source,index,1);
          else source[entry.zone].splice(index,1);
        }
        removed.add(entry);
        gameCardMove(b,source,entry.zone==='auxHand'?'aux':entry.zone,'transfer',[id]);
      }
      for(let index=selected.length-1;index>=0;index--)if(!removed.has(selected[index]))selected.splice(index,1);
    }
    if(!selected.length)continue;
    const ids=selected.map(entry=>gameInstallTransferredCard(source,receiver,entry,effect.transferTags||[]));
    const newestFirst=['deck','grave','exile','paperExiled'].includes(zone);
    if(rotation){
      const next=rotation.index;
      const ordered=[...pile.slice(next),...pile.slice(0,next)];
      const at=effect.transferPosition==='random'?gameRoll(ordered.length+1)-1:effect.transferPosition==='front'?0:ordered.length;
      ordered.splice(at,0,...ids);
      rotation.cards=ordered;
      rotation.index=0;
    }else{
      const at=effect.transferPosition==='random'?gameRoll(pile.length+1)-1:
        (effect.transferPosition==='front')===newestFirst?pile.length:0;
      if(zone==='hand'&&receiver.sealedHighest?.index>=at)receiver.sealedHighest.index+=ids.length;
      pile.splice(at,0,...(newestFirst?[...ids].reverse():ids));
    }
    gameCardMove(b,receiver,copy?'created':'transfer',shownZone,ids);
    gameLog(b,source.name+' → '+receiver.name+' · 카드 '+ids.length+'장 '+(copy?'복제':'이전')+' · '+cardTransferZones[zone]);
    if(gameZoneEvents[zone])gameCardZoneEvents(b,receiver,ids,gameZoneEvents[zone]);
  }
}
function gameChangeCardTags(unit,selection,effect){
  const {card,zone,index,action,id}=selection;
  const tags=card.cardTags||[];
  const changed=effect.cardTagMode==='remove'?tags.filter(tag=>!effect.changedCardTags.includes(tag)):
    [...new Set([...tags,...effect.changedCardTags])].slice(0,maxCardTags);
  if(changed.length===tags.length&&changed.every((tag,index)=>tag===tags[index]))return;
  if(zone==='library'){
    unit.library[id]={...card,cardTags:changed};
    return;
  }
  if(action?.autoCopy||selection.virtual||action?.virtualCard){
    if(action)action.card={...card,cardTags:changed};
    return;
  }
  const original=unit.library[id]||card;
  const alias=gameId();
  unit.library[alias]={...original,id:alias,tagOrigin:original.tagOrigin||original.id,cardTags:changed};
  if(action){
    action.originId=alias;
    action.card={...card,cardTags:changed};
    if(action.temporary&&unit.auxHand?.includes(id))unit.auxHand[unit.auxHand.indexOf(id)]=alias;
    if(action.coverCharge)action.coverCharge.card=alias;
  }else unit[zone][index]=alias;
  if(zone==='hand'&&unit.sealedHighest?.index===index&&unit.sealedHighest.id===id)unit.sealedHighest.id=alias;
}
function gameExpireCardTags(b){
  for(const unit of Object.values(b.units)){
    for(const [zone,cards] of [['hand',unit.hand],['aux',unit.auxHand||[]]]){
      const grave=[],exile=[];
      for(let index=cards.length-1;index>=0;index--){
        const tags=unit.library[cards[index]]?.cardTags||[];
        if(!tags.includes('휘발')&&!tags.includes('하루살이'))continue;
        const destination=tags.includes('휘발')?exile:grave;
        destination.unshift(...(zone==='hand'?gameSpliceHand(unit,index,1):cards.splice(index,1)));
      }
      if(grave.length){
        gamePlaceCards(b,unit,'grave',grave,false,undefined,zone,zone==='aux');
        if(zone==='hand')gameLog(b,unit.name+' · 하루살이 카드 '+grave.length+'장 만료');
      }
      if(exile.length){
        gamePlaceCards(b,unit,'exile',exile,false,undefined,zone,true);
        gameLog(b,unit.name+' · 휘발 카드 '+exile.length+'장 제외');
      }
    }
  }
}
function gameCardZoneEvents(b,unit,ids,when){
  if(!b||!ids.length)return;
  const entries=ids.map(id=>({unit,card:unit.library[id],when}));
  if(b.zoneEvents){b.zoneEvents.push(...entries);return;}
  const queue=b.zoneEvents=entries;
  b.zoneAlwaysEffects=new Set();
  try{
    for(let index=0;index<queue.length&&index<128;index++){
      const {unit,card,when}=queue[index];
      if(!card)continue;
      const timings=[when,...(['cardDrawn','toHand'].includes(when)?['handEntered']:[]),'zoneEntered'];
      const zoneEvent={unit,card};
      for(const actor of [unit,...Object.values(b.units).filter(actor=>actor!==unit)]){
        if(zoneEvent.replaced)break;
        if(!gameAlive(actor))continue;
        const ids=new Set([...(actor===unit?[card.id]:[]),...(actor.startingCards||[]),
          ...actor.hand,...actor.deck,...actor.grave,...actor.exile,...(actor.auxHand||[])]);
        const sources=[...ids].map(id=>actor===unit&&id===card.id?card:actor.library[id])
          .filter(source=>source?.effects.some(effect=>timings.includes(effect.when)));
        for(const timing of timings){
          if(!gameAlive(actor)||zoneEvent.replaced)break;
          for(const source of sources){
            if(!gameAlive(actor))break;
            const ctx=Object.assign(gameContext(actor,source,[unit]),{zoneEvent,actionCard:card});
            gameTriggers(b,ctx,timing,unit);
          }
          const ctx=Object.assign(gameContext(actor,card,[unit]),{zoneEvent});
          gamePassives(b,actor,timing,unit,ctx);
        }
      }
    }
    if(queue.length>128)gameLog(b,'카드 이동 효과의 연쇄를 128회에서 멈췄습니다.');
  }finally{delete b.zoneEvents;
    delete b.zoneAlwaysEffects;}
}
function gamePlaceCards(b,unit,zone,ids,bottom=false,when=gameZoneEvents[zone],from='field',keepZone=false){
  if(!unit.enemy&&!keepZone){
    const auxiliary=ids.filter(id=>cardUsesAuxiliaryHand(unit.library[id]));
    if(auxiliary.length){
      (unit.auxHand??=[]).push(...auxiliary.filter(id=>!unit.library[id].temporary));
      gameCardMove(b,unit,from,'aux',auxiliary);
      ids=ids.filter(id=>!cardUsesAuxiliaryHand(unit.library[id]));
    }
  }
  if(bottom)unit[zone].unshift(...ids);
  else unit[zone].push(...ids);
  gameCardMove(b,unit,from,zone,ids);
  gameCardZoneEvents(b,unit,ids,when);
}
function gameDraw(unit,count,b) {
  while (count-->0 && unit.hand.length<12) {
    if (!unit.deck.length) {
      const ids=gameShuffle(unit.grave);
      unit.grave=[];
      gamePlaceCards(b,unit,'deck',ids,false,undefined,'grave');
    }
    if (!unit.deck.length) return;
    if(unit.hand.length>=12)return;
    gamePlaceCards(b,unit,'hand',[unit.deck.pop()],false,'cardDrawn','deck');
  }
}
function gameUnit(id,name,pos,cards,bot=false,enemy=false,owned=cards,stats) {
  const library=Object.fromEntries(owned.map(({image,...card})=>[card.id,card]));
  const ordinary=enemy?cards:cards.filter(card=>!cardUsesAuxiliaryHand(card));
  const unit={id,name,pos,startingCards:[...new Set(cards.map(card=>card.id))],hp:enemy?54:baseHp,maxHp:enemy?54:baseHp,mind:50,shield:0,reduce:0,move:2,nextMove:0,stacks:{},hand:[],deck:gameShuffle(ordinary.map(c=>c.id)),grave:[],exile:[],library,bot,enemy,zero:null,collapsed:false};
  unit.configuredDeck=cards.map(card=>card.id).sort();
  if(stats){
    const combat=characterCombatStats(stats);
    Object.assign(unit,{stats:[...stats],combat,hp:combat.maxHp,maxHp:combat.maxHp,move:combat.movement,baseActions:combat.actions});
  }
  if(!enemy){
    unit.auxHand=cards.filter(card=>cardUsesAuxiliaryHand(card)&&!card.temporary).map(card=>card.id);
    gameNormalizeAuxHand(unit);
    gameDraw(unit,unit.combat?.handSize??handTarget);
  }
  return unit;
}
function gameUnitRule(b,unit,ctx,effect,rule){
  const list=(unit.unitRules??=[]);
  const key=ctx.actor.id+':'+ctx.card.id+':'+(effect.unitRuleIndex??ctx.card.effects.indexOf(effect.flowSource||effect));
  const index=list.findIndex(entry=>entry.key===key);
  const through=gameRenewThrough(b.round,list[index]?.through,effect.unitRounds||0,effect);
  if(through===undefined)return;
  const entry={...rule,key,kind:effect.kind,through,uses:effect.unitUses||null};
  if(index<0)list.push(entry);
  else list[index]=entry;
  if(effect.kind==='modifyUnitStat')gameApplyUnitStats(unit);
}
function gameUnitStatBinding(unit,stat){
  if(powerAbilityStats.includes(stat))return [unit.stats??=Array(6).fill(50),powerAbilityStats.indexOf(stat),50];
  if(['maxHp','mindCap','baseActions','speed'].includes(stat))return [unit,stat,
    {maxHp:unit.maxHp,mindCap:100,baseActions:baseActions,speed:unit.combat?.speed??3}[stat]];
  return [unit.combat??={},stat,stat==='movement'?unit.move??2:stat==='handSize'?handTarget:0];
}
const gameHeldUnitStat=effect=>effect.kind==='modifyUnitStat'&&!Object.hasOwn(currentUnitStats,effect.unitStat)&&effect.when==='held'&&effect.to==='self'&&
  !effect.unitRounds&&!effect.unitUses&&!effect.limit&&!effect.repeatWhen&&!effect.delayWhen;
function gameRefreshHeldUnitStats(b,unit){
  const previous=unit.unitRules||[];
  const rules=[];
  for(const card of [...(unit.passives||[]).map(gamePassiveSource),...gameHeldStackSources(unit)]){
    if(!card.effects.some(gameHeldUnitStat))continue;
    const ctx=gameContext(unit,{...card,effects:card.effects.filter(gameHeldUnitStat)},[unit]);
    ctx.heldStatRules=rules;
    gameTriggers(b,ctx,'held',unit);
  }
  if(!rules.length&&!previous.some(rule=>rule.held))return;
  unit.unitRules=[...rules,...previous.filter(rule=>!rule.held)];
  gameApplyUnitStats(unit);
}
function gameApplyUnitStats(unit){
  const bases=(unit.unitStatBases??={});
  const rules=(unit.unitRules||[]).filter(rule=>rule.kind==='modifyUnitStat');
  const stats=new Set([...Object.keys(bases),...rules.map(rule=>rule.stat)]);
  const primary=powerAbilityStats.filter(stat=>stats.has(stat));
  const derived=primary.length?{
    maxHp:'maxHp',movement:'movement',baseActions:'actions',speed:'speed',attackPower:'attackPower',
    critChance:'critChance',critDamageBonus:'critDamageBonus',mindGuard:'mindGuard',handSize:'handSize'
  }:{};
  const original=primary.length?characterCombatStats(powerAbilityStats.map((stat,index)=>bases[stat]??unit.stats?.[index]??50)):null;
  let adjusted;
  for(const stat of [...primary,...[...new Set([...stats,...Object.keys(derived)])].filter(stat=>!primary.includes(stat))]){
    const [object,key,fallback]=gameUnitStatBinding(unit,stat);
    const previous=object[key]??fallback;
    if(!Object.hasOwn(bases,stat))bases[stat]=previous;
    const computed=derived[stat];
    if(computed&&!adjusted)adjusted=characterCombatStats(unit.stats);
    const delta=computed?adjusted[computed]-original[computed]:0;
    let value=bases[stat]+delta;
    const active=rules.filter(rule=>rule.stat===stat);
    for(const rule of active)value=rule.mode==='set'?rule.amount:rule.mode==='percent'?value*(100+rule.amount)/100:value+rule.amount;
    const min=stat==='maxHp'?1:['attackPower','critChance','critDamageBonus','mindGuard'].includes(stat)?-999:0;
    const max={movement:7,baseActions:maxActions,handSize:handLimit,maxHp:maxBattleNumber,mindCap:maxBattleNumber}[stat]??99999;
    object[key]=bounded(Math.floor(value),min,max);
    if(stat==='maxHp')unit.hp=Math.min(unit.hp,object[key]);
    if(stat==='mindCap')unit.mind=Math.min(unit.mind,object[key]);
    if(stat==='movement')unit.move=unit.rooted?0:bounded(unit.move+object[key]-previous,0,7);
    if(!active.length&&!delta)delete bases[stat];
  }
}
function gameChangeCurrentStat(b,unit,actor,card,effect,amount){
  if(!gameAlive(unit))return;
  const stat=effect.unitStat;
  const isHp=stat==='hp';
  if(isHp&&unit.damageStasis?.until>b.round)return;
  const before=unit[stat],cap=isHp?unit.maxHp:unit.mindCap??100;
  const basis=effect.unitStatPercentBasis==='maximum'?cap:before;
  const value=effect.unitStatMode==='set'?amount:before+(effect.unitStatMode==='percent'?Math.trunc(basis*amount/100):amount);
  const next=bounded(value,0,cap);
  if(isHp&&next===0)gameKillUnit(b,unit,actor,card,false);
  else if(isHp||unit.enemy||unit.collapsed)unit[stat]=next;
  else gameMental(b,unit,next-before,true);
  const delta=unit[stat]-before;
  if(delta)gameLog(b,unit.name+' · '+currentUnitStats[stat]+' '+(delta>0?'+':'')+delta+' ('+unit[stat]+'/'+cap+')');
}
function gameSpendUnitRule(unit,rule){
  if(rule.uses===null||--rule.uses>0)return;
  unit.unitRules=unit.unitRules.filter(entry=>entry!==rule);
}
function gameHealCeiling(b,unit,healed){
  let cap=unit.maxHp;
  for(const rule of unit.unitRules||[]){
    if(rule.kind!=='healingCeiling'||rule.through!==null&&rule.through<b.round)continue;
    const amount=rule.percent?Math.floor(unit.maxHp*rule.amount/100):rule.amount;
    const bound=rule.mode==='missing'?Math.max(0,unit.maxHp-amount):amount;
    if(unit.hp+healed>bound)gameSpendUnitRule(unit,rule);
    cap=Math.min(cap,bound);
  }
  return cap;
}
function gameApplyDamageCeilings(b,source,target,amount,resource,origin,after){
  if(origin.capReplacement||amount<=0)return amount;
  for(const [owner,direction] of [[source,'outgoing'],[target,'incoming']]){
    for(const rule of owner.unitRules||[]){
      if(rule.kind!=='damageCeiling'||rule.direction!==direction||rule.resource!=='any'&&rule.resource!==resource||
        rule.filter==='ratio'&&!origin.proportional||rule.through!==null&&rule.through<b.round)continue;
      const maximum=rule.percent?Math.floor((resource==='hp'?target.maxHp:target.mindCap??100)*rule.amount/100):rule.amount;
      const excess=Math.max(0,Math.floor(amount-maximum));
      if(!excess)continue;
      amount=maximum;
      gameSpendUnitRule(owner,rule);
      const replacement={kind:'other',capReplacement:true,baseStrike:true,piercing:true,fixed:true};
      after.push(()=>{
        if(rule.overflow==='hp')gameDamage(b,target,excess,source,true,false,true,replacement);
        if(rule.overflow==='mind')gameMentalDamage(b,target,excess,source,replacement);
        if(rule.overflow==='shield')gameGainShield(b,target,excess);
        if(rule.overflow==='stack'&&rule.tag)gameGrantStacks(b,target,{tag:rule.tag},excess,undefined,undefined,source.id);
        gamePassiveEvent(b,owner,'damageCapped',owner===source?target:source,{excess,resource,actionCard:origin.actionCard});
      });
    }
  }
  return amount;
}
function gameUnitTiles(b,pos,exclude){
  return Array.from({length:gridSize},(_,tile)=>tile).filter(tile=>!gameBattleWalls(b).includes(tile)&&
    !Object.values(b.units).some(unit=>unit!==exclude&&gameAlive(unit)&&unit.pos===tile))
    .sort((a,c)=>gridDistance(pos,a)-gridDistance(pos,c)||a-c);
}
function gameSummonUnits(b,actor,target,effect,count,split=false){
  const positions=gameUnitTiles(b,target.pos,split?target:null);
  if(split&&positions.length<count)return [];
  const cards=(effect.unitCards||[]).map(id=>actor.library[id]).filter(Boolean);
  const stats=powerAbilityStats.map(stat=>effect.unitStats?.[stat]??50);
  const side=split||effect.unitSide==='target'?target.enemy:effect.unitSide==='enemy'?!actor.enemy:actor.enemy;
  return positions.slice(0,count).map((pos,index)=>{
    const id=gameId();
    const unit=gameUnit(id,effect.unitName+' '+(index+1),pos,cards,true,side,cards,stats);
    const hp=split&&effect.splitHealth!=='fixed'?
      Math.max(1,Math.floor(target.maxHp/count)+Number(index<target.maxHp%count)):effect.unitHp;
    Object.assign(unit,{hp,maxHp:hp,mind:effect.unitMind,move:effect.unitMovement,speed:effect.unitSpeed,baseActions:effect.unitActions});
    unit.combat.movement=effect.unitMovement;
    unit.summon={owner:actor.id,tag:effect.unitTag,pattern:effect.unitPattern,aim:effect.unitTarget,cardIds:cards.map(card=>card.id),index:0,
      through:effect.unitRounds?b.round+effect.unitRounds-1:null};
    b.units[id]=unit;
    return unit;
  });
}
function gameSuspendUnit(b,unit,clock,rounds,tag,owner){
  if(!gameAlive(unit)||unit.excluded)return false;
  unit.excluded={clock,tag,owner:owner.id,returnRound:rounds?b.round+rounds:null};
  for(const action of b.activeCards||[])if(action.actor===unit)action.done=true;
  gameLog(b,unit.name+' · 전투에서 임시 제외');
  return true;
}
function gameReturnUnit(b,unit){
  if(!unit.excluded)return false;
  const position=gameUnitTiles(b,unit.pos,unit)[0];
  if(position===undefined)return false;
  unit.pos=position;
  delete unit.excluded;
  gameLog(b,unit.name+' · 전투 복귀');
  return true;
}
function gameSplitUnit(b,ctx,target,effect,count){
  if(target===ctx.actor||target.excluded||target.splitGroup||!gameAlive(target))return;
  const summons=gameSummonUnits(b,ctx.actor,target,effect,count,true);
  if(!summons.length)return;
  const id=gameId();
  const rounds=effect.unitRounds||2;
  gameSuspendUnit(b,target,effect.unitClock,0,effect.unitTag,ctx.actor);
  const group={ids:summons.map(unit=>unit.id),owner:ctx.actor.id,target:target.id,
    threshold:effect.splitThreshold,total:summons.reduce((sum,unit)=>sum+unit.maxHp,0),
    damage:0,through:b.round+rounds-1,effect};
  (b.splitGroups??={})[id]=group;
  for(const unit of summons){unit.splitGroup=id;unit.summon.through=null;}
  gameLog(b,target.name+' · '+effect.unitName+' '+summons.length+'기로 분리');
}
function gameResolveSplit(b,id,success){
  const group=b.splitGroups?.[id];
  if(!group)return;
  delete b.splitGroups[id];
  for(const unitId of group.ids){
    const unit=b.units[unitId];
    if(unit){unit.hp=0;delete unit.splitGroup;}
  }
  const target=b.units[group.target],owner=b.units[group.owner]||target;
  if(!gameReturnUnit(b,target))return;
  const effect=group.effect;
  if(success){
    const damage=(owner.stacks?.[effect.splitStack]||0)*effect.splitReward;
    if(damage)gameDamage(b,target,damage,owner,true,false,true,{kind:'other'});
    if(gameAlive(target)&&effect.splitDebt){
      gameUnitRule(b,target,{actor:owner,card:{id:'splitDebt:'+effect.splitStack,effects:[effect]}},
        {...effect,kind:'modifyUnitStat',unitRounds:0,unitUses:0},{stat:'maxHp',mode:'percent',amount:-effect.splitDebt});
      if(effect.unitTag)gameGrantStacks(b,target,{tag:effect.unitTag,stackCap:1},1,undefined,undefined,owner.id);
    }
  }else{
    const damage=Math.floor(group.damage/effect.splitFailureDivisor);
    if(damage){
      gameMentalDamage(b,target,damage,owner,{kind:'other',baseStrike:true});
      gameDamage(b,target,damage,owner,false,false,true,{kind:'other'});
    }
  }
}
function gameRecordSplitDamage(b,unit,damage){
  const group=b.splitGroups?.[unit.splitGroup];
  if(!group)return;
  group.damage+=damage;
  const remaining=group.ids.reduce((sum,id)=>sum+(b.units[id]?.hp||0),0);
  if((group.total-remaining)*100>=group.total*group.threshold)gameResolveSplit(b,unit.splitGroup,true);
}
function gameShiftExcludedClock(unit,round){
  function shift(value){
    if(!value||typeof value!=='object')return;
    for(const [key,item] of Object.entries(value)){
      if(Number.isInteger(item)&&['through','until','round','start'].includes(key)&&item>=round)value[key]=item+1;
      else if(typeof item==='object')shift(item);
    }
  }
  for(const key of ['shieldSlots','mindStatuses','damageOverTime','damageDebt','delayedStrike','healCuts','incomingModifiers',
    'powerAdjustments','cardAdjustments','mindCostDiscounts','unitRules','repeatedEffects','lifeSteal','damageStasis','cardReactions'])
    shift(unit[key]);
  for(const key of ['indulgenceHeal','indulgenceGuard','collapseRound','anchorRound','actionRestoredRound'])
    if(unit[key]>=round)unit[key]++;
  for(const key of Object.keys(unit.cardCooldowns||{}))if(unit.cardCooldowns[key]>=round)unit.cardCooldowns[key]++;
}
function gameResolveUnitLifetimes(b){
  for(const unit of Object.values(b.units)){
    if(unit.excluded?.clock==='freeze')gameShiftExcludedClock(unit,b.round);
    if(unit.excluded?.returnRound!=null&&unit.excluded.returnRound<=b.round+1)gameReturnUnit(b,unit);
    if(unit.summon?.through!=null&&unit.summon.through<=b.round&&unit.hp>0){
      unit.hp=0;
      gameLog(b,unit.name+' · 소환 종료');
    }
    if(!unit.unitRules||unit.excluded?.clock==='freeze')continue;
    unit.unitRules=unit.unitRules.filter(rule=>rule.through===null||rule.through>b.round)
      .filter(rule=>rule.kind!=='modifyUnitStat'||rule.uses===null||--rule.uses>0);
    if(unit.unitStatBases)gameApplyUnitStats(unit);
  }
  for(const [id,group] of Object.entries(b.splitGroups||{}))if(group.through<=b.round)gameResolveSplit(b,id,false);
}
function gameRenewThrough(round,previous,duration,effect,fallback='refresh'){
  const active=previous===null||previous>=round;
  const policy=effect.durationPolicy&&effect.durationPolicy!=='default'?effect.durationPolicy:fallback;
  if(active&&policy==='ignore')return undefined;
  const remaining=active?(previous===null?Infinity:previous-round+1):0;
  const incoming=duration===0?Infinity:duration;
  const total=policy==='extend'?remaining+incoming:policy==='longest'?Math.max(remaining,incoming):incoming;
  const capped=Math.min(total,effect.durationCap||Infinity);
  return Number.isFinite(capped)?round+capped-1:null;
}
const gameMindStatus=(b,u,kind)=>u.mindStatuses?.[kind]?.through>=b.round?u.mindStatuses[kind].amount:0;
const gameMentalPurges={
  clearMindBuffs:['collapseImmune','mindGuard','mindRegen'],
  clearMindDebuffs:['mindRecoveryCut','mindBurn'],
  purgeRegen:['mindRegen']
};
const gameBuffPurges={
  clearActionPenalty:['actionPenalty','nextActionPenalty'],
  clearActionBonus:['bonusActions','nextActions'],
  purgeDefense:['dodge','cover','nextShield','temporaryShield','lethalGuard','afterimage','barrierBurst','stackWard','deferrals'],
  purgeOffense:['critChance','critMultiplier','critCharges','critStacks','nextPower','nextPowerPercent','nextPowerStages',
    'powerAdjustments','cardAdjustments','clashMemory','outgoingShieldDamage','outgoingShieldDamagePercent','outgoingDamage','outgoingDamagePercent','bossOutgoingDamage','bossOutgoingDamagePercent','lowRerolls','diceLock','trueStrike','lifeSteal']
};
function gameClearCrisis(b,u){
  if(u.zero&&!b.resolving)delete b.plans?.[u.id];
  u.zero=null;
  for(const key of ['zeroRound','collapseRound','crisisVow','crisisProofs','crisisRecoveryBonus','crisisRulesVersion'])delete u[key];
}
function gamePreventCollapse(b,u){
  const immune=gameMindStatus(b,u,'collapseImmune');
  if(!immune&&!u.collapseResist)return false;
  if(!immune)u.collapseResist--;
  u.mind=Math.max(1,u.mind);
  gameClearCrisis(b,u);
  gameLog(b,u.name+' · '+(immune?'붕괴 불가':'붕괴 저항')+'로 위기 방지');
  return true;
}
function gameRecordRecovery(b,unit,kind,amount){
  if(!b.recoveryFromRound||b.phase==='finished'||amount<=0)return;
  const stats=unit.battleRecovery??={};
  stats[kind]=safeBattleNumber((stats[kind]||0)+amount);
}
function gameMental(b,u,delta,unmodified=false,damage=null) {
  if(u.enemy&&!damage?.origin.baseStrike||u.collapsed||!delta)return 0;
  if(delta>0&&b.encounter?.id==='artist01'&&b.encounter.aura==='black')delta=Math.floor(delta/2);
  if(!unmodified){
    const resist=delta<0?Math.min(100,(u.combat?.mindGuard||0)+gameMindStatus(b,u,'mindGuard')):
      bounded(gameMindStatus(b,u,'mindRecoveryCut'),0,100);
    delta=Math.sign(delta)*Math.floor(Math.abs(delta)*(100-resist)/100);
    if(!delta)return 0;
  }
  if(damage&&delta<0){
    delta=-gameApplyDamageCeilings(b,damage.actor,u,-delta,'mind',damage.origin,damage.capped);
    if(damage.origin.baseStrike&&!damage.origin.piercing){
      const shieldHit=battleShieldDamage(-delta,u.shield,damage.actor.outgoingShieldDamage,damage.actor.outgoingShieldDamagePercent);
      damage.absorbed=gameRemoveShield(u,shieldHit.loss);
      if(damage.absorbed&&u.shield===0){
        damage.origin.shieldBroken=true;
        gameBrightShieldBreak(b,u,damage.actor);
      }
      delta+=shieldHit.blocked;
    }
    if(!delta)return 0;
    const event=gameDamageEvent(b,u,damage.actor,'beforeDamage',-delta,'mind',damage.origin);
    delta=-event.damage;
    if(!delta)return 0;
  }
  const old=u.mind;
  u.mind=bounded(old+delta,gameBrightSafe(b,u)?1:0,u.mindCap??100);
  gameRecordRecovery(b,u,'mind',u.mind-old);
  if(u.enemy)return u.mind-old;
  if(u.mind===0){
    if(!gamePreventCollapse(b,u)){
      if(u.temptation&&!u.awakening)gameStartCollapse(b,u);
      else if(!u.zero){u.zero='pending';gameLog(b,u.name+'의 정신력이 0이 되어 폭주 위기에 놓였습니다.');}
    }
  }else{
    if(u.zero==='crisis'){
      if(!b.resolving)delete b.plans[u.id];
      gameLog(b,u.name+' · 정신력을 되찾아 붕괴를 피함');
    }
    u.zero=null;delete u.zeroRound;delete u.collapseRound;delete u.crisisVow;delete u.crisisProofs;delete u.crisisRecoveryBonus;
  }
  gameInk(b,'black',Math.abs(u.mind-old));
  return u.mind-old;
}
function gameStartCollapse(b,u){
  if(u.zero==='crisis'||u.collapsed||u.awakening||gamePreventCollapse(b,u))return;
  if(!b.resolving)delete b.plans[u.id];
  u.zero='crisis';
  u.collapseRound=b.round+crisisRounds-(b.resolving?0:1);
  u.crisisProofs=0;
  u.crisisRulesVersion=1;
  gameLog(b,u.name+' · 붕괴 직전. '+u.collapseRound+'라운드 종료 전 탈피하거나 정신력을 회복해야 합니다.');
}
function gameConceptualize(b,u){
  if(gamePreventCollapse(b,u))return;
  gamePose(b,u,'idle');
  u.collapsed=true;
  u.awakening=false;
  u.zero=null;
  u.cover=[];
  delete u.collapseRound;
  delete u.crisisProofs;
  delete u.crisisVow;
  delete u.crisisRecoveryBonus;
  gamePose(b,u,'shift');
  gamePose(b,u,'idle');
  gameLog(b,u.name+' · 붕괴해 개념화. 붕괴 카드의 표적을 자동 지정합니다.');
}
function gameAwaken(b,u,recovery){
  gamePose(b,u,'idle');
  u.awakening=true;
  u.temptation=0;
  u.zero=null;
  delete u.collapseRound;
  delete u.zeroRound;
  gameMental(b,u,recovery+(u.crisisRecoveryBonus||0));
  gamePose(b,u,'shift');
  gamePose(b,u,'idle');
  delete u.crisisVow;delete u.crisisProofs;delete u.crisisRecoveryBonus;
  gameLog(b,u.name+' · 탈피해 각성 (전투 중 판정 위력 +'+awakeningPower+')');
}
function gameShieldSlots(unit){
  if(unit.shieldSlots?.reduce((total,slot)=>total+slot.amount,0)===unit.shield)return unit.shieldSlots;
  const temporary=Math.min(unit.shield,unit.temporaryShield||0);
  return unit.shieldSlots=[
    ...(temporary?[{key:'legacy:temporary',amount:temporary,through:null,temporary:true}]:[]),
    ...(unit.shield>temporary?[{key:'legacy',amount:unit.shield-temporary,through:null,temporary:false}]:[])
  ];
}
function gameSyncShield(unit){
  unit.shieldSlots=unit.shieldSlots.filter(slot=>slot.amount>0);
  unit.shield=unit.shieldSlots.reduce((sum,slot)=>sum+slot.amount,0);
  unit.temporaryShield=unit.shieldSlots.reduce((sum,slot)=>sum+(slot.temporary?slot.amount:0),0);
}
const gameShieldExpiry=slot=>slot.temporary?-1:slot.through??Infinity;
function gameGainShield(b,unit,amount,effect={},key='legacy',temporary=false){
  if(!gameAlive(unit)||amount<=0)return 0;
  if(unit.applauseShieldCut>=b.round)amount=Math.floor(amount/2);
  if(unit.inkBuff?.includes('yellow'))amount=Math.floor(amount*1.3);
  const slots=gameShieldSlots(unit);
  const source=effect.shieldSource||key;
  let slot=slots.find(entry=>entry.key===source&&entry.temporary===temporary);
  const previous=slot?.amount??0;
  const mode=effect.stackMode||'add';
  const desired=mode==='max'?Math.max(previous,amount):mode==='replace'?amount:previous+amount;
  const next=Math.min(effect.shieldCap??999,desired,999-unit.shield+previous);
  const through=gameRenewThrough(b.round,slot?.through,effect.shieldDuration??0,effect,effect.refreshDuration===false?'ignore':'refresh');
  if(!slot){
    slot={key:source,amount:0,through:null,temporary};
    slots.push(slot);
  }
  slot.amount=next;
  slot.cap=effect.shieldCap??null;
  if(through!==undefined)slot.through=through;
  if(slots.length>16){
    slots.sort((left,right)=>gameShieldExpiry(left)===gameShieldExpiry(right)?0:gameShieldExpiry(left)-gameShieldExpiry(right));
    const merged=slots.pop();
    slots.at(-1).amount+=merged.amount;
    slots.at(-1).cap=null;
  }
  gameSyncShield(unit);
  const gained=Math.max(0,next-previous);
  gameRecordRecovery(b,unit,'shield',gained);
  return gained;
}
function gameExpireShields(unit,expired){
  unit.shieldSlots=gameShieldSlots(unit).filter(slot=>!expired(slot));
  gameSyncShield(unit);
}
function gameRemoveShield(u,n){
  if(n<=0||!u.shield)return 0;
  const slots=[...gameShieldSlots(u)].sort((left,right)=>
    gameShieldExpiry(left)===gameShieldExpiry(right)?0:gameShieldExpiry(left)-gameShieldExpiry(right));
  const removed=Math.min(u.shield,n);
  let remaining=removed;
  for(const slot of slots){
    const cut=Math.min(remaining,slot.amount);
    slot.amount-=cut;
    remaining-=cut;
    if(!remaining)break;
  }
  gameSyncShield(u);
  return removed;
}
const gameBoss=unit=>!!(unit?.boss??(unit?.enemy&&unit.id==='enemy'));
function gameDamageLedger(b,actor,victim,values){
  if(!Object.values(values).some(Boolean))return;
  const record=(unit,direction)=>{
    const ledger=unit.damageLedger??={};
    const entry=ledger[direction]??={battle:{},round:{},previous:{},last:{}};
    if(entry.at!==b.round){
      entry.previous=entry.at===b.round-1?entry.round:{};
      entry.round={};entry.at=b.round;
    }
    entry.last=values;
    for(const [key,amount] of Object.entries(values)){
      entry.round[key]=safeBattleNumber((entry.round[key]||0)+amount);
      entry.battle[key]=safeBattleNumber((entry.battle[key]||0)+amount);
    }
  };
  record(victim,'taken');
  record(actor,'dealt');
}
function gameReadDamage(b,unit,query){
  if(!unit)return 0;
  if(query.period==='memory')return unit.damageMemories?.['record:'+query.name]||0;
  const entry=unit.damageLedger?.[query.direction];
  if(!entry)return 0;
  const values=query.period==='round'?(entry.at===b.round?entry.round:{}):
    query.period==='previous'?(entry.at===b.round?entry.previous:entry.at===b.round-1?entry.round:{}):entry[query.period];
  return query.resource==='all'?Object.values(values).reduce((sum,amount)=>sum+amount,0):values[query.resource]||0;
}
function gameCombatScanEntries(b,ctx,test){
  return gameScanCandidates(b,ctx,test).map(unit=>{
    if(test.condition==='damageScan')return {unit,value:gameReadDamage(b,unit,test.damage)};
    const tags=new Set([...Object.keys(unit.stacks||{}),...Object.keys(unit.stackTraits||{})]);
    const relevant=[...tags].filter(tag=>gameStackActive(unit,tag)&&
      stackClassification(tag,unit.stackTraits?.[tag]||unit.stackDefinitions?.[tag])===test.classification);
    const value=test.metric==='types'?relevant.length:relevant.reduce((sum,tag)=>sum+
      (test.metric==='power'?stackPotency(unit,tag):unit.stacks[tag]||0),0);
    return {unit,value};
  }).filter(({value})=>value>=test.minimum&&value<=test.maximum);
}
function gameCompare(left,op,right){
  switch(op){
    case 'lt':return left<right;
    case 'lte':return left<=right;
    case 'eq':return left===right;
    case 'ne':return left!==right;
    case 'gt':return left>right;
    default:return left>=right;
  }
}
function gameCombatScanPasses(b,ctx,test){
  const matches=gameCombatScanEntries(b,ctx,test);
  const value=test.result==='total'?matches.reduce((sum,item)=>sum+item.value,0):matches.length;
  const threshold=test.thresholdExpr?Math.trunc(gameFlowValue(b,ctx,ctx.actor,test.thresholdExpr)):test.threshold;
  return gameCompare(value,test.op,threshold);
}
function gameLimitedIncoming(b,u,amount,attack,fixed,origin){
  if(!u.incomingModifiers?.length||amount<=0)return {fixed:0,percent:0};
  const adjustment={fixed:0,percent:0};
  u.incomingModifiers=u.incomingModifiers.filter(rule=>{
    if(rule.through!=null&&rule.through<b.round)return false;
    const matches=rule.trigger==='any'||rule.trigger==='strike'&&attack||
      rule.trigger==='card'&&(attack||origin.kind==='card')||rule.trigger==='stack'&&origin.kind==='stack';
    if(!matches)return true;
    if(!fixed||rule.trigger!=='strike')adjustment[rule.mode]+=rule.amount;
    return rule.remaining==null||--rule.remaining>0;
  });
  return adjustment;
}
function gameHealthProtected(b,unit){
  return gameBrightSafe(b,unit)&&unit.id!=='conceptDawn'||
    gameIsBright(b)&&unit.enemy&&b.encounter.stage<3&&b.encounter.holder&&gameAlive(b.units[b.encounter.holder]);
}
function gameNotifyDefeat(b,actor,unit){
  if(actor.enemy===unit.enemy&&(!actor.collapsed||actor===unit))return;
  gamePassiveEvent(b,actor,'enemyDefeated',unit);
  gamePassiveEvent(b,actor,'enemyStopped',unit);
}
function gameAllyShock(b,unit,penalty){
  if(unit.enemy)return;
  for(const ally of Object.values(b.units)){
    if(ally===unit||ally.enemy||!gameAlive(ally))continue;
    const last=b.shock?.[ally.id]||0;
    if(last>=penalty)continue;
    gameMental(b,ally,last-penalty);
    if(b.shock)b.shock[ally.id]=penalty;
  }
}
function gameKillUnit(b,unit,actor,card,forced){
  if(!gameAlive(unit))return;
  if(!forced){
    const checking=b.checkingDeath??=new Set();
    if(checking.has(unit.id))return;
    checking.add(unit.id);
    let prevented;
    try{
      prevented=unit.damageStasis?.until>b.round||unit.indulgenceGuard===b.round||gameHealthProtected(b,unit);
      if(!prevented){
        const event=gameDamageEvent(b,unit,actor,'beforeDamage',unit.hp,'hp',{kind:'death',actionCard:card});
        if(gameAlive(unit)&&event.damage>=unit.hp)gamePassiveEvent(b,unit,'lethalHealthDamage',actor,event);
        prevented=event.damage<unit.hp;
        if(!prevented&&gameAlive(unit)&&unit.lethalGuard){
          delete unit.lethalGuard;
          prevented=true;
        }
      }
    }finally{
      checking.delete(unit.id);
      if(!checking.size)delete b.checkingDeath;
    }
    if(!gameAlive(unit))return;
    if(prevented){gameLog(b,unit.name+' · 사망 방지');return;}
  }
  unit.hp=0;
  if(unit.splitGroup)gameRecordSplitDamage(b,unit,0);
  gameNotifyDefeat(b,actor,unit);
  gameObserveUnitEvent(b,unit,'Died',{damage:0,resource:'hp',actionCard:card});
  gamePose(b,unit,'down');
  if(gameIsRail(b)&&unit.enemy)gameRailSubdue(b,unit);
  gameAllyShock(b,unit,10);
  gameLog(b,unit.name+' · '+(forced?'강제 사망':'사망'));
}
function gameDamage(b,u,amount,actor,piercing=false,attack=false,fixedDamage=false,origin={kind:'other'}) {
  if(!gameAlive(u)||origin.kind==='card'&&origin.actionCard?.noAttackDamage==='all')return 0;
  amount=Math.max(0,safeBattleNumber(amount));
  const capped=[];
  const bonus=attack&&amount>0?u.expose||0:0;
  if(bonus){
    u.expose=0;
    gameLog(b,u.name+' · 취약으로 피해 +'+bonus);
  }
  const hostile=actor.enemy!==u.enemy||actor.collapsed&&actor!==u;
  const limited=gameLimitedIncoming(b,u,amount,attack,fixedDamage,origin);
  const outgoing=hostile?gameHeldModifiers(b,actor,u):{};
  if(outgoing.allDamageBonus&&!origin.alreadyScaled)amount=applyPowerRatio(amount,outgoing.allDamageBonus);
  const vaultReflect=attack&&amount>0&&hostile&&u.stacks['철벽 빗장']>0&&gameDistance(u,actor)<=1;
  const goldMitigation=attack&&amount>0&&hostile&&!fixedDamage&&u.stacks['비축 금화']>0;
  if(goldMitigation)gameTakeStacks(u,'비축 금화',1);
  const bossOutgoing=gameBoss(u),bossIncoming=gameBoss(actor);
  const modified=hostile&&!fixedDamage&&!origin.ignoreReduction;
  const incoming=modified?gameHeldModifiers(b,u,actor):{};
  const outgoingValue=value=>origin.ignoreOutgoingCuts?Math.max(0,value||0):value;
  const bonuses=modified&&amount>0?[outgoingValue(actor.outgoingDamage),u.incomingDamage,outgoingValue(outgoing.outgoingDamage),incoming.incomingDamage,
    bossOutgoing?outgoingValue(actor.bossOutgoingDamage):0,bossIncoming?u.bossIncomingDamage:0]:[];
  const ratios=modified?[u.contemptThrough>=b.round?15:0,outgoingValue(actor.outgoingDamagePercent),u.incomingDamagePercent,outgoingValue(outgoing.outgoingDamagePercent),incoming.incomingDamagePercent,
    bossOutgoing?outgoingValue(actor.bossOutgoingDamagePercent):0,bossIncoming?u.bossIncomingDamagePercent:0,actor.conceptEntity?-(incoming.conceptIncomingCut||0):0,
    u.enemy&&gameIsCollector(b)&&b.encounter.breakRound===b.round?25:0]:[];
  const sum=values=>values.reduce((total,value)=>total+(value||0),0);
  const base=Math.floor(amount)+bonus+limited.fixed;
  let adjusted=fixedDamage?applyPowerRatio(Math.max(0,Math.floor(amount)+limited.fixed),limited.percent):
    applyPowerRatio(Math.max(0,base+sum(bonuses)-u.reduce),sum(ratios)+limited.percent);
  if(gameNewConcept(b)){
    const e=b.encounter;
    if(u===b.units.enemy&&hostile){
      if([e.overloadRound,e.exposedRound,e.warmRound,e.refluxRound,e.mazeClearedRound,e.tangleRound].includes(b.round)){
        const scale=e.overloadRound===b.round?2:e.exposedRound===b.round?1.35:
          e.warmRound===b.round||e.refluxRound===b.round?1.5:1.3;
        adjusted=Math.floor(adjusted*scale);
      }
      if(e.exposedRound===b.round||e.coreRound===b.round)piercing=true;
    }
    if(e.stain===u.id&&actor===b.units.enemy)adjusted=Math.floor(adjusted*1.25);
  }
  if(gameIsJudge(b)&&actor.enemy&&u.judgmentMark&&!origin.judgeIndirect){
    if(!fixedDamage&&u.guardRound===b.round)adjusted=Math.ceil(adjusted/2);
    adjusted=Math.floor(adjusted*1.35);
  }
  if(!fixedDamage)u.reduce=0;
  if(gameIsRail(b)&&u.enemy&&!actor.enemy&&!fixedDamage){
    const shield=b.units.railShield;
    if(gameAlive(shield)&&gameDistance(shield,u)<=(shield.wideWallRound===b.round?2:1))adjusted=Math.ceil(adjusted*0.7);
  }
  const collateral=gameIsCollector(b)&&u.enemy&&!actor.enemy&&adjusted>0&&
    u.shieldSlots?.some(slot=>slot.key==='collectorCollateral');
  if(attack&&gameIsBright(b)&&attackerIsBrightFoe(b,actor)&&u.id===b.encounter.holder&&gameAlive(b.units.conceptDawn)&&adjusted>0){
    const dawn=b.units.conceptDawn;
    if(b.encounter.coverRound!==b.round){
      b.encounter.coverRound=b.round;
      const defense=Array.from({length:5},()=>gameRoll(10)).reduce((sum,face)=>sum+face,20);
      gameLog(b,dawn.name+' · 절대 원호 방어 '+defense);
      adjusted=defense>=adjusted?0:Math.floor(adjusted/2);
    }else return gameDamage(b,dawn,amount,actor,piercing,attack,fixedDamage,origin);
  }
  if(modified&&u.inkBuff?.includes('cyan'))adjusted=Math.floor(adjusted*0.75);
  if(goldMitigation)adjusted=Math.floor(adjusted*0.6);
  if(modified&&!origin.ignoreOutgoingCuts&&actor.defenseWeakenRound===b.round)adjusted=Math.floor(adjusted/2);
  adjusted=Math.max(0,safeBattleNumber(adjusted));
  adjusted=gameApplyDamageCeilings(b,actor,u,adjusted,'hp',origin,capped);
  const artistCyan=b.encounter?.id==='artist01'&&actor===b.units.enemy&&hostile&&b.encounter.aura==='cyan';
  const shieldDamage=artistCyan?Math.floor(adjusted/2):adjusted*(origin.doubleShield?2:1);
  const shieldHit=piercing?{loss:0,blocked:0}:battleShieldDamage(shieldDamage,u.shield,
    attack&&shieldDamage>0?actor.outgoingShieldDamage:0,attack?actor.outgoingShieldDamagePercent:0);
  const absorbed=gameRemoveShield(u,shieldHit.loss);
  if(collateral){
    const seen=b.encounter.collateralHit??={};
    if(!seen[actor.id])gameCollectorGrant(b,actor,1);
    seen[actor.id]=true;
  }
  const shieldBroken=absorbed>0&&u.shield===0;
  if(origin.kind==='strike')origin.shieldBroken=shieldBroken;
  if(shieldBroken)gameBrightShieldBreak(b,u,actor);
  let healthDamage=adjusted-Math.min(adjusted,shieldHit.blocked);
  if(attack&&modified&&healthDamage>0&&u.afterimage){
    const blocked=Math.min(healthDamage,u.afterimage);
    healthDamage-=blocked;
    delete u.afterimage;
    gameLog(b,u.name+' · 잔상으로 피해 '+blocked+' 방어');
  }
  if(attack&&modified&&healthDamage>0&&u.deferrals?.length){
    const originalDamage=healthDamage;
    for(const {amount,mode,rounds} of u.deferrals){
      const delayed=Math.min(healthDamage,mode==='fixed'?amount:Math.floor(originalDamage*amount/100));
      if(!delayed)continue;
      const share=Math.floor(delayed/rounds), remainder=delayed%rounds;
      for(let i=0;i<Math.min(rounds,delayed);i++){
        (u.damageDebt??=[]).push({round:b.round+i+1,amount:share+Number(i<remainder),dealer:actor.id,kind:origin.kind});
      }
      healthDamage-=delayed;
    }
    delete u.deferrals;
    if(healthDamage<originalDamage){
      u.damageDebt.sort((a,c)=>a.round-c.round);
      gameLog(b,u.name+' · 피해 '+(originalDamage-healthDamage)+' 유예');
    }
  }
  let actual=Math.min(u.hp,healthDamage);
  if(u.damageStasis?.until>b.round)actual=0;
  else if(actual>0){
    const event=gameDamageEvent(b,u,actor,'beforeDamage',healthDamage,'hp',{...origin,piercing,fixed:fixedDamage});
    event.damage=Math.min(u.hp,event.damage);
    if(event.damage>=u.hp)gamePassiveEvent(b,u,'lethalHealthDamage',actor,event);
    actual=event.damage;
  }
  if(u.indulgenceGuard===b.round)actual=0;
  if(attack&&modified&&actual===u.hp&&u.lethalGuard){
    actual=u.hp-Math.min(u.hp,u.lethalGuard);
    u.lethalGuard=0;
    gameLog(b,u.name+' · 치명상 방지');
  }
  if(gameHealthProtected(b,u))actual=Math.min(actual,u.hp-1);
  u.hp-=actual;
  if(actual&&u.splitGroup)gameRecordSplitDamage(b,u,actual);
  if(actual&&(origin.bleeding||origin.keyword==='출혈'))b.totalBleedHpDamage=(b.totalBleedHpDamage||0)+actual;
  if(actual)gameDamageEvent(b,u,actor,'afterDamage',actual,'hp',{...origin,piercing,fixed:fixedDamage});
  if(u.hp===0&&hostile)gameNotifyDefeat(b,actor,u);
  gameDamageLedger(b,actor,u,{hp:actual,shield:absorbed});
  if(actual&&u.hp===0)gameObserveUnitEvent(b,u,'Died',{damage:actual,resource:'hp',actionCard:origin.actionCard});
  if(gameNewConcept(b)&&actual){
    const e=b.encounter;
    if(u===b.units.enemy){
      e.roundDamage+=actual;
      if(e.tape)e.tapeDamage=(e.tapeDamage||0)+actual;
    }else if(!u.enemy)e.partyDamage+=actual;
  }
  if(actual||absorbed)u.applauseHurt=(u.applauseHurt||0)+1;
  gameInk(b,'cyan',Math.floor((actual+(b.encounter?.id==='artist01'?absorbed:0))/2));
  if(vaultReflect||goldMitigation)gameDamage(b,actor,3,u,false,false,true,{kind:'stack'});
  if(actual&&gameIsJudge(b)&&u.enemy&&!actor.enemy&&!origin.judgeIndirect){
    const hits=b.encounter.hits??={};
    hits[actor.id]=(hits[actor.id]||0)+actual;
  }
  if(gameIsFirstStop(b)&&u.enemy&&actual){
    b.encounter.damage+=actual;
    if(gameAlive(u)&&!b.encounter.phaseFired&&u.hp/u.maxHp<=0.7){
      b.encounter.phaseFired=true;
      gameStopFarthest(b,u);
      gameLog(b,u.name+' · 어둠 끝으로 옮겨 섰다');
    }
  }
  if(actual)gamePose(b,u,u.hp?'hurt':'down');
  if(attack&&actor.enemy&&!u.enemy&&actual>0&&u.hp>0)b.exposedToAttack?.add(u.id);
  if(actual)gameLog(b,u.name+' 피해 '+actual+(absorbed?' · 보호막 '+absorbed:''));
  if(gameIsRail(b)&&u.enemy&&!gameAlive(u))gameRailSubdue(b,u);
  if(actor.enemy!==u.enemy&&(actual||absorbed)){
    if(actor.enemy)gameObserve(b,actor,5);
    else if(attack)gameObserve(b,u,5);
  }
  if(!u.enemy&&actual>=u.maxHp/4)gameMental(b,u,-10);
  if(u.hp===0||actual>=u.maxHp/4)gameAllyShock(b,u,u.hp===0?10:5);
  if(u.hp===0)gameLog(b,u.name+' 전투 불능');
  const raw=fixedDamage?adjusted:applyPowerRatio(Math.max(0,base+sum(bonuses.filter(value=>value>0))),
    sum(ratios.filter(value=>value>0)));
  if(raw||actual||absorbed)gameTriggerLifeSteal(b,u,{actual,raw,absorbed,blocked:adjusted>0&&absorbed===adjusted},actor,origin);
  if(attack&&hostile&&shieldBroken&&u.barrierBurst){
    const burst=u.barrierBurst;
    u.barrierBurst=0;
    gameLog(b,u.name+' · 보호막 파열 반격');
    gameDamage(b,actor,burst,u,false,false,false,{kind:'counter'});
  }
  if(attack&&actual&&u.thorns&&hostile){
    const counter=u.thorns;
    u.thorns=0;
    gameLog(b,u.name+' · 반격 → '+actor.name);
    gameDamage(b,actor,counter,u,false,false,false,{kind:'counter'});
  }
  for(const resolve of capped)resolve();
  return actual;
}
function gameDamageEvent(b,victim,actor,when,damage,resource,origin){
  const keyword=origin.keyword||(origin.bleeding?'출혈':'');
  return gamePassiveEvent(b,victim,when,actor,{damage,resource,
    kind:origin.kind,ongoing:origin.ongoing,piercing:origin.piercing,fixed:origin.fixed,
    keyword,actionCard:origin.actionCard});
}
function gamePendingDamageMatches(effect,event){
  if(!event||event.damage<=0)return false;
  if(effect.kind==='damageFloor'&&event.resource!=='hp'||effect.kind==='mindDamageFloor'&&event.resource!=='mind')return false;
  if(effect.pendingResource&&effect.pendingResource!=='any'&&effect.pendingResource!==event.resource)return false;
  if(effect.pendingKeyword&&effect.pendingKeyword!==event.keyword)return false;
  switch(effect.pendingType){
    case 'ongoing':return !!event.ongoing;
    case 'fixed':return !!event.fixed;
    case 'piercing':return !!event.piercing;
    case 'piercingFixed':return !!(event.fixed&&event.piercing);
    case 'card':return ['card','strike'].includes(event.kind);
    default:return !effect.pendingType||effect.pendingType==='any'||effect.pendingType===event.kind;
  }
}
function gameMentalDamage(b,victim,amount,actor,origin){
  if(victim.enemy&&!origin.baseStrike||victim.collapsed||!gameAlive(victim)||amount<=0||origin.kind==='card'&&origin.actionCard?.noAttackDamage==='all')return 0;
  amount=Math.max(0,safeBattleNumber(amount));
  const event={actor,origin,capped:[]};
  const actual=Math.max(0,-gameMental(b,victim,-amount,!!origin.fixed&&!!origin.baseStrike,event));
  if(actual)gameDamageEvent(b,victim,actor,'afterDamage',actual,'mind',origin);
  if(actual&&origin.baseStrike)gameLog(b,victim.name+' 정신력 피해 '+actual);
  gameDamageLedger(b,actor,victim,{mind:actual,shield:event.absorbed||0});
  gameTriggerLifeSteal(b,victim,{actual,raw:amount,resource:'mind'},actor,origin);
  for(const resolve of event.capped)resolve();
  return actual;
}
function gameBuiltInConversions(dealer,shieldOnly=false){
  return Object.entries(dealer.stackTraits||{}).flatMap(([name,trait])=>{
    const count=dealer.stacks[name]||0;
    if(!count||!trait.sub)return [];
    return trait.effects.filter(effect=>effect.when==='held'&&effect.kind===(shieldOnly?'shieldConversion':'lifeSteal')).map(effect=>{
      const shieldConversion=effect.kind==='shieldConversion';
      return {dealer:dealer.id,owner:dealer.id,heal:shieldConversion?'victim':'dealer',victim:shieldConversion?'owner':effect.leechVictim,
        damage:effect.leechDamage,recovery:effect.leechRecovery,shieldConversion,amount:effect.amount*count,mode:'percent'};
    });
  });
}
function gameTriggerLifeSteal(b,victim,{actual,raw,absorbed=0,blocked=false,resource='hp'},actor,{kind,ongoing,sources}){
  const shieldRules=absorbed?gameBuiltInConversions(victim,true):[];
  const hasConversion=unit=>unit.lifeSteal||Object.entries(unit.stackTraits||{}).some(([name,trait])=>
    unit.stacks[name]>0&&trait.sub&&trait.effects.some(effect=>effect.kind==='lifeSteal'));
  if(!shieldRules.length&&(sources?!sources.some(source=>hasConversion(b.units[source.dealer]||actor)):!hasConversion(actor)))return;
  const shares=new Map();
  for(const entry of sources||[{dealer:actor.id,amount:1}]){
    const dealer=b.units[entry.dealer]||actor;
    const type=entry.kind||kind;
    const key=dealer.id+':'+type;
    const previous=shares.get(key);
    if(previous)previous.amount+=entry.amount;
    else shares.set(key,{dealer,type,amount:entry.amount});
  }
  const total=[...shares.values()].reduce((sum,entry)=>sum+entry.amount,0);
  if(!total)return;
  const credits=new Map(),builtIns=new Map([...shares.values()].map(({dealer})=>[dealer,gameBuiltInConversions(dealer)]));
  let weight=0;
  for(const {dealer,type,amount} of shares.values()){
    const previous=weight;
    weight+=amount;
    for(const rule of [...Object.values(dealer.lifeSteal||{}),...(builtIns.get(dealer)||[]),...shieldRules]){
      const input=rule.shieldConversion?'hp':rule.resource||'hp';
      if(rule.through!=null&&rule.through<b.round||input!=='any'&&input!==resource||rule.damage!=='any'&&rule.damage!==type&&
        !(rule.damage==='card'&&type==='strike')&&!(rule.damage==='ongoing'&&ongoing))continue;
      const hostile=dealer.enemy!==victim.enemy||dealer.collapsed&&dealer!==victim;
      const owner=b.units[rule.owner];
      if(rule.victim==='enemy'&&!hostile||rule.victim==='ally'&&(hostile||dealer===victim)||
        rule.victim==='self'&&dealer!==victim||rule.victim==='owner'&&victim!==owner||
        rule.victim==='ownerParty'&&victim.enemy!==owner?.enemy||rule.victim==='ownerEnemy'&&victim.enemy===owner?.enemy||
        rule.victim==='named'&&victim.name!==rule.victimName||rule.victim==='selected'&&!rule.victimIds?.includes(victim.id))continue;
      const include=rule.shield==='include';
      const basis=rule.shieldConversion?absorbed:
        rule.basis==='raw'?Math.max(0,raw-(include?0:absorbed)):actual+(include?absorbed:0);
      if(!basis||!rule.shieldConversion&&blocked&&!include)continue;
      const share=Math.floor(basis*weight/total)-Math.floor(basis*previous/total);
      if(share)credits.set(rule,(credits.get(rule)||0)+share);
    }
  }
  for(const [rule,damage] of credits){
    const dealer=b.units[rule.dealer],owner=b.units[rule.owner];
    const receivers=rule.heal==='dealer'?[dealer]:rule.heal==='victim'?[victim]:
      rule.heal==='owner'?[owner]:gameEffectRecipients(b,owner,rule.heal);
    const outputs=rule.recovery==='both'?['hp','mind']:[rule.recovery||'hp'];
    for(const output of outputs){
      const separate=output==='mind'&&rule.recovery==='both'&&rule.formula==='split';
      const value=separate?rule.mindAmount:rule.amount, mode=separate?rule.mindMode:rule.mode;
      const cap=separate?rule.mindCap:rule.cap, capMode=separate?rule.mindCapMode:rule.capMode;
      const ceiling=!cap?Infinity:capMode==='percent'?Math.floor(damage*cap/100):cap;
      const amount=Math.min(ceiling,mode==='percent'?Math.floor(damage*value/100):Math.min(damage,value));
      if(amount<=0)continue;
      for(const receiver of receivers)if(gameAlive(receiver))gameApplyConversion(b,receiver,output,amount);
    }
  }
}
function gameApplyConversion(b,receiver,output,amount){
  if(output==='hp')gameHeal(b,receiver,amount);
  else if(output==='mind'){
    const restored=gameMental(b,receiver,amount);
    if(restored>0)gameLog(b,receiver.name+' · 정신력 '+restored+' 회복');
  }else{
    const gained=gameGainShield(b,receiver,amount,{},'conversion:'+output,output==='temporaryShield');
    if(gained)gameLog(b,receiver.name+' · '+(output==='temporaryShield'?'임시 방어막 ':'방어막 ')+gained+' 획득');
  }
}
function gameRestoreHealth(b,unit,amount){
  const old=unit.hp;
  unit.hp=Math.min(unit.maxHp,old+amount);
  gameRecordRecovery(b,unit,'hp',unit.hp-old);
}
function gameHeal(b,u,n){
  if(u.indulgenceGuard===b.round||u.damageStasis?.until>b.round)return 0;
  if(!gameAlive(u)||n<=0||u===b.units.enemy&&b.encounter?.tangleRound===b.round)return 0;
  const old=u.hp;
  if(u.inkBuff?.includes('yellow'))n=Math.floor(n*1.3);
  const penalty=Math.max(0,...(u.healCuts||[]).map(entry=>entry.amount));
  let healed=Math.floor(n*(100-penalty)/100);
  if(healed<n&&old<u.maxHp)gameLog(b,u.name+' · 회복량 '+penalty+'% 감소');
  if(!u.enemy&&b.encounter?.id==='artist01'&&b.encounter.masterpieceRound===b.round&&gameAlive(b.units.enemy)){
    const moved=Math.min(30-(b.encounter.masterpieceHealed||0),Math.floor(Math.min(u.maxHp-u.hp,healed)/2));
    if(moved>0){
      b.encounter.masterpieceHealed=(b.encounter.masterpieceHealed||0)+moved;
      healed-=moved;
      gameHeal(b,b.units.enemy,moved);
    }
  }
  const ceiling=gameHealCeiling(b,u,healed);
  u.hp=Math.max(old,Math.min(ceiling,u.hp+healed));
  gameRecordRecovery(b,u,'hp',u.hp-old);
  if(u.hp>old)gameLog(b,u.name+' 체력 회복 '+(u.hp-old));
  if(old<=u.maxHp/4&&u.hp>u.maxHp/4&&!u.rallied){u.rallied=true;gameMental(b,u,5);}
  gameInk(b,'yellow',u.hp-old);
  return u.hp-old;
}
function gamePose(b,unit,pose){
  unit.pose=pose;
  if(b.resolving&&b.poses.length<48)b.poses.push({id:unit.id,pose,
    form:unit.collapsed?'concept':unit.zero==='crisis'?'crisis':unit.awakening?'awakened':'normal'});
}
function gameProof(b,unit,vow){
  if(unit.zero==='crisis'&&unit.crisisVow===vow)b.proofs?.add(unit.id);
}
function gameSupportHeal(b,ctx,unit,amount){
  const restored=gameHeal(b,unit,amount);
  if(restored&&ctx.paidHealth>0&&unit!==ctx.actor&&unit.enemy===ctx.actor.enemy)gameProof(b,ctx.actor,'give');
}
function gameRerollLow(b,unit,rolls){
  if(!unit.lowRerolls)return;
  const candidates=rolls.flatMap(roll=>roll.faces.map((face,index)=>({roll,index,face})));
  if(!candidates.length)return;
  const rerolls=candidates.sort((a,c)=>a.face-c.face).slice(0,unit.lowRerolls);
  delete unit.lowRerolls;
  for(const {roll,index,face} of rerolls){
    roll.faces[index]=Math.max(face,gameRoll(roll.sides));
  }
  gameLog(b,unit.name+' · 주사위 재굴림 '+rerolls.map(({roll,index,face})=>face+'→'+roll.faces[index]).join(', '));
}
const gameJudgmentLimit=100;
function gameJudgmentValue(node,roll,b,ctx,target,hit){
  if(node.type==='powerBase')return gameJudgmentDice(roll);
  if(node.type==='math')return ['math',node.op,
    flowMathTerms(node).map(term=>gameJudgmentValue(term,roll,b,ctx,target,hit))];
  const kind=node.type==='stackValue'?'stack':
    ['abilityValue','powerCoefficient','stat','damageRecord'].includes(node.type)?'ability':'fixed';
  const label=node.type==='stackValue'?node.tag:
    node.type==='damageRecord'?'피해 기록':powerCoefficientStats[node.stat]||flowStats[node.stat]||'';
  const value=gameFlowValue(b,{...ctx,adjustHitCoefficients:true},target,node,hit);
  return [kind,value,label];
}
function gameJudgmentDice(roll){
  const terms=roll.faces.map(face=>['dice',face,roll.sides]);
  if(roll.bonus||!terms.length)terms.push(['fixed',roll.bonus]);
  if(roll.diceAdjustment)terms.push(['fixed',roll.diceAdjustment]);
  return terms.length===1?terms[0]:['math','add',terms];
}
function gameJudgmentActor(unit){
  return {id:unit.id,name:unit.name,pos:unit.pos,form:unit.collapsed?'concept':unit.zero==='crisis'?'crisis':unit.awakening?'awakened':'normal'};
}
function gameJudgmentCard(b,card){
  const visible=gamePublicView(gameEncounterCardDetail(b,card));
  const rows=visible.effects||[];
  const description=visible.notes||rows.find(row=>!row.hitIndex&&row.publicLabel)?.publicLabel||
    visible.publicHints?.[0]||visible.flavor||'';
  return {name:card.gmOnly?card.publicName||'숨겨진 카드':visible.name,description,
    ...(cardGifPath(visible.image)?{image:visible.image}:{}),
    hitFlavors:visible.hitFlavors||[],generalEffects:description?[]:rows.filter(row=>!row.hitIndex&&!hitEffectTimings.includes(row.when)),
    hitEffects:rows.filter(row=>row.hitIndex||hitEffectTimings.includes(row.when))};
}
function gameJudgment(b,kind,left,right,attempts,result,scripted=false){
  if((!b.resolving&&!(scripted&&b.judgmentRound!=null&&Array.isArray(b.judgments)))||b.judgments?.length>=40)return;
  const card=left.card;
  const action=gameJudgmentCard(b,card),opposing=right&&gameJudgmentCard(b,right.card);
  const targets=right?[right.actor]:[...new Set([...left.targets,...gameGroupUnits(gameActionGroups(b,left))])].filter(unit=>unit!==left.actor&&gameAlive(unit));
  const focusTile=card.target==='tile'&&gridValid(left.targetTile)?left.targetTile:undefined;
  const destination=right?.actor.pos??focusTile??targets[0]?.pos;
  const separation=gridValid(left.actor.pos)&&gridValid(destination)?
    gridActionSeparation(left.actor.pos,destination,card,right?.card):undefined;
  left.judgmentSteps??=[];
  if(right)right.judgmentSteps??=[];
  (b.judgments??=[]).push({kind,hostile:!!(left.actor.enemy||left.actor.brainwashed),left:gameJudgmentActor(left.actor),
    right:targets.map(gameJudgmentActor),card:action.name,action,focusTile,separation,
    ...(opposing?{opposingCard:opposing.name,opposing}:{}),
    attempts,result,selfTarget:card.target==='self',leftSteps:left.judgmentSteps,rightSteps:right?.judgmentSteps});
}
function gameJudgmentActivation(b,actor,card,targets=[],scripted=false){
  gameJudgment(b,'action',{actor,card,targets,judgmentSteps:[{activation:true,power:0,impacts:[]}]},null,[],'action',scripted);
}
function gameRollClash(b,left,right){
  const first=gameSpeed(b,right.actor)>gameSpeed(b,left.actor)?right:left;
  const second=first===right?left:right;
  const totals=new Map(),attempts=[];
  for(let attempt=1;attempt<=gameJudgmentLimit;attempt++){
    for(const ctx of [first,second]){
      const opponent=ctx===left?right.actor:left.actor;
      totals.set(ctx,attempt===1?gameActionPower(b,ctx,opponent):ctx.repeatJudgment(true));
    }
    const ours=totals.get(left),theirs=totals.get(right);
    const broken=attempt===gameJudgmentLimit&&ours===theirs;
    const result=ours>theirs?'left':theirs>ours?'right':broken?'broken':'tie';
    attempts.push({ours,theirs,...(attempt<=8?{left:left.judgment,right:right.judgment}:{})});
    if(result==='tie')continue;
    gameJudgment(b,'clash',left,right,attempts,result);
    if(attempt>1)gameLog(b,'합 재판정 '+(attempt-1)+'회 · '+(broken?'양쪽 카드 파괴':'승부 결정'));
    if(broken){
      left.destroyed=true;
      right.destroyed=true;
      const deck=b.foeDecks?.[right.actor.id]||(right.actor.id==='enemy'?b.foeDeck:null);
      const index=deck?.cards.lastIndexOf(right.card.id)??-1;
      if(index>=0&&deck.cards.length>1){
        deck.cards.splice(index,1);
        deck.index=(deck.index-Number(index<deck.index)+deck.cards.length)%deck.cards.length;
      }
    }
    return {ours,theirs,broken};
  }
}
function gameGrantPowerAdjustment(b,ctx,unit,effect,sourceEffect,amount){
  const stage=(effect.kind==='modifyCoefficientPower'?'coefficient:'+effect.powerStat:powerAdjustmentStages[effect.kind])+
    (effect.amountMode==='percent'?'Percent':'');
  const adjustment={stage,amount,check:effect.powerCheck,role:effect.powerCardRole};
  if(effect.powerMode==='action'){
    const action=ctx.powerAction||ctx;
    const source=ctx.card.id+':'+(ctx.scheduledEffectIndex??ctx.card.effects.indexOf(sourceEffect.flowSource||sourceEffect));
    const applied=action.localPowerSources??=new Set();
    if(applied.has(source))return;
    applied.add(source);
    (action.localPowerAdjustments??=[]).push(adjustment);
    return;
  }
  gameStoreActionAdjustment(b,ctx,unit,effect,sourceEffect,'powerAdjustments',adjustment);
}
function gameStoreActionAdjustment(b,ctx,unit,effect,sourceEffect,property,adjustment){
  const rules=(unit[property]??=[]);
  const start=b.round+effect.powerDelay;
  const key=ctx.actor.id+':'+ctx.card.id+':'+(ctx.scheduledEffectIndex??ctx.card.effects.indexOf(sourceEffect.flowSource||sourceEffect));
  const index=effect.powerStacking==='stack'?-1:rules.findIndex(rule=>rule.key===key);
  const through=gameRenewThrough(start,rules[index]?.through,effect.powerRounds,effect);
  if(through===undefined)return;
  const entry={...adjustment,key,start,through,uses:effect.powerUses||null};
  if(index<0)rules.push(entry);
  else rules[index]=entry;
}
function gameActivePowerAdjustments(b,ctx,clash){
  if(ctx.rolledPowerAdjustments)return ctx.rolledPowerAdjustments;
  const coefficientStats=new Set();
  const read=node=>{
    if(node?.type==='powerCoefficient')coefficientStats.add(node.stat);
    if(node?.type==='math')flowMathTerms(node).forEach(read);
  };
  ctx.card.hitPowerExpressions?.forEach(read);
  const eligible=rule=>(!rule.stage.startsWith('coefficient:')||coefficientStats.has(rule.stage.slice(12).replace(/Percent$/,'')))&&
    (rule.role==='any'||rule.role===ctx.card.role)&&
    (rule.check==='any'||(rule.check==='clash')===clash)&&
    (!rule.stage.startsWith('dicePower')||ctx.diceRolls.some(value=>value!==null));
  const totals={};
  const add=({stage,amount})=>{totals[stage]=(totals[stage]||0)+amount;};
  for(const rule of ctx.localPowerAdjustments||[])if(eligible(rule))add(rule);
  const unit=ctx.actor;
  if(unit.powerAdjustments){
    unit.powerAdjustments=unit.powerAdjustments.filter(rule=>{
      if(rule.through!==null&&rule.through<b.round)return false;
      if(rule.start>b.round||!eligible(rule))return true;
      add(rule);
      return rule.uses===null||--rule.uses>0;
    });
  }
  return ctx.rolledPowerAdjustments=totals;
}
function gameActionPower(b,ctx,opponent){
  const unit=ctx.actor,clash=!!opponent;
  const target=opponent||ctx.targets[0];
  if(ctx.card.id==='conceptDread')ctx.ruleDreadPower=gameDreadPower(target);
  const powers=ctx.ruleDreadPower?[ctx.ruleDreadPower]:ctx.card.id==='conceptStitchSeam'?Array(Math.max(1,Math.min(7,target?.stacks['바늘땀']||0))).fill(ctx.card.power):[...cardHitPowers(ctx.card)];
  const rim=target&&target.guestRim>=b.round;
  if(rim)delete target.guestRim;
  if(unit.inkBuff?.includes('magenta')&&ctx.card.target!=='self'&&ctx.card.target!=='tile')powers.push(powers.at(-1));
  let fixedFace;
  const lock=unit.diceLock;
  if(lock){
    if(lock.through!==null&&lock.through<b.round)delete unit.diceLock;
    else if(powers.some(formula=>parsePower(formula).count>0)){
      fixedFace=lock.face;
      if(lock.uses!==null&&--lock.uses===0)delete unit.diceLock;
      gameLog(b,unit.name+' · 주사위 눈 '+fixedFace+' 고정');
    }
  }
  const rollAttempt=()=>{
    const rolls=powers.map(formula=>gameRollPower(formula,fixedFace));
    if(!fixedFace){
      gameRerollLow(b,unit,rolls);
      for(const roll of rolls){
        if(rim)roll.faces=roll.faces.map(face=>Math.min(face,Math.max(1,Math.floor(roll.sides/2))));
        if(unit.guestPenalty?.card===ctx.card.id&&unit.guestPenalty.through>=b.round)
          roll.faces=roll.faces.map(face=>Math.min(face,gameRoll(roll.sides)));
        if(ctx.hitDiceBonus)roll.faces=roll.faces.map(face=>face+ctx.hitDiceBonus);
      }
    }
    ctx.diceRolls=rolls.map(roll=>roll.faces.length?roll.faces.reduce((sum,face)=>sum+face,0):null);
    return rolls;
  };
  const initialExpressions=ctx.card.hitPowerExpressions;
  const expressionAt=index=>{
    const expressions=ctx.card.hitPowerExpressions;
    return expressions?.[Math.min(index,expressions.length-1)];
  };
  const calculatedPower=(base,index)=>{
    const expression=expressionAt(index);
    if(!expression)return base;
    return safeBattleNumber(gameFlowValue(b,{...ctx,powerBase:base,adjustHitCoefficients:true},target,expression,index+1));
  };
  const rolls=rollAttempt();
  const rawRolls=attempt=>attempt.map((roll,index)=>calculatedPower(roll.bonus+(ctx.diceRolls[index]??0),index));
  ctx.rawHitRolls=rawRolls(rolls);
  if(ctx.card.effects.some(effect=>effect.when==='roll'||Object.hasOwn(diceConditions,effect.condition))){
    const results=ctx.diceRolls.map((value,index)=>value===null?null:(index+1)+'타 '+value).filter(Boolean);
    if(results.length)gameLog(b,unit.name+' · 주사위 눈 '+results.join(' / '));
  }
  if(ctx.diceRolls.some(value=>value!==null)){
    const targets=opponent?[opponent]:ctx.targets.length?ctx.targets:[null];
    for(const target of targets){
      gameTriggers(b,ctx,'roll',target);
      gamePassives(b,unit,'roll',target,ctx);
      for(const [index,value] of ctx.diceRolls.entries()){
        if(value===null)continue;
        // "판정 시" happens before any strike resolves.
        gameTriggers(b,ctx,'roll',target,0,index+1);
      }
    }
  }
  const adjustments=gameActivePowerAdjustments(b,ctx,clash);
  const setAdjustedRolls=attempt=>{
    ctx.rawHitRolls=attempt.map((roll,index)=>{
      const dice=ctx.diceRolls[index];
      const adjusted=dice===null?0:applyPowerRatio(dice+(adjustments.dicePower||0),adjustments.dicePowerPercent||0);
      roll.diceAdjustment=adjusted-(dice??0);
      return calculatedPower(roll.bonus+adjusted,index);
    });
  };
  ctx.coefficientAdjustments=adjustments;
  const changedRoll=Object.keys(adjustments).some(key=>key.startsWith('dicePower')||key.startsWith('coefficient:'));
  if(changedRoll||initialExpressions!==ctx.card.hitPowerExpressions)setAdjustedRolls(rolls);
  const awakening=unit.awakening?awakeningPower:0;
  const memory=clash?(unit.clashMemory||0):0;
  if(clash)delete unit.clashMemory;
  const formulas=powers;
  const ignorePowerLoss=ctx.judgmentStrike?.ignorePowerLoss;
  const blind=ctx.card.id==='conceptBlindJudge';
  const pending=unit.nextPower||0;
  const modifier=ctx.mod+(adjustments.power||0)+(applauseAttack(ctx.card)?unit.combat?.attackPower||0:0)+(ignorePowerLoss||blind?Math.max(0,pending):pending)+memory+awakening+(unit.stacks[redItch]||0)+(applauseAttack(ctx.card)?(unit.stacks[applause]||0)*2:0)+
    (blind&&target?Math.min(16,4*(gameJudgeDebuffKinds(target).length+Number(!!target.redBleed))):0);
  const nextPercent=unit.nextPowerPercent||0;
  const percent=(ctx.powerPercent||0)+(adjustments.powerPercent||0)+(blind?Math.max(0,nextPercent):nextPercent);
  const stages={};
  for(const key of stagedPowerEffects.flatMap(kind=>[kind,kind+'Percent'])){
    stages[key]=(ctx[key]||0)+(unit.nextPowerStages?.[key]||0)+(adjustments[key]||0);
  }
  delete unit.nextPowerStages;
  unit.nextPower=0;
  unit.nextPowerPercent=0;
  const finish=(attempt,detail)=>{
    ctx.hitRolls=battlePowerShares(ctx.rawHitRolls,modifier,percent,stages);
    const total=ctx.hitRolls.reduce((sum,value)=>sum+value,0)+(clash?(ctx.hitClashBonus||0)*powers.length:0);
    const result=clash&&opponent.enemy&&gameIsJudge(b)&&unit.judgmentMark&&!ctx.intercept?Math.max(0,total-6):total;
    if(detail){
      const raw=ctx.rawHitRolls.reduce((sum,value)=>sum+value,0);
      ctx.judgment={hits:attempt.map((roll,index)=>{
        const expression=expressionAt(index);
        return expression?gameJudgmentValue(expression,roll,b,ctx,target,index+1):gameJudgmentDice(roll);
      }),powers:[...ctx.hitRolls],adjustment:result-raw,total:result};
    }
    return result;
  };
  if(clash&&(ctx.card.unstoppable||ctx.unstoppableHits?.size)){
    const minimum=formulas.map((formula,index)=>{
      const {count,sides,bonus}=parsePower(formula);
      const dice=count*(fixedFace?Math.min(fixedFace,sides):1+(ctx.hitDiceBonus||0));
      const adjusted=count?applyPowerRatio(dice+(adjustments.dicePower||0),adjustments.dicePowerPercent||0):0;
      return calculatedPower(adjusted+bonus,index);
    });
    ctx.minimumHitRolls=battlePowerShares(minimum,modifier,percent,stages);
  }
  if(clash)ctx.repeatJudgment=detail=>{
    const attempt=rollAttempt();
    if(changedRoll)setAdjustedRolls(attempt);
    else ctx.rawHitRolls=rawRolls(attempt);
    return finish(attempt,detail);
  };
  return finish(rolls,!!b.resolving);

}
const gameWalls=[11,27];
const gameSpawns=[0,8,16,24];
function gameSpawn(seat,units,walls=gameWalls){
  const start=gameSpawns[seat];
  const options=[start,start+1,start+2,...Array.from({length:gridSize},(_,index)=>index)];
  return options.find(pos=>!walls.includes(pos)&&!Object.values(units).some(unit=>unit.pos===pos));
}
function gameBlocked(b,u) {
  return new Set([...gameBattleWalls(b,u),...Object.values(b.units).filter(v=>v.id!==u.id&&gameAlive(v)).map(v=>v.pos)]);
}
function gamePosition(b,u,pos) {
  if(!gridValid(pos)||gameBlocked(b,u).has(pos))return false;
  if(u.pos!==pos)b.moved?.add(u.id);
  u.pos=pos;
  return true;
}
function gameMove(b,u,goal,limit,approach=false) {
  const terrain=gamePit(b)?b.zones:[];
  const paths=gridPaths(u.pos,limit,gameBlocked(b,u),terrain);
  const closest=[...paths.keys()].sort((a,c)=>gridDistance(a,goal)-gridDistance(c,goal)||paths.get(a).length-paths.get(c).length)[0];
  const path=paths.get(goal)??(approach?paths.get(closest):[]);
  gameFollowPath(b,u,path);
  return gridTravelCost(path,terrain);
}
function gameFollowPath(b,u,path) {
  const origin=u.pos;
  if(b.encounter?.id==='decomposer01'&&u===b.units.enemy&&path.length)
    for(const pos of [origin,...path.slice(0,-1)])gameConceptTile(b,pos,'corrosion',2);
  if(path.length){
    u.pos=path.at(-1);
    if(gameNewConcept(b))u.conceptMove={from:origin,round:b.round};
    b.moved?.add(u.id);
  }
  if(path.length){
    b.fieldPaths?.set(u.id,[origin,...path]);
    const penalty=path.filter(pos=>b.tiles?.[pos]&&!b.tiles[pos].kind&&b.tiles[pos].through>=b.round&&b.tiles[pos].source!==u.id).length;
    if(penalty)u.nextMove=Math.max(-7,u.nextMove-penalty);
    if(gameHeldModifiers(b,u,null).leaveTrail){
      b.tiles??={};
      for(const pos of [origin,...path.slice(0,-1)])b.tiles[pos]={source:u.id,through:b.round+1};
    }
  }
  if(path.length&&gameIsRail(b)&&!u.enemy&&b.aimLine&&u.railCrossRound!==b.round){
    const line=b.aimLine.index;
    if((gridPoint(origin).y-line)*(gridPoint(u.pos).y-line)<0&&path.some(pos=>gameRailAim(b,{pos}))){
      u.railCrossRound=b.round;
      gameDamage(b,u,5,b.units.railSniper,false,false,true,{kind:'other'});
    }
  }
  if(path.length)gameWhiteMazeMove(b,u);
  return path.length;
}
const instantMoveVectors={n:[0,-1],ne:[1,-1],e:[1,0],se:[1,1],s:[0,1],sw:[-1,1],w:[-1,0],nw:[-1,-1]};
function gameInstantMoveAnchor(b,actor,u,target,effect){
  const {moveAnchor,moveOrder,moveTest,moveTag,moveMetric,moveMin,moveMax}=effect;
  const value=unit=>moveMetric==='power'?stackPotency(unit,moveTag):unit.stacks?.[moveTag]||0;
  const eligible=unit=>{
    if(!gameAlive(unit)||unit===u)return false;
    if(moveTest==='present')return gameStackActive(unit,moveTag);
    if(moveTest==='absent')return !gameStackActive(unit,moveTag);
    if(moveTest==='inside'||moveTest==='outside'){
      const count=value(unit),inside=count>=moveMin&&count<=moveMax;
      return moveTest==='inside'?inside:!inside;
    }
    return true;
  };
  if(moveAnchor==='target'||moveAnchor==='source'){
    const anchor=moveAnchor==='source'?actor:target;
    return anchor&&eligible(anchor)?anchor:null;
  }
  const candidates=Object.values(b.units).filter(unit=>eligible(unit)&&
    (moveAnchor==='all'||(moveAnchor==='ally')===(unit.enemy===u.enemy)));
  const distance=unit=>gridDistance(u.pos,unit.pos);
  const score={
    nearest:distance,farthest:unit=>-distance(unit),lowestHp:unit=>unit.hp,highestHp:unit=>-unit.hp,
    lowestRatio:unit=>unit.hp/unit.maxHp,highestRatio:unit=>-unit.hp/unit.maxHp,
    mostStacks:unit=>-value(unit),fewestStacks:value
  }[moveOrder]??distance;
  return candidates.sort((a,c)=>score(a)-score(c)||distance(a)-distance(c)||a.pos-c.pos)[0];
}
function gameInstantMove(b,actor,u,target,effect,amount){
  if(!gameAlive(u)||u.rooted||(u!==actor&&gameForcedMoveBlocked(b,u)))return;
  const limit=bounded(Math.floor(amount),0,maxInstantMove);
  if(!limit)return;
  if(effect.moveMode==='choose'&&!u.bot&&!u.enemy){
    u.instantMove=bounded((u.instantMove||0)+limit,0,maxInstantMove);
    return;
  }
  if(effect.moveMode==='direction'){
    const [dx,dy]=instantMoveVectors[effect.moveDirection]??instantMoveVectors.e;
    const blocked=gameBlocked(b,u),path=[];
    let {x,y}=gridPoint(u.pos);
    for(let step=0;step<limit;step++){
      const next=gridIndex(x+dx,y+dy);
      if(!gridValid(next)||blocked.has(next)||
        dx&&dy&&(blocked.has(gridIndex(x+dx,y))||blocked.has(gridIndex(x,y+dy))))break;
      path.push(next);x+=dx;y+=dy;
    }
    gameFollowPath(b,u,path);
    return;
  }
  const anchor=effect.moveMode==='relative'?gameInstantMoveAnchor(b,actor,u,target,effect):
    (target&&target!==u?target:b.units.enemy);
  if(!anchor||anchor===u)return;
  if(effect.moveMode!=='relative'){
    gameMove(b,u,anchor.pos,bounded(Math.floor(amount),0,gridSize),true);
    return;
  }
  const {x,y}=gridPoint(anchor.pos),origin=gridPoint(u.pos);
  const dx=Math.sign(x-origin.x),dy=Math.sign(y-origin.y);
  const offset=effect.moveOffset;
  const [ox,oy]=instantMoveVectors[offset]??{
    behind:[dx,dy],front:[-dx,-dy],left:[dy,-dx],right:[-dy,dx]
  }[offset]??[-1,0];
  const blocked=gameBlocked(b,u);
  const paths=gridPaths(u.pos,gridSize,blocked);
  for(let step=limit;step>=1;step--){
    const destination=gridIndex(x+ox*step,y+oy*step);
    if(paths.has(destination)){gameFollowPath(b,u,paths.get(destination));return;}
  }
}
function gameTickExcludedUnits(b,when){
  for(const unit of Object.values(b.units)){
    if(unit.excluded?.clock!=='flow'||unit.hp<=0)continue;
    unit.tickingWhileExcluded=true;
    try{
      const sources=[...(unit.passives||[]).map(gamePassiveSource),...gameHeldStackSources(unit)];
      for(const card of sources){
        const effects=card.effects.filter(effect=>effect.when===when&&effect.to==='self');
        if(effects.length)gameTriggers(b,gameContext(unit,{...card,effects},[]),when,null);
      }
      gameBasicStackDamage(b,unit,when);
      if(when==='turnEnd'&&gameAlive(unit)){
        for(const strike of unit.delayedStrike||[])if(strike.round<=b.round)
          gameDamage(b,unit,strike.amount,b.units[strike.source]||unit,false,false,false,{kind:'other',ongoing:true});
        if(unit.delayedStrike)unit.delayedStrike=unit.delayedStrike.filter(strike=>strike.round>b.round);
        if(unit.damageOverTime)unit.damageOverTime=unit.damageOverTime.filter(dot=>dot.through>b.round);
        if(unit.healCuts)unit.healCuts=unit.healCuts.filter(entry=>entry.through>b.round);
        if(unit.temporaryShield)gameExpireShields(unit,slot=>slot.temporary);
      }
    }finally{delete unit.tickingWhileExcluded;}
  }
}
function gameDeckEffects(b,when){
  if(when==='turnStart')gameTickExcludedUnits(b,when);
  if(when==='turnStart'||when==='turnEnd')gameExecuteScheduledEffects(b,when);
  for(const actor of Object.values(b.units)){
    if(!gameAlive(actor))continue;
    gameInnateRound(b,actor,when);
    if(when==='turnEnd'&&actor.rewardDebtSource&&actor.stacks['미수금']>0){
      gameDamage(b,actor,actor.stacks['미수금'],b.units[actor.rewardDebtSource]||actor,false,false,true,{kind:'stack',ongoing:true});
    }
    if(when==='turnStart'){
      if(b.round>1)gameRefreshHeldUnitStats(b,actor);
      if(actor.scheduledPower?.[b.round]){
        const queued=actor.scheduledPower[b.round];
        actor.nextPower=bounded((actor.nextPower||0)+(queued.fixed||0),-999,999);
        actor.nextPowerPercent=(actor.nextPowerPercent||0)+(queued.percent||0);
        delete actor.scheduledPower[b.round];
      }
      if(actor.damageStasis?.until<=b.round){
        const {source,passive}=actor.damageStasis;
        delete actor.damageStasis;
        gamePassiveEvent(b,actor,'stasisEnded',null,{},source||'passive:'+passive);
      }
      if(b.round===1)gamePassiveEvent(b,actor,'firstTurn');
      if((actor.actionRestoredRound??actor.cravingRecovered)===b.round)gamePassiveEvent(b,actor,'actionRestored');
    }
    if(actor.repeatedEffects){
      actor.repeatedEffects=actor.repeatedEffects.filter(entry=>entry.through===null||entry.through>=b.round);
      for(const entry of [...actor.repeatedEffects]){
        if(entry.start>b.round||entry.effect.when!==when)continue;
        const unit=b.units[entry.target];
        if(!gameAlive(unit))continue;
        const replay=gameContext(actor,{id:entry.cardId,name:entry.cardName,effects:[entry.effect]},[unit]);
        replay.repeatingEffect=true;
        gameTriggers(b,replay,when,unit);
        if(entry.uses!==null&&--entry.uses===0)actor.repeatedEffects=actor.repeatedEffects.filter(current=>current!==entry);
      }
    }
    const sources=(actor.startingCards||[]).map(id=>actor.library[id]);
    sources.push(...(actor.passives||[]).map(gamePassiveSource),...gameHeldStackSources(actor));
    if(when==='turnStart')for(const card of sources){
      if(card?.stackCount&&!gameStackActive(actor,card.name))continue;
      if(!card?.effects.some(effect=>effect.when==='held'&&(effect.delayWhen||!heldStackEffectKinds.includes(effect.kind))&&!(card.passive&&gameHeldUnitStat(effect))))continue;
      const ctx=gameContext(actor,{...card,effects:card.effects.filter(effect=>(effect.delayWhen||!heldStackEffectKinds.includes(effect.kind))&&!(card.passive&&gameHeldUnitStat(effect)))},[actor]);
      gameTriggers(b,ctx,'held',actor);
    }
    for(const card of sources){
      if(!gameAlive(actor)||!card||(!card.passive&&!cardUsable(actor,card))||!card.effects.some(effect=>effect.when===when||card.passive&&effect.when==='always'))continue;
      if(card.stackCount&&!gameStackActive(actor,card.name))continue;
      const targets=card.passive||card.target==='tile'?[]:actor.collapsed?collapseTargets(card,actor,Object.values(b.units),gameBattleWalls(b)):gameAllowedTargets(b,actor,card);
      const ctx=gameContext(actor,card,targets);
      ctx.skipAlways=!card.passive;
      const base=ctx.mod;
      b.shock={};
      for(const target of targets.length?targets:[null])gameTriggers(b,ctx,when,target);
      actor.nextPower=bounded((actor.nextPower||0)+ctx.mod-base,-999,999);
      actor.nextPowerPercent=bounded((actor.nextPowerPercent||0)+(ctx.powerPercent||0),-999,999);
      for(const key of stagedPowerEffects.flatMap(kind=>[kind,kind+'Percent'])){
        if(ctx[key]){
          const stages=actor.nextPowerStages??={};
          stages[key]=bounded((stages[key]||0)+ctx[key],0,999);
        }
      }
    }
  }
  delete b.shock;
}
const gameNewConcept=b=>!!conceptEncounterPresets[b.encounter?.id];
const gamePit=b=>!!conceptEncounterPresets[b.encounter?.id]?.pit;
const gameConceptParty=b=>Object.values(b.units).filter(unit=>!unit.enemy&&gameAlive(unit));
function gameConceptBegin(b,spec){
  const foe=b.units.enemy;
  foe.library={...conceptEncounterCards};
  if(spec.legendary)b.encounter.difficulty='전설급';
  if(spec.pit)b.encounter.elevator={tiles:[15,23,31],power:0,need:3};
  if(spec.id==='maze01')Object.assign(b.encounter,{entry:16});
  if(spec.id==='maze01')Object.assign(foe,{mind:0,mindCap:60});
  if(spec.id==='artist01')foe.inks=emptyInk();
  if(spec.id==='decomposer01')foe.satiety=0;
  if(spec.id==='commute01')b.encounter.proof=0;
  if(spec.id==='census01')Object.assign(b.encounter,{names:[],monuments:[2,5,34,37],monumentUsed:[]});
}
const gameCommuteDelay=unit=>Math.min(3,(unit.commuteDelay||0)+(unit.stacks['지연']||0));
function gameConceptFrequent(unit){
  return Object.keys(unit.cardUseCounts||{}).sort((a,c)=>unit.cardUseCounts[c]-unit.cardUseCounts[a]||
    Number(c===unit.conceptLastCard)-Number(a===unit.conceptLastCard))[0];
}
const storySummoners={
  guest01:{name:'빈 접시의 시종',minion:'식탁의 빈자리',hp:54,minionHp:18,card:'storySeatGrab',call:'빈 접시를 두드려 식탁의 빈자리를 불러냅니다.'},
  maze01:{name:'병동 호출원',minion:'빈 침대의 발소리',hp:64,minionHp:22,card:'storyWardEcho',call:'호출 벨을 눌러 복도의 발소리를 불러냅니다.'},
  flesh01:{name:'배수조 알지기',minion:'붉은 손톱 유생',hp:72,minionHp:24,card:'storyDrainBite',call:'물 위로 떠오른 알에서 붉은 손톱 유생을 부화시킵니다.'}
};
const storySummonCards=[
  gamePreset('storySeatGrab','옷자락 붙잡기','1d4+2','1~2','normal',1,[gameEffect('hit','nextSlow',1)]),
  gamePreset('storyWardEcho','메아리의 두드림','1d4+3','1~2','normal',1,[gameEffect('hit','drain',2)]),
  gamePreset('storyDrainBite','유생의 깨물기','1d4+4','1','normal',1,[gameEffect('hit','stack',1,'target','출혈')])
];
function gameStoryReinforcements(b,boss){
  const rule=storySummoners[b.encounter.id];
  if(!rule||b.round<2||!gameAlive(boss))return;
  const spawn=(owner,name,hp,count,tag,rounds,card)=>gameSummonUnits(b,owner,owner,{
    unitName:name,unitHp:hp,unitMind:50,unitMovement:2,unitSpeed:4,unitActions:1,
    unitSide:'ally',unitPattern:card?'cycle':'idle',unitTarget:'nearest',unitTag:tag,unitRounds:rounds,
    unitCards:card?[card]:[]
  },count);
  const encounter=b.encounter;
  if(!encounter.storySummoner){
    const [unit]=spawn(boss,rule.name,rule.hp,1,'storySummoner',0);
    if(!unit)return;
    unit.name=rule.name;
    encounter.storySummoner=unit.id;
    gameLog(b,unit.name+' · 등장');
  }
  const summoner=b.units[encounter.storySummoner];
  if(!gameAlive(summoner)||b.round%2!==0)return;
  const count=Object.values(b.units).filter(unit=>unit.summon?.owner===summoner.id&&gameAlive(unit)).length;
  if(count>=2)return;
  const card=storySummonCards.find(card=>card.id===rule.card);
  summoner.library[card.id]=card;
  const spawned=spawn(summoner,rule.minion,rule.minionHp,2-count,'storyMinion',2,card.id);
  if(spawned.length)gameLog(b,summoner.name+' · '+rule.call+' ('+spawned.length+'기)');
}
function gameConceptIntent(b,foe,party,defaultTarget){
  const encounter=b.encounter,id=encounter.id,deck=b.foeDeck;
  encounter.playerCards=0;encounter.playerNames=[];encounter.roundDamage=0;encounter.partyDamage=0;encounter.gifts=0;encounter.bossHits=0;
  gameStoryReinforcements(b,foe);
  if(id==='flesh01'){
    foe.stacks[redItch]=(foe.stacks[redItch]||0)+1;
    foe.redBleed={count:2,power:foe.stacks[redItch]*4};
  }
  if(id==='scribe01'&&b.round%2===1){
    encounter.tape={hp:foe.hp,positions:Object.fromEntries(Object.values(b.units).filter(gameAlive).map(unit=>[unit.id,unit.pos]))};
    encounter.tapeDamage=0;
  }
  if(id==='artist01'){
    const values=Object.values(foe.inks);
    const max=Math.max(...values),min=Math.min(...values),sum=values.reduce((a,c)=>a+c,0);
    encounter.aura=inkColors[values.indexOf(max)];
    encounter.balanced=sum>=40&&max-min<=10;
    encounter.stained=!encounter.balanced&&min>0&&max>=min*2;
    if(encounter.stained){
      encounter.stain=party.slice().sort((a,c)=>gameDistance(a,foe)-gameDistance(c,foe))[0]?.id;
      encounter.stainFired=true;
    }else delete encounter.stain;
  }
  if(gamePit(b)&&b.round%2===0){
    const mobCount=Object.values(b.units).filter(unit=>unit.pitMob&&gameAlive(unit)).length;
    const open=[18,21,11,28].filter(pos=>!gameBlocked(b,foe).has(pos)&&pos!==foe.pos);
    for(const [index,pos] of open.slice(0,Math.min(2,4-mobCount)).entries()){
      const key='pitMob'+b.round+'-'+index;
      const mob=gameUnit(key,'구덩이의 잡개념물',pos,[conceptEncounterCards.pitMobBite],true,true);
      Object.assign(mob,{hp:45,maxHp:45,pitMob:true});
      b.units[key]=mob;
      gameLog(b,'구덩이 · 잡개념물 증원');
    }
  }
  const canPick=cardId=>{
    if(cardId==='commuteLedger')return party.some(unit=>gameCommuteDelay(unit)>=2);
    if(cardId==='guestAsk')return party.some(unit=>unit.hand.includes(gameConceptFrequent(unit)));
    if(cardId==='fleshFrenzy')return foe.stacks[redItch]>=4;
    if(cardId==='clapScorn')return (foe.stacks['수억의 박수']||0)>=6;
    if(cardId==='pitApron')return foe.hp>15;
    if(cardId==='pitMasterpiece')return Object.values(foe.inks).reduce((a,c)=>a+c,0)>=40;
    return true;
  };
  const rider=encounter.elevator&&party.find(unit=>encounter.elevator.tiles.includes(unit.pos));
  let card;
  if(rider&&encounter.elevator.power===1&&!encounter.elevatorHalted){
    encounter.elevatorHalted=true;
    return {target:rider.id,card:conceptEncounterCards.pitHalt,reachable:true};
  }
  if(rider&&encounter.elevator.power===2&&!encounter.elevatorCut){
    encounter.elevatorCut=true;
    return {target:rider.id,card:conceptEncounterCards.pitPowerCut,reachable:false};
  }
  if(encounter.warmRound===b.round-1&&encounter.stunnedRound!==b.round)card=conceptEncounterCards.pitMasterpiece;
  else if(encounter.stunnedRound===b.round||encounter.mazeClearedRound===b.round){
    return {target:defaultTarget.id,card:firstStopCards.stopWait,reachable:false};
  }else{
    for(let tries=0;tries<deck.cards.length;tries++){
      const next=deck.cards[deck.index];
      deck.index=(deck.index+1)%deck.cards.length;
      if(next==='commuteClose'&&encounter.proof<3){
        deck.index=0;
        return {target:defaultTarget.id,card:firstStopCards.stopWait,reachable:false};
      }
      if(canPick(next)){card=foe.library[next]||conceptEncounterCards[next];break;}
    }
    if(!card)return {target:defaultTarget.id,card:firstStopCards.stopWait,reachable:false};
    if(card.id==='pitMasterpiece'){
      gameTriggers(b,gameContext(foe,pitMasterpieceWarmup,[foe]),'decide',foe);
      gameLog(b,foe.name+' · 궁극기 예열. 이번 턴에 체력 피해 60을 입히면 저지');
      return {target:foe.id,card:pitMasterpieceWarmup,reachable:false};
    }
  }
  if(id==='artist01'&&(!card.support&&encounter.aura==='magenta'||card.id==='pitMasterpiece')){
    const count=card.id==='pitMasterpiece'?Math.min(3,Math.floor(foe.inks.magenta/15)):1;
    if(count)card=gameArtistHitBlocks({...card,hitPowers:[...cardHitPowers(card),...Array(count).fill(card.power)]});
  }
  const isolated=unit=>!party.some(other=>other!==unit&&gameDistance(other,unit)<=1);
  const sorters={
    commuteLedger:(a,c)=>gameCommuteDelay(c)-gameCommuteDelay(a)||a.mind-c.mind,
    guestSeat:(a,c)=>Number(isolated(c))-Number(isolated(a))||a.mind-c.mind,
    guestAsk:(a,c)=>Number(c.hand.includes(gameConceptFrequent(c)))-Number(a.hand.includes(gameConceptFrequent(a))),
    clapCenter:(a,c)=>a.move-c.move||a.mind-c.mind,
    mazeLamp:(a,c)=>c.mind-a.mind
  };
  const ranked=party.slice().sort((a,c)=>(sorters[card.id]?.(a,c)||0)||gameDistance(a,foe)-gameDistance(c,foe));
  const target=ranked[0];
  if(card.support)return {target:target.id,card,reachable:false};
  const mayRetarget=!card.unredirectable&&!sorters[card.id];
  const candidates=mayRetarget?ranked:[target];
  const current=candidates.find(unit=>gameReach(b,card,foe,unit));
  if(current)return {target:current.id,card,reachable:true};
  if(!foe.rooted&&!foe.immovable&&!foe.blockedRounds&&card.id!=='guestRim'&&card.id!=='clapCover'&&
      (id!=='guest01'||isolated(target))&&(id!=='applause01'||(foe.stacks['수억의 박수']||0)<6)){
    const terrain=gamePit(b)?b.zones:[];
    const limit=card.id==='commuteHeel'?3:2;
    const paths=gridPaths(foe.pos,limit,gameBlocked(b,foe),terrain);
    const ordered=[...paths].sort(([,a],[,c])=>gridTravelCost(a,terrain)-gridTravelCost(c,terrain));
    for(const victim of candidates){
      const approach=ordered.find(([pos])=>gameReach(b,card,{...foe,pos},victim));
      if(!approach)continue;
      gameFollowPath(b,foe,approach[1]);
      return {target:victim.id,card,reachable:true};
    }
    const nearest=ordered.reduce((best,entry)=>gridDistance(entry[0],target.pos)<gridDistance(best[0],target.pos)?entry:best);
    gameFollowPath(b,foe,nearest[1]);
  }
  return {target:target.id,card,reachable:false};
}
function gameConceptTile(b,pos,kind,rounds){
  if(gridValid(pos)&&!b.walls.includes(pos))(b.tiles??={})[pos]={kind,source:'enemy',through:b.round+rounds};
}
function gameConceptPush(b,foe,unit,count,pull=false){
  if(gameForcedMoveBlocked(b,unit))return false;
  let blocked=false;
  for(let step=0;step<count;step++){
    const pos=gridDisplacement(foe.pos,unit.pos,pull);
    if(!gamePosition(b,unit,pos)){blocked=true;break;}
  }
  return blocked;
}
function gameConceptApplaud(foe,amount){
  foe.stacks['수억의 박수']=(foe.stacks['수억의 박수']||0)+amount;
}
function gameConceptSatiety(b,foe,amount){
  foe.satiety=Math.min(5,(foe.satiety||0)+amount);
  if(foe.satiety===5&&!b.encounter.coreRound){
    b.encounter.coreRound=b.round+1;b.encounter.stunnedRound=b.round+1;b.encounter.coreHits=0;
    gameLog(b,'세계의 분해자 · 포만감 5 · 다음 라운드 중심 핵 노출');
  }
}
function gameConceptTapeRestore(b,foe,max){
  const tape=b.encounter.tape;
  if(!tape||b.encounter.tangleRound===b.round)return;
  const lost=tape.hp-foe.hp;
  if(lost>0&&lost<=40)gameHeal(b,foe,Math.min(lost,max));
}
function gameConceptBleed(unit,count,power,foe){
  const previous=unit.redBleed?.count||0;
  unit.redBleed={power:(unit.redBleed?.power||0)+power,count:Math.max(previous,count),dealer:foe.id};
  const battle=stackVisualBattles.get(unit);
  if(battle)gamePassiveVisual(battle,unit,'출혈','stack-gained',
    '위력 +'+power+(count>previous?' · 횟수 +'+(count-previous):''));
}
function gameConceptFleshGift(b,foe,unit,count){
  const power=Math.ceil((foe.redBleed?.power||0)/2);
  if(!power||!gameAlive(unit))return;
  foe.redBleed.power-=power;
  gameConceptBleed(unit,count,power,foe);
  gameHeal(b,foe,power);
  b.encounter.gifts++;
}
const gameMasterpieceScale=encounter=>encounter.balanced?1.5:encounter.stained?0.5:1;
function gameEncounterBlock(b,ctx,unit,effect){
  const foe=ctx.actor,e=b.encounter;
  switch(effect.kind.slice('encounter:'.length)){
    case 'workProof':
      if(foe===b.units.enemy&&ctx.opponentAction&&!ctx.opponentAction.actor.enemy){
        ctx.opponentAction.mod-=3;
        e.proof=Math.min(3,e.proof+1);
        gameLog(b,'근무 증명 '+e.proof+'/3');
      }
      break;
    case 'workComplete': e.proofComplete=true;break;
    case 'cardSurcharge': {
      const amount=effect.cost??effect.perSeal*(unit.censusSeals||[]).filter(seal=>seal.through>=b.round).length;
      if(amount)unit.conceptCost={amount,through:b.round+1};
      break;
    }
    case 'lateralPush': {
      const a=gridPoint(foe.pos),c=gridPoint(unit.pos),dx=Math.sign(c.x-a.x),dy=Math.sign(c.y-a.y);
      if(!gameForcedMoveBlocked(b,unit)&&!gamePosition(b,unit,gridIndex(c.x-dy,c.y+dx)))
        gamePosition(b,unit,gridIndex(c.x+dy,c.y-dx));
      break;
    }
    case 'meleeExclusion': unit.guestMelee=b.round+1;break;
    case 'readCopiedEffects':
      ctx.guestReplay=b.guestActions?.find(action=>action.actor!==foe.id&&action.effects.length)||e.sleeve;
      break;
    case 'playCopiedEffects':
      if(ctx.guestReplay&&!ctx.guestReplayed){
        ctx.guestReplayed=true;
        for(const row of ctx.guestReplay.effects)gameApplyVisibleEffect(b,ctx,'hit',unit,0,{...row,to:'target'},unit,new Set());
      }
      break;
    case 'frequentCardPenalty': {
      const card=gameConceptFrequent(unit);
      if(card)unit.guestPenalty={card,through:b.round+1};
      break;
    }
    case 'nextHitDiceCap': foe.guestRim=b.round+1;break;
    case 'randomRefundCard': {
      const id=unit.hand[gameRoll(unit.hand.length)-1];
      if(id)unit.applauseRefund={id,through:b.round+1};
      break;
    }
    case 'expose': e.exposedRound=b.round+1;break;
    case 'mazeImprint': e.entry=unit.pos;unit.whiteMaze={caster:foe.id,through:b.round+2,enemy:true};break;
    case 'mazeReturn':
      if(unit.whiteMaze?.enemy&&unit.whiteMaze.through>=b.round)gamePosition(b,unit,e.entry);
      break;
    case 'midpointWall': {
      const a=gridPoint(foe.pos),c=gridPoint(unit.pos);
      const pos=gridIndex(Math.round((a.x+c.x)/2),Math.round((a.y+c.y)/2));
      if(gridValid(pos)&&!gameBlocked(b,foe).has(pos)&&pos!==foe.pos)
        (b.extraWalls??=[]).push({index:pos,ownerSide:null,through:b.round+1});
      break;
    }
    case 'bleeding':
      if(gameAlive(unit)){
        gameConceptBleed(unit,2,effect.power,foe);
        gameLog(b,unit===foe?foe.name+' · 자기 출혈 위력 +'+effect.power:unit.name+' · 출혈 위력 +'+effect.power+' · 횟수 최소 2');
      }
      break;
    case 'bleedTransfer':
      for(let i=0;i<effect.count;i++)gameConceptFleshGift(b,foe,unit,2);
      break;
    case 'itchDouble': foe.stacks[redItch]=Math.max(1,(foe.stacks[redItch]||0)*2);break;
    case 'recordTape': unit.conceptTape={hp:unit.hp,pos:unit.pos,through:b.round+2};break;
    case 'restoreTapeHp': gameConceptTapeRestore(b,foe,effect.maximum);break;
    case 'moveTowardTape': {
      const pos=e.tape?.positions[unit.id];
      if(gridValid(pos))gameMove(b,unit,pos,1,true);
      break;
    }
    case 'undoMove':
      if(unit.conceptMove?.round===b.round)gamePosition(b,unit,unit.conceptMove.from);
      break;
    case 'tangleTape':
      if((e.tapeDamage||0)>=50){e.tangleRound=b.round;ctx.powerPercent=(ctx.powerPercent||0)-50;}
      break;
    case 'sealLastCard':
      if(!effect.blankOnly||b.zones.includes(unit.pos))gameConceptSeal(b,unit);
      break;
    case 'terrain': gameConceptTile(b,unit.pos,effect.terrain,effect.rounds);break;
    case 'inkDominant': {
      const color=inkColors.slice().sort((a,c)=>(unit.inks?.[c]||0)-(unit.inks?.[a]||0))[0];
      foe.inks[color]+=effect.ink;
      break;
    }
    case 'inkLowest':
      for(const color of inkColors.slice().sort((a,c)=>foe.inks[a]-foe.inks[c]).slice(0,2))foe.inks[color]+=effect.ink;
      break;
    case 'inkBleed': {
      const power=Math.min(5,Math.floor(foe.inks.cyan/10));
      if(power&&gameAlive(unit))gameConceptBleed(unit,2,power,foe);
      break;
    }
    case 'warmup': e.warmRound=b.round;break;
    case 'masterpieceWindow': e.masterpieceRound=b.round;e.masterpieceHealed=0;break;
    case 'masterpieceSpend': {
      const color=inkColors.slice().sort((a,c)=>foe.inks[c]-foe.inks[a])[0];
      const spent=Math.min(15,foe.inks[color]);
      foe.inks[color]-=spent;
      gameLog(b,foe.name+' · 완성된 걸작 · 주색 안료 '+spent+' 소모');
      break;
    }
    case 'inkCostMark': {
      const id=unit.hand.slice().sort((a,c)=>(unit.library[c]?.cost||0)-(unit.library[a]?.cost||0))[0];
      if(id)unit.inkCostMark={id,through:b.round+1};
      break;
    }
    case 'satiety': gameConceptSatiety(b,foe,effect.satiety);break;
    case 'absorb':
      if(unit.shield)gameRemoveShield(unit,unit.shield);
      else if(!gameConceptRemoveBuffs(unit,1)){
        const rubble=b.walls.find(pos=>gridDistance(pos,unit.pos)<=2);
        if(rubble===undefined)break;
        b.walls=b.walls.filter(pos=>pos!==rubble);
      }
      gameConceptSatiety(b,foe,1);
      break;
    case 'removeBuffs': {
      const count=gameConceptRemoveBuffs(unit);
      ctx.removedBuffKinds=count;
      if(count)gameConceptSatiety(b,foe,count);
      break;
    }
    case 'markReflux':
      if((unit.stacks['용해']||0)<=1)e.refluxRound=b.round+1;
      break;
    case 'refluxWindow':
      if(!e.bossHits)e.refluxRound=b.round+1;
      if(e.refluxRound===b.round+1)e.stunnedRound=b.round+1;
      break;
    case 'elevatorCut':
      e.elevator.blockedRound=b.round;
      gameLog(b,'비상 승강기 · 이번 라운드 동력 차단');
      break;
    case 'moveShieldGuard': {
      const guard=b.units.railShield;
      if(gameAlive(guard))gameMove(b,guard,unit.pos,1,true);
      break;
    }
    case 'railAim':
      if(ctx.displacedTargets?.has(unit.id)&&gameRailAim(b,unit))unit.railAimBonus=effect.aim;
      break;
    case 'signal': ctx.additionalRailActions=true;break;
    case 'wideWall': foe.wideWallRound=b.round;break;
    case 'aimedShot':
      if(gameRailAim(b,unit)){
        ctx.mod+=unit.railAimBonus||4;
        ctx.card={...ctx.card,hitPowers:[ctx.card.power,ctx.card.power]};
      }
      break;
    case 'scope':
      foe.scope={round:b.round+1,target:unit.id};
      b.aimLine={round:b.round,index:gridPoint(unit.pos).y,sourceId:foe.id};
      break;
    case 'judgmentStrike': ctx.judgmentStrike=effect;break;
    case 'judgeDebuffs':
      if(unit!==foe&&!ctx.judgeSplash)gameJudgeDebuffs(b,unit,effect.count+(unit.judgmentMark?(effect.markedBonus||0):0));
      break;
    case 'judgeScales': gameJudgeScales(b,ctx,unit);break;
    case 'sharedDebt': {
      const neighbor=unit.stacks['미수금']>=4&&gameConceptParty(b).find(ally=>ally!==unit&&gameDistance(ally,unit)===1);
      gameCollectorGrant(b,unit,neighbor?1:2);
      if(neighbor)gameCollectorGrant(b,neighbor,1);
      break;
    }
    case 'collectorSeal': gameCollectorSeal(b,unit);break;
    case 'controlledPower': unit.controlledPower=(unit.controlledPower||0)+effect.power;break;
    case 'brightLight': gameBrightLight(b,unit);break;
    case 'confessionMark':
      if(gameAlive(unit)){e.marked=unit.id;e.markRound=b.round;gameLog(b,unit.name+' · 고백의 시선');}
      break;
    case 'pardonCleanse':
      if(gamePardonEligible(b,foe,unit)){gameStopCleanup(b,unit);if(e.peaceOpen)e.peace++;}
      break;
    case 'sanctuaryRoll': {
      if(gameDistance(foe,unit)>2)return;
      const roll={faces:[gameRoll(6),gameRoll(6)],sides:6,bonus:4};
      const power=Math.max(1,roll.faces[0]+roll.faces[1]+roll.bonus-Number(b.zones.includes(unit.pos)));
      const damage=gameMentalDamage(b,unit,power,foe,{kind:'card'});
      if(damage)(ctx.sanctuaryDamaged??=new Set()).add(unit.id);
      ctx.judgmentSteps?.push({hit:1,power,terms:gameJudgmentDice(roll),
        impacts:[{unit:gameJudgmentActor(unit),damage,resource:'mind'}]});
      break;
    }
    case 'farthestTeleport': gameStopFarthest(b,foe);break;
    case 'peaceOpen': e.peaceOpen=true;break;
    case 'tearHand':
      if(gameBreakCard(b,unit,{canBreakUnstoppable:true,prefer:'unstoppable'}))(ctx.tornHands??=[]).push(unit);
      break;
  }
}
function gameConceptSeal(b,unit,through=b.round+1){
  const name=unit.conceptLastName;
  if(!name||b.encounter.overloadRound===b.round)return;
  (unit.censusSeals??=[]).push({name,through});
  gameLog(b,unit.name+' · '+name+' 봉인');
}
function gameConceptStrike(b,ctx,unit,dealt){
  const foe=ctx.actor,e=b.encounter;
  if(!foe.enemy){
    if(unit!==b.units.enemy)return;
    if(e.id==='flesh01'&&gameDistance(foe,unit)===1)unit.stacks[redItch]=(unit.stacks[redItch]||0)+1;
    if(e.id==='decomposer01'){
      if(e.coreRound===b.round)e.coreHits++;
      if(gameDistance(foe,unit)===1)gameFieldGrant(b,foe,'용해',1,unit);
    }
    if(e.id==='maze01'&&foe.whiteMaze?.enemy&&foe.whiteMaze.through>=b.round&&foe.mind>=70&&dealt>=15&&e.mazeClearedRound!==b.round+1){
      for(const ally of gameConceptParty(b))if(ally.whiteMaze?.enemy)delete ally.whiteMaze;
      e.mazeClearedRound=b.round+1;e.mazeClears=(e.mazeClears||0)+1;
      gameLog(b,'백색 미궁 해제 · 흰색 미로가 다음 라운드 경직됩니다.');
    }
    return;
  }
  if(foe===b.units.enemy)e.bossHits++;
  if(foe===b.units.enemy&&e.id==='artist01'&&e.aura==='cyan'&&gameAlive(unit))gameConceptBleed(unit,2,1,foe);
}

function gameConceptRemoveBuffs(unit,limit=Infinity){
  const buffs=['집중','강타','맑은 물결','철벽 빗장','비축 금화'].filter(tag=>gameStackActive(unit,tag)).slice(0,limit);
  for(const tag of buffs)gameWriteStacks(unit,tag,[]);
  return buffs.length;
}
function gameConceptEnd(b,foe,party){
  const e=b.encounter,card=b.intent.card;
  if(gameAlive(foe)&&card.effects.some(row=>row.when==='end')){
    gameTriggers(b,gameContext(foe,card,party.filter(gameAlive)),'end');
  }
  const standing=party.filter(gameAlive);
  const allAtStart=standing.length>0&&standing.every(unit=>gridPoint(unit.pos).x===0);
  if(e.id==='guest01'){
    e.sleeve=b.guestActions?.[0]||null;
    const alive=party.filter(gameAlive);
    if(alive.length>=2&&!e.sleeve?.effects.length&&alive.every(unit=>alive.some(other=>other!==unit&&gameDistance(unit,other)<=1)))e.paired=(e.paired||0)+1;
    else e.paired=0;
    if(b.round>=4&&allAtStart)e.withdrew=true;
  }
  if(e.id==='applause01'){
    const released=e.exposedRound===b.round;
    if(!released&&e.playerCards>=4)gameConceptApplaud(foe,2);
    if(released&&standing.every(unit=>unit.mind>=50)&&(e.playerNames?.length||0)>=4&&!foe.stacks['수억의 박수'])e.clean=true;
    if(b.round>=5&&allAtStart)e.withdrew=true;
    if((foe.stacks['수억의 박수']||0)>=6)for(const unit of party.filter(gameAlive))gameMental(b,unit,-3);
  }
  if(e.id==='flesh01'&&gameAlive(foe)){
    const bleed=foe.redBleed?.power||0;
    if(card.id==='fleshFrenzy'&&!e.gifts){
      gameDamage(b,foe,Math.min(foe.hp-1,bleed),foe,false,false,true,{kind:'stack',keyword:'출혈'});
      foe.stacks[redItch]=Math.floor(foe.stacks[redItch]/2);
    }
    gameDamage(b,foe,Math.min(foe.hp-1,bleed),foe,false,false,true,{kind:'stack',keyword:'출혈'});
    if(foe.hp===1&&!e.gifts)e.dried=true;
    if(foe.stacks[redItch]>=8&&allAtStart)e.kindled=true;
  }
  if(e.id==='scribe01'&&gameAlive(foe)){
    if(e.roundDamage<40){
      gameConceptTapeRestore(b,foe,40);
      if(e.tape&&e.tangleRound!==b.round)gamePosition(b,foe,e.tape.positions[foe.id]);
    }
    const alive=party.filter(gameAlive);
    e.outside=e.roundDamage===0&&e.partyDamage===0&&alive.length>0&&alive.every(unit=>unit.pos===(unit.conceptTape?.through>=b.round?unit.conceptTape.pos:e.tape?.positions[unit.id]));
  }
  if(e.id==='decomposer01'){
    if(e.coreRound===b.round&&e.coreHits<3){foe.satiety=0;delete e.coreRound;}
    let total=0;
    for(const unit of Object.values(b.units).filter(gameAlive)){
      if(b.tiles?.[unit.pos]?.kind!=='corrosion')continue;
      total+=gameDamage(b,unit,4,foe,false,false,true,{kind:'other',ongoing:true});
      if(!unit.enemy){gameMental(b,unit,-3);unit.nextMove=Math.max(-7,unit.nextMove-1);}
    }
    if(total&&gameAlive(foe))gameHeal(b,foe,total);
  }
  if(gamePit(b)){
    for(const mob of Object.values(b.units).filter(unit=>unit.pitMob&&gameAlive(unit))){
      const target=gameConceptParty(b).sort((a,c)=>gameDistance(a,mob)-gameDistance(c,mob))[0];
      if(!target)break;
      gameMove(b,mob,target.pos,2,true);
      if(gameDistance(mob,target)===1)gameUnopposedAttack(b,gameEnemyAction(b,mob,target,conceptEncounterCards.pitMobBite));
    }
    if(e.elevator.blockedRound!==b.round&&party.some(unit=>gameAlive(unit)&&e.elevator.tiles.includes(unit.pos))){
      e.elevator.power=Math.min(e.elevator.need,e.elevator.power+1);
      gameLog(b,'비상 승강기 · 동력 '+e.elevator.power+'/'+e.elevator.need);
    }
  }
  if(e.id==='maze01'){
    if(e.mazeClears>=2&&e.mazeClearedRound===b.round&&standing.every(unit=>unit.mind>=50&&!unit.whiteMaze?.enemy))e.unseamed=true;
    if(b.round>=2&&standing.length&&standing.every(unit=>gridDistance(unit.pos,e.entry)<=1&&unit.ruleUsedAttack!==b.round))e.returnedEntry=true;
  }
  if(e.id==='artist01'&&e.warmRound===b.round&&e.roundDamage>=60){
    e.stunnedRound=b.round+1;
    gameLog(b,foe.name+' · 완성된 걸작 준비 저지');
  }
  if(e.id==='artist01'&&e.aura==='yellow'&&gameAlive(foe)){
    gameHeal(b,foe,Math.floor(foe.inks.yellow*0.3));
    gameFieldCleanse(foe);
  }
  if(e.id==='census01'){
    for(const unit of standing){
      if(!e.monuments?.includes(unit.pos)||e.monumentUsed?.includes(unit.id)||unit.ruleUsedAttack===b.round)continue;
      const seal=unit.censusSeals?.find(value=>value.through>=b.round);
      if(!seal)continue;
      unit.censusSeals=unit.censusSeals.filter(value=>value!==seal);
      e.monumentUsed.push(unit.id);
      gameLog(b,unit.name+' · 비석 앞에서 이름 하나가 돌아왔다');
    }
    e.censusBan=(e.records||[]).filter(record=>record.round===b.round&&record.inside||record.round===b.round-1&&!record.inside)
      .map(record=>record.name);
    e.records=(e.records||[]).filter(record=>record.round>=b.round);
    if(e.overloadRound===b.round)e.censusBan=[];
  }
}
function gameConceptOutcome(b,foe,party){
  if(!gameNewConcept(b))return false;
  const e=b.encounter;
  let kind,orb;
  if(!party.length){b.outcome={kind:'wipe',tier:'none'};return false;}
  if(e.elevator?.power===e.elevator?.need&&e.elevator)kind='escape';
  else if(e.coreHits>=3){kind='subdue';orb='pitSlimeCore';}
  else if(!gameAlive(foe)){
    if(e.id==='census01'&&e.overloadFired){kind='overload';orb='conceptCensusOrb';}
    else if(e.id==='census01')kind='wear';
    else if(e.id==='scribe01'&&e.tangleRound===b.round-1){kind='untie';orb='conceptScribeReel';}
    else if(e.id==='artist01'&&e.stainFired){kind='stain';orb='conceptArtistPalette';}
    else kind='break';
  }else if(e.proofComplete){kind='proof';orb='conceptCommutePendulum';}
  else if(e.id==='guest01'&&e.paired>=3){kind='retreat';orb='conceptGuestBowl';}
  else if(e.clean){kind='clean';orb='conceptApplauseCold';}
  else if(e.unseamed){kind='unseam';orb='conceptMazeCorner';}
  else if(e.withdrew)kind='withdraw';
  else if(e.returnedEntry)kind='entry';
  else if(e.kindled)kind='kindle';
  else if(e.dried){kind='dry';orb='conceptFleshBead';}
  else if(e.outside)kind='outside';
  if(!kind)return false;
  const failure=['escape','outside','withdraw','entry','kindle'].includes(kind);
  const rush=kind==='break'&&e.id!=='scribe01';
  if(rush){
    const rolls=[gameRoll(10),gameRoll(10)],total=rolls[0]+rolls[1];
    const reward={commute01:'conceptCommutePendulum',guest01:'conceptGuestBowl',applause01:'conceptApplauseCold',
      maze01:'conceptMazeCorner',flesh01:'conceptFleshBead',artist01:'conceptArtistPalette',decomposer01:'pitSlimeCore'}[e.id];
    b.outcome={kind,tier:'bruteKill',extract:{rolls,total,need:10},orb:total>=10?reward:null};
  }else b.outcome={kind,tier:failure||!orb?'none':'puzzleSolved',orb:orb||null,cleared:!['withdraw','entry','kindle'].includes(kind)};
  gameLog(b,e.name+' · '+kind);
  return true;
}
function gameNext(b) {
  if(gameIsPaper(b)){gamePaperNext(b);return;}
  if(gameIsSurvival(b)){gameSurvivalNext(b);return;}
  const enemy=b.units.enemy, party=Object.values(b.units).filter(u=>!u.enemy&&gameAlive(u));
  const foes=Object.values(b.units).filter(unit=>unit.enemy&&gameAlive(unit));
  if(gameIsBright(b)&&!enemy.excluded)gameBrightTransition(b);
  const brightWipe=gameIsBright(b)&&!party.some(unit=>unit.id!=='conceptDawn'&&!unit.brainwashed&&!unit.collapsed);
  if(brightWipe)b.outcome={kind:b.encounter.stage>1?'sanctuaryBreak':'brainwashed',orb:null};
  const inactive=Object.values(b.units).filter(unit=>unit.excluded&&unit.hp>0);
  const peaceful=!inactive.length&&(gameConceptOutcome(b,enemy,party)||gameStopOutcome(b,enemy,party)||gameCollectorOutcome(b,enemy,party)||gameJudgeOutcome(b,enemy,party)||
    gameRailOutcome(b,foes,party));
  if (peaceful||!foes.length&&!inactive.some(unit=>unit.enemy)||!party.length&&!inactive.some(unit=>!unit.enemy)||brightWipe&&!inactive.length) {
    b.phase='finished';
    if(b.encounter?.storySummoner){
      const summoner=b.encounter.storySummoner;
      for(const unit of Object.values(b.units))if(unit.id===summoner||unit.summon?.owner===summoner)unit.hp=0;
    }
    b.result=b.outcome?.cleared===false?'철수':!peaceful&&foes.length?'패배':'승리';
    for(const unit of Object.values(b.units)){
      delete unit.lifeSteal;
      delete unit.redBleed;
      delete unit.inks;
      delete unit.inkBuff;
      delete unit.applauseRelease;
      delete unit.contemptThrough;
      delete unit.applauseShieldCut;
      if(gameIsBright(b))delete unit.stacks[brightLight];
      delete unit.queuedShields;delete unit.nextShield;
      if(unit.shield)gameExpireShields(unit,()=>true);
      for(const [name,trait] of Object.entries(unit.stackTraits||{})){
        if(trait.concept)gameWriteStacks(unit,name,[]);
      }
    }
    if(b.result==='승리')for(const unit of party)gameMental(b,unit,10);
    gameLog(b,'전투 '+b.result);
    return;
  }
  if(!party.length||enemy.excluded){
    b.intent={target:party[0]?.id||inactive.find(unit=>!unit.enemy)?.id,card:firstStopCards.stopWait,reachable:false};
    if(gameIsRail(b)){
      b.intentQueue=[];
      if(party.length){gameRailRound(b,party);if(b.intentQueue.length)b.intent=b.intentQueue[0];}
    }
    b.plans={};b.phase='planning';
    if(b.round>1)for(const unit of party)gameDraw(unit,Math.max(0,(unit.combat?.handSize??handTarget)-unit.hand.length),b);
    gameDeckEffects(b,'turnStart');
    return;
  }
  for(const unit of [enemy,...party]){
    if(unit.positionAnchor==null||(unit.anchorRound||0)>b.round)continue;
    const anchor=unit.positionAnchor;
    delete unit.positionAnchor;
    delete unit.anchorRound;
    if(unit.pos!==anchor){
      gameLog(b,unit.name+(gamePosition(b,unit,anchor)?' · 귀환 좌표로 복귀':' · 귀환 좌표가 막힘'));
    }
  }
  const available=party.filter(unit=>!unit.brainwashed&&unit.id!=='conceptDawn');
  const victim=available.find(u=>u.provoked)||available.slice().sort((a,c)=>gameDistance(a,enemy)-gameDistance(c,enemy))[0]||party[0];
  if(victim.provoked)gameLog(b,victim.name+' · 도발로 예고 공격 유도');
  for(const unit of party)unit.provoked=false;
  const distance=gameDistance(victim,enemy);
  if(distance>4&&!gameNewConcept(b)&&!gameIsRail(b)&&!enemy.immovable&&!enemy.rootNext&&!enemy.blockedRounds)gameMove(b,enemy,victim.pos,Math.min(bounded(2+enemy.nextMove,0,7),distance-4),true);
  enemy.rooted=!!enemy.rootNext;
  enemy.rootNext=false;enemy.nextMove=0;
  if(gameIsRail(b)){
    gameRailRound(b,party);
    b.intent=b.intentQueue[0]||{card:firstStopCards.stopWait,target:victim.id,reachable:false};
  }else if(!gameNewConcept(b)&&b.foeDeck?.cards.length===0)b.intent={target:victim.id,card:firstStopCards.stopWait,reachable:false,vanished:true};
  else if(gameNewConcept(b))b.intent=gameConceptIntent(b,enemy,party,victim);
  else if(gameIsFirstStop(b))b.intent=gameStopIntent(b,enemy,party);
  else if(gameIsCollector(b)){
    const deck=b.foeDeck;
    const paused=b.encounter.breakRound===b.round;
    const next=deck.cards[deck.index];
    const card=paused?firstStopCards.stopWait:enemy.library[next]||collectorCards[next];
    if(!paused)deck.index=(deck.index+1)%deck.cards.length;
    const target=card.unredirectable?[...party].sort((a,c)=>(c.stacks['미수금']||0)-(a.stacks['미수금']||0)||a.hand.length-c.hand.length)[0]:victim;
    b.intent={target:target.id,card,reachable:!paused};
  }else if(gameIsJudge(b)){
    const deck=b.foeDeck;
    const next=deck.cards[deck.index];
    const card=enemy.library[next]||judgeCards[next];
    deck.index=(deck.index+1)%deck.cards.length;
    const marked=gameJudgeRound(b,party);
    const attack=card.id==='judgeAxe'&&marked?{...card,hitPowers:[card.power,card.power]}:card;
    b.intent={target:(marked||victim).id,card:attack,reachable:true};
  }else if(gameIsBright(b)){
    if(b.encounter.stage===1)for(const unit of party.filter(unit=>unit.brainwashed)){
      gameRestoreHealth(b,unit,10);
      gameGainShield(b,unit,15,{shieldCap:45,shieldDuration:1},'brightRound');
    }
    b.intent=gameBrightIntent(b,enemy,victim);
  }else if(b.encounter?.id==='wingedCatDummy')b.intent={target:victim.id,card:firstStopCards.stopWait,reachable:false};
  else b.intent={target:victim.id,card:gameFoe,reachable:true};
  b.plans={};
  b.phase='planning';
  if(b.round===1){
    const opening=party.map(unit=>[unit,[...unit.hand]]);
    for(const [unit,ids] of opening)gameCardZoneEvents(b,unit,ids,'cardDrawn');
  }else for(const unit of party){
    for(const queued of unit.queuedShields||[]){
      const gained=gameGainShield(b,unit,queued.amount,queued.effect,queued.key);
      if(gained)gameLog(b,unit.name+' · 보호막 '+gained+' 획득');
    }
    if(unit.nextShield)gameGainShield(b,unit,unit.nextShield);
    delete unit.queuedShields;delete unit.nextShield;
    if(gameAlive(unit))gameDraw(unit,Math.max(0,(unit.combat?.handSize??handTarget)-unit.hand.length)+(unit.lateDraw||0),b);
    delete unit.lateDraw;
  }
  gameDeckEffects(b,'turnStart');
  for(const unit of Object.values(b.units))unit.applauseMoveStart=unit.move;
  gameApplauseRound(b,'turnStart');
  gameFieldRound(b,'turnStart');
  for(const unit of Object.values(b.units).filter(gameAlive))gameItchRound(b,unit,'turnStart');
  if(!gameIsFirstStop(b)&&!gameIsRail(b))b.intent.reachable=b.intent.reachable&&gameActionsLeft(enemy)>0&&
    gameReach(b,b.intent.card,enemy,b.units[b.intent.target]);
  if(!inactive.length&&(!foes.some(gameAlive)||!party.some(gameAlive)))gameNext(b);
}
function gameCollection(profile,row){
  const cards=new Map((profile?.cards||[]).map(card=>[card.id,card]));
  if(row)for(const card of JSON.parse(row.cards))cards.set(card.id,card);
  const deck=row?JSON.parse(row.deck):[];
  const entries=[...cards.values()].map(gameCharacterCardTag);
  const stacks=row?.stack_names?JSON.parse(row.stack_names):[];
  return {cards:entries.filter(card=>!card.deleted),deleted:entries.filter(card=>card.deleted),
    deck:deck.length?deck:profile?.deck||[],stackNames:stacks.map(stack=>typeof stack==='string'?stack:stack.name),
    stackTraits:stacks.filter(stack=>typeof stack==='object').map(gameUpgradeStackTrait),revision:row?.revision||0};
}
function gameSheetCollection(collection,setup){
  if(!setup)return collection;
  return {...collection,cards:[...collection.cards],deleted:[...collection.deleted],deck:[...setup.deck],
    stackNames:setup.stacks.map(stack=>typeof stack==='string'?stack:stack.name),
    stackTraits:setup.stacks.filter(stack=>typeof stack==='object').map(gameUpgradeStackTrait)};
}
function gameShareBundle(card,cards){
  const builtIns=new Set(gameCatalogue.map(entry=>entry.id));
  const owned=new Map(cards.map(entry=>[entry.id,entry]));
  const bundle=new Map();
  const collect=entry=>{
    if(!entry||bundle.has(entry.id))return;
    bundle.set(entry.id,entry);
    for(const effect of entry.effects||[]){
      for(const id of effectCardReferences(effect)){
        if(!id||builtIns.has(id))continue;
        const dependency=owned.get(id);
        if(!dependency)gameFail('효과에서 참조하는 카드를 확인하세요.');
        collect(dependency);
      }
    }
  };
  collect(card);
  return [...bundle.values()];
}
function gameImportCards(source,owned,shared=false,ids=null){
  if(!Array.isArray(source)||!source.length||source.some(card=>
    !card||typeof card!=='object'||typeof card.id!=='string'||!card.id||card.id.length>70||
    gameCatalogue.some(builtIn=>builtIn.id===card.id)||!Array.isArray(card.effects)
  ))gameFail('가져올 카드의 형식을 확인하세요.');
  ids??=new Map(source.map(card=>[card.id,gameId()]));
  if(ids.size!==source.length)gameFail('파일에 같은 카드 ID가 여러 번 나와요.');
  const known=[...gameCatalogue,...owned,...[...ids.values()].map(id=>({id}))];
  return source.map(card=>{
    const effects=card.effects.map(effect=>{
      const remapped=mapEffectCardReferences(effect,id=>ids.get(id)||id);
      if(['awakenBody','inscribeMeaning'].includes(effect?.kind)&&effect.perStack){
        return {...remapped,amount:effect.amount*effect.perStack};
      }
      return remapped;
    });
    const imported=gameCard({...card,effects},ids.get(card.id),known);
    if(shared)imported.shareOrigin=card.shareOrigin||card.id;
    return imported;
  });
}
function gameActivityLocations(input){
  if(input==null)return [];
  if(!Array.isArray(input)||input.some(tag=>typeof tag!=='string'))gameFail('활동지를 확인하세요.');
  const tags=gameStoredActivityLocations(input);
  if(input.some(tag=>!canonicalActivityLocation(tag)))gameFail('유효한 활동지를 선택하세요.');
  return tags;
}
function gameStoredActivityLocations(input){
  return Array.isArray(input)?[...new Set(input.map(canonicalActivityLocation).filter(Boolean))]:[];
}

const gameAuthoringFormats={cardImport:cardFileFormat,passiveImport:passiveFileFormat,
  characterImport:characterFileFormat,conceptToolImport:conceptToolFileFormat,stackImport:stackFileFormat};
function gameInspectAuthoringImport(file,diagnostics){
  // Run the production validators with one effect at a time to isolate timing errors.
  // Resolve ID existence provisionally here. The full import checks real references and limits.
  const check=(effect,path,name,validate)=>{
    try{
      const known=effectCardReferences(effect).map(id=>({id}));
      validate(effect,known);
    }catch(err){
      if(!(err instanceof GameInputError))throw err;
      if(!(err instanceof GameTimingError))return true;
      diagnostics.push({path,name,kind:effect?.kind,when:effect?.when,action:'skipped',message:err.message});
      return false;
    }
    return true;
  };
  const inspect=(key,validate,omitEmpty=false)=>{
    if(!Array.isArray(file[key]))return file[key];
    return file[key].flatMap((entry,index)=>{
      if(!Array.isArray(entry?.effects)||!entry.effects.length)return [entry];
      const effects=entry.effects.filter((effect,n)=>check(effect,[key,index,'effects',n,'when'],entry.name,
        (row,known)=>validate(entry,row,known)));
      if(omitEmpty&&!effects.length)return [];
      return [{...entry,effects}];
    });
  };
  const passive=(entry,row,known)=>gamePassive({...entry,effects:[row]},'import-check',known);
  const result={...file};
  if(Object.hasOwn(file,'cards'))result.cards=inspect('cards',(entry,row,known)=>
    gameCard({...entry,image:'',effects:[row]},entry.id,known));
  const character=file.format===characterFileFormat;
  if((character||file.format===passiveFileFormat)&&Object.hasOwn(file,'passives'))result.passives=inspect('passives',passive,true);
  if((character||file.format===conceptToolFileFormat)&&Object.hasOwn(file,'conceptTools'))result.conceptTools=inspect('conceptTools',passive,true);
  if((character||file.format===stackFileFormat)&&Object.hasOwn(file,'stacks'))result.stacks=inspect('stacks',(entry,row,known)=>
    gameStackTrait({...entry,effects:[row]},known));
  if(character&&Array.isArray(file.mindRules))result.mindRules=file.mindRules.filter((row,index)=>
    check(row,['mindRules',index,'when'],'정신력 변동 조건',(effect,known)=>gameCharacterMindRules([effect],known)));
  if(character&&Array.isArray(file.character?.activityLocations)){
    const locations=file.character.activityLocations.map((tag,index)=>{
      const canonical=canonicalActivityLocation(tag);
      if(canonical!==tag)diagnostics.push({
        path:['character','activityLocations',index],name:'활동지',action:canonical?'normalized':'skipped',
        message:canonical?'「'+tag+'」 → 「'+canonical+'」로 저장해요.':
          '「'+String(tag)+'」의 실제 구역을 확인해 공식 활동지 태그를 선택하세요.'
      });
      return canonical;
    });
    result.character={...file.character,activityLocations:[...new Set(locations.filter(Boolean))]};
  }
  return result;
}
const gameRevealTier=progress=>revealThresholds.filter(threshold=>progress>=threshold).length;
function gameObserve(b,entity,increase){
  if(!entity?.enemy)return;
  const tags=entity.locationTags||[];
  const intel=b.intel??={};
  const overlap=()=>Object.values(b.units).filter(unit=>!unit.enemy&&!unit.bot&&gameAlive(unit)&&tags.length&&
    (unit.activityLocations||[]).some(tag=>tag==='전 구역'||tags.includes('전 구역')||tags.includes(tag))).length;
  const entry=intel[entity.id]??={overlap:overlap(),progress:0,tier:0};
  const previousTier=gameRevealTier(entry.progress);
  entry.progress=Math.min(100,Math.max(entry.progress,entry.overlap*25)+increase);
  const tier=gameRevealTier(entry.progress);
  if(increase)for(let level=previousTier+1;level<=tier;level++)gameLog(b,entity.name+' · 관찰 '+level+'단계 해금');
  entry.tier=tier;
}
function gameRevealCard(card,tier){
  if(!card||tier===3)return card;
  const hidden=[...(tier<1?['power','hitPowers','hitPowerExpressions','hitTargets','cost']:[]),
    ...(tier<2?['effects']:[]),'notes','flavor','hitFlavors','locationTags'];
  const result={...card,revealTier:tier,revealHidden:hidden};
  for(const key of hidden)delete result[key];
  if(tier<2)result.effects=[];
  else result.effects=card.effects.map(({condition,conditionCardId,conditionStackTag,threshold,flow,...effect})=>effect);
  return result;
}
function gameCardKeywordDefinitions(card,traits,manager){
  if(!traits?.length||!card)return {};
  const visible=manager?card:gamePublicView(card);
  const rows=visible.effects||[];
  const references=new Set(rows.flatMap(effectStackNames));
  const text=[visible.notes,visible.flavor,...(visible.hitFlavors||[]),...(visible.publicHints||[]),
    ...rows.flatMap(effect=>[effect.publicLabel,effect.flavor])].filter(Boolean);
  return Object.fromEntries(traits.filter(trait=>trait.name!=='출혈'&&(references.has(trait.name)||text.some(line=>line.includes(trait.name))))
    .map(trait=>[trait.name,trait]));
}
function gameCardPreview(card,tier,unit,manager){
  const visible=gameRevealCard(card,tier);
  const keywords=gameCardKeywordDefinitions(visible,Object.values(unit?.stackDefinitions||{}),manager);
  return Object.keys(keywords).length?{...visible,keywordDefinitions:keywords}:visible;
}
function gameProfileFields(input,mind){
  const name=gameText(input.name,36),country=gameText(input.country,8),status=input.status;
  if(!name||!statuses.includes(status)||!/^제[1-9]국$|^중앙국$/.test(country))gameFail('이름, 출신국, 시작 신분을 확인하세요.');
  if(status==='월정커'&&!/^제[4-8]국$/.test(input.wall))gameFail('월정커의 생활 장벽은 제4~제8국에서 선택하세요.');
  const stats=input.stats;
  if(!Array.isArray(stats)||stats.length!==6||!stats.every(n=>gameInt(n,0,100))||stats.reduce((a,n)=>a+n,0)!==300)gameFail('능력치는 각 0~100, 합계 300이어야 해요.');
  if(!gameInt(mind,0,100))gameFail('정신력은 0~100으로 설정하세요.');
  return {name,country,status,activityLocations:gameActivityLocations(input.activityLocations),wall:status==='월정커'?input.wall:'',job:gameText(input.job,36),
    goal:gameText(input.goal,180),concept:gameText(input.concept,180),stats,mind};
}
const gameStandingKey=image=>typeof image==='string'&&/^standing\/[a-f0-9]{32}$/.test(image);
async function gameStoreStanding(bucket,request,declaredSize){
  if(!bucket)gameFail('스탠딩 저장소에 연결할 수 없어요.');
  const length=request.headers.get('Content-Length');
  const size=length===null?declaredSize:Number(length);
  if(declaredSize!=null&&size!==declaredSize)gameFail('스탠딩 파일 크기가 올바르지 않아요.');
  if(!request.body||!Number.isInteger(size)||size<12||size>maxStandingImageBytes)
    gameFail('스탠딩 이미지는 파일당 50MB까지 올릴 수 있어요.');
  const bytes=new Uint8Array(size);
  let offset=0;
  const reader=request.body.getReader();
  try{
    while(true){
      const {done,value}=await reader.read();
      if(done)break;
      if(offset+value.length>size){
        await reader.cancel();
        gameFail('스탠딩 파일 크기가 올바르지 않아요.');
      }
      bytes.set(value,offset);
      offset+=value.length;
    }
  }finally{reader.releaseLock();}
  if(offset!==size)gameFail('스탠딩 업로드가 완료되지 않았어요.');
  const signature=(start,...values)=>values.every((value,index)=>bytes[start+index]===value);
  let contentType;
  if(signature(0,137,80,78,71,13,10,26,10))contentType='image/png';
  else if(signature(0,255,216,255))contentType='image/jpeg';
  else if(signature(0,82,73,70,70)&&signature(8,87,69,66,80))contentType='image/webp';
  else gameFail('PNG, JPEG, WebP 스탠딩을 올려 주세요.');
  return gameSaveStanding(bucket,bytes,contentType);
}
async function gameSaveStanding(bucket,bytes,contentType){
  const key='standing/'+crypto.randomUUID().replaceAll('-','');
  await bucket.put(key,bytes,{httpMetadata:{contentType}});
  if((await bucket.head(key))?.size!==bytes.byteLength)gameFail('스탠딩 원본이 저장되지 않았어요. 다시 시도해 주세요.');
  return key;
}
async function gameCharacterArt(art,bucket,storeInline=false){
  if(!art||typeof art!=='object'||Array.isArray(art))gameFail('캐릭터 파일의 일러스트 목록을 확인하세요.');
  const slots={};
  for(const [slot,image] of Object.entries(art)){
    gameValidateArt(slot,image);
    if(gameStandingKey(image)){
      if(!(await bucket?.head(image)))gameFail(slot+' 일러스트 원본을 찾을 수 없어요. 원본 파일을 다시 등록해 주세요.');
      slots[slot]=image;
    }else if(image&&storeInline&&bucket){
      const comma=image.indexOf(',');
      const bytes=Uint8Array.from(atob(image.slice(comma+1)),byte=>byte.charCodeAt(0));
      slots[slot]=await gameSaveStanding(bucket,bytes,image.slice(5,image.indexOf(';')));
    }else if(image)slots[slot]=image;
  }
  return slots;
}
function gameValidateArt(slot,image){
  const [form,pose,extra]=slot.split('.');
  if(extra!==undefined||!Object.hasOwn(artForms,form)||!Object.hasOwn(artPoses,pose))gameFail('일러스트 종류를 확인하세요.');
  if(!gameStandingKey(image))gameValidateImage(image,maxPortraitDataLength);
}
function gameValidateImage(image,limit){
  if(typeof image!=='string'||image.length>limit||image&&(image.split(',').at(-1).length%4!==0||!/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(image)))gameFail('일러스트 형식이나 크기를 확인하세요.');
}
function gameExportPassives(passives,owned){
  const cards=new Map();
  for(const passive of passives){
    for(const card of gameShareBundle(passive,owned).slice(1))cards.set(card.id,card);
  }
  return {passives:passives.map(migrateHanPassives),cards:[...cards.values()]};
}
function gameImportPassives(file,existing,cards,enabled,includeTools=false,ids=new Map()){
  const tools=includeTools?(file.conceptTools===undefined?[]:file.conceptTools):[];
  if(!Array.isArray(tools)||tools.length>maxConceptTools)gameFail('개념 도구 수를 확인하세요.');
  if(!Array.isArray(file.passives)||existing.length+file.passives.length>maxPassives)gameFail('패시브 목록 또는 수를 확인하세요.');
  if(!Array.isArray(file.cards)||file.cards.some(card=>!card||typeof card.id!=='string'))gameFail('참조 카드 파일 형식을 확인하세요.');
  for(const card of file.cards)if(!ids.has(card.id))ids.set(card.id,gameId());
  const imported=file.cards.length?gameImportCards(file.cards,cards,false,ids):[];
  const owned=[...gameCatalogue,...cards,...imported];
  const read=(passive,tool=false)=>{
    if(!passive||!Array.isArray(passive.effects))gameFail('패시브 파일의 효과를 확인하세요.');
    return (tool?gameConceptTool:gamePassive)({...passive,enabled:enabled&&passive.enabled!==false,
      effects:passive.effects.map(effect=>mapEffectCardReferences(effect,id=>ids.get(id)||id))},undefined,owned);
  };
  return {passives:[...existing,...file.passives.map(passive=>read(passive))],passiveCards:[...cards,...imported],
    ...(includeTools?{conceptTools:tools.map(tool=>read(tool,true)),mindRules:gameCharacterMindRules(file.mindRules??[],owned,id=>ids.get(id)||id)}:{})};
}
async function gameLoadCharacter(profile,file,ids,bucket){
  const fields=file.character;
  if(!fields)gameFail('캐릭터 파일 형식을 확인하세요.');
  const sheet=gameProfileFields(fields,fields.mind);
  const passives=gameImportPassives(file,[],[],true,true,ids);
  const art=await gameCharacterArt(fields.art??{},bucket,true);
  Object.assign(profile,sheet,passives,{art,artVersion:(profile.artVersion||0)+1});
}
const gameCardNameKey=name=>name.normalize('NFKC').toLowerCase().replace(/[\s·ㆍ'‘’"“”]/g,'');
const gameNormalCard=card=>card&&!cardUsesAuxiliaryHand(card)&&!card.generated;
const gameMainDeckCount=cards=>cards.filter(gameNormalCard).length;
const gameLostCardNames=campaign=>new Set(campaign.lostCards.map(card=>gameCardNameKey(card.name)));

function gameDeck(owned,ids,{target=deckSize,banned=new Set(),useStarter=!ids?.length}={}){
  const catalogue=new Map(owned.map(card=>[card.id,card]));
  const selected=(useStarter?gameStarterDeck:ids.map(id=>catalogue.get(id))).filter(card=>card&&!card.generated&&!card.temporary);
  let total=0;
  const deck=selected.filter(card=>{
    if(cardUsesAuxiliaryHand(card))return true;
    if(total>=target)return false;
    total++;
    return true;
  });
  if(total>=target)return deck;
  const fill=[...gameStarterDeck,...gameCatalogue].filter(card=>gameNormalCard(card)&&!banned.has(gameCardNameKey(card.name)));
  for(const card of fill){
    if(total>=target)break;
    if(deck.filter(entry=>entry.id===card.id).length>=deckCopyLimit)continue;
    deck.push(card);
    total++;
  }
  return deck;
}
function gameValidateDeck(ids,owned,banned){
  if(!Array.isArray(ids))gameFail('덱 편성 목록을 확인하세요.');
  const catalogue=new Map(owned.map(card=>[card.id,card]));
  const cards=ids.map(id=>catalogue.get(id));
  if(cards.some(card=>!card||card.generated||card.temporary))gameFail('보관함에 있는 덱 편성용 카드만 고를 수 있어요.');
  const counts=new Map();
  for(const id of ids)counts.set(id,(counts.get(id)||0)+1);
  if([...counts.values()].some(count=>count>deckCopyLimit))gameFail('같은 카드는 최대 '+deckCopyLimit+'장까지 넣을 수 있어요.');
  const ordinary=gameMainDeckCount(cards);
  if(ordinary===deckSize)return cards;
  // Older character files and clients counted the auxiliary cards in ten slots.
  if(ids.length===deckSize&&ordinary<deckSize){
    const expanded=gameDeck(owned,ids,{banned});
    if(gameMainDeckCount(expanded)===deckSize)return expanded;
  }
  gameFail('일반 덱을 '+deckSize+'장으로 편성하세요. 보조 패는 따로 계산합니다.');
}
function gameUpgradeCampaignDecks(campaign){
  if(!campaign||campaign.mainDeckSize===deckSize)return;
  const owned=[...gameCatalogue,...conceptRewardCards,...trainShopCards,...Object.values(campaign.definitions||{})];
  const banned=gameLostCardNames(campaign);
  const update=(party,losses,refilled)=>party.forEach(unit=>{
    const open=losses.filter(loss=>loss.actor===unit.id&&!refilled.has(loss.replacedBy)).length;
    unit.deck=gameDeck(owned,unit.deck,{target:deckSize-open,banned,useStarter:false}).map(card=>card.id);
  });
  update(campaign.party,campaign.lostCards,new Set(campaign.lostCards.map(loss=>loss.replacedBy).filter(Boolean)));
  for(const checkpoint of campaign.checkpoints){
    update(checkpoint.party,campaign.lostCards.slice(0,checkpoint.lossCount??0),new Set(checkpoint.refilled||[]));
  }
  campaign.mainDeckSize=deckSize;
}
function gameCampaignDeck(state,id,collection){
  const campaign=state.campaign;
  const party=campaign?.party.find(unit=>unit.id===id);
  const owned=[...gameCatalogue,...conceptFollowups,...gameUnlockedCards(state.profiles[id]),...collection.cards,...Object.values(campaign?.definitions||{})];
  if(!party)return {owned,cards:gameDeck(owned,collection.deck)};
  const cards=party.deck.map(cardId=>owned.find(card=>card.id===cardId));
  if(gameMainDeckCount(cards)!==deckSize||cards.some(card=>!card))gameFail('소실된 일반 덱의 빈자리를 새 카드로 채운 뒤 출발하세요.');
  return {owned,cards};
}
function gameCheckpoint(state,b,kind='auto',label=''){
  const campaign=state.campaign??={saveVersion:2,mainDeckSize:deckSize,sequence:0,station:0,party:[],checkpoints:[],loopCount:0,residue:0,
    memory:{intel:{}},lostCards:[],definitions:{}};
  if(b&&!Object.values(b.units).some(unit=>!unit.enemy&&!unit.bot))return;
  if(b){
    if(b.outcome?.cleared!==false)campaign.station++;
    campaign.party=Object.values(b.units).filter(unit=>!unit.enemy&&!unit.bot).map(unit=>{
      for(const id of unit.configuredDeck){
        if(!gameCatalogue.some(card=>card.id===id)&&unit.library[id])campaign.definitions[id]=unit.library[id];
      }
      const owned=[...gameCatalogue,...Object.values(campaign.definitions)];
      const deck=gameDeck(owned,unit.configuredDeck,{banned:gameLostCardNames(campaign)}).map(card=>card.id);
      return {id:unit.id,name:unit.name,mind:unit.mind,orbs:[...(state.profiles[unit.id]?.orbs||[])],deck};
    });
    for(const [id,{progress}] of Object.entries(b.intel||{})){
      const key=b.encounter?b.encounter.id+':'+id:id;
      campaign.memory.intel[key]=Math.max(progress,campaign.memory.intel[key]||0);
    }
  }
  if(!campaign.party.length)gameFail('열차 복귀 기록이 있어야 저장할 수 있어요.');
  if(kind==='manual'&&campaign.checkpoints.filter(entry=>entry.kind==='manual').length>=4)gameFail('수동 저장은 네 개까지 만들 수 있어요.');
  const checkpoint={id:'ck_'+(++campaign.sequence),kind,label:label||'열차 복귀 '+campaign.station,
    station:campaign.station,party:structuredClone(campaign.party),lossCount:campaign.lostCards.length,
    refilled:campaign.lostCards.flatMap(loss=>loss.replacedBy?[loss.replacedBy]:[])};
  if(state.storyRun)checkpoint.storyRun=structuredClone(state.storyRun);
  campaign.checkpoints.push(checkpoint);
  while(campaign.checkpoints.length>12)campaign.checkpoints.splice(campaign.checkpoints.findIndex(entry=>entry.kind==='auto'),1);
}
function gameRestoreParty(campaign,checkpoint){
  const party=structuredClone(checkpoint.party);
  for(const [index,loss] of campaign.lostCards.entries()){
    const unit=party.find(unit=>unit.id===loss.actor);
    if(!unit)continue;
    if(index>=checkpoint.lossCount){
      const position=unit.deck.indexOf(loss.cardId);
      if(position>=0)unit.deck.splice(position,1);
    }
    if(loss.replacedBy&&!checkpoint.refilled.includes(loss.replacedBy))unit.deck.push(loss.replacedBy);
  }
  return party;
}
function gameLoopRevert(state,input){
  const campaign=state.campaign;
  const checkpoint=campaign?.checkpoints.find(entry=>entry.id===input.checkpointId);
  if(!checkpoint||campaign.loopCount>=12)gameFail('회귀할 수 있는 책갈피가 없어요.');
  const party=gameRestoreParty(campaign,checkpoint);
  const lookup=id=>gameCatalogue.find(card=>card.id===id)||campaign.definitions[id]||(id===darkForgive.id?darkForgive:null);
  const selected=party.find(unit=>unit.id===input.target)||[...party].sort((a,c)=>c.mind-a.mind)[0];
  const payer=[selected,...party.filter(unit=>unit!==selected)].find(unit=>unit.deck.some(id=>gameNormalCard(lookup(id))));
  if(payer){
    const id=input.cardId||payer.deck.find(id=>gameNormalCard(lookup(id)));
    if(!payer.deck.includes(id)||!gameNormalCard(lookup(id)))gameFail('회귀의 대가로 낼 일반 카드를 선택하세요.');
    payer.deck.splice(payer.deck.indexOf(id),1);
    campaign.lostCards.push({actor:payer.id,cardId:id,name:lookup(id).name,checkpointId:checkpoint.id,replacedBy:null});
  }
  campaign.loopCount++;
  campaign.residue++;
  campaign.station=checkpoint.station;
  campaign.party=party;
  if(checkpoint.storyRun)state.storyRun=structuredClone(checkpoint.storyRun);
  campaign.checkpoints=campaign.checkpoints.slice(0,campaign.checkpoints.indexOf(checkpoint)+1);
  for(const unit of party)Object.assign(state.profiles[unit.id]??={cards:[],deck:[]},{mind:unit.mind,orbs:unit.orbs});
  state.battle=null;
}
function gameLoopRefill(state,actor,input){
  const campaign=state.campaign;
  const unit=campaign?.party.find(unit=>unit.id===actor);
  const loss=campaign?.lostCards.find(entry=>entry.actor===actor&&!entry.replacedBy);
  if(!unit||!loss||gameMainDeckCount(unit.deck.map(id=>campaign.definitions[id]||gameCatalogue.find(card=>card.id===id)))>=deckSize)gameFail('작성할 빈 카드 자리가 없어요.');
  const name=gameText(input.name,21), power=parsePower(input.power), range=Number(input.range),cost=Number(input.cost);
  const ceiling=Math.max(...gameCatalogue.filter(gameNormalCard).map(card=>cardHitPowers(card).reduce((sum,formula)=>{
    const parsed=parsePower(formula);
    return sum+parsed.bonus+parsed.count*parsed.sides;
  },0)));
  if(!name||name.length>20||!power||power.bonus+power.count*power.sides>ceiling||!gameInt(range,1,5)||!gameInt(cost,0,5))
    gameFail('새 카드의 이름, 위력, 사거리와 정신력 소모를 확인하세요.');
  const key=gameCardNameKey(name);
  if(!key||campaign.lostCards.some(entry=>gameCardNameKey(entry.name)===key))gameFail('그 이름은 이미 지워졌습니다.');
  if(unit.deck.some(id=>gameCardNameKey((campaign.definitions[id]||gameCatalogue.find(card=>card.id===id))?.name||'')===key))
    gameFail('그 이름은 이미 이 덱에 있습니다.');
  const id=gameId();
  campaign.definitions[id]={...gameCard({name,power:power.formula,range:String(range),target:1,role:'normal',effects:[],
    notes:gameText(input.text,120)},id),cost,refill:true};
  unit.deck.push(id);
  loss.replacedBy=id;
}
function gameCampaignView(state,actor,manager){
  const campaign=state.campaign;
  if(!campaign)return undefined;
  return {station:campaign.station,loopCount:campaign.loopCount,residue:campaign.residue,
    checkpoints:campaign.checkpoints.map(checkpoint=>{
      const {id,label,kind}=checkpoint;
      const candidates=manager?gameRestoreParty(campaign,checkpoint).map(({id,name,deck})=>({id,name,
        cards:deck.map(cardId=>campaign.definitions[cardId]||gameCatalogue.find(card=>card.id===cardId))
          .filter(gameNormalCard).map(({id,name})=>({id,name}))})):undefined;
      return {id,label,kind,candidates};
    }),
    lostCards:campaign.lostCards.filter(loss=>manager||loss.actor===actor),
    ownDeck:campaign.party.find(unit=>unit.id===actor)?.deck.map(id=>({id,name:(campaign.definitions[id]||gameCatalogue.find(card=>card.id===id))?.name||id})),
    ...(manager?{party:campaign.party.map(({id,name})=>({id,name}))}:{})};
}
function gameBegin(state,members,settings,actor,collections) {
  const encounter=Object.hasOwn(encounterPresets,settings.encounter)?encounterPresets[settings.encounter]:null;
  const walls=encounter?.walls||gameWalls;
  const selected=members.filter(m=>m.seat>0);
  const solo=settings.solo===true;
  if(solo&&selected.length)gameFail('혼자 연습은 플레이어 자리를 비운 뒤 시작하세요.');
  const units={};
  for(const m of selected) {
    const p=state.profiles[m.id];
    const collection=collections.get(m.id);
    const {owned,cards}=gameCampaignDeck(state,m.id,collection);
    units[m.id]=gameUnit(m.id,p?.name||m.name,gameSpawn(m.seat-1,units,walls),cards,false,false,[...owned,...(p?.passiveCards||[])],p?.stats);
    units[m.id].activityLocations=gameStoredActivityLocations(p?.activityLocations);
    units[m.id].passives=gameEquippedEffects(p);
    units[m.id].conceptTools=[...(p?.conceptTools||[])];
    units[m.id].stackDefinitions=Object.fromEntries(collection.stackTraits.map(trait=>[trait.name,trait]));
    if(p?.mind!==undefined)units[m.id].mind=p.mind;
    if(p?.guilt)units[m.id].stacks['죄책감']=p.guilt;
    if(p?.debt){units[m.id].stacks['미수금']=p.debt;p.debt=0;}
    if(units[m.id].mind===0)units[m.id].zero='pending';
  }
  if(solo) {
    const p=state.profiles[actor.id];
    const collection=collections.get(actor.id);
    const {owned,cards}=gameCampaignDeck(state,actor.id,collection);
    units[actor.id]=gameUnit(actor.id,p?.name||actor.name,gameSpawn(0,units,walls),cards,false,false,[...owned,...(p?.passiveCards||[])],p?.stats);
    units[actor.id].activityLocations=gameStoredActivityLocations(p?.activityLocations);
    units[actor.id].passives=gameEquippedEffects(p);
    units[actor.id].conceptTools=[...(p?.conceptTools||[])];
    units[actor.id].stackDefinitions=Object.fromEntries(collection.stackTraits.map(trait=>[trait.name,trait]));
    if(p?.mind!==undefined)units[actor.id].mind=p.mind;
    if(p?.guilt)units[actor.id].stacks['죄책감']=p.guilt;
    if(p?.debt){units[actor.id].stacks['미수금']=p.debt;p.debt=0;}
    if(units[actor.id].mind===0)units[actor.id].zero='pending';
  }
  const free=gameSpawns.filter(pos=>!walls.includes(pos)&&!Object.values(units).some(u=>u.pos===pos));
  const count=Number(settings.bots);
  if(!gameInt(count,0,free.length))gameFail('봇은 비어 있는 플레이어 자리에만 넣을 수 있어요.');
  for(let i=0;i<count;i++)units['bot'+i]=gameUnit('bot'+i,gameBots[i],free[i],gameStarterDeck,true);
  if(!Object.keys(units).length)gameFail('플레이어 또는 봇을 한 명 이상 배치하세요.');
  units.enemy=gameUnit('enemy','존속의 집행체',22,[gameFoe],true,true);
  units.enemy.boss=true;
  units.enemy.locationTags=[...gameFoe.locationTags];
  const battle={id:gameId(),bossCardVersion,round:1,recoveryFromRound:1,units,walls:[...walls],log:['빈 객차. 존속의 집행체가 남은 승객을 찾아 들어왔습니다.'],result:null};
  if(encounter){
    const foe=units.enemy;
    Object.assign(foe,{conceptEntity:true,name:encounter.foe,pos:encounter.start,hp:encounter.hp,maxHp:encounter.hp,move:0,
      immovable:encounter===firstStop,locationTags:[...encounter.tags],
      passives:(encounter===firstStop?['부동의 사신','선공하지 않는 구원자','성역의 정적']:encounter===collectorStop?['이자가 붙는 장부','원금 회수']:['죄인의 표식','죄업','무차별 여파'])
        .map((name,index)=>({id:'stopPassive'+index,name,effects:[]}))});
    battle.encounter={id:encounter.id,name:encounter.name,peace:0,peaceOpen:false,damage:0,lastDamage:0,attackers:[]};
    if(encounter===wingedCatDummy){foe.passives=[];foe.immovable=true;foe.speed=0;}
    if(encounter===brightStop){
      foe.passives=[];
      battle.encounter.difficulty='전설급';
      battle.encounter.stage=1;
      battle.encounter.holder=Object.keys(units).find(id=>state.profiles[id]?.orbs?.includes('orbDarkHalo'));
    }
    battle.foeDeck={cards:[...encounter.deck],index:0};
    battle.zones=[...encounter.zones];
    if(encounter.conceptEncounter){
      gameConceptBegin(battle,encounter);
      foe.passives=encounter.passives.map((name,index)=>({id:encounter.id+':'+index,name,effects:[]}));
    }
    if(encounter.squad){
      battle.foeOrder=encounter.squad.map(unit=>unit.id);
      battle.foeDecks=Object.fromEntries(encounter.squad.map(unit=>[unit.id,{cards:[...unit.deck],index:0}]));
      battle.encounter.subdueOrder=[];
      for(const member of encounter.squad){
        const unit=gameUnit(member.id,member.name,member.pos,Object.values(railCards),true,true);
        Object.assign(unit,{hp:member.hp,maxHp:member.hp,railRole:member.key,locationTags:encounter.tags});
        units[member.id]=unit;
      }
    }
    battle.log=[encounter.name];
  }
  for(const entity of Object.values(units).filter(unit=>unit.enemy)){
    gameObserve(battle,entity,0);
    const key=encounter?encounter.id+':'+entity.id:entity.id;
    const remembered=state.campaign?.memory.intel[key]||0;
    if(remembered>battle.intel[entity.id].progress)gameObserve(battle,entity,remembered-battle.intel[entity.id].progress);
  }
  gameApplyPitEscapeReward(battle,state);
  for(const unit of Object.values(units)){
    const full=unit.hp===unit.maxHp, startingHand=unit.combat?.handSize??handTarget;
    gameRefreshHeldUnitStats(battle,unit);
    if(full)unit.hp=unit.maxHp;
    if(!unit.enemy){
      const size=unit.combat?.handSize??handTarget;
      if(size<startingHand&&unit.hand.length>size)unit.deck.push(...unit.hand.splice(size).reverse());
      else if(size>startingHand)gameDraw(unit,Math.max(0,size-unit.hand.length));
    }
  }
  if(gameIsPaper(battle))gamePaperBegin(battle,settings.paperOrigin??state.paperOrigin);
  if(gameIsSurvival(battle))gameSurvivalBegin(battle);
  gameNext(battle);
  return battle;
}

const gameActionLimit=u=>u.blockedRounds?0:bounded((u.baseActions??baseActions)+(u.bonusActions||0)-(u.actionPenalty||0),0,maxActions);
const gameActionsLeft=u=>Math.max(0,gameActionLimit(u)-(u.actionsSpent||0));
function gameSpendActions(b,unit,amount,log=true){
  if(!amount)return true;
  if(amount>gameActionsLeft(unit))return false;
  unit.actionsSpent=(unit.actionsSpent||0)+amount;
  if(log)gameLog(b,unit.name+' · 행동력 '+amount+' 소모 (남은 '+gameActionsLeft(unit)+')');
  return true;
}
const gamePlannedCards=plan=>plan?.cards??(plan?.card?[plan]:[]);
const gamePaidActions=(unit,cards)=>cards.filter(plan=>plan.card&&!unit.library[plan.card]?.freeAction).length;
const gameHasClash=plan=>gamePlannedCards(plan).some(card=>card.clash);
function gameAllowedTargets(b,u,card) {
  if(card.role==='counter')return [u];
  if(card.target==='self')return gameAlive(u)&&gameReach(b,card,u,u)?[u]:[];
  return Object.values(b.units).filter(v=>gameAlive(v)&&
    (card.id!=='conceptApproach'||gameBeyondTarget(b,u,v)!==undefined)&&
    (card.id!=='conceptScribeRewind'||v.scribeRecord?.issuer===u.id&&v.scribeRecord.through>=b.round)&&
    (!card.allyAttack||card.includeSelf||v.id!==u.id)&&(card.targetSide==='any'||(card.targetSide==='ally'?v.enemy===u.enemy&&(card.includeSelf||v!==u):v.enemy!==u.enemy))&&gameReach(b,card,u,v));
}
function gameSelect(b,u,input) {
  const cardId=input.card||null;
  if(cardId&&!gameActionsLeft(u)&&!u.library[cardId]?.freeAction)gameFail('이번 턴에 사용할 수 있는 카드가 없어요.');
  const crisis=u.zero==='crisis';
  const vow=u.crisisVow||input.vow;
  if(crisis&&!Object.hasOwn(crisisVows,vow))gameFail('붕괴 직전 지킬 뜻을 선택하세요.');
  const stored=cardId&&Object.hasOwn(u.library,cardId)?u.library[cardId]:null;
  const {card}=projectBattleCard(stored,u.cardAdjustments,b.round);
  const granted=card&&gameAuxHand(u).includes(cardId);
  if(cardId&&!u.hand.includes(cardId)&&!granted)gameFail('손패에 있는 카드를 선택하세요.');
  if((card?.concept||card?.refill)&&u.mind<gameRuleCost(b,u,card))gameFail('이 개념물 카드는 정신력 '+gameRuleCost(b,u,card)+'이 필요합니다.');
  if(card&&u.sealedHighest?.round===b.round&&u.hand.includes(cardId)&&gameHandCardIndex(u,cardId,b.round)<0)
    gameFail('압류 표식으로 이 카드 사본은 이번 라운드에 사용이 금지돼요.');
  if(card&&!cardUsable(u,card,b.round))gameFail('현재 상태에서 사용할 수 없는 카드입니다.');
  const goal=input.pos??u.pos;
  if(card&&u.rewardSeals?.some(seal=>seal.round===b.round&&seal.name===card.name))gameFail('호적부가 이번 라운드에 이 카드 이름을 봉인했어요.');
  if(card&&((u.censusSeals||[]).some(seal=>seal.through>=b.round&&seal.name===card.name)||b.encounter?.censusBan?.includes(card.name)))gameFail('호적부가 이 카드 이름을 봉인했어요.');
  if(!gridValid(goal)||!gridPaths(u.pos,u.move,gameBlocked(b,u),gamePit(b)?b.zones:[]).has(goal))gameFail('이동 가능 거리를 확인하세요.');
  const copyId=card?.effects.some(e=>e.kind==='copyChosen')?input.copyId:null;
  if(card?.effects.some(e=>e.kind==='copyChosen')&&!u.hand.some((id,index)=>id===copyId&&index!==u.hand.indexOf(cardId))){
    gameFail('손패에서 복제할 카드를 선택하세요.');
  }
  if(card?.target==='tile'||input.targetTile!=null&&gridCanAimTile(card)&&!u.collapsed){
    if(!gridValid(input.targetTile)||b.walls.includes(input.targetTile)||!gridCardInRange(card,goal,input.targetTile))
      gameFail('주 사거리 안에서 광역 중심 칸을 선택하세요.');
    if(input.clash||['clash','intercept'].includes(input.stance))gameFail('칸을 지정한 행동은 합을 걸 수 없어요.');
    return {card:cardId,pos:goal,targetTile:input.targetTile,targets:[],clash:false,...(typeof input.actionLink==='string'&&input.actionLink.length<=100?{actionLink:input.actionLink}:{}),...(crisis?{vow}:{}),...(copyId?{copyId}:{})};
  }
  // Collapse targets are calculated after movement. Ignore submitted target and clash choices.
  if(u.collapsed){
    if(card&&!['guard','counter'].includes(card.role)&&!collapseTargets(card,{...u,pos:goal},Object.values(b.units),gameBattleWalls(b)).length)gameFail('선택한 위치에서 사거리 안에 자동 표적이 없어요.');
    return {card:cardId,pos:goal,targets:[],clash:false,...(copyId?{copyId}:{})};
  }
  if(input.stance!=null&&!['clash','unopposed','intercept'].includes(input.stance))gameFail('공격 방식을 확인하세요.');
  const requestedIntercept=input.stance==='intercept'||input.intercept===true;
  const clash=requestedIntercept||input.stance==='clash'||input.stance==null&&input.clash===true;
  const intent=gameIsRail(b)&&clash?b.intentQueue.find(entry=>entry.id===input.foeIntent):b.intent;
  if(clash&&!intent)gameFail('합을 걸 적의 예고를 선택하세요.');
  const foe=b.units[intent.attacker||'enemy'];
  const intercept=clash&&intent.target!==u.id;
  if(requestedIntercept&&!intercept||intercept&&(!gameAlive(foe)||!gameReach(b,intent.card,foe,{...u,pos:goal})))
    gameFail('양쪽 공격 사거리 안에서 아군을 향한 예고만 가로챌 수 있어요.');
  if(clash&&intent.card.unredirectable&&intent.target!==u.id)gameFail('대상 변경 불가 공격은 가로챌 수 없어요.');
  if(clash&&(gridRandomTarget(card)||['assist','counter','evade','defense'].includes(card?.role)||!card?.clash||intent.card.support||intent.vanished||gameIsBright(b)&&brightScripted.has(intent.card.id)||gameIsFirstStop(b)||gameIsPaper(b)||gameIsSurvival(b)||!gameAlive(foe)||!gameActionsLeft(foe)||!gameAlive(b.units[intent.target])))gameFail('이 행동으로는 현재 합을 걸 수 없어요.');
  const guarding=card?.role==='guard';
  const targetLimit=gridTargetLimit(card), randomTarget=gridRandomTarget(card);
  const targets=!randomTarget&&(guarding||targetLimit)&&Array.isArray(input.targets)?[...new Set(input.targets)]:[];
  if(targets.length>gridSize||targets.some(t=>typeof t!=='string'||!Object.hasOwn(b.units,t)))gameFail('대상을 확인하세요.');
  const preview={...u,pos:goal};
  const available=guarding?Object.values(b.units).filter(v=>v!==u&&v.enemy===u.enemy&&gameAlive(v)&&gameReach(b,card,preview,v)):
    card?gameAllowedTargets(b,preview,card):[];
  if(card&&!guarding&&!available.length)gameFail('선택한 위치에서 사거리 안에 대상이 없어요.');
  if(guarding?targets.length>1:targetLimit&&!randomTarget&&(!targets.length||targets.length>targetLimit))gameFail('카드의 대상 수를 확인하세요.');
  if(!targets.every(id=>available.some(v=>v.id===id)))gameFail('선택한 위치에서 대상이 사거리 밖에 있어요.');
  if(clash&&intent.target===u.id&&!gameReach(b,intent.card,foe,{...u,pos:goal}))gameFail('이동할 위치가 적의 예고 공격 사거리 밖이에요.');
  if(clash&&guarding){
    if(targets.length||intent.target!==u.id&&!intercept||!gameGuardClashReach(b,card,preview,foe,intent.card,b.units[intent.target]))
      gameFail('원호 방어로 합을 걸려면 사거리 안에서 공격 예고를 선택하세요.');
  }else if(clash&&!(card.target==='area'?available.includes(foe):targets.includes(foe.id)))gameFail('합을 걸려면 예고 공격을 하는 적을 대상으로 선택하세요.');

  return {card:cardId,...(crisis?{vow}:{}),pos:goal,targets,clash,stance:intercept?'intercept':clash?'clash':'unopposed',...(intercept?{intercept:true}:{}),...(clash&&intent.id?{foeIntent:intent.id}:{}),...(typeof input.actionLink==='string'&&input.actionLink.length<=100?{actionLink:input.actionLink}:{}),...(copyId?{copyId}:{})};
}
function gameTagSelections(unit,card,submitted){
  if(submitted==null)return {};
  if(typeof submitted!=='object'||Array.isArray(submitted)||!card)gameFail('태그를 바꿀 카드를 확인하세요.');
  const selections={};
  for(const [index,choice] of Object.entries(submitted)){
    const effect=/^(0|[1-9][0-9]*)$/.test(index)&&card.effects[Number(index)];
    if(effect?.kind!=='changeCardTags'||effect.cardOrder!=='manual'||effect.to!=='self'||!choice||
      !Object.hasOwn(cardSelectionZones,choice.zone)||choice.zone==='any'||
      !(effect.cardZone===choice.zone||effect.cardZone==='any'&&gameSelectablePiles.includes(choice.zone)))
      gameFail('태그를 바꿀 카드 구역을 확인하세요.');
    const {zone,id,ordinal,count}=choice;
    if(zone==='field'){selections[index]={zone};continue;}
    const chosen=typeof id==='string'&&Object.hasOwn(unit.library,id)?unit.library[id]:null;
    const pile=zone==='library'?[id]:unit[zone]||[];
    const available=pile.filter(entry=>entry===id).length;
    if(!chosen||zone==='library'&&chosen.tagOrigin||!Number.isInteger(ordinal)||ordinal<0||
      !Number.isInteger(count)||ordinal>=count||count>available||
      effect.cardFilter==='specific'&&!gameCardMatches(chosen,effect.selectedCardId)||
      effect.cardFilter==='named'&&chosen.name!==effect.selectedCardName||
      effect.selectedCardTag&&!chosen.cardTags?.includes(effect.selectedCardTag))
      gameFail('태그를 바꿀 카드 사본을 확인하세요.');
    selections[index]={zone,id,ordinal,count,since:unit.cardMoves?.at(-1)?.seq??0};
  }
  return {tagSelections:selections};
}
function gameSelectTurn(b,u,input){
  const autoTargets=input.autoTargets??[];
  const autoTargetTile=input.autoTargetTile;
  if(!Array.isArray(autoTargets)||autoTargets.length>8||autoTargets.some(id=>typeof id!=='string'||!gameAlive(b.units[id]))||
    autoTargetTile!=null&&(!gridValid(autoTargetTile)||gameBattleWalls(b).includes(autoTargetTile)))
    gameFail('자동 발동에 직접 지정한 대상이나 칸을 확인하세요.');
  const direct={...(autoTargets.length?{autoTargets:[...new Set(autoTargets)]}:{}),...(autoTargetTile==null?{}:{autoTargetTile})};
  if(!Object.hasOwn(input,'cards')){
    const plan=gameSelect(b,u,input);
    return {...plan,...gameTagSelections(u,u.library[plan.card],input.tagSelections),...direct};
  }
  const {cards,pos,vow}=input;
  if(!Array.isArray(cards)||cards.length>maxActions+1||gamePaidActions(u,cards.filter(Boolean))>gameActionsLeft(u))gameFail('이번 턴 행동량까지만 카드를 예약할 수 있어요.');
  if(cards.some(card=>!card||typeof card.card!=='string'||!card.card))gameFail('예약할 카드를 확인하세요.');
  const clashes=cards.filter(card=>card.clash===true||['clash','intercept'].includes(card.stance));
  const clashTargets=new Set(clashes.map(card=>gameIsRail(b)?card.foeIntent:'enemy'));
  if(clashes.length!==clashTargets.size)gameFail('예고 공격 하나에는 카드 한 장만 합을 걸 수 있어요.');
  if(!cards.length)return {...gameSelect(b,u,{pos,vow}),...direct};
  const hand=[...u.hand], auxiliary=gameAuxHand(u);
  const handPositions=hand.map((_,index)=>index),auxPositions=auxiliary.map((_,index)=>index);
  const draft={...u,hand,sealedHighest:u.sealedHighest?{...u.sealedHighest}:undefined};
  const chosen=cards.map(choice=>{
    const plan=gameSelect(b,draft,{...choice,pos,vow});
    const {used}=projectBattleCard(u.library[plan.card],draft.cardAdjustments,b.round);
    draft.cardAdjustments=spendBattleCardChanges(draft.cardAdjustments,used);
    const selected=typeof choice.handChoice==='string'?/^(hand|aux):(\d+)$/.exec(choice.handChoice):null;
    if(choice.handChoice!=null&&!selected)gameFail('선택한 카드 사본을 확인하세요.');
    const selectedIndex=selected?Number(selected[2]):null;
    const fromAux=selected?.[1]==='aux';
    const index=fromAux?-1:selected?handPositions.indexOf(selectedIndex):gameHandCardIndex(draft,plan.card,b.round);
    if(index>=0){
      if(hand[index]!==plan.card||draft.sealedHighest?.round===b.round&&draft.sealedHighest.index===index)
        gameFail('선택한 손패 카드 사본을 확인하세요.');
      gameSpliceHand(draft,index,1);
      handPositions.splice(index,1);
    }else{
      if(selected&&!fromAux)gameFail('선택한 손패 카드 사본이 이미 예약됐어요.');
      const auxIndex=fromAux?auxPositions.indexOf(selectedIndex):auxiliary.indexOf(plan.card);
      if(auxIndex<0||auxiliary[auxIndex]!==plan.card)gameFail('선택한 보조 패 카드 사본을 확인하세요.');
      auxiliary.splice(auxIndex,1);
      auxPositions.splice(auxIndex,1);
    }
    if(selected)plan.handChoice=selected[1]+':'+selectedIndex;
    Object.assign(plan,gameTagSelections(u,u.library[plan.card],choice.tagSelections));
    return plan;
  });
  return {...chosen[0],cards:chosen,...direct};
}
function gameBotPlan(b,u,allowClash=true) {
  const enemy=b.units.enemy;
  const crisis=u.zero==='crisis';
  const vow=crisis?'face':undefined;
  const cards=crisis?['crisisFace']:[...u.hand,...(u.auxHand||[])];
  if(u.collapsed){
    const card=gameCollapseCard;
    const paths=gridPaths(u.pos,u.move,gameBlocked(b,u),gamePit(b)?b.zones:[]);
    const units=Object.values(b.units);
    for(const pos of paths.keys())if(collapseTargets(card,{...u,pos},units,gameBattleWalls(b)).length)return gameSelect(b,u,{card:card.id,pos});
    const pos=[...paths.keys()].sort((a,c)=>gridDistance(a,enemy.pos)-gridDistance(c,enemy.pos))[0];
    return gameSelect(b,u,{pos});
  }
  const open=[];
  const paths=gridPaths(u.pos,u.move,gameBlocked(b,u),gamePit(b)?b.zones:[]);
  for(const [goal,path] of paths){
    for(const id of cards){
      const card=u.library[id];
      if(!cardUsable(u,card))continue;
      const copyId=card.effects.some(e=>e.kind==='copyChosen')?u.hand.find((_,i)=>i!==u.hand.indexOf(id)):null;
      if(card.effects.some(e=>e.kind==='copyChosen')&&!copyId)continue;
      if(card.role==='overload'&&card.cost>0&&u.mind<gameRuleCost(b,u,card)+25)continue;
      const danger=b.units[b.intent.target];
      const preview={...u,pos:goal};
      const targetTile=card.target==='tile'?gameChooseTile(b,card,preview):null;
      const targets=card.target==='tile'?(targetTile==null?[]:[enemy]):card.role==='guard'?[u]:gameAllowedTargets(b,preview,card);
      if(!targets.length)continue;
      if(card.role==='guard'&&(!b.intent.reachable||danger===u||!gameReach(b,card,{...u,pos:goal},danger)||Object.values(b.plans).some(gameHasClash)))continue;
      if(card.role==='counter'&&(danger!==u||!gameReach(b,b.intent.card,enemy,{...u,pos:goal})||
        !gameReach(b,card,{...u,pos:goal},enemy)||Object.values(b.plans).some(gameHasClash)))continue;
      const clash=allowClash&&b.intent.reachable&&(danger.id!==u.id||gameReach(b,b.intent.card,enemy,{...u,pos:goal}))&&!['assist','guard','counter','evade'].includes(card.role)&&card.clash&&gameReach(b,card,{...u,pos:goal},enemy)&&!Object.values(b.plans).some(gameHasClash);
      if(crisis&&!clash)continue;
      const score=(clash?10:0)+(['guard','counter'].includes(card.role)?6:card.target==='self'?1:4)+cardHitPowers(card).reduce((sum,power)=>sum+Number(power.match(/\+(\d+)$/)?.[1]||0),0)*.4-path.length*.25;
      open.push({score,card:id,copyId,pos:goal,vow,targetTile,targets:card.role==='guard'?[]:[targets[0].id],clash});
    }
  }
  const best=open.sort((a,c)=>c.score-a.score)[0];
  if(best)return gameSelect(b,u,best);
  const goal=[...paths.keys()].sort((a,c)=>gridDistance(a,enemy.pos)-gridDistance(c,enemy.pos))[0];
  return gameSelect(b,u,{pos:goal,vow});
}

function gameBotTurn(b,u){
  if(!gameActionsLeft(u))return gameSelect(b,u,{pos:u.pos,vow:u.crisisVow||'face'});
  const first=gameBotPlan(b,u);
  if(!first.card||gameActionsLeft(u)===1||u.zero==='crisis'||u.collapsed)return first;
  const cards=[first],hand=[...u.hand],auxHand=[...(u.auxHand||[])];
  const reserve=id=>{
    const zone=hand.includes(id)?hand:auxHand;
    zone.splice(zone.indexOf(id),1);
  };
  reserve(first.card);
  // Additional cards use the same position and the first card's clash choice.
  for(let slot=1;slot<gameActionsLeft(u)&&(hand.length||auxHand.length);slot++){
    const extra=gameBotPlan(b,{...u,pos:first.pos,move:0,hand,auxHand},false);
    if(!extra.card)break;
    cards.push(extra);
    reserve(extra.card);
  }
  return gameSelectTurn(b,u,{pos:first.pos,cards});
}

const gameCardMatches=(card,id)=>!!id&&(card?.id===id||card?.shareOrigin===id||card?.tagOrigin===id);
const gameCombatCard=card=>card?.tagOrigin?{...card,id:card.tagOrigin}:card;
const gameGroupUnits=({primary,secondary})=>primary?[primary,...secondary]:secondary;
function gameTileGroups(b,card,actor,tile){
  return gridTileGroups(card,actor,tile,Object.values(b.units),b.walls);
}
function gameChooseTile(b,card,actor){
  return Array.from({length:gridSize},(_,index)=>index)
    .map(tile=>({tile,score:gameGroupUnits(gameTileGroups(b,card,actor,tile)).length}))
    .filter(candidate=>candidate.score)
    .sort((a,c)=>c.score-a.score||gridDistance(a.tile,b.units.enemy.pos)-gridDistance(c.tile,b.units.enemy.pos))[0]?.tile??null;
}
function gameActionGroups(b,ctx){
  if(ctx.card?.target==='tile')return gameTileGroups(b,ctx.card,ctx.actor,ctx.targetTile);
  const primary=ctx.targets?.[0]||null;
  if(!ctx.card)return {primary,secondary:[]};
  const secondary=ctx.card.splash?gridSplashTargets(ctx.card,ctx.actor,ctx.splashOrigin||primary,Object.values(b.units)):ctx.targets?.slice(1)||[];
  return {primary,secondary};
}
function gameMatchesKeywordGain(b,ctx,e,target){
  const receipt=ctx.combatEvent?.keywordGrantResult||ctx.lastKeywordGrant;
  if(!receipt||receipt.gained!==(e.condition==='keywordGained'))return false;
  if(e.keywordGainMode==='specific'&&receipt.tag!==e.keywordGainTag)return false;
  if(e.keywordGainMode==='main'&&(!Object.hasOwn(basicStacks,receipt.tag)||basicStacks[receipt.tag].sub))return false;
  const recipient=b.units[receipt.recipientId];
  switch(e.keywordGainRecipient){
    case 'self': return recipient===ctx.actor;
    case 'target': return !!target&&target!==ctx.actor&&recipient===target;
    case 'named': return !!e.keywordGainName&&recipient?.name?.normalize('NFKC')===e.keywordGainName.normalize('NFKC');
    case 'ally': return !!recipient&&recipient!==ctx.actor&&recipient.enemy===ctx.actor.enemy;
    case 'enemy': return !!recipient&&recipient.enemy!==ctx.actor.enemy;
    default: return true;
  }
}
function gameEffectCondition(b,ctx,u,e,target,when){
  if(Object.hasOwn(keywordGainConditions,e.condition))return gameMatchesKeywordGain(b,ctx,e,target);
  if(e.conditionScan&&!gameCombatScanPasses(b,ctx,e.conditionScan))return false;
  const n=e.thresholdExpr?bounded(Math.trunc(gameFlowValue(b,ctx,u,e.thresholdExpr)),0,maxDiceTotal):e.threshold,other=u===ctx.actor?target:ctx.actor;
  if(Object.hasOwn(diceConditions,e.condition)){
    const rolls=e.hitIndex?[ctx.diceRolls?.[e.hitIndex-1]]:ctx.diceRolls;
    if(!rolls?.some(Number.isInteger))return false;
    const total=rolls.reduce((sum,value)=>sum+(value??0),0);
    if(e.condition==='diceEqual')return total===n;
    if(e.condition==='diceAtLeast')return total>=n;
    return total<=n;
  }
  switch(e.condition){
    case 'actionsAtLeast':
    case 'payActions':return gameActionsLeft(u)>=n;
    case 'actionsSpent':return (u.actionsSpent||0)>=n;
    case 'replayedHit':return !!ctx.replayingHit;
    case 'evadeAttempt':return ctx.evadeResult==='attempt';
    case 'evadeSuccess':return ctx.evadeResult==='success';
    case 'evadeFailure':return ctx.evadeResult==='failure';
    case 'cardUsed': return gameCardMatches(ctx.actionCard||ctx.card,e.conditionCardId);
    case 'primaryTarget':
    case 'secondaryTarget': {
      const groups=ctx.actionGroups||gameActionGroups(b,ctx);
      const subject=u===ctx.actor?target:u;
      return e.condition==='primaryTarget'?!!subject&&subject===groups.primary:groups.secondary.includes(subject);
    }
    case 'bossTarget': return gameBoss(u===ctx.actor?target:u);
    case 'bossPresent': return Object.values(b.units).some(unit=>unit.enemy!==ctx.actor.enemy&&gameAlive(unit)&&gameBoss(unit));
    case 'criticalHit': return when==='end'?!!ctx.anyCritical:!!ctx.critical;
    case 'criticalStacks': return (u.critStacks||0)>=n;
    case 'criticalSpent': return (ctx.critSpent||0)>=n;
    case 'temptationAtLeast': return (u.temptation||0)>=n;
    case 'awakeningAtLeast': return !!u.awakening;
    case 'collapseCrisis': return u.zero==='crisis';
    case 'basicAttack': {
      const action=ctx.actionCard||ctx.card;
      return action.role==='normal'&&!action.concept&&!action.passive;
    }
    case 'healthPaid': return ctx.paidHealth>0;
    case 'mindPaid': return ctx.paidMind>0||ctx.mindPaymentSucceeded===true;
    case 'bothPaid': return ctx.paidHealth>0&&(ctx.paidMind>0||ctx.mindPaymentSucceeded===true);
    case 'discardPaid': return ctx.discarded>0;
    case 'discardCount': return ctx.discarded>=n;
    case 'targeted': return b.intent.target===u.id;
    case 'notTargeted': return b.intent.target!==u.id;
    case 'clashMargin': return ctx.clashDifference>=n;
    case 'clashDeficit': return ctx.clashDifference<=-n;
    case 'stack': {
      const tag=e.conditionStackTag||e.tag;
      return (gameNewConcept(b)&&b.encounter.id==='commute01'&&tag==='지연'?gameCommuteDelay(u):u.stacks[tag]||0)>=n;
    }
    case 'stackAtMost': return (u.stacks[e.conditionStackTag||e.tag]||0)<=n;
    case 'activeMaze': return u.whiteMaze?.enemy&&u.whiteMaze.through>=b.round;
    case 'bleedingActive': return u.redBleed?.power>0||stackPotency(u,'출혈')>0;
    case 'judgmentMarked': return !!u.judgmentMark;
    case 'pardonEligible': return gamePardonEligible(b,ctx.actor,u);
    case 'sanctuaryDamaged': return ctx.sanctuaryDamaged?.has(u.id);
    case 'survivalPhaseOne': return b.survival.stage===1;
    case 'workProven': return b.encounter.proof>=3;
    case 'refluxActive': return b.encounter.refluxRound===b.round+1;
    case 'lowHp': return u.hp*100<=u.maxHp*n;
    case 'highHp': return u.hp*100>=u.maxHp*n;
    case 'lowMind': return u.mind<=n;
    case 'highMind': return u.mind>=n;
    case 'moved': return ctx.moved>=n;
    case 'noMove': return !ctx.moved;
    case 'allyHit': return b.allyHit;
    case 'round': return b.round>=n;
    case 'handLow': return u.hand.length<=n;
    case 'graveHigh': return u.grave.length>=n;
    case 'brokeShield': return ctx.brokeShield;
    case 'hasDebt': return u.damageDebt?.length>0;
    case 'clashStreak': return (u.clashStreak||0)>=n;
    case 'queuedStrike': return u.delayedStrike?.length>0;
    case 'priorOverload': return u.lastCardRound===b.round-1&&u.lastCardRole==='overload';
    case 'priorGuard': return u.lastCardRound===b.round-1&&u.lastCardRole==='guard';
    case 'graveLow': return u.grave.length<=n;
    case 'poisoned': return gamePoisonAmount(u)>0;
    case 'foeDown': return target&&target.enemy!==ctx.actor.enemy&&!gameAlive(target);
    case 'near':
    case 'far': {
      const origin=e.distanceOrigin||'relative';
      const pos=origin==='relative'?other&&u!==other?other.pos:null:gameEffectDistancePosition(ctx,target,origin);
      if(!gridValid(pos))return false;
      const distance=gridDistance(u.pos,pos);
      return e.condition==='near'?distance<=n:distance>=n;
    }
    case 'shielded': return u.shield>0;
    case 'unshielded': return !u.shield;
    default: return true;
  }
}
function gameEffectDistancePosition(ctx,target,origin){
  return origin==='tile'?ctx.targetTile:origin==='target'?target?.pos:ctx.actor.pos;
}
function gameEffectRangeRecipients(b,ctx,effect,pos,radius){
  const {actor}=ctx;
  const rule=Object.hasOwn(rangeEffectRecipients,effect.to)?rangeEffectRecipients[effect.to]:null;
  if(!rule&&effect.to!=='nearby')return gameEffectRecipients(b,actor,effect.to,pos);
  const card=ctx.powerAction?.card||ctx.actionCard||(ctx.card.passive||ctx.card.stackCount?null:ctx.card);
  const rangeType=rule?.mode==='ignore'?'distance':effect.recipientRange||'distance';
  const shape=rangeType==='main'?card:rangeType==='splash'?card?.splash:null;
  if(rangeType!=='distance'&&!shape)return [];
  const faction=rule?.faction||effect.recipientDistanceFaction||'enemy';
  return Object.values(b.units).filter(unit=>{
    if(!gameAlive(unit)||rule&&unit===actor||faction!=='any'&&(unit.enemy===actor.enemy)!==(faction==='ally'))return false;
    if(rule?.mode==='ignore')return true;
    const inside=shape?shape.boardReach||gridCardInRange(shape,pos,unit.pos):gridDistance(pos,unit.pos)<=radius;
    return rule?.mode==='outside'?!inside:inside;
  });
}
function gameRandomEffectRecipients(b,ctx,effect,target,hitIndex){
  const boundedRange=effect.to!=='random';
  const pos=boundedRange?gameEffectDistancePosition(ctx,target,effect.recipientDistanceOrigin||'caster'):ctx.actor.pos;
  if(boundedRange&&!gridValid(pos))return null;
  const radius=boundedRange&&effect.numberExprs?.recipientDistance?
    bounded(Math.trunc(gameFlowValue(b,ctx,target,effect.numberExprs.recipientDistance,hitIndex)),0,12):effect.recipientDistance??1;
  const candidates=gameEffectRangeRecipients(b,ctx,effect,pos,radius);
  const count=effect.numberExprs?.recipientCount?
    bounded(Math.trunc(gameFlowValue(b,ctx,target||ctx.actor,effect.numberExprs.recipientCount,hitIndex)),0,candidates.length):effect.recipientCount??1;
  return count>=candidates.length?candidates:gameShuffle(candidates).slice(0,count);
}
function gameEffectRecipients(b,actor,to,origin=actor.pos){
  if(!gridValid(origin))return [];
  const living=Object.values(b.units).filter(gameAlive);
  const allies=living.filter(u=>u!==actor&&u.enemy===actor.enemy);
  const enemies=living.filter(u=>u.enemy!==actor.enemy);
  const distance=u=>gridDistance(u.pos,origin);
  const hpRatio=u=>u.hp/u.maxHp;
  const best=(units,score)=>units.sort((a,c)=>score(a)-score(c)||distance(a)-distance(c)||a.pos-c.pos).slice(0,1);
  switch(to){
    case 'alliesIgnoreRange':
    case 'allAllies': return allies;
    case 'party': return living.filter(u=>u.enemy===actor.enemy);
    case 'enemiesIgnoreRange':
    case 'allEnemies': return enemies;
    case 'allBosses': return enemies.filter(gameBoss);
    case 'nearestBoss': return best(enemies.filter(gameBoss),distance);
    case 'lowestHpBoss': return best(enemies.filter(gameBoss),u=>u.hp);
    case 'allOthers': return living.filter(u=>u!==actor);
    case 'everyone': return living;
    case 'nearestAlly': return best(allies,distance);
    case 'farthestAlly': return best(allies,u=>-distance(u));
    case 'nearestEnemy': return best(enemies,distance);
    case 'farthestEnemy': return best(enemies,u=>-distance(u));
    case 'woundedAlly': return best(allies.filter(u=>u.hp<u.maxHp),hpRatio);
    case 'highestAlly': return best(allies,u=>-hpRatio(u));
    case 'lowestEnemy': return best(enemies,hpRatio);
    case 'highestEnemy': return best(enemies,u=>-hpRatio(u));
    case 'lowMindAlly': return best(allies,u=>u.mind);
    case 'highMindAlly': return best(allies,u=>-u.mind);
    default: return [];
  }
}
function gameStackRuns(unit,tag){
  const count=unit.stacks[tag]||0;
  return unit.stackRuns?.[tag]??(count?[{count,power:1}]:[]);
}
function gameSplitStacks(runs,count){
  const taken=[],remaining=[];
  for(const run of runs){
    if(!run.count){remaining.push(run);continue;}
    const portion=Math.min(count,run.count);
    if(portion)taken.push({...run,count:portion});
    if(portion<run.count)remaining.push({...run,count:run.count-portion});
    count-=portion;
  }
  return {taken,remaining};
}
function gameWriteStacks(unit,tag,runs){
  const previousCount=unit.stacks[tag]||0,previousPower=stackPotency(unit,tag);
  const count=runs.reduce((total,run)=>total+run.count,0);
  const power=runs.reduce((total,run)=>total+run.power*(run.count||1),0);
  const battle=stackVisualBattles.get(unit);
  if(battle&&(count!==previousCount||power!==previousPower)){
    const removed=!count&&!power;
    const gained=count+power>previousCount+previousPower;
    const trait=unit.stackTraits?.[tag]||unit.stackDefinitions?.[tag];
    if(!trait?.gmOnly){
      const change=(diff,label)=>diff?label+' '+(diff>0?'+':'')+diff:'';
      const detail=[change(power-previousPower,'위력'),change(count-previousCount,'횟수')].filter(Boolean).join(' · ');
      gamePassiveVisual(battle,unit,tag,removed?'stack-removed':gained?'stack-gained':'stack-reduced',removed?'제거':detail,trait?.icon);
    }
  }
  unit.stacks[tag]=count;
  if(!runs.length&&unit.stackTraits)delete unit.stackTraits[tag];
  if(!runs.length||runs.every(run=>run.count>0&&run.power===1&&!run.dealer)){
    if(unit.stackRuns)delete unit.stackRuns[tag];
    return;
  }
  const merged=[];
  for(const run of runs){
    const previous=merged.at(-1);
    if(previous?.power===run.power&&previous.dealer===run.dealer)previous.count+=run.count;
    else merged.push({...run});
  }
  (unit.stackRuns??={})[tag]=merged;
}

function gameSetStackAxes(unit,tag,count,power,dealer){
  if(!count){
    gameWriteStacks(unit,tag,power?[{count:0,power,dealer}]:[]);
    return;
  }
  const base=Math.floor(power/count), extra=power%count;
  gameWriteStacks(unit,tag,[
    ...(extra?[{count:extra,power:base+1,dealer}]:[]),
    ...(count>extra?[{count:count-extra,power:base,dealer}]:[])
  ]);
}
function gameSpendStackAxes(unit,tag,count,power){
  const beforeCount=unit.stacks[tag]||0,beforePower=stackPotency(unit,tag);
  const used=Math.min(beforeCount,count||0),potency=Math.min(beforePower,power||0);
  if(used||potency)gameSetStackAxes(unit,tag,beforeCount-used,beforePower-potency,gameStackRuns(unit,tag)[0]?.dealer);
  return {used,potency};
}
function gameTakeStacks(unit,tag,count){
  const {taken,remaining}=gameSplitStacks(gameStackRuns(unit,tag),count);
  if(taken.length)gameWriteStacks(unit,tag,remaining);
  return taken.reduce((total,run)=>total+run.count*run.power,0);
}
function gameGrantStacks(b,unit,effect,amount,trait,sourceRuns,dealer,source){
  const {tag}=effect;
  const receipt={tag,recipientId:unit.id,count:0,power:0,gained:false};
  const result=gameApplyStackGrant(b,unit,effect,amount,trait,sourceRuns,dealer,source,receipt);
  if(amount<=0||!tag||effect.stackAxes&&!effect.axisCount&&!effect.axisPower)return result;
  const actor=source?.actor||b.units[dealer]||unit;
  receipt.gained=result>0;
  if(source)source.lastKeywordGrant=receipt;
  const pending=b.keywordGrantNotifications??=new Set();
  const key=JSON.stringify([actor.id,unit.id,tag]);
  if(pending.has(key)||pending.size>=16)return result;
  pending.add(key);
  try{
    const when=receipt.gained?'keywordGained':'keywordNotGained';
    const event={tag,keywordGrantResult:receipt,actionCard:source?.actionCard||(source?.card?.passive?undefined:source?.card)};
    gamePassiveEvent(b,actor,when,unit,event);
    if(actor!==unit)gamePassiveEvent(b,unit,when,actor,event);
  }finally{
    pending.delete(key);
    if(!pending.size)delete b.keywordGrantNotifications;
  }
  return result;
}
function gameApplyStackGrant(b,unit,effect,amount,trait,sourceRuns,dealer,source,receipt){
  const actor=source?.actor||b.units[dealer]||unit;
  const card=source?.card;
  if(amount>0&&gameAlive(actor)&&!b.activePassiveEvents?.has(actor.id+':beforeStackGrant')){
    const tag=effect.tag;
    const count=effect.stackAxes?effect.axisCount??(effect.axisPower&&!unit.stacks[tag]?1:0):amount;
    const runs=sourceRuns?gameSplitStacks(sourceRuns,amount).taken:[{count:amount,power:1}];
    const power=effect.stackAxes?effect.axisPower??(count&&!stackPotency(unit,tag)?1:0):
      runs.reduce((sum,run)=>sum+run.count*Math.min(effect.stackPower??run.power,effect.stackPowerCap??maxStackPotency),0);
    const event={tag,power,count,actionCard:card?.passive?source.actionCard:card,
      source:card?.stackCount?'keyword':card?.passive?'passive':card?'card':source?.kind||'other',
      keyword:card?.stackCount?card.name:source?.keyword,
      recipient:actor===unit?'self':actor.enemy===unit.enemy?'ally':'enemy'};
    if(power||count)gamePassiveEvent(b,actor,'beforeStackGrant',unit,event);
    if(event.power!==power||event.count!==count)effect={...effect,stackAxes:true,axisPower:event.power,axisCount:event.count};
  }
  const tag=effect.tag;
  const independent=effect.stackAxes;
  const builtin=Object.hasOwn(blockStackDefaults,tag)?gameBlockStackDefinition(unit,tag):null;
  if(tag==='출혈')trait=builtin;
  const definitions=builtin?[builtin]:[trait,unit.stackTraits?.[tag],unit.stackDefinitions?.[tag]];
  const cap=Math.min(effect.stackCap??maxStatusStacks,(builtin?undefined:!basicStacks[tag]?.sub?basicStacks[tag]?.cap:trait?.cap)??maxStatusStacks,
    ...definitions.map(entry=>Math.min(entry?.cap??maxStatusStacks,entry?.holdCount??maxStatusStacks)));
  const holdPower=Math.min(...definitions.map(entry=>entry?.holdPower??Infinity));
  const room=Math.max(0,cap-(unit.stacks[tag]||0));
  const ledger=unit.stackAcquisitions?.[tag];
  const usage=ledger?.round===b.round?ledger:{round:b.round,turnCount:0,turnPower:0,
    battleCount:ledger?.battleCount||0,battlePower:ledger?.battlePower||0};
  const policies=[effect,...definitions.map(entry=>entry?.gainLimits)];
  const oldPower=stackPotency(unit,tag),oldCount=unit.stacks[tag]||0;
  const axesMode=definitions.find(entry=>entry?.stackAxesMode)?.stackAxesMode||'both';
  const requestedCount=independent?(axesMode==='power'?0:effect.axisCount??(effect.axisPower&&!oldCount?1:0)):amount;
  let countBudget=Math.min(requestedCount,room),powerBudget=holdPower-oldPower;
  for(const [key,[,metric,period]] of Object.entries(stackGainLimits)){
    const bound=Math.min(...policies.map(policy=>policy?.[key]??Infinity));
    const used=period==='gain'?0:usage[period+(metric==='count'?'Count':'Power')];
    if(metric==='count')countBudget=Math.min(countBudget,bound-used);
    else powerBudget=Math.min(powerBudget,bound-used);
  }
  if(independent){
    const count=Math.max(0,countBudget), power=axesMode==='count'?0:Math.max(0,Math.min(powerBudget,effect.axisPower??(count&&!oldPower?1:0)));
    if(!count&&!power||axesMode!=='power'&&!oldCount&&!count&&effect.kind!=='transferApplierStack')return 0;
    const ward=unit.stackWard?.[tag]||0;
    if(ward>0){unit.stackWard[tag]=ward-1;return 0;}
    if(trait&&!unit.stackTraits?.[tag])(unit.stackTraits??={})[tag]=trait;
    gameSetStackAxes(unit,tag,oldCount+count,oldPower+power,gameStackRuns(unit,tag)[0]?.dealer||dealer);
    (unit.stackCaps??={})[tag]=cap;
    (unit.stackAcquisitions??={})[tag]={round:b.round,turnCount:usage.turnCount+count,turnPower:usage.turnPower+power,
      battleCount:usage.battleCount+count,battlePower:usage.battlePower+power};
    Object.assign(receipt,{count,power});
    return count||power;
  }
  if(countBudget<=0||powerBudget<=0)return 0;
  const runs=sourceRuns?gameSplitStacks(sourceRuns,countBudget).taken:[{count:countBudget,power:1}];
  const eligible=[];
  for(const run of runs){
    const power=Math.min(effect.stackPower??run.power,effect.stackPowerCap??maxStackPotency);
    const count=power===0?run.count:Math.min(run.count,Math.floor(powerBudget/power));
    if(count)eligible.push({count,power,...(run.dealer||dealer?{dealer:run.dealer||dealer}:{})});
    powerBudget-=count*power;
    if(count<run.count)break;
  }
  const gained=eligible.reduce((sum,run)=>sum+run.count,0);
  if(!gained)return 0;
  const blocked=Math.min(unit.stackWard?.[tag]||0,gained);
  if(blocked){
    unit.stackWard[tag]-=blocked;
    if(!unit.stackWard[tag])delete unit.stackWard[tag];
    gameLog(b,unit.name+' · '+tag+' '+blocked+' 저항');
  }
  const count=gained-blocked;
  if(!count)return 0;
  const added=gameSplitStacks(eligible,count).taken;
  const power=added.reduce((sum,run)=>sum+run.count*run.power,0);
  (unit.stackAcquisitions??={})[tag]={round:b.round,turnCount:usage.turnCount+count,turnPower:usage.turnPower+power,
    battleCount:usage.battleCount+count,battlePower:usage.battlePower+power};
  if(trait&&!unit.stackTraits?.[tag])(unit.stackTraits??={})[tag]=trait;
  gameWriteStacks(unit,tag,[...gameStackRuns(unit,tag),...added]);
  (unit.stackCaps??={})[tag]=cap;
  Object.assign(receipt,{count,power});
  return count;
}
function gameBasicStackDamage(b,unit,when,only){
  const labels={physical:'물리 피해',mental:'정신 피해',fixed:'고정 피해',
    piercing:'방어막 관통 피해',piercingFixed:'방어막 관통 고정 피해'};
  for(const [name,stack] of Object.entries(basicStacks)){
    if(only&&name!==only||Object.hasOwn(blockStackDefaults,name)||stack.when!==when||!gameAlive(unit)||!unit.stacks[name]||stack.damage==='mental'&&(unit.enemy||unit.collapsed))continue;
    const amount=stackPotency(unit,name);
    if(!amount)continue;
    gameLog(b,unit.name+' · '+name+' '+amount+' '+labels[stack.damage]);
    const sources=gameStackRuns(unit,name).map(run=>({dealer:run.dealer,amount:run.count*run.power}));
    const origin={kind:'stack',keyword:name,ongoing:when==='turnEnd',sources,bleeding:name==='출혈'};
    if(stack.damage==='mental')gameMentalDamage(b,unit,amount,unit,origin);
    else {
      const pierce=stack.damage==='piercing'||stack.damage==='piercingFixed';
      const fixed=stack.damage==='fixed'||stack.damage==='piercingFixed';
      gameDamage(b,unit,amount,name==='출혈'?(b.units[sources[0]?.dealer]||unit):unit,pierce,false,fixed,origin);
    }
  }
}
function gameForceKeyword(b,ctx,holder,effect,count){
  const {tag,keywordTriggerWhen:when,keywordTriggerTarget:targetMode}=effect;
  const legacy=!Object.hasOwn(blockStackDefaults,tag)&&basicStacks[tag]?.when===when&&basicStacks[tag]?.damage;
  const source=gameHeldStackSources(holder).find(card=>card.name===tag&&card.effects.some(row=>row.when===when));
  ctx.forcedKeywordHpDamage=0;
  if(!legacy&&!source)return;
  const takenHp={period:'battle',direction:'taken',resource:'hp'};
  const before=gameReadDamage(b,holder,takenHp);
  const isRoot=!b.forcedKeywordChain;
  const chain=b.forcedKeywordChain??={active:new Set(),remaining:40};
  const spend=effect.keywordTriggerSpend||0;
  const spendingFormula=isRoot&&spend>0&&effect.amountExpr;
  if(spendingFormula)count=Math.min(count,Math.floor((holder.stacks[tag]||0)/spend));
  const key=holder.id+':'+tag+':'+when;
  if(chain.active.has(key))return;
  chain.active.add(key);
  const target=targetMode==='none'?null:targetMode==='holder'?holder:ctx.actor;
  try{
    for(let i=0;i<count&&(spendingFormula||chain.remaining>0)&&gameAlive(holder)&&gameStackActive(holder,tag);i++){
      if(!spendingFormula)chain.remaining--;
      gameLog(b,holder.name+' · '+tag+' 강제 발동');
      if(legacy)gameBasicStackDamage(b,holder,when,tag);
      if(source){
        const reaction=gameContext(holder,source,target?[target]:[]);
        reaction.actionCard=ctx.actionCard||ctx.card;
        reaction.base=ctx.base;
        reaction.keywordDamagePercent=effect.keywordTriggerDamagePercent??100;
        if(when==='hit'&&target)gameTriggerHit(b,reaction,target);
        else gameTriggers(b,reaction,when,target);
      }
      if(effect.keywordTriggerSpend>0&&holder.stacks[tag]>0){
        const left=Math.max(0,holder.stacks[tag]-effect.keywordTriggerSpend);
        if(!left)gameWriteStacks(holder,tag,[]);
        else if(gameStackTraits(holder)[tag]?.stackAxesMode==='count')gameTakeStacks(holder,tag,effect.keywordTriggerSpend);
        else gameSetStackAxes(holder,tag,left,stackPotency(holder,tag),gameStackRuns(holder,tag)[0]?.dealer);
      }
    }
  } finally {
    ctx.forcedKeywordHpDamage=Math.max(0,gameReadDamage(b,holder,takenHp)-before);
    chain.active.delete(key);
    if(!chain.active.size)delete b.forcedKeywordChain;
  }
}
function gameHealthBase(unit,basis){
  if(basis==='current')return unit.hp;
  if(basis==='missing')return unit.maxHp-unit.hp;
  return unit.maxHp;
}
const gamePoisonAmount=unit=>(unit.poison||0)+(unit.damageOverTime||[]).reduce((sum,dot)=>sum+dot.amount,0);
function gameRemoveLegacyPoison(unit,amount){
  const removed=Math.min(unit.poison||0,amount);
  let remaining=removed;
  const attributed=(unit.poisonSources||[]).reduce((sum,entry)=>sum+entry.amount,0);
  remaining-=Math.min(remaining,(unit.poison||0)-attributed);
  unit.poison=(unit.poison||0)-removed;
  for(const entry of unit.poisonSources||[]){
    const taken=Math.min(remaining,entry.amount);
    entry.amount-=taken;
    remaining-=taken;
  }
  if(unit.poisonSources)unit.poisonSources=unit.poisonSources.filter(entry=>entry.amount);
  return removed;
}
function gameRemovePoison(unit,amount){
  const legacy=gameRemoveLegacyPoison(unit,amount);
  let removed=legacy;
  for(const dot of unit.damageOverTime||[]){
    const consumed=Math.min(dot.amount,amount-removed);
    dot.amount-=consumed;
    removed+=consumed;
  }
  if(unit.damageOverTime)unit.damageOverTime=unit.damageOverTime.filter(dot=>dot.amount);
  return removed;
}
function gameEffectBasis(ctx,unit,basis,effect){
  if(effect&&Object.hasOwn(stackRatioBases,basis)){
    const subject=basis.startsWith('own')?ctx.actor:unit;
    const tag=effect.ratioStackTag||effect.tag;
    const current=effect.ratioPower?stackPotency(subject,tag):subject.stacks[tag]||0;
    if(effect.ratioPower){
      const cap=subject.stackTraits?.[tag]?.holdPower??subject.stackDefinitions?.[tag]?.holdPower??conceptStacks[tag]?.holdPower??maxStackPotency;
      return /Current$/.test(basis)?current:/Missing$/.test(basis)?Math.max(0,cap-current):cap;
    }
    const cap=Math.min(effect.stackCap??subject.stackCaps?.[tag]??maxStatusStacks,
      (!basicStacks[tag]?.sub?basicStacks[tag]?.cap:subject.stackDefinitions?.[tag]?undefined:basicStacks[tag]?.cap)??maxStatusStacks,subject.stackTraits?.[tag]?.cap??conceptStacks[tag]?.cap??maxStatusStacks,
      subject.stackTraits?.[tag]?.holdCount??maxStatusStacks,subject.stackDefinitions?.[tag]?.holdCount??maxStatusStacks);
    return /Current$/.test(basis)?current:/Missing$/.test(basis)?Math.max(0,cap-current):cap;
  }
  const mind=subject=>subject.enemy?0:subject.mind??0;
  const action=ctx.actionCard||ctx.card;
  switch(basis){
    case 'hpMax': return unit.maxHp;
    case 'hpCurrent': return unit.hp;
    case 'hpLost': return unit.maxHp-unit.hp;
    case 'ownHpMax': return ctx.actor.maxHp;
    case 'ownHpCurrent': return ctx.actor.hp;
    case 'ownHpLost': return ctx.actor.maxHp-ctx.actor.hp;
    case 'mindCurrent': return mind(unit);
    case 'mindMax': return unit.enemy?0:100;
    case 'mindLost': return unit.enemy?0:100-mind(unit);
    case 'ownMind': return mind(ctx.actor);
    case 'shield': return unit.shield;
    case 'damageDealt': return ctx.base??0;
    case 'totalDamage': return ctx.totalDamage??0;
    case 'cardTotal': return (ctx.hitRolls??ctx.rawHitRolls??[]).reduce((sum,roll)=>sum+roll,0);
    case 'cardMin':
    case 'cardMax': return action?.power?cardHitPowers(action).reduce((sum,formula)=>{
      const {count,sides,bonus}=parsePower(formula);
      return sum+Math.max(0,bonus+count*(basis==='cardMax'?sides:1));
    },0):0;
    default: return 0;
  }
}
function gameRatioAmount(ctx,effect,unit,amount){
  if(effect.amountMode!=='percent')return amount;
  if(effect.ratioBasis)return Math.trunc(gameEffectBasis(ctx,unit,effect.ratioBasis,effect)*amount/100);
  switch(effect.kind){
    case 'outgoingDamage':
    case 'incomingDamage':
      unit[effect.kind+'Percent']=(unit[effect.kind+'Percent']||0)+amount;
      return 0;
    case 'damageDebt':
    case 'doubleEdge':
    case 'bossOutgoingDamage':
    case 'bossIncomingDamage':
    case 'lastStand':
    case 'mindCost': return amount;
    case 'power':
      ctx.powerPercent=(ctx.powerPercent||0)+amount;
      return 0;
    case 'focus':
      if(effect.focusDelay)return amount;
      unit.nextPowerPercent=(unit.nextPowerPercent||0)+amount;
      return 0;
    case 'weaken':
      unit.nextPowerPercent=(unit.nextPowerPercent||0)+amount*ratioEffects[effect.kind][1];
      return 0;
    case 'stripShield':
    case 'stealShield':
    case 'spareShield': return Math.floor(unit.shield*amount/100);
    case 'shieldGift': return Math.floor(ctx.actor.shield*amount/100);
    case 'critSpend':
    case 'critRemove': return Math.floor((unit.critStacks||0)*amount/100);
    case 'detonatePoison': return Math.floor(gamePoisonAmount(unit)*amount/100);
    case 'graveToShield': return Math.floor(unit.grave.length*amount/100);
    case 'debtShield':
    case 'eraseDebt': return Math.floor((unit.damageDebt||[]).reduce((total,entry)=>total+entry.amount,0)*amount/100);
    case 'rallyHeal':
    case 'lifeSteal':
    case 'shieldConversion':
    case 'rallyShield': return amount;
    case 'mind':
    case 'drain': return amount; // The maximum is 100.
    default: return Math.floor(gameHealthBase(unit,effect.healthBasis)*amount/100);
  }
}
function gamePayScaleCost(b,ctx,effect,sourceEffect=effect){
  if(ctx.scalePayments.has(sourceEffect))return ctx.scalePayments.get(sourceEffect);
  const actor=ctx.actor;
  const {amount,mode,healthBasis}=effect.scaleCost;
  const resource=effect.scaleDiscard?'discard':effect.scaleResource;
  const base=resource==='discard'?actor.hand.length:resource==='health'?gameHealthBase(actor,healthBasis):100;
  const cost=mode==='percent'?Math.floor(base*amount/100):amount;
  let paid=0;
  if(gameAlive(actor)&&cost>0){
    if(resource==='discard'&&actor.hand.length>=cost){
      gamePlaceCards(b,actor,'grave',gameSpliceHand(actor,0,cost),false,undefined,'hand');
      ctx.discarded+=cost;
      paid=cost;
    }else if(resource==='health'&&actor.hp>cost){
      actor.hp-=cost;
      ctx.paidHealth+=cost;
      paid=cost;
    }else if(resource==='mind'&&!actor.enemy&&actor.mind>=cost){
      gameMental(b,actor,-cost,true);
      ctx.paidMind+=cost;
      paid=cost;
    }
  }
  const label=resource==='discard'?'손패':resource==='health'?'체력':'정신력';
  gameLog(b,actor.name+' · '+label+(paid?' '+paid+' 소비':' 대가 미지불'));
  ctx.scalePayments.set(sourceEffect,paid);
  return paid;
}
function gameConsumeGroup(b,ctx,effect,target){
  const actor=ctx.actor, stacks=u=>u.stacks[effect.tag]||0;
  const distance=u=>gameDistance(u,actor);
  const scores={lowestHp:u=>u.hp,highestHp:u=>-u.hp,mostStacks:u=>-stacks(u),leastStacks:stacks,nearest:distance,farthest:u=>-distance(u)};
  const score=scores[effect.consumePriority||'lowestHp'];
  return gameEffectRecipients(b,actor,'allEnemies')
    .filter(unit=>stacks(unit)>0&&gameEffectCondition(b,ctx,unit,effect,target,effect.when))
    .sort((a,c)=>score(a)-score(c)||distance(a)-distance(c)||a.pos-c.pos);
}
function gameFlowValue(b,ctx,unit,node,hitIndex=ctx.hitIndex||0){
  if(node.type==='powerBase')return ctx.powerBase??0;
  if(node.type==='abilityValue'||node.type==='powerCoefficient'){
    const actor=ctx.actor;
    const value=node.stat==='hp'?actor.hp:node.stat==='mind'?actor.mind:
      actor.stats?.[powerAbilityStats.indexOf(node.stat)]??50;
    if(node.type==='abilityValue')return value??0;
    const key='coefficient:'+node.stat;
    const adjustment=ctx.adjustHitCoefficients?ctx.coefficientAdjustments:null;
    const rate=(node.rate+(adjustment?.[key]||0))*(100+(adjustment?.[key+'Percent']||0))/100;
    return (value??0)*rate/100;
  }
  if(node.type==='number')return node.value;
  if(node.type==='percent')return node.value/100;
  if(node.type==='damageRecord')return gameReadDamage(b,node.subject==='self'?ctx.actor:unit,node.damage);
  if(node.type==='stackValue'){
    const holder=node.subject==='self'?ctx.actor:unit;
    return !holder?0:node.metric==='power'?stackPotency(holder,node.tag)+(node.tag==='출혈'&&!node.stackOnly?(holder.redBleed?.power||0):0):(holder.stacks[node.tag]||0)+(node.tag==='출혈'&&!node.stackOnly?(holder.redBleed?.count||0):0);
  }
  if(node.type==='stat'){
    const actor=ctx.actor;
    switch(node.stat){
      case 'actionValue': return ctx.actionValue??0;
      case 'effectDamageDealt': return ctx.effectDamageDealt??0;
      case 'pendingDamage': return ctx.combatEvent?.damage??0;
      case 'cappedDamage': return ctx.combatEvent?.excess??0;
      case 'evasionPower': return ctx.combatEvent?.evasionPower??0;
      case 'incomingStrikePower': return ctx.combatEvent?.incomingStrikePower??0;
      case 'pendingStackPower': return ctx.combatEvent?.power??0;
      case 'pendingStackCount': return ctx.combatEvent?.count??0;
      case 'activeMazePassengers': return gameConceptParty(b).filter(ally=>ally.whiteMaze?.enemy&&ally.whiteMaze.through>=b.round).length;
      case 'activeKeywordKinds': return unit?Object.values(unit.stacks).filter(count=>count>0).length:0;
      case 'selfMagentaInk': return actor.inks?.magenta??0;
      case 'masterpieceCyanDamage': return Math.floor(actor.inks.cyan*0.3*gameMasterpieceScale(b.encounter));
      case 'masterpieceBlackDamage': return Math.floor(Math.min(15,actor.inks.black*0.25)*gameMasterpieceScale(b.encounter));
      case 'removedBuffKinds': return ctx.removedBuffKinds??0;
      case 'controlledPassengers': return brightPassengers(b).filter(ally=>ally.brainwashed).length;
      case 'selfHp': return actor.hp;
      case 'selfMaxHp': return actor.maxHp;
      case 'selfLostHp': return actor.maxHp-actor.hp;
      case 'selfMind': return actor.mind??0;
      case 'selfShield': return actor.shield;
      case 'selfHand': return actor.hand.length;
      case 'selfActions': return gameActionsLeft(actor);
      case 'targetActions': return unit?gameActionsLeft(unit):0;
      case 'selfActionsSpent': return actor.actionsSpent??0;
      case 'targetActionsSpent': return unit?.actionsSpent??0;
      case 'selfDeck': return actor.deck.length;
      case 'selfGrave': return actor.grave.length;
      case 'selfExile': return actor.exile.length;
      case 'selfAuxHand': return gameAuxHand(actor).length;
      case 'targetDeck': return unit?.deck.length??0;
      case 'targetGrave': return unit?.grave.length??0;
      case 'targetExile': return unit?.exile.length??0;
      case 'targetAuxHand': return unit?gameAuxHand(unit).length:0;
      case 'targetHp': return unit?.hp??0;
      case 'targetMaxHp': return unit?.maxHp??0;
      case 'targetLostHp': return unit?unit.maxHp-unit.hp:0;
      case 'targetMind': return unit?.mind??0;
      case 'targetShield': return unit?.shield??0;
      case 'targetHand': return unit?.hand.length??0;
      case 'round': return b.round;
      case 'moved': return ctx.moved??0;
      case 'rank': return hitIndex;
      case 'rolled': return hitIndex?ctx.diceRolls?.[hitIndex-1]??0:(ctx.diceRolls||[]).reduce((sum,roll)=>sum+(roll??0),0);
      case 'dealt': return ctx.base??0;
      case 'cycled': return ctx.cycled??0;
      case 'forcedKeywordHpDamage': return ctx.forcedKeywordHpDamage??0;
      case 'discarded': return ctx.discarded??0;
      case 'paidHealth': return ctx.paidHealth??0;
      case 'paidMind': return ctx.paidMind??0;
      default: return gameEffectBasis(ctx,unit||actor,node.stat);
    }
  }
  const [first,...rest]=flowMathTerms(node);
  return rest.reduce((result,term)=>{
    const value=gameFlowValue(b,ctx,unit,term,hitIndex);
    switch(node.op){
      case 'add': return result+value;
      case 'subtract': return result-value;
      case 'multiply': return result*value;
      case 'divide': return value===0?0:result/value;
      case 'floorDivide': return value===0?0:Math.floor(result/value);
      case 'min': return Math.min(result,value);
      case 'max': return Math.max(result,value);
    }
  },gameFlowValue(b,ctx,unit,first,hitIndex));
}
const gameKeywordMode=effect=>stackGrantEffects.includes(effect.kind)?'grant':effect.kind==='consume'?'consume':effect.kind==='remove'?'remove':'other';
function gameRecordKeywordUse(b,ctx){
  if(ctx.keywordRecorded||ctx.card.passive)return;
  ctx.keywordRecorded=true;
  const tags=new Set(ctx.card.gmOnly?[]:(ctx.card.cardTags||[]).map(tag=>'any:'+tag));
  for(const effect of ctx.card.effects){
    if(effect.gmOnly||!effect.tag)continue;
    const mode=gameKeywordMode(effect);
    tags.add('any:'+effect.tag);
    tags.add(mode+':'+effect.tag);
  }
  if(!tags.size)return;
  const history=ctx.actor.keywordUses??={};
  for(const tag of tags){
    const record=history['keyword:'+tag]??={total:0,round:0,count:0};
    record.total++;
    if(record.round!==b.round){
      record.previous=record.round===b.round-1?record.count:0;
      record.round=b.round;
      record.count=0;
    }
    record.count++;
  }
}
function gameKeywordUses(unit,test,round){
  const record=unit.keywordUses?.['keyword:'+(test.mode||'any')+':'+test.tag];
  if(!record)return 0;
  if(test.period==='battle')return record.total;
  if(test.period==='previous')return record.round===round?record.previous||0:record.round===round-1?record.count:0;
  return record.round===round?record.count:0;
}
function gameKeywordOwned(b,unit,test){
  const foeDeck=unit.enemy?(b.foeDecks?.[unit.id]||(unit.id==='enemy'?b.foeDeck:null)):null;
  const foeCards=gameIsBright(b)?brightCards:gameIsJudge(b)?judgeCards:gameIsCollector(b)?collectorCards:gameIsRail(b)?railCards:firstStopCards;
  const zones=test.zone==='all'?['hand','auxHand','deck','grave','exile']:
    test.zone==='active'?['hand','auxHand','deck','grave']:test.zone==='configured'?['configuredDeck']:[test.zone];
  return zones.flatMap(zone=>foeDeck&&['deck','configuredDeck'].includes(zone)?foeDeck.cards:unit[zone]||[]).filter(id=>{
    const card=unit.library[id]||(foeDeck?foeCards[id]:null);
    return card&&!card.gmOnly&&((test.mode==='any'&&card.cardTags?.includes(test.tag))||
      card.effects.some(effect=>!effect.gmOnly&&effect.tag===test.tag&&
      (test.mode==='any'||gameKeywordMode(effect)===test.mode)));
  }).length;
}
function gameScanCandidates(b,ctx,test){
  const names=test.names?.split(', ');
  const targets=new Set(ctx.targets?.map(unit=>unit.id)||[]);
  const match=unit=>{
    const ally=unit.enemy===ctx.actor.enemy&&!unit.brainwashed;
    switch(test.scope){
      case 'self':return unit===ctx.actor;
      case 'allies':return ally&&unit.id!==ctx.actor.id;
      case 'party':return ally;
      case 'enemies':return !ally;
      case 'targets':return targets.has(unit.id);
      case 'named':return names.includes(unit.name.trim().normalize('NFKC'));
      default:return true;
    }
  };
  return Object.values(b.units).filter(unit=>gameAlive(unit)&&match(unit));
}
function gameKeywordHolders(b,ctx,test){
  return test?gameScanCandidates(b,ctx,test).filter(unit=>gameKeywordOwned(b,unit,test)>=test.minimum):[];
}
function gameStackScan(b,ctx,test){
  const count=gameScanCandidates(b,ctx,test).filter(unit=>
    (test.condition.startsWith('keywordOwned')?gameKeywordOwned(b,unit,test):test.condition==='keywordScan'?gameKeywordUses(unit,test,b.round):test.metric==='power'?stackPotency(unit,test.tag):unit.stacks[test.tag]||0)>=test.minimum).length;
  if(test.condition==='keywordOwned')return count>0;
  const threshold=test.thresholdExpr?Math.trunc(gameFlowValue(b,ctx,ctx.actor,test.thresholdExpr)):test.threshold;
  switch(test.op){
    case 'gt':return count>threshold;
    case 'lt':return count<threshold;
    case 'lte':return count<=threshold;
    case 'eq':return count===threshold;
    case 'ne':return count!==threshold;
    default:return count>=threshold;
  }
}
function gameFlowTestValue(b,ctx,target,test,effect){
  if(test.type==='condition'&&Object.hasOwn(combatScanConditions,test.condition))return gameCombatScanPasses(b,ctx,test);
  if(test.type==='condition'&&['stackScan','keywordScan','keywordOwned','keywordOwnedCount'].includes(test.condition))return gameStackScan(b,ctx,test);
  if(test.type==='hitResult')return !!ctx.hitResult&&ctx.hitResult.target===target&&ctx.hitResult[test.result]===true;
  if(test.type==='condition'){
    if(Object.hasOwn(keywordGainConditions,test.condition))return gameMatchesKeywordGain(b,ctx,test,target);
    const subject=test.subject==='self'?ctx.actor:target;
    return !!subject&&!!gameEffectCondition(b,ctx,subject,{...test,hitIndex:effect.hitIndex},target,effect.when);
  }
  if(test.type==='chance'){
    const threshold=test.threshold.type==='percent'?test.threshold.value:gameFlowValue(b,ctx,target,test.threshold,effect.hitIndex);
    return gameCompare(gameRoll(10000),test.op,Math.round(threshold*100));
  }
  if(test.type==='not')return !gameFlowTestValue(b,ctx,target,test.test,effect);
  if(test.type==='gate'){
    const evaluate=input=>gameFlowTestValue(b,ctx,target,input,effect);
    switch(test.gate){
      case 'and': return test.inputs.every(evaluate);
      case 'or': return test.inputs.some(evaluate);
      case 'nand': return !test.inputs.every(evaluate);
      case 'nor': return !test.inputs.some(evaluate);
      case 'xor':
      case 'xnor': {
        const odd=test.inputs.reduce((count,input)=>count+Number(evaluate(input)),0)%2===1;
        return test.gate==='xor'?odd:!odd;
      }
    }
  }
  if(test.type==='and')return gameFlowTestValue(b,ctx,target,test.left,effect)&&gameFlowTestValue(b,ctx,target,test.right,effect);
  if(test.type==='or')return gameFlowTestValue(b,ctx,target,test.left,effect)||gameFlowTestValue(b,ctx,target,test.right,effect);
  const a=gameFlowValue(b,ctx,target,test.left,effect.hitIndex), c=gameFlowValue(b,ctx,target,test.right,effect.hitIndex);
  return gameCompare(a,test.op,c);
}
// The flat saved rows retain their IDs and references. Rebuild the connected stacks at the event boundary.
function* gameRunBlocks(b,ctx,target,entries){
  if(!entries.some(effect=>effect.flow?.length)){yield* entries;return;}
  const root={nodes:[],children:new Map()};
  for(const effect of entries){
    let parent=root;
    for(const step of effect.flow||[]){
      const key=effect.when+':'+(effect.hitIndex||0)+':'+step.id;
      let node=parent.children.get(key);
      if(!node){
        node={step,effect,then:{nodes:[],children:new Map()},else:{nodes:[],children:new Map()}};
        parent.children.set(key,node);
        parent.nodes.push(node);
      }
      parent=node[step.branch||'then'];
    }
    parent.nodes.push({effect});
  }
  function* run(stack,iterations=''){
    for(const node of stack.nodes){
      const {step,effect}=node;
      if(!step){
        if(!iterations){yield effect;continue;}
        const slots=ctx.flowIterations??=new Map();
        const key=ctx.card.effects.indexOf(effect)+iterations;
        if(!slots.has(key))slots.set(key,{...effect,flowSource:effect});
        yield slots.get(key);
      }else if(step.kind==='if'){
        yield* run(gameFlowTestValue(b,ctx,target,step.test,effect)?node.then:node.else,iterations);
      }else{
        const count=step.countExpr?bounded(Math.trunc(gameFlowValue(b,ctx,target,step.countExpr)),0,maxFlowRepeat):step.count;
        for(let i=0;i<count;i++)yield* run(node.then,iterations+'/'+i);
      }
    }
  }
  yield* run(root);
}
function gameTriggerHit(b,ctx,target,hitIndex=0,landed=true){
  const previous=ctx.hitResult;
  ctx.hitResult=landed?{
    target,critical:!!ctx.critical,noncritical:!ctx.critical,damage:ctx.base>0,shieldBreak:!!ctx.brokeShield,wall:false
  }:null;
  try{
    gameTriggers(b,ctx,'hit',target,0,hitIndex);
  }finally{
    ctx.hitResult=previous;
  }
}
function gameZoneMatches(ctx,effect){
  const {unit,card}=ctx.zoneEvent;
  const {actor,card:source}=ctx;
  const owner=effect.zoneOwner||'self';
  if(owner==='named'&&unit.name!==effect.zoneOwnerName||
    owner==='self'&&unit!==actor||
    owner==='other'&&unit===actor||
    owner==='ally'&&(unit===actor||unit.enemy!==actor.enemy)||
    owner==='party'&&unit.enemy!==actor.enemy||
    owner==='enemy'&&unit.enemy===actor.enemy)return false;
  const match=effect.zoneCard||(source.passive?'any':'same');
  const same=(card.tagOrigin||card.id)===(source.tagOrigin||source.id);
  if(match==='same')return same;
  if(match==='other')return !same;
  if(match==='specific')return gameCardMatches(card,effect.zoneCardId);
  if(match==='named')return card.name===effect.zoneCardName;
  return true;
}
function gameContinuousAlways(effect){
  return effect.when==='always'&&effect.to==='self'&&heldStackEffectKinds.includes(effect.kind)&&
    !effect.limit&&!effect.repeatWhen&&!effect.delayWhen&&!Object.hasOwn(keywordGainConditions,effect.condition)&&!effect.flow?.length;
}
function gameTriggers(b,ctx,when,target,depth=0,hitIndex=0) {
  if(depth>3||!ctx.card)return;
  const key=JSON.stringify([ctx.actor.id,ctx.card.id,when]);
  const allowAlways=!ctx.skipAlways&&!b.activeAlwaysEffects?.has(key)&&!b.zoneAlwaysEffects?.has(key)&&
    ctx.card.effects.some(effect=>effect.when==='always'&&!gameContinuousAlways(effect));
  if(!allowAlways)return gameDispatchEffects(b,ctx,when,target,depth,hitIndex,false);
  const active=b.activeAlwaysEffects??=new Set();
  active.add(key);
  b.zoneAlwaysEffects?.add(key);
  try{
    return gameDispatchEffects(b,ctx,when,target,depth,hitIndex,true);
  }finally{
    active.delete(key);
    if(!active.size)delete b.activeAlwaysEffects;
  }
}
const gameNeedsActionPreparation=effect=>actionPreparationEffects.includes(effect.kind)||
  effect.when==='battleStart'&&effect.powerMode==='action'&&Object.hasOwn(powerAdjustmentStages,effect.kind);
function gameDispatchEffects(b,ctx,when,target,depth,hitIndex,allowAlways){
  const {actor,card}=ctx;
  const entries=card.effects.filter(effect=>{
    if(ctx.zoneEvent?.replaced)return false;
    if(ctx.actionPreparation&&!gameNeedsActionPreparation(effect)||
      when==='battleStart'&&!ctx.actionPreparation&&!card.passive&&gameNeedsActionPreparation(effect))return false;
    if(effect.kind==='replaceCard'||effect.when!==when&&!(when==='use'&&effect.when==='base')&&!(allowAlways&&effect.when==='always'&&!gameContinuousAlways(effect)&&(!effect.hitIndex||effect.hitIndex===hitIndex)))return false;
    if(ctx.zoneEvent&&cardZoneTimings.includes(effect.when)&&!gameZoneMatches(ctx,effect))return false;
    if(ctx.reactionWindows&&!(ctx.reactionWindows[card.effects.indexOf(effect)]>=b.round))return false;
    if(ctx.reactionRound!=null){
      const duration=effect.numberExprs?.reactionRounds?
        bounded(Math.trunc(gameFlowValue(b,ctx,ctx.actor,effect.numberExprs.reactionRounds)),0,maxStatusRounds):effect.reactionRounds||0;
      if(!duration||ctx.reactionRound+duration<=b.round)return false;
    }
    if(!hitEffectTimings.includes(when))return true;
    if(hitIndex)return effect.hitIndex===hitIndex;
    return !effect.hitIndex||(['wall','consume'].includes(when)&&effect.hitIndex===ctx.hitIndex);
  });
  if(when==='use'){
    gameRecordKeywordUse(b,ctx);
    const priority=e=>!e.flow?.length&&(discardCosts.includes(e.kind)||resourceCosts.includes(e.kind))?0:e.when==='base'?1:2;
    entries.sort((a,c)=>priority(a)-priority(c));
  }
  for(const effect of gameRunBlocks(b,ctx,target,entries)){
    if(ctx.transferred&&ctx.done)break;
    if(effect.kind==='consume'&&effect.consumeScope==='total'){
      if(ctx.effectRecipients.has(effect))continue;
      const units=gameConsumeGroup(b,ctx,effect,target);
      if(!units.length)continue;
      const applied=new Set();
      ctx.effectRecipients.set(effect,{units,applied});
      gameApplyEffect(b,ctx,when,target,depth,effect,units[0],applied,units);
      if(!applied.size)ctx.effectRecipients.delete(effect);
      continue;
    }
    if(['primary','secondary'].includes(effect.to)){
      const groups=ctx.actionGroups||gameActionGroups(b,ctx);
      const group=effect.to==='primary'?[groups.primary]:groups.secondary;
      if(['hit','damage','critical','noncritical','attackEnd','wall','consume'].includes(when)){
        if(target&&group.includes(target))gameApplyEffect(b,ctx,when,target,depth,effect,target);
      }else{
        let selection=ctx.effectRecipients.get(effect);
        if(!selection){selection={applied:new Set()};ctx.effectRecipients.set(effect,selection);}
        for(const unit of group){
          if(gameAlive(unit)&&!selection.applied.has(unit.id))gameApplyEffect(b,ctx,when,target,depth,effect,unit,selection.applied);
        }
      }
      continue;
    }
    if(effect.to==='target'||effect.to==='self'){
      const unit=effect.to==='self'?actor:target;
      if(unit)gameApplyEffect(b,ctx,when,target,depth,effect,unit);
      continue;
    }
    const randomRecipient=randomEffectRecipients.includes(effect.to);
    if(!randomRecipient&&distanceRecipients.includes(effect.to)){
      const pos=gameEffectDistancePosition(ctx,target,effect.recipientDistanceOrigin||'caster');
      if(!gridValid(pos))continue;
      const radius=effect.numberExprs?.recipientDistance?
        bounded(Math.trunc(gameFlowValue(b,ctx,target,effect.numberExprs.recipientDistance,hitIndex)),0,12):effect.recipientDistance??1;
      const selection=ctx.effectRecipients.get(effect)||{applied:new Set(),centers:new Map()};
      ctx.effectRecipients.set(effect,selection);
      const center=pos+':'+radius;
      if(!selection.centers.has(center))selection.centers.set(center,
        gameEffectRangeRecipients(b,ctx,effect,pos,radius));
      for(const unit of selection.centers.get(center))if(gameAlive(unit)&&!selection.applied.has(unit.id))
        gameApplyEffect(b,ctx,when,target,depth,effect,unit,selection.applied);
      continue;
    }
    let selection=ctx.effectRecipients.get(effect);
    if(!selection){
      const units=randomRecipient?gameRandomEffectRecipients(b,ctx,effect,target,hitIndex):
        effect.to==='keywordHolders'?gameKeywordHolders(b,ctx,effect.recipientKeyword):
        effect.recipientScan?gameCombatScanEntries(b,ctx,effect.recipientScan).map(entry=>entry.unit):gameEffectRecipients(b,actor,effect.to);
      if(!units)continue;
      selection={units,applied:new Set()};
      ctx.effectRecipients.set(effect,selection);
    }
    for(const unit of selection.units){
      if(gameAlive(unit)&&!selection.applied.has(unit.id))gameApplyEffect(b,ctx,when,target,depth,effect,unit,selection.applied);
    }
  }
}
function gameUpdateCardMark(b,ctx,unit,amount,effect){
  const clear=effect.kind==='clearCardMark';
  const key=effect;
  const applied=(ctx.cardMarkTargets??=new Map());
  const units=applied.get(key)??new Set();
  // A self effect may be reached through several attack targets. Distinct blocks still stack.
  if(units.has(unit.id))return;
  applied.set(key,units);
  units.add(unit.id);
  const selected=ctx.zoneEvent
    ?unit===ctx.zoneEvent.unit&&ctx.zoneEvent.card.id
    :unit===ctx.actor&&(ctx.actionCard||ctx.card)?.id;
  const ids=selected?[selected]:unit.enemy?[b.intent.card.id]:gamePlannedCards(b.plans[unit.id]).map(plan=>plan.card);
  for(const id of new Set(ids.filter(Boolean))){
    const card=unit.library[id]||(unit.enemy&&b.intent.card.id===id?b.intent.card:null);
    if(!card)continue;
    const marks=unit.cardMarks??={};
    if(clear){
      if(!marks[id])continue;
      delete marks[id];
    }else marks[id]=safeBattleNumber((marks[id]||0)+amount);
    gameLog(b,unit.name+' · 「'+card.name+'」 피해 표식 '+(clear?'해제':marks[id]));
  }
}
function gameTriggerCardMark(b,unit,card){
  const amount=unit.cardMarks?.[card.id];
  if(!amount)return;
  delete unit.cardMarks[card.id];
  gameLog(b,unit.name+' · 「'+card.name+'」 피해 표식 발동 '+amount);
  gameDamage(b,unit,amount,unit);
}
function gameTeachCard(actor,recipient,card){
  const pending=[card],visited=new Set();
  for(const shared of pending){
    if(visited.has(shared.id))continue;
    visited.add(shared.id);
    recipient.library[shared.id]??=shared;
    for(const row of shared.effects){
      for(const id of effectCardReferences(row)){
        if(Object.hasOwn(actor.library,id))pending.push(actor.library[id]);
      }
    }
  }
}
function gameApplyMusicCue(b,ctx,effect){
  if(!b.round||b.phase==='finished')return;
  b.musicCues??=[];
  if(effect.musicMode==='stop'){
    b.musicCues=b.musicCues.filter(cue=>cue.track!==effect.musicTrack);
    return;
  }
  const end=effect.musicEnd;
  const endRound=end==='turnEnd'?b.round+effect.musicRounds-1:b.round+effect.musicRounds;
  const number=b.musicSequence=(b.musicSequence||0)+1;
  // A new play of the same room track replaces its earlier cue.
  b.musicCues=b.musicCues.filter(cue=>cue.track!==effect.musicTrack);
  b.musicCues.push({id:b.id+':'+number,order:number,track:effect.musicTrack,mode:effect.musicMode,
    priority:effect.musicPriority,volume:effect.musicVolume,end,endRound,actor:ctx.actor.id,startedAt:Date.now()});
}
function gameScheduleEffect(b,ctx,effect,rounds,unit,target,group){
  const {delayWhen,delayRounds,delayAnchor,flow,flowSource,limit,limitGroup,numberExprs,conditionScan,...saved}=effect;
  const {delayRounds:delayExpression,...numbers}=numberExprs||{};
  const actionIndex=ctx.scheduledEffectIndex??ctx.card.effects.indexOf(flowSource||effect);
  const card=ctx.card;
  const values={};
  for(const name of ['base','moved','hitIndex','hitRolls','diceRolls','totalDamage','paidHealth','paidMind','mindPaymentSucceeded',
    'discarded','usedPotency','actionValue','effectDamageDealt','forcedKeywordHpDamage','copyId','targetTile','tagSelections','keywordDamagePercent']){
    if(ctx[name]!==undefined)values[name]=ctx[name];
  }
  const manual=ctx.tagSelections?.[actionIndex];
  if(manual)values.tagSelections={0:manual};
  const entry={round:b.round+rounds,phase:delayWhen,actor:ctx.actor.id,recipient:unit.id,
    anchor:(delayAnchor==='recipient'?unit:ctx.actor).id,target:target?.id,group:group?.map(member=>member.id),
    index:actionIndex,card:{id:card.id,name:card.name,role:card.role,power:card.power,hitPowers:card.hitPowers,
      target:card.target,range:card.range,rangeShape:card.rangeShape,splash:card.splash,passive:card.passive,
      stackCount:card.stackCount,concept:card.concept,conceptTool:card.conceptTool,gmOnly:card.gmOnly,publicHint:card.publicHint},
    effect:{...saved,condition:saved.condition==='payActions'?'payActions':'',when:delayWhen,
      ...(Object.keys(numbers).length?{numberExprs:numbers}:{})},values};
  (b.scheduledEffects??=[]).push(entry);
}

function gameExpireMusicCues(b,phase,anchor){
  if(b.musicCues?.length)b.musicCues=b.musicCues.filter(cue=>
    !(cue.end===phase&&cue.endRound<=b.round&&(!anchor||cue.actor===anchor.id)));
}
function gameExecuteScheduledEffects(b,phase,anchor,action){
  if(phase!=='turnEnd')gameExpireMusicCues(b,phase,anchor);
  const queue=b.scheduledEffects;
  if(!queue?.length)return;
  const due=queue.filter(entry=>entry.round<=b.round&&entry.phase===phase&&(!anchor||entry.anchor===anchor.id));
  if(!due.length)return;
  const ready=new Set(due);
  b.scheduledEffects=queue.filter(entry=>!ready.has(entry));
  for(const entry of due){
    const actor=b.units[entry.actor],unit=b.units[entry.recipient],target=b.units[entry.target];
    if(!gameAlive(actor)||!gameAlive(unit))continue;
    const effect={...entry.effect};
    const card={...entry.card,effects:[effect]};
    const group=entry.group?.map(id=>b.units[id]).filter(gameAlive);
    if(entry.group&&!group.length)continue;
    if(effect.kind==='replaceCard'){
      (unit.delayedReplacements??=[]).push({card,effect:{...effect,to:'self',when:'replace'}});
      continue;
    }
    const ctx=Object.assign(gameContext(actor,card,gameAlive(target)?[target]:[]),entry.values);
    ctx.scheduledEffectIndex=entry.index;
    ctx.powerAction=action?.actor===unit?action:null;
    if(effect.powerMode==='action'&&!ctx.powerAction){
      Object.assign(effect,{powerMode:'status',powerDelay:0,powerRounds:0,powerUses:1});
    }
    const base=ctx.mod;
    b.shock={};
    gameApplyEffect(b,ctx,phase,gameAlive(target)?target:unit,0,effect,unit,undefined,group);
    const recipient=ctx.powerAction;
    const bonus=ctx.mod-base;
    if(recipient){
      recipient.mod+=bonus;
      recipient.powerPercent=(recipient.powerPercent||0)+(ctx.powerPercent||0);
    }else{
      if(bonus)unit.nextPower=bounded((unit.nextPower||0)+bonus,-999,999);
      if(ctx.powerPercent)unit.nextPowerPercent=bounded((unit.nextPowerPercent||0)+ctx.powerPercent,-999,999);
    }
    for(const key of stagedPowerEffects.flatMap(kind=>[kind,kind+'Percent'])){
      if(ctx[key]){
        const stages=(unit.nextPowerStages??={});
        stages[key]=bounded((stages[key]||0)+ctx[key],0,999);
      }
    }
  }
}

function gameApplyEffect(b,ctx,when,target,depth,effect,u,applied,consumeGroup){
  const previous=b.hiddenEffectLog;
  const hidden=effect.gmOnly?effect:ctx.card.gmOnly?ctx.card:null;
  if(!previous&&hidden)b.hiddenEffectLog={hint:hidden.publicHint,reported:false};
  try{
    return gameApplyVisibleEffect(b,ctx,when,target,depth,effect,u,applied,consumeGroup);
  }finally{
    if(!previous)delete b.hiddenEffectLog;
  }
}
function gameTransferDebuff(b,from,to){
  const rounds=(through)=>Math.max(0,through-b.round+1);
  const entries=[
    ...(from.poison?[{type:'poison',amount:from.poison}]:[]),
    ...(from.damageOverTime||[]).map(dot=>({type:'dot',amount:dot.amount,rounds:rounds(dot.through),original:dot})),
    ...Object.entries(from.stacks).filter(([name,count])=>count>0&&(basicStacks[name]?.damage||name==='죄책감'))
      .map(([name,count])=>({type:'stack',name,amount:count})),
    ...(from.nextPower<0?[{type:'power',amount:-from.nextPower}]:[]),
    ...(from.blockedRounds?[{type:'blocked',amount:from.blockedRounds,rounds:from.blockedRounds}]:[]),
    ...(from.rooted?[{type:'root',amount:1,rounds:1}]:[]),
    ...['mindBurn','mindRecoveryCut'].flatMap(name=>{
      const status=from.mindStatuses?.[name];
      return status?[{type:'mindStatus',name,amount:status.amount,rounds:rounds(status.through),original:status}]:[];
    })
  ];
  const selected=entries.sort((a,c)=>c.amount*(c.rounds||1)-a.amount*(a.rounds||1))[0];
  if(!selected)return;
  const amount=Math.floor(selected.amount/2),duration=Math.floor((selected.rounds||0)/2);
  const transfer=from!==to&&amount>0&&(!selected.rounds||duration>0);
  switch(selected.type){
    case 'poison':
      gameRemoveLegacyPoison(from,selected.amount);
      if(transfer)to.poison=safeBattleNumber((to.poison||0)+amount);
      break;
    case 'dot':
      from.damageOverTime=from.damageOverTime.filter(dot=>dot!==selected.original);
      if(transfer)(to.damageOverTime??=[]).push({...selected.original,amount,through:b.round+duration-1});
      break;
    case 'stack': {
      const taken=gameStackRuns(from,selected.name);
      if(transfer)gameGrantStacks(b,to,{tag:selected.name},amount,from.stackTraits?.[selected.name],taken);
      gameWriteStacks(from,selected.name,[]);
      break;
    }
    case 'power':
      from.nextPower=0;
      if(transfer)to.nextPower=(to.nextPower||0)-amount;
      break;
    case 'blocked':
      delete from.blockedRounds;
      if(transfer)to.nextBlockedRounds=Math.max(to.nextBlockedRounds||0,duration);
      break;
    case 'root':
      from.rooted=false;
      from.move=Math.max(from.move,2);
      break;
    case 'mindStatus':
      delete from.mindStatuses[selected.name];
      if(transfer)(to.mindStatuses??={})[selected.name]={...selected.original,amount,through:b.round+duration-1};
      break;
  }
  gameLog(b,from.name+' · 상태 이상 해제'+(transfer?' · '+to.name+'이 절반을 떠안음':''));
}
function gameApplyVisibleEffect(b,ctx,when,target,depth,effect,u,applied,consumeGroup){
  const sourceEffect=effect;
  const transferring=effect.kind==='transferApplierStack';
  const applier=transferring?b.units[gameStackRuns(ctx.actor,ctx.card.name)[0]?.dealer]:null;
  if(transferring&&(!gameAlive(applier)||!gameAlive(u)||applier===u))return;
  if(effect.numberExprs){
    effect={...effect};
    for(const [key,expr] of Object.entries(effect.numberExprs)){
      if(key==='recipientCount'||effect.kind==='autoPlayCard'&&key==='autoTargetScore')continue;
      const bounds=effectNumberBounds(effect.kind,key,effect.hitIndex,cardHitPowers(ctx.card).length,Object.hasOwn(diceConditions,effect.condition));
      const percentMode={healCap:effect.capMode,mindAmount:effect.mindMode,mindCap:effect.mindCapMode,axisPower:effect.axisPowerMode,axisCount:effect.axisCountMode}[key]==='percent';
      const evaluated=percentMode&&expr.type==='percent'?expr.value:gameFlowValue(b,ctx,effect.kind==='adjustStackGrant'&&target?target:u,expr,effect.hitIndex);
      const value=bounded(Math.trunc(evaluated),...bounds);
      if(key==='limitCount'){if(effect.limit)effect.limit={...effect.limit,count:value};}
      else if(key==='scaleCostAmount'){if(effect.scaleCost)effect.scaleCost={...effect.scaleCost,amount:value};}
      else effect[key]=value;
    }
  }
  if(effect.stackAxes){
    effect={...effect};
    for(const key of ['axisPower','axisCount'])if(effect[key]!=null&&effect[key+'Mode']==='percent'){
      const basis=gameEffectBasis(transferring?{...ctx,actor:applier}:ctx,u,effect[key+'Basis'],{tag:effect.tag,ratioStackTag:effect[key+'Tag'],ratioPower:key==='axisPower'});
      effect[key]=Math.floor(basis*effect[key]/100);
    }
  }
  const {actor,card}=ctx;
  if(!effect.delayWhen&&b.guestActions&&!ctx.guestReplayed&&!card.passive&&!effect.gmOnly&&['hit','use'].includes(when)&&replayableGuestEffects.has(effect.kind)){
    (ctx.guestEffects??=[]).push({...effect,condition:'',amountExpr:undefined,numberExprs:undefined});
  }
  if(effect.kind.startsWith('reward:')){gameConceptRewardEffect(b,ctx,u,effect.kind.slice(7));return;}
  if(effect.kind.startsWith('rulecard:')){gameRuleCardEffect(b,ctx,u,effect.kind.slice(9));return;}
  if(effect.kind.startsWith('guest:')){gameGuestEffect(b,ctx,u,effect.kind.slice(6));return;}
  if(effect.kind.startsWith('field:')){gameFieldEffect(b,ctx,u,effect.kind.slice(6));return;}
  if(effect.kind.startsWith('defense:')){gameDefenseEffect(b,ctx,u,effect.kind.slice(8));return;}
  if(effect.kind.startsWith('bright:')){gameBrightHit(b,ctx,u,effect.kind.slice(7));return;}
  if(when==='beforeStackGrant'){
    const event=ctx.combatEvent;
    if(!event||effect.kind==='adjustStackGrant'&&event.tag!==effect.tag||
      effect.grantSource!=='any'&&(effect.grantSource||'card')!==event.source||
      effect.grantRecipient!=='any'&&(effect.grantRecipient||'enemy')!==event.recipient||
      effect.grantKeyword&&effect.grantKeyword!==event.keyword)return;
  }
  const scheduling=!!effect.delayWhen;
  const powerAdjustment=Object.hasOwn(powerAdjustmentStages,effect.kind);
  const cardPropertyChange=effect.kind==='modifyCardProperties';
  const singleTotal=effect.ratioBasis==='totalDamage'&&effect.to==='self';
  const grantedCard=effect.kind==='giveCard'?(actor.library[effect.givenCardId]||
    conceptFollowups.find(entry=>entry.id===effect.givenCardId)):null;
  if(!scheduling){
    if(effect.kind==='giveCard'&&(u.enemy||!gameAlive(u)||gameCardSpace(u,grantedCard)<=0))return;
    if((stagedPowerEffects.includes(effect.kind)||(Object.hasOwn(powerAdjustmentStages,effect.kind)||effect.kind==='modifyCardProperties')&&effect.powerMode==='action')&&ctx.once.has(sourceEffect))return;
    if(effect.kind==='consume'&&!(u.stacks[effect.tag]>0)&&!((effect.stackAxes||effect.consumeAmount==='all')&&stackPotency(u,effect.tag)>0))return;
    if(effect.kind==='hitLeech'&&!ctx.base)return;
    if(singleTotal&&ctx.totalDamageUsed?.has(sourceEffect))return;
    if(effect.kind==='bossDamage'&&(!gameBoss(u)||u.enemy===actor.enemy))return;
    if(effect.kind==='replayHit'&&(!ctx.hitIndex||ctx.replayingHit||ctx.hitRepeat||effect.replayHitMode==='allTargets'&&ctx.groupReplayUsed))return;
    if(effect.kind==='amplifyHit'&&(!ctx.hitAmplifiers||ctx.replayingHit))return;
    if(['damageFloor','mindDamageFloor'].includes(effect.kind)&&
      (when!=='beforeDamage'||u!==actor||!gamePendingDamageMatches(effect,ctx.combatEvent)))return;
    if(effect.kind==='damageStasis'&&(when!=='lethalHealthDamage'||u!==actor||!ctx.combatEvent))return;
    if(effect.kind==='adjustStackGrant'&&(when!=='beforeStackGrant'||!ctx.combatEvent))return;
    if(damageFilterTimings.includes(when)&&!gamePendingDamageMatches(effect,ctx.combatEvent))return;
    if(when==='keywordActivated'&&(!ctx.combatEvent||effect.pendingKeyword&&effect.pendingKeyword!==ctx.combatEvent.keyword))return;
    if((powerAdjustment||cardPropertyChange)&&effect.powerMode==='action'){
      const action=ctx.powerAction||ctx;
      if(action.actor!==u||action.card.passive||action.rolledPowerAdjustments)return;
    }
  }
  if(!gameEffectCondition(b,ctx,u,effect,target,effect.when))return;
  const limit=effect.limit;
  const key=limit?card.id+':'+(effect.limitGroup?'group:'+effect.limitGroup+':'+limit.period:card.effects.indexOf(sourceEffect.flowSource||sourceEffect)):null;
  const period=limit?.period==='turn'?b.round:0;
  const usage=key?actor.effectUsage?.[key]:null;
  const count=usage?.period===period?usage.count:0;
  // A group activation spends one use while its effect is applied to each eligible recipient.
  const charge=key&&!applied?.size&&!(effect.limitGroup&&ctx.chargedLimitGroups?.has(key));
  if(charge&&count>=limit.count)return;
  if((scheduling&&when==='use'&&effect.to==='self')||(['battleStart','turnStart','turnEnd','attackEnd','unopposed','roll'].includes(when)&&effect.to==='self'&&effect.kind!=='hitLeech')||effect.to==='self'&&['extraAction','dodge','trueStrike','stackWard','rerollLow',...bossDamageModifiers].includes(effect.kind)||copyEffects.includes(effect.kind)||discardCosts.includes(effect.kind)||resourceCosts.includes(effect.kind)||teamEffects.includes(effect.kind)||
    effect.to==='self'&&['hearDemon','refuseDemon','shedShell','awakenBody','inscribeMeaning'].includes(effect.kind)||effect.kind==='critSpend'&&effect.to==='self'&&when==='use'||effect.scaleResource&&effect.to==='self'||!['amplifyHit','hitLeech'].includes(effect.kind)&&effect.to==='self'&&(['hit','damage','wall'].includes(when)||when==='consume'&&!['perStack','consumeHeal','shieldPerStack'].includes(effect.kind))){
    if(ctx.once.has(sourceEffect))return;
    ctx.once.add(sourceEffect);
  }
  if(scheduling){
    if(!Number.isInteger(b.round)||b.phase==='finished')return;
    if(charge){
      (actor.effectUsage??={})[key]={period,count:count+1};
      if(effect.limitGroup)(ctx.chargedLimitGroups??=new Set()).add(key);
    }
    gameScheduleEffect(b,ctx,sourceEffect,effect.delayRounds??0,u,target,consumeGroup);
    applied?.add(u.id);
    return;
  }
  // Only numerical effects belonging to this hit use the bonuses accumulated earlier in this sequence.
  const amplifier=effect.hitIndex===ctx.hitIndex&&ctx.hitAmplifiers?.get(ctx.hitIndex);
  const amplifiable=effect.kind!=='amplifyHit'&&!unnumberedEffects.includes(effect.kind);
  const raw=effect.kind==='discard'&&effect.discardCountMode==='all'||effect.kind==='vanishCards'&&effect.vanishAll?1:effect.amountExpr?Math.trunc((effect.amountMode==='percent'||effect.mindDiscountMode==='percent'||effect.unitStatMode==='percent')&&effect.amountExpr.type==='percent'?
    effect.amountExpr.value:gameFlowValue(b,ctx,ctx.actionPreparation||effect.kind==='saveActionValue'?target||u:u,effect.amountExpr,effect.hitIndex)):effect.amount;
  const signed=signedEffects.includes(effect.kind)||ratioEffects[effect.kind]?.[1]===0;
  const maximum=scalableDamageEffects.includes(effect.kind)?maxBattleNumber:['summonUnit','splitUnit'].includes(effect.kind)?gridSize:['modifyUnitStat','healingCeiling','damageCeiling'].includes(effect.kind)?99999:effect.kind==='blockAction'?maxStatusRounds:effect.kind==='reduceActions'?maxActions:
    effect.kind==='consume'?maxCollectiveStackConsume:effect.kind==='amplifyHit'?300:effect.kind==='triggerKeyword'?(effect.amountExpr&&effect.keywordTriggerSpend>0&&!b.forcedKeywordChain?maxStatusStacks:maxKeywordTriggers):effect.amountExpr?999:Infinity;
  const value=bounded(raw,signed?-maximum:0,maximum);
  if(!value&&!['adjustStackGrant','healingCeiling','damageCeiling','modifyUnitStat'].includes(effect.kind))return;
  const magnitude=amplifier&&amplifiable?
    Math.sign(value)*(Math.floor(Math.abs(value)*(100+amplifier.percent)/100)+amplifier.fixed):value;
  const multiplier=effect.kind==='discard'&&effect.discardCountMode==='all'?1:effect.scaleCost?gamePayScaleCost(b,ctx,effect,sourceEffect):effect.scaleDiscard?ctx.discarded:
    effect.scaleResource==='health'?ctx.paidHealth:effect.scaleResource==='mind'?ctx.paidMind:1;
  const stackScale=effect.scaleStack==='count'?(actor.stacks[card.name]||0):1;
  const amount=safeBattleNumber(magnitude*multiplier*stackScale),tag=effect.tag;
  if(!amount&&!['adjustStackGrant','healingCeiling','damageCeiling','modifyUnitStat'].includes(effect.kind))return;
  const limitedIncoming=effect.kind==='incomingDamage'&&effect.incomingMode==='limited';
  const converted=(effect.kind==='amplifyHit'||(powerAdjustment||unitEffectKinds.includes(effect.kind)||stagedPowerEffects.includes(effect.kind)||limitedIncoming)&&!effect.ratioBasis)?amount:gameRatioAmount(ctx,effect,u,amount);
  const mindDiscount=effect.kind==='mindCost'&&converted>0?discountMindCost(u,converted,'effect',b.round):null;
  const n=mindDiscount?mindDiscount.cost:effect.kind==='healthCost'&&gameHealthBase(u,effect.healthBasis)>0?Math.max(1,converted):converted;
  const ratioModifier=effect.amountMode==='percent'&&!effect.ratioBasis&&['power','focus','weaken','outgoingDamage','incomingDamage'].includes(effect.kind);
  if(!n&&!mindDiscount&&!ratioModifier&&!['adjustStackGrant','healingCeiling','damageCeiling','modifyUnitStat'].includes(effect.kind))return;
  const selectsCard=effect.kind==='autoPlayCard'||effect.kind==='changeCardTags';
  const onceOnUse=when==='use'&&effect.to==='self'&&(selectsCard||effect.kind==='transferCards'||powerAdjustment||cardPropertyChange||['spendActions','mindCostDiscount','focusedAreaDamage','vanishCards'].includes(effect.kind)||effect.condition==='payActions');
  if(onceOnUse&&ctx.once.has(sourceEffect))return;
  const manualChoice=card===ctx.card?ctx.tagSelections?.[card.effects.indexOf(sourceEffect.flowSource||sourceEffect)]:null;
  const selection=selectsCard?gameSelectCardInstance(b,ctx,u,effect,manualChoice):null;
  if(selectsCard&&!selection)return;
  const auto=effect.kind==='autoPlayCard'?gameAutomaticPlan(b,ctx,u,selection,effect,target):null;
  if(effect.kind==='autoPlayCard'&&!auto)return;
  const transfer=effect.kind==='transferCards'?gamePlanCardTransfer(b,ctx,u,target,effect,n):null;
  if(effect.kind==='transferCards'&&!transfer)return;
  const conditionCost=effect.condition==='payActions'?(effect.threshold??1):0;
  const separateCost=effect.kind==='spendActions'?n:0;
  const ownerCost=auto?.payer===u?auto.cost:0;
  if(conditionCost+separateCost+ownerCost>gameActionsLeft(u))return;
  if(auto&&auto.cost>gameActionsLeft(auto.payer))return;
  if(charge){
    if(effect.kind==='healthCost'&&(!gameAlive(u)||u.hp<=n))return;
    if(effect.kind==='mindCost'&&(u.enemy||!gameAlive(u)||u.mind<n))return;
    if(discardCosts.includes(effect.kind)&&(!u.hand.length||effect.kind==='discardExactCost'&&u.hand.length<n))return;
    (actor.effectUsage??={})[key]={period,count:count+1};
    if(effect.limitGroup)(ctx.chargedLimitGroups??=new Set()).add(key);
  }
  if(onceOnUse)ctx.once.add(sourceEffect);
  gameSpendActions(b,u,conditionCost+separateCost);
  if(card.passive&&!ctx.passiveLogged){
    gameLog(b,actor.name+' · '+(card.stackCount?'중첩':'패시브')+' 「'+card.name+'」 발동');
    if(!card.stackCount)gamePassiveVisual(b,actor,card.name);
    ctx.passiveLogged=true;
  }
  applied?.add(u.id);
  if(!n&&!mindDiscount&&!['adjustStackGrant','healingCeiling','damageCeiling','modifyUnitStat'].includes(effect.kind))return;
  if(singleTotal)(ctx.totalDamageUsed??=new Set()).add(sourceEffect);
    if(cardPropertyChange){
      const patch={...effect.cardPatch};
      if(patch.coefficients)patch.coefficients=patch.coefficients.map(({rateExpr,...row})=>rateExpr?
        {...row,rate:bounded(rateExpr.type==='percent'?rateExpr.value:gameFlowValue(b,ctx,u,rateExpr),-10000,10000)}:row);
      if(patch.range?.mode==='add')patch.range={...patch.range,delta:effect.cardRangeDelta};
      if(patch.splash?.mode==='add')patch.splash={...patch.splash,delta:effect.cardSplashDelta};
      const adjustment={patch,role:effect.powerCardRole,scope:effect.cardChangeScope,
        cardId:effect.selectedCardId,cardTag:effect.selectedCardTag};
      if(effect.powerMode==='action'){
        const action=ctx.powerAction||ctx;
        const rule={...adjustment,start:b.round,through:null};
        action.card=projectBattleCard(action.card,[rule],b.round,action.autoPlayed?'automatic':'planned').card;
        ctx.once.add(sourceEffect);
      }else gameStoreActionAdjustment(b,ctx,u,effect,sourceEffect,'cardAdjustments',adjustment);
      return;
    }
    if(powerAdjustment){
      if(effect.powerMode==='action')ctx.once.add(sourceEffect);
      gameGrantPowerAdjustment(b,ctx,u,effect,sourceEffect,n);
      return;
    }
    if(stagedPowerEffects.includes(effect.kind)){
      ctx.once.add(sourceEffect);
      const key=effect.kind+(effect.amountMode==='percent'&&!effect.ratioBasis?'Percent':'');
      const action=ctx.powerAction||ctx;
      if(action.rolledPowerAdjustments){
        const stages=(u.nextPowerStages??={});
        stages[key]=(stages[key]||0)+n;
      }else action[key]=(action[key]||0)+n;
      return;
    }
    const origin=card.stackCount?{kind:'stack',keyword:card.name,ongoing:['turnStart','turnEnd'].includes(when),
      sources:gameStackRuns(actor,card.name).map(run=>({dealer:run.dealer,amount:run.count*run.power})),
      bleeding:card.name==='출혈'}:
      {kind:card.passive?'passive':'card',actionCard:ctx.actionCard||card};
    const shieldKey=effect.shieldKey||actor.id+':'+card.id+'#'+(ctx.scheduledEffectIndex??card.effects.indexOf(sourceEffect.flowSource||sourceEffect));
    const gainShield=(unit,amount,temporary=false)=>gameGainShield(b,unit,amount,effect,shieldKey,temporary);
    const scaleKeywordDamage=amount=>Math.floor(amount*(ctx.keywordDamagePercent??100)/100);
    origin.proportional=effect.amountMode==='percent'||effect.kind==='percent';
    const damage=(amount,piercing=false,fixed=false)=>gameDamage(b,u,scaleKeywordDamage(amount),
      origin.bleeding?b.units[origin.sources[0]?.dealer]||actor:actor,piercing,!!effect.countsAsAttack,fixed,origin);
    if(effect.kind.startsWith('encounter:')){
      gameEncounterBlock(b,ctx,u,effect);
      return;
    }
    if(effect.repeatWhen&&!ctx.repeatingEffect){
      (actor.repeatedEffects??=[]).push({target:u.id,cardId:card.id,cardName:card.name,
        effect:{...effect,flow:undefined,to:'target',when:effect.repeatWhen,hitIndex:0,repeatWhen:undefined},
        start:b.round+1,through:effect.repeatRounds?b.round+effect.repeatRounds:null,uses:effect.repeatUses||null});
    }
    switch(effect.kind) {
      case 'battleMusicCue':
        if(!ctx.musicApplied?.has(sourceEffect)){
          (ctx.musicApplied??=new Set()).add(sourceEffect);
          gameApplyMusicCue(b,ctx,effect);
        }
        break;
      case 'summonUnit': {
        const summons=gameSummonUnits(b,actor,u,effect,n);
        if(summons.length)gameLog(b,actor.name+' · '+effect.unitName+' '+summons.length+'기 소환');
        break;
      }
      case 'splitUnit': gameSplitUnit(b,ctx,u,effect,n);break;
      case 'suspendUnit': gameSuspendUnit(b,u,effect.unitClock,effect.unitRounds,effect.unitTag,actor);break;
      case 'returnUnit': {
        const excluded=Object.values(b.units).filter(unit=>unit.excluded&&
          (effect.unitTag?unit.excluded.tag===effect.unitTag:unit.excluded.owner===actor.id)&&
          !Object.values(b.splitGroups||{}).some(group=>group.target===unit.id));
        for(const unit of excluded.slice(0,n))gameReturnUnit(b,unit);
        break;
      }
      case 'modifyUnitStat':
        if(Object.hasOwn(currentUnitStats,effect.unitStat)){gameChangeCurrentStat(b,u,actor,ctx.actionCard||card,effect,n);break;}
        if(ctx.heldStatRules){
          ctx.heldStatRules.push({kind:effect.kind,stat:effect.unitStat,mode:effect.unitStatMode,amount:n,held:true,through:null,uses:null});
          break;
        }
        gameUnitRule(b,u,ctx,{...effect,unitRuleIndex:card.effects.indexOf(sourceEffect.flowSource||sourceEffect)},{stat:effect.unitStat,mode:effect.unitStatMode,amount:n});
        break;
      case 'healingCeiling':
        gameUnitRule(b,u,ctx,{...effect,unitRuleIndex:card.effects.indexOf(sourceEffect.flowSource||sourceEffect)},{mode:effect.unitHealCeiling,amount:n,percent:effect.amountMode==='percent'});
        break;
      case 'damageCeiling':
        gameUnitRule(b,u,ctx,{...effect,unitRuleIndex:card.effects.indexOf(sourceEffect.flowSource||sourceEffect)},{amount:n,percent:effect.amountMode==='percent',direction:effect.unitDamageDirection,
          resource:effect.unitDamageResource,filter:effect.unitDamageFilter,overflow:effect.unitOverflow,tag:effect.unitTag});
        break;
      case 'attackAllies':
      case 'attackDefense':
      case 'attackDamage': {
        const action=ctx.powerAction||ctx;
        if(action.actor!==u||action.card.passive||action.card.role==='defense')break;
        const card={...action.card};
        const option=effect.attackOption;
        if(effect.kind==='attackDefense')card.suppressDefense=option==='on';
        if(effect.kind==='attackDamage')card.noAttackDamage=option==='off'?undefined:option;
        if(effect.kind==='attackAllies'&&card.target!=='self'&&card.role!=='guard'&&!card.targetFaction){
          card.allyAttack=card.targetSide=option==='off'?undefined:option;
        }
        action.card=card;
        break;
      }
      case 'autoPlayCard': gameActivateAutomaticCard(b,u,selection,auto);break;
      case 'changeCardTags': gameChangeCardTags(u,selection,effect);break;
      case 'vanishCards': gameVanishCards(b,ctx,u,effect,n);break;
      case 'transferCards': gameTransferSelectedCards(b,transfer,effect);break;
      case 'speedMod':
      case 'allDamageBonus': {
        const key=effect.kind+(effect.kind==='speedMod'&&effect.amountMode==='percent'?'Percent':'');
        const modifiers=(u.eventCombatModifiers??={});
        modifiers[key]=(modifiers[key]||0)+n;
        break;
      }
      case 'spendActions': break;
      case 'mindCostDiscount': {
        const key=actor.id+':'+card.id+':'+card.effects.indexOf(sourceEffect.flowSource||sourceEffect);
        const rules=(u.mindCostDiscounts??=[]);
        const index=rules.findIndex(rule=>rule.key===key);
        const rule={key,mode:effect.mindDiscountMode,scope:effect.mindDiscountScope,amount:Math.min(100,n),
          through:effect.discountRounds?b.round+effect.discountRounds-1:null,remaining:effect.discountUses||null};
        if(index<0)rules.push(rule);else rules[index]=rule;
        gameLog(b,u.name+' · 정신력 비용 감소 '+rule.amount+(rule.mode==='percent'?'%':''));
        break;
      }
      case 'shieldConversion':
      case 'lifeSteal': {
        const key=actor.id+':'+card.id+':'+card.effects.indexOf(sourceEffect.flowSource||sourceEffect);
        const through=gameRenewThrough(b.round,u.lifeSteal?.[key]?.through,effect.duration,effect);
        if(through===undefined)break;
        (u.lifeSteal??={})[key]={dealer:u.id,owner:actor.id,damage:effect.leechDamage,
          heal:effect.leechHeal,victim:effect.leechVictim,amount:n,mode:effect.amountMode,
          resource:effect.leechResource,basis:effect.leechBasis,shield:effect.leechShield,recovery:effect.leechRecovery,
          shieldConversion:effect.kind==='shieldConversion',victimName:effect.leechVictimName,
          ...(effect.leechVictim==='selected'?{victimIds:[...new Set([...ctx.targets,target].filter(Boolean).map(unit=>unit.id))]}:{}),
          formula:effect.leechFormula,cap:effect.healCap,capMode:effect.capMode,mindAmount:effect.mindAmount,
          mindMode:effect.mindMode,mindCap:effect.mindCap,mindCapMode:effect.mindCapMode,
          through};
        break;
      }
      case 'replaceCard': ctx.replaced=true; break;
      case 'markCard':
      case 'clearCardMark': gameUpdateCardMark(b,ctx,u,n,effect);break;
      case 'blockAction':
        {
          if(effect.durationPolicy==='ignore'&&(u.blockedRounds||u.nextBlockedRounds))break;
          const remaining=u.nextBlockedRounds??Math.max(0,(u.blockedRounds||0)-1);
          const start=b.round+1;
          const through=gameRenewThrough(start,remaining?start+remaining-1:undefined,n,effect,'longest');
          if(through===undefined)break;
          u.nextBlockedRounds=through-start+1;
          if(!remaining&&!u.blockedRounds){
                    if(actor.enemy!==u.enemy&&gameAlive(u))gamePassiveEvent(b,actor,'enemyStopped',u);
          }
          gameLog(b,u.name+' · 다음 '+u.nextBlockedRounds+'라운드 행동 불가');
        }
        break;
      case 'unblockAction':
        if(u.blockedRounds||u.nextBlockedRounds){
          delete u.blockedRounds;delete u.nextBlockedRounds;
          gamePassiveEvent(b,u,'actionRestored',actor);
          gameLog(b,u.name+' · 행동 불가 해제');
        }
        break;
      case 'clearActionPenalty':
      case 'clearActionBonus':
      case 'purgeDefense':
      case 'purgeOffense':
        for(const key of gameBuffPurges[effect.kind])delete u[key];
        if(effect.kind==='purgeDefense'){u.shield=u.reduce=0;u.shieldSlots=[];delete u.queuedShields;}
        if(effect.kind==='purgeOffense')for(const name of ['집중','강타'])gameWriteStacks(u,name,[]);
        gameLog(b,u.name+' · '+effects[effect.kind]);
        break;
      case 'clearRoot':
        if(u.rooted)u.move=bounded((u.combat?.movement??2)+u.nextMove+(gameHeldModifiers(b,u,null).moveMod||0),0,7);
        u.rooted=false;u.rootNext=false;
        break;
      case 'collapseResist':
        if(!u.enemy)u.collapseResist=Math.min(99,(u.collapseResist||0)+n);
        break;
      case 'clearCollapse':
        if(u.collapsed&&gameActive(b)){
          gameLog(b,u.name+' · 붕괴는 열차 복귀 전에는 풀리지 않습니다.');
          break;
        }
        if(!u.enemy&&(u.collapsed||u.zero)){
          u.collapsed=false;
          const priorMind=u.mind;
          u.mind=Math.max(priorMind,Math.min(n,100));
          gameRecordRecovery(b,u,'mind',u.mind-priorMind);
          gameClearCrisis(b,u);
          gamePose(b,u,'shift');
          gameLog(b,u.name+' · 붕괴 해제');
        }
        break;
      case 'clearAwakening':
        if(u.awakening){
          u.awakening=false;
          gamePose(b,u,'shift');
          gameLog(b,u.name+' · 각성 해제');
        }
        break;
      case 'clearTemptation':
        u.temptation=Math.max(0,(u.temptation||0)-n);
        break;
      case 'collapseImmune':
      case 'mindGuard':
      case 'mindRecoveryCut':
      case 'mindRegen':
      case 'mindBurn':
        if(!u.enemy){
          const statuses=u.mindStatuses??={};
          const through=gameRenewThrough(b.round,statuses[effect.kind]?.through,effect.duration,effect);
          if(through===undefined)break;
          statuses[effect.kind]={amount:Math.min(n,100),through,
            ...(effect.kind==='mindBurn'?{dealer:actor.id,origin}: {})};
        }
        break;
      case 'clearMindBuffs':
      case 'clearMindDebuffs':
      case 'purgeRegen':
        for(const key of gameMentalPurges[effect.kind])if(u.mindStatuses)delete u.mindStatuses[key];
        if(effect.kind==='clearMindBuffs')delete u.collapseResist;
        if(effect.kind==='purgeRegen')u.regen=0;
        gameLog(b,u.name+' · '+effects[effect.kind]);
        break;
      case 'reduceActions':
        u.nextActionPenalty=Math.min(maxActions,(u.nextActionPenalty||0)+n);
        gameLog(b,u.name+' · 다음 턴 행동량 −'+n);
        break;
      case 'extraAction': if(!u.enemy)u.nextActions=Math.min(maxActions-1,(u.nextActions||0)+n); break;
      case 'dodge': u.dodge=Math.min(99,(u.dodge||0)+n); break;
      case 'trueStrike': u.trueStrike=Math.min(99,(u.trueStrike||0)+n); break;
      case 'healCut': {
        const amount=Math.min(100,n);
        const cuts=u.healCuts??=[];
        const explicit=effect.durationPolicy&&effect.durationPolicy!=='default';
        const active=explicit?cuts.reduce((longest,entry)=>!longest||entry.through>longest.through?entry:longest,null):
          cuts.find(entry=>entry.amount===amount);
        const through=gameRenewThrough(b.round,active?.through,effect.duration??2,effect,'longest');
        if(through===undefined)break;
        if(active)Object.assign(active,{amount,through});
        else cuts.push({amount,through});
        break;
      }
      case 'stackWard': {
        const ward=u.stackWard??={};
        ward[tag]=Math.min(maxStatusStacks,(ward[tag]||0)+n);
        break;
      }
      case 'rerollLow': u.lowRerolls=Math.min(96,(u.lowRerolls||0)+n); break;
      case 'fixDice':
        u.diceLock={face:bounded(n,1,100),uses:effect.diceLockUses||null,
          through:effect.diceLockRounds?b.round+effect.diceLockRounds-1:null};
        break;
      case 'hitLeech': gameSupportHeal(b,ctx,u,Math.floor(ctx.base*n/100)); break;
      case 'hearDemon':
        if(u!==actor||u.enemy||!gameAlive(u)||u.awakening)break;
        u.temptation=Math.min(999,(u.temptation||0)+n);
        if(!u.mind)gameStartCollapse(b,u);
        ctx.mod+=effect.powerGain??4;
        gameLog(b,u.name+' · 심마의 제안 수락 (유혹 '+u.temptation+')');
        break;
      case 'refuseDemon': {
        const cleared=Math.min(u.temptation||0,n);
        if(!cleared||u.enemy||!gameAlive(u))break;
        u.temptation-=cleared;
        gameMental(b,u,cleared*(effect.perStack??3));
        gameLog(b,u.name+' · 심마 거절 (유혹 '+cleared+' 감소)');
        break;
      }
      case 'shedShell':
        if(u===actor&&u.zero==='crisis'&&ctx.clashDifference>0)u.crisisRecoveryBonus=Math.min(75,(u.crisisRecoveryBonus||0)+n);
        break;
      case 'awakenBody':
      case 'inscribeMeaning': {
        if(u.enemy||!gameAlive(u)||!u.awakening)break;
        const benefit=effect.perStack?effect.amount*effect.perStack:n;
        if(effect.kind==='awakenBody')gameHeal(b,u,benefit);
        else u.clashMemory=Math.min(999,(u.clashMemory||0)+benefit);
        break;
      }
      case 'critChance': u.critChance=bounded((u.critChance||0)+n,-100,100);break;
      case 'critCharges': u.critCharges=Math.min(999,(u.critCharges||0)+n);break;
      case 'critStacks': u.critStacks=Math.min(999,(u.critStacks||0)+n);break;
      case 'critSpend':
      case 'critRemove': {
        const spent=Math.min(u.critStacks||0,n);
        u.critStacks=(u.critStacks||0)-spent;
        if(effect.kind==='critSpend')ctx.critSpent=(ctx.critSpent||0)+spent;
        if(spent)gameLog(b,u.name+' · 치명타 중첩 '+spent+(effect.kind==='critSpend'?' 소모':' 제거'));
        break;
      }
      case 'critMultiplier': u.critMultiplier=bounded((u.critMultiplier||0)+n,-50,850);break;
      case 'critPerSpent':
        if(ctx.critical&&ctx.critSpent)damage(n*ctx.critSpent);
        break;
      case 'healthCost':
        if(gameAlive(u)&&u.hp>n){
          u.hp-=n;
          ctx.paidHealth=n;
          gameLog(b,u.name+' · 대가로 체력 '+n+' 지불');
        }else gameLog(b,u.name+' · 체력 대가 미지불');
        break;
      case 'mindCost':
        if(!u.enemy&&gameAlive(u)&&u.mind>=n){
          gameConsumeMindDiscount(u,mindDiscount.applied);
          if(n)gameMental(b,u,-n,true);
          ctx.paidMind=n;
          ctx.mindPaymentSucceeded=true;
          gameLog(b,u.name+' · 대가로 정신력 '+n+' 지불'+(converted>n?' ('+(converted-n)+' 감소)':''));
        }else gameLog(b,u.name+' · 정신력 대가 미지불');
        break;
      case 'rallyHeal':
      case 'rallyShield':
        for(const ally of Object.values(b.units)){
          if(ally===actor||ally.enemy!==actor.enemy||!gameAlive(ally))continue;
          const benefit=effect.amountMode==='percent'?Math.floor(gameHealthBase(ally,effect.healthBasis)*n/100):n;
          if(effect.kind==='rallyHeal')gameSupportHeal(b,ctx,ally,benefit);
          else gainShield(ally,benefit);
        }
        break;
      case 'focusClash': u.clashMemory=Math.min(999,(u.clashMemory||0)+n);break;
      case 'clashStreak':
        if(when==='clash')ctx.mod+=Math.min(effect.winLimit??5,u.clashStreak||0)*n;
        break;
      case 'shareCopy': {
        if(u===actor||u.enemy!==actor.enemy||u.enemy||!gameAlive(u))break;
        const count=Math.min(n,12-u.hand.length);
        if(count<=0)break;
        gameTeachCard(actor,u,card);
        gamePlaceCards(b,u,'hand',Array(count).fill(card.id));
        gameLog(b,u.name+' · '+card.name+' 사본 '+count+'장 받음');
        break;
      }
      case 'hastenStrike':
        for(const strike of u.delayedStrike||[])strike.round=Math.max(b.round,strike.round-n);
        break;
      case 'preserveMove': u.nextMove=Math.min(7,u.nextMove+Math.min(n,u.move));break;
      case 'spareShield': {
        if(u.enemy||!gameAlive(u))break;
        const rate=effect.conversion??100;
        const spend=Math.min(u.shield,n,Math.ceil((100-u.mind)*100/rate));
        if(Math.floor(spend*rate/100)>0)gameMental(b,u,Math.floor(gameRemoveShield(u,spend)*rate/100));
        break;
      }
      case 'revealDistance': ctx.mod+=ctx.moved*n;break;
      case 'lastStand': {
        const key=effect.amountMode==='fixed'?'incomingDamage':'incomingDamagePercent';
        if(!u.hand.length)u[key]=(u[key]||0)-n;
        break;
      }
      case 'outgoingShieldDamage':
      case 'bossOutgoingDamage':
      case 'bossIncomingDamage': {
        const key=effect.kind+(effect.amountMode==='percent'&&!effect.ratioBasis?'Percent':'');
        u[key]=(u[key]||0)+n;
        break;
      }
      case 'outgoingDamage':
      case 'incomingDamage':
        if(limitedIncoming)(u.incomingModifiers??=[]).push({mode:effect.amountMode==='percent'&&!effect.ratioBasis?'percent':'fixed',
          amount:n,trigger:effect.incomingTrigger,remaining:effect.incomingUses||null,
          through:effect.incomingRounds?b.round+effect.incomingRounds-1:null});
        else u[effect.kind]=(u[effect.kind]||0)+n;
        break;
      case 'doubleEdge': {
        const suffix=effect.amountMode==='fixed'?'':'Percent';
        for(const key of ['outgoingDamage'+suffix,'incomingDamage'+suffix])u[key]=(u[key]||0)+n;
        break;
      }
      case 'damageDebt':
        (u.deferrals??=[]).push({amount:n,mode:effect.amountMode||'percent',rounds:effect.deferRounds||1});
        break;
      case 'eraseDebt':
      case 'debtShield': {
        let remaining=n;
        for(const entry of u.damageDebt||[]){
          const amount=Math.min(remaining,entry.amount);
          entry.amount-=amount;
          remaining-=amount;
          if(!remaining)break;
        }
        if(u.damageDebt)u.damageDebt=u.damageDebt.filter(entry=>entry.amount>0);
        if(effect.kind==='debtShield')gainShield(u,Math.floor((n-remaining)*(effect.conversion??100)/100));
        break;
      }
      case 'delayedStrike':
        if(u!==actor&&u.enemy!==actor.enemy&&gameAlive(u)){
          (u.delayedStrike??=[]).push({round:b.round+(effect.delayRounds??1),amount:n,source:actor.id,kind:origin.kind});
          gameLog(b,u.name+' · 지연 타격 '+n+' 예약');
        }
        break;
      case 'positionAnchor':
        if(gameAlive(u)){u.positionAnchor=u.pos;u.anchorRound=b.round+(effect.delayRounds??1);}
        break;
      case 'clashMemory':
        if(ctx.clashDifference)u.clashMemory=Math.min(999,(u.clashMemory||0)+Math.min(n,Math.abs(ctx.clashDifference)));
        break;
      case 'afterimage':
        if(ctx.moved>=(effect.minMove??1))u.afterimage=Math.min(999,(u.afterimage||0)+n);
        break;
      case 'overloadEcho':
        if(u.lastCardRound===b.round-1&&u.lastCardRole==='overload')ctx.mod+=n;
        break;
      case 'emptyHandReload':
        if(!u.enemy&&!u.hand.length)gamePlaceCards(b,u,'hand',u.grave.splice(-Math.min(n,12)),false,undefined,'grave');
        break;
      case 'barrierBurst': u.barrierBurst=safeBattleNumber((u.barrierBurst||0)+n);break;
      case 'shieldBreakDraw': if(ctx.brokeShield&&!u.enemy)gameDraw(u,n,b);break;
      case 'riposte': if(ctx.clashDifference===0&&u.enemy!==actor.enemy)damage(n);break;
      case 'shieldPower': ctx.mod+=Math.floor(u.shield*n/100);break;
      case 'gravePower': ctx.mod+=u.grave.length*n;break;
      case 'shieldGift': if(u!==actor)gainShield(u,gameRemoveShield(actor,Math.min(n,999-u.shield)));break;
      case 'allyHeal': gameSupportHeal(b,ctx,u,n);break;
      case 'lethalGuard': u.lethalGuard=Math.max(u.lethalGuard||0,n);break;
      case 'recoverMindFloor': gameMental(b,u,Math.max(0,n-u.mind));break;
      case 'purgePoison': gameRemovePoison(u,n);break;
      case 'detonatePoison': {
        const consumed=gameRemovePoison(u,n);
        if(consumed){damage(Math.floor(consumed*(effect.conversion??200)/100));}
        break;
      }
      case 'lateDraw': u.lateDraw=Math.min(12,(u.lateDraw||0)+n);break;
      case 'recycleExile': gamePlaceCards(b,u,'deck',u.exile.splice(-n),true,undefined,'exile');break;
      case 'graveToShield': {
        const cards=u.grave.splice(-n);
        gamePlaceCards(b,u,'exile',cards,false,undefined,'grave');
        gainShield(u,(effect.perCard??2)*cards.length);
        break;
      }
      case 'draw': if(!u.enemy)gameDraw(u,n,b); break;
      case 'discardAllCost':
      case 'discardExactCost': {
        const count=effect.kind==='discardAllCost'?u.hand.length:n;
        if(count&&count<=u.hand.length){
          gamePlaceCards(b,u,'grave',gameSpliceHand(u,0,count),false,undefined,'hand');
          ctx.discarded=count;
          gameLog(b,u.name+' · 대가로 손패 '+count+'장 버림');
        }else gameLog(b,u.name+' · 손패 버리기 대가 미지불');
        break;
      }
      case 'giveCard': {
        if(u.enemy||!gameAlive(u))break;
        const given=grantedCard;
        const count=Math.min(n,gameCardSpace(u,given));
        if(count<=0)break;
        gameTeachCard(actor,u,given);
        gamePlaceCards(b,u,'hand',Array(count).fill(given.id));
        gameLog(b,u.name+' · '+given.name+' '+count+'장 획득');
        break;
      }
      case 'copySelf':
      case 'copyFixed':
      case 'copyChosen': {
        const id=effect.kind==='copySelf'?card.id:effect.kind==='copyFixed'?effect.copyId:ctx.copyId;
        const count=Math.min(n,gameCardSpace(u,u.library[id]));
        if(!u.enemy&&count>0){
          gamePlaceCards(b,u,'hand',Array(count).fill(id));
          gameLog(b,u.name+' · '+u.library[id].name+' 복제 '+count+'장');
        }
        break;
      }
      case 'discard': gamePlaceCards(b,u,'grave',gameDiscardByEffect(u,effect,n),false,undefined,'hand'); break;
      case 'recover': {const count=Math.min(n,12-u.hand.length,u.grave.length);if(count>0)gamePlaceCards(b,u,'hand',u.grave.splice(-count),false,undefined,'grave');break;}
      case 'return': ctx.destination='hand'; break;
      case 'exile': ctx.destination='exile'; break;
      case 'replay': ctx.replay=true; break;
      case 'replayHit':
        if(effect.replayHitMode==='allTargets'&&card.hitTargets)ctx.groupHitRepeat=true;
        else ctx.hitRepeat=true;
        break;
      case 'hitUnstoppable': {
        const indices=ctx.unstoppableHits??=new Set();
        for(const index of effect.selectedHit?[effect.selectedHit]:cardHitPowers(card).map((_,i)=>i+1))indices.add(index);
        break;
      }
      case 'breakHit': {
        const broken=ctx.brokenHits??=new Set();
        const index=effect.selectedHit||cardHitPowers(card).findIndex((_,i)=>!broken.has(i+1))+1;
        if(index&&!broken.has(index)&&index<=cardHitPowers(card).length){
          broken.add(index);
          gameLog(b,u.name+' · '+index+'타 파괴');
        }
        break;
      }
      case 'hitDiceBonus': ctx.hitDiceBonus=(ctx.hitDiceBonus||0)+n;break;
      case 'hitClashBonus': ctx.hitClashBonus=(ctx.hitClashBonus||0)+n;break;
      case 'hitDamageBonus': ctx.hitDamageBonus=(ctx.hitDamageBonus||0)+n;break;
      case 'saveActionValue': ctx.actionValue=effect.actionValueMode==='set'?n:(ctx.actionValue||0)+n;break;
      case 'replaceGrantedCard': {
        const entry=ctx.zoneEvent;
        const replacement=u.library[effect.replacementId];
        if(!entry||entry.replaced||entry.unit!==u||!replacement)break;
        const position=u.hand.indexOf(entry.card.id);
        if(position<0)break;
        entry.replaced=true;
        if(!u.enemy&&cardUsesAuxiliaryHand(replacement)){
          gameSpliceHand(u,position,1);
          gamePlaceCards(b,u,'hand',[replacement.id],false,undefined,'hand');
        }else{
          u.hand[position]=replacement.id;
          gameCardZoneEvents(b,u,[replacement.id],'toHand');
        }
        gameLog(b,u.name+' · '+card.name+' 대신 '+replacement.name+' 지급');
        break;
      }
      case 'amplifyHit': {
        const last=cardHitPowers(card).length;
        const next=(ctx.hitIndex||0)+1;
        const first=effect.amplifyTarget==='last'?last:effect.amplifyTarget==='number'?effect.amplifyIndex:next;
        const end=effect.amplifyTarget==='remaining'?last:first;
        const unit=effect.amountMode==='percent'?'percent':'fixed';
        for(let hit=first;hit<=end;hit++){
          const bonus=ctx.hitAmplifiers.get(hit)??{fixed:0,percent:0};
          bonus[unit]+=n;
          ctx.hitAmplifiers.set(hit,bonus);
        }
        gameLog(b,actor.name+' · '+first+(first===end?'':'~'+end)+'타 효과 +'+n+(unit==='percent'?'%':''));
        break;
      }
      case 'consumeConceptTool': gameConsumeConceptTools(b,ctx,u,effect,n);break;
      case 'killUnit':
      case 'forceKillUnit': gameKillUnit(b,u,actor,ctx.actionCard||card,effect.kind==='forceKillUnit');break;
      case 'bossDamage':
      case 'damage': damage(n); break;
      case 'percent': damage((ctx.base||0)*n/100); break;
      case 'damageFloor':
        ctx.combatEvent.damage=Math.min(ctx.combatEvent.damage,Math.max(0,u.hp-n));
        break;
      case 'mindDamageFloor':
        ctx.combatEvent.damage=Math.min(ctx.combatEvent.damage,Math.max(0,u.mind-n));
        break;
      case 'damageStasis':
        if(ctx.combatEvent.damage<u.hp)break;
        gameRestoreHealth(b,u,Math.min(u.maxHp,n)-u.hp);
        u.damageStasis={until:b.round+effect.guardRounds,source:card.id};
        ctx.combatEvent.damage=0;
        gamePassiveVisual(b,u,card.name,'guard','치명 피해 무효');
        break;
      case 'triggerKeyword':
        gameForceKeyword(b,ctx,u,effect,Math.min(n,maximum));
        break;
      case 'adjustStackGrant':
        ctx.combatEvent.power=Math.max(0,effect.powerAdjustMode==='set'?effect.powerDelta:ctx.combatEvent.power+effect.powerDelta);
        ctx.combatEvent.count=Math.max(0,effect.countAdjustMode==='set'?effect.countDelta:ctx.combatEvent.count+effect.countDelta);
        break;
      case 'heal':
        if(effect.directRestore)gameRestoreHealth(b,u,n);
        else gameSupportHeal(b,ctx,u,n);
        break;
      case 'shield': gainShield(u,n); break;
      case 'reduce': u.reduce=Math.min(999,u.reduce+n); break;
      case 'power': ctx.mod+=n; break;
      case 'movement': if(u.rooted)break;u.move=Math.min(7,u.move+n); if(u===actor&&ctx.goal!==undefined)u.move-=gameMove(b,u,ctx.goal,u.move); break;
      case 'nextMove': u.nextMove=Math.min(7,u.nextMove+n); break;
      case 'move': gameInstantMove(b,actor,u,target,effect,n); break;
      case 'push':
      case 'pull': {
        if(actor.id===u.id||!gameAlive(u))break;
        const basis=effect.displacementOrigin;
        const center=basis==='area'
          ?(ctx.card.splash?ctx.targetTile??ctx.splashOrigin?.pos??ctx.targets?.[0]?.pos:null)
          :actor.pos;
        const vector=basis==='direction'?instantMoveVectors[effect.displacementDirection]:null;
        if(!vector&&(!gridValid(center)||basis==='area'&&center===u.pos))break;
        for(let i=0;i<n;i++){
          if(gameForcedMoveBlocked(b,u))break;
          if(basis==='area'&&center===u.pos)break;
          const {x,y}=gridPoint(u.pos);
          const dest=vector?gridIndex(x+vector[0],y+vector[1]):gridDisplacement(center,u.pos,effect.kind==='pull');
          if(!gridValid(dest)||b.walls.includes(dest)){
            if(ctx.hitResult?.target===u)ctx.hitResult.wall=true;
            gameLog(b,u.name+' 벽 충돌');
            gameTriggers(b,ctx,'wall',u,depth+1);
            break;
          }
          if(!gamePosition(b,u,dest))break;
          if(gameIsRail(b)&&ctx.card.effects.some(row=>row.kind==='encounter:railAim'))(ctx.displacedTargets??=new Set()).add(u.id);
        }
        break;
      }
      case 'transferApplierStack': {
        const power=effect.axisPower||0,count=effect.axisCount||0;
        if(!power&&!count||stackPotency(applier,tag)<power||(applier.stacks[tag]||0)<count)break;
        const beforePower=stackPotency(u,tag),beforeCount=u.stacks[tag]||0;
        const trait=applier.stackDefinitions?.[tag]||applier.stackTraits?.[tag]||gameConceptTraits[tag];
        gameGrantStacks(b,u,{kind:effect.kind,tag,stackAxes:true,axisCount:count,axisPower:power},1,
          trait,undefined,applier.id,{actor:applier,kind:'keyword',keyword:card.name});
        const movedPower=Math.min(power,Math.max(0,stackPotency(u,tag)-beforePower));
        const movedCount=Math.min(count,Math.max(0,(u.stacks[tag]||0)-beforeCount));
        if(!movedPower&&!movedCount)break;
        const remainingCount=Math.max(0,(applier.stacks[tag]||0)-movedCount);
        if(movedCount&&!remainingCount)gameWriteStacks(applier,tag,[]);
        else gameSetStackAxes(applier,tag,remainingCount,Math.max(0,stackPotency(applier,tag)-movedPower),
          gameStackRuns(applier,tag)[0]?.dealer);
        break;
      }
      case 'stack': {
        const trait=card.concept?gameConceptTraits[tag]:actor.stackDefinitions?.[tag]??gameConceptTraits[tag]??
          (basicStacks[tag]?.effects?{...basicStacks[tag],name:tag}:undefined);
        const gained=gameGrantStacks(b,u,effect,n,trait,undefined,actor.id,ctx);
        if(gained&&card.passive&&!card.stackCount)gamePassiveVisual(b,actor,card.name,'passive',tag+' +'+gained);
        break;
      }
      case 'remove':
        if(effect.stackAxes)gameSpendStackAxes(u,tag,effect.axisCount,effect.axisPower);
        else gameTakeStacks(u,tag,n);
        break;
      case 'consume': {
        if(effect.stackAxes){
          const {used,potency}=gameSpendStackAxes(u,tag,effect.axisCount,effect.axisPower);
          if(used||potency){
            const previous=ctx.usedPotency;
            ctx.usedPotency=potency;
            gameTriggers(b,ctx,'consume',u,depth+1);
            ctx.usedPotency=previous;
          }
          break;
        }
        const budget=effect.consumeAmount==='all'?Infinity:n;
        let used=0,potency=0;
        for(const source of consumeGroup||[u]){
          const spend=Math.min(budget-used,source.stacks[tag]||0);
          if(effect.consumeAmount==='all'){
            potency+=stackPotency(source,tag);
            gameWriteStacks(source,tag,[]);
          }else potency+=gameTakeStacks(source,tag,spend);
          used+=spend;
          if(used>=budget)break;
        }
        if(used||potency){
          const previous=ctx.usedPotency;
          ctx.usedPotency=potency;
          if(consumeGroup||effect.consumeAmount==='all')gameLog(b,actor.name+' · '+tag+' '+used+' 소모 → '+u.name);
          gameTriggers(b,ctx,'consume',u,depth+1);
          ctx.usedPotency=previous;
        }
        break;
      }
      case 'perStack': if(ctx.usedPotency)damage(ctx.usedPotency*n);break;
      case 'transferDebuff': gameTransferDebuff(b,u,actor);break;
      case 'mind': gameMental(b,u,n);break;
      case 'saveDamageRecord': {
        const subject=effect.damageFrom==='target'?target:effect.damageFrom==='recipient'?u:actor;
        if(!subject)break;
        const value=gameReadDamage(b,subject,effect.damageRead);
        const records=u.damageMemories??={};
        const key='record:'+effect.damageName;
        if(!Object.hasOwn(records,key)&&Object.keys(records).length>=32)delete records[Object.keys(records)[0]];
        records[key]=safeBattleNumber(effect.damageMode==='add'?(records[key]||0)+value:
          effect.damageMode==='max'?Math.max(records[key]||0,value):value);
        gameLog(b,u.name+' · 피해 기록 '+effect.damageName+' '+records[key]);
        break;
      }
      case 'drain':
        if(effect.directMind)gameMental(b,u,-n);
        else if(origin.kind!=='stack'||!u.collapsed)gameMentalDamage(b,u,scaleKeywordDamage(n),actor,origin);
        break;
      case 'pierce':
      case 'recoil': damage(n,true);break;
      case 'focusedAreaDamage': {
        const enemies=gameEffectRecipients(b,actor,'allEnemies');
        const priority=(a,c)=>c.hp-a.hp||gameDistance(actor,a)-gameDistance(actor,c)||a.pos-c.pos;
        const focus=enemies.reduce((best,enemy)=>!best||priority(enemy,best)<0?enemy:best,null);
        const amount=scaleKeywordDamage(n);
        const total=enemies.reduce((sum,enemy)=>sum+gameDamage(b,enemy,amount,actor,true,false,true,origin),0);
        let extra=0;
        if(total>0&&gameAlive(focus)){
          gameLog(b,actor.name+' · 광역 피해 합산 '+total+' → '+focus.name);
          extra=gameDamage(b,focus,total,actor,true,false,true,{...origin,alreadyScaled:true});
        }
        ctx.effectDamageDealt=(ctx.effectDamageDealt||0)+total+extra;
        break;
      }
      case 'fixedDamage':
      case 'piercingFixedDamage': {
        const dealt=damage(n,effect.kind==='piercingFixedDamage',true);
        ctx.effectDamageDealt=(ctx.effectDamageDealt||0)+(dealt||0);
        if(card.stackCount&&when!=='keywordActivated'&&gameAlive(u)){
          gamePassiveEvent(b,u,'keywordActivated',actor,{keyword:card.name});
        }
        break;
      }
      case 'stripShield':
        if(gameRemoveShield(u,n)&&effect.notifyShieldBreak&&!u.shield)gameBrightShieldBreak(b,u,actor);
        break;
      case 'drainLife': if(u!==actor)gameHeal(b,actor,damage(n));break;
      case 'healPercent': {
        const healed=gameHeal(b,u,Math.floor(u.maxHp*n/100));
        if(healed&&card.passive&&!card.stackCount)gamePassiveVisual(b,actor,card.name,'recovery','체력 +'+healed);
        break;
      }
      case 'healMissing': gameHeal(b,u,Math.floor((u.maxHp-u.hp)*n/100));break;
      case 'fortify':
        (u.queuedShields??=[]).push({amount:n,key:shieldKey,effect:{shieldDuration:effect.shieldDuration,durationCap:effect.durationCap,
          shieldSource:effect.shieldSource,shieldCap:effect.shieldCap,stackMode:effect.stackMode,durationPolicy:effect.durationPolicy,refreshDuration:effect.refreshDuration}});
        break;
      case 'focus':
        if(effect.focusDelay){
          const due=b.round+effect.focusDelay;
          const queue=u.scheduledPower??={};
          const type=effect.amountMode==='percent'&&!effect.ratioBasis?'percent':'fixed';
          const bonus=queue[due]??={};
          bonus[type]=bounded((bonus[type]||0)+n,-999,999);
        }else u.nextPower=bounded((u.nextPower||0)+n,-999,999);
        break;
      case 'weaken': u.nextPower=bounded((u.nextPower||0)-n,-999,999);break;
      case 'nextSlow': u.nextMove=Math.max(-7,u.nextMove-n);break;
      case 'retreat': {
        if(gameForcedMoveBlocked(b,u))break;
        const other=u===actor?(target&&target!==actor?target:b.units.enemy):actor;
        if(other===u)break;
        const paths=gridPaths(u.pos,Math.min(12,n),gameBlocked(b,u));
        const farthest=[...paths.keys()].sort((a,c)=>gridDistance(c,other.pos)-gridDistance(a,other.pos)||paths.get(a).length-paths.get(c).length)[0];
        const distance=paths.get(farthest).length;
        if(distance){u.pos=farthest;gameLog(b,u.name+' 후퇴 '+distance+'칸');}
        break;
      }
      case 'swapPosition': {
        const other=u===actor?target:actor;
        if(other&&u!==other&&!gameForcedMoveBlocked(b,u)&&!gameForcedMoveBlocked(b,other)&&gameAlive(u)&&gameAlive(other)&&gameDistance(u,other)<=n){
          [u.pos,other.pos]=[other.pos,u.pos];
          gameLog(b,u.name+' ↔ '+other.name+' 자리 교환');
        }
        break;
      }
      case 'doubleStack': gameGrantStacks(b,u,effect,Math.min(n,u.stacks[tag]||0),u.stackTraits?.[tag],gameStackRuns(u,tag),undefined,ctx); break;
      case 'stealStack': {
        if(u===actor)break;
        const count=gameGrantStacks(b,actor,effect,Math.min(n,u.stacks[tag]||0),u.stackTraits?.[tag],gameStackRuns(u,tag),undefined,ctx);
        if(count)gameTakeStacks(u,tag,count);
        break;
      }
      case 'consumeHeal': if(ctx.usedPotency)gameHeal(b,u,ctx.usedPotency*n);break;
      case 'stackDamage': if(u.stacks[tag])damage(stackPotency(u,tag)*n);break;
      case 'poison':
        if(effect.dotRounds){
          const effects=u.damageOverTime??=[];
          const explicit=effect.durationPolicy&&effect.durationPolicy!=='default';
          const sameSource=dot=>dot.dealer===actor.id&&dot.kind===origin.kind&&dot.through>=b.round;
          const active=explicit?effects.filter(sameSource).sort((a,c)=>c.through-a.through)[0]:null;
          const through=gameRenewThrough(b.round,active?.through,effect.dotRounds,effect);
          if(through===undefined)break;
          const amount=Math.min(n,maxBattleNumber-gamePoisonAmount(u)+(active?.amount||0));
          if(amount>0){
            if(active){
              Object.assign(active,{amount,through});
              break;
            }
            const existing=effects.find(dot=>dot.through===through&&sameSource(dot));
            if(existing)existing.amount+=amount;
            else {
              const last=effects.findLastIndex(dot=>dot.through===through);
              effects.splice(last<0?effects.length:last+1,0,{amount,through,dealer:actor.id,kind:origin.kind});
            }
            gameLog(b,u.name+' · 지속 피해 '+amount+' · '+effect.dotRounds+'라운드');
          }
        }else{
          const amount=Math.min(n,maxBattleNumber-(u.poison||0));
          if(amount>0){
            u.poison=(u.poison||0)+amount;
            const entries=u.poisonSources??=[];
            const previous=entries.at(-1);
            if(previous?.dealer===actor.id&&previous.kind===origin.kind)previous.amount+=amount;
            else entries.push({amount,dealer:actor.id,kind:origin.kind});
          }
        }
        break;
      case 'regen': u.regen=Math.min(999,(u.regen||0)+n);break;
      case 'clearStatus': u.poison=0;delete u.poisonSources;delete u.damageOverTime;u.regen=0;break;
      case 'mindTransfer': {
        if(u===actor||u.enemy)break;
        const taken=Math.min(n,u.mind,100-actor.mind);
        gameMental(b,actor,gameMentalDamage(b,u,taken,actor,origin));
        break;
      }
      case 'cycle': {
        if(u.enemy)break;
        const discarded=gameSpliceHand(u,0,n);
        ctx.cycled=(ctx.cycled||0)+discarded.length;
        gamePlaceCards(b,u,'grave',discarded,false,undefined,'hand');gameDraw(u,discarded.length,b);
        break;
      }
      case 'mill': gamePlaceCards(b,u,'grave',u.deck.splice(-n),false,undefined,'deck');break;
      case 'recoverDeck': gamePlaceCards(b,u,'deck',u.grave.splice(-n),false,undefined,'grave');break;
      case 'reclaim': {
        const count=Math.min(n,12-u.hand.length,u.exile.length);
        if(count>0)gamePlaceCards(b,u,'hand',u.exile.splice(-count),false,undefined,'exile');
        break;
      }
      case 'topdeck': ctx.destination='deckTop';break;
      case 'bottomdeck': ctx.destination='deckBottom';break;
      case 'expose': u.expose=safeBattleNumber((u.expose||0)+n);break;
      case 'thorns': u.thorns=safeBattleNumber((u.thorns||0)+n);break;
      case 'temporaryShield': gainShield(u,n,true);break;
      case 'stealShield': {
        if(u!==actor)gainShield(actor,gameRemoveShield(u,Math.min(n,999-actor.shield)));
        break;
      }
      case 'guardBreak': u.cover?.splice(0,n);break;
      case 'rootNext': u.rootNext=true;break;
      case 'provoke': if(!u.enemy)u.provoked=true;break;
      case 'evadeStep': {
        const other=u===actor?(target&&target!==actor?target:b.units.enemy):actor;
        if(other===u)break;
        const paths=gridPaths(u.pos,Math.min(n,12),gameBlocked(b,u));
        const distance=gameDistance(u,other);
        const options=[...paths].filter(([pos])=>gridDistance(pos,other.pos)===distance);
        const [position,path]=options.sort((a,c)=>c[1].length-a[1].length)[0];
        if(path.length){u.pos=position;gameLog(b,u.name+' · 측면 이동 '+path.length+'칸');}
        break;
      }
      case 'cleanseStacks':
        if((u.stacks[tag]||stackPotency(u,tag)||tag==='출혈'&&u.redBleed)&&card.passive&&!card.stackCount)
          gamePassiveVisual(b,actor,card.name,'recovery',tag+' 제거');
        gameWriteStacks(u,tag,[]);
        delete u.stacks[tag];
        if(tag==='출혈')delete u.redBleed;
        break;
      case 'shieldPerStack': if(ctx.usedPotency)gainShield(u,ctx.usedPotency*n);break;
      case 'shuffleDeck': u.deck=gameShuffle(u.deck);break;
      case 'buryHand': gamePlaceCards(b,u,'deck',gameSpliceHand(u,0,n).reverse(),true,undefined,'hand');break;
      case 'exileGrave': gamePlaceCards(b,u,'exile',u.grave.splice(-n),false,undefined,'grave');break;
      case 'drawTo': if(!u.enemy)gameDraw(u,Math.max(0,Math.min(n,12)-u.hand.length),b);break;
    }
}
function gameContext(actor,card,targets,moved=0){
  return {actor,card,targets,moved,mod:actor.enemy?0:mentalPower(actor.mind),destination:'grave',replay:false,discarded:0,paidHealth:0,paidMind:0,once:new Set(),effectRecipients:new Map(),scalePayments:new Map()};
}
function gameEnemyAction(b,actor,target,card=b.intent.card){
  const {card:adjusted,used}=projectBattleCard(card,actor.cardAdjustments,b.round);
  card=adjusted;
  if(actor.rewardSeals?.some(seal=>seal.round===b.round&&seal.name===card.name)){
    gameLog(b,actor.name+' · '+card.name+' 봉인으로 행동 취소');
    return {...gameContext(actor,card,[]),done:true,ruleNoTarget:true};
  }
  if(used.length)actor.cardAdjustments=spendBattleCardChanges(actor.cardAdjustments,used);
  const intent=b.intentQueue?.find(entry=>entry.attacker===actor.id)||b.intent;
  const effective=card.splash&&(intent?.noSplash||target.defenseSplashCut===b.round)?{...card,splash:null}:card;
  let selected=gameNewConcept(b)&&effective.target==='area'?gameConceptParty(b):[target];
  let targetTile;
  if(gridRandomTarget(effective))selected=gameRandomCardTargets(b,actor,effective);
  else if(used.length){
    if(effective.target==='tile'){
      targetTile=gridCardInRange(effective,actor.pos,target.pos)?target.pos:gameChooseTile(b,effective,actor);
      selected=gameGroupUnits(gameTileGroups(b,effective,actor,targetTile));
    }else{
      const candidates=gameAllowedTargets(b,actor,effective);
      selected=gridTargetLimit(effective)?candidates.sort((a,c)=>Number(c===target)-Number(a===target)||
        gameDistance(actor,a)-gameDistance(actor,c)).slice(0,gridTargetLimit(effective)):candidates;
    }
  }
  const ctx=gameContext(actor,effective,selected);
  ctx.targetTile=targetTile;
  ctx.inPlay=true;
  gameCountCardUse(b,ctx);
  if(gameIsRail(b)){
    if(actor.id!=='enemy'&&b.encounter.leaderDownRound<b.round)ctx.mod-=3;
    if(actor.scope?.round===b.round&&actor.scope.target===target.id)ctx.mod+=3;
  }
  gameTriggerCardMark(b,actor,ctx.card);
  if(!gameAlive(actor))return ctx;
  gameTriggers(b,ctx,'use',target);
  return ctx;
}
function gameFinishCard(b,ctx){
  if(ctx.transferred&&ctx.done){gameRemoveActiveCard(b,ctx);return;}
  b.waitingCards?.get(ctx.actor.id)?.delete(ctx.waitingPlan);
  gameRecordGuestAction(b,ctx);
  gameTriggers(b,ctx,'end',ctx.targets[0]||ctx.actor);
  gamePassives(b,ctx.actor,'end',ctx.targets[0]||ctx.actor,ctx);
  const u=ctx.actor,id=ctx.originId||ctx.card.id;
  gameRemoveActiveCard(b,ctx);
  if(ctx.transferred||ctx.autoCopy||u.enemy&&!ctx.autoPlayed)return;
  const tags=u.library[id]?.cardTags||[];
  if(ctx.destroyed||gameExilesAfterUse(tags)||tags.includes('하루살이')){
    if(ctx.temporary&&u.auxHand?.includes(id))u.auxHand.splice(u.auxHand.indexOf(id),1);
    if(!ctx.temporary||!ctx.virtualCard)gamePlaceCards(b,u,ctx.destroyed||gameExilesAfterUse(tags)?'exile':'grave',[id],false,undefined,'field',true);
    return;
  }
  if(ctx.temporary){gameCardMove(b,u,'field','aux',[id]);return;}
  if(ctx.card.id===dissolveFinish.id){
    if(ctx.destination==='deckTop')gamePlaceCards(b,u,'deck',[id],false,undefined,'field',true);
    else gamePlaceCards(b,u,'exile',[id],false,undefined,'field',true);
    return;
  }
  if(u.library[id]?.generated&&!ctx.autoPlayed)return;
  if(ctx.destination==='hand'&&u.hand.length<12)gamePlaceCards(b,u,'hand',[id]);
  else if(ctx.destination==='deckTop')gamePlaceCards(b,u,'deck',[id]);
  else if(ctx.destination==='deckBottom')gamePlaceCards(b,u,'deck',[id],true);
  else if(ctx.destination==='exile')gamePlaceCards(b,u,'exile',[id]);
  else gamePlaceCards(b,u,'grave',[id]);
}
function gameCardReactions(b,unit,when,attacker,event){
  if(!gameAlive(unit))return;
  const pending=[...(b.waitingCards?.get(unit.id)?.values()||[])];
  const queuedCovers=new Set(pending.map(source=>source.coverCharge));
  for(const charge of unit.cover||[]){
    const card=unit.library[charge.card??charge];
    if(card&&!queuedCovers.has(charge)&&cardUsable(unit,card))pending.push({...charge,card});
  }
  const pendingIds=new Set(pending.map(({card})=>card.id));
  const active=Object.entries(unit.cardReactions||{}).flatMap(([id,state])=>
    !pendingIds.has(id)&&unit.library[id]?[{card:unit.library[id],...(typeof state==='number'?{reactionRound:state}:{reactionWindows:state})}]:[]);
  for(const source of [...pending,...active]){
    if(!gameAlive(unit))break;
    if(!source.card.effects.some(effect=>effect.when===when))continue;
    const ctx=gameContext(unit,source.card,[attacker],source.moved);
    Object.assign(ctx,{base:event.base,critical:event.critical,brokeShield:event.brokeShield,
      discarded:source.discarded||0,paidHealth:source.paidHealth||0,paidMind:source.paidMind||0,mindPaymentSucceeded:source.mindPaymentSucceeded,
      reactionRound:source.reactionRound,reactionWindows:source.reactionWindows});
    gameTriggers(b,ctx,when,attacker);
  }
}
function gameClashEffects(b,left,right){
  if(left.actor.enemy!==right.actor.enemy)gameObserve(b,left.actor.enemy?left.actor:right.actor,8);
  gamePose(b,left.actor,'clash');
  gamePose(b,right.actor,'clash');
  for(const [ctx,opponent] of [[left,right],[right,left]]){
    if(!gameAlive(ctx.actor))continue;
    ctx.opponentAction=opponent;
    try{
      gameTriggers(b,ctx,'clash',opponent.actor);
      gamePassives(b,ctx.actor,'clash',opponent.actor,ctx);
    }finally{delete ctx.opponentAction;}
  }
}
function gameEvasionEvent(b,evasion,defender,attacker,when,result,strikePower){
  const event={evadeResult:result,evasionPower:evasion?.evadePower,incomingStrikePower:strikePower,
    actionCard:evasion?.card};
  if(evasion){
    evasion.evadeResult=result;
    evasion.combatEvent=event;
    try{gameTriggers(b,evasion,when,attacker);}
    finally{delete evasion.evadeResult;delete evasion.combatEvent;}
  }
  gamePassiveEvent(b,defender,when,attacker,event,null,evasion);
}
function gameStrike(b,ctx,target,roll){
  const actor=ctx.actor;
  ctx.strikeMindDamage=0;
  ctx.critical=undefined;
  if(!gameAlive(actor)||!gameAlive(target))return null;
  const hitKey=(ctx.hitIndex||1)+(ctx.replayingHit?':repeat':'');
  if(!ctx.usedHitEvents?.has(hitKey)){
    ctx.usedHitEvents?.add(hitKey);
    gamePassiveEvent(b,actor,'hitUsed',target);
  }
  if(!gameAlive(actor)||!gameAlive(target))return null;
  gamePose(b,actor,'attack');
  if(gameIsPaper(b)&&target===b.units.enemy){
    if(!ctx.paperPhased){ctx.paperPhased=true;gameLog(b,'공격은 연기를 통과했습니다.');}
    return null;
  }
  const blind=ctx.card.id==='conceptBlindJudge';
  if(actor.enemy!==target.enemy)actor.fieldAttackRound=b.round;
  if(ctx.card.id==='conceptSnailRoll')roll=0;
  if(ctx.card.id===darkForgive.id&&ctx.card.targetSide==='any'&&target===b.units.enemy)return 0;
  if(actor.ruleConfusion>=b.round&&actor.enemy!==target.enemy&&gameRoll(100)<=50){
    gameLog(b,actor.name+' · 등 뒤의 발소리에 빗나감');
    return null;
  }
  if(b.encounter&&!gameNewConcept(b)&&b.zones.includes(actor.pos))roll=Math.max(0,roll-3);
  if(!ctx.card.suppressDefense&&actor.enemy!==target.enemy){
    const event={incomingStrikePower:roll,actionCard:ctx.card,hitIndex:ctx.hitIndex};
    gamePassiveEvent(b,target,'beforeIncomingStrike',actor,event);
    const timing=ctx.clashOpponent===target.id?'beforeLostClashStrike':'beforeUnopposedStrike';
    gamePassiveEvent(b,target,timing,actor,event);
    if(!gameAlive(target)||!gameAlive(actor))return null;
  }
  if(!ctx.card.suppressDefense&&target.dodge>0){
    target.dodge--;
    const dodged=!actor.trueStrike;
    gameEvasionEvent(b,null,target,actor,'evadeAttempt','attempt',roll);
    if(!dodged)actor.trueStrike--;
    gameLog(b,target.name+(dodged?' · 타격 회피':' · 회피 무효화'));
    gameEvasionEvent(b,null,target,actor,dodged?'evadeSuccess':'evadeFailure',dodged?'success':'failure',roll);
    if(dodged||!gameAlive(target)||!gameAlive(actor))return null;
  }
  const evasions=!ctx.card.suppressDefense&&actor.enemy!==target.enemy?b.evasionPlans?.get(target.id):null;
  const evasion=evasions?.[0];
  if(evasion){
    gameEvasionEvent(b,evasion,target,actor,'evadeAttempt','attempt',roll);
    if(!gameAlive(target)||!gameAlive(actor))return null;
    let dodged=false;
    if(actor.trueStrike){
      actor.trueStrike--;
      gameLog(b,target.name+' · 회피 무효화');
    }else{
      evasion.evadePower??=gameActionPower(b,evasion,actor);
      dodged=evasion.evadePower>=roll;
      gameLog(b,target.name+' · 회피 '+evasion.evadePower+' 대 타격 '+roll+' · '+(dodged?'성공':'실패'));
    }
    if(!dodged)evasions.shift();
    gameEvasionEvent(b,evasion,target,actor,dodged?'evadeSuccess':'evadeFailure',dodged?'success':'failure',roll);
    if(dodged||!gameAlive(target)||!gameAlive(actor))return null;
  }
  if(ctx.card.noAttackDamage){
    ctx.critical=false;
    gameStrikeHitEvents(b,ctx,target,0,false);
    return 0;
  }
  const held=gameHeldModifiers(b,actor,target);
  const rawChance=(actor.combat?.critChance||0)+(actor.critChance||0)+(actor.critStacks||0)*5+(held.critChance||0)+Math.min(100,stackPotency(actor,'집중'))+(ctx.applauseCrit||0);
  const chance=bounded(rawChance,0,100);
  ctx.critical=!blind&&roll>0&&(ctx.fieldCrit!==undefined||actor.critCharges>0||chance>0&&gameRoll(100)<=chance);
  if(ctx.critical){
    if(actor.critCharges>0&&ctx.fieldCrit===undefined)actor.critCharges--;
    ctx.anyCritical=true;
    const multiplier=criticalDamagePercent((actor.combat?.critDamageBonus||0)+(actor.critMultiplier||0)+
      (held.critMultiplier||0)+(actor.stacks.강타||0)+(ctx.fieldCrit||0)+(ctx.applauseCrit?Math.max(0,rawChance-100):0));
    roll=Math.floor(roll*multiplier/100);
    gameLog(b,actor.name+' · 치명타 ('+multiplier+'%) → '+target.name);
  }
  const plummet=ctx.card.id==='conceptPlummetDrop';
  const faces=ctx.card.id==='conceptTrifaceBloom'?gameClosedFaces(b,target):0;
  if(ctx.fieldStraight)roll=Math.floor(roll*1.5);
  if(faces>=3)roll*=faces===4?8:4;
  gameInk(b,'magenta',3);
  if(actor.inkBuff?.includes('magenta'))roll+=3;
  if(ctx.hitDamageBonus)roll=applyPowerRatio(roll,ctx.hitDamageBonus);
  const priorMind=target.mind;
  const origin={kind:'strike',actionCard:ctx.card,ignoreReduction:plummet||faces>=3,doubleShield:ctx.card.id==='conceptStitchSeam',ignoreOutgoingCuts:blind};
  let dealt;
  if(ctx.card.baseDamageType&&ctx.card.baseDamageType!=='hp'){
    const type=ctx.card.baseDamageType;
    const fixed=type==='fixedHp'||type==='fixedMind'||type.startsWith('piercingFixed');
    const piercing=type.startsWith('piercing');
    const both=type==='both';
    const mind=both||type.toLowerCase().endsWith('mind');
    const mindOrigin={...origin,fixed,piercing,baseStrike:true};
    if(mind)ctx.strikeMindDamage=gameMentalDamage(b,target,Math.floor(roll*(both?ctx.card.mindDamagePercent??100:100)/100),actor,mindOrigin);
    const hpAmount=Math.floor(roll*(both?ctx.card.hpDamagePercent??100:100)/100);
    dealt=(!mind||both)&&hpAmount>0?gameDamage(b,target,hpAmount,actor,piercing,true,fixed,origin):0;
    origin.shieldBroken||=mindOrigin.shieldBroken;
  }else if(gameIsJudge(b)&&actor.enemy){
    const rule=ctx.judgmentStrike||{};
    if(target.judgmentMark)roll+=rule.markedPower||0;
    if(rule.perDebuff)roll+=Math.min(rule.powerCap,gameJudgeDebuffKinds(target).length*rule.perDebuff);
    ctx.judgeLastRoll=roll;
    if(rule.stripMarked&&target.judgmentMark)gameRemoveShield(target,target.shield);
    if(rule.markedFixedHalf&&target.judgmentMark){
      const half=Math.floor(roll/2);
      dealt=gameDamage(b,target,roll-half,actor,false,true,false,origin);
      dealt+=gameDamage(b,target,half,actor,false,false,true,origin);
    }else dealt=gameDamage(b,target,roll,actor,false,true,!!rule.fixed,origin);
    const dice=ctx.diceRolls?.[(ctx.hitIndex||1)-1];
    if(rule.oddSplash&&dice%2===1){
      for(const near of Object.values(b.units).filter(unit=>unit!==target&&gameAlive(unit)&&gameDistance(unit,target)===1))
        gameDamage(b,near,Math.floor(roll*0.3),actor,false,false,false,{kind:'card',judgeIndirect:true});
    }
    if(rule.markedExtraHalf&&target.judgmentMark&&gameAlive(target))
      dealt+=gameDamage(b,target,Math.floor(roll/2),actor,false,false,true,origin);
    if(target.judgmentMark&&!gameAlive(target)&&!target.collapsed&&gameAlive(actor)){
      const next=b.encounter.rank?.map(entry=>b.units[entry.id]).find(unit=>unit!==target&&gameAlive(unit));
      if(next){
        delete target.judgmentMark;
        next.judgmentMark=true;
        b.encounter.chained=true;
        gameLog(b,'죄인의 표식 이전 → '+next.name+' · 연쇄 일방공격');
        gameDamage(b,next,roll+6,actor,false,false,false,{kind:'card',judgeIndirect:true});
      }
    }
  }else dealt=gameDamage(b,target,roll,actor,plummet||faces>=3,true,false,origin);
  if(gameNewConcept(b))gameConceptStrike(b,ctx,target,dealt);
  if(blind&&ctx.diceRolls?.[(ctx.hitIndex||1)-1]%2===1){
    for(const near of Object.values(b.units).filter(unit=>unit!==target&&gameAlive(unit)&&gameDistance(unit,target)===1)){
      gameDamage(b,near,Math.floor(roll*0.3),actor,false,false,false,{kind:'card',ignoreOutgoingCuts:true});
    }
  }
  if(ctx.card.id==='conceptDread'&&priorMind>0&&target.mind===0)actor.ruleHalfCost=b.round+1;
  if(actor.whiteMaze?.caster===target.id&&actor.mind>=70&&dealt>=15)delete actor.whiteMaze;
  if(actor.inkBuff?.includes('black')&&actor.enemy!==target.enemy&&gameAlive(target)){
    gameMentalDamage(b,target,5,actor,{kind:'card',baseStrike:true,piercing:true,actionCard:ctx.card});
  }
  if(actor.enemy!==target.enemy&&actor.stacks[applause]&&
      (actor.applauseHurt||0)===(ctx.applauseHurt||0)){
    gameAddApplause(actor,1);
  }
  gameItchHit(b,actor,target);
  const stitches=target.stacks['바늘땀']||0;
  if(stitches&&gameAlive(target)&&actor.enemy!==target.enemy){
    if(ctx.card.id==='conceptStitchSeam'){
      dealt+=gameDamage(b,target,stitches,actor,false,false,true,{kind:'card'});
      if(ctx.hitIndex===7)dealt+=gameDamage(b,target,14,actor,true,false,true,{kind:'card'});
    }
    if((ctx.fieldStitches||0)<3&&gameAlive(target)){
      ctx.fieldStitches=(ctx.fieldStitches||0)+1;
      gameFieldGrant(b,target,'바늘땀',1,actor);
      gameGrantStacks(b,actor,{tag:'집중',stackPower:2},1,undefined,undefined,actor.id);
    }
  }
  gameStrikeHitEvents(b,ctx,target,dealt,!!origin.shieldBroken);
  ctx.brokeShield=!!origin.shieldBroken;
  return dealt;
}
function gameStrikeHitEvents(b,ctx,target,dealt,brokeShield){
  const {actor}=ctx;
  if(actor.enemy!==target.enemy||actor.collapsed&&actor!==target){
    const event={...ctx,base:dealt,brokeShield};
    if(ctx.card.role==='normal'&&!ctx.card.concept){
      gamePassiveEvent(b,actor,'basicAttackHit',target,{damage:dealt});
    }
    gameBasicStackDamage(b,target,'struck');
    gamePassives(b,actor,'hit',target,event);
    if(dealt||ctx.strikeMindDamage)gamePassives(b,actor,'damage',target,event);
    gamePassives(b,actor,event.critical?'critical':'noncritical',target,event);
    if(dealt){
      gamePassives(b,target,'hurt',actor,event);
      if(!ctx.card.suppressDefense)gameCardReactions(b,target,'hurt',actor,event);
    }
    gamePassives(b,target,'struck',actor,event);
    if(!ctx.card.suppressDefense)gameCardReactions(b,target,'struck',actor,event);
    const details={damage:dealt,actionCard:ctx.card,hitIndex:ctx.hitIndex,critical:ctx.critical};
    gameObserveUnitEvent(b,actor,'Hit',details);
    gameObserveUnitEvent(b,target,'Struck',details);
  }
}
function gameRecordJudgmentHit(ctx,target,roll,dealt){
  const steps=ctx.judgmentSteps;
  if(!steps||steps.length>=96)return;
  const hit=ctx.hitIndex||1;
  const repeat=!!ctx.replayingHit;
  const previous=steps.at(-1);
  const impact={unit:gameJudgmentActor(target),damage:dealt,...(dealt!==null&&typeof ctx.critical==='boolean'?{critical:ctx.critical}:{}),...(ctx.strikeMindDamage?{mindDamage:ctx.strikeMindDamage}:{}),down:!gameAlive(target)};
  if(previous?.hit===hit&&previous.power===roll&&previous.repeat===repeat&&
    !previous.impacts.some(entry=>entry.unit.id===target.id)){
    previous.impacts.push(impact);
    return;
  }
  steps.push({hit,power:roll,repeat,impacts:[impact],
    terms:ctx.allowedHitIndices?['fixed',roll]:ctx.judgment?.hits[hit-1]});
}
function gameHitSequence(b,ctx,target,rolls,intercepted,replay,indexOnly=null){
  let base=0,mindDamage=0,critical=false,brokeShield=false,struck=false;
  if(indexOnly===null)ctx.hitAmplifiers=new Map();
  const canStrike=()=>gameAlive(ctx.actor)&&gameAlive(target)&&(intercepted||gameReach(b,ctx.card,ctx.actor,target));
  const strike=roll=>{
    const dealt=gameStrike(b,ctx,target,roll);
    gameRecordJudgmentHit(ctx,target,roll,dealt);
    if(dealt===null)return;
    struck=true;
    ctx.base=dealt;
    const isCritical=ctx.critical;
    base+=dealt;
    mindDamage+=ctx.strikeMindDamage||0;
    critical||=isCritical;
    brokeShield||=ctx.brokeShield;
    if(!replay&&dealt&&target.enemy&&!ctx.actor.enemy){
      if(ctx.moved>=2)gameProof(b,ctx.actor,'advance');
      if(isCritical)gameProof(b,ctx.actor,'precision');
    }
    gameTriggerHit(b,ctx,target,ctx.hitIndex);
    if(dealt||ctx.strikeMindDamage)gameTriggers(b,ctx,'damage',target,0,ctx.hitIndex);
    gameTriggers(b,ctx,isCritical?'critical':'noncritical',target,0,ctx.hitIndex);
  };
  for(const [index,roll] of rolls.entries()){
    if(indexOnly!==null&&index!==indexOnly||ctx.allowedHitIndices&&!ctx.allowedHitIndices.has(index+1)||ctx.brokenHits?.has(index+1))continue;
    if(!canStrike())break;
    ctx.hitIndex=index+1;
    if(rolls.length>1)gameLog(b,ctx.actor.name+' · '+ctx.hitIndex+'타 위력 '+roll+' → '+target.name);
    strike(roll);
    if(index===0&&ctx.card.id==='conceptStitchSeam'&&!struck)break;
    if(ctx.hitRepeat&&canStrike()){
      gameLog(b,ctx.actor.name+' · '+ctx.hitIndex+'타 재사용 → '+target.name);
      // Re-run scoped effects with fresh per-strike bookkeeping. Persistent effect limits still apply.
      const {once,effectRecipients,scalePayments}=ctx;
      const scoped=new Set(ctx.card.effects.filter(effect=>effect.hitIndex===ctx.hitIndex));
      ctx.once=new Set([...once].filter(effect=>!scoped.has(effect.flowSource||effect)));
      ctx.effectRecipients=new Map([...effectRecipients].filter(([effect])=>!scoped.has(effect.flowSource||effect)));
      ctx.scalePayments=new Map([...scalePayments].filter(([effect])=>!scoped.has(effect.flowSource||effect)));
      ctx.replayingHit=true;
      strike(roll);
      Object.assign(ctx,{once,effectRecipients,scalePayments});
      delete ctx.replayingHit;
    }
    delete ctx.hitRepeat;
  }
  delete ctx.hitIndex;
  if(indexOnly===null)delete ctx.hitAmplifiers;
  if(!struck)return false;
  Object.assign(ctx,{base,critical,brokeShield,strikeMindDamage:mindDamage});
  return true;
}
function gameHitByTargetMode(b,ctx,rolls,intercepted,replay,recordAttack){
  const {actor,card}=ctx;
  const tile=card.target==='tile';
  const selected=ctx.targets[0];
  if(!tile&&(!selected||card.splash&&(!gameAlive(selected)||!intercepted&&!gameReach(b,card,actor,selected))))return;
  ctx.splashOrigin=!tile&&card.splash?{id:selected.id,pos:selected.pos}:null;
  ctx.actionGroups=gameActionGroups(b,ctx);
  const {primary,secondary}=ctx.actionGroups;
  const landed=new Map();
  let previous=new Set();
  ctx.hitAmplifiers=new Map();
  const eligible=unit=>gameAlive(unit)&&unit!==actor&&(actor.collapsed||card.allyAttack||unit.enemy!==actor.enemy)&&
    (tile||intercepted||card.splash&&unit!==primary||gameReach(b,card,actor,unit));
  for(const [index,mode] of (card.hitTargets||rolls.map(()=> 'all')).entries()){
    if(ctx.allowedHitIndices&&!ctx.allowedHitIndices.has(index+1)||ctx.brokenHits?.has(index+1))continue;
    const active=gameGroupUnits({primary,secondary}).filter(eligible);
    let targets=mode==='primary'?active.filter(unit=>unit===primary):mode==='secondary'?active.filter(unit=>unit!==primary):active;
    if(mode==='randomDistinct')targets=targets.filter(unit=>!previous.has(unit.id));
    if((mode==='random'||mode==='randomDistinct')&&targets.length)targets=[targets[gameRoll(targets.length)-1]];
    if(!targets.length)continue;
    previous=new Set(targets.map(unit=>unit.id));
    const hitGroup=()=>{
      for(const unit of targets){
        if(!eligible(unit)||!gameHitSequence(b,ctx,unit,rolls,tile||intercepted||!!card.splash&&unit!==primary,replay,index))continue;
        recordAttack(unit);
        const earlier=landed.get(unit);
        landed.set(unit,{base:(earlier?.base||0)+ctx.base,strikeMindDamage:(earlier?.strikeMindDamage||0)+ctx.strikeMindDamage,critical:!!earlier?.critical||ctx.critical,brokeShield:!!earlier?.brokeShield||ctx.brokeShield});
      }
    };
    hitGroup();
    if(ctx.groupHitRepeat&&!ctx.groupReplayUsed&&gameAlive(actor)){
      ctx.groupReplayUsed=true;
      ctx.replayingHit=true;
      const once=ctx.once;
      const scoped=new Set(card.effects.filter(effect=>effect.hitIndex===index+1));
      ctx.once=new Set([...once].filter(effect=>!scoped.has(effect.flowSource||effect)));
      gameLog(b,actor.name+' · '+(index+1)+'타 재사용');
      hitGroup();
      ctx.once=once;
      delete ctx.replayingHit;
    }
    delete ctx.groupHitRepeat;
  }
  delete ctx.hitAmplifiers;
  for(const [target,result] of landed){
    Object.assign(ctx,result);
    if(!replay){
      gameTriggerHit(b,ctx,target);
      if(ctx.base||ctx.strikeMindDamage)gameTriggers(b,ctx,'damage',target);
      if(!actor.enemy&&target.enemy)b.allyHit=true;
    }
    gameTriggers(b,ctx,ctx.critical?'critical':'noncritical',target);
  }
}
function gameHit(b,ctx,roll,intercepted=false){
  if(ctx.transferred&&ctx.done)return;
  ctx.completed=true;
  const rolls=ctx.hitRolls??[roll];
  const sequence=rolls.length>1||ctx.card.effects.some(effect=>effect.hitIndex);
  const attacks=(ctx.card.effects.some(effect=>effect.when==='attackEnd'||effect.when==='always')||ctx.actor.passives?.some(passive=>passive.effects.some(effect=>effect.when==='attackEnd'||effect.when==='always')))?new Map():null;
  const counters=!ctx.card.suppressDefense&&ctx.card.role!=='counter'&&b.counterPlans?.size?new Set():null;
  const recordAttack=target=>{
    if(counters&&target.enemy!==ctx.actor.enemy&&b.counterPlans.has(target.id))counters.add(target);
    if(!attacks)return;
    const previous=attacks.get(target);
    attacks.set(target,{
      base:(previous?.base||0)+ctx.base,
      critical:!!previous?.critical||ctx.critical,
      brokeShield:!!previous?.brokeShield||ctx.brokeShield
    });
  };
  const resolveHit=(target,skipReach,replay)=>{
    if(!gameAlive(target)||(!skipReach&&!gameReach(b,ctx.card,ctx.actor,target)))return false;
    const original=target;
    if(!replay)target=gameDefenseRedirect(b,ctx,target);
    skipReach||=target!==original;
    ctx.brokeShield=false;
    ctx.critical=false;
    if(target===ctx.actor||(!ctx.card.allyAttack&&!ctx.actor.collapsed&&target.enemy===ctx.actor.enemy)){
      if(!replay){
        gameTriggerHit(b,ctx,target,0,['ally','any'].includes(ctx.card.targetSide));
        if(ctx.judgmentSteps&&!ctx.judgmentSteps.length){
          for(const [index,power] of rolls.entries())ctx.judgmentSteps.push({hit:index+1,power,
            terms:ctx.judgment?.hits[index],impacts:[]});
        }
      }
      return false;
    }
    if(sequence){
      if(!gameHitSequence(b,ctx,target,rolls,skipReach,replay))return false;
    }else{
      const dealt=gameStrike(b,ctx,target,roll);
      gameRecordJudgmentHit(ctx,target,roll,dealt);
      if(dealt===null)return false;
      ctx.base=dealt;
      if(!replay&&ctx.base&&target.enemy&&!ctx.actor.enemy){
        if(ctx.moved>=2)gameProof(b,ctx.actor,'advance');
        if(ctx.critical)gameProof(b,ctx.actor,'precision');
      }
    }
    recordAttack(target);
    if(!replay){
      gameTriggerHit(b,ctx,target);
      if(ctx.base||ctx.strikeMindDamage)gameTriggers(b,ctx,'damage',target);
      if(!ctx.actor.enemy&&target.enemy)b.allyHit=true;
    }
    gameTriggers(b,ctx,ctx.critical?'critical':'noncritical',target);
    return true;
  };
  const resolveAttack=replay=>{
    ctx.usedHitEvents=new Set();
    if(ctx.card.target==='tile'||ctx.card.hitTargets&&ctx.card.target!=='self'){
      gameHitByTargetMode(b,ctx,rolls,intercepted,replay,recordAttack);
      return;
    }
    for(const selected of ctx.targets){
      let target=selected;
      if(gameIsRail(b)&&!ctx.card.suppressDefense&&!replay&&!ctx.actor.enemy&&selected.enemy&&ctx.targets.length===1&&
        ctx.card.target===1&&!ctx.card.unredirectable&&!ctx.clash&&!b.encounter.coverUsed){
        const shield=b.units.railShield;
        if(selected!==shield&&gameAlive(shield)&&gameAlive(selected)&&gameDistance(shield,selected)===1){
          b.encounter.coverUsed=true;
          target=shield;
          gameLog(b,shield.name+' · 진형 방벽 · '+selected.name+' 원호');
        }
      }
      const origin=ctx.card.splash?{id:target.id,pos:target.pos}:null;
      ctx.splashOrigin=origin;
      ctx.actionGroups=gameActionGroups(b,ctx);
      const landed=resolveHit(target,intercepted||target!==selected,replay);
      if(!landed||!origin||!gameAlive(ctx.actor))continue;
      const secondary=gridSplashTargets(ctx.card,ctx.actor,origin,Object.values(b.units));
      ctx.actionGroups.secondary=secondary;
      if(secondary.length)gameLog(b,ctx.actor.name+' · 광역 확산 → '+secondary.map(unit=>unit.name).join(', '));
      for(const unit of secondary){
        if(!gameAlive(ctx.actor))break;
        resolveHit(unit,true,replay);
      }
    }
  };
  resolveAttack(false);
  if(ctx.replay){
    ctx.replay=false;
    gameLog(b,ctx.actor.name+' · '+ctx.card.name+' 재사용');
    resolveAttack(true);
  }
  delete ctx.usedHitEvents;
  if(attacks?.size){
    ctx.totalDamage=[...attacks.values()].reduce((sum,attack)=>sum+attack.base,0);
    for(const [target,result] of attacks){
      Object.assign(ctx,result);
      gameTriggers(b,ctx,'attackEnd',target);
      gamePassives(b,ctx.actor,'attackEnd',target,ctx);
    }
  }
  for(const defender of counters||[]){
    const queue=b.counterPlans.get(defender.id);
    const reaction=queue?.find(candidate=>gameReach(b,candidate.card,defender,ctx.actor));
    if(!reaction||!gameAlive(defender)||!gameAlive(ctx.actor))continue;
    queue.splice(queue.indexOf(reaction),1);
    if(!queue.length)b.counterPlans.delete(defender.id);
    reaction.targets=[ctx.actor];
    gameLog(b,defender.name+' · 반격 → '+ctx.actor.name+' ('+reaction.card.name+')');
    gameTriggers(b,reaction,'counter',ctx.actor);
    gamePassives(b,defender,'counter',ctx.actor,reaction);
    gameUnopposedAttack(b,reaction);
  }
}
function gameUnopposedAttack(b,ctx){
  if(ctx.transferred&&ctx.done)return;
  b.waitingCards?.get(ctx.actor.id)?.delete(ctx.waitingPlan);
  const tile=ctx.card.target==='tile';
  if(tile){
    if(b.walls.includes(ctx.targetTile)||!gridValid(ctx.targetTile)||!gridCardInRange(ctx.card,ctx.actor.pos,ctx.targetTile)){
      gameLog(b,ctx.actor.name+' · 광역 중심이 사거리 밖으로 벗어났습니다.');
      return;
    }
    ctx.actionGroups=gameActionGroups(b,ctx);
    ctx.targets=gameGroupUnits(ctx.actionGroups);
  }
  if(ctx.card.role==='defense'){
    const {actor,card}=ctx;
    const allowed=tile?ctx.targets:actor.collapsed?collapseTargets(card,actor,Object.values(b.units),gameBattleWalls(b)):
      gameAllowedTargets(b,actor,card).filter(target=>ctx.targets.includes(target));
    ctx.targets=allowed;
    ctx.actionGroups=tile?ctx.actionGroups:gameActionGroups(b,ctx);
    if(!allowed.length&&!tile)return;
    gamePassives(b,actor,'use',allowed[0]||null,ctx);
    for(const target of allowed.length?allowed:[null]){
      if(!gameAlive(actor))break;
      gameTriggers(b,ctx,'use',target);
      gameTriggers(b,ctx,'unopposed',target);
      gamePassives(b,actor,'unopposed',target,ctx);
    }
    gameJudgmentActivation(b,actor,card,allowed);
    return;
  }
  const {actor,card}=ctx;
  const targets=ctx.targets.filter(target=>gameAlive(target)&&target!==actor&&
    (actor.collapsed||card.allyAttack||target.enemy!==actor.enemy)&&(tile||gameReach(b,card,actor,target)));
  for(const target of tile&&!targets.length?[null]:targets){
    gameTriggers(b,ctx,'unopposed',target);
    gamePassives(b,actor,'unopposed',target,ctx);
  }
  if(ctx.ruleNoTarget){
    gameJudgmentActivation(b,ctx.actor,ctx.card);
    return;
  }
  if(ctx.card.id==='conceptArtistStart'||ctx.card.id==='conceptArtistFinish'){gameArtistAttack(b,ctx);return;}
  const power=gameActionPower(b,ctx);
  gameJudgment(b,'action',ctx,null,[{ours:power,left:ctx.judgment}],'action');
  gameHit(b,ctx,power);
  gameRecordGuestAction(b,ctx);
}
function gameGuardClashReach(b,card,guard,attacker,attackCard,victim){
  return gameAlive(attacker)&&gameAlive(victim)&&gameReach(b,attackCard,attacker,guard)&&
    (guard.id===victim.id||!attackCard.unredirectable&&gameReach(b,card,guard,victim));
}
function gameCover(b,attacker,target,attackCard=b.intent.card){
  const {card:offense}=projectBattleCard(attackCard,attacker.cardAdjustments,b.round);
  if(offense.support||offense.suppressDefense||offense.unredirectable)return false;
  const options=[];
  for(const unit of Object.values(b.units)){
    if(unit===target||unit.enemy!==target.enemy||!gameAlive(unit)||unit.blockedRounds||(unit.zero&&unit.zero!=='crisis'))continue;
    for(const [index,charge] of (unit.cover||[]).entries()){
      const card=charge.adjustedCard||unit.library[charge.card??charge];
      if(cardUsable(unit,card)&&!card.unredirectable&&(!charge.target||charge.target===target.id)&&gameReach(b,card,unit,target)){
        options.push({unit,index,card,charge,designated:!!charge.target});
      }
    }
  }
  options.sort((a,c)=>Number(c.designated)-Number(a.designated)||gameDistance(a.unit,target)-gameDistance(c.unit,target));
  const choice=options[0];
  if(!choice)return false;
  const {unit,index,card,charge}=choice;
  unit.cover.splice(index,1);
  gamePose(b,unit,'guard');
  const ctx=gameContext(unit,card,[target]);
  ctx.discarded=charge.discarded||0;
  ctx.paidHealth=charge.paidHealth||0;
  ctx.paidMind=charge.paidMind||0;
  ctx.mindPaymentSucceeded=charge.mindPaymentSucceeded;
  ctx.mod+=charge.powerBonus||0;
  ctx.powerPercent=charge.powerPercent||0;
  Object.assign(ctx,charge.powerStages);
  ctx.localPowerAdjustments=charge.localPowerAdjustments;
  ctx.copyId=charge.copyId;
  gameLog(b,unit.name+' · 원호 방어 1 소모 → '+target.name+' 대신 합');
  const incoming=gameEnemyAction(b,attacker,unit,attackCard);
  if(!gameAlive(attacker))return true;
  incoming.clashOpponent=unit.id;
  gameClashEffects(b,ctx,incoming);
  if(!gameAlive(unit)||!gameAlive(attacker))return true;
  const {ours:defense,theirs:attack,broken}=gameRollClash(b,ctx,incoming);
  if(broken&&(unit.library[card.id]||gameAuxHand(unit).includes(card.id))){
    const index=unit.auxHand?.indexOf(card.id)??-1;
    if(index>=0)unit.auxHand.splice(index,1);
    const stored=unit.grave.indexOf(card.id);
    if(stored>=0)unit.grave.splice(stored,1);
    gamePlaceCards(b,unit,'exile',[card.id],false,undefined,'field',true);
  }
  gameLog(b,'합 '+unit.name+' '+defense+' : '+attack+' '+attacker.name+' (원호 방어)');
  ctx.clashDifference=defense-attack;
  unit.clashStreak=defense>attack?(unit.clashStreak||0)+1:0;
  const outcome=defense>attack?'win':defense===attack?'tie':'lose';
  gameTriggers(b,ctx,outcome,attacker);
  gamePassives(b,ctx.actor,outcome,attacker,ctx);
  if(defense<attack)gameHit(b,incoming,attack,true);
  for(const [plan,waiting] of b.waitingCards?.get(unit.id)||[]){
    if(waiting.coverCharge===charge)b.waitingCards.get(unit.id).delete(plan);
  }
  if(gameAlive(unit))gameProof(b,unit,'protect');
  return true;
}
function gameRandomCardTargets(b,unit,card){
  const candidates=unit.collapsed?collapseTargets({...card,target:'area'},unit,Object.values(b.units),gameBattleWalls(b)):
    gameAllowedTargets(b,unit,card);
  return gameShuffle(candidates).slice(0,gridTargetLimit(card));
}
function gameReplacement(b,u,original,plan,moved,originalTargets){
  const before=gameContext(u,original,originalTargets,moved);
  before.targetTile=plan.targetTile;
  for(const target of originalTargets.length?originalTargets:[null])gameTriggers(b,before,'replace',target);
  gamePassives(b,u,'replace',originalTargets[0]||null,before);
  if(!gameAlive(u))return;
  const pending=u.delayedReplacements||[];
  const sources=[...pending.map(entry=>({...entry.card,effects:[entry.effect]})),original,...(u.passives||[]).map(gamePassiveSource)];
  for(const source of sources){
    const rules=source.effects.filter(effect=>effect.kind==='replaceCard'&&(!effect.fromCardId||gameCardMatches(original,effect.fromCardId)));
    if(!rules.length)continue;
    const ctx=gameContext(u,source,originalTargets,moved);
    ctx.actionCard=original;
    ctx.actionGroups=original.target==='tile'?gameTileGroups(b,original,u,plan.targetTile):null;
    const target=originalTargets.find(unit=>unit.id!==u.id)||
      plan.targets?.map(id=>b.units[id]).find(unit=>gameAlive(unit)&&unit.id!==u.id);
    for(const effect of gameRunBlocks(b,ctx,target,rules)){
      const card=u.library[effect.replacementId];
      if(!card||card.id===original.id||!cardUsable(u,card))continue;
      const nearest=gameAllowedTargets(b,u,card).sort((a,c)=>gameDistance(u,a)-gameDistance(u,c)||a.pos-c.pos);
      const limit=gridTargetLimit(card);
      const guard=card.role==='guard';
      const targetTile=card.target==='tile'?
        [plan.targetTile,...originalTargets.map(unit=>unit.pos),gameChooseTile(b,card,u)]
          .find(tile=>gridValid(tile)&&!b.walls.includes(tile)&&gameReach(b,card,u,{pos:tile})):undefined;
      if(card.target==='tile'&&targetTile==null)continue;
      const targets=gridRandomTarget(card)?gameRandomCardTargets(b,u,card):card.target==='tile'?gameGroupUnits(gameTileGroups(b,card,u,targetTile)):guard?[u]:u.collapsed&&card.role!=='counter'?collapseTargets(card,u,Object.values(b.units),gameBattleWalls(b)):
        limit?[...new Set([...originalTargets.filter(unit=>nearest.includes(unit)),...nearest])].slice(0,limit):nearest;
      if(!targets.length&&card.target!=='tile')continue;
      const copyId=card.effects.some(row=>row.kind==='copyChosen')?(u.hand.includes(plan.copyId)?plan.copyId:u.hand[0]):null;
      if(card.effects.some(row=>row.kind==='copyChosen')&&!copyId)continue;
      const subject=effect.to==='self'?u:target;
      if(subject)gameApplyEffect(b,ctx,'replace',target,0,effect,subject);
      if(ctx.replaced){
        if(pending.some(entry=>entry.effect===effect))u.delayedReplacements=pending.filter(entry=>entry.effect!==effect);
        gameLog(b,u.name+' · '+original.name+' → '+card.name+'으로 발동');
        return {card,targets,copyId,targetTile,protectedId:guard&&original.role==='guard'?plan.targets?.[0]:null};
      }
    }
  }
}
function gameAutomaticTargets(b,ctx,unit,card,effect,eventTarget){
  const condition=target=>!effect.autoTargetCondition||gameFlowTestValue(b,ctx,target,effect.autoTargetCondition,effect);
  const guard=card.role==='guard',tileCard=card.target==='tile';
  const validTile=tile=>gridValid(tile)&&!gameBattleWalls(b).includes(tile)&&gridCardInRange(card,unit.pos,tile);
  const stackValue=target=>effect.autoTargetStackMetric==='power'?stackPotency(target,effect.autoTargetStack):target.stacks?.[effect.autoTargetStack]||0;
  const test=effect.autoTargetStackTest||'any',side=effect.autoTargetSide||'card';
  const filter=target=>{
    if(side==='self'&&target!==unit||side==='enemy'&&target.enemy===unit.enemy||
      ['ally','otherAlly'].includes(side)&&target.enemy!==unit.enemy||side==='otherAlly'&&target===unit)return false;
    if(test==='any')return true;
    const value=stackValue(target);
    const inside=value>=effect.autoTargetStackMin&&value<=effect.autoTargetStackMax;
    return test==='present'?value>0:test==='absent'?value===0:test==='inside'?inside:!inside;
  };
  const tileGroups=tile=>gameGroupUnits(gameTileGroups(b,card,unit,tile));
  const all=Object.values(b.units);
  const allowed=guard?all.filter(target=>target!==unit&&target.enemy===unit.enemy&&gameAlive(target)&&gameReach(b,card,unit,target)):
    tileCard?all.filter(target=>gameAlive(target)&&validTile(target.pos)&&tileGroups(target.pos).includes(target)):
    unit.collapsed?collapseTargets({...card,target:'area'},unit,all,gameBattleWalls(b)):gameAllowedTargets(b,unit,card);
  const fixedTarget=targets=>{
    const matches=effect.autoTarget!=='condition'||targets.every(target=>filter(target)&&condition(target));
    const fallback=effect.autoTargetFallback&&effect.autoTargetFallback!=='skip';
    return {targets:matches||fallback?targets:[],tile:null};
  };
  if(['counter','evade'].includes(card.role))return fixedTarget([unit]);
  if(card.target==='self'&&!guard)return fixedTarget(unit.collapsed?[unit]:gameAllowedTargets(b,unit,card));
  const candidates=allowed.filter(filter);
  const originals=ctx.originalTargets||ctx.targets||[];
  const plan=b.plans?.[ctx.actor.id];
  const fromEvent=eventTarget||originals[0];
  const distanceOrigin=effect.autoDistanceOrigin||'caster';
  const distancePos=distanceOrigin==='tile'?ctx.targetTile??plan?.autoTargetTile:
    distanceOrigin==='target'?fromEvent?.pos:unit.pos;
  const distance=target=>gridValid(distancePos)?gridDistance(distancePos,target.pos):0;
  const tie=(a,c)=>distance(a)-distance(c)||a.pos-c.pos;
  const names=(effect.autoTargetNames||'').split(', ');
  const nameIndex=target=>names.indexOf(target.name.normalize('NFKC'));
  const scoreExpr=effect.numberExprs?.autoTargetScore;
  const limit=guard?1:gridTargetLimit(card)||Infinity;
  const count=Math.min(limit,effect.autoTargetCount||Infinity);
  function choose(mode){
    if(['nearest','farthest','condition'].includes(mode)&&!gridValid(distancePos))return {targets:[],tile:null};
    let picks;
    if(mode==='condition')picks=candidates.filter(condition).sort(tie);
    else if(mode==='same')picks=originals.filter(target=>candidates.includes(target));
    else if(mode==='eventOnly')picks=candidates.includes(eventTarget)?[eventTarget]:[];
    else if(mode==='manual')picks=(plan?.autoTargets||[]).map(id=>b.units[id]).filter(target=>candidates.includes(target));
    else if(mode==='named')picks=candidates.filter(target=>nameIndex(target)>=0).sort((a,c)=>nameIndex(a)-nameIndex(c)||tie(a,c));
    else if(mode==='random')picks=gameShuffle(candidates);
    else{
      const formula=target=>scoreExpr?gameFlowValue(b,ctx,target,scoreExpr,effect.hitIndex):effect.autoTargetScore||0;
      const scorers={event:target=>target===fromEvent?-1:0,nearest:distance,farthest:target=>-distance(target),
        lowestHp:target=>target.hp,highestHp:target=>-target.hp,lowestRatio:target=>target.hp/target.maxHp,
        highestRatio:target=>-target.hp/target.maxHp,lowestMind:target=>target.mind??0,highestMind:target=>-(target.mind??0),
        mostStacks:target=>-stackValue(target),fewestStacks:stackValue,highestValue:target=>-formula(target),lowestValue:formula};
      const score=scorers[mode]||scorers.event;
      picks=candidates.map(target=>({target,value:score(target)})).sort((a,c)=>a.value-c.value||tie(a.target,c.target)).map(entry=>entry.target);
      if(guard&&mode==='event')picks=picks.filter(target=>target===fromEvent);
    }
    if(!tileCard)return {targets:picks.slice(0,count),tile:null};
    const selected=mode==='manual'?plan?.autoTargetTile:mode==='same'?ctx.targetTile:
      mode==='event'||mode==='eventOnly'?(mode==='event'?fromEvent:eventTarget)?.pos:null;
    const selectedUnit=mode==='event'?fromEvent:eventTarget;
    if(validTile(selected)&&(test==='any'&&side==='card'||tileGroups(selected).some(filter))&&
      (mode!=='eventOnly'&&mode!=='event'||candidates.includes(selectedUnit)||mode==='event'&&test==='any'&&side==='card'))
      return {targets:[],tile:selected};
    const strict=['same','eventOnly','manual','named','condition'].includes(mode);
    return {targets:[],tile:picks[0]?.pos??(!strict&&test==='any'&&side==='card'?gameChooseTile(b,card,unit):null)};
  }
  const mode=effect.autoTarget||'event';
  const first=choose(mode);
  if(first.targets.length||first.tile!=null)return first;
  const fallback=effect.autoTargetFallback;
  if(fallback&&fallback!=='skip'&&fallback!==mode)return choose(fallback);
  return first;
}
function gameAutomaticPlan(b,ctx,unit,selection,effect,eventTarget){
  const {zone,id,virtual}=selection;
  const original=gameCombatCard(selection.card);
  const {card,used:cardChanges}=projectBattleCard(original,unit.cardAdjustments,b.round,'automatic');
  const spawned=effect.autoSource==='createCopy';
  const copy=spawned||effect.autoSource==='copy'||['library','field'].includes(zone)||virtual;
  if(zone==='hand'&&unit.sealedHighest?.round===b.round&&unit.sealedHighest.index===selection.index)return;
  if(!gameCanPlan(unit)||!cardUsable(unit,card,b.round)||(card.concept||card.refill)&&unit.mind<gameRuleCost(b,unit,card)||
    (unit.censusSeals||[]).some(seal=>seal.through>=b.round&&seal.name===card.name)||b.encounter?.censusBan?.includes(card.name))return;
  const chain=b.automaticCardChain;
  const key=unit.id+':'+(card.tagOrigin||card.id);
  if(chain?.size>=12||chain?.has(key)||(!copy&&b.activeCards?.some(ctx=>ctx.actor===unit&&ctx.originId===id&&ctx.temporary)))return;
  if(b.automaticCardUses>=64)return;
  const {targets,tile:targetTile}=gameAutomaticTargets(b,ctx,unit,card,effect,eventTarget);
  const automaticCover=card.role==='guard'&&(!effect.autoTarget||effect.autoTarget==='event');
  if(card.target==='tile'?targetTile==null:!automaticCover&&!targets.length)return;
  const payer=effect.autoPayer==='self'?ctx.actor:unit;
  const cost=effect.autoCost==='custom'?effect.autoActionCost:effect.autoCost==='normal'&&!card.freeAction?1:0;
  const copyId=unit.hand.find((other,index)=>index!==selection.index||zone!=='hand'||copy);
  if(card.effects.some(effect=>effect.kind==='copyChosen')&&!copyId)return;
  return {card,copy,spawned,cardChanges,copyTags:effect.autoCopyTags,key,payer,cost,plan:{card:id,targets:targets.map(target=>target.id),targetTile,copyId}};
}
function gameActivateAutomaticCard(b,unit,selection,auto){
  const chain=b.automaticCardChain??=new Set();
  const shock=b.shock;
  chain.add(auto.key);
  b.automaticCardUses=(b.automaticCardUses||0)+1;
  try{
    if(!gameSpendActions(b,auto.payer,auto.cost))return;
    b.shock={};
    const action={...selection,...auto};
    if(auto.spawned){
      action.id=gameId();
      const cardTags=[...new Set([...(auto.card.cardTags||[]),...(auto.copyTags||[])])].slice(0,maxCardTags);
      unit.library[action.id]={...selection.card,id:action.id,tagOrigin:auto.card.id,cardTags};
      action.card={...auto.card,cardTags};
    }
    const ctx=gamePrepareAction(b,unit,auto.plan,0,action);
    if(!ctx)return;
    if(['guard','counter','evade'].includes(ctx.card.role)){
      if(b.counterPlans)(b.autoReactionContexts??=[]).push(ctx);
      else{
        const {card,originId,autoCopy,rulePaid,discarded,paidHealth,paidMind,mindPaymentSucceeded,mod,destination,copyId,localPowerAdjustments,transferred}=ctx;
        const power=Object.fromEntries(stagedPowerEffects.flatMap(kind=>[kind,kind+'Percent']).concat('powerPercent').filter(key=>ctx[key]).map(key=>[key,ctx[key]]));
        (b.pendingAutomaticReactions??=[]).push({actorId:unit.id,card,originId,autoCopy,rulePaid,discarded,paidHealth,paidMind,mindPaymentSucceeded,mod,destination,copyId,localPowerAdjustments,transferred,power});
        gameRemoveActiveCard(b,ctx);
      }
      return;
    }
    if(gameAlive(unit))gameUnopposedAttack(b,ctx);
    gameFinishCard(b,ctx);
  }finally{
    if(shock===undefined)delete b.shock;else b.shock=shock;
    chain.delete(auto.key);
    if(!chain.size)delete b.automaticCardChain;
  }
}
function gameRemoveActiveCard(b,ctx){
  const index=b.activeCards?.indexOf(ctx)??-1;
  if(index>=0)b.activeCards.splice(index,1);
  if(!b.activeCards?.length)delete b.activeCards;
}
function gameRestoreAutomaticReactions(b){
  const pending=b.pendingAutomaticReactions||[];
  delete b.pendingAutomaticReactions;
  for(const {actorId,card,power,...saved} of pending){
    const actor=b.units[actorId];
    if(!actor)continue;
    const ctx=Object.assign(gameContext(actor,card,[actor]),saved,power,{autoPlayed:true});
    (b.activeCards??=[]).push(ctx);
    (b.autoReactionContexts??=[]).push(ctx);
    if(!gameAlive(actor)||card.role==='guard')continue;
    const reactions=card.role==='counter'?b.counterPlans:b.evasionPlans;
    const queue=reactions.get(actor.id)||[];
    queue.push(ctx);
    reactions.set(actor.id,queue);
  }
}
function gamePrepareAction(b,u,plan,moved,automatic){
  const waiting=b.waitingCards?.get(u.id);
  waiting?.delete(plan);
  if(!plan?.card||plan.vanished||!gameCanPlan(u))return;
  const storedCard=u.library[plan.card];
  const projected=automatic?{card:automatic.card,used:automatic.cardChanges||[]}:
    projectBattleCard(gameCombatCard(storedCard),u.cardAdjustments,b.round);
  const baseCard=projected.card;
  if(!baseCard)return;
  if(baseCard.target==='tile'&&plan.targetTile==null){
    const aimed=b.units[plan.targets?.[0]]?.pos;
    const targetTile=gridValid(aimed)&&gridCardInRange(baseCard,u.pos,aimed)?aimed:gameChooseTile(b,baseCard,u);
    plan={...plan,targetTile};
  }
  const original=plan.targetTile!=null&&gridCanAimTile(baseCard)&&baseCard.target!=='tile'?{...baseCard,target:'tile',clash:false}:baseCard;
  if(!cardUsable(u,original,b.round))return;
  if(!automatic&&u.defenseSkip>0&&!original.freeAction){u.defenseSkip--;gameLog(b,u.name+' · 구르기로 행동 1회 봉쇄');return;}
  const selectedHand=plan.handChoice?.startsWith('hand:');
  const selectedAux=plan.handChoice?.startsWith('aux:');
  const trackedIndex=u.plannedHandSlots?.get(plan);
  const selectedIndex=selectedHand?trackedIndex??Number(plan.handChoice.slice(5)):-1;
  const unsealed=!(u.sealedHighest?.round===b.round&&u.sealedHighest.index===selectedIndex);
  const handIndex=selectedAux?-1:selectedHand&&u.hand[selectedIndex]===plan.card&&unsealed?selectedIndex:trackedIndex===-1?-1:gameHandCardIndex(u,plan.card,b.round);
  const temporary=!automatic&&handIndex<0;
  if(!automatic&&temporary&&(selectedHand||!gameAuxHand(u).includes(plan.card))){
    gameLog(b,u.name+' · '+original.name+'이 손패에 없어 행동을 건너뜁니다.');
    return;
  }
  if(!automatic&&!gameSpendActions(b,u,original.freeAction?0:1,false)){
    const name=original.gmOnly?original.publicName||'숨겨진 카드':original.name;
    gameLog(b,u.name+' · 행동력 부족으로 '+name+' 사용을 건너뜁니다.');
    return;
  }
  if(projected.used.length)u.cardAdjustments=spendBattleCardChanges(u.cardAdjustments,projected.used);
  const from=automatic?.zone==='auxHand'?'aux':automatic?.zone||(temporary?'aux':'hand');
  const originId=automatic?.id||plan.card;
  if(automatic&&!automatic.copy){
    if(from==='hand')gameSpliceHand(u,automatic.index,1);
    else u[automatic.zone].splice(automatic.index,1);
  }else if(!automatic&&!temporary)gameSpliceHand(u,handIndex,1);
  if(!automatic?.copy||automatic.spawned)gameCardMove(b,u,automatic?.spawned?'created':from,'field',[originId]);
  const abandon=()=>{
    if(automatic?.copy&&!automatic.spawned)return;
    if(temporary)gameCardMove(b,u,'field','aux',[originId]);
    else gamePlaceCards(b,u,'grave',[originId]);
  };
  const randomTarget=gridRandomTarget(original);
  let originalTargets=randomTarget?gameRandomCardTargets(b,u,original):original.target==='tile'?gameGroupUnits(gameTileGroups(b,original,u,plan.targetTile)):
    ['guard','counter'].includes(original.role)?[u]:automatic?plan.targets.map(id=>b.units[id]):
    u.collapsed?[]:!gridTargetLimit(original)?gameAllowedTargets(b,u,original):
      plan.targets.map(id=>b.units[id]).filter(v=>gameAlive(v)&&gameReach(b,original,u,v)&&
        (!projected.used.length||gameAllowedTargets(b,u,original).includes(v))).slice(0,gridTargetLimit(original));
  if(projected.used.length&&!randomTarget&&gridTargetLimit(original)&&!originalTargets.length&&!u.collapsed&&!automatic)
    originalTargets=gameAllowedTargets(b,u,original).sort((a,c)=>gameDistance(u,a)-gameDistance(u,c)).slice(0,gridTargetLimit(original));
  if(original.autoNearest)originalTargets=originalTargets.sort((left,right)=>gameDistance(u,left)-gameDistance(u,right)).slice(0,1);
  const replacement=original.unredirectable?null:gameReplacement(b,u,original,plan,moved,originalTargets);
  const card=replacement?.card||original;
  const targets=replacement?.targets||originalTargets;
  if(!gameAlive(u)||!cardUsable(u,card,b.round)){
    abandon();
    return;
  }
  if(automatic||card.role!=='assist'){
    gameTriggerCardMark(b,u,card);
    if(!gameAlive(u)){
      abandon();
      return;
    }
  }
  if(card.stackCost){
    gameTakeStacks(u,card.stackCost.tag,card.stackCost.count);
    gameLog(b,u.name+' · '+card.stackCost.tag+' '+card.stackCost.count+' 소모');
  }
  if(card.cooldown)(u.cardCooldowns??={})['card:'+ (card.cooldownGroup||card.id)]=b.round+card.cooldown;
  gameCollectorUse(b,u);
  const release=applauseAttack(card)&&u.applauseRelease?.round===b.round?u.applauseRelease:null;
  const surcharge=u.conceptCost?.through===b.round?u.conceptCost.amount:0;
  const blackInk=b.encounter?.id==='artist01'&&b.encounter.aura==='black'?2:0;
  const inkMark=u.inkCostMark?.through===b.round&&u.inkCostMark.id===card.id;
  if(surcharge)delete u.conceptCost;
  const baseMindCost=baseCardMindCost(u,card,b.round);
  const discount=discountMindCost(u,baseMindCost,'card',b.round);
  gameConsumeMindDiscount(u,discount.applied);
  const paid=discount.cost*(inkMark?2:1)+surcharge+blackInk;
  if(inkMark)delete u.inkCostMark;
  if(u.applauseRefund?.through===b.round&&u.applauseRefund.id===card.id){
    gameMental(b,u,2);
    delete u.applauseRefund;
  }
  if(release)delete u.applauseRelease;
  if(card.cost&&u.ruleHalfCost>=b.round)delete u.ruleHalfCost;
  if(card.cost&&u.scribeDiscount>=b.round)delete u.scribeDiscount;
  if(discount.cost<baseMindCost)gameLog(b,u.name+' · 기본 정신력 비용 '+(baseMindCost-discount.cost)+' 감소');
  if(paid){gameMental(b,u,-paid,true);gameLog(b,u.name+(card.concept?' 개념구':card.refill?' 재작성 카드':' 혹사')+' · 정신력 -'+paid);}
  const ctx=gameContext(u,card,targets,moved);
  ctx.rulePaid=paid;
  ctx.applauseHurt=u.applauseHurt||0;
  if(release){ctx.mod+=release.power;ctx.applauseCrit=release.crit;}
  gameCountCardUse(b,ctx);
  ctx.waitingPlan=plan;
  waiting?.set(plan,ctx);
  const reactionCardId=card===original?originId:card.id;
  if(card.effects.some(effect=>effect.reactionRounds||effect.numberExprs?.reactionRounds)&&u.library[reactionCardId]){
    const reactions=u.cardReactions??={};
    if(!card.effects.some(effect=>effect.durationPolicy||effect.durationCap||effect.numberExprs?.durationCap))reactions[reactionCardId]=b.round;
    else{
      const previous=reactions[reactionCardId];
      const windows=typeof previous==='object'?previous:{};
      for(const [index,effect] of card.effects.entries()){
        if(!['struck','hurt'].includes(effect.when))continue;
        const rounds=effect.numberExprs?.reactionRounds?
          bounded(Math.trunc(gameFlowValue(b,ctx,u,effect.numberExprs.reactionRounds)),0,maxStatusRounds):effect.reactionRounds||0;
        if(!rounds)continue;
        const cap=effect.numberExprs?.durationCap?
          bounded(Math.trunc(gameFlowValue(b,ctx,u,effect.numberExprs.durationCap)),0,maxDurationCap):effect.durationCap;
        const old=typeof previous==='number'?previous+rounds-1:windows[index];
        const through=gameRenewThrough(b.round,old,rounds,{...effect,durationCap:cap});
        if(through!==undefined)windows[index]=through;
      }
      reactions[reactionCardId]=windows;
    }
  }
  ctx.originId=originId;
  ctx.autoPlayed=!!automatic;
  ctx.autoCopy=automatic?.copy&&!automatic.spawned;
  if(!replacement)ctx.tagSelections=plan.tagSelections;
  if(card.target==='tile'){
    ctx.targetTile=replacement?replacement.targetTile:plan.targetTile;
    ctx.actionGroups=gameActionGroups(b,ctx);
  }
  if(card.id===original.id)Object.assign(ctx,b.actionPreparations?.get(plan));
  const baseMod=ctx.mod;
  ctx.temporary=temporary;
  ctx.virtualCard=temporary&&!u.auxHand?.includes(originId);
  ctx.copyId=replacement?replacement.copyId:plan.copyId;
  ctx.goal=plan.pos;
  ctx.intercept=plan.intercept===true;
  ctx.foeIntent=plan.foeIntent;
  const clashFoe=b.units[b.intentQueue?.find(intent=>intent.id===plan.foeIntent)?.attacker||'enemy'];
  const defendingInClash=plan.clash&&card.role==='guard';
  ctx.clash=plan.clash&&!gridRandomTarget(card)&&card.clash&&gameAlive(clashFoe)&&(defendingInClash?card.clash:
    (!replacement||card.clash&&targets.includes(clashFoe))&&gameReach(b,card,u,clashFoe));
  (b.activeCards??=[]).push(ctx);
  gameLog(b,u.name+' · '+(card.gmOnly?(card.publicName||'숨겨진 카드'):card.name)+(automatic?' 자동 발동':''));
  if(card.role!=='defense'&&(automatic||card.role!=='assist'))gamePassives(b,u,'use',targets[0]||null,ctx);
  if(card.role==='guard')u.guardRound=b.round;
  if(card.role==='guard'&&!defendingInClash){
    const protectedId=(replacement?replacement.protectedId:plan.targets?.[0])||null;
    ctx.coverCharge={card:card===original?originId:card.id,target:protectedId,copyId:ctx.copyId};
    (u.cover??=[]).push(ctx.coverCharge);
    gameLog(b,u.name+' · 원호 방어 1 획득 (보유 '+u.cover.length+') · '+(protectedId?b.units[protectedId].name+' 지정':'자동'));
  }
  if(card.role==='evade'&&b.evasionPlans){
    const evasions=b.evasionPlans.get(u.id)??[];
    evasions.push(ctx);
    b.evasionPlans.set(u.id,evasions);
    gameLog(b,u.name+' · 회피 준비');
  }
  if(card.role==='counter'&&b.counterPlans){
    const planned=b.counterPlans.get(u.id)??[];
    planned.push(ctx);
    b.counterPlans.set(u.id,planned);
    gameLog(b,u.name+' · 반격 준비');
  }
  if(card.role!=='defense'&&(automatic||(!u.collapsed&&card.role!=='assist')||['guard','counter','evade'].includes(card.role))){
    if(card.role==='counter')gameTriggers(b,ctx,'use',u);
    else if(targets.length){for(const target of targets)gameTriggers(b,ctx,'use',target);}
    else gameTriggers(b,ctx,'use',null);
  }
  if(ctx.coverCharge){
    const charge=ctx.coverCharge;
    charge.discarded=ctx.discarded;
    charge.paidHealth=ctx.paidHealth;
    charge.paidMind=ctx.paidMind;
    charge.mindPaymentSucceeded=ctx.mindPaymentSucceeded;
    charge.powerBonus=ctx.mod-baseMod;
    charge.powerPercent=ctx.powerPercent||0;
    charge.localPowerAdjustments=ctx.localPowerAdjustments;
    if(projected.used.length||ctx.card!==card)charge.adjustedCard=ctx.card;
    charge.powerStages=Object.fromEntries(stagedPowerEffects.flatMap(kind=>[kind,kind+'Percent']).filter(key=>ctx[key]).map(key=>[key,ctx[key]]));
  }
  return ctx;
}
function gameEnemyTarget(b){
  const intent=b.intent;
  if(!intent||intent.vanished||b.encounter?.id==='wingedCatDummy'||gameIsPaper(b)||gameIsSurvival(b))return;
  if(gameNewConcept(b)&&intent.card.id===firstStopCards.stopWait.id)return;
  const enemy=b.units.enemy,target=b.units[intent.target];
  if(!gameAlive(enemy)||enemy.defenseSkip>0||gameActionsLeft(enemy)<=0)return;
  if(gameIsBright(b)&&brightScripted.has(intent.card.id))return;
  if(gameIsRail(b)||gameIsFirstStop(b)||gameIsCollector(b)&&b.encounter.breakRound===b.round)return;
  const {card,used}=projectBattleCard(intent.card,enemy.cardAdjustments,b.round);
  if(enemy.rewardSeals?.some(seal=>seal.round===b.round&&seal.name===card.name))return;
  if(gameNewConcept(b)&&card.support)return gameAlive(target)?target:enemy;
  if(used.length){
    if(card.target==='tile')return gameChooseTile(b,card,enemy)==null?undefined:gameAlive(target)?target:enemy;
    const candidates=gameAllowedTargets(b,enemy,card);
    return candidates.includes(target)?target:candidates[0];
  }
  if(gameAlive(target)&&gameReach(b,card,enemy,target))return target;
  if(!gameNewConcept(b)||card.unredirectable)return;
  return gameConceptParty(b).filter(unit=>gameReach(b,card,enemy,unit))
    .sort((a,c)=>gameDistance(enemy,a)-gameDistance(enemy,c))[0];
}
function gameResolveClash(b,duelist,enemy,target,attackCard){
  b.shock={};
  const defending=duelist.card.role==='guard';
  if(defending)gamePose(b,duelist.actor,'guard');
  if(duelist.intercept)gameLog(b,duelist.actor.name+' · '+target.name+'의 예고 공격 가로채기');
  const incoming=gameEnemyAction(b,enemy,duelist.intercept?duelist.actor:target,attackCard);
  if(!gameAlive(enemy))return true;
  incoming.clashOpponent=duelist.actor.id;
  duelist.clashOpponent=enemy.id;
  gameClashEffects(b,duelist,incoming);
  if(!gameAlive(duelist.actor)||!gameAlive(enemy)){
    duelist.done=true;
    b.waitingCards?.get(duelist.actor.id)?.delete(duelist.waitingPlan);
    return true;
  }
  const {ours,theirs}=gameRollClash(b,duelist,incoming);
  gameLog(b,'합 '+duelist.actor.name+' '+ours+' : '+theirs+' '+enemy.name.replace(/^존속의 /,''));
  duelist.clashDifference=ours-theirs;
  const win=ours>theirs, tie=ours===theirs;
  if(win||tie)gameProof(b,duelist.actor,'face');
  duelist.actor.clashStreak=win?(duelist.actor.clashStreak||0)+1:0;
  const outcome=win?'win':tie?'tie':'lose';
  gameTriggers(b,duelist,outcome,enemy);
  gamePassives(b,duelist.actor,outcome,enemy,duelist);
  if(win){
    if(defending)gameLog(b,duelist.actor.name+' · 원호 방어 합 승리 · '+enemy.name+'의 행동 취소');
    else{gameHit(b,duelist,ours);if(target!==duelist.actor&&duelist.actor.zero!=='crisis')gameMental(b,duelist.actor,5);}
  }
  if(!win&&!tie){
    gameHit(b,incoming,theirs);
    if(!defending&&duelist.minimumHitRolls&&gameAlive(duelist.actor)){
      duelist.hitRolls=duelist.minimumHitRolls;
      duelist.allowedHitIndices=new Set(duelist.hitRolls.flatMap((_,index)=>
        !duelist.brokenHits?.has(index+1)&&(duelist.card.unstoppable||duelist.unstoppableHits?.has(index+1))?[index+1]:[]));
      const minimum=duelist.hitRolls.reduce((sum,value,index)=>sum+(duelist.allowedHitIndices.has(index+1)?value:0),0);
      gameLog(b,duelist.actor.name+' · 저지불가 발동 · 최소 위력 '+minimum);
      b.shock={};
      if(duelist.allowedHitIndices.size)gameHit(b,duelist,minimum);
      delete duelist.allowedHitIndices;
    }
  }
  duelist.done=true;
  b.waitingCards?.get(duelist.actor.id)?.delete(duelist.waitingPlan);
}
function gameRailActions(b,contexts,pending){
  const matched=new Set();
  const party=()=>Object.values(b.units).filter(unit=>!unit.enemy&&gameAlive(unit));
  const run=(intent,duelist=null,extra=false)=>{
    const foe=b.units[intent.attacker], target=b.units[intent.target], card=intent.card;
    if(intent.vanished||!gameAlive(foe)||foe.blockedRounds||!party().length||
      foe.rewardSeals?.some(seal=>seal.round===b.round&&seal.name===card.name))return;
    b.shock={};
    gameLog(b,foe.name+' · '+card.name+(extra?' · 추가 행동':''));
    if(card.id==='railSignal'){
      const ctx=gameEnemyAction(b,foe,foe,card);
      gameJudgmentActivation(b,foe,card,b.foeOrder.slice(1).map(id=>b.units[id]).filter(gameAlive));
      if(!ctx.additionalRailActions)return;
      for(const ally of b.foeOrder.slice(1)){
        if(gameAlive(b.units[ally])){const next=gameRailIntent(b,b.units[ally],party());if(next)run(next,null,true);}
      }
      return;
    }
    if(card.id==='railWall'){
      gameEnemyAction(b,foe,foe,card);
      gameJudgmentActivation(b,foe,card);
      return;
    }
    if(!gameAlive(target))return;
    if(!gameReach(b,card,foe,target)){
      if(!foe.rooted)gameMove(b,foe,target.pos,b.encounter.leaderDownRound<b.round&&foe.id!=='enemy'?1:2,true);
      if(!gameReach(b,card,foe,target))return;
    }
    if(duelist&&gameAlive(duelist.actor)&&!duelist.actor.blockedRounds&&canClash(duelist,intent)){
      gameResolveClash(b,duelist,foe,target,card);
      return;
    }
    if(duelist&&duelist.card.role!=='guard'&&gameAlive(duelist.actor)&&!duelist.actor.blockedRounds)
      gameUnopposedAttack(b,duelist);
    if(card.id==='railScope'){
      gameEnemyAction(b,foe,target,card);
      gameJudgmentActivation(b,foe,card,[target]);
      return;
    }
    if(!extra&&gameCover(b,foe,target,card))return;
    const incoming=gameEnemyAction(b,foe,target,card);
    if(gameAlive(foe))gameUnopposedAttack(b,incoming);
  };
  const canClash=(ctx,intent)=>{
    const foe=b.units[intent.attacker],target=b.units[intent.target],card=intent.card;
    return ctx.clash&&ctx.foeIntent===intent.id&&gameAlive(ctx.actor)&&gameAlive(foe)&&gameAlive(target)&&!card.support&&
      (ctx.card.role==='guard'?gameGuardClashReach(b,ctx.card,ctx.actor,foe,card,target):
        gameReach(b,ctx.card,ctx.actor,foe)&&(ctx.actor===target||!card.unredirectable)&&gameReach(b,card,foe,ctx.actor));
  };
  const actions=pending.map(intent=>{
    const duelist=contexts.filter(ctx=>!matched.has(ctx)&&canClash(ctx,intent))
      .sort((left,right)=>gameSpeed(b,right.actor)-gameSpeed(b,left.actor))[0];
    if(duelist)matched.add(duelist);
    return {speed:Math.max(gameSpeed(b,b.units[intent.attacker]),gameSpeed(b,duelist?.actor)),anchors:[b.units[intent.attacker],duelist?.actor],run:()=>run(intent,duelist)};
  });
  return {actions,matched};
}
function gameSummonAction(b,unit){
  const rule=unit.summon;
  if(!gameCanPlan(unit)||rule.pattern==='idle'||!gameActionsLeft(unit))return;
  const cards=(rule.cardIds||unit.configuredDeck).map(id=>unit.library[id]).filter(Boolean);
  if(!cards.length)return;
  const card=cards[rule.pattern==='random'?gameRoll(cards.length)-1:rule.index++%cards.length];
  const effect={autoSource:'copy',autoTarget:rule.aim,autoCost:'normal'};
  const ctx=gameContext(unit,card,[]);
  const selection={zone:'library',id:card.id,card};
  let action=gameAutomaticPlan(b,ctx,unit,selection,effect,null);
  if(!action&&unit.move){
    const target=gameEffectRecipients(b,unit,'nearestEnemy')[0];
    if(target){gameMove(b,unit,target.pos,unit.move,true);action=gameAutomaticPlan(b,ctx,unit,selection,effect,null);}
  }
  if(action)gameActivateAutomaticCard(b,unit,selection,action);
}
function gameResolveWave(b,contexts,enemyIntents){
  const resolveCollapseCard=ctx=>{
    const {actor,card}=ctx;
    ctx.targets=collapseTargets(card,actor,Object.values(b.units),gameBattleWalls(b));
    if(ctx.targets.length)gameLog(b,actor.name+' · 붕괴 자동 표적 → '+ctx.targets.map(v=>v.name).join(', '));
    else gameLog(b,actor.name+' · 사거리 안에 붕괴 표적이 없습니다.');
    for(const victim of ctx.targets)gameTriggers(b,ctx,'use',victim);
  };
  const perform=ctx=>{
    if(ctx.done||!gameAlive(ctx.actor)||ctx.actor.blockedRounds)return;
    if(ctx.actor.collapsed&&ctx.card.target!=='tile'&&ctx.card.role!=='defense')resolveCollapseCard(ctx);
    b.shock={};
    gameUnopposedAttack(b,ctx);
  };
  const actions=[];
  const matched=new Set();
  if(b.summonWave!==b.round){
    b.summonWave=b.round;
    for(const unit of Object.values(b.units).filter(unit=>unit.summon&&gameAlive(unit))){
      actions.push({speed:gameSpeed(b,unit),anchors:[unit],run:()=>{
        const turns=gameActionsLeft(unit);
        for(let step=0;step<turns;step++)gameSummonAction(b,unit);
      }});
    }
  }
  if(enemyIntents.length&&gameIsRail(b)){
    const rail=gameRailActions(b,contexts,enemyIntents);
    actions.push(...rail.actions);
    for(const ctx of rail.matched)matched.add(ctx);
  }else if(enemyIntents.length){
    const enemy=b.units.enemy;
    const canClash=(ctx,target)=>{
      if(ctx.done||!gameAlive(target)||!gameAlive(enemy)||enemy.blockedRounds||!gameActionsLeft(enemy)||
        b.intent.card.support||b.intent.vanished||gameIsBright(b)&&brightScripted.has(b.intent.card.id)||
        gameIsFirstStop(b)||gameIsPaper(b)||gameIsSurvival(b)||gameIsCollector(b)&&b.encounter.breakRound===b.round)return false;
      const {card,used}=projectBattleCard(b.intent.card,enemy.cardAdjustments,b.round);
      if(used.length&&(!card.clash||!gameAllowedTargets(b,enemy,card).includes(ctx.actor)))return false;
      return ctx.clash&&gameAlive(ctx.actor)&&!ctx.actor.blockedRounds&&
      !['assist','counter','evade','defense'].includes(ctx.card.role)&&ctx.card.clash&&
      (ctx.card.role==='guard'?gameGuardClashReach(b,ctx.card,ctx.actor,enemy,card,target):
        gameReach(b,ctx.card,ctx.actor,enemy)&&(ctx.actor===target||!card.unredirectable)&&gameReach(b,card,enemy,ctx.actor));
    };
    const original=b.units[b.intent.target];
    const clashTarget=()=>gameEnemyTarget(b)||(gameAlive(original)&&contexts.some(ctx=>canClash(ctx,original))?original:null);
    const previewTarget=clashTarget();
    const duelist=previewTarget?contexts.filter(ctx=>canClash(ctx,previewTarget))
      .sort((left,right)=>gameSpeed(b,right.actor)-gameSpeed(b,left.actor))[0]:null;
    if(duelist)matched.add(duelist);
    actions.push({speed:Math.max(gameSpeed(b,enemy),gameSpeed(b,duelist?.actor)),anchors:[enemy,duelist?.actor],run:()=>{
      const target=clashTarget();
      if(target){
        if(duelist&&canClash(duelist,target)){
          gameResolveClash(b,duelist,enemy,target,b.intent.card);
          return;
        }
        b.shock={};
        if(!gameCover(b,enemy,target)){
          const incoming=gameEnemyAction(b,enemy,target);
          if(gameAlive(enemy)){
            if(gameNewConcept(b)&&incoming.card.support){
              gameLog(b,enemy.name+' · '+incoming.card.name);
              gameJudgmentActivation(b,enemy,incoming.card,incoming.targets);
            }else gameUnopposedAttack(b,incoming);
          }
        }
      }else if(gameAlive(enemy)&&!enemy.blockedRounds&&!gameIsBright(b)&&!gameIsPaper(b)&&!gameIsSurvival(b)&&
          !gameIsFirstStop(b)&&b.intent.card.id!==firstStopCards.stopWait.id){
        gameLog(b,enemy.name+' · '+b.intent.card.name+' · 사거리 안에 유효한 대상이 없습니다.');
      }
      if(duelist&&duelist.card.role!=='guard')perform(duelist);
    }});
  }
  for(const ctx of contexts){
    if(ctx.done||matched.has(ctx)||['guard','assist','counter','evade'].includes(ctx.card.role))continue;
    actions.push({
      speed:gameSpeed(b,ctx.actor),anchors:[ctx.actor],firstStrike:!!ctx.card.firstStrike,
      penalized:ctx.actor.guestPenalty?.card===ctx.card.id&&ctx.actor.guestPenalty.through>=b.round,
      player:true,run:()=>perform(ctx)
    });
  }
  const anchored=new Set(actions.flatMap(action=>action.anchors));
  for(const unit of Object.values(b.units)){
    if(gameAlive(unit)&&!anchored.has(unit))
      actions.push({speed:gameSpeed(b,unit),anchors:[unit],player:!unit.enemy,run:()=>{}});
  }
  const byActor=new Map(contexts.map(ctx=>[ctx.actor,ctx]));
  actions.sort((a,c)=>c.speed-a.speed||Number(!!c.firstStrike)-Number(!!a.firstStrike)||
    Number(!!a.penalized)-Number(!!c.penalized)||Number(!!c.player)-Number(!!a.player));
  for(const action of actions){
    for(const unit of action.anchors.filter(gameAlive))gameExecuteScheduledEffects(b,'actionTurn',unit,byActor.get(unit));
    action.run();
  }
  const alliedHit=b.allyHit;
  for(const ctx of contexts.filter(c=>c.card.role==='assist').sort((a,c)=>gameSpeed(b,c.actor)-gameSpeed(b,a.actor))){
    if(!alliedHit||!gameAlive(ctx.actor))continue;
    if(ctx.actor.collapsed&&ctx.card.target!=='tile')resolveCollapseCard(ctx);
    const tile=ctx.card.target==='tile';
    if(tile){
      ctx.actionGroups=gameActionGroups(b,ctx);
      ctx.targets=gameGroupUnits(ctx.actionGroups);
    }
    ctx.triggered=ctx.targets.some(v=>gameAlive(v)&&(tile||gameReach(b,ctx.card,ctx.actor,v)));
    if(ctx.triggered){
      b.shock={};gameLog(b,ctx.actor.name+' 원호 공격');
      gameTriggerCardMark(b,ctx.actor,ctx.card);
      if(!gameAlive(ctx.actor))continue;
      gamePassives(b,ctx.actor,'use',ctx.targets[0],ctx);
      if(!ctx.actor.collapsed)gameTriggers(b,ctx,'use',ctx.targets[0]);
      gameUnopposedAttack(b,ctx);
    }
  }
}
function gamePlanningEffects(b,party){
  const candidates=party.filter(unit=>gameCanPlan(unit)&&b.plans[unit.id]).map(unit=>{
    const choices=gamePlannedCards(b.plans[unit.id]).flatMap(plan=>{
      const card=unit.library[plan.card];
      if(!cardUsable(unit,card))return [];
      const targets=card.target==='tile'||plan.targetTile!=null&&gridCanAimTile(card)?gameGroupUnits(gameTileGroups(b,card,unit,plan.targetTile)):
        card.target==='self'?[unit]:(plan.targets||[]).map(id=>b.units[id]).filter(gameAlive);
      return [{card,targets,targetTile:plan.targetTile,plan}];
    });
    return {unit,choices};
  });
  for(const when of planningTimings){
    for(const {unit,choices} of candidates){
      if(!gameAlive(unit))continue;
      for(const {card,targets,targetTile,plan} of choices){
        if(!gameAlive(unit))break;
        if(plan.vanished)continue;
        const ctx=gameContext(unit,card,targets);
        ctx.targetTile=targetTile;
        for(const target of targets.length?targets:[null])gameTriggers(b,ctx,when,target);
        if(when==='decide')gamePassives(b,unit,when,targets[0]||null,ctx);
      }
      if(when==='confirm'){
        const first=choices[0];
        const ctx=gameContext(unit,first?.card,first?.targets||[]);
        ctx.targetTile=first?.targetTile;
        gamePassives(b,unit,when,first?.targets[0]||null,ctx);
      }
    }
  }
}
function gameResolve(b,members) {
  for(const unit of Object.values(b.units))stackVisualBattles.set(unit,b);
  const enemy=b.units.enemy;
  const party=Object.values(b.units).filter(u=>!u.enemy&&!u.summon&&gameAlive(u));
  b.allyHit=false;
  b.resolving=true;
  b.proofs=new Set();
  b.moved=new Set();
  b.fieldPaths=new Map();
  b.guestActions=[];
  b.exposedToAttack=new Set();
  b.poses=[];
  b.judgments=[];
  b.judgmentRound=b.round;
  b.counterPlans=new Map();
  b.evasionPlans=new Map();
  gameRestoreAutomaticReactions(b);
  for(const unit of Object.values(b.units))unit.pose=unit.hp?'idle':'down';
  gameLog(b,'라운드 '+b.round+' 처리');
  const paperUncollapsed=gameIsPaper(b)?party.filter(unit=>!unit.collapsed):[];
  for(const u of party)if(u.bot&&!b.plans[u.id]){
    if(gameCanPlan(u))b.plans[u.id]=gameBotTurn(b,u);
  }
  for(const unit of party)unit.plannedHandSlots=new Map(gamePlannedCards(b.plans[unit.id]).filter(plan=>plan.handChoice?.startsWith('hand:')).map(plan=>[plan,Number(plan.handChoice.slice(5))]));
  b.shock={};
  gamePlanningEffects(b,party);
  gameDeckEffects(b,'battleStart');
  b.actionPreparations=new Map();
  for(const actor of party)for(const plan of gamePlannedCards(b.plans[actor.id])){
    const card=actor.library[plan.card];
    if(!gameAlive(actor)||!card?.effects.some(gameNeedsActionPreparation))continue;
    const primary=plan.clash?b.units[b.intentQueue?.find(intent=>intent.id===plan.foeIntent)?.attacker||'enemy']:b.units[plan.targets?.[0]];
    const plannedActor={...actor,pos:plan.pos??actor.pos};
    const target=primary||gameAllowedTargets(b,plannedActor,card)
      .sort((a,c)=>gameDistance(plannedActor,a)-gameDistance(plannedActor,c))[0];
    const ctx=gameContext(actor,card,target?[target]:[]);
    ctx.actionPreparation=true;
    gameTriggers(b,ctx,'battleStart',target);
    const {unstoppableHits,hitDiceBonus,hitClashBonus,hitDamageBonus,localPowerAdjustments,localPowerSources}=ctx;
    b.actionPreparations.set(plan,{unstoppableHits,hitDiceBonus,hitClashBonus,hitDamageBonus,localPowerAdjustments,localPowerSources});
  }
  b.waitingCards=new Map(party.map(u=>[u.id,new Map(gamePlannedCards(b.plans[u.id])
    .filter(plan=>plan.card&&!plan.vanished&&u.library[plan.card])
    .map(plan=>[plan,{card:u.library[plan.card]}]))]));
  const contexts=[],movedThisTurn=new Map();
  for(const u of party) {
    const plan=b.plans[u.id];
    if(!gameAlive(u))continue;
    if(u.blockedRounds)continue;
    if(u.zero==='pending'){
      const candidates=Object.values(b.units).filter(v=>v!==u&&gameAlive(v));
      if(candidates.length){
        const near=Math.min(...candidates.map(v=>gameDistance(v,u)));
        const nearest=candidates.filter(v=>gameDistance(v,u)===near);
        const victim=nearest[gameRoll(nearest.length)-1];
        b.shock={};gameLog(b,u.name+' 폭주 → '+victim.name);
        const {bonus,faces}=gameRollPower(gameRampage.power);
        gameDamage(b,victim,Math.max(0,faces.reduce((sum,face)=>sum+face,bonus)-5),u,false,false,false,{kind:'strike'});
      }
      u.zero='spent';
      continue;
    }
    if(!gameCanPlan(u)||!plan)continue;
    if(u.zero==='crisis'){
      if(!plan.vow)continue;
      u.crisisVow??=plan.vow;
    }
    const moved=gameMove(b,u,plan.pos,u.move,true);
    if(moved)gameLog(b,u.name+' 이동 ' + moved + '칸');
    if(u.pos!==plan.pos)gameLog(b,u.name+' · 이동 경로가 막혀 예정 위치에 도착하지 못했습니다.');
    u.move-=moved;
    movedThisTurn.set(u.id,moved);
    u.movedLast=moved;
    const ctx=gamePrepareAction(b,u,gamePlannedCards(plan)[0],moved);
    if(ctx)contexts.push(ctx);
  }
  const isRail=gameIsRail(b);
  const enemyIntents=isRail?b.intentQueue:[b.intent];
  const speedWaves=new Map();
  for(const intent of enemyIntents){
    const clashes=party.flatMap(unit=>gamePlannedCards(b.plans[unit.id]).flatMap((plan,slot)=>
      plan.clash&&(!isRail||plan.foeIntent===intent.id)?[slot]:[]));
    const slot=clashes.length?Math.min(...clashes):0;
    const entries=speedWaves.get(slot)??[];
    entries.push(intent);
    speedWaves.set(slot,entries);
  }
  gameResolveWave(b,contexts,speedWaves.get(0)||[]);
  const slots=Math.max(0,...party.map(u=>gamePlannedCards(b.plans[u.id]).length));
  for(let slot=1;slot<slots;slot++){
    const wave=[];
    for(const u of party){
      if(!movedThisTurn.has(u.id))continue;
      const ctx=gamePrepareAction(b,u,gamePlannedCards(b.plans[u.id])[slot],movedThisTurn.get(u.id));
      if(ctx)wave.push(ctx);
    }
    contexts.push(...wave);
    gameResolveWave(b,wave,speedWaves.get(slot)||[]);
  }
  if(gameIsBright(b))gameBrightResolve(b);
  if(gameNewConcept(b))gameConceptEnd(b,enemy,party);
  if(gameIsSurvival(b))gameSurvivalEnd(b,contexts);
  for(const reaction of [...b.counterPlans.values()].flat()){
    if(gameAlive(reaction.actor))gameLog(b,reaction.actor.name+' · 반격 조건 미충족');
  }
  delete b.counterPlans;
  delete b.actionPreparations;
  delete b.evasionPlans;
  delete b.waitingCards;
  for(const unit of party)delete unit.plannedHandSlots;
  for(const ctx of contexts){
    if(ctx.card.role==='assist'&&!ctx.triggered){
      gameRemoveActiveCard(b,ctx);
      const id=ctx.originId||ctx.card.id;
      if(ctx.temporary)gameCardMove(b,ctx.actor,'field','aux',[id]);
      else gamePlaceCards(b,ctx.actor,'hand',[id]);
    }
    else gameFinishCard(b,ctx);
  }
  for(const ctx of b.autoReactionContexts||[])gameFinishCard(b,ctx);
  delete b.autoReactionContexts;
  for(const ctx of contexts){
    if(ctx.card.role==='assist'&&!ctx.triggered)continue;
    ctx.actor.lastCardRound=b.round;
    ctx.actor.lastCardRole=ctx.card.role;
  }
  if(gameIsFirstStop(b)){
    b.encounter.attackers=contexts.filter(ctx=>!ctx.actor.enemy&&!['assist','guard','counter','evade'].includes(ctx.card.role)&&
      ctx.card.target!=='self'&&ctx.card.targetSide!=='ally').map(ctx=>ctx.actor.id);
    gameStopAction(b,enemy,party);
    b.encounter.lastDamage=b.encounter.damage;
    b.encounter.damage=0;
  }
  gameDeckEffects(b,'turnEnd');
  gameTickExcludedUnits(b,'turnEnd');
  gameExpireCardTags(b);
  gameFieldRound(b,'turnEnd');
  for(const unit of Object.values(b.units).filter(gameAlive))gameItchRound(b,unit,'turnEnd');
  gameAttendanceEnd(b);
  gameApplauseRound(b,'turnEnd');
  if(enemy.defenseSkip>0)enemy.defenseSkip--;
  if(gameIsRail(b)){
    const alive=party.filter(gameAlive);
    const inspection=alive.length>0&&alive.every(unit=>gridPoint(unit.pos).x===2)&&
      !contexts.some(ctx=>ctx.card.target!=='self'&&ctx.card.targetSide!=='ally'&&!['assist','guard','counter','evade'].includes(ctx.card.role));
    b.encounter.inspection=inspection?(b.encounter.inspection||0)+1:0;
  }
  if(gameIsJudge(b))b.encounter.level=party.some(unit=>gameAlive(unit)&&unit.judgmentMark)&&
    !contexts.some(ctx=>ctx.card.target!=='self'&&ctx.card.targetSide!=='ally'&&!['assist','guard','counter','evade'].includes(ctx.card.role));
  if(gameIsCollector(b))gameCollectorEndRound(b,party);
  else for(const unit of party)if(unit.stacks['미수금']>0){
    gameDamage(b,unit,unit.stacks['미수금'],unit,false,false,true,{kind:'stack',ongoing:true});
    gameWriteStacks(unit,'미수금',[]);
  }
  for(const u of Object.values(b.units).filter(gameAlive)){
    b.shock={};
    gameBasicStackDamage(b,u,'turnEnd');
    if(!gameAlive(u))continue;
    for(const [id,state] of Object.entries(u.cardReactions||{})){
      if(typeof state==='object'){
        for(const [index,through] of Object.entries(state))if(through<=b.round)delete state[index];
        if(!Object.keys(state).length)delete u.cardReactions[id];
      }else if(!u.library[id]?.effects.some(effect=>state+(effect.numberExprs?.reactionRounds?maxStatusRounds:effect.reactionRounds||0)>b.round+1)){
        delete u.cardReactions[id];
      }
    }
    for(const strike of u.delayedStrike||[]){
      if(strike.round>b.round||!gameAlive(u))continue;
      b.shock={};
      gameLog(b,u.name+' · 지연 타격 '+strike.amount+' 발동');
      gameDamage(b,u,strike.amount,b.units[strike.source]||u,false,false,false,{kind:strike.kind||'other',ongoing:true});
    }
    if(u.delayedStrike)u.delayedStrike=u.delayedStrike.filter(strike=>strike.round>b.round);
    if(!gameAlive(u))continue;
    if(u.lethalGuard)u.lethalGuard=0;
    for(const key of ['outgoingShieldDamage','outgoingShieldDamagePercent','outgoingDamage','incomingDamage','outgoingDamagePercent','incomingDamagePercent','barrierBurst','deferrals','afterimage'])delete u[key];
    if(u.incomingModifiers)u.incomingModifiers=u.incomingModifiers.filter(rule=>rule.through==null||rule.through>b.round);
    for(const kind of bossDamageModifiers){delete u[kind];delete u[kind+'Percent'];}
    if(u.damageDebt?.length){
      const sources=u.damageDebt.filter(entry=>entry.round<=b.round);
      const amount=sources.reduce((total,entry)=>total+entry.amount,0);
      u.damageDebt=u.damageDebt.filter(entry=>entry.round>b.round);
      if(amount){
        b.shock={};
        gameLog(b,u.name+' · 유예 피해 '+amount+' 정산');
        gameDamage(b,u,amount,u,true,false,true,{kind:'other',ongoing:true,sources});
      }
    }
    if(u.temporaryShield)gameExpireShields(u,slot=>slot.temporary);
    const poison=gamePoisonAmount(u);
    if(poison){
      b.shock={};
      gameLog(b,u.name+' · 지속 피해 '+poison);
      const legacy=u.poisonSources||[];
      const untracked=(u.poison||0)-legacy.reduce((sum,entry)=>sum+entry.amount,0);
      const sources=[...legacy,...(u.damageOverTime||[]),{amount:untracked}].filter(entry=>entry.amount>0);
      gameDamage(b,u,poison,u,true,false,false,{kind:'other',ongoing:true,sources});
      if(u.poison)gameRemoveLegacyPoison(u,1);
      if(u.damageOverTime)u.damageOverTime=u.damageOverTime.filter(dot=>dot.through>b.round);
    }
    if(b.encounter&&b.zones.includes(u.pos)&&gameAlive(u))gameMental(b,u,2);
    if(u.stacks['죄책감']>0&&gameAlive(u))gameMentalDamage(b,u,3,u,{kind:'stack',ongoing:true});
    if(u.regen&&gameAlive(u)){gameHeal(b,u,u.regen);u.regen--;}
    delete u.dodge;delete u.trueStrike;delete u.stackWard;
    if(u.healCuts)u.healCuts=u.healCuts.filter(entry=>entry.through>b.round);

  }
  for(const u of party){
    if(gameAlive(u)){
      gameMental(b,u,gameMindStatus(b,u,'mindRegen'));
      const burn=u.mindStatuses?.mindBurn;
      if(burn?.through>=b.round)gameMentalDamage(b,u,burn.amount,b.units[burn.dealer]||u,
        {...(burn.origin||{kind:'other'}),ongoing:true});
    }
    if(gameAlive(u)&&!u.awakening&&u.mind>0&&u.mind<=mentalCrisisThreshold&&(u.temptation||0)>=temptationLimit){
      gameMental(b,u,-temptationStrain);
      gameLog(b,u.name+' · 심마의 압박 (정신력 −'+temptationStrain+')');
    }
    if(gameAlive(u)&&u.zero==='crisis'){
      if(b.exposedToAttack.has(u.id)&&!b.moved.has(u.id))gameProof(b,u,'endure');
      if(b.proofs.has(u.id)){
        u.crisisProofs=(u.crisisProofs||0)+1;
        gameLog(b,u.name+' · 뜻을 지킴 ('+u.crisisProofs+'/'+crisisRounds+')');
      }else if(u.crisisVow){
        u.crisisProofs=0;
        gameLog(b,u.name+' · 이번 라운드에 지킬 뜻을 증명하지 못했습니다.');
      }
      if(u.crisisProofs>=crisisRounds)gameAwaken(b,u,crisisRecovery);
      else if(b.round>=u.collapseRound)gameConceptualize(b,u);
    }
    if(u.zero==='spent'){
      if(u.zeroRound!==undefined&&u.zeroRound<b.round&&gameAlive(u))gameConceptualize(b,u);
      else u.zeroRound=b.round;
    } else delete u.zeroRound;
    u.rooted=!!u.rootNext;
    u.move=u.rooted?0:bounded((u.combat?.movement??2)+u.nextMove+(gameHeldModifiers(b,u,null).moveMod||0),0,7);
    u.rootNext=false;u.nextMove=0;

  }
  for(const unit of Object.values(b.units)){
    if(unit.excluded?.clock==='freeze')continue;
    if(unit.shieldSlots?.some(slot=>slot.through!=null&&slot.through<=b.round))
      gameExpireShields(unit,slot=>slot.through!=null&&slot.through<=b.round);
    for(const [kind,status] of Object.entries(unit.mindStatuses||{})){
      if(status.through<=b.round)delete unit.mindStatuses[kind];
    }
    unit.bonusActions=unit.nextActions||0;
    unit.actionPenalty=unit.nextActionPenalty||0;
    if(unit.sealedHighest?.round<=b.round)delete unit.sealedHighest;
    if(unit.rewardSeals)unit.rewardSeals=unit.rewardSeals.filter(seal=>seal.round>b.round);
    if(unit.rewardCensusCost?.round<=b.round)delete unit.rewardCensusCost;
    const wasBlocked=unit.blockedRounds>0;
    unit.blockedRounds=unit.nextBlockedRounds??Math.max(0,(unit.blockedRounds||0)-1);
    if(wasBlocked&&!unit.blockedRounds)unit.actionRestoredRound=b.round+1;
    delete unit.nextActions;
    delete unit.nextActionPenalty;
    delete unit.nextBlockedRounds;
  }
  delete b.shock;
  delete b.resolving;
  delete b.proofs;
  delete b.moved;
  delete b.fieldPaths;
  delete b.guestActions;
  delete b.exposedToAttack;
  for(const unit of Object.values(b.units))if(unit.lifeSteal&&unit.excluded?.clock!=='freeze'){
    for(const [key,rule] of Object.entries(unit.lifeSteal))if(rule.through!=null&&rule.through<=b.round)delete unit.lifeSteal[key];
    if(!Object.keys(unit.lifeSteal).length)delete unit.lifeSteal;
  }
  for(const unit of Object.values(b.units)){
    if(unit.excluded?.clock==='freeze')continue;
    for(const name of Object.keys(unit.stacks)){
      const trait=basicStacks[name];
      if(Object.hasOwn(blockStackDefaults,name)||!trait?.endDecay||trait.sub&&!unit.stackTraits?.[name]?.sub)continue;
      if(trait.durationDamage&&unit.stacks[name]>trait.endDecay){
        gameSetStackAxes(unit,name,unit.stacks[name]-trait.endDecay,stackPotency(unit,name),gameStackRuns(unit,name)[0]?.dealer);
      }else gameTakeStacks(unit,name,trait.endDecay);
    }
  }
  for(const unit of Object.values(b.units))if(unit.conceptCarryStack){
    gameTakeStacks(unit,unit.conceptCarryStack.tag,unit.conceptCarryStack.count);
    delete unit.conceptCarryStack;
  }
  if(b.extraWalls)b.extraWalls=b.extraWalls.filter(wall=>wall.through>b.round);
  if(b.tiles)for(const [pos,tile] of Object.entries(b.tiles))if(tile.through<=b.round)delete b.tiles[pos];
  for(const entity of Object.values(b.units))if(entity.enemy)gameObserve(b,entity,10);
  if(gameIsPaper(b)){
    const cooperation=new Set(contexts.filter(ctx=>ctx.clash).map(ctx=>ctx.actor.id)).size;
    const targets=new Set(contexts.flatMap(ctx=>ctx.targets.filter(unit=>unit!==ctx.actor).map(unit=>unit.id)));
    const collapsed=paperUncollapsed.filter(unit=>unit.collapsed).length;
    const concepts=contexts.filter(ctx=>ctx.card.concept).length;
    gamePaperGauge(b,1,'라운드 경과');
    if(cooperation>=2)gamePaperGauge(b,-1,'같은 예고에 협동');
    if(targets.size>=2)gamePaperGauge(b,1,'서로 다른 대상 공격');
    if(collapsed)gamePaperGauge(b,collapsed*2,'아군 붕괴');
    if(concepts)gamePaperGauge(b,concepts,'개념구 사용');
  }
  gameAdvanceRoundCleanup(b,members);
}
function gameAdvanceRoundCleanup(b,members){
  b.plans={};
  if(!gameActive(b))return;
  if(!b.roundDiscard&&gamePendingInstantMoves(b,members).length){
    b.postAttackMovement=true;
    return;
  }
  delete b.postAttackMovement;
  const discard=b.roundDiscard??={confirmed:{},applied:false};
  if(!discard.applied){
    if(gamePendingDiscards(b,members).length)return;
    // Remove every confirmed card before any discard-triggered effect can change another hand.
    const hands=Object.values(b.units).filter(unit=>!unit.enemy)
      .map(unit=>[unit,gameRemoveDiscardedCards(unit,discard.confirmed[unit.id])]);
    for(const [unit,removed] of hands)gameHandCleanup(b,unit,removed);
    discard.applied=true;
    if(gamePendingInstantMoves(b,members).length){
      b.postAttackMovement=true;
      return;
    }
  }
  gameFinishRound(b);
}
function gameFinishRound(b){
  gameExpireMusicCues(b,'turnEnd');
  delete b.postAttackMovement;
  delete b.roundDiscard;
  delete b.automaticCardUses;
  for(const unit of Object.values(b.units)){
    delete unit.actionsSpent;
    if(unit.excluded?.clock==='freeze')continue;
    delete unit.eventCombatModifiers;
    if(unit.mindCostDiscounts){
      unit.mindCostDiscounts=unit.mindCostDiscounts.filter(rule=>rule.through==null||rule.through>b.round);
      if(!unit.mindCostDiscounts.length)delete unit.mindCostDiscounts;
    }
    for(const key of ['powerAdjustments','cardAdjustments']){
      if(!unit[key])continue;
      unit[key]=unit[key].filter(rule=>rule.through===null||rule.through>b.round);
      if(!unit[key].length)delete unit[key];
    }
  }
  gameResolveUnitLifetimes(b);
  b.round++;
  gameNext(b);
}
const battleKeywordFields=new Set([
  ...Object.values(gameBuffPurges).flat(),
  'stackRuns','mindStatuses','collapseResist','healCuts','shieldSlots','queuedShields',
  'commuteDelay','scribeRecord','whiteMaze','redBleed','conceptTape','conceptCarryStack',
  'inks','inkBuff','delayedReplacements','applauseRelease','contemptThrough','applauseShieldCut','satiety',
  'rooted','rootNext','expose','thorns','regen','poison','poisonSources','damageOverTime',
  'damageDebt','delayedStrike','incomingModifiers','incomingDamage','incomingDamagePercent',
  'blockedRounds','nextBlockedRounds','clashStreak','lateDraw','mindCostDiscounts'
]);
function gameClearFinishedKeywords(battle){
  if(battle?.phase!=='finished')return;
  delete battle.scheduledEffects;
  delete battle.musicCues;
  for(const unit of Object.values(battle.units)){
    unit.stacks={};
    if(unit.stackTraits)unit.stackTraits={};
    unit.shield=0;
    unit.reduce=0;
    for(const field of battleKeywordFields)delete unit[field];
  }
}
const pitEscapeReward={tag:'구덩이의 흙',mind:2};
function gameApplyPitEscapeReward(battle,state){
  for(const unit of gameConceptParty(battle)){
    const profile=state.profiles[unit.id];
    if(profile?.conceptCarry?.tag!==pitEscapeReward.tag)continue;
    delete profile.conceptCarry;
    gameFieldGrant(battle,unit,pitEscapeReward.tag,1,unit);
    gameMental(battle,unit,pitEscapeReward.mind);
    unit.conceptCarryStack={tag:pitEscapeReward.tag,count:1};
    gameLog(battle,unit.name+' · 이전 조우의 '+pitEscapeReward.tag);
  }
}
function gameCarryPendingEdits(state,battle){
  for(const {id,actor,name,cardNames,passiveNames} of Object.values(battle?.pendingEdits||{})){
    (state.betweenBattleEdits??={})[actor]={id,actor,name,cardNames,passiveNames,next:true};
  }
  if(battle)delete battle.pendingEdits;
}
function gameAwardBattleOrb(state,b){
  const orb=b?.outcome?.orb;
  if(b?.phase!=='finished'||!Object.hasOwn(conceptOrbCards,orb))return;
  for(const unit of Object.values(b.units)){
    if(unit.enemy||unit.bot)continue;
    const profile=state.profiles[unit.id]??={cards:[],deck:[]};
    if(!profile.orbs?.includes(orb))(profile.orbs??=[]).push(orb);
  }
}
function gameReturnToTrain(b,state){
  for(const unit of Object.values(b.units)){
    if(unit.enemy)continue;
    if(unit.collapsed){
      delete unit.brainwashed;
      unit.collapsed=false;
      unit.mind=trainReturnMind;
      gameClearCrisis(b,unit);
      gameLog(b,unit.name+' · 열차 복귀 · 정신력 '+trainReturnMind+'로 회복');
    }
    const returning=gameContext(unit,{id:'trainReturn',effects:[]},[]);
    gamePassives(b,unit,'trainReturn',null,returning);
    if(unit.bot)continue;
    const profile=state.profiles[unit.id]??={cards:[],deck:[]};
    profile.mind=unit.mind;
    profile.collapsed=false;
    if(gamePit(b)&&b.outcome?.kind==='escape')profile.conceptCarry=pitEscapeReward;
    if(b.outcome?.kind==='seized')profile.debt=1;
    if(b.outcome?.kind==='break')profile.guilt=unit.stacks['죄책감']||0;
    if(b.outcome?.kind==='peace')profile.guilt=0;
  }
  gameAwardBattleOrb(state,b);
  gameCheckpoint(state,b);
}
function gamePendingInstantMoves(b,members){
  return members.flatMap(({id})=>{
    const unit=b.units[id];
    return gameAlive(unit)&&!unit.bot&&!unit.enemy&&unit.instantMove>0?[unit]:[];
  });
}
function gamePendingDiscards(b,members){
  if(!b.roundDiscard||b.roundDiscard.applied)return [];
  return members.flatMap(({id})=>{
    const unit=b.units[id];
    return gameAlive(unit)&&!unit.bot&&!unit.enemy&&!unit.brainwashed&&unit.hand.length&&
      !Object.hasOwn(b.roundDiscard.confirmed,id)?[unit]:[];
  });
}
function gameAwaiting(b,members){
  if(b.postAttackMovement||b.roundDiscard)return [];
  return Object.values(b.units).filter(u=>!u.bot&&gameCanPlan(u)&&!b.plans[u.id]&&members.some(m=>m.id===u.id));
}

function gameUnitIntelDetail(b,unit,tier,manager,passives){
  const detail={};
  if(tier>=1)detail.stats={hp:unit.hp,maxHp:unit.maxHp,move:unit.move,actions:gameActionLimit(unit)};
  if(tier>=2){
    const deck=unit.enemy?(b.foeDecks?.[unit.id]||(unit.id==='enemy'?b.foeDeck:null)):null;
    const catalog=gameNewConcept(b)?conceptEncounterCards:gameIsBright(b)?brightCards:gameIsJudge(b)?judgeCards:gameIsCollector(b)?collectorCards:gameIsRail(b)?railCards:firstStopCards;
    const current=(b.intentQueue||[b.intent]).filter(intent=>(intent?.attacker||'enemy')===unit.id).map(intent=>intent?.card).filter(Boolean);
    const cards=deck?deck.cards.map(id=>unit.library[id]||catalog[id]).filter(Boolean):
      [...(unit.configuredDeck||[]),...(unit.hand||[]),...(unit.grave||[])].map(id=>unit.library[id]).filter(Boolean);
    const unique=new Map([...cards,...current].map(card=>[card.id,card]));
    detail.actions=[...unique.values()].filter(card=>manager||!card.gmOnly)
      .map(card=>gameCardPreview(unit.enemy?gameEncounterCardDetail(b,card):card,tier,unit,manager));
  }
  if(tier>=3){
    detail.passives=(passives||[]).filter(passive=>!passive.mindRule&&(manager||!passive.gmOnly)).map(migrateHanPassives);
    if(unit.enemy){
      const key=unit.id==='enemy'?b.encounter?.id:unit.railRole&&unit.id;
      const names=Object.hasOwn(enemyPassiveLists,key)?enemyPassiveLists[key]:null;
      if(names)detail.passives=[...detail.passives.filter(passive=>!passive.id?.startsWith('stopPassive')),
        ...names.map((name,index)=>({id:key+':intel:'+index,name,effects:[]}))];
      detail.passives=detail.passives.map(passive=>{
        const text=gameIsFirstStop(b)&&firstStopPassiveText[passive.name];
        if(text)return {...passive,flavor:text[0],notes:text[1]};
        const notes=Object.hasOwn(enemyPassiveNotes,passive.name)&&enemyPassiveNotes[passive.name];
        return notes&&!passive.notes&&!passive.effects?.length?{...passive,notes}:passive;
      });
    }
    // The combat engine currently does not apply mental resource changes to enemy units.
    detail.mind={managed:!unit.enemy,...(!unit.enemy?{value:unit.mind,rules:(passives||[])
      .filter(source=>source.mindRule).flatMap(source=>source.effects).filter(effect=>manager||!effect.gmOnly)}:{})};
  }
  return detail;
}
function gameBattleReport(battle){
  if(battle?.phase!=='finished')return null;
  return {
    name:gameStoryStageName(battle)||battle.encounter?.name||'객차 전투',
    result:battle.result,
    recoveryFromRound:battle.recoveryFromRound??null,
    recoveryPartial:!!battle.recoveryPartial,
    units:Object.values(battle.units).map(unit=>({
      id:unit.id,name:unit.name,enemy:!!unit.enemy,bot:!!unit.bot,
      dealt:unit.damageLedger?.dealt?.battle??{},
      taken:unit.damageLedger?.taken?.battle??{},
      recovery:unit.battleRecovery??{}
    }))
  };
}
function gameView(state,revision,actor,manager,members) {
  const b=state.battle;
  const observationTier=id=>gameRevealTier(b.intel?.[id]?.progress??0);
  const visibleTier=id=>manager?3:observationTier(id);
  const revealIntent=entry=>{
    const id=entry.attacker||'enemy';
    const unit=b.units[id];
    const clashAvailable=!!(unit&&gameAlive(unit)&&!unit.blockedRounds&&gameActionsLeft(unit)>0&&!entry.vanished&&
      entry.card.id!==firstStopCards.stopWait.id&&!(gameIsBright(b)&&brightScripted.has(entry.card.id))&&
      !gameIsPaper(b)&&!gameIsSurvival(b)&&!gameIsFirstStop(b));
    return {...entry,clashAvailable,card:gameCardPreview(gameEncounterCardDetail(b,entry.card),visibleTier(id),unit,manager)};
  };
  const intent=b?.intent&&revealIntent(b.intent);
  const discardPending=gameActive(b)?gamePendingDiscards(b,members):[];
  const discarding=discardPending.find(unit=>unit.id===actor);
  const battle=b?{id:b.id,round:b.round,phase:b.phase,result:b.result,intent,passiveVisuals:b.passiveVisuals||[],judgments:b.judgments||[],judgmentRound:b.judgmentRound,
    ...(gameActive(b)?{postAttackMovement:!!b.postAttackMovement,instantMoveAwaiting:gamePendingInstantMoves(b,members).map(unit=>unit.name)}:{}),
    ...(gameActive(b)&&b.roundDiscard&&!b.roundDiscard.applied?{discardPhase:{
      awaiting:discardPending.map(unit=>unit.name),canConfirm:!!discarding,
      confirmed:Object.hasOwn(b.roundDiscard.confirmed,actor),minimum:Math.max(0,(discarding?.hand.length??0)-handLimit)
    }}:{}),
    ...(b.visuals?{visuals:Object.keys(b.visuals)}:{}),
    ...(gameIsPaper(b)?{paper:gamePaperView(b,actor)}:{}),
    ...(gameIsSurvival(b)?{survival:{stage:b.survival.stage,count:b.survival.presented.length,available:(state.profiles[actor]?.orbs||[]).filter(orb=>!b.survival.presented.includes(orb))}}:{}),
    ...(b.intentQueue?{intentQueue:b.intentQueue.map(revealIntent),aimLine:b.aimLine}:{}),
    allyActions:Object.entries(b.plans||{}).flatMap(([id,plan])=>gamePlannedCards(plan).flatMap((action,index)=>{
      const unit=b.units[id],card=unit?.library[action.card];
      return card&&!unit.enemy?[{id:'ally:'+id+':'+index,attacker:id,card:gameCardPreview(card,3,unit,manager),
        pos:plan.pos,targets:action.targets||[],target:action.targets?.[0],targetTile:action.targetTile,clash:action.clash,actionLink:action.actionLink,foeIntent:action.foeIntent}]:[];
    })),
    ...(b.encounter?{encounter:{id:b.encounter.id,name:gameStoryStageName(b)||b.encounter.name,peace:b.encounter.peace,peaceOpen:b.encounter.peaceOpen,
      deckSize:b.foeDeck.cards.length,
      ...(gameNewConcept(b)?{mechanic:{proof:b.encounter.proof,elevator:b.encounter.elevator,entry:b.encounter.entry,
        recorded:b.encounter.names?.length,monuments:b.encounter.monuments,coreHits:b.encounter.coreHits,coreExposed:b.encounter.coreRound===b.round,
        warm:b.encounter.warmRound===b.round,aura:b.encounter.aura}}:{}),subdueOrder:b.encounter.subdueOrder,rank:Array.isArray(b.encounter.rank)?b.encounter.rank:undefined,difficulty:b.encounter.difficulty??(typeof b.encounter.rank==='string'?b.encounter.rank:undefined),negotiating:b.encounter.breakRound===b.round,...(gameIsBright(b)&&(manager||b.encounter.stage>1)?{stage:b.encounter.stage}:{})},zones:b.zones,outcome:b.outcome}:{}),log:gameVisibleLog(b.log,manager),walls:b.walls,extraWalls:b.extraWalls,tiles:b.tiles,poses:b.poses||[],
    awaiting:gameActive(b)?gameAwaiting(b,members).map(u=>u.name):[],clashActor:Object.keys(b.plans||{}).find(id=>gameHasClash(b.plans[id])),
    units:Object.values(b.units).filter(unit=>!unit.excluded||unit.id===actor).map(({library,hand,deck,grave,exile,auxHand,cardMoves,cover,effectUsage,passives,cardMarks,configuredDeck,lifeSteal,poisonSources,shieldSlots,queuedShields,activityLocations,locationTags,stackTraits,stackDefinitions,sealedHighest,stackRuns,damageDebt,damageOverTime,delayedStrike,battleRecovery,controlledIndex,controlledPower,cardUseCounts,rewardCardNames,rewardSeals,lastRewardCardName,rewardDebtSource,rewardDebtInterest,rewardCensusCost,rewardCensusGenerated,keywordUses,mindCostDiscounts,conceptTools,consumedConceptTools,...unit})=>({
      ...unit,...(unit.excluded?{hp:0}:{}),speed:gameSpeed(b,b.units[unit.id]),
      ...(!unit.enemy||visibleTier(unit.id)===3?{stackTraits,stackDefinitions}:{}),
      ...(stackTraits?{activeStackTraits:Object.fromEntries(Object.entries(stackTraits)
        .filter(([name])=>unit.stacks[name]>0||stackRuns?.[name]?.some(run=>run.power>0)))}:{}),
      ...(unit.enemy?{
        enemyIntel:gameIsPaper(b)&&unit.id==='enemy'?gamePaperIntelView(b,
          gameUnitIntelDetail(b,{...unit,library,configuredDeck,stackDefinitions},3,manager,passives)):
          gameUnitIntelDetail(b,{...unit,library,configuredDeck,stackDefinitions},visibleTier(unit.id),manager,passives),
        intelProgress:b.intel?.[unit.id]?.progress??0,overlapCount:b.intel?.[unit.id]?.overlap??0,
        revealTier:observationTier(unit.id),locationTagCount:locationTags?.length??0,
        revealNext:revealThresholds[observationTier(unit.id)]??100,
        ...(visibleTier(unit.id)>=1?{locationTags}:{})
      }:{}),
      ...(!unit.enemy?{allyIntel:gameUnitIntelDetail(b,{...unit,library,configuredDeck,hand,grave,stackDefinitions},3,manager,passives)}:{}),
      ...(shieldSlots?.length?{shieldSlots:shieldSlots.map(({amount,through,temporary,cap})=>({amount,through,temporary,cap}))}:{}),
      ...(stackRuns?{stackRuns:Object.fromEntries(Object.entries(stackRuns).filter(([,runs])=>runs.some(run=>run.power!==1||run.count===0)).map(([tag,runs])=>[tag,runs.map(({count,power})=>({count,power}))]))}:{}),
      ...(damageDebt?{damageDebt:damageDebt.map(({round,amount})=>({round,amount}))}:{}),
      ...(damageOverTime?{damageOverTime:damageOverTime.map(({through,amount})=>({through,amount}))}:{}),
      ...(delayedStrike?{delayedStrike:delayedStrike.map(({round,amount,source})=>({round,amount,source}))}:{}),
      ...(unit.id===actor?{rewardCardNames,rewardSeals,rewardCensusCost}:{}),
      ...(unit.id===actor&&mindCostDiscounts?.length?{mindCostDiscounts:mindCostDiscounts.map(({scope,mode,amount,through,remaining})=>({scope,mode,amount,through,remaining}))}:{}),
      ...(lifeSteal?{damageConversions:Object.values(lifeSteal).map(rule=>({shield:!!rule.shieldConversion,through:rule.through})),
        lifeStealThrough:Math.max(...Object.values(lifeSteal).map(rule=>rule.through??0))}:{}),
      passiveNames:!unit.enemy||manager||b.intel?.[unit.id]?.tier===3?(passives||[]).filter(passive=>!passive.mindRule).map(passive=>passive.name):[],actionLimit:gameActionsLeft(unit),coverCount:cover?.length||0,handCount:hand.length,deckCount:deck.length,graveCount:grave.length,exileCount:exile.length+(unit.paperExiled?.length||0),ready:!!b.plans?.[unit.id],artVersion:state.profiles[unit.id]?.artVersion||0,artSlots:Object.keys(state.profiles[unit.id]?.art||{}),...(unit.id===actor?{cardMarks,sealedHighest,combatRound:b.round,...gameOwnCardZones({...unit,auxHand,cardMoves},library,hand,deck,grave,exile),plan:b.plans?.[actor]}:{})}))
  }:null;
  return {revision,manager,me:actor,roster:members.filter(m=>m.seat>0),profile:{name:'',country:'제4국',status:'하위층 시민',wall:'',job:'',goal:'',concept:'',stats:[50,50,50,50,50,50],mind:50,cards:[],deck:[],...state.profiles[actor],passives:(state.profiles[actor]?.passives||[]).map(migrateHanPassives)},defaults:gameCatalogue,battle,battleReport:b?gameBattleReport(b):state.lastBattleReport||null};
}
const gameSaveFormat='conceptterra-campaign-save';
const gameSaveVersion=2;
function gameOwnCardZones(unit,library,hand,deck,grave,exile){
  const cards=ids=>ids.map(id=>library[id]).filter(Boolean).map(card=>({
    ...card,requiredState:cardState(card.requiredState)
  }));
  const selectionCard=({id,tagOrigin,shareOrigin,name,cardTags})=>({id,tagOrigin,shareOrigin,name,cardTags});
  return {hand:cards(hand),auxHand:cards(gameAuxHand(unit)),cardMoves:unit.cardMoves??[],
    cardAdjustments:unit.cardAdjustments?.map(({key,...rule})=>rule),
    tagCardZones:{auxHand:cards(unit.auxHand||[]).map(selectionCard),exile:cards(exile).map(selectionCard),paperExiled:cards(unit.paperExiled||[]).map(selectionCard),
      library:Object.values(library).filter(card=>!card.tagOrigin).map(selectionCard)},
    piles:{deck:cards(deck).sort((a,c)=>a.name.localeCompare(c.name,'ko')||a.id.localeCompare(c.id)),grave:cards(grave.slice().reverse()),
      exile:cards([...exile,...(unit.paperExiled||[])].reverse())}};
}
function gameSaveSnapshot(state){
  const battle=state.battle?structuredClone(state.battle):null;
  if(battle?.resolving)gameFail('라운드 판정이 끝난 뒤 저장하세요.');
  if(battle)delete battle.pendingEdits;
  const party=Object.fromEntries(Object.entries(state.profiles).map(([id,profile])=>[
    id,{mind:profile.mind,orbs:profile.orbs,guilt:profile.guilt,debt:profile.debt,collapsed:profile.collapsed}
  ]));
  return {saveVersion:gameSaveVersion,battle,campaign:state.campaign??null,party,storyRun:state.storyRun??null};
}
function gameLoadSnapshot(state,snapshot,members){
  if(!snapshot||snapshot.saveVersion!==gameSaveVersion||!snapshot.party)
    gameFail('이 버전에서는 해당 저장 파일을 열 수 없어요.');
  const memberIds=new Set(members.map(member=>member.id));
  if(snapshot.battle&&Object.values(snapshot.battle.units).some(unit=>!unit.bot&&!unit.enemy&&!memberIds.has(unit.id)))
    gameFail('저장 당시 승객이 이 방에 있어야 전투를 이어갈 수 있어요.');
  const live=state.campaign, saved=snapshot.campaign;
  const liveLosses=live?.lostCards||[], savedLosses=saved?.lostCards||[];
  const mismatch=liveLosses.length!==savedLosses.length||liveLosses.some((entry,index)=>
    entry.cardId!==savedLosses[index]?.cardId||entry.actor!==savedLosses[index]?.actor||entry.replacedBy!==savedLosses[index]?.replacedBy);
  if(mismatch&&(liveLosses.length||savedLosses.length))
    gameFail('이 저장은 현재 소실 장부와 달라 불러올 수 없어요. 열차 책갈피에서 회귀를 사용하세요.');
  state.battle=snapshot.battle;
  gameUpgradeBossCards(state.battle);
  delete state.lastBattleReport;
  gameClearFinishedKeywords(state.battle);
  gamePaperRebase(state.battle);
  if(state.battle)for(const unit of Object.values(state.battle.units)){
    delete unit.cardMoves;
    gameNormalizeAuxHand(unit);
  }
  gameUpgradeCampaignDecks(saved);
  state.campaign=saved;
  if(Object.hasOwn(snapshot,'storyRun'))state.storyRun=snapshot.storyRun;
  delete state.storyOpening;
  if(live&&saved){
    saved.memory??={intel:{}};
    saved.memory.intel??={};
    for(const [key,value] of Object.entries(live.memory?.intel||{}))
      saved.memory.intel[key]=Math.max(saved.memory.intel[key]||0,value);
  }
  for(const [id,details] of Object.entries(snapshot.party)){
    if(!memberIds.has(id))continue;
    const profile=state.profiles[id]??={cards:[],deck:[]};
    for(const key of ['mind','orbs','guilt','debt','collapsed']){
      if(Object.hasOwn(details,key))profile[key]=details[key];
      else delete profile[key];
    }
  }
}
function gameSaveBase64(bytes){
  let value='';
  for(let offset=0;offset<bytes.length;offset+=8192)value+=String.fromCharCode(...bytes.subarray(offset,offset+8192));
  return btoa(value);
}
const gameSaveBytes=value=>Uint8Array.from(atob(value),character=>character.charCodeAt(0));
async function gameSaveKey(db,roomCode){
  let row=await query(db,'SELECT secret FROM campaign_save_keys WHERE room_code = ?',roomCode).first();
  if(!row){
    await query(db,'INSERT OR IGNORE INTO campaign_save_keys(room_code,secret) VALUES (?,?)',roomCode,
      gameSaveBase64(crypto.getRandomValues(new Uint8Array(32)))).run();
    row=await query(db,'SELECT secret FROM campaign_save_keys WHERE room_code = ?',roomCode).first();
  }
  return crypto.subtle.importKey('raw',gameSaveBytes(row.secret),'AES-GCM',false,['encrypt','decrypt']);
}
async function gameExportSave(db,roomCode,snapshot){
  const iv=crypto.getRandomValues(new Uint8Array(12));
  const key=await gameSaveKey(db,roomCode);
  const buffer=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,new TextEncoder().encode(JSON.stringify(snapshot)));
  return {format:gameSaveFormat,saveVersion:gameSaveVersion,room:roomCode,iv:gameSaveBase64(iv),data:gameSaveBase64(new Uint8Array(buffer))};
}
async function gameImportSave(db,roomCode,file){
  if(file?.format!==gameSaveFormat||file.saveVersion!==gameSaveVersion||file.room!==roomCode||
    typeof file.iv!=='string'||typeof file.data!=='string')gameFail('이 방에서 만든 현재 버전의 저장 파일을 선택하세요.');
  try{
    const key=await gameSaveKey(db,roomCode);
    const decoded=await crypto.subtle.decrypt({name:'AES-GCM',iv:gameSaveBytes(file.iv)},key,gameSaveBytes(file.data));
    return JSON.parse(new TextDecoder().decode(decoded));
  }catch{gameFail('저장 파일을 인증할 수 없어요. 내보낸 파일을 다시 선택하세요.');}
}
const gameDialogueFoeKey=(battle,unit)=>[battle.encounter?.id||'practice',unit.id].join(':');
function journeyCheckLines(check){
  const lines=['[판정] '+check.title+' · '+statNames[check.stat]+' · 난이도 '+check.difficulty];
  for(const result of check.results){
    const player=check.targets.find(target=>target.id===result.actor);
    lines.push('[결과] '+player.name+' · '+statNames[result.stat]+' '+result.score+
      (result.stat!==check.stat?' → '+result.value:'')+' · '+(result.success?'성공':'실패'));
  }
  return lines;
}
const journeyDialogueLine=entry=>'[대화] '+entry.name+' · '+entry.message;
const journeyBattleName=battle=>gameStoryStageName(battle)||battle.encounter?.name||'객차 전투';
function journeyEarlierLines(state){
  const lines=[];
  for(const point of state.campaign?.checkpoints||[])lines.push('[책갈피] '+point.label+' · 정류장 '+point.station);
  for(const entry of state.dialogue||[])lines.push(journeyDialogueLine(entry));
  for(const check of state.dialogueChecks||[])if(check.scene==null||check.started)lines.push(...journeyCheckLines(check));
  if(state.battle)lines.push('[전투 기록] '+journeyBattleName(state.battle),...gameVisibleLog(state.battle.log,false));
  return lines.length?['[기존 세션에 남아 있던 기록]',...lines]:[];
}
async function journeyDownload(db,room,state){
  const {results}=await query(db,'SELECT recorded_at,lines FROM journey_records WHERE room_code = ? ORDER BY revision',room.code).all();
  const formatTime=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul',dateStyle:'short',timeStyle:'short'});
  const groups=results.map(row=>formatTime.format(new Date(row.recorded_at))+' KST\n'+JSON.parse(row.lines).join('\n'));
  if(!state.journeyWrite)groups.push(journeyEarlierLines(state).join('\n'));
  return json({title:room.title,text:room.title+' · 여정 기록\n\n'+(groups.filter(Boolean).join('\n\n')||'아직 저장된 여정 기록이 없습니다.')+'\n'});
}
const gameMusicId=id=>typeof id==='string'&&/^music-[a-f0-9]{32}$/.test(id);
const gameMusicKey=(code,id)=>'room-music/'+code+'/'+id;
function gameMusicMime(bytes){
  const at=(offset,value)=>[...value].every((char,index)=>bytes[offset+index]===char.charCodeAt(0));
  if(at(0,'ID3')||bytes[0]===255&&(bytes[1]&224)===224)return 'audio/mpeg';
  if(at(4,'ftyp'))return 'audio/mp4';
  if(at(0,'OggS'))return 'audio/ogg';
  if(at(0,'RIFF')&&at(8,'WAVE'))return 'audio/wav';
  return null;
}
async function gameUploadRoomMusic(bucket,code,input){
  if(!bucket)gameFail('음악 저장소에 연결할 수 없어요.');
  const {musicRequest,size}=input,title=gameText(input.title,80);
  if(!(musicRequest instanceof Request)||!title||!gameInt(size,12,maxRoomMusicBytes))
    gameFail('곡 이름과 15MB 이하의 MP3, M4A, OGG 또는 WAV 파일을 확인하세요.');
  if(!musicRequest.body)gameFail('음악 파일이 비어 있어요.');
  const bytes=new Uint8Array(size);
  const reader=musicRequest.body.getReader();
  let offset=0;
  try{
    while(true){
      const {done,value}=await reader.read();
      if(done)break;
      if(offset+value.byteLength>size){
        await reader.cancel();
        gameFail('음악 파일 크기를 확인하세요.');
      }
      bytes.set(value,offset);
      offset+=value.byteLength;
    }
  }finally{reader.releaseLock();}
  const mime=offset===size&&gameMusicMime(bytes);
  if(!mime)gameFail('음악 파일 형식 또는 크기를 확인하세요.');
  const id='music-'+random();
  await bucket.put(gameMusicKey(code,id),bytes,{httpMetadata:{contentType:mime}});
  return {id,title};
}
async function gameRoomMusicResponse(db,code,bucket,id,requestedRange){
  if(!bucket||!gameMusicId(id))return error('음악을 찾을 수 없어요.',404);
  const row=await query(db,'SELECT state FROM game_states WHERE room_code = ?',code).first();
  if(!row||!JSON.parse(row.state).roomMusic?.some(track=>track.id===id))return error('음악을 찾을 수 없어요.',404);
  const key=gameMusicKey(code,id);
  const object=await bucket.head(key);
  if(!object)return error('음악을 찾을 수 없어요.',404);
  const headers={...baseHeaders,'Content-Type':object.httpMetadata.contentType,'Accept-Ranges':'bytes',
    'Cache-Control':'private, max-age=3600','Content-Length':String(object.size)};
  if(!requestedRange){
    const audio=await bucket.get(key);
    return audio?new Response(audio.body,{headers}):error('음악을 찾을 수 없어요.',404);
  }
  const range=/^bytes=(\d*)-(\d*)$/.exec(requestedRange);
  const start=range?.[1]?Number(range[1]):range?.[2]?Math.max(0,object.size-Number(range[2])):object.size;
  const end=range?.[1]&&range[2]?Math.min(object.size-1,Number(range[2])):object.size-1;
  if(!range||!Number.isSafeInteger(start)||start>end)
    return new Response(null,{status:416,headers:{...baseHeaders,'Content-Range':'bytes */'+object.size}});
  const length=end-start+1;
  const audio=await bucket.get(key,{range:{offset:start,length}});
  return audio?new Response(audio.body,{status:206,headers:{...headers,'Content-Length':String(length),
    'Content-Range':'bytes '+start+'-'+end+'/'+object.size}}):error('음악을 찾을 수 없어요.',404);
}

const gameTurnSubmissions=new Set(['plan','confirmDiscard','round']);

async function gameApi(db,room,actor,input,artQuery,account=null,collectionId=null,studio=false,bucket=null,cachedCatalogueKey=null){
  const [{results:members},current]=await Promise.all([query(db,'SELECT id, name, seat, collection_id, account_collection_id FROM members WHERE room_code = ? ORDER BY seat, joined_at',room.code).all(),
    query(db,'SELECT revision, state FROM game_states WHERE room_code = ?',room.code).first()]);
  const self=members.find(m=>m.id===actor);
  if(collectionId)self.collection_id=collectionId;
  if(!self)return error('먼저 방에 참가해 주세요.',401);
  const manager=actor===room.owner_id||self.seat===0;
  const canSetBattleMusic=!studio&&self.seat===0;
  const canGrantRewards=!studio&&self.seat===0;
  const canManageStory=!studio&&self.seat===0;
  const revision=current?.revision||0;
  const state=current?JSON.parse(current.state):gameEmpty();
  gameUpgradeCampaignDecks(state.campaign);
  const b=state.battle;
  if(b)for(const unit of Object.values(b.units))stackVisualBattles.set(unit,b);
  gameUpgradeBossCards(b);
  if(b?.mode==='custom')gameAwardBattleOrb(state,b);
  if(b?.phase==='finished')gameCarryPendingEdits(state,b);
  gameClearFinishedKeywords(b);
  for(const profile of Object.values(state.profiles))if(profile.conceptCarry?.tag!==pitEscapeReward.tag)delete profile.conceptCarry;
  if(b)for(const unit of Object.values(b.units)){
    if(!unit.conceptTools&&state.profiles[unit.id]?.conceptTools?.length)unit.conceptTools=[...state.profiles[unit.id].conceptTools];
    if(!unit.stats&&state.profiles[unit.id]?.stats)unit.stats=[...state.profiles[unit.id].stats];
    if(typeof unit.awakening==='number')unit.awakening=unit.awakening>0;
    if(!unit.enemy&&gameAlive(unit)&&!unit.collapsed&&!unit.mind&&unit.temptation&&unit.zero!=='crisis')gameStartCollapse(b,unit);
    if(unit.library.guard?.power==='0')unit.library.guard=gameGuard;
    if(!unit.enemy){
      for(const card of gameCatalogue)unit.library[card.id]??=card;
      for(const card of conceptFollowups)if(unit.library[card.id])unit.library[card.id]=card;
      if(unit.collapsed)unit.zero=null;
      if(unit.zero==='crisis'&&!unit.crisisRulesVersion){
        unit.crisisProofs=0;
        unit.collapseRound=b.round+crisisRounds-1;
        unit.crisisRulesVersion=1;
        delete b.plans[unit.id];
      }
      for(const card of gameAwakeningPresets)unit.library[card.id]=card;
      gameNormalizeAuxHand(unit);
    }
  }
  if(b&&!b.walls){
    b.walls=gameWalls;
    for(const unit of Object.values(b.units))unit.pos+=16;
    for(const plan of Object.values(b.plans||{}))plan.pos+=16;
  }
  if(artQuery){
    const id=artQuery.get('unit'),slot=artQuery.get('art');
    const portrait=slot==='dialogue.enemy'&&!studio&&(manager||state.dialogue?.some(entry=>entry.portraitKey===id))?state.enemyDialogueArt?.[id]:null;
    const visualKey=slot?.startsWith('battle.')?slot.slice(7):null;
    const visual=!studio&&b?.mode==='custom'&&b.id===artQuery.get('v')&&Object.hasOwn(battleVisualLimits,visualKey)&&
      id===(visualKey==='enemy'?'enemy':'board')?b.visuals?.[visualKey]:null;
    const data=visual||portrait?.image||(Object.hasOwn(state.profiles,id)?state.profiles[id].art?.[slot]:null);
    const dialogueArt=!studio&&slot==='normal.idle'&&members.some(member=>member.id===id)&&state.dialogue?.some(entry=>entry.actor===id);
    if(!data||(!visual&&!portrait&&!b?.units[id]&&id!==actor&&!dialogueArt))return error('일러스트를 찾을 수 없어요.',404);
    if(gameStandingKey(data)){
      const image=await bucket?.get(data);
      if(!image)return error('일러스트를 찾을 수 없어요.',404);
      return new Response(image.body,{headers:{...baseHeaders,'Content-Type':image.httpMetadata.contentType,
        'Content-Length':String(image.size),'Cache-Control':'private, max-age=86400'}});
    }
    const [header,body]=data.split(',');
    return new Response(Uint8Array.from(atob(body),char=>char.charCodeAt(0)),{headers:{
      ...baseHeaders,'Content-Type':header.slice(5,header.indexOf(';')),'Cache-Control':'private, max-age=86400'
    }});
  }
  const readCollection=()=>query(db,'SELECT revision, cards, deck, stack_names FROM player_collections WHERE id = ?',self.collection_id).first();
  const readSlots=async()=>manager&&!studio?(await query(db,
    'SELECT slot,label,updated_at,round FROM campaign_saves WHERE room_code = ? ORDER BY slot',room.code).all()).results:[];
  const readViewMetadata=()=>Promise.all([readSlots(),
    query(db,'SELECT track FROM battle_music_unlocks WHERE collection_id = ?',self.collection_id).all()]);
  let [ownRow,turnMetadata]=await Promise.all([readCollection(),
    gameTurnSubmissions.has(input?.action)?readViewMetadata():null]);
  const legacy=state.profiles[actor];
  if(self.collection_id&&(legacy?.cards?.length||legacy?.deck?.length)){
    const merged=gameCollection(legacy,ownRow);
    const cards=JSON.stringify([...merged.cards,...merged.deleted]),deck=JSON.stringify(merged.deck);
    if(!ownRow){
      await query(db,'INSERT OR IGNORE INTO player_collections(id, cards, deck, revision) VALUES (?, ?, ?, 1)',self.collection_id,cards,deck).run();
      ownRow=await readCollection();
    }else if(JSON.stringify([...merged.cards,...merged.deleted].map(card=>card.id).sort())!==JSON.stringify(JSON.parse(ownRow.cards).map(card=>card.id).sort())||deck!==ownRow.deck){
      await query(db,'UPDATE player_collections SET cards = ?, deck = ?, revision = revision+1 WHERE id = ? AND revision = ?',cards,deck,self.collection_id,ownRow.revision).run();
      ownRow=await readCollection();
    }
  }
  const sharedCollection=gameCollection(legacy,ownRow);
  const ownCollection=gameSheetCollection(sharedCollection,legacy?.sheetSetup);
  let importedCollection,editedSheetCardId;
  const characterSnapshot=(includeCollection=false)=>{
    const saved=gameView(state,revision,actor,manager,members).profile;
    const conceptTools=saved.conceptTools||[];
    const passives=saved.passives||[];
    const mindRules=saved.mindRules||[];
    const sources=[...passives,...conceptTools,...gameMindSources(mindRules)];
    const owned=[...gameUnlockedCards(saved),...ownCollection.cards,...(saved.passiveCards||[])];
    const deckCards=owned.filter(card=>ownCollection.deck.includes(card.id));
    const traits=new Map(ownCollection.stackTraits.filter(trait=>trait.name!=='출혈').map(trait=>[trait.name,trait]));
    const usedStacks=new Map();
    const collect=source=>{
      for(const name of (source.effects||[]).flatMap(effectStackNames)){
        if(usedStacks.has(name))continue;
        const trait=traits.get(name)||(ownCollection.stackNames.includes(name)&&!Object.hasOwn(blockStackDefaults,name)?{name,effects:[]}:null);
        if(!trait)continue;
        const entry={...trait,id:'character-stack:'+name};
        usedStacks.set(name,entry);
        collect(entry);
        for(const dependency of gameShareBundle(entry,owned).slice(1))collect(dependency);
      }
    };
    const collectionCards=includeCollection?ownCollection.cards:[];
    for(const source of [...sources,...deckCards,...collectionCards]){
      collect(source);
      for(const dependency of gameShareBundle(source,owned).slice(1))collect(dependency);
    }
    const {cards:references}=gameExportPassives([...sources,...usedStacks.values(),...collectionCards],owned);
    const cards=[...new Map([...collectionCards,...references].map(card=>[card.id,card])).values()];
    const stacks=[...usedStacks.values()].map(({id,...trait})=>trait);
    return {character:{...gameProfileFields({...saved,name:saved.name||self.name},saved.mind),art:saved.art||{}},
      passives:passives.map(migrateHanPassives),conceptTools,mindRules,cards,...(stacks.length?{stacks}:{}),
      ...(includeCollection?{collectionCardIds:collectionCards.map(card=>card.id),
        ...(ownCollection.deck.length?{deck:gameDeck([...gameCatalogue,...owned],ownCollection.deck).map(card=>card.id)}:{})}:{})};
  };
  if(input?.action==='stackExport'){
    try{
      const available=[...new Set([...ownCollection.stackNames,...Object.keys(blockStackDefaults)])];
      const names=input.name?available.filter(name=>name===input.name):available;
      if(!names.length)gameFail('다운로드할 중첩이 없어요.');
      const stacks=names.map(name=>ownCollection.stackTraits.find(trait=>trait.name===name)||blockStackDefaults[name]||{name,effects:[]});
      const visible=manager?stacks:gamePublicView(stacks);
      const profile=state.profiles[actor]||{};
      const owned=[...gameUnlockedCards(profile),...ownCollection.cards,...(profile.passiveCards||[])];
      const cards=gameExportPassives(visible.map((trait,index)=>({...trait,id:'stack-export:'+index})),owned).cards;
      const data={format:stackFileFormat,version:1,stacks:visible,cards};
      return json(manager?data:gamePublicView(data));
    }catch(e){if(e instanceof GameInputError)return error(e.message);throw e;}
  }
  if(['passiveExport','conceptToolExport','characterExport'].includes(input?.action)){
    try{
      const saved=gameView(state,revision,actor,manager,members).profile;
      const owned=[...ownCollection.cards,...(saved.passiveCards||[])];
      if(input.action==='conceptToolExport'){
        const tools=(saved.conceptTools||[]).filter(tool=>!input.id||tool.id===input.id);
        if(!tools.length)gameFail('다운로드할 개념 도구가 없어요.');
        const {cards}=gameExportPassives(tools,[...gameUnlockedCards(saved),...owned]);
        const data={format:conceptToolFileFormat,version:1,conceptTools:tools,cards};
        return json(manager?data:gamePublicView(data));
      }
      let passives=saved.passives||[];
      if(input.action==='passiveExport'){
        if(input.id)passives=passives.filter(passive=>passive.id===input.id);
        if(!passives.length)gameFail('다운로드할 패시브가 없어요.');
        const data={format:passiveFileFormat,version:1,...gameExportPassives(passives,owned)};
        return json(manager?data:gamePublicView(data));
      }
      const data={format:characterFileFormat,version:1,...characterSnapshot(true)};
      data.character.art=await gameCharacterArt(data.character.art,bucket);
      return json(manager?data:gamePublicView(data));
    }catch(e){if(e instanceof GameInputError)return error(e.message);throw e;}
  }
  const shares=()=>Object.values(state.cardShares||{}).filter(share=>members.some(member=>member.id===share.owner));
  const passiveShares=()=>Object.values(state.passiveShares||{}).filter(post=>members.some(member=>member.id===post.owner));
  let [savedSlots,{results:musicRows}]=turnMetadata??await readViewMetadata();
  let unlockedMusic=musicRows.map(row=>row.track);
  const musicAwards=[];
  const importDiagnostics=[];
  const catalogueKey=gameCatalogueVersion+(manager?'.gm':'.player');
  const view=async(version=revision,storedCollection=sharedCollection,editedCardId)=>{
    const setup=state.profiles[actor]?.sheetSetup;
    const collection=gameSheetCollection(storedCollection,setup);
    const data=gameView(state,version,actor,manager,members);
    delete data.profile.sheetSetup;
    data.profile.activityLocations=gameStoredActivityLocations(data.profile.activityLocations);
    if(importDiagnostics.length)data.importDiagnostics=importDiagnostics;
    data.roster=data.roster.map(({id,name,seat})=>({id,name,seat}));
    data.collectionRevision=collection.revision;
    data.canSetBattleMusic=canSetBattleMusic;
    data.canGrantRewards=canGrantRewards;
    data.canManageStory=canManageStory;
    data.battleMusic=state.battleMusicVerified?state.battleMusic:'auto';
    data.roomMusic=(state.roomMusic||[]).map(track=>({...track,url:'/api/rooms/'+room.code+'/game?music='+track.id}));
    if(data.battle){
      data.battle.roomMusic=data.roomMusic;
      const available=new Set(data.roomMusic.map(track=>track.id));
      data.battle.musicCues=state.battle?.musicCues?.filter(cue=>available.has(cue.track))||[];
    }
    data.unlockedBattleMusic=unlockedMusic;
    data.campaign=gameCampaignView(state,actor,manager);
    if(manager&&!studio)data.saveSlots=savedSlots;
    data.savedAt=state.lastSavedAt;
    const posts=shares();
    const ownerTraits=new Map([[actor,collection.stackTraits]]);
    await Promise.all([...new Set(posts.map(post=>post.owner))].filter(owner=>owner!==actor).map(async owner=>{
      const member=members.find(entry=>entry.id===owner);
      const row=await query(db,'SELECT cards, deck, stack_names, revision FROM player_collections WHERE id = ?',
        member.account_collection_id||member.collection_id).first();
      const profile=state.profiles[owner];
      ownerTraits.set(owner,gameSheetCollection(gameCollection(profile,row),profile?.sheetSetup).stackTraits);
    }));
    data.sharedCards=posts.map(({id,owner,bundle})=>{
      const card=bundle[0];
      const stackDefinitions=gameCardKeywordDefinitions(card,ownerTraits.get(owner),manager);
      return {id,owner,author:members.find(member=>member.id===owner).name,card,stackDefinitions,
        included:bundle.slice(1).map(entry=>entry.name)};
    });
    data.sharedPassives=passiveShares().map(({id,owner,passive,cards})=>({
      id,owner,author:members.find(member=>member.id===owner).name,passive,included:cards.map(({id,name})=>({id,name}))
    }));
    if(editedCardId)data.editedCardId=editedCardId;
    data.profile.cards=collection.cards.map(({shareOrigin,...card})=>({...card,requiredState:cardState(card.requiredState)}));
    data.profile.deck=setup&&!collection.deck.length?[]:
      gameDeck([...gameCatalogue,...gameUnlockedCards(state.profiles[actor]),...collection.cards],collection.deck).map(card=>card.id);
    data.profile.deckSaved=!!collection.deck.length;
    if(!studio){
      const locked=state.campaign?.party.find(unit=>unit.id===actor);
      if(locked)data.profile.deck=[...locked.deck];
    }
    data.profile.customStacks=collection.stackNames;
    data.profile.stackTraits=collection.stackTraits;
    data.profile.conceptStackTraits=Object.values(gameConceptTraits);
    const approved=studio?[]:state.campaign?.party.find(unit=>unit.id===actor)?.deck||[];
    const frozen=approved.flatMap(id=>state.campaign?.definitions[id]?[state.campaign.definitions[id]]:[]);
    const knownIds=new Set([...gameCatalogue,...gameUnlockedCards(state.profiles[actor]),...collection.cards].map(card=>card.id));
    const additionalDefaults=[...gameUnlockedCards(state.profiles[actor]),
      ...new Map(frozen.filter(card=>!knownIds.has(card.id)).map(card=>[card.id,card])).values()];
    data.catalogueKey=catalogueKey;
    if(cachedCatalogueKey===catalogueKey){
      delete data.defaults;
      data.additionalDefaults=additionalDefaults;
    }else{
      data.defaults=[...gameCatalogue,...additionalDefaults];
      data.baseCatalogueSize=gameCatalogue.length;
      data.conceptCardReference=conceptCardReference;
    }
    const known=[...gameCatalogue,...additionalDefaults,...collection.cards,...(data.profile.passives||[]),...(data.profile.conceptTools||[]),...(data.profile.passiveCards||[]),...gameMindSources(data.profile.mindRules)];
    data.profile.stackNames=[...new Set([...collection.stackNames,...known.flatMap(source=>
      (source.effects||[]).flatMap(effectStackNames))])];
    if(!studio){
      data.trainShop=gameTrainShopView(state,actor,manager);
      const run=state.storyRun;
      const index=run&&!run.finaleRules&&!state.storyOpening&&run.index>=7?run.index+storyStops.length-9:run?.index??0;
      const finale=run?.finale;
      if(finale)data.storyFinale={phase:finale.phase,step:finale.step,ending:finale.ending,
        action:finale.phase==='resist'?storyInnerSteps[finale.step]?.label:undefined,
        canResist:finale.phase==='resist'&&(canManageStory||self.seat>0&&finale.party.some(member=>member.id===actor)),
        waiting:finale.party.filter(({id})=>!finale.answers[id]).map(({name})=>name),
        canAnswer:finale.phase==='answer'&&finale.party.some(({id})=>id===actor)&&!finale.answers[actor],
        virtues:Object.entries(run.virtues?.[actor]||{})};
      data.storyMode={index,route:run?.route||null,length:storyStops.length,title:storyStageTitles[index],lastPeaceful:!!run?.lastPeaceful,
        puzzleOrbs:Object.keys(run?.puzzleOrbs||{}).length,requiredOrbs:Object.keys(storyOrbs).length};
      const opening=state.storyOpening;
      if(opening){
        data.storyOpening={id:opening.id,title:opening.title,choice:opening.choice,masks:opening.reference==='3.6.3'?run.masks||{}:undefined,cursor:opening.cursor??0,
          reading:!!gameStoryReading(opening),mode:opening.mode,
          tunnel:opening.tunnel?.waiting?{options:Object.entries(storyTunnelActions).map(([id,{label}])=>({id,label})),
            canChoose:opening.tunnel.party.some(member=>member.id===actor)&&!opening.tunnel.choices[actor],
            waiting:opening.tunnel.party.filter(member=>!opening.tunnel.choices[member.id]).map(({name})=>name)}:undefined,
          canChoose:opening.voters?.includes(actor)??false,ballot:opening.ballots?.[actor]?.id,
          voters:opening.voters?.length||0,options:gameStoryTally(opening),
          chooser:opening.chooser?state.profiles[opening.chooser]?.name||members.find(member=>member.id===opening.chooser)?.name:null};
      }
      data.storyPublished=state.publishedStory||[];
      data.storyInventory=state.trainWallets?.[actor]?.items||[];
      if(canGrantRewards)data.rewardOptions={
        items:Object.entries(trainShop).filter(([,item])=>!item.card).map(([id,item])=>({id,name:item.name})),
        cards:[...new Map([...conceptRewardCards.filter(card=>!gameCatalogue.includes(card)),...trainShopCards,...collection.cards].map(card=>[card.id,{id:card.id,name:card.name}])).values()]
      };
      data.dialogue=state.dialogue||[];
      data.dialogueTheme=gameDialogueTheme(state);
      data.dialogueChecks=(state.dialogueChecks||[]).filter(check=>canManageStory||check.scene==null||check.started);
      if(manager)data.dialogueCheckPlayers=members.filter(member=>member.seat>0||member.id===actor)
        .map(member=>({id:member.id,name:state.profiles[member.id]?.name||member.name}));
      if(manager&&state.battle)data.dialogueFoes=Object.values(state.battle.units).filter(unit=>unit.enemy).map(unit=>{
        const key=gameDialogueFoeKey(state.battle,unit);
        return {id:unit.id,name:unit.name,portrait:!!state.enemyDialogueArt?.[key]};
      });
    }
    data.profile.artSlots=Object.keys(data.profile.art||{});
    delete data.profile.art;
    if(!studio){
      const currentBattle=state.battle;
      const unit=currentBattle?.units[actor];
      data.canRequestEdit=gameActive(currentBattle)?!!(gameAlive(unit)&&!unit.enemy&&!unit.bot):self.seat!=null;
      data.pendingEdits=[...Object.values(state.betweenBattleEdits||{}),...Object.values(currentBattle?.pendingEdits||{})]
        .filter(edit=>manager||edit.actor===actor)
        .map(({id,actor,name,cardNames,passiveNames,next})=>({id,actor,name,cardNames,passiveNames,next:!!next}));
    }
    return json(manager?data:gamePublicView(data));
  };
  if(!input)return view();
  if(gameActive(b)&&!b.recoveryFromRound){
    b.recoveryFromRound=b.round;
    b.recoveryPartial=true;
  }
  if(input.action==='journeyDownload'){
    if(studio||!manager&&!(self.seat>0))return error('이 여정에 배정된 승객 또는 GM만 기록을 받을 수 있어요.',403);
    return journeyDownload(db,room,state);
  }

  if(input.action==='storyGuide')return canManageStory?json({sections:gameStorySections}):error('GM용 룰북이에요.',403);
  if(input.action==='sessionStory'){
    if(studio||!canManageStory&&!(self.seat>0))return error('세션에 배정된 승객 또는 GM만 대본을 볼 수 있어요.',403);
    return json({sections:canManageStory?gameSessionScenes:gamePublishedStory(state)});
  }
  if(['saveSlot','loadSlot','deleteSlot','exportSave','importSave'].includes(input.action)){
    if(!manager||studio)return error('세션의 GM 또는 방장만 저장 파일을 관리할 수 있어요.',403);
    if(input.action!=='importSave'&&!gameInt(input.slot,1,3))return error('저장 슬롯을 확인하세요.');
    if(input.action==='exportSave'){
      const record=await query(db,'SELECT data FROM campaign_saves WHERE room_code = ? AND slot = ?',room.code,input.slot).first();
      if(!record)return error('이 슬롯에 저장이 없어요.',404);
      return json(await gameExportSave(db,room.code,JSON.parse(record.data)));
    }
    if(input.revision!==revision)return error('다른 창에서 변경되었습니다. 다시 시도하세요.',409);
    if(input.action==='saveSlot'){
      if(!state.battle&&!state.campaign)return error('저장할 전투나 열차 기록이 없어요.');
      const label=gameText(input.label,40)||state.battle?.encounter?.name||'열차 기록';
      await query(db,'INSERT INTO campaign_saves(room_code,slot,data,label,updated_at,round) VALUES (?,?,?,?,?,?) ON CONFLICT(room_code,slot) DO UPDATE SET data=excluded.data,label=excluded.label,updated_at=excluded.updated_at,round=excluded.round',
        room.code,input.slot,JSON.stringify(gameSaveSnapshot(state)),label,new Date().toISOString(),state.battle?.round??null).run();
      savedSlots=await readSlots();
      return view();
    }
    if(input.action==='deleteSlot'){
      await query(db,'DELETE FROM campaign_saves WHERE room_code = ? AND slot = ?',room.code,input.slot).run();
      savedSlots=await readSlots();
      return view();
    }
  }
  const collectionEdit=['card','deck','cardClone','cardDelete','cardImport','cardTake','stackCreate','stackEdit','stackImport','stackDelete'].includes(input.action);
  if(['characterAccountSave','characterAccountSelect','characterAccountDelete','characterAccountClone'].includes(input.action)&&!account)
    return error('캐릭터 보관함을 사용하려면 ChatGPT로 로그인하세요.',401);
  if(collectionEdit&&input.collectionRevision!==ownCollection.revision||
    (!collectionEdit||legacy?.sheetSetup)&&input.revision!==revision){
    return error('저장 데이터가 먼저 변경됐어요. 다시 시도해 주세요.',409);
  }
  let rewardEntry;
  const livingFoes=studio||!b?[]:Object.values(b.units).filter(unit=>unit.enemy&&gameAlive(unit));
  const initialJourney=state.journeyWrite?[]:journeyEarlierLines(state);
  const journeyLogs=[];
  if(b)journeyBattleLogs.set(b,journeyLogs);
  const previousResult=b?.result;
  const previousCheckpoint=state.campaign?.checkpoints.at(-1)?.id;
  const previousOpen=new Set((state.dialogueChecks||[]).filter(check=>check.status==='open').map(check=>check.id));
  const lastDialogueId=state.dialogue?.at(-1)?.id;
  const profile=state.profiles[actor]??={cards:[],deck:[]};
  const saveSheetCollection=({cards,deleted,deck,stackData})=>{
    profile.sheetSetup={deck,stacks:JSON.parse(stackData)};
    if(JSON.stringify([...cards,...deleted])===JSON.stringify([...sharedCollection.cards,...sharedCollection.deleted]))return;
    const sharedDeck=input.action==='cardDelete'&&sharedCollection.deck.includes(input.id)?
      gameDeck([...gameCatalogue,...gameUnlockedCards(profile),...cards],sharedCollection.deck.filter(id=>id!==input.id)).map(card=>card.id):sharedCollection.deck;
    importedCollection={...sharedCollection,cards,deleted,deck:sharedDeck,stackData:ownRow?.stack_names||'[]',
      revision:sharedCollection.revision+1};
  };
  try{
    if(Object.hasOwn(gameAuthoringFormats,input.action)&&input.file?.format===gameAuthoringFormats[input.action]&&input.file.version===1){
      input={...input,file:gameInspectAuthoringImport(input.file,importDiagnostics)};
    }
    switch(input.action){
      case 'grantReward': {
        if(!canGrantRewards)return error('GM석에 배정된 사람만 보상을 지급할 수 있어요.',403);
        const candidates=members.filter(member=>member.seat>0||member.id===actor&&
          (b?.units[actor]||state.campaign?.party.some(unit=>unit.id===actor)));
        const recipients=input.target==='all'?candidates:candidates.filter(member=>member.id===input.target);
        const quantity=input.quantity;
        if(!recipients.length||!gameInt(quantity,1,input.kind==='currency'?9999:99))gameFail('지급 대상과 수량을 확인하세요.');
        const card=input.kind==='card'?[...gameCatalogue,...conceptRewardCards,...trainShopCards,...ownCollection.cards].find(entry=>entry.id===input.item):null;
        const shopItem=input.kind==='item'&&Object.hasOwn(trainShop,input.item)&&!trainShop[input.item].card?trainShop[input.item]:null;
        const storyItem=input.kind==='storyItem'?gameText(input.name,60):'';
        if((card||shopItem?.effect)&&quantity!==1)gameFail('카드와 개념 도구는 한 종류씩 지급하세요.');
        if(!card&&!shopItem&&!storyItem&&input.kind!=='currency')gameFail('지급할 보상을 선택하세요.');
        for(const member of recipients){
          const target=state.profiles[member.id]??={cards:[],deck:[]};
          const wallet=gameTrainWallet(state,member.id);
          if(input.kind==='currency')wallet.balance+=quantity;
          else if(shopItem)gameDeliverShopItem(target,wallet,input.item,quantity);
          else if(card){
            if(gameCatalogue.some(entry=>entry.id===card.id)||gameUnlockedCards(target).some(entry=>entry.id===card.id))
              gameFail('대상에게 이미 보관함에 있는 카드예요.');
            if(target.grantedCards?.length>=24)gameFail('지급 카드 보관 한도에 도달했어요.');
            (target.grantedCards??=[]).push({...card,image:''});
          }else{
            const items=wallet.items??=[];
            const existing=items.find(item=>item.name===storyItem);
            if(existing)existing.quantity+=quantity;
            else {
              if(items.length>=50)gameFail('이 승객의 소지품 보관함이 가득 찼어요.');
              items.push({name:storyItem,quantity});
            }
          }
        }
        rewardEntry='[GM 지급] '+recipients.map(member=>state.profiles[member.id]?.name||member.name).join(', ')+' · '+
          (card?.name||shopItem?.name||storyItem||'잔향 조각')+' ×'+quantity;
        if(b)gameLog(b,rewardEntry);
        break;
      }
      case 'trainPurchase': {
        if(studio||!gameTrainReady(state)||!state.campaign.party.some(unit=>unit.id===actor))gameFail('열차에 복귀한 승객만 자판기를 이용할 수 있어요.');
        const item=Object.hasOwn(trainShop,input.item)?trainShop[input.item]:null;
        if(!item)gameFail('구매할 상품을 선택하세요.');
        const wallet=gameTrainWallet(state,actor);
        if(wallet.balance<item.cost)gameFail('잔향 조각이 부족해요.');
        gameDeliverShopItem(profile,wallet,input.item);
        wallet.balance-=item.cost;
        break;
      }
      case 'trainDeckRequest': {
        const party=state.campaign?.party.find(unit=>unit.id===actor);
        if(studio||!gameTrainReady(state)||!party)gameFail('열차에 복귀한 뒤 덱 변경을 요청하세요.');
        if(!state.trainWallets?.[actor]?.permits)gameFail('덱 수정권이 필요해요.');
        const owned=[...gameCatalogue,...gameUnlockedCards(profile),...ownCollection.cards,...Object.values(state.campaign.definitions)];
        const cards=gameTrainDeck(state,input.cards,owned);
        const ids=cards.map(card=>card.id);
        if(JSON.stringify(ids.slice().sort())===JSON.stringify([...party.deck].sort()))gameFail('현재 덱과 구성이 같아요.');
        (state.trainDeckRequests??={})[actor]={id:gameId(),actor,name:party.name,cards:ids,cardNames:cards.map(card=>card.name)};
        break;
      }
      case 'trainDeckReview': {
        if(studio||!manager)return error('GM만 덱 변경을 승인할 수 있어요.',403);
        if(!gameTrainReady(state))gameFail('열차에서만 덱 변경을 처리할 수 있어요.');
        const pending=Object.values(state.trainDeckRequests||{}).find(entry=>entry.id===input.id);
        if(!pending||typeof input.approve!=='boolean')gameFail('대기 중인 요청을 선택하세요.');
        if(input.approve){
          const member=members.find(member=>member.id===pending.actor);
          const party=state.campaign.party.find(unit=>unit.id===pending.actor);
          const wallet=state.trainWallets?.[pending.actor];
          if(!member||!party||!wallet?.permits)gameFail('승객과 덱 수정권을 확인하세요.');
          const row=await query(db,'SELECT cards, deck, stack_names, revision FROM player_collections WHERE id = ?',member.account_collection_id||member.collection_id).first();
          const target=state.profiles[pending.actor];
          const owned=[...gameCatalogue,...gameUnlockedCards(target),...gameCollection(target,row).cards,...Object.values(state.campaign.definitions)];
          const cards=gameTrainDeck(state,pending.cards,owned);
          for(const card of cards)if(!gameCatalogue.includes(card))state.campaign.definitions[card.id]=card;
          party.deck=cards.map(card=>card.id);
          wallet.permits--;
        }
        delete state.trainDeckRequests[pending.actor];
        break;
      }
      case 'battleMusicUpload': {
        if(!canSetBattleMusic)return error('GM만 방에 음악을 올릴 수 있어요.',403);
        const track=await gameUploadRoomMusic(bucket,room.code,input);
        (state.roomMusic??=[]).push(track);
        break;
      }
      case 'battleMusic':
        if(!canSetBattleMusic)return error('GM만 전투 BGM을 고를 수 있어요.',403);
        if(input.track!=='auto'&&(typeof input.track!=='string'||!Object.hasOwn(battleMusicTracks,input.track)&&!state.roomMusic?.some(track=>track.id===input.track)))gameFail('전투 BGM을 선택하세요.');
        state.battleMusic=input.track;
        state.battleMusicVerified=true;
        break;
      case 'dialogueEnemyArt': {
        if(studio||!manager)return error('GM만 적 스탠딩을 등록할 수 있어요.',403);
        const unit=b?.units[input.speaker];
        if(!unit?.enemy)gameFail('현재 세션의 적을 선택하세요.');
        const image=input.portraitRequest instanceof Request?await gameStoreStanding(bucket,input.portraitRequest,input.portraitSize):input.image;
        gameValidateArt('normal.idle',image);
        const key=gameDialogueFoeKey(b,unit);
        const portraits=state.enemyDialogueArt??={};
        portraits[key]={image,version:(portraits[key]?.version||0)+1};
        break;
      }
      case 'survivalPresent': {
        if(!gameIsSurvival(b)||!gameActive(b)||!gameAlive(b.units[actor]))gameFail('종착역의 참가자만 개념구를 내보일 수 있어요.');
        if(!(profile.orbs||[]).includes(input.orb)||b.survival.presented.includes(input.orb))gameFail('아직 내보이지 않은 개념구를 선택하세요.');
        b.survival.presented.push(input.orb);
        gameLog(b,b.units[actor].name+' · 개념구를 내보였다 ('+b.survival.presented.length+'/3)');
        break;
      }
      case 'paperUi': {
        if(!gameIsPaper(b)||!gameActive(b))return view();
        const now=Date.now();
        if(b.units[actor]&&!b.units[actor].enemy)gamePaperUi(b,actor,input,now);
        else if(!manager)return view();
        gamePaperForce(b,members,now);
        break;
      }
      case 'paperControl': {
        if(!manager)return error('GM만 시스템 파괴전을 조정할 수 있어요.',403);
        if(!gameIsPaper(b)||!gameActive(b))gameFail('시스템 파괴전 진행 중에만 사용할 수 있어요.');
        if(input.command==='pause'){
          b.paper.paused=!b.paper.paused;
          if(!b.paper.paused)gamePaperRebase(b);
        }else if(Object.hasOwn(paperAdjustments,input.command)){
          if(input.command==='note'&&b.mode==='story'&&state.storyRun?.masks?.book==='refuse')gameFail('북 마스크의 메모를 받지 않았어요.');
          if(['note','echo'].includes(input.command)){
            const used=b.paper.used??=[];
            if(used.includes(input.command))gameFail('이미 사용했어요.');
            used.push(input.command);
          }
          gamePaperGauge(b,paperAdjustments[input.command],{virtue:'미덕을 지킨 선택',note:'북 마스크의 메모',echo:'존속의 잔향'}[input.command]);
        }else gameFail('조정할 항목을 선택하세요.');
        break;
      }
      case 'dialogueCheckCreate': {
        if(!canManageStory)return error('세션 GM만 판정을 요청할 수 있어요.',403);
        const title=gameText(input.title,120);
        const players=members.filter(member=>member.seat>0||member.id===actor);
        const targets=input.target==='all'?players.filter(member=>member.seat>0):players.filter(member=>member.id===input.target);
        if(input.target==='all'&&!targets.length)targets.push(self);
        const scene=input.scene;
        if(!title||!targets.length||!gameInt(input.stat,0,statNames.length-1)||!gameInt(input.difficulty,0,100)||
          (scene!=null&&!gameInt(scene,0,gameStorySections.length-1)))gameFail('판정 내용, 대상, 능력치와 0~100 난이도를 확인하세요.');
        const previous=state.dialogueChecks||[];
        const unfinished=previous.filter(check=>['queued','open'].includes(check.status));
        if(unfinished.length>=20)gameFail('대기 중인 판정을 먼저 마감해 주세요.');
        state.dialogueChecks=[...previous.filter(check=>!unfinished.includes(check)).slice(-19),...unfinished,{
          id:gameId(),title,stat:input.stat,difficulty:input.difficulty,status:scene==null?'open':'queued',
          ...(scene==null?{}:{scene}),targets:targets.map(member=>({id:member.id,name:state.profiles[member.id]?.name||member.name})),results:[]
        }];
        break;
      }
      case 'dialogueSceneStart': {
        if(!canManageStory)return error('세션 GM만 장면을 시작할 수 있어요.',403);
        if(!gameInt(input.scene,0,gameStorySections.length-1))gameFail('장면을 선택하세요.');
        gameOpenStoryScene(state,input.scene);
        break;
      }
      case 'storyTunnel': {
        const opening=gameCurrentStoryOpening(state,input.id), tunnel=opening.tunnel;
        if(!tunnel?.waiting)gameFail('터널에서 행동을 고를 수 있는 시점이 아니에요.');
        const member=tunnel.party.find(entry=>entry.id===actor), choice=storyTunnelActions[input.choice];
        if(input.choice==='finish'){
          if(!canManageStory)return error('GM만 터널 장면을 마칠 수 있어요.',403);
        }else{
          if(!member||tunnel.choices[actor]||!Object.hasOwn(storyTunnelActions,input.choice))gameFail('지금 고를 수 있는 행동을 확인하세요.');
          tunnel.choices[actor]=input.choice;
          gameAddStoryDialogue(state,profile.name||member.name,choice.label,actor);
          if(choice.name){
            const tools=profile.conceptTools??=[];
            if(tools.length<maxConceptTools){
              tools.push(gameConceptTool({name:choice.name,notes:choice.notes,usable:true,enabled:false,effects:[
                {kind:choice.kind,amount:choice.amount,when:'use',to:'self'},
                {kind:'consumeConceptTool',amount:1,when:'use',to:'self',toolSelector:'current'}
              ]},undefined,gameCatalogue));
              gameAddStoryDialogue(state,'판매원','“여기 있습니다.” '+choice.name+'을 개념 도구에 넣었습니다.');
            }else gameAddStoryDialogue(state,'나레이션','개념 도구 보관함이 가득 차 물품을 담지 못했습니다.');
          }else gameAddStoryDialogue(state,'나레이션',choice.text);
        }
        if(input.choice==='finish'||choice?.panic||tunnel.party.every(({id})=>tunnel.choices[id])){
          tunnel.waiting=false;
          gameTunnelAftermath(opening);
          gameAdvanceStory(state,opening);
        }
        break;
      }
      case 'storyAdvance': {
        if(!canManageStory)return error('GM만 대사를 넘길 수 있어요.',403);
        const opening=gameCurrentStoryOpening(state,input.id);
        if(!gameStoryReading(opening)||opening.cursor!==input.cursor)gameFail('이미 다음 대사로 넘어갔어요.');
        gameAdvanceStory(state,opening);
        break;
      }
      case 'storyConfigureChoice': {
        if(!canManageStory)return error('GM만 선택 방식을 정할 수 있어요.',403);
        const opening=gameCurrentStoryOpening(state,input.id);
        if(gameStoryReading(opening)||opening.tunnel?.waiting||Object.keys(opening.ballots||{}).length)gameFail('선택 방식을 정할 수 없는 시점이에요.');
        const voters=members.filter(member=>member.seat>0||member.id===actor);
        if(!['vote','individual'].includes(input.mode))gameFail('선택 방식을 확인하세요.');
        if(input.mode==='individual'&&!voters.some(member=>member.id===input.chooser))gameFail('선택할 사람을 지정하세요.');
        opening.mode=input.mode;
        opening.chooser=input.mode==='individual'?input.chooser:null;
        const passengers=voters.filter(member=>member.seat>0).map(member=>member.id);
        opening.voters=input.mode==='individual'?[input.chooser]:passengers.length?passengers:[actor];
        break;
      }
      case 'storyMask': {
        if(!canManageStory)return error('GM만 일행의 결정을 확정할 수 있어요.',403);
        const opening=state.storyOpening;
        if(!opening?.choice||opening.id!==input.id||opening.reference!=='3.6.3'||
          !Object.hasOwn(storyMaskNames,input.mask)||!['accept','refuse'].includes(input.decision))
          gameFail('마지막 장면에서 두 마스크의 제안에 답해 주세요.');
        const masks=state.storyRun.masks??={};
        if(masks[input.mask])gameFail('이미 답한 제안이에요.');
        masks[input.mask]=input.decision;
        const paper=input.mask==='paper';
        gameAddStoryDialogue(state,storyMaskNames[input.mask],input.decision==='accept'?
          paper?'“그럼 제가 준비한 회수 장치에 들어오십시오. 출구는 제가 닫겠습니다.”':'“이 메모를 가져가요. 자기 글씨가 아닌 목소리를 알아볼 수 있을 거예요.”':
          paper?'“회수 장치를 쓰지 않으시겠다면, 그 결정도 기록하겠습니다.”':'“알겠어요. 메모는 여기 둘게요. 당신이 한 말은 저만 기억해 둘게요.”');
        break;
      }
      case 'storyAnswer': {
        const run=state.storyRun, finale=run?.finale;
        if(finale?.phase!=='answer'||!finale.party.some(member=>member.id===actor)||finale.answers[actor])
          gameFail('현재 대답할 수 있는 승객이 아니에요.');
        const virtues=run.virtues?.[actor]||{};
        const belief=Object.keys(virtues).length?gameText(input.belief,240):'';
        const virtue=Object.hasOwn(virtues,input.virtue)?input.virtue:'';
        if((belief||virtue)&&(!belief||!virtue))gameFail('신념 한 문장과 이번 여정에서 얻은 미덕을 함께 고르세요.');
        finale.answers[actor]={belief,virtue};
        if(belief)gameAddStoryDialogue(state,finale.party.find(member=>member.id===actor).name,
          belief+' · '+virtues[virtue],actor);
        break;
      }
      case 'storyFinaleAdvance': {
        const finale=state.storyRun?.finale;
        if(!canManageStory&&!(finale?.phase==='resist'&&self.seat>0&&finale.party.some(member=>member.id===actor)))
          return error('이 종막 행동을 진행할 수 없어요.',403);
        if(!finale||finale.phase!==input.phase||finale.step!==input.step||finale.phase==='complete')
          gameFail('이미 진행한 종막이에요.');
        if(finale.phase==='answer'){
          const waiting=finale.party.filter(({id})=>!finale.answers[id]);
          if(waiting.length&&input.closeAnswers!==true)gameFail('모든 승객이 답하거나 침묵을 선택할 때까지 기다려 주세요.');
          for(const {id} of waiting)finale.answers[id]={belief:'',virtue:''};
          gameResolveStoryAnswers(state);
        }else if(finale.phase==='resist'){
          const task=storyInnerSteps[finale.step++];
          gameAddStoryDialogue(state,'나레이션',task.text);
          if(finale.step===storyInnerSteps.length){
            finale.phase='complete';finale.ending='true';
            gameStoryEpilogue(state,'진 엔딩');
          }
        }else if(finale.phase==='witness'){
          finale.phase='complete';finale.ending='normal';
          gameStoryEpilogue(state,'노말 엔딩 · 구조');
        }
        break;
      }
      case 'storyChoice': {
        const opening=gameCurrentStoryOpening(state,input.id);
        if(studio||!opening.voters?.includes(actor)||!canManageStory&&!(self.seat>0))
          return error('이 장면을 선택할 수 있는 참가자가 아니에요.',403);
        if(gameStoryReading(opening))gameFail('대사를 모두 읽은 뒤 선택해 주세요.');
        const option=gameStoryOptions(opening).find(item=>item.id===input.choice);
        if(!option)gameFail('선택지를 확인하세요.');
        const action=option.id==='defy'?gameText(input.message,500):option.label;
        if(!action)gameFail('어떤 행동을 시도할지 적어 주세요.');
        const entry={id:option.id,name:profile.name||self.name,action,actor};
        if(opening.mode==='vote')(opening.ballots??={})[actor]=entry;
        else gameResolveStoryChoice(state,opening,option.id,[entry]);
        break;
      }
      case 'storyResolveVote': {
        if(!canManageStory)return error('GM만 투표를 마감할 수 있어요.',403);
        const opening=gameCurrentStoryOpening(state,input.id);
        const results=gameStoryTally(opening);
        const most=Math.max(...results.map(option=>option.count));
        if(opening.mode!=='vote'||!most||!results.some(option=>option.id===input.choice&&option.count===most))
          gameFail('득표수가 가장 많은 선택지만 확정할 수 있어요.');
        const entries=Object.values(opening.ballots).filter(ballot=>ballot.id===input.choice);
        gameResolveStoryChoice(state,opening,input.choice,input.choice==='defy'?entries:
          [{name:'일행',actor:'story:party',action:entries[0].action}]);
        break;
      }
      case 'storyPublish': {
        if(!canManageStory)return error('GM만 대본을 공개할 수 있어요.',403);
        if(!gameInt(input.block,0,99)||!state.publishedStory?.some(section=>section.scene===input.scene)||
          !gamePublishStory(state,input.scene,input.block))gameFail('시작한 장면에서 공개할 문단을 선택하세요.');
        break;
      }
      case 'dialogueCheckClose': {
        if(!canManageStory)return error('세션 GM만 판정을 마감할 수 있어요.',403);
        const check=state.dialogueChecks?.find(entry=>entry.id===input.id);
        if(!check||!['queued','open'].includes(check.status))gameFail('진행 중이거나 예약된 판정만 마감할 수 있어요.');
        check.status='closed';
        break;
      }
      case 'dialogueCheckAttempt': {
        const check=state.dialogueChecks?.find(entry=>entry.id===input.id);
        const target=check?.targets.find(member=>member.id===actor);
        if(studio||!target)return error('이 판정을 시도할 수 있는 대상이 아니에요.',403);
        if(check.status!=='open'||check.results.some(result=>result.actor===actor))gameFail('이 판정에 이미 참여했거나 판정이 마감됐어요.');
        if(!gameInt(input.stat,0,statNames.length-1))gameFail('판정에 사용할 능력치를 고르세요.');
        const score=profile.stats?.[input.stat]??50;
        const value=statCheckValue(score,input.stat!==check.stat);
        check.results.push({actor,stat:input.stat,score,value,success:value>=check.difficulty});
        if(check.results.length===check.targets.length)check.status='closed';
        break;
      }
      case 'dialogue': {
        if(studio)gameFail('세션 안에서 대사를 보낼 수 있어요.');
        const message=gameText(input.message,500);
        if(!message)gameFail('대사를 입력하세요.');
        if(gameIsPaper(b)&&gameActive(b)&&!b.paper.paused&&!input.speaker&&(!manager||b.units[actor])&&
          !gamePaperChat(b,Date.now()))return error('지금 하신 말은 전해지지 않았습니다.',409);
        const previous=state.dialogue||[];
        const at=Math.max(Date.now(),previous.at(-1)?.at||0);
        let speaker={actor,name:profile.name||self.name,...(profile.art?.['normal.idle']?{artVersion:profile.artVersion||0}:{})};
        let unitId=b?.units[actor]?actor:null;
        if(input.speaker==='story:narrator'||input.speaker==='story:announcement'){
          if(!manager)return error('GM만 나레이션이나 안내방송을 쓸 수 있어요.',403);
          speaker={actor:input.speaker,name:input.speaker==='story:narrator'?'나레이션':'안내방송'};
          unitId=null;
        }else if(input.speaker){
          if(!manager)return error('GM만 적으로 대화할 수 있어요.',403);
          const unit=b?.units[input.speaker];
          if(!unit?.enemy)gameFail('현재 세션의 적을 선택하세요.');
          const key=gameDialogueFoeKey(b,unit),portrait=state.enemyDialogueArt?.[key];
          speaker={actor:'foe:'+key,name:unit.name,enemy:true,...(portrait?.image?{portraitKey:key,artVersion:portrait.version}:{})};
          unitId=unit.id;
        }
        state.dialogue=[...previous.slice(-99),{id:gameId(),...speaker,message,at,...(unitId&&b.id?{unitId,battleId:b.id}:{})}];
        break;
      }
      case 'art': {
        if(!studio&&gameActive(b)&&b.units[actor])gameFail('전투 중에는 일러스트를 변경할 수 없어요.');
        const slot=String(input.slot||'');
        gameValidateArt(slot,input.portraitRequest instanceof Request?'':input.image);
        const image=input.portraitRequest instanceof Request?await gameStoreStanding(bucket,input.portraitRequest,input.portraitSize):input.image;
        profile.art??={};
        if(image)profile.art[input.slot]=image;
        else delete profile.art[input.slot];
        profile.artVersion=(profile.artVersion||0)+1;
        break;
      }
      case 'characterSheetReset': {
        if(gameActive(b)&&b.units[actor])return error('전투가 끝난 후 새 캐릭터 시트를 만들 수 있어요.',403);
        if(input.confirm!==true)gameFail('현재 캐릭터 시트를 비울지 확인하세요.');
        const retained=['cards','orbs','shopCards','conceptCarry','mind','guilt','debt','collapsed'];
        const previous=Object.fromEntries(retained.filter(key=>Object.hasOwn(profile,key)).map(key=>[key,profile[key]]));
        state.profiles[actor]={...previous,artVersion:(profile.artVersion||0)+1,sheetSetup:{deck:[],stacks:[]}};
        break;
      }
      case 'profile': {
        const fields=gameProfileFields(input,profile.mind??50);
        if(input.mindRules!==undefined){
          fields.mindRules=gameCharacterMindRules(input.mindRules,[...gameCatalogue,...gameUnlockedCards(profile),
            ...ownCollection.cards,...(profile.passiveCards||[])]);
        }
        Object.assign(profile,fields);
        break;
      }
      case 'characterAccountSave': {
        if(gameActive(b)&&b.units[actor])gameFail('전투가 끝난 후 캐릭터를 저장할 수 있어요.');
        const snapshot=characterSnapshot();
        if(profile.sheetSetup)snapshot.sheetSetup=profile.sheetSetup;
        if(!state.profiles[actor]?.name)gameFail('캐릭터 시트를 먼저 저장하세요.');
        snapshot.character.art=await gameCharacterArt(snapshot.character.art,bucket,true);
        const data=JSON.stringify(snapshot);
        if(data.length>850000)gameFail('캐릭터 시트와 카드 데이터가 너무 커요.');
        const {name,country}=snapshot.character;
        if(input.id){
          if(typeof input.id!=='string'||!gameInt(input.characterRevision,1,Number.MAX_SAFE_INTEGER))gameFail('저장할 캐릭터를 확인하세요.');
          const saved=await query(db,'UPDATE account_characters SET name = ?, country = ?, data = ?, updated_at = ?, revision = revision+1 WHERE id = ? AND owner_id = ? AND revision = ?',
            name,country,data,Date.now(),input.id,account,input.characterRevision).run();
          if(!saved.meta.changes)return error('캐릭터가 이미 변경됐거나 이 계정에 없어요.',409);
        }else{
          const saved=await query(db,`INSERT INTO account_characters (id,owner_id,name,country,data,updated_at)
            SELECT ?,?,?,?,?,? WHERE (SELECT COUNT(*) FROM account_characters WHERE owner_id = ?) < ?`,
            gameId(),account,name,country,data,Date.now(),account,maxAccountCharacters).run();
          if(!saved.meta.changes)gameFail('계정에 캐릭터는 '+maxAccountCharacters+'명까지 저장할 수 있어요.');
        }
        return view();
      }
      case 'characterAccountSelect': {
        if(gameActive(b)&&b.units[actor])gameFail('전투가 끝난 후 캐릭터를 선택할 수 있어요.');
        if(typeof input.id!=='string')gameFail('불러올 캐릭터를 선택하세요.');
        const saved=await query(db,'SELECT data FROM account_characters WHERE id = ? AND owner_id = ?',input.id,account).first();
        if(!saved)return error('이 계정에 저장된 캐릭터를 찾을 수 없어요.',404);
        const snapshot=JSON.parse(saved.data);
        const ids=new Map();
        await gameLoadCharacter(profile,snapshot,ids,bucket);
        if(snapshot.sheetSetup){
          const remap=id=>ids.get(id)||id;
          profile.sheetSetup={deck:[...snapshot.sheetSetup.deck],
            stacks:snapshot.sheetSetup.stacks.map(stack=>typeof stack==='string'?stack:{
              ...stack,effects:stack.effects.map(effect=>mapEffectCardReferences(effect,remap))
            })};
        }else delete profile.sheetSetup;
        profile.accountCharacterId=input.id;
        break;
      }
      case 'characterAccountDelete':
      case 'characterAccountClone': {
        if(gameActive(b)&&b.units[actor])gameFail('전투가 끝난 후 저장된 캐릭터를 관리할 수 있어요.');
        if(typeof input.id!=='string'||!gameInt(input.characterRevision,1,Number.MAX_SAFE_INTEGER))
          gameFail('관리할 캐릭터를 확인하세요.');
        if(input.action==='characterAccountDelete'){
          const removed=await query(db,'DELETE FROM account_characters WHERE id=? AND owner_id=? AND revision=?',
            input.id,account,input.characterRevision).run();
          if(!removed.meta.changes)return error('캐릭터가 이미 변경됐거나 이 계정에 없어요.',409);
          return view();
        }
        const source=await query(db,'SELECT name,country,data FROM account_characters WHERE id=? AND owner_id=? AND revision=?',
          input.id,account,input.characterRevision).first();
        if(!source)return error('캐릭터가 이미 변경됐거나 이 계정에 없어요.',409);
        const snapshot=JSON.parse(source.data);
        const name=source.name.slice(0,31)+' (복제)';
        snapshot.character.name=name;
        snapshot.character.art=await gameCharacterArt(snapshot.character.art??{},bucket,true);
        const copied=await query(db,`INSERT INTO account_characters (id,owner_id,name,country,data,updated_at)
          SELECT ?,?,?,?,?,? WHERE (SELECT COUNT(*) FROM account_characters WHERE owner_id=?)<?
          AND EXISTS (SELECT 1 FROM account_characters WHERE id=? AND owner_id=? AND revision=?)`,
          gameId(),account,name,source.country,JSON.stringify(snapshot),Date.now(),account,maxAccountCharacters,
          input.id,account,input.characterRevision).run();
        if(!copied.meta.changes)return error('캐릭터가 변경됐거나 계정 보관 한도에 도달했어요.',409);
        return view();
      }
      case 'conceptToolImport': {
        if(gameActive(b)&&b.units[actor])gameFail('전투가 끝난 후 파일을 가져올 수 있어요.');
        const file=input.file,existing=profile.conceptTools||[];
        if(file?.format!==conceptToolFileFormat||file.version!==1)gameFail('개념 도구 파일 종류 또는 버전을 확인하세요.');
        if(!Array.isArray(file.conceptTools)||!file.conceptTools.length)gameFail('가져올 수 있는 개념 도구가 없어요.');
        if(existing.length+file.conceptTools.length>maxConceptTools)gameFail('개념 도구는 '+maxConceptTools+'개까지 저장할 수 있어요.');
        const {conceptTools,passiveCards}=gameImportPassives(
          {passives:[],conceptTools:file.conceptTools,cards:file.cards},[],profile.passiveCards||[],false,true);
        profile.conceptTools=[...existing,...conceptTools];
        profile.passiveCards=passiveCards;
        break;
      }
      case 'passiveImport':
      case 'characterImport': {
        if(gameActive(b)&&b.units[actor])gameFail('전투가 끝난 후 파일을 가져올 수 있어요.');
        const file=input.file,character=input.action==='characterImport';
        if(file?.format!==(character?characterFileFormat:passiveFileFormat)||file.version!==1)gameFail('파일 종류 또는 버전을 확인하세요.');
        if(character){
          const ids=new Map();
          const incomingCards=file.collectionCardIds??[];
          if(!Array.isArray(incomingCards)||new Set(incomingCards).size!==incomingCards.length||
            incomingCards.some(id=>typeof id!=='string'||!Array.isArray(file.cards)||!file.cards.some(card=>card?.id===id)))
            gameFail('캐릭터 파일의 제작 카드 목록을 확인하세요.');
          const content=({id,shareOrigin,...card})=>JSON.stringify(card);
          for(const card of (Array.isArray(file.cards)?file.cards:[])){
            if(!card||!incomingCards.includes(card.id)||!Array.isArray(card.effects)||
              card.effects.some(effect=>effectCardReferences(effect).length))continue;
            const normalized=gameCard(card,card.id,[...gameCatalogue,...ownCollection.cards]);
            const reusable=ownCollection.cards.find(existing=>!Array.from(ids.values()).includes(existing.id)&&content(existing)===content(normalized));
            if(reusable)ids.set(card.id,reusable.id);
          }
          await gameLoadCharacter(profile,file,ids,bucket);
          if(file.stacks!=null||incomingCards.length||file.deck!=null){
            const incomingStacks=file.stacks??[];
            if(!Array.isArray(incomingStacks)||incomingStacks.length>maxCustomStacks)gameFail('캐릭터 파일의 중첩 목록을 확인하세요.');
            const names=new Set(ownCollection.stackNames);
            const stackTraits=[...ownCollection.stackTraits];
            const cards=[...ownCollection.cards];
            const owned=[...gameUnlockedCards(profile),...cards,...profile.passiveCards];
            const importedCards=new Map();
            for(const id of incomingCards){
              const mapped=ids.get(id);
              const card=profile.passiveCards.find(entry=>entry.id===mapped);
              if(!cards.some(existing=>existing.id===mapped)){
                importedCards.set(mapped,card);
                for(const dependency of gameShareBundle(card,owned).slice(1))
                  if(!cards.some(existing=>existing.id===dependency.id))importedCards.set(dependency.id,dependency);
              }
            }
            const seen=new Set();
            for(const entry of incomingStacks){
              const name=gameStackName(entry?.name);
              if(seen.has(name)||!Array.isArray(entry.effects))gameFail('캐릭터 파일의 중첩 목록을 확인하세요.');
              seen.add(name);
              if(names.has(name)||name==='출혈'||Object.hasOwn(conceptStacks,name)||
                Object.hasOwn(basicStacks,name)&&!Object.hasOwn(blockStackDefaults,name))continue;
              const trait=gameStackTrait({...entry,name,effects:entry.effects.map(effect=>
                mapEffectCardReferences(effect,id=>ids.get(id)||id))},owned);
              names.add(name);
              stackTraits.push(trait);
              for(const card of gameShareBundle({...trait,id:'character-stack:'+name},owned).slice(1))
                if(!cards.some(existing=>existing.id===card.id))importedCards.set(card.id,card);
            }
            if(names.size>maxCustomStacks)gameFail('가져올 중첩이 보관 한도를 넘었어요.');
            const mergedCards=[...cards,...importedCards.values()];
            let deck=ownCollection.deck;
            if(file.deck!=null){
              const available=[...gameCatalogue,...gameUnlockedCards(profile),...mergedCards];
              if(!Array.isArray(file.deck))gameFail('캐릭터 파일의 덱 목록을 확인하세요.');
              deck=gameValidateDeck(file.deck.map(id=>ids.get(id)||id),available).map(card=>card.id);
            }
            if(names.size!==ownCollection.stackNames.length||importedCards.size||deck!==ownCollection.deck){
              const stackNames=[...names];
              const stackData=JSON.stringify(stackNames.map(name=>stackTraits.find(trait=>trait.name===name)||name));
              if(stackData.length>150000)gameFail('중첩 효과 보관함 용량을 초과했어요.');
              if(JSON.stringify([...mergedCards,...ownCollection.deleted]).length>900000)gameFail('카드 보관함 용량을 초과했어요.');
              const next={...ownCollection,stackNames,stackTraits,stackData,
                cards:mergedCards,deck,revision:ownCollection.revision+1};
              if(profile.sheetSetup)saveSheetCollection(next);else importedCollection=next;
            }
            if(incomingCards.length){
              const references=new Set(gameExportPassives([
                ...profile.passives,...profile.conceptTools,...gameMindSources(profile.mindRules)
              ],owned).cards.map(card=>card.id));
              profile.passiveCards=profile.passiveCards.filter(card=>references.has(card.id));
            }
          }
          delete profile.accountCharacterId;
        }else{
          if(!file.passives?.length)gameFail('가져올 수 있는 패시브가 없어요.');
          Object.assign(profile,gameImportPassives(file,profile.passives||[],profile.passiveCards||[],false));
        }
        break;
      }
      case 'conceptToolUse': {
        const unit=b?.units[actor];
        if(!gameActive(b)||b.phase!=='planning'||!gameAlive(unit)||unit.blockedRounds||b.postAttackMovement||b.discardPhase)
          gameFail('행동을 고르는 중에 살아 있는 승객만 도구를 사용할 수 있어요.');
        unit.conceptTools??=[...(profile.conceptTools||[])];
        const tool=unit.conceptTools.find(item=>item.id===input.id);
        if(!tool?.usable||!tool.effects.some(effect=>effect.when==='use'))gameFail('사용 가능한 도구를 확인하세요.');
        const target=input.target==null?unit:b.units[input.target];
        if(input.target!=null&&!Object.hasOwn(b.units,input.target)||!gameAlive(target))gameFail('도구를 사용할 대상을 확인하세요.');
        gameLog(b,unit.name+' · 개념 도구 사용 · '+tool.name);
        gameUseConceptTool(b,unit,tool,target,'use');
        if(!Object.values(b.units).some(foe=>foe.enemy&&gameAlive(foe)))gameNext(b);
        break;
      }
      case 'conceptTool':
      case 'conceptToolToggle':
      case 'conceptToolDelete': {
        const list=profile.conceptTools??=[];
        const creating=input.action==='conceptTool';
        const id=creating?input.tool?.id:input.id;
        const index=list.findIndex(tool=>tool.id===id);
        if(index<0&&(id||!creating))gameFail('변경할 개념 도구를 찾을 수 없어요.');
        if(creating){
          if(index<0&&list.length>=maxConceptTools)gameFail('개념 도구는 '+maxConceptTools+'개까지 저장할 수 있어요.');
          const owned=[...gameCatalogue,...ownCollection.cards,...(profile.passiveCards||[])];
          const tool=gameConceptTool({...input.tool,enabled:input.tool?.enabled===true},id||undefined,owned);
          if(index<0)list.push(tool);
          else list[index]=tool;
        }else if(input.action==='conceptToolToggle')list[index].enabled=!list[index].enabled;
        else list.splice(index,1);
        if(profile.passiveCards?.length&&input.action!=='conceptToolToggle'){
          const owned=[...ownCollection.cards,...profile.passiveCards];
          const needed=new Set(gameExportPassives([...list,...(profile.passives||[]),...gameMindSources(profile.mindRules)],owned).cards.map(card=>card.id));
          profile.passiveCards=profile.passiveCards.filter(card=>needed.has(card.id));
        }
        break;
      }
      case 'passive':
      case 'passiveToggle':
      case 'passiveDelete':
      case 'passiveClone':
      case 'passiveTake': {
        const list=profile.passives??=[];
        const owned=[...gameCatalogue,...ownCollection.cards,...(profile.passiveCards||[])];
        if(input.action==='passiveTake'){
          const post=passiveShares().find(share=>share.id===input.id&&share.owner!==actor);
          if(!post)gameFail('공유 패시브가 없거나 공유가 해제됐어요.');
          if(list.length>=maxPassives)gameFail('패시브는 '+maxPassives+'개까지 저장할 수 있어요.');
          if(list.some(passive=>passive.sharedFrom===post.id))gameFail('이미 가져온 패시브예요.');
          const dependencies=[...new Map([...(profile.passiveCards||[]),...post.cards].map(card=>[card.id,card])).values()];
          if(dependencies.length>48)gameFail('패시브의 참조 카드가 너무 많아요.');
          const passive=gamePassive({...post.passive,enabled:false},undefined,[...owned,...dependencies]);
          profile.passiveCards=dependencies;
          list.push({...passive,sharedFrom:post.id});
          break;
        }
        const id=input.action==='passive'?input.passive?.id:input.id;
        const index=list.findIndex(passive=>passive.id===id);
        if(id&&index<0||input.action!=='passive'&&index<0)gameFail('변경할 패시브를 찾을 수 없어요.');
        if(input.action==='passiveDelete')list.splice(index,1);
        else if(input.action==='passiveToggle')list[index].enabled=!list[index].enabled;
        else if(input.action==='passiveClone'){
          if(list.length>=maxPassives)gameFail('패시브는 '+maxPassives+'개까지 저장할 수 있어요.');
          const {sharedFrom,...original}=list[index];
          list.push({...original,id:gameId(),name:original.name.slice(0,31)+' 사본',enabled:false});
        }else if(index>=0)list[index]={...list[index],...gamePassive(input.passive,id,owned)};
        else{
          if(list.length>=maxPassives)gameFail('패시브는 '+maxPassives+'개까지 저장할 수 있어요.');
          list.push(gamePassive(input.passive,undefined,owned));
        }
        if(profile.passiveCards?.length&&['passive','passiveDelete'].includes(input.action)){
          const needed=new Set([...list,...(profile.conceptTools||[]),...gameMindSources(profile.mindRules)].flatMap(passive=>gameShareBundle(passive,[...ownCollection.cards,...profile.passiveCards]).slice(1).map(card=>card.id)));
          profile.passiveCards=profile.passiveCards.filter(card=>needed.has(card.id));
        }
        break;
      }
      case 'passiveShare': {
        const passive=profile.passives?.find(item=>item.id===input.id);
        if(!passive)gameFail('공유할 패시브를 찾을 수 없어요.');
        const cards=gameShareBundle(passive,[...ownCollection.cards,...(profile.passiveCards||[])]).slice(1)
          .map(({image,...card})=>card);
        const existing=passiveShares().find(post=>post.owner===actor&&post.passive.id===passive.id);
        const id=existing?.id??gameId();
        if(!existing&&passiveShares().filter(post=>post.owner===actor).length>=maxPassives)gameFail('패시브는 '+maxPassives+'개까지 공유할 수 있어요.');
        (state.passiveShares??={})[id]={id,owner:actor,passive,cards};
        break;
      }
      case 'passiveUnshare': {
        const post=passiveShares().find(share=>share.id===input.id&&share.owner===actor);
        if(!post)gameFail('내가 공유한 패시브만 공유를 해제할 수 있어요.');
        delete state.passiveShares[post.id];
        break;
      }
      case 'cardShare': {
        const card=ownCollection.cards.find(entry=>entry.id===input.id);
        if(!card)gameFail('보관함에서 공유할 카드를 찾을 수 없어요.');
        const bundle=gameShareBundle(card,ownCollection.cards);
        const posts=state.cardShares??={};
        const existing=shares().find(share=>share.owner===actor&&share.bundle[0].id===card.id);
        const id=existing?.id??gameId();
        posts[id]={id,owner:actor,bundle};
        break;
      }
      case 'cardUnshare': {
        const post=Object.hasOwn(state.cardShares||{},input.id)&&state.cardShares[input.id];
        if(!post||post.owner!==actor)gameFail('내가 공유한 카드만 공유를 해제할 수 있어요.');
        delete state.cardShares[input.id];
        break;
      }
      case 'card':
      case 'deck':
      case 'cardClone':
      case 'cardDelete':
      case 'cardImport':
      case 'stackCreate':
      case 'stackEdit':
      case 'stackDelete':
      case 'stackImport':
      case 'cardTake': {
        const {cards,deleted,stackNames,stackTraits}=ownCollection;
        let {deck}=ownCollection,editedCardId;
        const owned=[...gameCatalogue,...gameUnlockedCards(profile),...cards];
        switch(input.action){
          case 'stackCreate': {
            const name=gameStackName(input.name);
            if(stackNames.includes(name)||Object.hasOwn(basicStacks,name)||Object.hasOwn(conceptStacks,name))gameFail('이미 등록한 중첩이에요.');
            if(stackNames.length>=maxCustomStacks)gameFail('중첩은 '+maxCustomStacks+'개까지 등록할 수 있어요.');
            stackNames.push(name);
            break;
          }
          case 'stackEdit': {
            if(!stackNames.includes(input.name)){
              if(!Object.hasOwn(blockStackDefaults,input.name))gameFail('편집할 중첩을 먼저 등록하세요.');
              if(stackNames.length>=maxCustomStacks)gameFail('중첩 보관 한도를 확인하세요.');
              stackNames.push(input.name);
            }
            const trait=gameStackTrait(input,[...owned,...(profile.passiveCards||[])]);
            const index=stackTraits.findIndex(item=>item.name===trait.name);
            if(index<0)stackTraits.push(trait);else stackTraits[index]=trait;
            break;
          }
          case 'stackDelete': {
            const index=stackNames.indexOf(input.name);
            if(index<0)gameFail('계정에 저장된 중첩만 삭제할 수 있어요.');
            stackNames.splice(index,1);
            const traitIndex=stackTraits.findIndex(trait=>trait.name===input.name);
            if(traitIndex>=0)stackTraits.splice(traitIndex,1);
            break;
          }
          case 'stackImport': {
            const file=input.file;
            if(file?.format!==stackFileFormat||file.version!==1||!Array.isArray(file.stacks)||!file.stacks.length||
              file.stacks.length>maxCustomStacks||!Array.isArray(file.cards))
              gameFail('중첩 파일 형식 또는 보관 한도('+maxCustomStacks+'개)를 확인하세요.');
            const names=new Set();
            const incoming=file.stacks.map(trait=>{
              const name=gameStackName(trait?.name);
              if(names.has(name)||!Object.hasOwn(blockStackDefaults,name)&&(stackNames.includes(name)||Object.hasOwn(basicStacks,name)||Object.hasOwn(conceptStacks,name)))
                gameFail('이미 등록된 중첩이 있어요. '+name);
              names.add(name);
              if(!Array.isArray(trait.effects))gameFail('중첩 효과를 확인하세요.');
              return {...trait,name};
            });
            if(stackNames.length+incoming.filter(trait=>!stackNames.includes(trait.name)).length>maxCustomStacks)
              gameFail('중첩 보관 한도를 확인하세요.');
            if(file.cards.some(card=>!card||typeof card.id!=='string'))gameFail('참조 카드 파일 형식을 확인하세요.');
            const ids=new Map(file.cards.map(card=>[card.id,gameId()]));
            const unlocked=gameUnlockedCards(profile);
            const imported=file.cards.length?gameImportCards(file.cards,[...unlocked,...cards],false,ids):[];
            const known=[...owned,...imported];
            const traits=incoming.map(trait=>gameStackTrait({...trait,
              effects:trait.effects.map(effect=>mapEffectCardReferences(effect,id=>ids.get(id)||id))},known));
            cards.push(...imported);
            for(const trait of traits){
              if(!stackNames.includes(trait.name))stackNames.push(trait.name);
              const index=stackTraits.findIndex(entry=>entry.name===trait.name);
              if(index<0)stackTraits.push(trait);else stackTraits[index]=trait;
            }
            break;
          }
          case 'card': {
            if(!input.card||typeof input.card!=='object')gameFail('카드 입력을 확인하세요.');
            const index=cards.findIndex(c=>c.id===input.card.id);
            const card=gameCard(input.card,index<0?undefined:cards[index].id,owned);
            if(index<0)cards.push(card);else cards[index]={...card,...(cards[index].shareOrigin?{shareOrigin:cards[index].shareOrigin}:{})};
            break;
          }
          case 'deck': {
            if(!studio&&state.campaign?.party.some(unit=>unit.id===actor))gameFail('여정 덱은 열차에서 덱 수정권으로 변경하세요.');
            deck=gameValidateDeck(input.cards,owned).map(card=>card.id);
            break;
          }
          case 'cardClone': {
            const original=cards.find(card=>card.id===input.id);
            if(!original)gameFail('복제할 카드를 찾을 수 없어요.');
            const id=gameId();
            const name=original.name.slice(0,31)+' 사본';
            const copyEffects=original.effects.map(effect=>mapEffectCardReferences(effect,ref=>ref===original.id?id:ref));
            cards.push({...original,id,name,effects:copyEffects});
            editedCardId=id;
            break;
          }
          case 'cardDelete': {
            const index=cards.findIndex(card=>card.id===input.id);
            if(index<0)gameFail('삭제할 카드를 찾을 수 없어요.');
            const dependent=cards.find(card=>card.id!==input.id&&card.effects.some(effect=>effectCardReferences(effect).includes(input.id)));
            if(dependent)gameFail('「'+dependent.name+'」에서 참조하는 카드를 먼저 바꿔 주세요.');
            const passive=profile.passives?.find(item=>item.effects.some(effect=>effectCardReferences(effect).includes(input.id)));
            if(passive)gameFail('「'+passive.name+'」 패시브의 지정 카드를 먼저 바꿔 주세요.');
            cards.splice(index,1);
            deleted.push({id:input.id,deleted:true});
            if(deck.includes(input.id))deck=gameDeck([...gameCatalogue,...gameUnlockedCards(profile),...cards],deck.filter(id=>id!==input.id)).map(card=>card.id);
            break;
          }
          case 'cardImport': {
            if(input.file?.format!==cardFileFormat||input.file.version!==1)gameFail('콘셉트테라 카드 목록 JSON 파일을 선택하세요.');
            cards.push(...gameImportCards(input.file.cards,cards));
            break;
          }
          case 'cardTake': {
            const shared=shares().find(share=>share.id===input.id&&share.owner!==actor);
            if(!shared)gameFail('공유 카드가 없거나 공유가 해제됐어요.');
            const imported=gameImportCards(shared.bundle,cards,true);
            cards.push(...imported);
            break;
          }
        }
        const serializedCards=JSON.stringify([...cards,...deleted]);
        if(serializedCards.length>900000)gameFail('카드 보관함 용량을 초과했어요.');
        const serializedStacks=JSON.stringify(stackNames.map(name=>stackTraits.find(trait=>trait.name===name)||name));
        if(serializedStacks.length>150000)gameFail('중첩 효과 보관함 용량을 초과했어요.');
        if(profile.sheetSetup){
          editedSheetCardId=editedCardId;
          saveSheetCollection({cards,deleted,deck,stackData:serializedStacks});
          break;
        }
        const saved=ownRow?
          await query(db,'UPDATE player_collections SET cards = ?, deck = ?, stack_names = ?, revision = revision+1 WHERE id = ? AND revision = ?',serializedCards,JSON.stringify(deck),serializedStacks,self.collection_id,ownCollection.revision).run():
          await query(db,'INSERT OR IGNORE INTO player_collections(id, cards, deck, stack_names, revision) VALUES (?, ?, ?, ?, 1)',self.collection_id,serializedCards,JSON.stringify(deck),serializedStacks).run();
        if(!saved.meta.changes)return error('보관함이 다른 화면에서 먼저 변경됐어요. 다시 시도해 주세요.',409);
        return view(revision,{cards,deck,stackNames,stackTraits,revision:ownCollection.revision+1},editedCardId);
      }
      case 'loadSlot': {
        const record=await query(db,'SELECT data FROM campaign_saves WHERE room_code = ? AND slot = ?',room.code,input.slot).first();
        if(!record)gameFail('이 슬롯에 저장이 없어요.');
        gameLoadSnapshot(state,JSON.parse(record.data),members);
        break;
      }
      case 'importSave':
        gameLoadSnapshot(state,await gameImportSave(db,room.code,input.file),members);
        break;
      case 'loopCheckpoint':
        if(!manager||gameActive(b))gameFail('GM만 열차에서 책갈피를 남길 수 있어요.');
        gameCheckpoint(state,null,'manual',gameText(input.label,40));
        break;
      case 'loopRevert':
        if(!manager||gameActive(b))gameFail('GM만 열차에서 회귀할 수 있어요.');
        gameLoopRevert(state,input);
        delete state.storyOpening;
        break;
      case 'loopRefill':
        if(gameActive(b))gameFail('열차에서만 빈 카드 자리를 작성할 수 있어요.');
        gameLoopRefill(state,actor,input);
        break;
      case 'storyContinue':
      case 'start': {
        if(!manager)return error('GM 또는 방장만 시작할 수 있어요.',403);
        if(gameActive(b))gameFail('이미 전투 중이에요.');
        const continuation=input.action==='storyContinue';
        const opening=state.storyOpening;
        if(continuation){
          if(!canManageStory)return error('GM석에서만 스토리 모드를 진행할 수 있어요.',403);
          if(!opening?.choice||opening.id!==input.id||opening.index!==state.storyRun?.index)
            gameFail('현재 장면의 선택을 먼저 마쳐 주세요.');
          if(!state.storyRun.finaleRules){
            if(opening.index>=7)opening.index=state.storyRun.index+=storyStops.length-9;
            state.storyRun.finaleRules=true;
          }
          if(opening.reference==='3.6.3'&&(!state.storyRun.masks?.paper||!state.storyRun.masks?.book))
            gameFail('두 마스크의 제안에 먼저 답해 주세요.');
          if(input.peaceful===true&&!opening.choice.defy&&!opening.choice.peaceful)gameFail('비전투로 진행할 수 있는 선택을 확인하세요.');
          if(opening.choice.peaceful||input.peaceful===true){
            if(opening.choice.defy)gameAddStoryDialogue(state,'나레이션','일행은 전투 없이 이곳을 통과합니다.');
            const run=state.storyRun;
            (run.skipped??=[]).push(opening.index);
            run.index++;
            run.lastPeaceful=true;
            const transition=opening.index===0?'3.1.4':null;
            if(opening.reference==='3.6.3')gameBeginStoryFinale(state,gameStoryParty(null,members,actor,opening.solo));
            if(transition){
              gameStartPublishedScene(state,transition);
              gameReadStoryBlock(state,gameStorySection(transition),'읽어 줄 장면');
            }
            delete state.storyOpening;
            break;
          }
        }else if(opening)gameFail('대화창에서 진행 중인 스토리 장면을 먼저 마쳐 주세요.');
        const settings=continuation?{mode:'story',solo:opening.solo,bots:opening.bots}:{...input};
        if(settings.mode!=null&&!['story','custom'].includes(settings.mode))gameFail('전투 모드를 선택하세요.');
        if(settings.mode==='story'){
          if(!canManageStory)return error('GM석에서만 스토리 모드를 진행할 수 있어요.',403);
          const run=state.storyRun??={index:0,route:null,finaleRules:true};
          if(!continuation&&!run.finaleRules){
            if(run.index>=7)run.index+=storyStops.length-9;
            run.finaleRules=true;
          }
          if(run.index===1&&!run.route){
            if(!['obedience','pioneer'].includes(settings.route))gameFail('순응 또는 개척 노선을 선택하세요.');
            run.route=settings.route;
          }
          const stop=gameStoryStop(run.index,run.route);
          if(!stop)gameFail('스토리 모드의 모든 장면을 마쳤어요.');
          const [encounter,reference]=stop;
          settings.encounter=encounter;
          delete settings.paperOrigin;
          if(!continuation){
            const players=members.filter(member=>member.seat>0).length;
            const slots=players+Number(settings.solo===true);
            if(slots>4||players&&settings.solo===true||!gameInt(Number(settings.bots),0,4-slots)||!slots&&!Number(settings.bots))
              gameFail('승객과 봇 인원을 확인하세요.');
            delete run.lastPeaceful;
            gamePrepareStoryOpening(state,run,reference,{...settings,tunnelParty:input.opening===true?gameStoryParty(null,members,actor,settings.solo):[]});
            if(input.opening===true||reference==='3.6.3')break;
            while(gameStoryReading(state.storyOpening))gameAdvanceStory(state,state.storyOpening);
          }
        }
        const players=members.filter(member=>member.seat>0&&member.id!==actor);
        const collections=new Map(await Promise.all(players.map(async member=>{
          const row=await query(db,'SELECT cards, deck, stack_names, revision FROM player_collections WHERE id = ?',member.account_collection_id||member.collection_id).first();
          const profile=state.profiles[member.id];
          return [member.id,gameSheetCollection(gameCollection(profile,row),profile?.sheetSetup)];
        })));
        collections.set(actor,ownCollection);
        const source=settings.mode==='custom'?{...state,campaign:null,profiles:structuredClone(state.profiles)}:state;
        const visuals={};
        if(settings.mode==='custom'&&settings.visuals){
          for(const [key,{bytes}] of Object.entries(battleVisualLimits)){
            const image=settings.visuals[key]??'';
            gameValidateImage(image,bytes);
            if(image)visuals[key]=image;
          }
        }
        state.battle=gameBegin(source,members,settings,self,collections);
        if(Object.keys(visuals).length)state.battle.visuals=visuals;
        if(settings.mode)state.battle.mode=settings.mode;
        if(settings.mode==='story'){
          state.battle.storyIndex=state.storyRun.index;
          state.storyRun.battleStarted=true;
          if(gameIsFirstStop(state.battle)&&opening?.choice?.label===storyOpenings['3.1.3'].choices[1][0]){
            state.battle.encounter.peaceOpen=true;
            state.battle.encounter.peace=1;
          }
          if(state.battle.log[0]===state.battle.encounter.name)state.battle.log[0]=gameStoryStageName(state.battle);
          delete state.storyOpening;
        }
        break;
      }
      case 'requestEdit': {
        const active=gameActive(b);
        const unit=b?.units[actor];
        if(studio||(active?(!gameAlive(unit)||unit.enemy||unit.bot):self.seat==null)||
          input.battleId&&input.battleId!==b?.id)gameFail('현재 이 캐릭터의 변경을 요청할 수 없어요.');
        const source=b?.mode==='custom'?{...state,campaign:null}:state;
        const {owned:cards,cards:deck}=gameCampaignDeck(source,actor,ownCollection);
        const passives=gameEquippedEffects(profile);
        const edit={id:gameId(),actor,name:profile.name||self.name,
          cardNames:[...new Set(deck.map(card=>card.name))],passiveNames:passives.map(passive=>passive.name)};
        if(active){
          const library=Object.fromEntries([...cards,...(profile.passiveCards||[])].map(({image,...card})=>[card.id,card]));
          (b.pendingEdits??={})[actor]={...edit,deck:deck.map(card=>card.id),library,passives,
            stackDefinitions:Object.fromEntries(ownCollection.stackTraits.map(trait=>[trait.name,trait]))};
          if(state.betweenBattleEdits)delete state.betweenBattleEdits[actor];
        }else (state.betweenBattleEdits??={})[actor]={...edit,next:true};
        break;
      }
      case 'reviewEdit': {
        if(studio||!manager)return error('GM 또는 방장만 변경을 승인할 수 있어요.',403);
        const queue=[b?.pendingEdits,state.betweenBattleEdits].find(items=>items&&Object.values(items).some(item=>item.id===input.id));
        const edit=queue&&Object.values(queue).find(item=>item.id===input.id);
        if(!edit||typeof input.approve!=='boolean')gameFail('대기 중인 요청을 선택하세요.');
        const unit=b?.units[edit.actor];
        if(input.approve&&!edit.next){
          if(!gameActive(b)||!gameAlive(unit))gameFail('전투 중인 참가자에게만 적용할 수 있어요.');
          Object.assign(unit.library,edit.library);
          const configured=edit.deck.slice().sort();
          const previous=unit.configuredDeck||[...unit.hand,...unit.grave,...unit.exile,...unit.deck,...unit.auxHand].sort();
          if(configured.join(',')!==previous.join(',')){
            const used=new Map();
            for(const id of [...unit.hand,...unit.grave,...unit.exile,...unit.auxHand])used.set(id,(used.get(id)||0)+1);
            const remaining=edit.deck.filter(id=>{
              const count=used.get(id)||0;
              if(!count)return true;
              used.set(id,count-1);
              return false;
            });
            unit.deck=gameShuffle(remaining.filter(id=>!cardUsesAuxiliaryHand(unit.library[id])));
            unit.auxHand.push(...remaining.filter(id=>cardUsesAuxiliaryHand(unit.library[id])&&!unit.library[id].temporary));
          }
          gameNormalizeAuxHand(unit);
          unit.configuredDeck=configured;
          unit.name=edit.name;
          unit.passives=edit.passives.filter(item=>!unit.consumedConceptTools?.includes(item.id));
          unit.conceptTools=(state.profiles[unit.id]?.conceptTools||[]).filter(item=>!unit.consumedConceptTools?.includes(item.id));
          unit.stackDefinitions=edit.stackDefinitions;
          unit.startingCards=[...new Set(edit.deck)];
          gameRefreshHeldUnitStats(b,unit);
          delete b.plans[unit.id];
        }
        if(b)gameLog(b,edit.name+' · 편집 변경 '+(input.approve?(edit.next?'GM 승인 · 다음 전투용':'GM 승인'):'GM 반려'));
        delete queue[edit.actor];
        break;
      }
      case 'instantMove': {
        const unit=b?.units[actor];
        if(!gameActive(b)||b.roundDiscard&&!b.roundDiscard.applied||!gameAlive(unit)||!unit.instantMove)gameFail('사용할 즉시 이동력이 없어요.');
        if(input.skip===true)delete unit.instantMove;
        else{
          if(unit.rooted||unit.blockedRounds)gameFail('현재 상태에서는 이동할 수 없어요.');
          const terrain=gamePit(b)?b.zones:[];
          const path=gridPaths(unit.pos,unit.instantMove,gameBlocked(b,unit),terrain).get(input.pos);
          if(!path?.length)gameFail('즉시 이동할 수 있는 칸을 선택하세요.');
          unit.instantMove-=gridTravelCost(path,terrain);
          if(!unit.instantMove)delete unit.instantMove;
          gameFollowPath(b,unit,path);
          delete b.plans[actor];
          gameLog(b,unit.name+' · 즉시 이동 '+path.length+'칸');
        }
        if(b.postAttackMovement&&!gamePendingInstantMoves(b,members).length)gameAdvanceRoundCleanup(b,members);
        break;
      }
      case 'confirmDiscard': {
        if(!gameActive(b)||!b.roundDiscard||b.roundDiscard.applied||input.round!==b.round||input.battleId!==b.id)
          gameFail('손패를 버리는 단계가 아니에요.');
        if(gameIsPaper(b)&&b.paper.paused)gameFail('시스템 파괴전을 재개하세요.');
        const unit=gamePendingDiscards(b,members).find(unit=>unit.id===actor);
        if(!unit)gameFail('이미 확정했거나 버릴 손패가 없어요.');
        const cards=gameDiscardSelection(unit.hand,input.cards);
        const minimum=Math.max(0,unit.hand.length-handLimit);
        if(cards.length<minimum)gameFail('손패를 '+minimum+'장 이상 버려야 합니다.');
        b.roundDiscard.confirmed[actor]=cards;
        gameAdvanceRoundCleanup(b,members);
        break;
      }
      case 'plan':
        if(!gameActive(b)||b.roundDiscard||!gameCanPlan(b.units[actor]))gameFail('지금은 행동을 예약할 수 없어요.');
        if(b.postAttackMovement||gamePendingInstantMoves(b,members).length)gameFail('즉시 이동이 끝난 뒤 행동을 확정할 수 있어요.');
        b.plans[actor]=gameSelectTurn(b,b.units[actor],input);
        if(gameIsPaper(b))gamePaperUi(b,actor,{activity:true});
        break;
      case 'unplan':
        if(!gameActive(b)||b.roundDiscard||b.postAttackMovement||!gameCanPlan(b.units[actor]))gameFail('지금은 행동을 수정할 수 없어요.');
        delete b.plans[actor];
        break;
      case 'intent': {
        if(!manager)return error('GM 또는 방장만 적 행동을 바꿀 수 있어요.',403);
        if(!gameActive(b)||b.roundDiscard||b.postAttackMovement||Object.keys(b.plans).length)gameFail('플레이어가 행동을 확정하기 전에 바꿀 수 있어요.');
        const target=Object.hasOwn(b.units,input.target)?b.units[input.target]:null;
        if(!gameAlive(target)||target.enemy)gameFail('살아 있는 대상을 선택하세요.');
        const intent=b.intentQueue?.find(entry=>entry.id===input.foeIntent)??b.intent;
        if(intent.card.unredirectable||gameIsFirstStop(b))gameFail('이 조우의 예고 대상은 정해진 규칙으로 결정돼요.');
        const foe=b.units[intent.attacker||'enemy'];
        if(!gameAlive(foe))gameFail('행동할 수 있는 적을 선택하세요.');
        intent.target=target.id;
        intent.reachable=!intent.card.support&&gameActionsLeft(foe)>0&&gameReach(b,intent.card,foe,target);
        break;
      }
      case 'adjustActions': {
        if(!manager)return error('GM 또는 방장만 전투 상태를 조정할 수 있어요.',403);
        const target=b&&Object.hasOwn(b.units,input.target)?b.units[input.target]:null;
        if(!gameActive(b)||!gameAlive(target)||target.enemy||!gameInt(input.baseActions,baseActions,maxActions))gameFail('기본 행동량을 확인하세요.');
        target.baseActions=input.baseActions;
        if(gamePaidActions(target,gamePlannedCards(b.plans[target.id]))>gameActionsLeft(target))delete b.plans[target.id];
        gameLog(b,target.name+' · 기본 행동량 '+target.baseActions);
        break;
      }
      case 'adjust': {
        if(!manager)return error('GM 또는 방장만 전투 상태를 조정할 수 있어요.',403);
        const target=b&&Object.hasOwn(b.units,input.target)?b.units[input.target]:null;
        if(!gameActive(b)||!target||target.enemy||target.collapsed||!gameInt(input.mind,-100,100)||!input.mind)gameFail('정신력 조정 값을 확인하세요.');
        gameMental(b,target,input.mind,true);
        gameLog(b,target.name+' · GM 정신력 조정 '+(input.mind>0?'+':'')+input.mind);
        break;
      }
      case 'round':
        if(!manager)return error('GM 또는 방장만 라운드를 진행할 수 있어요.',403);
        if(!gameActive(b))gameFail('진행 중인 전투가 없어요.');
        if(gameIsPaper(b)&&b.paper.paused)gameFail('시스템 파괴전을 재개하세요.');
        if(gamePendingInstantMoves(b,members).length)gameFail('즉시 이동이 끝날 때까지 기다려 주세요.');
        if(b.roundDiscard||b.postAttackMovement){
          if(gamePendingDiscards(b,members).length)gameFail('플레이어가 버리기를 확정할 때까지 기다려 주세요.');
          gameAdvanceRoundCleanup(b,members);
        }
        else{
          if(gameAwaiting(b,members).length)gameFail('플레이어가 행동을 확정할 때까지 기다려 주세요.');
          gameResolve(b,members);
        }
        break;
      case 'reset':
        if(!manager)return error('GM 또는 방장만 전투를 정리할 수 있어요.',403);
        gameCarryPendingEdits(state,b);
        if(b?.phase==='finished')state.lastBattleReport=gameBattleReport(b);
        if(b&&b.mode!=='custom'&&b.mode!=='story'&&b.phase!=='finished')gameReturnToTrain(b,state);
        state.battle=null;break;
      case 'rest':
        if(gameActive(b))gameFail('전투를 마친 후 휴식할 수 있어요.');
        profile.mind=Math.min(100,(profile.mind??50)+20);break;
      default:gameFail('알 수 없는 작업이에요.');
    }
  }catch(e){
    if(e instanceof GameInputError)return importDiagnostics.length?json({error:e.message,importDiagnostics},400):error(e.message);
    throw e;
  }
  if(['round','instantMove','confirmDiscard','conceptToolUse'].includes(input.action)&&b?.phase==='finished'&&b.result!==previousResult){
    gameCarryPendingEdits(state,b);
    if(b.mode!=='custom'&&gameIsSurvival(b))state.paperOrigin=b.outcome.kind==='survivalTalk'?'pioneer':b.outcome.kind==='survivalBreak'?'grind':'collapse';
    if(b.mode==='custom')gameAwardBattleOrb(state,b);
    else if(!gameIsPaper(b))gameReturnToTrain(b,state);
    if(b.result==='승리'&&b.outcome?.cleared!==false){
      const tracks=battleMusicForEncounter(b.encounter);
      const collections=new Set(members.filter(member=>
        b.units[member.id]&&!b.units[member.id].enemy&&!b.units[member.id].bot||member.seat===0
      ).map(member=>member.id===actor?self.collection_id:member.account_collection_id||member.collection_id).filter(Boolean));
      for(const collection of collections)for(const track of tracks)musicAwards.push({collection,track});
      if(musicAwards.length)b.musicCompletionId=gameId();
    }
  }
  gameClearFinishedKeywords(state.battle);
  if(b?.mode==='story'&&b.phase==='finished'&&b.storyIndex===state.storyRun?.index&&
    ((b.result==='승리'&&b.outcome?.cleared!==false)||gameIsSurvival(b)||gameIsPaper(b))){
    gameRecordStoryOutcome(state.storyRun,b);
    state.storyRun.index++;
    if(b.storyIndex===0)gameStartPublishedScene(state,'3.1.4');
    if(gameIsPaper(b))gameBeginStoryFinale(state,gameStoryParty(b));
    const checkpoint=state.campaign?.checkpoints.at(-1);
    if(checkpoint&&checkpoint.id!==previousCheckpoint)checkpoint.storyRun=structuredClone(state.storyRun);
  }
  const journey=rewardEntry&&!b?[rewardEntry]:[];
  if(livingFoes.length&&!gameIsPaper(b)){
    const paid=state.trainKills||{};
    const rewardKey=unit=>(b.id||b.encounter?.id||'legacy')+':'+unit.id;
    const foes=livingFoes.filter(unit=>!gameAlive(unit)&&!paid[rewardKey(unit)]);
    if(foes.length){
      state.trainKills=paid;
      const amount=foes.reduce((sum,unit)=>{
        paid[rewardKey(unit)]=true;
        return sum+(b.encounter?Math.min(42,10+Math.ceil(unit.maxHp/30)):6);
      },0);
      for(const unit of Object.values(b.units))if(!unit.enemy&&!unit.bot)gameTrainWallet(state,unit.id).balance+=amount;
      const reward='적 처치 · 승객마다 잔향 조각 +'+amount;
      if(b===state.battle)gameLog(b,reward);
      else journey.push(reward);
    }
  }
  if(b?.encounter&&!gameIsPaper(b)&&b.result==='승리'&&b.result!==previousResult&&b.outcome?.cleared!==false){
    const completion=(b.id||b.encounter.id)+':clear';
    const paid=state.trainKills??={};
    if(!paid[completion]){
      paid[completion]=true;
      for(const unit of Object.values(b.units))if(!unit.enemy&&!unit.bot)gameTrainWallet(state,unit.id).balance+=15;
      gameLog(b,'정류장 해결 · 승객마다 잔향 조각 +15');
    }
  }
  const check=state.dialogueChecks?.find(entry=>entry.id===input.id);
  if(['dialogue','start','storyAdvance','storyTunnel','storyChoice','storyResolveVote','storyContinue','storyMask','storyAnswer','storyFinaleAdvance','round','paperUi'].includes(input.action)&&state.dialogue?.at(-1)?.id!==lastDialogueId){
    const start=(state.dialogue||[]).findIndex(entry=>entry.id===lastDialogueId)+1;
    journey.push(...state.dialogue.slice(start).map(journeyDialogueLine));
  }
  if(input.action==='dialogueCheckCreate'&&input.scene==null)journey.push(...journeyCheckLines(state.dialogueChecks.at(-1)));
  if(input.action==='dialogueCheckAttempt'){
    const result=journeyCheckLines(check).at(-1);
    journey.push(result.replace('[결과]','[결과 · '+check.title+']'));
  }
  if(input.action==='dialogueSceneStart'){
    journey.push('[장면 시작] '+gameStorySections[input.scene].heading);
    for(const opened of state.dialogueChecks||[])
      if(opened.status==='open'&&!previousOpen.has(opened.id))journey.push(...journeyCheckLines(opened));
  }
  if(input.action==='storyContinue'&&state.storyRun?.lastPeaceful&&state.battle===b)journey.push('[장면 해결] 전투 없이 통과');
  if(['start','storyContinue'].includes(input.action)&&state.battle&&state.battle!==b)
    journey.push('[전투 시작] '+journeyBattleName(state.battle),...gameVisibleLog(state.battle.log,false));
  else if(journeyLogs.length)journey.push(...gameVisibleLog(journeyLogs,false));
  if(b?.result&&b.result!==previousResult)journey.push('[전투 결과] '+journeyBattleName(b)+' · '+b.result);
  const point=state.campaign?.checkpoints.at(-1);
  if(input.action==='loopRevert'){
    const campaign=state.campaign;
    journey.push('[회귀] '+campaign.loopCount+'회차 · 정류장 '+campaign.station);
  }else if(point&&point.id!==previousCheckpoint)journey.push('[책갈피] '+point.label+' · 정류장 '+point.station);
  if(input.action==='reset'&&b?.phase!=='finished'&&b)journey.push('[전투 중단] '+journeyBattleName(b));
  if(input.action==='loadSlot'||input.action==='importSave')journey.push('[저장 불러오기] '+(state.battle?journeyBattleName(state.battle):'열차'));
  if(journey.length)state.journeyWrite=gameId();
  for(const unit of Object.values(state.battle?.units||{})){
    const saved=state.profiles[unit.id];
    if(unit.consumedConceptTools?.length&&saved?.conceptTools)
      saved.conceptTools=saved.conceptTools.filter(tool=>!unit.consumedConceptTools.includes(tool.id));
  }
  state.lastSavedAt=new Date().toISOString();
  const serialized=JSON.stringify(state);
  if(['art','dialogueEnemyArt','characterImport','characterAccountSelect'].includes(input.action)&&new TextEncoder().encode(serialized).length>1500000)
    return error('세션 일러스트 저장 공간이 부족해요. 사용하지 않는 자세를 정리해 주세요.');
  if(serialized.length>900000)return error('방 저장 공간이 가득 찼어요. 이미지 크기를 줄여 주세요.',413);
  let saveState=current?
    query(db,'UPDATE game_states SET revision = revision+1, state = ? WHERE room_code = ? AND revision = ?',serialized,room.code,revision):
    query(db,'INSERT OR IGNORE INTO game_states(room_code,revision,state) VALUES (?,1,?)',room.code,serialized);
  const statements=musicAwards.map(({collection,track})=>query(db,
    `INSERT OR IGNORE INTO battle_music_unlocks(collection_id,track)
      SELECT ?,? FROM game_states WHERE room_code=? AND revision=? AND json_extract(state,'$.battle.musicCompletionId')=?`,
    collection,track,room.code,revision+1,b.musicCompletionId));
  if(importedCollection){
    const collectionId=self.collection_id;
    const expected=ownCollection.revision;
    const guard=ownRow?'EXISTS (SELECT 1 FROM player_collections WHERE id=? AND revision=?)':
      'NOT EXISTS (SELECT 1 FROM player_collections WHERE id=?)';
    const args=ownRow?[collectionId,expected]:[collectionId];
    saveState=current?
      query(db,'UPDATE game_states SET revision = revision+1, state = ? WHERE room_code = ? AND revision = ? AND '+guard,
        serialized,room.code,revision,...args):
      query(db,'INSERT OR IGNORE INTO game_states(room_code,revision,state) SELECT ?,1,? WHERE '+guard,
        room.code,serialized,...args);
    const cardData=JSON.stringify([...importedCollection.cards,...importedCollection.deleted]);
    const stateGuard='EXISTS (SELECT 1 FROM game_states WHERE room_code=? AND revision=? AND state=?)';
    const stateArgs=[room.code,revision+1,serialized];
    statements.push(ownRow?
      query(db,'UPDATE player_collections SET cards=?, deck=?, stack_names=?, revision=revision+1 WHERE id=? AND revision=? AND '+stateGuard,
        cardData,JSON.stringify(importedCollection.deck),importedCollection.stackData,collectionId,expected,...stateArgs):
      query(db,'INSERT OR IGNORE INTO player_collections(id,cards,deck,stack_names,revision) SELECT ?,?,?,?,1 WHERE '+stateGuard,
        collectionId,cardData,JSON.stringify(importedCollection.deck),importedCollection.stackData,...stateArgs));
  }
  if(journey.length)statements.push(query(db,
    `INSERT INTO journey_records(room_code,revision,recorded_at,lines)
      SELECT room_code,revision,?,? FROM game_states
      WHERE room_code=? AND revision=? AND json_extract(state,'$.journeyWrite')=?`,
    state.lastSavedAt,JSON.stringify([...initialJourney,...journey]),room.code,revision+1,state.journeyWrite));
  const saved=statements.length?(await db.batch([saveState,...statements]))[0]:await saveState.run();
  if(saved.meta.changes&&musicAwards.length)
    unlockedMusic=[...new Set([...unlockedMusic,...musicAwards.filter(award=>award.collection===self.collection_id).map(award=>award.track)])];
  if(!saved.meta.changes)return error('동시에 변경이 들어왔어요. 다시 시도해 주세요.',409);
  return view(revision+1,importedCollection||sharedCollection,editedSheetCardId);
}

// Entry points shared with the standalone Iruda combat session.
export {gameAdvanceRoundCleanup,gameAlive,gameBattleWalls,gameCanPlan,gameDiscardSelection,gameEmpty,gameFail,gameFoe,gameFollowPath,gameId,GameInputError as gameInputError,gameNext,gameObserve,gamePendingDiscards,gamePendingInstantMoves,gamePreset,gameResolve,gameSelectTurn,gameUnit,gameView,gameAwaiting,gameEffect};
