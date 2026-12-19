export const statNames=['근력','민첩','체질','지능','감각','의지'];
export const powerAbilityStats=['strength','agility','constitution','intelligence','perception','will'];
export const powerCoefficientStats={hp:'현재 체력',mind:'현재 정신력',
  ...Object.fromEntries(powerAbilityStats.map((key,index)=>[key,statNames[index]]))};
export const statCheckValue=(score,alternative)=>alternative?Math.floor(score*3/4):score;
export const battleMusicTracks={
  dark:'어두운 곳에서 더욱 빛나는',
  bright1:'밝은 곳에서 더더욱 빛나는 1차전',
  bright2:'밝은 곳에서 더더욱 빛나는 2차전',
  bright3:'밝은 곳에서 더더욱 빛나는 3차전',
  decomposer:'세계의 분해자',
  contempt:'수억 가지의 시선과 단 하나의 경멸',
  invitee:'언제나 초대받는 사람',
  artist:'예술가',
  attendance:'출근 확인반',
  census:'호적부 · 이름이 빠진 마을',
  maze:'흰색 미로 · 이음새 없는 복도',
  flesh:'붉은 손톱의 살덩이 · 마르지 않는 하수조',
  scribe:'되감기 속기사 · 끝나지 않는 서가'
};
export function battleMusicForEncounter(encounter){
  const tracks={
    stop01:['dark'],blight01:['bright1','bright2','bright3'],artist01:['artist'],decomposer01:['decomposer'],
    commute01:['attendance'],guest01:['invitee'],applause01:['contempt'],census01:['census'],
    maze01:['maze'],flesh01:['flesh'],scribe01:['scribe']
  };
  return Object.hasOwn(tracks,encounter?.id)?tracks[encounter.id]:[];
}
export const maxCardGifBytes=25_000_000;
export const maxCardGifMB=maxCardGifBytes/1_000_000;
export const cardGifPath=value=>typeof value==='string'&&/^\/card-gif\/[a-f0-9]{32}\.gif$/.test(value);
export const maxStandingImageBytes=50*1024*1024;
export const maxPortraitDataLength=480000;
export const maxPortraitSide=2560;
export const battleVisualLimits={background:{bytes:240000,side:1920},tile:{bytes:80000,side:768},
  enemy:{bytes:240000,side:2048},dialogue:{bytes:190000,side:1920}};
export const statuses = ['비시민권자','월정커','하위층 시민','중산층 시민','고위층 시민'];
// Each entry defines the name, default timing, default recipient, and card text.
export const baseActions = 1;
export const maxActions = 10;
export const hitTargetModes={all:'전부',primary:'주 대상',secondary:'부 대상',random:'무작위 1명',randomDistinct:'무작위 1명 · 연속 중복 금지'};
export const cardReferenceFields=['copyId','replacementId','givenCardId','conditionCardId','zoneCardId','selectedCardId'];
export const vanishCardZones={hand:'손패',auxHand:'보조 손패',deck:'덱',grave:'묘지',planned:'사용 예정 카드',field:'발동 중인 카드',any:'전투 내 모든 사용 가능 구역'};
export const cardSelectionZones={hand:'손패',auxHand:'보조 손패',deck:'덱',grave:'묘지',exile:'제외',paperExiled:'찢긴 카드',field:'발동 중인 카드',library:'카드 보관함',any:'전투 내 모든 구역'};
export const cardTransferZones={hand:'손패',auxHand:'보조 손패',deck:'덱',grave:'묘지',exile:'제외',paperExiled:'찢긴 카드'};
export const cardTransferModes={move:'원본 이동',copy:'사본 생성'};
export const cardTransferPositions={front:'맨 위 / 맨 앞',back:'맨 아래 / 맨 뒤',random:'무작위 위치'};
export const cardTransferRecipients={self:'효과 시전자',source:'원래 카드 주인',target:'효과를 발동시킨 대상',
  applier:'중첩 부여자',named:'이름으로 지정',nearestAlly:'가장 가까운 아군',nearestEnemy:'가장 가까운 적',
  allAllies:'아군 전원 (자신 제외)',party:'자신과 아군 전원',allEnemies:'적 전원',everyone:'모든 유닛'};
export const discardOrders={front:'왼쪽부터',back:'오른쪽부터',random:'무작위'};
export const discardPositions={any:'전체 위치',odd:'홀수 번째',even:'짝수 번째'};
export const discardCountModes={count:'지정 장수',all:'조건에 맞는 카드 전부'};
export const cardSelectionOrders={front:'앞 / 위에서',back:'뒤 / 아래에서',random:'무작위'};
export const cardSelectionFilters={any:'모든 카드',specific:'지정 카드',named:'정확한 카드명'};
export const autoCardTargets={
  event:'이벤트 상대 우선',same:'원래 카드와 같은 대상만',eventOnly:'이벤트 상대만',manual:'행동 확정 시 직접 지정',
  condition:'조건에 충족되는 대상',named:'유닛 이름 직접 지정',nearest:'사거리 안에서 가까운 대상부터',farthest:'먼 대상부터',random:'사거리 안에서 무작위',
  lowestHp:'현재 체력이 낮은 대상부터',highestHp:'현재 체력이 높은 대상부터',
  lowestRatio:'체력 비율이 낮은 대상부터',highestRatio:'체력 비율이 높은 대상부터',
  lowestMind:'정신력이 낮은 대상부터',highestMind:'정신력이 높은 대상부터',
  mostStacks:'지정 중첩이 많은 대상부터',fewestStacks:'지정 중첩이 적은 대상부터',
  highestValue:'연산 결과가 큰 대상부터',lowestValue:'연산 결과가 작은 대상부터'
};
export const autoCardTargetSides={card:'카드가 허용하는 모든 대상',enemy:'적만',ally:'자신을 포함한 아군만',otherAlly:'자신을 제외한 아군만',self:'자신만'};
export const autoCardTargetFallbacks={skip:'발동 건너뜀',...Object.fromEntries(['event','same','nearest','random','highestHp'].map(key=>[key,autoCardTargets[key]]))};
export const autoCardCosts={free:'행동력 소모 없음',normal:'카드의 일반 행동력 대가',custom:'지정한 행동력 소모'};
export const cardTagRules={소멸:'사용이 끝나면 제외됩니다.',하루살이:'사용이 끝나거나 라운드 종료까지 손패에 남으면 묘지로 갑니다.',휘발:'사용이 끝나거나 라운드 종료까지 손패·보조 패에 남으면 전투에서 제외됩니다.'};
export const maxCardTags=12;
export const mindDiscountModes={fixed:'고정값',percent:'비율 (%)'};
export const mindDiscountScopes={both:'기본 비용과 정신력 지불',card:'카드의 기본 비용',effect:'정신력 지불 효과'};
export const parseCardTags=value=>[...new Set((Array.isArray(value)?value:String(value??'').split(/[,，\n]/)).map(tag=>String(tag).trim()).filter(Boolean))];
export const conceptToolSelectors={current:'지금 사용하는 도구',named:'지정 이름의 도구',any:'아무 도구',usable:'사용 가능한 도구',equipped:'장착한 도구'};
export const unitEffectKinds=['summonUnit','splitUnit','suspendUnit','returnUnit','modifyUnitStat','healingCeiling','damageCeiling'];
export const currentUnitStats={hp:'현재 체력',mind:'현재 정신력'};
export const unitStatPercentBases={current:'현재 수치 기준',maximum:'최대 수치 기준'};
export const unitStatOptions={...currentUnitStats,maxHp:'최대 체력',mindCap:'최대 정신력',movement:'이동력',baseActions:'행동력',speed:'속도',
  strength:'근력',agility:'민첩',constitution:'건강',intelligence:'지능',perception:'감각',will:'의지',
  attackPower:'공격 위력',critChance:'치명타 확률',critDamageBonus:'치명타 피해',mindGuard:'정신력 저항',handSize:'기본 손패'};
export const unitStatModes={add:'고정값 증감',percent:'비율 증감',set:'지정값으로 변경'};
export const splitHealthModes={divide:'원본 최대 체력을 나눔',fixed:'개별 최대 체력 지정'};
export const unitSummonPatterns={idle:'행동 없음',cycle:'지정 카드 순환',random:'무작위 카드'};
export const unitSummonSides={self:'시전자 진영',target:'효과 대상 진영',enemy:'시전자의 적 진영'};
export const unitSummonTargets={nearest:'가장 가까운 적',farthest:'가장 먼 적',lowestHp:'현재 체력이 가장 낮은 적',highestHp:'현재 체력이 가장 높은 적'};
export const unitSuspensionModes={freeze:'중첩과 효과 시계 정지',flow:'중첩과 효과 시계 진행'};
export const unitDamageDirections={incoming:'받는 피해',outgoing:'주는 피해'};
export const unitDamageFilters={ratio:'비례 피해만',any:'모든 피해'};
export const unitOverflowModes={discard:'초과 피해 제거',hp:'초과분을 체력 피해로',mind:'초과분을 정신력 피해로',
  shield:'초과분만큼 보호막 획득',stack:'초과분만큼 지정 중첩 부여',event:'초과 피해 처리 이벤트'};
export const unitHealCeilingModes={maximum:'지정 수치 이상 회복 불가',missing:'최대 체력에서 지정 수치만큼 회복 불가'};
const unitLifetimeFields={unitRounds:['유지 라운드 (0이면 전투 종료까지)',0,0,999],unitUses:['적용 횟수 (0이면 무제한)',0,0,999]};
const unitSummonFields={...unitLifetimeFields,unitHp:['개체 최대 체력',10,1,99999],unitMind:['개체 정신력',50,0,100],
  unitMovement:['개체 이동력',2,0,7],unitActions:['개체 행동력',1,0,10],unitSpeed:['개체 속도',3,0,999]};
export const maxRoomMusicBytes=15*1024*1024;
export const battleMusicCueModes={replace:'기존 BGM 대신 재생',mix:'기존 BGM과 함께 재생',stop:'지정한 카드 BGM 종료'};
export const battleMusicCueEnds={turnStart:'지정 턴 시작',turnEnd:'지정 턴 종료',actionTurn:'시전자의 행동 차례',battleEnd:'전투 종료',trackEnd:'곡 재생 종료'};
export const encounterMusicPriority=10;
export const roomMusicPriority=0;
export const battleMusicCueNumbers={
  musicPriority:['재생 우선순위',20,-999,999],musicRounds:['유지 턴 수',1,1,999],musicVolume:['곡 음량 (%)',100,0,100]
};
export const newEffects = {
  battleMusicCue:['전투 BGM 재생·종료','use','self','전투 BGM 재생 상태 변경'],
  summonUnit:['개체 소환','use','self','개체 {n}기 소환'],
  splitUnit:['대상을 나누어 소환','use','target','대상을 개체 {n}기로 나눔'],
  suspendUnit:['대상 임시 제외','use','target','대상을 전투에서 임시 제외'],
  returnUnit:['제외한 대상 복귀','use','self','지정한 제외 대상 복귀'],
  modifyUnitStat:['전투 능력치 증감','use','self','전투 능력치 {n} 변경'],
  healingCeiling:['회복 가능 체력 한도','use','target','회복 체력 한도 {n}'],
  damageCeiling:['피해 적용 한도','use','self','피해 한도 {n}'],
  modifyCoefficientPower:['능력치 계수 위력 증감','use','self','능력치 계수 {n}'],
  modifyCardProperties:['카드 속성 변경','use','self','카드 속성 변경'],
  modifyPower:['위력 증감','use','self','판정 위력 {n}'],
  modifyBasePower:['기본 위력 증감','use','self','기본 위력 {n}'],
  modifyDicePower:['주사위 위력 증감','use','self','타격별 주사위 위력 {n}'],
  modifyFinalPower:['최종 위력 증감','use','self','최종 위력 {n}'],
  focusedAreaDamage:['광역 피해 합산 집중','use','self','적 전원에게 관통 고정 피해 {n} · 현재 체력이 가장 많은 적에게 실제 피해 합계만큼 추가 피해'],
  mindCostDiscount:['정신력 비용 감소','use','self','정신력 비용 할인 부여'],
  vanishCards:['카드 소멸','use','target','선택한 카드 {n}장을 전투에서 제외'],
  transferCards:['카드 가져오기·넘기기','use','target','선택한 카드 {n}장 이전'],
  autoPlayCard:['지정 카드 즉시 발동','use','self','선택한 카드를 자동으로 사용'],
  changeCardTags:['카드 태그 변경','use','self','선택한 카드에 태그를 부여하거나 제거'],
  spendActions:['행동력 소모','use','self','이번 라운드의 남은 행동력을 {n} 소모'],
  speedMod:['속도 보정','held','self','보유 중 행동 판정 속도를 변경'],
  hitUnstoppable:['타수 저지불가 지정','battleStart','self','지정한 타수에 저지불가를 적용'],
  breakHit:['타수 파괴','lose','self','지정한 타수를 파괴'],
  hitDiceBonus:['타수 주사위 눈 보정','battleStart','self','각 주사위 눈 +{n}'],
  hitClashBonus:['타수 합 위력 보정','battleStart','self','각 타수의 합 위력 +{n}'],
  hitDamageBonus:['타수 피해율 보정','battleStart','self','각 타수의 피해량 +{n}%'],
  saveActionValue:['행동 중 수치 기록','hit','self','지정 수치를 {n}만큼 기록'],
  replaceGrantedCard:['받는 카드 교체','handEntered','self','손에 들어온 카드를 지정 카드로 교체'],
  transferApplierStack:['부여자의 중첩 이전','keywordActivated','self','이 중첩의 부여자에게서 지정 중첩의 위력과 횟수를 보유자에게 이전'],
  triggerKeyword:['키워드 강제 발동','hit','target','지정 중첩의 효과를 {n}회 강제 발동'],
  allDamageBonus:['모든 체력 피해 비율 보정','held','self','적에게 주는 체력 피해 {n}% 보정'],

  consumeConceptTool:['개념 도구 소모','use','self','선택한 개념 도구 {n}개 소모'],
  killUnit:['사망','use','target','사망 방지 효과가 없으면 대상을 사망시킴'],
  forceKillUnit:['강제 사망','use','target','사망 방지 효과를 무시하고 대상을 사망시킴'],
  damageFloor:['피해 후 최소 체력','beforeDamage','self','이번 피해로 체력이 {n} 미만으로 내려가지 않음'],
  mindDamageFloor:['피해 후 최소 정신력','beforeDamage','self','이번 피해로 정신력이 {n} 미만으로 내려가지 않음'],
  damageStasis:['치명 피해 무효화 및 체력 고정','lethalHealthDamage','self','치명 피해를 무효화하고 체력을 {n}로 고정'],
  adjustStackGrant:['이번 중첩 부여량 보정','beforeStackGrant','self','이번 중첩 부여 위력 {n} 보정'],

  conceptIncomingCut:['개념물 피해 감소','held','self','개념물에게 받는 피해 {n}% 감소'],
  transferDebuff:['상태 이상 대신 떠안기','hit','target','대상의 상태 이상 하나를 해제하고 시전자가 수치와 남은 시간의 절반을 떠안음'],
  giveCard:['지정 카드 지급','use','self','지정 카드를 손패에 {n}장 지급'],
  markCard:['카드에 피해 표식','decide','self','선택한 카드에 피해 표식 {n} 부여 · 해당 카드 사용 시 표식이 터져 사용자에게 피해'],
  clearCardMark:['카드 표식 해제','confirm','self','선택한 카드의 피해 표식을 해제'],
  replaceCard:['다른 카드로 발동','replace','self','지정한 카드로 발동'],
  blockAction:['행동 불가 부여','hit','target','다음 {n}라운드 동안 이동과 행동 불가'],
  unblockAction:['행동 불가 해제','use','self','현재 행동 불가와 예약된 행동 불가를 해제'],
  clearActionPenalty:['행동량 감소 해제','use','self','현재 행동량 감소와 다음 턴 행동량 감소를 해제'],
  clearActionBonus:['행동량 증가 해제','hit','target','현재 행동량 증가와 다음 턴 행동량 증가를 해제'],
  clearRoot:['이동 불가 해제','use','self','현재와 예약된 이동 불가를 해제'],
  collapseResist:['붕괴 저항','use','self','정신력 0 또는 붕괴에 이르는 것을 {n}회 막고 정신력 1을 확보'],
  collapseImmune:['붕괴 불가','use','self','지정 라운드 동안 정신력 0과 붕괴를 막음'],
  clearCollapse:['붕괴 해제','use','self','붕괴·붕괴 직전·폭주를 해제하고 정신력을 최소 {n}까지 회복'],
  clearAwakening:['각성 해제','hit','target','각성과 각성 위력 보정을 해제'],
  clearTemptation:['유혹 감소','use','self','유혹을 최대 {n} 감소'],
  mindGuard:['정신 피해 저항','use','self','지정 라운드 동안 대가를 제외한 정신 피해를 {n}% 경감'],
  mindRecoveryCut:['정신 회복 감소','hit','target','지정 라운드 동안 받는 정신력 회복을 {n}% 경감'],
  mindRegen:['지속 정신 회복','use','self','지정 라운드 동안 턴 종료마다 정신력 {n} 회복'],
  mindBurn:['지속 정신 피해','hit','target','지정 라운드 동안 턴 종료마다 정신 피해 {n}'],
  clearMindBuffs:['정신 보호 효과 해제','hit','target','붕괴 저항·붕괴 불가·정신 피해 저항·지속 정신 회복을 해제'],
  clearMindDebuffs:['정신 약화 효과 해제','use','self','지속 정신 피해와 정신 회복 감소를 해제'],
  purgeDefense:['방어 효과 해제','hit','target','보호막·피해 경감·회피·원호 방어와 예약 보호막을 해제'],
  purgeOffense:['공격 강화 해제','hit','target','치명타·추가 판정 위력·주는 피해 보정·회피 무효화·재굴림을 해제'],
  purgeRegen:['지속 회복 해제','hit','target','지속 체력 회복과 지속 정신 회복을 해제'],
  reduceActions:['다음 턴 행동량 감소','hit','target','다음 턴에 사용할 수 있는 카드 수 −{n}'],
  extraAction:['다음 턴 행동량 증가','use','self','다음 턴에 사용할 수 있는 카드 수 +{n}'],
  dodge:['타격 회피','use','self','이번 라운드 적 공격의 다음 {n}타를 회피 · 해당 타격의 적중 효과도 막음'],
  trueStrike:['회피 무효화','use','self','이번 라운드 적이 회피할 때 최대 {n}회 무효화'],
  healCut:['받는 회복량 감소','hit','target','지정 기간 동안 받는 체력 회복량 {n}% 감소'],
  stackWard:['지정 중첩 저항','use','self','이번 라운드에 새로 부여될 지정 중첩을 최대 {n} 막음'],
  rerollLow:['낮은 주사위 재굴림','use','self','다음 주사위 판정에서 낮은 눈부터 {n}개를 1회씩 다시 굴려 더 높은 눈을 사용'],
  fixDice:['대상 주사위 고정','hit','target','다음 카드 위력 판정부터 주사위 눈 {n} 고정 · 주사위 최대 눈까지'],
  hitLeech:['실제 피해 비례 회복','damage','self','이 공격으로 깎은 체력의 {n}%만큼 회복'],
  bossDamage:['강적 추가 피해','hit','target','강적에게 추가 피해 {n}'],
  bossOutgoingDamage:['강적에게 입히는 피해 증감','use','self','이번 라운드 강적에게 입히는 피해 {n}'],
  bossIncomingDamage:['강적에게 받는 피해 증감','use','self','이번 라운드 강적에게 받는 피해 {n}'],
  pierce:['방어막 관통 피해','hit','target','보호막을 관통하는 피해 {n} · 피해 경감은 적용'],
  fixedDamage:['고정 피해','hit','target','피해 경감과 무시를 건너뛰는 피해 {n} · 보호막은 적용'],
  piercingFixedDamage:['방어막 관통 고정 피해','hit','target','피해 경감과 무시, 보호막을 모두 건너뛰는 피해 {n}'],
  stripShield:['보호막 파괴','hit','target','보호막 {n} 제거'],
  drainLife:['추가 타격 흡혈','damage','target','추가 피해 {n}. 실제로 가한 만큼 사용자의 체력 회복'],
  lifeSteal:['생명력 흡수','use','self','조건에 맞는 피해로 체력 또는 정신력 회복'],
  shieldConversion:['방어막 흡수량 변환','use','self','방어막이 막은 피해량을 다른 자원으로 변환'],
  healPercent:['최대 체력 비례 회복','use','self','최대 체력의 {n}% 회복'],
  healMissing:['잃은 체력 비례 회복','use','self','잃은 체력의 {n}% 회복'],
  recoil:['반동 피해','end','self','보호막을 관통하는 반동 피해 {n}'],
  fortify:['다음 라운드 보호막','use','self','다음 라운드 시작에 보호막 {n} 획득'],
  focus:['다음 판정 위력 증가','use','self','다음 공격 또는 합 판정 위력 +{n}'],
  weaken:['다음 판정 위력 감소','hit','target','다음 공격 또는 합 판정 위력 −{n}'],
  nextSlow:['다음 라운드 이동 감소','hit','target','다음 라운드 이동 수 −{n}'],
  retreat:['후퇴','end','self','상대에게서 최대 {n}칸 멀어짐'],
  swapPosition:['자리 교환','hit','target','상대와 위치 교환 · 최대 {n}칸 이내'],
  doubleStack:['중첩 증폭','hit','target','지정 중첩만큼 추가 부여 · 최대 {n}'],
  stealStack:['중첩 탈취','hit','target','대상의 지정 중첩을 자신에게 이전 · 최대 {n}'],
  consumeHeal:['중첩 소모 연계 회복','consume','self','소모한 중첩의 총 위력 1당 체력 {n} 회복'],
  stackDamage:['중첩 비례 피해','hit','target','지정 중첩의 총 위력 1당 피해 {n}'],
  poison:['지속 피해','hit','target','라운드 종료마다 피해 {n}'],
  regen:['지속 회복','use','self','라운드 종료에 보유량만큼 회복하고 1 감소 · {n} 부여'],
  clearStatus:['지속 효과 해제','use','self','지속 피해와 지속 회복을 모두 해제'],
  mindTransfer:['정신력 흡수','hit','target','정신력을 최대 {n} 빼앗아 자신에게 이전'],
  cycle:['손패 순환','use','self','손패 앞에서 최대 {n}장을 버리고 같은 수만큼 드로우'],
  mill:['덱 갈아내기','hit','target','덱 위에서 최대 {n}장을 묘지로 보냄'],
  recoverDeck:['묘지에서 덱 위로','use','self','묘지의 최근 카드 최대 {n}장을 덱 위로 이동'],
  reclaim:['제외 카드 회수','use','self','최근 제외 카드 최대 {n}장을 손으로 가져옴'],
  topdeck:['사용한 카드를 덱 위로','end','self','이 카드를 덱 위로 돌려보냄'],
  discardAllCost:['손패 전부 버리기 · 대가','use','self','이 카드를 낸 뒤 남은 손패를 전부 버림 · 최소 1장'],
  discardExactCost:['손패 일정 수 버리기 · 대가','use','self','손패 앞에서 정확히 {n}장을 버림'],
  copySelf:['이 카드 복제','end','self','이 카드 사본 {n}장을 손패에 추가'],
  copyFixed:['지정 카드 복제','end','self','제작할 때 지정한 카드 사본 {n}장을 손패에 추가'],
  copyChosen:['선택 카드 복제','end','self','행동을 확정할 때 손패에서 고른 카드 사본 {n}장을 손패에 추가'],
  expose:['취약 부여','hit','target','다음 공격의 기본 피해가 1 이상이면 받는 피해 +{n}'],
  thorns:['반격 태세','use','self','다음 적 공격으로 체력 피해를 받으면 공격자에게 피해 {n}'],
  temporaryShield:['이번 라운드 보호막','use','self','이번 라운드 동안 보호막 {n} 획득'],
  stealShield:['보호막 탈취','hit','target','보호막을 최대 {n} 빼앗아 자신에게 이전'],
  guardBreak:['원호 방어 해제','hit','target','원호 방어 중첩을 최대 {n} 제거'],
  rootNext:['다음 라운드 속박','hit','target','다음 라운드 이동 수를 0으로 고정'],
  provoke:['다음 라운드 도발','end','self','다음 라운드 적의 예고 공격을 자신에게 유도'],
  evadeStep:['측면 이동','end','self','공격 대상과 같은 거리의 칸으로 최대 {n}칸 이동'],
  cleanseStacks:['지정 중첩 전부 제거','use','self','지정 중첩을 전부 제거'],
  shieldPerStack:['중첩 소모 연계 보호막','consume','self','소모한 중첩의 총 위력 1당 보호막 {n} 획득'],
  shuffleDeck:['덱 셔플','use','self','남은 덱을 섞음'],
  buryHand:['손패를 덱 밑으로','use','self','손패 앞에서 최대 {n}장을 덱 밑으로 이동'],
  exileGrave:['묘지 카드 제외','use','self','묘지에서 최근 카드 최대 {n}장을 전투에서 제외'],
  drawTo:['손패 보충','use','self','손패가 {n}장이 될 때까지 드로우'],
  riposte:['합 동점 반격','tie','target','동점인 상대에게 반격 피해 {n}'],
  shieldPower:['보호막 비례 위력','use','self','보유 보호막의 {n}%만큼 이번 판정 위력 증가'],
  gravePower:['묘지 비례 위력','use','self','묘지 카드 1장당 이번 판정 위력 +{n}'],
  shieldGift:['보호막 나눠주기','use','nearestAlly','사용자의 보호막을 최대 {n}만큼 아군에게 이전'],
  allyHeal:['부상 아군 응급처치','use','woundedAlly','가장 많이 다친 아군의 체력 {n} 회복'],
  lethalGuard:['치명상 방지','use','self','이번 라운드에 공격으로 쓰러질 때 체력 {n}을 남김 · 1회'],
  recoverMindFloor:['정신력 하한 회복','use','self','정신력이 {n}보다 낮으면 {n}까지 회복'],
  purgePoison:['지속 피해 정화','use','self','지속 피해를 최대 {n} 제거'],
  detonatePoison:['지속 피해 폭발','hit','target','지속 피해를 최대 {n} 소모해 설정한 비율만큼 즉시 피해'],
  lateDraw:['다음 라운드 추가 드로우','use','self','다음 라운드 기본 드로우 이후 카드 {n}장 추가 드로우'],
  recycleExile:['제외 카드를 덱 밑으로','use','self','최근 제외 카드 최대 {n}장을 덱 밑으로 회수'],
  graveToShield:['묘지 카드로 보호막','use','self','묘지의 최근 카드 최대 {n}장을 제외하고 장당 설정한 보호막 획득'],
  outgoingShieldDamage:['보호막에 입히는 피해 증감','use','self','이번 라운드 보호막에 입히는 피해 {n}'],
  outgoingDamage:['입히는 피해 증감','use','self','이번 라운드 적에게 입히는 피해 {n}'],
  incomingDamage:['받는 피해 증감','use','self','이번 라운드 적에게 받는 피해 {n}'],
  attackAllies:['아군 공격 대상 설정','use','self','카드에서 선택할 수 있는 진영을 설정'],
  attackDefense:['대상 수비 스킬 발동 설정','use','self','이 카드에 반응하는 수비 스킬의 발동 여부를 설정'],
  attackDamage:['공격 피해 적용 설정','use','self','이 카드의 피해 적용 여부를 설정'],
  damageDebt:['피해 유예','use','self','다음 적 공격의 체력 피해 일부를 다음 라운드부터 나눠 받음'],
  eraseDebt:['유예 피해 상쇄','use','self','아직 받지 않은 유예 피해를 최대 {n} 상쇄'],
  barrierBurst:['보호막 파열 반격','use','self','이번 라운드 적 공격이 보호막을 모두 없애면 공격자에게 피해 {n} · 1회'],
  shieldBreakDraw:['보호막 파괴 연계 드로우','hit','self','이 공격으로 대상의 보호막을 모두 없앴으면 카드 {n}장 드로우'],
  doubleEdge:['양날의 계약','use','self','이번 라운드 입히는 피해와 받는 피해 각각 +{n}'],
  delayedStrike:['지연 타격','hit','target','대상에게 지정 라운드 종료에 피해 {n} 예약 · 대상이 이동해도 유지'],
  positionAnchor:['귀환 좌표','use','self','현재 칸을 기록. 지정 라운드 시작에 그 칸이 비어 있으면 돌아감'],
  debtShield:['유예 피해 전환','use','self','유예 피해를 최대 {n} 상쇄하고 상쇄량에 비례한 보호막 획득'],
  clashMemory:['합 위력 기록','lose','self','이번 합에서 난 위력 차이만큼 다음 합의 위력 증가 · 최대 {n}'],
  afterimage:['잔상 방어','use','self','이번 라운드에 체력 피해를 주는 첫 적 공격을 최대 {n}만큼 막음 · 최소 이동 칸 수를 충족하면 발동'],
  overloadEcho:['혹사 잔향','use','self','직전 라운드에 혹사 카드를 처리했다면 이 카드의 위력 +{n}'],
  emptyHandReload:['빈 손패 역전','end','self','손패가 비어 있으면 묘지의 최근 카드 최대 {n}장을 손으로 되돌림'],
  clashStreak:['연승 가속','clash','self','연속 합 승리 1회당 이번 합 위력 +{n} · 설정한 횟수까지 반영'],
  shareCopy:['아군에게 카드 사본 전달','end','nearestAlly','이 카드의 사본 {n}장을 아군 손패에 추가'],
  hastenStrike:['지연 타격 앞당기기','hit','target','대상에게 예약된 지연 타격을 최대 {n}라운드 앞당김 · 가장 빠르면 이번 라운드 종료'],
  preserveMove:['이동력 이월','end','self','이번 라운드에 남은 이동력을 최대 {n}만큼 다음 라운드에 추가'],
  spareShield:['보호막으로 정신력 회복','end','self','보호막을 최대 {n} 소모해 설정한 비율만큼 정신력 회복'],
  revealDistance:['이동 거리 연계 위력','use','self','이번 행동에서 실제로 이동한 칸당 이번 판정 위력 +{n}'],
  lastStand:['마지막 한 장','use','self','이 카드를 내고 손패가 비었다면 이번 라운드 받는 피해 {n} 감소'],
  healthCost:['체력 지불','use','self','자신의 체력 {n} 지불 · 체력이 최소 1 남을 때 성공'],
  mindCost:['정신력 지불','use','self','자신의 정신력 {n} 지불 · 0에 도달하면 폭주 위기'],
  rallyHeal:['동료 전원 회복','use','self','살아 있는 다른 아군 전원의 체력 {n} 회복'],
  rallyShield:['동료 전원 보호막','use','self','살아 있는 다른 아군 전원에게 보호막 {n} 부여'],
  focusClash:['다음 합 위력 저장','end','self','다음 합에만 위력 +{n} · 일반 공격으로 소모되지 않음'],
  critChance:['치명타 확률 증감','use','self','전투 중 치명타 확률 {n}%p 조정'],
  critCharges:['확정 치명타 횟수 부여','use','self','다음 공격 {n}타를 확정 치명타로 처리'],
  critStacks:['치명타 중첩 부여','use','self','치명타 중첩 {n} 부여 · 1중첩당 확률 +5%p'],
  critSpend:['치명타 중첩 소모','use','self','치명타 중첩을 최대 {n} 소모하고 소모량을 이번 카드에 기록'],
  critRemove:['치명타 중첩 제거','hit','target','대상의 치명타 중첩을 최대 {n} 제거'],
  critMultiplier:['치명타 피해 배율 증감','use','self','기본 치명타 피해 배율 150%에 {n}%p 적용'],
  critPerSpent:['치명타 중첩 소모 연계 피해','critical','target','이 카드에서 소모한 치명타 중첩 1당 추가 피해 {n}'],
  hearDemon:['심마의 제안','use','self','유혹 {n} 획득 · 이 카드의 판정 위력 증가'],
  refuseDemon:['심마 거절','end','self','유혹을 최대 {n} 덜어내고, 덜어낸 양에 비례해 정신력 회복'],
  shedShell:['탈피','win','self','붕괴 직전 합을 이기면 탈피 성공 시 회복할 정신력 +{n}'],
  awakenBody:['새 몸 재구축','use','self','각성 상태라면 체력 {n} 회복'],
  inscribeMeaning:['의미 새기기','end','self','각성 상태라면 다음 합 위력 +{n} 저장'],
  bottomdeck:['사용한 카드를 덱 밑으로','end','self','이 카드를 덱 밑으로 돌려보냄']
};
// A sign describes the effect's direction. Zero allows either direction.
export const maxDeferralRounds = 10;
export const maxStatusRounds = 10;
export const stackRatioBases={
  ownStackCurrent:'자신의 현재 중첩 수',ownStackMissing:'자신의 한도까지 부족한 중첩 수',ownStackMax:'자신의 최대 중첩 한도',
  stackCurrent:'적용 대상의 현재 중첩 수',stackMissing:'적용 대상의 한도까지 부족한 중첩 수',stackMax:'적용 대상의 최대 중첩 한도'
};
export const stackRatioEffects=['stack','consume','remove','doubleStack','stealStack','stackWard','stackDamage'];
export const effectRatioBases = {
  ...stackRatioBases,
  hpMax:'적용 대상의 최대 체력',hpCurrent:'적용 대상의 현재 체력',hpLost:'적용 대상의 잃은 체력',
  ownHpMax:'사용자의 최대 체력',ownHpCurrent:'사용자의 현재 체력',ownHpLost:'사용자의 잃은 체력',
  mindCurrent:'적용 대상의 현재 정신력',mindMax:'적용 대상의 최대 정신력',mindLost:'적용 대상의 잃은 정신력',
  ownMind:'사용자의 현재 정신력',shield:'적용 대상의 현재 보호막',
  cardTotal:'카드 총 위력 (판정값)',cardMin:'카드 최소 피해량 (기본 위력)',cardMax:'카드 최대 피해량 (기본 위력)',
  damageDealt:'이번 타격·대상에 실제 입힌 체력 피해',totalDamage:'카드로 모든 대상에게 입힌 총 체력 피해'
};
export const configurableRatioEffects = [
  ...stackRatioEffects,
  'damage','pierce','heal','allyHeal','shield','temporaryShield','fortify','mind','drain','bossDamage','poison',
  'afterimage','delayedStrike','power','basePower','finalPower','focus','weaken','outgoingDamage','incomingDamage',
  'bossOutgoingDamage','bossIncomingDamage','stripShield','stealShield','shieldGift'
];
export const stackGainLimits={
  stackGainPower:['획득 위력 합계 · 1회당','power','gain'],stackTurnPower:['획득 위력 합계 · 턴당','power','turn'],stackBattlePower:['획득 위력 합계 · 전투당','power','battle'],
  stackGainCount:['획득 횟수 · 1회당','count','gain'],stackTurnCount:['획득 횟수 · 턴당','count','turn'],stackBattleCount:['획득 횟수 · 전투당','count','battle']
};
export const stackGainLimitMax=key=>stackGainLimits[key][1]==='count'?maxStatusStacks:maxStatusStacks*maxStackPotency;
export const durationPolicies={default:'효과 기본 규칙',ignore:'이미 있으면 갱신 불가',refresh:'새 유지 라운드로 갱신',longest:'기존과 새 유지 시간 중 긴 쪽 적용',extend:'남은 라운드와 새 라운드 합산'};
export const shieldGrantEffects=['shield','temporaryShield','rallyShield','shieldPerStack','debtShield','graveToShield','fortify','shieldGift','stealShield'];
export const shieldStackModes={add:'누적',max:'높은 값 유지',replace:'새 값으로 교체'};
export const durationPolicyKinds=['lifeSteal','shieldConversion','healCut','collapseImmune','mindGuard','mindRecoveryCut','mindRegen','mindBurn','poison','blockAction'];
export const maxDurationCap=999;
export const powerAdjustmentStages={modifyPower:'power',modifyBasePower:'basePower',modifyDicePower:'dicePower',modifyFinalPower:'finalPower',modifyCoefficientPower:'coefficient'};
export const powerAdjustmentLabels={modifyPower:'위력 증감',modifyBasePower:'기본 위력 증감',modifyDicePower:'주사위 위력 증감',modifyFinalPower:'최종 위력 증감',modifyCoefficientPower:'능력치 계수 위력 증감'};
export const powerAdjustmentModes={action:'현재 행동',status:'유닛에게 유지'};
export const powerAdjustmentChecks={any:'모든 판정',clash:'합 판정만',unopposed:'합 이외의 판정만'};
export const powerAdjustmentStacking={replace:'같은 블록의 효과 갱신',stack:'발동할 때마다 따로 누적'};
export const cardChangeTargets={self:'자신',1:'대상 1명',2:'최대 2명',3:'최대 3명',4:'최대 4명',area:'사거리 내 전체',splash:'대상 중심 광역',tile:'지정 칸 중심 광역'};
export const cardChangeScopes={any:'모든 카드 발동',planned:'예약한 카드만',automatic:'자동 발동 카드만'};
export const cardChangeFlags={clash:'합 가능',unstoppable:'저지불가',suppressDefense:'엄호·회피·반격 억제',ignoreWalls:'벽 너머 대상 지정',autoNearest:'가장 가까운 대상 우선',unredirectable:'대상 변경 방지',includeSelf:'같은 진영 대상에 자신 포함'};
export const cardCoefficientHits={all:'모든 타격',first:'첫 타격',second:'두 번째 타격',last:'마지막 타격',number:'타격 번호 지정'};
export const cardCoefficientRateModes={keep:'기존 계수 수치 유지',set:'계수 수치 교체',add:'계수에 퍼센트포인트 증감',percent:'계수에 비율 증감'};
export const cardChangeRangeModes={keep:'기존 범위 유지',add:'범위 증감',set:'범위 교체'};
const powerAdjustmentNumbers={
  powerUses:['적용 횟수 (0이면 무제한)',1,0,999],
  powerRounds:['유지 라운드 (0이면 전투 종료까지)',0,0,999],
  powerDelay:['적용 시작까지 기다릴 라운드',0,0,999]
};
export const delayedEffectPhases={turnStart:'턴 시작 시',turnEnd:'턴 종료 시',actionTurn:'행동 차례 시'};
export const delayedEffectAnchors={actor:'시전자의 행동 차례',recipient:'받는 대상의 행동 차례'};
export const maxEffectDelayRounds=999;
export function effectNumberBounds(kind,key,hitIndex=0,hitCount=8,dice=false){
  if(['stack','consume','remove','transferApplierStack'].includes(kind)&&key==='axisPower')return [kind==='consume'?1:0,maxStackPotency];
  if(['stack','consume','remove','transferApplierStack'].includes(kind)&&key==='axisCount')return [kind==='transferApplierStack'?0:1,maxStatusStacks];
  const limits={delayRounds:[0,maxEffectDelayRounds],repeatRounds:[0,999],repeatUses:[0,999],recipientDistance:[0,12],recipientCount:[0,maxBattleNumber],threshold:[dice?1:0,dice?maxDiceTotal:100],stackCap:[1,maxStatusStacks],stackPower:[1,maxStackPotency],
    stackPowerCap:[1,maxStackPotency],dotRounds:[1,maxStatusRounds],reactionRounds:[0,maxStatusRounds],
    durationCap:[0,maxDurationCap],shieldDuration:[0,maxStatusRounds],shieldCap:[1,999],deferRounds:[1,maxDeferralRounds],amplifyIndex:[hitIndex+1,hitCount],limitCount:[1,maxEffectActivations],scaleCostAmount:[1,100]};
  if(Object.hasOwn(stackGainLimits,key)&&stackGrantEffects.includes(kind))return [1,stackGainLimitMax(key)];
  const settings=effectSettings[kind];
  return Object.hasOwn(limits,key)?limits[key]:settings&&Object.hasOwn(settings,key)?settings[key].slice(2):undefined;
}
export const ratioBasisAvailable = (basis,when) =>
  basis==='totalDamage'?when==='attackEnd':
  basis==='damageDealt'?['hit','damage','critical','noncritical','attackEnd','struck','hurt'].includes(when):
  basis==='cardTotal'?['roll','hit','damage','critical','noncritical','attackEnd','struck','hurt'].includes(when):true;

export const signedEffects = ['modifyUnitStat',...Object.keys(powerAdjustmentStages),'speedMod','allDamageBonus','critChance','critMultiplier','moveMod'];
export const temptationLimit = 6;
export const temptationStrain = 15;
export const mentalCrisisThreshold = 25;
export const awakeningPower = 2;
export const crisisRecovery = 25;
export const instantMoveModes={approach:'기존 방식 · 대상에게 접근',direction:'전장 팔방으로 이동',relative:'기준 유닛 주변으로 이동',choose:'이동력을 얻고 직접 칸 선택'};
export const instantMoveDirections={n:'북',ne:'북동',e:'동',se:'남동',s:'남',sw:'남서',w:'서',nw:'북서'};
export const displacementOrigins={caster:'시전자 위치',area:'보조 사거리 중심',direction:'전장 방향 직접 지정'};
export const instantMoveOffsets={behind:'대상 뒤',front:'대상 앞',left:'대상 왼쪽',right:'대상 오른쪽',...instantMoveDirections};
export const instantMoveAnchors={target:'효과가 감지한 전투 상대',source:'효과 시전자',enemy:'적',ally:'아군',all:'모든 유닛'};
export const instantMoveOrders={nearest:'가장 가까운 대상',farthest:'가장 먼 대상',lowestHp:'현재 체력 최저',highestHp:'현재 체력 최고',lowestRatio:'체력 비율 최저',highestRatio:'체력 비율 최고',mostStacks:'중첩 수 최다',fewestStacks:'중첩 수 최소'};
export const instantMoveStackTests={any:'중첩 필터 없음',present:'보유 중',absent:'보유하지 않음',inside:'수치가 범위 안',outside:'수치가 범위 밖'};
export const instantMoveStackMetrics={count:'횟수',power:'위력 합계'};
export const maxInstantMove=12;
export const effectSettings = {
  battleMusicCue:battleMusicCueNumbers,
  fixDice:{diceLockUses:['적용할 판정 수 (0이면 무제한)',1,0,999],diceLockRounds:['유지 턴 (0이면 전투 종료까지)',0,0,999]},
  summonUnit:unitSummonFields,
  splitUnit:{...unitSummonFields,splitThreshold:['복귀할 총 체력 감소 (%)',50,1,100],
    splitReward:['성공 시 중첩당 관통 고정 피해',10,0,999],splitDebt:['성공 시 최대 체력 감소 (%)',33,0,99],
    splitFailureDivisor:['미달 시 누적 피해를 나눌 값',5,1,999]},
  suspendUnit:unitLifetimeFields,modifyUnitStat:unitLifetimeFields,healingCeiling:unitLifetimeFields,damageCeiling:unitLifetimeFields,
  ...Object.fromEntries(Object.keys(powerAdjustmentStages).map(kind=>[kind,powerAdjustmentNumbers])),
  modifyCardProperties:{...powerAdjustmentNumbers,cardRangeDelta:['주 사거리 증감',1,-12,12],cardSplashDelta:['광역 범위 증감',1,-12,12]},
  incomingDamage:{incomingUses:['적용 횟수 (0이면 무제한)',1,0,999],incomingRounds:['유지 라운드 (0이면 전투 종료까지)',0,0,999]},
  mindCostDiscount:{
    discountRounds:['유지 라운드 (0은 전투 종료까지)',2,0,maxStatusRounds],
    discountUses:['적용 횟수 (0은 횟수 제한 없음)',1,0,99]
  },
  vanishCards:{cardIndex:['몇 번째 카드부터 (0이면 건너뜀)',1,0,999]},
  transferCards:{cardIndex:['몇 번째 카드부터 (0이면 건너뜀)',1,0,999]},
  autoPlayCard:{cardIndex:['몇 번째 카드 (0이면 건너뜀)',1,0,999],autoActionCost:['소모할 행동력',1,0,maxActions],
    autoTargetCount:['최대 자동 대상 수 (0은 카드 기본값)',0,0,64],
    autoTargetScore:['대상별 우선순위 연산값',0,-10000,10000],
    autoTargetStackMin:['중첩 최소값',1,0,9999],autoTargetStackMax:['중첩 최대값',9999,0,9999]},
  changeCardTags:{cardIndex:['몇 번째 카드 (0이면 건너뜀)',1,0,999]},
  hitUnstoppable:{selectedHit:['적용할 타수 (0이면 전체)',0,0,8]},
  breakHit:{selectedHit:['파괴할 타수 (0이면 첫 번째 남은 타수)',0,0,8]},
  triggerKeyword:{keywordTriggerDamagePercent:['강제 발동 피해 배율 (%)',100,0,300],keywordTriggerSpend:['발동 1회당 차감할 중첩 횟수',0,0,999]},
  damageStasis:{guardRounds:['피해 무효화 라운드 수',1,1,20]},
  adjustStackGrant:{
    powerDelta:['위력 보정',0,-39960,39960],
    countDelta:['횟수 보정',0,-999,999]
  },
  focus:{focusDelay:['적용까지 기다릴 라운드 수',0,0,20]},

  ...Object.fromEntries(['lifeSteal','shieldConversion'].map(kind=>[kind,{
    duration:['유지 라운드 (0은 전투 종료까지)',1,0,10],
    healCap:['피해 1회당 최대 변환량 (0은 제한 없음)',0,0,999],
    mindAmount:['정신력 변환 수치',50,1,999],
    mindCap:['피해 1회당 정신력 상한 (0은 제한 없음)',0,0,999]
  }])),
  healCut:{duration:['지속 라운드 (이번 라운드 포함)',2,1,10]},
  ...Object.fromEntries(['collapseImmune','mindGuard','mindRecoveryCut','mindRegen','mindBurn'].map(kind=>
    [kind,{duration:['지속 라운드 (이번 라운드 포함)',2,1,10]}])),
  hearDemon:{powerGain:['이번 판정 위력 증가량',4,1,100]},
  refuseDemon:{perStack:['유혹 1당 정신력 회복',3,1,100]},
  detonatePoison:{conversion:['소모량 대비 피해 (%)',200,1,1000]},
  graveToShield:{perCard:['카드 1장당 보호막',2,1,100]},
  clashStreak:{winLimit:['반영할 최대 연승 횟수',5,1,100]},
  delayedStrike:{delayRounds:['발동까지 라운드',1,1,10]},
  positionAnchor:{delayRounds:['귀환까지 라운드',1,1,10]},
  afterimage:{minMove:['최소 이동 칸 수',1,0,12]},
  debtShield:{conversion:['상쇄량 대비 보호막 (%)',100,1,1000]},
  spareShield:{conversion:['보호막 소모량 대비 정신력 회복 (%)',100,1,1000]}
};
export const lifeStealDamageTypes={any:'모든 피해',card:'카드 피해',strike:'카드 기본 타격 피해',stack:'중첩·키워드 피해',passive:'패시브 피해',ongoing:'지속·지연 피해',counter:'반사·반격 효과 피해',other:'기타 피해'};
export const lifeStealDamageResources={hp:'물리·체력 피해',mind:'정신 피해',any:'물리·정신 피해 모두'};
export const lifeStealBases={actual:'피해 감소 적용 후',raw:'피해 감소 적용 전'};
export const lifeStealShieldModes={exclude:'방어막에 막힌 피해 제외',include:'방어막에 막힌 피해 포함'};
export const lifeStealRecoveryResources={hp:'체력',mind:'정신력',both:'체력과 정신력'};
export const shieldConversionOutputs={...lifeStealRecoveryResources,shield:'방어막',temporaryShield:'이번 라운드 임시 방어막'};
export const damageConversionFormulaModes={shared:'같은 계산식',split:'체력과 정신력에 각각 다른 계산식'};
export const damageConversionUnits={fixed:'고정값',percent:'피해량 비율 (%)'};
export const lifeStealVictims={enemy:'피해를 준 쪽의 적',ally:'피해를 준 쪽의 아군 (자신 제외)',self:'피해를 준 쪽 자신',owner:'효과를 발동한 캐릭터',ownerParty:'효과 발동자 또는 아군',ownerEnemy:'효과 발동자의 적',selected:'발동 시 지정한 대상',named:'이름으로 지정한 캐릭터',any:'누구든'};
export const lifeStealHealers={dealer:'피해를 준 캐릭터',victim:'피해를 입은 캐릭터',owner:'이 효과를 발동한 캐릭터'};
export const percentageDefaults = ['doubleEdge','lastStand','lifeSteal','shieldConversion'];
export const ratioEffects = {
  healingCeiling:['회복 한도',1,'대상의 최대 체력'],damageCeiling:['피해 한도',1],
  lifeSteal:['흡수 비율',1],shieldConversion:['변환 비율',1],
  ...Object.fromEntries(stackRatioEffects.map(kind=>[kind,['효과 수치',1,'선택한 중첩 수']])),
  doubleEdge:['이번 라운드 입히는 피해와 받는 피해',1,'피해 판정',true],
  lastStand:['손패가 비었을 때 받는 피해',-1,'피해 판정',true],
  critSpend:['치명타 중첩 소모',1,'현재 치명타 중첩'],
  critRemove:['치명타 중첩 제거',1,'현재 치명타 중첩'],
  detonatePoison:['지속 피해 소모',1,'현재 지속 피해'],
  graveToShield:['묘지 카드 제외',1,'현재 묘지 장수'],
  debtShield:['유예 피해 상쇄',1,'남은 유예 피해'],
  eraseDebt:['유예 피해 상쇄',1,'남은 유예 피해'],
  spareShield:['보호막 소모 한도',1,'현재 보호막'],
  stealShield:['보호막 탈취',1,'현재 보호막'],
  shieldGift:['보호막 이전',1,'사용자의 현재 보호막'],
  afterimage:['잔상 피해 방어',1,'최대 체력'],
  delayedStrike:['지연 타격 피해',1,'최대 체력'],
  rallyHeal:['동료별 체력 회복',1,'각 동료의 최대 체력'],
  rallyShield:['동료별 보호막 부여',1,'각 동료의 최대 체력'],
  healthCost:['체력 지불',-1,'최대 체력'],mindCost:['정신력 지불',-1,'최대 정신력'],
  damageDebt:['피해 유예',1,'보호막 적용 후 체력 피해'],
  bossDamage:['강적 추가 피해',1,'최대 체력'],
  bossOutgoingDamage:['강적에게 입히는 피해',0,'피해 판정',true],
  bossIncomingDamage:['강적에게 받는 피해',0,'피해 판정',true],
  outgoingShieldDamage:['이번 라운드 보호막 피해',0,'피해 판정',true],
  outgoingDamage:['이번 라운드 입히는 피해',0,'피해 판정',true],
  incomingDamage:['이번 라운드 받는 피해',0,'피해 판정',true],
  ...Object.fromEntries(Object.entries(powerAdjustmentLabels).map(([kind,label])=>[kind,[label,0]])),
  basePower:['기본 위력',1],finalPower:['최종 위력',1],power:['판정 위력',0],focus:['다음 판정 위력',1],weaken:['다음 판정 위력',-1],
  poison:['라운드당 지속 피해',1,'최대 체력'],
  speedMod:['속도',0,'기본 속도',true],
  damage:['추가 피해',1,'최대 체력'],pierce:['관통 피해',1,'최대 체력'],
  heal:['체력',1,'최대 체력'],allyHeal:['체력',1,'최대 체력'],
  shield:['보호막',1,'최대 체력'],temporaryShield:['이번 라운드 보호막',1,'최대 체력'],
  fortify:['다음 라운드 보호막',1,'최대 체력'],stripShield:['보호막',-1,'현재 보호막'],
  mind:['정신력',1,'최대 정신력'],drain:['정신력',-1,'최대 정신력']
};
export function applyPowerRatio(power,percent){
  return Math.max(0,safeBattleNumber(power*(100+percent)/100));
}
export function battleShieldDamage(power,shield,fixed=0,percent=0){
  const modified=fixed||percent;
  const cost=modified?applyPowerRatio(Math.max(0,power+fixed),percent):power;
  const loss=Math.min(shield,cost);
  const blocked=!modified?loss:cost?Math.min(power,Math.floor(loss*power/cost)):Math.min(power,shield);
  return {loss,blocked};
}
export function battlePowerShares(rolled,modifier,percent,stages){
  const rolls=rolled.map(value=>Math.max(0,value));
  const raw=rolls.reduce((sum,value)=>sum+value,0);
  const base=rolled.length===1?rolled[0]:raw;
  const boostedBase=Math.trunc((base+stages.basePower)*(100+stages.basePowerPercent)/100);
  const adjusted=applyPowerRatio(Math.max(0,boostedBase+modifier),percent);
  const total=applyPowerRatio(adjusted+stages.finalPower,stages.finalPowerPercent);
  if(rolls.length===1)return [total];
  // Apply card-wide modifiers once. Round cumulative shares to preserve their exact sum.
  let boundary=0,weight=0;
  return rolls.map(value=>{
    weight+=raw?value:1;
    const next=Math.round(total*weight/(raw||rolls.length));
    const hit=next-boundary;
    boundary=next;
    return hit;
  });
}
export const randomEffectRecipients=['random','randomInRange','randomOutOfRange'];
export const rangeEffectRecipients={
  random:{label:'무작위',mode:'ignore'},
  randomInRange:{label:'범위 내 무작위',mode:'inside'},
  randomOutOfRange:{label:'범위 외 무작위',mode:'outside'},
  alliesInside:{label:'범위 내 아군',faction:'ally',mode:'inside'},
  alliesOutside:{label:'범위 밖 아군',faction:'ally',mode:'outside'},
  alliesIgnoreRange:{label:'범위 무시 아군',faction:'ally',mode:'ignore'},
  enemiesInside:{label:'범위 내 적',faction:'enemy',mode:'inside'},
  enemiesOutside:{label:'범위 밖 적',faction:'enemy',mode:'outside'},
  enemiesIgnoreRange:{label:'범위 무시 적',faction:'enemy',mode:'ignore'}
};
export const effectRecipientRanges={distance:'지정 거리 (칸)',main:'카드 주 사거리',splash:'카드 광역 범위'};
export const effectRecipients = {
  ...Object.fromEntries(Object.entries(rangeEffectRecipients).map(([key,{label}])=>[key,label])),
  nearby:'기준 위치에서 지정 거리 이내',
  keywordHolders:'특정 키워드 카드 보유자',stackClassHolders:'분류별 중첩 조건을 충족한 유닛',damageRecordHolders:'피해 기록 조건을 충족한 유닛',
  target:'카드 대상',primary:'주 대상',secondary:'부 대상 전원',self:'자신',
  allAllies:'아군 전원 (자신 제외)',party:'자신과 아군 전원',
  allBosses:'강적 전원',nearestBoss:'가장 가까운 강적',lowestHpBoss:'현재 체력이 가장 적은 강적',
  allEnemies:'적 전원',allOthers:'자신을 제외한 전원',everyone:'자신을 포함한 전원',
  nearestAlly:'가장 가까운 아군',farthestAlly:'가장 먼 아군',
  nearestEnemy:'가장 가까운 적',farthestEnemy:'가장 먼 적',
  woundedAlly:'체력 비율이 가장 낮은 부상 아군',highestAlly:'체력 비율이 가장 높은 아군',
  lowestEnemy:'체력 비율이 가장 낮은 적',highestEnemy:'체력 비율이 가장 높은 적',
  lowMindAlly:'정신력이 가장 낮은 아군',highMindAlly:'정신력이 가장 높은 아군'

};
export const diceConditions = {diceEqual:'같음',diceAtLeast:'이상',diceAtMost:'이하'};
export const diceConditionTimings = ['roll','win','lose','tie','hit','critical','noncritical','damage','wall','consume','attackEnd','end'];
export const maxDiceTotal = 12*100*8;
export const replacementConditions = [
  '','bossTarget','bossPresent','stack','lowHp','highHp','lowMind','highMind','moved','noMove','allyHit',
  'round','handLow','graveHigh','graveLow','near','far','targeted','notTargeted','hasDebt','clashStreak',
  'queuedStrike','priorOverload','priorGuard','criticalStacks','temptationAtLeast','awakeningAtLeast',
  'collapseCrisis','poisoned','shielded','unshielded'
];
export const keywordGainConditions={keywordGained:'키워드 획득 시',keywordNotGained:'키워드 미획득 시'};
export const keywordGainModes={any:'아무 키워드',specific:'특정 키워드',main:'주 키워드'};
export const keywordGainRecipients={any:'모든 대상',self:'자신 대상',target:'상대 대상',named:'특정 대상',ally:'아군 대상',enemy:'적 대상'};
export function describeKeywordGain(data){
  const mode=data.keywordGainMode||'any', recipient=data.keywordGainRecipient||'any';
  return [keywordGainConditions[data.condition],mode==='specific'?data.keywordGainTag||keywordGainModes.specific:keywordGainModes[mode],
    recipient==='named'?data.keywordGainName||keywordGainRecipients.named:keywordGainRecipients[recipient]].join(' · ');
}
export const effectConditions = {
  ...keywordGainConditions,
  actionsAtLeast:'남은 행동력 이상',actionsSpent:'이번 라운드에 소모한 행동력 이상',
  payActions:'행동력을 소모할 수 있으면 지불하고 발동',
  replayedHit:'재사용한 타격',
  evadeAttempt:'회피 판정 중',evadeSuccess:'회피 성공',evadeFailure:'회피 실패',
  diceEqual:'주사위 눈의 합 · 같음',diceAtLeast:'주사위 눈의 합 · 이상',diceAtMost:'주사위 눈의 합 · 이하',
  '':'없음',basicAttack:'기본 공격 카드 사용 중',primaryTarget:'대상이 주 대상',secondaryTarget:'대상이 부 대상',cardUsed:'지정 카드 사용 시',bossTarget:'대상이 강적',bossPresent:'전장에 살아 있는 적 강적이 있음',stack:'지정 중첩 이상',lowHp:'체력 % 이하',moved:'이번 행동 이동 칸 이상',allyHit:'아군 적중 이후',
  highHp:'체력 % 이상',lowMind:'정신력 이하',highMind:'정신력 이상',round:'라운드 이상',
  handLow:'손패 장수 이하',graveHigh:'묘지 장수 이상',near:'상대와의 거리 이하',far:'상대와의 거리 이상',
  healthPaid:'체력 지불 성공',mindPaid:'정신력 지불 성공',bothPaid:'체력과 정신력 모두 지불 성공',
  discardPaid:'손패 버리기 대가 지불 성공',discardCount:'대가로 버린 카드 수 이상',
  targeted:'적의 예고 공격 대상',notTargeted:'적의 예고 공격 대상 아님',
  clashMargin:'합 승리 위력 차이 이상',clashDeficit:'합 패배 위력 차이 이상',
  brokeShield:'이 공격으로 보호막 파괴',hasDebt:'유예 피해 보유',
  clashStreak:'연속 합 승리 횟수 이상',queuedStrike:'지연 타격 예약 보유',
  priorOverload:'직전 라운드 혹사 카드 처리',priorGuard:'직전 라운드 원호 방어 카드 처리',
  criticalHit:'이번 공격이 치명타',criticalStacks:'치명타 중첩 이상',criticalSpent:'치명타 중첩 소모량 이상',
  temptationAtLeast:'유혹 압력 이상',awakeningAtLeast:'각성 상태',collapseCrisis:'붕괴 직전',
  foeDown:'현재 대상 전투 불능',graveLow:'묘지 장수 이하',poisoned:'지속 피해 보유',
  shielded:'보호막 보유',unshielded:'보호막 없음',noMove:'이동하지 않음'
};
export const flagConditions = [...Object.keys(keywordGainConditions),'replayedHit','evadeAttempt','evadeSuccess','evadeFailure','basicAttack','primaryTarget','secondaryTarget','cardUsed','bossTarget','bossPresent','allyHit','criticalHit','healthPaid','mindPaid','bothPaid','discardPaid','targeted','notTargeted','priorOverload','priorGuard','awakeningAtLeast','collapseCrisis','queuedStrike','foeDown','poisoned','brokeShield','hasDebt','shielded','unshielded','noMove'];
export const locationTagGroups={
  중앙:['중앙국'],
  국가:['화란','아람','마카노스','아이젠베르크','가푸라','루스','카예트','작선','미요라'].map((name,i)=>'제'+(i+1)+'국 '+name),
  외곽:Array.from({length:9},(_,i)=>'제'+(i+1)+'국 외곽'),
  '방벽 너머':Array.from({length:9},(_,i)=>'제'+(i+1)+'국 방벽 너머'),
  전체:['전 구역']
};
export const locationTags=Object.values(locationTagGroups).flat();
export const locationTagAliases=Object.fromEntries(locationTagGroups.국가.flatMap((tag,i)=>{
  const country='제'+(i+1)+'국';
  return [[country,tag],[country+' 중심',tag]];
}));
export function canonicalActivityLocation(value){
  if(typeof value!=='string')return null;
  const tag=value.normalize('NFKC').trim().replace(/\s+/g,' ');
  return locationTags.includes(tag)?tag:Object.hasOwn(locationTagAliases,tag)?locationTagAliases[tag]:null;
}
export const revealThresholds=[25,50,100];
export const trainReturnMind=25;
export const baseHp=100;
export const maxHpBounds=[60,150];
export const characterMaxHp=stamina=>Math.min(maxHpBounds[1],Math.max(maxHpBounds[0],baseHp+(stamina??50)-50));
export const criticalDamagePercent=bonus=>150+Math.max(-50,Math.min(850,bonus));
export function characterCombatStats(stats=[]){
  const [strength=50,agility=50,stamina=50,intellect=50,sense=50,will=50]=stats;
  const senseBonus=Math.floor((sense-50)/2);
  return {
    maxHp:characterMaxHp(stamina),
    attackPower:Math.trunc((strength-50)/10),
    speed:Math.max(1,Math.floor(agility/10)),
    movement:agility>=90?4:agility>=70?3:agility<30?1:2,
    actions:agility>=95?3:agility>=75?2:baseActions,
    handSize:intellect>=75?5:intellect<25?3:4,
    critChance:senseBonus,
    critDamageBonus:senseBonus,
    mindGuard:Math.floor((will-50)/2)
  };
}

export const maxStatusStacks = 999;
const basicStackDefinitions = {
  '본능':{cap:20,endDecay:0,description:'수치 1당 가하는 피해가 1% 증가합니다. 턴 종료에 10회당 다음 턴 이동력 1을 얻습니다.'},
  '탐닉':{cap:3,description:'횟수만 부여되며, 턴 종료 시 횟수가 1 감소합니다. 보유 중 기본 공격으로 적에게 부여하는 출혈 위력과 횟수가 1 증가합니다. 적을 행동 불가로 만들거나 처치하면 턴당 3회까지 정신력 5를 회복합니다. 발동 직전 정신력이 100 이상이면 추가로 다음 턴 위력과 이동력이 각각 3 증가합니다.'},
  '출혈':{when:'turnEnd',damage:'piercingFixed',durationDamage:true,description:'합에 참여하거나 타격을 사용할 때마다 출혈 위력만큼 보호막 관통 고정 피해를 받습니다. 턴 종료에 횟수가 1 줄어듭니다. 위력은 횟수가 모두 사라질 때까지 유지됩니다.'},
  '심상 출혈':{when:'turnEnd',damage:'mental',durationDamage:true,description:'합에 참여하거나 타격을 사용할 때마다 심상 출혈 위력만큼 정신 피해를 받습니다. 턴 종료에 횟수가 1 줄어듭니다. 위력은 횟수가 모두 사라질 때까지 유지됩니다.'},
  '용해':{description:'턴 종료에 위력 1당 최대 체력의 2%와 정신력 2의 피해를 받습니다. 체력 피해는 최대 체력의 20%, 정신력 피해는 20까지 적용됩니다.'},
  '침식':{when:'turnEnd',damage:'physical',description:'턴 종료마다 총 중첩 위력만큼 물리 피해를 받습니다.'},
  '심상 균열':{when:'turnEnd',damage:'mental',description:'턴 종료마다 총 중첩 위력만큼 정신 피해를 받습니다.'},
  '골절':{when:'struck',damage:'physical',description:'적의 타격에 맞을 때마다 총 중첩 위력만큼 추가 물리 피해를 받습니다.'},
  '신경 과민':{when:'struck',damage:'mental',description:'적의 타격에 맞을 때마다 총 중첩 위력만큼 정신 피해를 받습니다.'},
  '잔류 손상':{when:'turnEnd',damage:'fixed',description:'턴 종료마다 총 중첩 위력만큼 고정 피해를 받습니다. 피해 경감과 무시는 건너뛰고 보호막에는 막힙니다.'},
  '충격 균열':{when:'struck',damage:'fixed',description:'적의 타격에 맞을 때마다 총 중첩 위력만큼 고정 피해를 받습니다. 피해 경감과 무시는 건너뛰고 보호막에는 막힙니다.'},
  '관통 침식':{when:'turnEnd',damage:'piercing',description:'턴 종료마다 총 중첩 위력만큼 방어막 관통 피해를 받습니다. 피해 경감은 적용됩니다.'},
  '관통 골절':{when:'struck',damage:'piercing',description:'적의 타격에 맞을 때마다 총 중첩 위력만큼 방어막 관통 피해를 받습니다. 피해 경감은 적용됩니다.'},
  '직격 잔류':{when:'turnEnd',damage:'piercingFixed',description:'턴 종료마다 총 중첩 위력만큼 방어막 관통 고정 피해를 받습니다.'},
  '직격 균열':{when:'struck',damage:'piercingFixed',description:'적의 타격에 맞을 때마다 총 중첩 위력만큼 방어막 관통 고정 피해를 받습니다.'},
  '집중':{cap:100,description:'보유 중첩 1개당 치명타 확률이 1%p 증가합니다. 최대 100중첩.'},
  '강타':{description:'보유 중첩 1개당 치명타 피해율이 1%p 증가합니다.'},
  '속박':{sub:true,cap:5,description:'이동을 제한합니다.',descriptionOnly:true,
    effects:[{when:'turnEnd',kind:'rootNext',to:'self',amount:1}]},
  ...Object.fromEntries([
    ['신속','turnEnd','nextMove',1,5],
    ['둔중','turnEnd','nextSlow',1,5],
    ['합의 기세','clash','focusClash',1,10],
    ['예열','turnStart','focus',1,10],
    ['무기력','turnStart','weaken',1,10],
    ['재생','turnEnd','heal',1,10],
    ['평정','turnEnd','mind',1,10],
    ['완충','turnStart','temporaryShield',2,10],
    ['전술 정비','turnStart','draw',1,3],
    ['회피 태세','turnStart','dodge',1,3],
    ['정밀 조준','turnStart','trueStrike',1,3],
    ['재정렬','turnStart','rerollLow',1,3],
    ['추진력','turnEnd','extraAction',1,2]
  ].map(([name,when,kind,amount,cap])=>[name,{sub:true,cap,effects:[{when,kind,to:'self',amount,scaleStack:'count'}]}])),
  ...Object.fromEntries([
    ['흡혈','lifeSteal','card','hp',5],
    ['정신 포식','lifeSteal','card','mind',5],
    ['상처 포식','lifeSteal','stack','hp',10],
    ['방벽 회생','shieldConversion','any','hp',10],
    ['방벽 정화','shieldConversion','any','mind',10],
    ['방벽 환류','shieldConversion','any','temporaryShield',10]
  ].map(([name,kind,leechDamage,leechRecovery,amount])=>[name,{sub:true,cap:10,effects:[{
    when:'held',kind,to:'self',amount,amountMode:'percent',scaleStack:'count',leechDamage,leechRecovery,
    leechVictim:kind==='shieldConversion'?'self':'enemy'
  }]}]))
};
export const basicStacks=Object.fromEntries(Object.entries(basicStackDefinitions).map(([name,trait])=>
  [name,{endDecay:1,...trait}]));
export const legacyCriticalStackEffects=['critStacks','critSpend','critRemove','critPerSpent'];
export const maxStackPotency = 999;
export function stackPotency(unit,tag){
  return unit.stackRuns?.[tag]?.reduce((total,{count,power})=>total+(count||1)*power,0)??(unit.stacks[tag]||0);
}
export const maxCollectiveStackConsume = 39960;
export const bossDamageModifiers = ['bossOutgoingDamage','bossIncomingDamage'];
export const stackGrantEffects = ['stack','doubleStack','stealStack'];
export const stackConsumeAmounts = {fixed:'수량 지정',all:'전부'};
export const stackConsumeScopes = {each:'적마다 따로',total:'적 전원 합산'};
export const stackConsumePriorities = {
  lowestHp:'현재 체력이 가장 적은 적',highestHp:'현재 체력이 가장 많은 적',
  mostStacks:'해당 중첩이 가장 많은 적',leastStacks:'해당 중첩이 가장 적은 적',
  nearest:'가장 가까운 적',farthest:'가장 먼 적'
};
export const taggedEffects = ['transferApplierStack','triggerKeyword','adjustStackGrant','stackWard','stack','consume','remove','doubleStack','stealStack','stackDamage','cleanseStacks'];
export const discardCosts = ['discardAllCost','discardExactCost'];
export const resourceCosts = ['healthCost','mindCost'];
export const resourceScales = {health:'지불한 체력',mind:'지불한 정신력'};
export const teamEffects = ['rallyHeal','rallyShield'];
export const copyEffects = ['copySelf','copyFixed','copyChosen'];
export const stagedPowerEffects = ['basePower','finalPower'];
export const stagedPowerTimings = ['base','battleStart','turnStart','turnEnd','use','clash','unopposed','counter','roll'];
export const amplifyHitTargets = {next:'다음 타격',last:'마지막 타격',number:'지정 타격',remaining:'이후 모든 타격'};
export const cardTargetFactions={enemy:'적군만',ally:'아군만',any:'적군과 아군 모두'};
export const attackRuleOptions={
  attackAllies:{any:'아군과 적군',ally:'아군만',off:'기본 대상 규칙'},
  attackDefense:{on:'자동 엄호·회피·반격·피격 반응 카드 억제',off:'수비 스킬 발동 허용'},
  attackDamage:{all:'기본 타격과 카드의 즉시 피해 끄기',strike:'기본 타격 피해만 끄기',off:'피해 적용'}
};
export const incomingDamageTriggers={strike:'기본 타격',card:'기본 타격과 카드 효과 피해',any:'모든 체력 피해',stack:'중첩·키워드 피해'};
export function normalizeIncomingDamage(effect){
  return effect?.kind==='expose'?{...effect,kind:'incomingDamage',amountMode:'fixed',incomingMode:'limited',incomingTrigger:'strike',incomingUses:1,incomingRounds:0}:effect;
}
export const unnumberedEffects = ['battleMusicCue','killUnit','forceKillUnit','modifyCardProperties','autoPlayCard','changeCardTags',...Object.keys(attackRuleOptions),'hitUnstoppable','breakHit','replaceGrantedCard','adjustStackGrant','saveDamageRecord','replaceCard','discardAllCost','return','exile','replay','replayHit','unblockAction','clearStatus','topdeck','bottomdeck','rootNext','provoke','cleanseStacks','shuffleDeck','positionAnchor',
  'clearActionPenalty','clearActionBonus','clearRoot','collapseImmune','clearAwakening','clearMindBuffs','clearMindDebuffs','purgeDefense','purgeOffense','purgeRegen','clearCardMark'];
export const effects = {
  saveDamageRecord:'피해 수치 저장',
  draw:'드로우', discard:'손패 버리기', recover:'묘지에서 회수', return:'이 카드 손으로 복귀', exile:'이 카드 전투에서 제외', replay:'즉시 재사용', replayHit:'이 타격 재사용', amplifyHit:'다른 타격 효과 증폭',
  damage:'추가 피해', percent:'기본 피해 비율 추가', heal:'체력 회복', shield:'보호막', reduce:'피해 경감', power:'이번 판정 위력',basePower:'기본 위력 증가',finalPower:'최종 위력 증가',
  move:'즉시 이동', movement:'이번 라운드 이동 수', nextMove:'다음 라운드 이동 수', push:'넉백', pull:'끌어오기',
  ...Object.fromEntries(Object.entries(newEffects).map(([kind,[name]])=>[kind,name])),
  stack:'중첩 부여', consume:'중첩 소모', remove:'중첩 제거', perStack:'소모한 중첩당 피해', mind:'정신력 회복', drain:'정신 피해'
};
export const healthBases = {max:'최대 체력',current:'현재 체력',missing:'잃은 체력'};
export const healthRatioEffects = Object.keys(ratioEffects).filter(kind=>ratioEffects[kind][2]?.endsWith('최대 체력'));
export const effectLimitPeriods = {none:'제한 없음',turn:'턴당',battle:'전투당'};
export const maxEffectActivations = 99;
export const timings = {always:'상시',trainReturn:'열차 복귀 시',held:'보유 시',base:'기본 적용 효과',battleStart:'전투 시작 시',turnStart:'턴 시작 시',turnEnd:'턴 종료 시',cardDrawn:'카드를 뽑았을 시',toGrave:'카드가 묘지로 갔을 시',toDeck:'카드가 덱으로 갔을 시',toExile:'카드가 제외되었을 시',toHand:'카드가 손패로 돌아오거나 지급될 시',handEntered:'카드가 손패에 들어왔을 시 (뽑기 포함)',zoneEntered:'카드가 어느 곳으로든 이동했을 시',decide:'카드 결정 시',confirm:'행동 확정 시',replace:'카드 교체 판정 시',use:'사용 시', clash:'합 진행 시', roll:'주사위 판정 시', win:'합 승리 시', lose:'합 패배 시', tie:'합 동점 시', unopposed:'일방공격 시', counter:'반격 발동 시', hit:'적중 시',critical:'치명타 적중 시',noncritical:'치명타 미적중 시', damage:'피해 발생 시', wall:'벽 충돌 시', consume:'중첩 소모 시', attackEnd:'공격 종료 시', struck:'피격 시', hurt:'피격으로 체력 피해를 받을 때', end:'처리 후'};
export const maxOverloadCost=100;
export const defaultOverloadCost=20;
export const cardBaseDamageTypes={
  hp:'체력 피해',mind:'정신력 피해',both:'체력 + 정신력 피해',
  fixedHp:'고정 체력 피해',fixedMind:'고정 정신력 피해',
  piercingHp:'방어막 관통 체력 피해',piercingMind:'방어막 관통 정신력 피해',
  piercingFixedHp:'방어막 관통 고정 체력 피해',piercingFixedMind:'방어막 관통 고정 정신력 피해'
};
export const distanceRecipients=['nearestAlly','farthestAlly','nearestEnemy','farthestEnemy','nearestBoss','nearby',
  ...Object.keys(rangeEffectRecipients).filter(key=>rangeEffectRecipients[key].mode!=='ignore')];
export const effectDistanceOrigins={relative:'기존 거리 기준',caster:'시전자 위치',target:'효과를 발동시킨 대상',tile:'지정한 타일'};
export const roles = {normal:'일반', chain:'연계', assist:'원호 공격', guard:'원호 방어', defense:'수비', counter:'반격', evade:'회피', overload:'혹사'};
export const maxCardHits = 8;
export const maxPassives = 8;
export const maxConceptTools = 10;
export const stackScanScopes={self:'자신',allies:'다른 아군',party:'아군 전체(자신 포함)',enemies:'적',everyone:'전장 전체',targets:'현재 카드의 대상들',named:'이름으로 지정한 유닛들'};
export const keywordScanModes={any:'모든 키워드 효과',grant:'중첩 부여',consume:'중첩 소모',remove:'중첩 제거',other:'그 외 키워드 효과'};
export const keywordOwnedZones={active:'손패·보조 패·덱·묘지',hand:'손패',deck:'덱',grave:'묘지',exile:'제외',all:'모든 카드 위치',configured:'전투에 등록한 덱'};
export const keywordScanPeriods={round:'이번 라운드',previous:'직전 라운드',battle:'이번 전투 전체'};
export const stackClasses={positive:'긍정',negative:'부정',neutral:'일반'};
export const stackClassScanMetrics={types:'서로 다른 중첩 종류 수',count:'중첩 횟수 합계',power:'중첩 위력 합계'};
export const combatScanConditions={stackClassScan:'분류별 중첩 감지',damageScan:'피해 기록 감지'};
export const combatScanResults={units:'조건에 맞는 유닛 수',total:'조건에 맞는 유닛의 수치 합계'};
export const damageRecordDirections={taken:'받은 피해',dealt:'준 피해'};
export const damageRecordResources={all:'전체 피해',hp:'체력 피해',mind:'정신 피해',shield:'보호막 흡수량'};
export const damageRecordPeriods={last:'마지막 피해 사건',round:'이번 라운드 누적',previous:'직전 라운드 누적',battle:'이번 전투 누적',memory:'저장한 기록'};
export const damageMemoryModes={replace:'덮어쓰기',add:'합산',max:'가장 큰 값 유지'};
export const maxBattleNumber=Number.MAX_SAFE_INTEGER;
export const maxDamageRecord=maxBattleNumber;
export const scalableDamageEffects=[
  'damage','percent','pierce','fixedDamage','piercingFixedDamage','focusedAreaDamage','bossDamage','drainLife',
  'recoil','perStack','stackDamage','poison','mindBurn','drain','detonatePoison','riposte','critPerSpent',
  'hitDamageBonus','allDamageBonus','outgoingShieldDamage','outgoingDamage','incomingDamage','bossOutgoingDamage','bossIncomingDamage',
  'doubleEdge','delayedStrike','barrierBurst','thorns','expose','markCard','damageCeiling'
];
export const safeBattleNumber=value=>Math.min(maxBattleNumber,Math.max(-maxBattleNumber,Math.trunc(value)||0));
export const maxDamageMemoryName=24;
const negativeStackNames=['속박','충전 과압','삼면점','인양의 명패','파단 증언','미수금','죄책감','용해','출혈','무거운 시선','백색 미궁','지연','손님 자리','빈칸','기록 상실','오점'];
const positiveStackNames=['집중','강타','철벽 빗장','바위 껍질','비축 금화','죄 사함의 광배','미식가의 식탁','귀환의 문턱','백색 봉합','정각의 거주','맑은 물결','구덩이의 흙'];
export function stackClassification(name,definition){
  return Object.hasOwn(stackClasses,definition?.classification)?definition.classification:
    basicStacks[name]?.damage||negativeStackNames.includes(name)?'negative':
    basicStacks[name]?.sub||positiveStackNames.includes(name)?'positive':'neutral';
}
export const stackScanMetrics={count:'중첩 횟수',power:'중첩 총 위력'};
export const maxPassiveEffects = 20;
export const heldStackEffectKinds = ['speedMod','allDamageBonus','conceptIncomingCut','critChance','critMultiplier','outgoingDamage','incomingDamage','moveMod','forcedMoveImmune','leaveTrail'];
// Concept cards grant these traits to their holder for the current battle.
export const conceptStacks = {
  '수억의 박수':{cap:null,flavor:'박수 소리가 커질수록 한 걸음 옮기기가 어려워졌다.',effects:[
    {when:'held',kind:'moveMod',amount:-1,scaleStack:'count',to:'self',
      publicLabel:'중첩당 공격 위력 +2 및 이동력 −1 · 시작 보호막 3 · 종료 정신력 2 또는 이동 불가 시 중첩×2'}
  ]},
  '영감':{cap:null,flavor:'전장에서 일어난 모든 일이 그림의 재료가 된다.',effects:[
    {when:'held',kind:'rulecard:ink',amount:1,to:'self',publicLabel:'타격마다 마젠타 3 · 피해의 절반 시안 · 체력 회복량 옐로우 · 정신력 변화 절댓값 블랙'}
  ]},
  '붉은 소양감':{cap:null,flavor:'손톱이 자랄 때마다 붉은 줄이 더 길어졌다.',effects:[
    {when:'held',kind:'outgoingDamage',amount:5,amountMode:'percent',scaleStack:'count',to:'self',
      publicLabel:'중첩당 입히는 피해 +5%, 위력 +1 · 턴 시작에 출혈 생성 및 이번 전투 전체의 누적 출혈 체력 피해 2.5%만큼 중첩 증가 (내림, 최소 1)'}
  ]},
  '충전 과압':{cap:5,flavor:'가라앉지 못한 무게가 깃털 끝에 맺혔다.',effects:[
    {when:'held',kind:'incomingDamage',amount:10,amountMode:'percent',scaleStack:'count',to:'self',publicLabel:'중첩당 받는 피해 +10% · 공격하지 않은 라운드 종료 시 +1'}
  ]},
  '삼면점':{cap:3,flavor:'세 면이 닫히는 순간 작은 점이 하나 남았다.',effects:[
    {when:'held',kind:'moveMod',amount:-2,scaleStack:'count',to:'self',publicLabel:'중첩당 이동력 −2 · 3면 이상 막힌 채 턴 종료 시 중첩 +1 및 중첩당 고정 피해 3'}
  ]},
  '바늘땀':{cap:7,flavor:'벌어진 자리를 따라 새 실이 들어갔다.',effects:[
    {when:'struck',kind:'field:stitchTrait',amount:1,to:'self',publicLabel:'피격 시 공격 행동당 3회까지 바늘땀 +1 및 공격자 집중 부여'}
  ]},
  '맑은 물결':{cap:5,holdPower:10,flavor:'수면에 비친 얼굴이 조금 편안해졌다.',effects:[
    {when:'turnEnd',kind:'field:waterTrait',amount:1,to:'self',publicLabel:'위력만큼 체력·정신력 회복 후 횟수 1 감소 · 턴 시작에 정화 시 횟수 1 추가 소모 및 보호막 4'}
  ]},

  '철벽 빗장':{cap:4,flavor:'빗장이 잠기는 소리는 바깥에서도 들렸다.',effects:[
    {when:'held',kind:'incomingDamage',amount:-15,amountMode:'percent',scaleStack:'count',to:'self'},
    {when:'held',kind:'outgoingDamage',amount:-15,amountMode:'percent',scaleStack:'count',to:'self'},
    {when:'held',kind:'moveMod',amount:-1,scaleStack:'count',to:'self'},
    {when:'held',kind:'forcedMoveImmune',amount:1,to:'self'}
  ]},
  '바위 껍질':{cap:4,flavor:'껍질의 돌 틈마다 새 흙이 끼어 있었다.',effects:[
    {when:'held',kind:'incomingDamage',amount:-18,amountMode:'percent',scaleStack:'count',to:'self'},
    {when:'held',kind:'outgoingDamage',amount:-25,amountMode:'percent',scaleStack:'count',to:'self'},
    {when:'held',kind:'forcedMoveImmune',amount:1,to:'self'},
    {when:'held',kind:'leaveTrail',amount:1,to:'self'}
  ]},
  '비축 금화':{cap:6,flavor:'충격을 받을 때마다 금고 안에서 동전이 하나씩 사라졌다.',effects:[
    {when:'held',kind:'outgoingDamage',amount:-10,amountMode:'percent',scaleStack:'count',to:'self'}
  ]},

  '죄 사함의 광배':{cap:3,effects:[
    {when:'held',kind:'incomingDamage',to:'self',amount:-10,amountMode:'percent',scaleStack:'count'},
    {when:'held',kind:'conceptIncomingCut',to:'self',amount:15},
    {when:'turnStart',kind:'mind',to:'self',amount:2,scaleStack:'count'}
  ]},
  '미식가의 식탁': {cap:1,description:'적에게 실제로 준 체력 피해의 35% 회복. 턴당 한 번, 피해를 주면 가장 다친 아군을 3 회복.',effects:[
    {when:'damage',kind:'hitLeech',to:'self',amount:35},
    {when:'damage',kind:'allyHeal',to:'woundedAlly',amount:3,limit:{period:'turn',count:1}}
  ]},
  '귀환의 문턱': {cap:1,description:'보유 중 받는 피해 20% 감소. 턴 시작마다 다음 턴 이동력 +1.',effects:[
    {when:'held',kind:'incomingDamage',to:'self',amount:-20,amountMode:'percent'},
    {when:'turnStart',kind:'nextMove',to:'self',amount:1}
  ]},
  '백색 봉합': {cap:1,description:'턴 시작마다 보호막 4. 턴 종료마다 체력 3 회복.',effects:[
    {when:'turnStart',kind:'shield',to:'self',amount:4},
    {when:'turnEnd',kind:'heal',to:'self',amount:3}
  ]},
  '정각의 거주': {cap:1,description:'보유 중 받는 피해 15% 감소. 턴당 한 번, 이동 없이 카드 사용 시 보호막 4.',effects:[
    {when:'held',kind:'incomingDamage',to:'self',amount:-15,amountMode:'percent'},
    {when:'use',kind:'shield',to:'self',amount:4,condition:'noMove',limit:{period:'turn',count:1}}
  ]},
  '인양의 명패': {cap:3,description:'중첩당 받는 피해 10% 증가. 턴 종료마다 중첩당 고정 피해 2. 최대 3중첩.',effects:[
    {when:'held',kind:'incomingDamage',to:'self',amount:10,amountMode:'percent',scaleStack:'count'},
    {when:'turnEnd',kind:'fixedDamage',to:'self',amount:2,scaleStack:'count'}
  ]},
  '파단 증언': {cap:3,description:'중첩당 받는 피해 +2. 최대 3중첩.',effects:[
    {when:'held',kind:'incomingDamage',to:'self',amount:2,amountMode:'fixed',scaleStack:'count'}
  ]},
  '숙고의 말미': {cap:1,description:'턴 시작마다 카드 1장 드로우, 다음 판정 위력 +3.',effects:[
    {when:'turnStart',kind:'draw',to:'self',amount:1},
    {when:'turnStart',kind:'focus',to:'self',amount:3}
  ]},
  '역행하는 별빛': {cap:1,description:'보유 중 치명타 확률 +20%p, 치명타 피해 배율 +35%p.',effects:[
    {when:'held',kind:'critChance',to:'self',amount:20},
    {when:'held',kind:'critMultiplier',to:'self',amount:35}
  ]},
  '절취선': {cap:6,description:'중첩당 받는 피해 5% 증가. 최대 6중첩. 절취선 사냥개의 마무리 카드로 전부 소모하면 중첩 총 위력당 추가 피해 4.',effects:[
    {when:'held',kind:'incomingDamage',to:'self',amount:5,amountMode:'percent',scaleStack:'count'}
  ]}
};
export const passiveRoundTimings = ['battleStart','turnStart','turnEnd','trainReturn'];
export const planningTimings=['decide','confirm'];
export const cardZoneTimings=['cardDrawn','toGrave','toDeck','toExile','toHand','handEntered','zoneEntered'];
export const zoneCardFilters={same:'이 카드',other:'이 카드 이외의 카드',any:'아무 카드',specific:'목록에서 지정한 카드',named:'이름으로 지정한 카드'};
export const zoneOwnerFilters={self:'자신',ally:'아군 (자신 제외)',party:'자신 또는 아군',enemy:'적',other:'자신을 제외한 전원',any:'누구든',named:'이름으로 지정한 캐릭터'};
export const evadeTimings={evadeAttempt:'회피 판정 시',evadeSuccess:'회피 성공 시',evadeFailure:'회피 실패 시'};
export const keywordTriggerTimings={
  hitUsed:'개별 타격 사용 시',turnStart:'턴 시작 시',turnEnd:'턴 종료 시',
  use:'카드 사용 시',clash:'합 진행 시',hit:'적중 시',struck:'피격 시',attackEnd:'공격 종료 시'
};
export const keywordTriggerTargets={source:'강제로 발동시킨 유닛',holder:'키워드 보유자',none:'대상 없음'};
export const maxKeywordTriggers=10;
export const observedUnitTimings={
  enemyHit:'적 적중 시',enemyStruck:'적 피격 시',enemyDied:'적 사망 시',
  allyHit:'아군 적중 시',allyStruck:'아군 피격 시',allyDied:'아군 사망 시'
};
export const passiveCombatEvents={
  conceptToolConsumed:'개념 도구 소모 시',
  ...keywordGainConditions,
  ...evadeTimings,...observedUnitTimings,
  hitUsed:'개별 타격 사용 시',firstTurn:'전투 첫 턴 시작 시',actionRestored:'행동 불가 해제 시',
  basicAttackHit:'기본 공격 적중 시',
  enemyDefeated:'적 처치 시',enemyStopped:'적을 처치하거나 행동 불가로 만들었을 때',
  beforeIncomingStrike:'적 타격을 받기 직전',beforeUnopposedStrike:'일방공격을 받기 직전',
  beforeLostClashStrike:'합 패배 후 타격을 받기 직전',beforeDamage:'피해 적용 직전',afterDamage:'피해 적용 후',
  lethalHealthDamage:'치명 체력 피해 적용 직전',stasisEnded:'체력 고정 종료 시',
  keywordActivated:'키워드 피해 발동 후',
  damageCapped:'피해 한도 초과 시',
  beforeStackGrant:'중첩 부여 직전'
};
Object.assign(timings,passiveCombatEvents);
export const pendingDamageResources={any:'체력·정신력',hp:'체력',mind:'정신력'};
export const pendingDamageTypes={...lifeStealDamageTypes,fixed:'고정 피해',piercing:'보호막 관통 피해',piercingFixed:'보호막 관통 고정 피해'};
export const stackGrantSources={any:'모든 출처',card:'카드',passive:'패시브·개념 도구',keyword:'키워드 효과',other:'기타 전투 규칙'};
export const stackGrantRecipients={any:'모든 대상',self:'자신',ally:'다른 아군',enemy:'적'};
export const stackGrantAdjustModes={add:'더하기 / 빼기',set:'지정 값으로 바꾸기'};
export function normalizeStackTransfer(effect){
  if(effect?.kind!=='transferApplierStackCount')return effect;
  const {amountExpr,scaleDiscard,scaleResource,scaleCost,...row}=effect;
  return {...row,kind:'transferApplierStack',amount:1,stackAxes:true,axisCount:row.amount??1,
    ...(amountExpr?{numberExprs:{...row.numberExprs,axisCount:amountExpr}}:{})};
}
export function normalizeStackGrantAdjustment(effect){
  if(effect?.kind!=='adjustStackGrant'||effect.powerDelta!=null)return effect;
  const {amountExpr,...row}=effect;
  return {...row,amount:1,powerDelta:effect.amount??1,countDelta:effect.countDelta??1,
    ...(amountExpr?{numberExprs:{...row.numberExprs,powerDelta:amountExpr}}:{})};
}
export const damageFilterTimings=['beforeDamage','afterDamage'];
export function normalizeDamageTiming(effect){
  if(effect?.when==='bleedHealthDamage')return {...effect,when:'afterDamage',pendingResource:'hp',pendingKeyword:'출혈'};
  if(effect?.when!=='beforeHealthDamage'&&effect?.when!=='beforeBleedHealthDamage')return effect;
  return {...effect,when:'beforeDamage',pendingResource:'hp',
    ...(effect.when==='beforeBleedHealthDamage'?{pendingKeyword:'출혈'}:{})};
}
export const passiveTimings = ['always',...Object.keys(passiveCombatEvents),...passiveRoundTimings,...planningTimings,...cardZoneTimings,'replace','use','unopposed','counter','end','clash','win','lose','tie','hit','damage','critical','noncritical','attackEnd','struck','hurt'];
export const passiveEffectKinds = [
  'battleMusicCue',
  'speedMod',
  'focusedAreaDamage',
  'mindCostDiscount',
  ...unitEffectKinds,'autoPlayCard','changeCardTags','transferCards','vanishCards','spendActions',
  'transferApplierStack','triggerKeyword',
  'allDamageBonus',
  'consumeConceptTool','killUnit','forceKillUnit','damageFloor','mindDamageFloor','damageStasis','adjustStackGrant',
  'saveDamageRecord',
  'replaceCard','giveCard','markCard','clearCardMark',
  'clearActionPenalty','clearActionBonus','clearRoot','collapseResist','collapseImmune','clearCollapse','clearAwakening','clearTemptation',
  'transferDebuff','mindGuard','mindRecoveryCut','mindRegen','mindBurn','clearMindBuffs','clearMindDebuffs','purgeDefense','purgeOffense','purgeRegen',
  'modifyCardProperties',...Object.keys(powerAdjustmentStages),'power','basePower','finalPower','focus','weaken','shield','reduce','fortify','heal','healPercent','healMissing','regen',
  'clearStatus','temporaryShield','stealShield','shieldGift','allyHeal','lethalGuard','healCut','dodge','trueStrike','stackWard',
  'rerollLow','fixDice','hitLeech','damage','bossDamage','pierce','fixedDamage','piercingFixedDamage','drainLife','lifeSteal','shieldConversion','stack','consume','remove','doubleStack','stealStack',
  'stackDamage','poison','mind','drain','mindTransfer','cleanseStacks','purgePoison','recoverMindFloor','focusClash',
  'bossOutgoingDamage','bossIncomingDamage','outgoingShieldDamage','outgoingDamage','incomingDamage','damageDebt','eraseDebt','barrierBurst','thorns',
  'critChance','critCharges','critStacks','critRemove','critMultiplier','draw','recover','lateDraw','extraAction','blockAction','unblockAction','reduceActions','move','nextMove','nextSlow'
];
export function passiveTimingsFor(){
  return Object.keys(timings);
}
export const legacyHitEvents=['critical','noncritical','wall','damage'];
export const hitResultTests = {
  critical:'치명타 적중 시',noncritical:'치명타 미적중 시',wall:'벽 충돌 시',
  damage:'체력 피해 발생 시',shieldBreak:'보호막 파괴 시'
};
export const hitEffectTimings = ['roll','hit','damage','critical','noncritical','wall','consume'];
export const cardHitPowers = card => card.hitPowers??[card.power];
const powerPattern = /^(?:(\d{1,2})d(\d{0,3})([+-]\d+)?|(\d+))$/i;
export function parsePower(value){
  if(typeof value!=='string'||value.length>18)return null;
  const formula=value.replace(/\s/g,'').toLowerCase();
  const match=formula.match(powerPattern);
  if(!match)return null;
  const [,dice,faces,offset,fixed]=match;
  const count=Number(dice||0),sides=Number(faces||6);
  if(!Number.isSafeInteger(Number(fixed??offset??0))||dice&&(count<1||count>12||sides<2||sides>100))return null;
  return {formula,count,sides,bonus:Number(fixed??offset??0)};
}
export const mentalPower = n => Math.sign(n-50)*Math.floor((Math.abs(n-50)+5)/10);

export const cardStates = {any:'일반 사용',collapsed:'붕괴 전용',awakened:'각성 전용'};
export const cardState = state => state==='crisis'?'collapsed':state??'any';
export const crisisRounds = 3;
export const crisisVows = {face:'맞선다',protect:'지킨다',give:'내어준다',endure:'버틴다',advance:'돌파한다',precision:'꿰뚫는다'};
export const crisisVowRules = {
  face:'직접 건 합에서 이기거나 비기기',
  protect:'원호 방어로 아군 대신 합을 하고 살아남기',
  give:'한 행동 안에서 내 체력을 지불하고 다른 아군의 체력 실제로 회복시키기',
  endure:'한 칸도 움직이지 않고 적의 공격으로 체력 피해를 입은 뒤 살아남기',
  advance:'직접 2칸 이상 이동하고 공격으로 적의 체력 깎기',
  precision:'치명타로 적의 체력 깎기'
};
export const artForms = {normal:'기본',crisis:'붕괴 직전',concept:'붕괴',awakened:'각성'};
export const artPoses = {idle:'스탠딩',ready:'공격 준비',attack:'공격',hurt:'피격',guard:'방어',down:'전투 불능',clash:'합',shift:'변화 연출'};
export const artPoseLabel=(form,pose)=>pose==='shift'?
  ({concept:'기본 → 붕괴 변화 연출',awakened:'기본 → 각성 변화 연출',normal:'기본 형태로 복귀 연출',crisis:'붕괴 직전 변화 연출'}[form]||artPoses.shift):
  artPoses[pose];
export const applauseAttack=card=>!!card&&card.target!=='self'&&card.role==='normal'&&parsePower(card.power).count+parsePower(card.power).bonus>0;
export function baseCardMindCost(unit,card,round){
  if(unit.applauseRelease?.round===round&&applauseAttack(card))return 0;
  const names=unit.rewardCardNames||[];
  const censusDiscount=card?.id==='conceptCensusStart'&&names.length+Number(!names.includes(card.name))>=4?4:0;
  const censusSurcharge=unit.rewardCensusCost?.round===round?unit.rewardCensusCost.amount:0;
  const reduced=(card?.cost||0)-censusDiscount+censusSurcharge-(unit.scribeDiscount>=round?3:0);
  const half=unit.ruleHalfCost>=round?Math.floor(reduced/2):reduced;
  return Math.max(0,unit.inkBuff?.includes('black')?Math.floor(half*0.7):half);
}
export function discountMindCost(unit,amount,scope,round){
  let cost=amount;
  const applied=[];
  for(const rule of unit.mindCostDiscounts||[]){
    if(cost<=0)break;
    if(rule.through!=null&&rule.through<round||rule.scope!=='both'&&rule.scope!==scope)continue;
    const next=rule.mode==='percent'?Math.floor(cost*(100-rule.amount)/100):Math.max(0,cost-rule.amount);
    if(next<cost){cost=next;applied.push(rule);}
  }
  return {cost,applied};
}
export function effectiveCardCost(unit,card,round=unit.combatRound??Infinity){
  return discountMindCost(unit,baseCardMindCost(unit,card,round),'card',round).cost;
}
export function cardUsable(unit,card,round){
  if(!card)return false;
  if(unit.rewardSeals?.some(seal=>seal.round===round&&seal.name===card.name))return false;
  if(round!=null&&(unit.cardCooldowns?.['card:'+(card.cooldownGroup||card.id)]||0)>round)return false;
  if(card.stackCost&&(unit.stacks?.[card.stackCost.tag]||0)<card.stackCost.count)return false;
  if(card.stackRequirement){
    const {tag,count,max}=card.stackRequirement;
    const current=unit.stacks?.[tag]||0;
    if(current<count||max!=null&&current>max)return false;
  }
  if(card.concept&&(unit.enemy||unit.mind<effectiveCardCost(unit,card,round)))return false;
  if(card.trial)return unit.zero==='crisis'&&!unit.collapsed;
  const state=cardState(card.requiredState);
  if(unit.collapsed)return state==='collapsed';
  if(unit.zero&&unit.zero!=='crisis')return false;
  return state!=='collapsed'&&(state!=='awakened'||!!unit.awakening);
}

export const cardUsesAuxiliaryHand=card=>!!card&&(card.temporary||card.concept||card.role==='overload'||
  ['collapsed','awakened'].includes(cardState(card.requiredState))||['demonOffer','selfMeaning','rebuildShell'].includes(card.id));
export const deckSize = 10;
export const deckCopyLimit = 3;

export const cardFileFormat='conceptterra-card-library';
export const stackFileFormat='conceptterra-stacks';
export const passiveFileFormat='conceptterra-passives';
const innatePassiveBlocks={
  igyeolCraving:{
    opening:["전투 시작 · 잃은 체력에 따른 위력",{"lostStep":["잃은 체력 간격 (%)",20,1,100],"power":["간격당 위력",3,0,99],"max":["최대 위력",12,0,999]}],
    instinct:["본능 획득",{"clash":["합 시작",3,0,20],"hit":["기본 공격 적중",1,0,20],"bleed":["출혈 피해",1,0,20],"bonus":["낮은 체력의 추가 획득",1,0,20],"hp":["낮은 체력 기준 (%)",50,0,100],"kill":["적 처치",5,0,20],"turnCap":["턴당 최대 획득",10,1,20]}],
    recovery:["출혈 생존 · 첫 턴과 행동 불가 해제",{"floor":["출혈 피해 후 최소 체력",5,1,999],"frenzy":["탐닉 획득",3,0,3],"bleedCount":["출혈 횟수 획득",3,0,99]}]
  },
  igyeolIndulgence:{
    guard:["치명 피해 방지 · 다음 턴 회복",{"recover":["기본 회복률 (%)",20,0,100],"perPower":["출혈 위력당 추가 회복률 (%p)",1,0,100]}],
    bleed:["탐닉 보유 · 기본 공격 출혈 강화",{"power":["추가 출혈 위력",1,0,99],"count":["추가 출혈 횟수",1,0,99]}],
    reward:["탐닉 보유 · 행동 불가 부여 또는 처치",{"mind":["정신력 회복",5,0,100],"power":["최대 정신력일 때 다음 턴 위력",3,0,99],"move":["최대 정신력일 때 다음 턴 이동력",3,0,7],"turnCap":["턴당 최대 발동 횟수",3,1,20]}]
  }
};
export function innatePassiveDefaults(kind,block){
  return Object.fromEntries(Object.entries(innatePassiveBlocks[kind][block][1]).map(([key,[,value]])=>[key,value]));
}
const oldIndulgenceText='이미 최대 정신력이면 다음 턴 위력과 이동력을 3씩 얻습니다.';
const newIndulgenceText='발동 직전 정신력이 100 이상이면 추가로 다음 턴 위력과 이동력을 3씩 얻습니다.';
function migrateIndulgenceRecovery(passive){
  const effects=passive.effects.map(effect=>{
    const gate=effect?.flow?.at(-1);
    if(effect?.kind!=='mind'||effect.when!=='enemyStopped'||effect.limitGroup!=='행동 불가·처치 보상'||
      gate?.kind!=='if'||gate.branch!=='else'||gate.test?.type!=='compare'||gate.test.op!=='gte'||
      gate.test.left?.type!=='stat'||gate.test.left.stat!=='selfMind'||
      gate.test.right?.type!=='number'||gate.test.right.value!==100)return effect;
    return {...effect,flow:effect.flow.slice(0,-1)};
  });
  return effects.every((effect,index)=>effect===passive.effects[index])?passive:{
    ...passive,effects,notes:passive.notes?.replace(oldIndulgenceText,newIndulgenceText)
  };
}
function migrateCravingBleedFloor(passive){
  const oldText='출혈로 체력이 1 아래로 내려가지 않으며';
  const oldDescription=passive.notes?.includes(oldText);
  if(passive.name!=='갈망'||(!oldDescription&&!passive.effects.some(effect=>
    effect?.kind==='stack'&&effect.tag==='본능'&&effect.when==='clash')))return passive;
  const effects=passive.effects.map(effect=>effect?.kind==='damageFloor'&&
    (effect.when==='beforeBleedHealthDamage'||effect.when==='beforeDamage'&&effect.pendingResource==='hp'&&effect.pendingKeyword==='출혈')&&
    effect.to==='self'&&!effect.condition&&!effect.flow?.length&&
    effect.amountExpr?.type==='number'&&effect.amountExpr.value===1?
    {...effect,amountExpr:{type:'number',value:5}}:effect);
  if(!oldDescription&&effects.every((effect,index)=>effect===passive.effects[index]))return passive;
  return {...passive,effects,...(oldDescription?{
    notes:passive.notes.replace(oldText,'출혈 피해로 체력이 5 미만으로 내려가지 않으며')
  }:{})};
}
export function migrateHanPassives(passive){
  const normalized=passive.effects.map(normalizeDamageTiming);
  if(normalized.some((effect,index)=>effect!==passive.effects[index]))passive={...passive,effects:normalized};
  const types=Object.entries(innatePassiveBlocks);
  const legacy=types.find(([kind])=>kind===passive.innate||
    passive.effects.some(effect=>effect?.kind===kind||Object.keys(innatePassiveBlocks[kind]).some(
      block=>effect?.kind===kind+block[0].toUpperCase()+block.slice(1))));
  if(!legacy)return migrateIndulgenceStackRules(migrateIndulgenceRecovery(migrateCravingBleedFloor(passive)));
  const [kind,blocks]=legacy;
  const isLegacy=effect=>effect?.kind===kind||Object.keys(blocks).some(
    block=>effect?.kind===kind+block[0].toUpperCase()+block.slice(1));
  const effects=passive.effects.filter(effect=>!isLegacy(effect));
  const legacyRows=passive.effects.filter(isLegacy);
  const settings=block=>{
    const raw=legacyRows.find(effect=>effect.block===block||effect.kind===kind+block[0].toUpperCase()+block.slice(1));
    if(raw?.enabled===false)return null;
    return Object.fromEntries(Object.entries(blocks[block][1]).map(([key,[,fallback,min,max]])=>{
      const value=raw?.params?.[key];
      return [key,Number.isInteger(value)&&value>=min&&value<=max?value:fallback];
    }));
  };
  const number=value=>({type:'number',value});
  const stat=stat=>({type:'stat',stat});
  const math=(op,...terms)=>({type:'math',op,terms});
  const compare=(op,left,right)=>({type:'compare',op,left,right});
  const value=(tag,metric='count')=>({type:'stackValue',subject:'self',tag,metric});
  const previousFlowId=Math.max(0,...effects.flatMap(effect=>(effect?.flow||[]).map(step=>step.id||0)));
  const branch=(id,test,side='then')=>[{kind:'if',id:previousFlowId+id,test,branch:side}];
  const add=(when,kind,amount=1,options={})=>{
    if(amount>0)effects.push({when,kind,to:'self',amount,...options});
  };
  if(kind==='igyeolCraving'){
    const opening=settings('opening');
    if(opening)add('battleStart','power',1,{amountExpr:math('min',number(opening.max),
      math('multiply',number(opening.power),math('floorDivide',
        math('multiply',stat('selfLostHp'),number(100)),math('multiply',stat('selfMaxHp'),number(opening.lostStep)))))});
    const instinct=settings('instinct');
    if(instinct){
      const gain=(when,amount,flow)=>add(when,'stack',amount,{tag:'본능',stackTurnCount:instinct.turnCap,
        ...(when==='afterDamage'?{pendingResource:'hp',pendingKeyword:'출혈'}:{}),...(flow?{flow}:{})});
      gain('clash',instinct.clash);
      for(const [when,amount] of [['basicAttackHit',instinct.hit],['afterDamage',instinct.bleed]]){
        const low=compare('lt',stat('selfHp'),math('multiply',stat('selfMaxHp'),{type:'percent',value:instinct.hp}));
        gain(when,amount+instinct.bonus,branch(1,low));
        gain(when,amount,branch(1,low,'else'));
      }
      gain('enemyDefeated',instinct.kill);
    }
    const recovery=settings('recovery');
    if(recovery){
      add('beforeDamage','damageFloor',1,{pendingResource:'hp',pendingKeyword:'출혈',amountExpr:number(recovery.floor)});
      for(const when of ['firstTurn','actionRestored']){
        if(recovery.frenzy)add(when,'stack',1,{tag:'탐닉',stackAxes:true,axisCount:recovery.frenzy});
        if(recovery.bleedCount)add(when,'stack',1,{tag:'출혈',stackAxes:true,axisCount:recovery.bleedCount,axisPower:0});
      }
    }
  }else{
    const guard=settings('guard');
    if(guard){
      add('lethalHealthDamage','damageStasis',1,{guardRounds:1,limit:{period:'battle',count:1}});
      add('stasisEnded','healPercent',1,{amountExpr:math('add',number(guard.recover),math('multiply',number(guard.perPower),value('출혈','power')))});
      add('stasisEnded','cleanseStacks',1,{tag:'출혈'});
    }

  }
  const {innate,...rest}=passive;
  return migrateCravingBleedFloor({...rest,effects,...
    (kind==='igyeolIndulgence'&&rest.notes?{notes:rest.notes.replace(oldIndulgenceText,newIndulgenceText)}:{})});
}
const stackNumber=value=>({type:'number',value});
const stackValue=(tag,metric)=>({type:'stackValue',subject:'self',tag,metric,...(tag==='출혈'?{stackOnly:true}:{})});
const stackMath=(op,...terms)=>({type:'math',op,terms});
const stackBlock=(when,kind,amount=1,options={})=>({when,kind,to:'self',amount,...options});
const stackTick=(tag,kind)=>[
  ...['clash','hitUsed'].map(when=>stackBlock(when,kind,1,{amountExpr:stackValue(tag,'power')})),
  stackBlock('turnEnd','remove',1,{tag,stackAxes:true,axisCount:1,numberExprs:{
    axisPower:stackMath('multiply',stackValue(tag,'power'),
      stackMath('max',stackNumber(0),stackMath('min',stackNumber(1),
        stackMath('subtract',stackNumber(2),stackValue(tag,'count')))))
  }})
];
const indulgenceLimit={period:'turn',count:3};
const fullMind=[{kind:'if',id:1,branch:'then',test:{type:'compare',op:'gte',
  left:{type:'stat',stat:'selfMind'},right:stackNumber(100)}}];
const indulgenceReward={limit:indulgenceLimit,limitGroup:'행동 불가·처치 보상'};
const indulgenceDecay=stackBlock('turnEnd','remove',1,{tag:'탐닉'});
const indulgenceEffects=[
  indulgenceDecay,
  stackBlock('beforeStackGrant','adjustStackGrant',1,{condition:'basicAttack',tag:'출혈',powerDelta:1,countDelta:1}),
  stackBlock('enemyStopped','focus',3,{...indulgenceReward,flow:fullMind,focusDelay:1}),
  stackBlock('enemyStopped','nextMove',3,{...indulgenceReward,flow:fullMind}),
  stackBlock('enemyStopped','mind',5,indulgenceReward)
];
export const blockStackDefaults=Object.fromEntries([
  ['본능','count',20,[
    stackBlock('held','allDamageBonus',1,{amountExpr:stackValue('본능','count')}),
    stackBlock('turnEnd','nextMove',1,{
      condition:'stack',conditionStackTag:'본능',threshold:10,
      amountExpr:stackMath('floorDivide',stackValue('본능','count'),stackNumber(10))
    })
  ]],
  ['탐닉','count',3,indulgenceEffects],
  ['출혈','both',undefined,stackTick('출혈','piercingFixedDamage')],
  ['심상 출혈','both',undefined,stackTick('심상 출혈','drain')],
  ['용해','both',undefined,[
    stackBlock('turnEnd','fixedDamage',1,{amountExpr:stackMath('multiply',
      {type:'stat',stat:'selfMaxHp'},stackMath('min',stackValue('용해','power'),stackNumber(10)),{type:'percent',value:2})}),
    stackBlock('turnEnd','drain',1,{amountExpr:stackMath('multiply',stackMath('min',stackValue('용해','power'),stackNumber(10)),stackNumber(2))})
  ]]
].map(([name,stackAxesMode,holdCount,effects])=>[name,{
  name,stackAxesMode,holdCount,classification:stackClassification(name),description:basicStacks[name].description,effects
}]));
export function migrateBlockStackTrait(trait){
  if(!Object.hasOwn(blockStackDefaults,trait.name))return trait;
  const effects=trait.effects.flatMap(effect=>{
    if(!effect)return [effect];
    if(trait.name==='본능'){
      const replacement=blockStackDefaults['본능'].effects.find(row=>row.kind===effect.kind);
      const terms=effect.amountExpr?.terms;
      const legacyMovement=effect.kind==='nextMove'&&effect.amountExpr?.op==='floorDivide'&&
        terms?.length===2&&terms[0]?.type==='stackValue'&&terms[0].tag==='본능'&&terms[0].metric==='count'&&
        terms[1]?.type==='number'&&terms[1].value===10;
      if(replacement&&effect.when===replacement.when&&!effect.condition&&!effect.flow?.length&&effect.amount===1&&
        (!effect.amountExpr||legacyMovement)){
        return [{...effect,...replacement}];
      }
    }
    if(!['출혈','심상 출혈'].includes(trait.name))return [effect];
    const damageKind=trait.name==='출혈'?'piercingFixedDamage':'drain';
    if(effect.when==='turnEnd'&&effect.kind===damageKind)
      return ['clash','hitUsed'].map(when=>({...effect,when,
        ...(effect.amountExpr?.type==='stackValue'&&effect.amountExpr.tag===trait.name?{
          amountExpr:{...effect.amountExpr,...(trait.name==='출혈'?{stackOnly:true}:{})}
        }:{})
      }));
    if(trait.name==='출혈'&&effect.when==='turnEnd'&&effect.kind==='remove'&&effect.tag===trait.name&&
      effect.axisCount===1&&effect.numberExprs?.axisPower?.op==='multiply'){
      return [{...effect,numberExprs:{...effect.numberExprs,axisPower:blockStackDefaults['출혈'].effects.at(-1).numberExprs.axisPower}}];
    }
    return [effect];
  });
  const description=trait.description?.startsWith('턴 종료에 '+trait.name+' 위력만큼')?
    blockStackDefaults[trait.name].description:trait.description;
  if(trait.name==='탐닉'){
    const decay=effects.findIndex(row=>row?.when==='turnEnd'&&row.kind==='remove'&&row.tag==='탐닉'&&row.to==='self');
    if(decay<0)effects.push(indulgenceDecay);
    return {...trait,effects,stackAxesMode:'count',description:basicStacks['탐닉'].description};
  }
  return {...trait,effects,...(description?{description}:{})};
}
function migrateIndulgenceStackRules(passive){
  if(passive.name!=='죽음 유예')return passive;
  const reward=passive.effects.filter(effect=>effect?.when==='enemyStopped'&&effect.limitGroup==='행동 불가·처치 보상');
  const boost=passive.effects.filter(effect=>effect?.when==='beforeStackGrant'&&effect.kind==='adjustStackGrant'&&
    effect.tag==='출혈'&&effect.condition==='basicAttack');
  const defaultReward=reward.length===3&&reward.every(effect=>effect.limit?.count===3&&!effect.amountExpr&&
    !Object.keys(effect.numberExprs||{}).length&&effect.amount===({focus:3,nextMove:3,mind:5})[effect.kind]);
  const defaultBoost=boost.length===1&&boost[0].amountExpr?.type==='number'&&boost[0].amountExpr.value===1&&
    boost[0].countDelta===1&&!Object.keys(boost[0].numberExprs||{}).length;
  if(!defaultReward&&!defaultBoost)return passive;
  return {...passive,effects:passive.effects.filter(effect=>!(defaultReward&&reward.includes(effect)||defaultBoost&&boost.includes(effect)))};
}
export const conceptToolFileFormat='conceptterra-concept-tools';
export const characterFileFormat='conceptterra-character';
export const maxCardFileBytes=1_200_000;

export const maxFlowDepth=4;
export const maxFlowRepeat=5;
export const maxFlowActivations=64;
export const maxExpressionDepth=4;
export const maxMathTerms=12;
export const maxMathParts=64;
export const flowMathTerms=node=>node.terms??[node.left,node.right];
export const maxGateInputs=12;
export const maxGateTests=48;
export const flowGates={
  and:'AND · 전부 참',or:'OR · 하나 이상 참',xor:'XOR · 홀수 개 참',
  nand:'NAND · 전부 참이면 거짓',nor:'NOR · 전부 거짓',xnor:'XNOR · 짝수 개 참'
};
export const maxCustomStacks=100;
export const maxStackNameLength=22;

export const flowArithmetic={add:'+',subtract:'−',multiply:'×',divide:'÷',floorDivide:'÷ 후 내림',min:'최솟값',max:'최댓값'};
export const flowComparisons={lt:'<',lte:'≤',eq:'=',gte:'≥',gt:'>',ne:'≠'};
export const actionPreparationEffects=['hitUnstoppable','hitDiceBonus','hitClashBonus','hitDamageBonus'];
export const flowStats={
  cappedDamage:'피해 한도 초과량',
  effectDamageDealt:'이 이벤트에서 고정 피해로 깎은 체력 합계',
  actionValue:'이 행동에 기록한 수치',
  pendingDamage:'적용 직전 피해량',
  evasionPower:'회피 위력',incomingStrikePower:'들어오는 타격 위력',
  pendingStackPower:'이번에 부여할 위력',pendingStackCount:'이번에 부여할 횟수',
  selfHp:'자신의 현재 체력',selfMaxHp:'자신의 최대 체력',selfLostHp:'자신의 잃은 체력',
  selfMind:'자신의 정신력',selfShield:'자신의 보호막',selfHand:'자신의 손패 수',
  selfActions:'자신의 남은 행동력',targetActions:'대상의 남은 행동력',selfActionsSpent:'자신의 이번 라운드 행동력 소모량',targetActionsSpent:'대상의 이번 라운드 행동력 소모량',
  selfDeck:'자신의 덱 장수',selfGrave:'자신의 묘지 장수',selfExile:'자신의 제외 장수',selfAuxHand:'자신의 보조 손패 장수',
  targetDeck:'대상의 덱 장수',targetGrave:'대상의 묘지 장수',targetExile:'대상의 제외 장수',targetAuxHand:'대상의 보조 손패 장수',
  targetHp:'대상의 현재 체력',targetMaxHp:'대상의 최대 체력',targetLostHp:'대상의 잃은 체력',
  targetMind:'대상의 정신력',targetShield:'대상의 보호막',targetHand:'대상의 손패 수',
  round:'현재 라운드',moved:'이동한 칸 수',rank:'현재 타격 번호',
  rolled:'주사위 눈 합계',dealt:'대상에게 입힌 체력 피해',totalDamage:'카드 총 체력 피해',
  cardTotal:'카드 판정 위력',cardMin:'카드 최소 위력',cardMax:'카드 최대 위력',
  cycled:'이번 사용에 순환으로 묘지에 보낸 카드 수',forcedKeywordHpDamage:'직전 강제 발동으로 대상이 입은 체력 피해',
  discarded:'대가로 버린 카드 수',paidHealth:'지불한 체력',paidMind:'지불한 정신력'
};

function mapFlowTestCards(test,map){
  if(!test||typeof test!=='object')return test;
  if(test.type==='condition'&&test.conditionCardId)return {...test,conditionCardId:map(test.conditionCardId)};
  if(test.type==='and'||test.type==='or')return {...test,left:mapFlowTestCards(test.left,map),right:mapFlowTestCards(test.right,map)};
  if(test.type==='not')return {...test,test:mapFlowTestCards(test.test,map)};
  if(test.type==='gate'&&Array.isArray(test.inputs))return {...test,inputs:test.inputs.map(input=>mapFlowTestCards(input,map))};
  return test;
}
export function mapEffectCardReferences(effect,map){
  if(!effect||typeof effect!=='object')return effect;
  const result={...effect};
  for(const key of [...cardReferenceFields,'fromCardId'])if(effect[key])result[key]=map(effect[key]);
  if(effect.unitCards)result.unitCards=effect.unitCards.map(map);
  if(effect.autoTargetCondition)result.autoTargetCondition=mapFlowTestCards(effect.autoTargetCondition,map);
  if(Array.isArray(effect.flow))result.flow=effect.flow.map(step=>step?.kind==='if'&&step.test?
    {...step,test:mapFlowTestCards(step.test,map)}:step);
  return result;
}
export function effectCardReferences(effect){
  const ids=new Set();
  mapEffectCardReferences(effect,id=>{ids.add(id);return id;});
  return [...ids];
}

export function effectStackNames(effect){
  const names=new Set([effect.tag,effect.conditionStackTag,effect.discardKeyword,effect.keywordGainMode==='specific'?effect.keywordGainTag:null,effect.recipientKeyword?.tag,
    effect.splitStack,effect.unitTag,effect.axisPowerTag,effect.axisCountTag,effect.moveTag,effect.autoTargetStack,effect.ratioStackTag].filter(Boolean));
  const expression=node=>{
    if(node?.type==='stackValue')names.add(node.tag);
    else if(node?.type==='math')flowMathTerms(node).forEach(expression);
  };
  const read=test=>{
    if(test.type==='condition'&&test.keywordGainMode==='specific'&&test.keywordGainTag)names.add(test.keywordGainTag);
    if(test.type==='condition'&&['stack','stackScan','keywordScan','keywordOwned','keywordOwnedCount'].includes(test.condition)&&test.tag)names.add(test.tag);
    else if(test.type==='gate')test.inputs.forEach(read);
    else if(test.type==='and'||test.type==='or'){read(test.left);read(test.right);}
    else if(test.type==='not')read(test.test);
    else if(test.type==='compare'){expression(test.left);expression(test.right);}
    else if(test.type==='chance')expression(test.threshold);
  };
  expression(effect.amountExpr);
  for(const row of effect.cardPatch?.coefficients||[])expression(row.rateExpr);
  Object.values(effect.numberExprs||{}).forEach(expression);
  if(effect.autoTargetCondition)read(effect.autoTargetCondition);
  for(const step of effect.flow||[])if(step.kind==='if')read(step.test);
  return [...names];
}

export const bossConditionLabels={stackAtMost:'중첩 이하',activeMaze:'백색 미궁 유지 중',
  bleedingActive:'출혈 보유',judgmentMarked:'죄인의 표식 보유',pardonEligible:'고백의 시선 조건 충족',
  sanctuaryDamaged:'침묵으로 정신 피해를 받았을 때',survivalPhaseOne:'존속 1단계',
  workProven:'근무 증명 3 달성',refluxActive:'역류 발생'};

export const bossEncounterValueLabels={
  activeMazePassengers:'백색 미궁이 남은 승객 수',activeKeywordKinds:'대상 활성 키워드 종류 수',
  selfMagentaInk:'자신의 마젠타',masterpieceCyanDamage:'색 균형을 반영한 시안의 30%',
  masterpieceBlackDamage:'색 균형을 반영한 검정의 25% (기본 최대 15)',
  removedBuffKinds:'대상에게서 제거한 강화 종류 수',controlledPassengers:'세뇌된 승객 수'
};
