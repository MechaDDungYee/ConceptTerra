import {fleshCardBleeding} from './enemy-intel.js';

export const bossCardBlocks=(()=>{
  const block=(when,kind,amount,to='target',settings={})=>({when,kind,amount,to,condition:'',threshold:1,...settings});
  const special=(when,kind,blockLabel,publicLabel,to='target',settings={})=>
    block(when,'encounter:'+kind,1,to,{blockLabel,publicLabel,...settings});
  const addStack=(when,tag,amount,to='target',settings={})=>block(when,'stack',amount,to,{tag,...settings});
  const shield=(when,amount,cap,to='self',rounds=1,stackMode='add')=>
    block(when,'shield',amount,to,{shieldCap:cap,shieldDuration:rounds,stackMode});
  const liveShield=(when,to='target')=>block(when,'stripShield',100,to,{amountMode:'percent',ratioBasis:'shield'});
  const stackValue=(tag,subject='self',metric='count')=>({type:'stackValue',tag,subject,metric});
  const number=value=>({type:'number',value});
  const multiply=(value,factor)=>({type:'math',op:'multiply',terms:[value,number(factor)]});
  const condition=(name,threshold,extra={})=>({condition:name,threshold,...extra});
  const lowMind=condition('lowMind',69);
  const solvent=(amount)=>addStack('hit','용해',amount);
  const tile=(kind,label)=>special('hit','terrain','지형 설치',label,'target',{terrain:kind,rounds:2});
  const bleed=(when,amount,to)=>special(when,'bleeding','출혈 부여','출혈 위력 +'+amount+' · 횟수 최소 2',to,{power:amount});
  const perHit=rows=>[1,2].flatMap(hitIndex=>rows.map(row=>({...row,hitIndex})));
  const fleshBlocks=(id)=>{
    const {self,hit,heal,transfers}=fleshCardBleeding[id];
    const onHit=hit?[
      ...(heal?[block('hit','heal',heal,'self')]:[]),bleed('hit',hit,'target'),
      special('hit','bleedTransfer','출혈 이전 및 회복',
        '남은 자기 출혈 위력 절반(올림) 이전 · 이전한 위력만큼 회복'+(transfers>1?' · '+transfers+'회 반복':''),'target',{count:transfers})
    ]:[];
    return [bleed('use',self,'self'),...(id==='fleshNail'?perHit(onHit):onHit)];
  };
  const seal=(blankOnly=false)=>special('hit','sealLastCard','최근 사용 카드 봉인',
    (blankOnly?'빈칸 위 대상 · ':'')+'최근 사용한 카드 이름을 다음 라운드까지 봉인','target',{blankOnly});

  return {
    commuteAsk:[
      addStack('hit','지연',1,'target',{stackCap:3}),
      special('clash','workProof','근무 증명 및 상대 합 위력 변경','상대 합 위력 −3 · 근무 증명 +1','self')
    ],
    commuteWatch:[block('use','power',3,'target',condition('stack',1,{conditionStackTag:'지연'})),block('hit','nextSlow',2)],
    commuteLedger:[block('hit','rootNext',1),block('hit','drain',6)],
    commuteHeel:[special('hit','cardSurcharge','카드 비용 증가','다음 라운드 첫 카드의 정신력 비용 +3','target',{cost:3})],
    commuteClose:[block('end','mind',6,'allEnemies',condition('workProven',1)),
      special('end','workComplete','업무 복귀','근무 증명 3 달성 · 조우 종료','self',condition('workProven',1))],
    guestSeat:[special('hit','lateralPush','옆 칸으로 밀기','대상을 옆으로 1칸 밀기'),special('hit','meleeExclusion','근접 지정 제외','다음 라운드까지 근접 지정 제외')],
    guestNote:[special('use','readCopiedEffects','대필 기록 읽기','먼저 처리한 승객 카드의 부가 효과 기록','self'),
      special('hit','playCopiedEffects','기록된 효과 실행','기록된 부가 효과를 적중 대상에게 1회 실행')],
    guestHabit:[special('hit','frequentCardPenalty','최다 사용 카드에 불이익','가장 자주 쓴 카드에 다음 라운드까지 불리한 재굴림 및 행동 순서 불이익')],
    guestRim:[special('use','nextHitDiceCap','다음 피격 주사위 상한 감소','다음 피격 주사위 상한 절반','self')],
    guestAsk:[block('hit','drain',6)],
    clapGaze:[block('hit','nextSlow',1),addStack('hit','수억의 박수',1,'self')],
    clapStanding:[addStack('hit','수억의 박수',2,'self'),
      special('hit','randomRefundCard','무작위 카드에 비용 환급 표식','다음 라운드에 사용하면 정신력 2 회복')],
    clapCenter:[block('hit','push',2),block('wall','fixedDamage',6)],
    clapCover:[{...shield('use',10,999),...condition('stackAtMost',4,{conditionStackTag:'수억의 박수'})}],
    clapScorn:[block('use','fixedDamage',1,'allEnemies',{amountExpr:multiply(stackValue('수억의 박수'),3)}),
      block('use','consume',1,'self',{tag:'수억의 박수',consumeAmount:'all'}),
      special('use','expose','해방의 틈 열기','다음 라운드에 해방의 틈을 엶','self')],
    mazeLamp:[special('hit','mazeImprint','미궁 입구 기록 및 중첩 부여','대상의 칸에 입구 각인 · 백색 미궁 2라운드')],
    mazeSill:[block('hit','push',2),special('hit','mazeReturn','미궁 입구로 이동','백색 미궁이 남아 있으면 입구로 이동'),
      block('hit','fixedDamage',6,'target',condition('activeMaze',1))],
    mazeFold:[block('use','power',4,'target',lowMind),block('hit','drain',10,'target',lowMind)],
    mazeDust:[special('hit','midpointWall','임시 벽 설치','자신과 대상 사이의 빈 칸 · 다음 라운드까지 흰 벽')],
    mazeConverge:[block('hit','drain',1,'target',{amountExpr:multiply({type:'stat',stat:'activeMazePassengers'},4)})],
    fleshScratch:[...fleshBlocks('fleshScratch'),special('use','itchDouble','붉은 소양감 증폭','붉은 소양감이 없으면 1 · 있으면 두 배','self')],
    fleshThread:fleshBlocks('fleshThread'),
    fleshNail:[block('use','power',3,'target',condition('bleedingActive',1)),...fleshBlocks('fleshNail')],
    fleshToss:fleshBlocks('fleshToss'),
    fleshFrenzy:fleshBlocks('fleshFrenzy'),
    scribeRecord:[special('hit','recordTape','체력 및 좌표 기록','대상의 체력과 위치를 2라운드 기록'),block('hit','drain',4)],
    scribeSuture:[special('use','restoreTapeHp','기록 기준 체력 복구','테이프가 엉키지 않았으면 기록보다 잃은 체력을 최대 35 복구','self',{maximum:35}),
      special('use','moveTowardTape','기록 좌표로 이동','각 유닛을 녹음 위치 쪽으로 1칸 이동','everyone')],
    scribeType:[block('hit','fixedDamage',1,'target',{amountExpr:multiply({type:'stat',stat:'activeKeywordKinds'},2)})],
    scribeCut:[special('hit','undoMove','이번 라운드 이동 되돌리기','이번 라운드 이동의 출발점으로 되돌림'),block('hit','nextSlow',3)],
    scribeOver:[special('use','tangleTape','테이프 엉킴','녹음 이후 받은 피해 50 이상 · 이번 위력 −50%','self')],
    censusLine:[seal()],
    censusWeight:[special('hit','cardSurcharge','카드 비용 증가','다음 라운드 카드의 정신력 비용 · 활성 봉인 하나당 +2','target',{perSeal:2})],
    censusBlank:[seal(true)],
    censusCross:[seal()],
    pitKnife:[tile('canvas','적중 대상의 칸에 2라운드 동안 물감 캔버스 설치')],
    pitBucket:[special('hit','inkDominant','최다 보유 색 획득','대상이 가장 많이 지닌 색 +4','target',{ink:4}),block('hit','push',1)],
    pitTwotone:[
      block('hit','fixedDamage',1,'target',{hitIndex:1,amountExpr:{type:'math',op:'min',terms:[number(12),
        multiply({type:'math',op:'floorDivide',terms:[{type:'stat',stat:'selfMagentaInk'},number(10)]},2)]}}),
      special('hit','inkBleed','시안 비례 출혈 부여','시안 10당 출혈 위력 1 · 최대 5 · 횟수 최소 2','target',{hitIndex:2})
    ],
    pitApron:[block('use','healthCost',15,'self'),special('use','inkLowest','최소 보유 색 획득','보유량이 가장 낮은 색 두 종류에 각각 +10','self',condition('healthPaid',1,{ink:10}))],
    pitMasterpieceWarmup:[special('decide','warmup','미완의 걸작 예열','이번 턴 예열 · 체력 피해 60을 받으면 저지 · 다음 턴 궁극기','self')],
    pitMasterpiece:[
      special('use','masterpieceWindow','전장 도포 상태 시작','이번 라운드에 승객이 회복할 체력의 일부를 예술가가 회복','self'),
      liveShield('use','allEnemies'),
      block('use','piercingFixedDamage',1,'allEnemies',{amountExpr:{type:'stat',stat:'masterpieceCyanDamage'}}),
      block('use','drain',1,'allEnemies',{amountExpr:{type:'stat',stat:'masterpieceBlackDamage'},directMind:true}),
      special('use','inkCostMark','최고 비용 카드에 표식','다음 라운드 손패의 최고 비용 카드 정신력 비용 2배','allEnemies'),
      special('use','terrain','지형 설치','승객의 칸에 2라운드 동안 물감 캔버스 설치','allEnemies',{terrain:'canvas',rounds:2}),
      special('use','masterpieceSpend','주색 소모','발동 후 가장 많이 모은 색의 안료 15 소모','self')
    ],
    pitDrag:[tile('corrosion','이동 전 칸에 2라운드 동안 부식 지대 설치'),block('hit','pull',1),
      tile('corrosion','이동 후 칸에 2라운드 동안 부식 지대 설치'),solvent(1)],
    pitSpray:[special('hit','satiety','포만감 증가','보호막이 있으면 포만감 +1','target',condition('shielded',1,{satiety:1})),
      liveShield('hit'),solvent(2)],
    pitSwallow:perHit([block('hit','pull',1),special('hit','absorb','보호막·강화·잔해 흡수','보호막 → 강화 → 주변 잔해 순서 · 성공 시 포만감 +1')]),
    pitWave:[special('hit','removeBuffs','강화 제거 및 종류 수 기록','제거한 강화 한 종류당 포만감 +1'),
      block('hit','fixedDamage',1,'target',{amountExpr:multiply({type:'stat',stat:'removedBuffKinds'},4)})],
    pitReflux:[
      special('hit','markReflux','역류 조건 확인','용해 1 이하인 대상에게 적중하면 역류'),
      special('end','refluxWindow','빗나감 및 역류 확인','적중이 없거나 역류 조건을 충족하면 다음 라운드 경직','self'),
      block('end','stack',3,'self',condition('refluxActive',1,{tag:'용해'}))
    ],
    pitPowerCut:[special('use','elevatorCut','승강기 차단','이번 라운드 동력 충전 중지','self')],
    railBlock:[block('hit','nextSlow',2),special('hit','moveShieldGuard','방패병 이동','방패병을 대상 쪽으로 1칸 전진')],
    railReturn:[block('hit','push',2),block('wall','fixedDamage',6),special('hit','railAim','조준선 사격 보정 예약','밀려난 대상이 조준선에 들어오면 사격 위력 +4','target',{aim:4})],
    railBash:[block('hit','push',1),block('wall','fixedDamage',5),special('hit','railAim','조준선 사격 보정 예약','밀려난 대상이 조준선에 들어오면 사격 위력 +6','target',{aim:6})],
    railSignal:[special('use','signal','추가 행동 지시','방패병과 저격수에게 즉시 추가 행동 지시','self')],
    railWall:[shield('use',18,18,'self',1,'replace'),special('use','wideWall','진형 방벽 확대','이번 라운드 진형 방벽 범위 2칸','self')],
    railScope:[special('use','scope','조준선 및 표적 설정','대상을 다음 라운드 최우선 표적으로 지정 · 해당 줄에 조준선')],
    railPierce:[special('use','aimedShot','조준선 사격','조준선 위 대상에게 위력 보정 및 2타 적용')],
    judgeRead:[special('use','judgmentStrike','표식 대상 타격 위력 보정','죄인의 표식 대상에게 타격 위력 +4','self',{markedPower:4}),
      special('hit','judgeDebuffs','무작위 상태 이상 부여','무작위 1종 · 죄인의 표식 대상은 2종','target',{count:1,markedBonus:1})],
    judgeAxe:[special('use','judgmentStrike','위력 감소 무시 및 홀수 여파','위력 감소 무시 · 주사위 눈 합이 홀수면 인접 대상에 여파','self',
      {ignorePowerLoss:true,oddSplash:true})],
    judgeScales:[special('use','judgmentStrike','표식 대상 고정 피해 적용','죄인의 표식 대상에게 타격 피해의 절반을 고정 피해로 적용','self',{markedFixedHalf:true}),
      special('hit','judgeScales','상태 이상 복사 및 여파','2×2 범위에 여파 · 상태 이상 한 종류 복사')],
    judgeNail:[special('use','judgmentStrike','고정 피해 및 표식 대상 보호막 제거','고정 피해 · 죄인의 표식 대상은 타격 전 보호막 제거','self',
      {fixed:true,stripMarked:true}),special('hit','judgeDebuffs','무작위 상태 이상 부여','무작위 상태 이상 2종','target',{count:2}),
      block('hit','nextSlow',2,'target',condition('judgmentMarked',1))],
    judgeVerdict:[special('use','judgmentStrike','상태 이상 비례 위력 및 홀수 여파','상태 이상 종류당 타격 위력 +3 · 최대 +12 · 홀수라면 인접 여파 · 표식 대상 추가 피해','self',
      {perDebuff:3,powerCap:12,oddSplash:true,markedExtraHalf:true})],
    collectReceipt:[special('hit','sharedDebt','인접 아군과 미수금 분배','미수금 4 이상이고 인접한 아군이 있으면 각각 미수금 +1 · 그 외에는 대상에게 +2')],
    collectAbacus:[addStack('hit','미수금',1,'allEnemies',{stackCap:5}),block('hit','drain',3)],
    collectOverdue:[special('hit','collectorSeal','최고 기대 위력 카드 봉인','미수금 3 이상인 대상 · 다음 라운드에 기대 위력이 가장 높은 공격 카드 한 장 봉인','target',condition('stack',3,{conditionStackTag:'미수금'}))],
    collectCollateral:[{...shield('use',12,12,'self',1,'replace'),shieldKey:'collectorCollateral'}],
    collectLump:[block('hit','fixedDamage',1,'target',{amountExpr:multiply(stackValue('미수금','target'),5)}),
      block('hit','consume',1,'target',{tag:'미수금',consumeAmount:'all'}),block('hit','heal',10,'self')],
    blissBless:[block('use','heal',20,'target',{directRestore:true}),shield('use',15,30,'target'),special('use','controlledPower','세뇌 행동 강화','대상의 세뇌 행동 위력 +3','target',{power:3})],
    blissPalm:[block('hit','stripShield',10,'target',{notifyShieldBreak:true}),shield('hit',10,30)],
    blissHug:[block('use','power',5,'target',condition('shielded',1)),{...liveShield('hit'),notifyShieldBreak:true}],
    blissWhisper:[special('use','brightLight','황홀한 빛 부여','세뇌 면역을 확인하고 황홀한 빛 +1 · 5에서 세뇌','allEnemies')],
    blissSun:[block('use','heal',1,'self',{amountExpr:multiply({type:'stat',stat:'controlledPassengers'},15),directRestore:true})],
    blissVerdict:[block('hit','drain',18),block('hit','fixedDamage',25,'target',{amountMode:'percent',ratioBasis:'hpMax'})],
    blissCondemn:[{...liveShield('hit'),notifyShieldBreak:true},block('hit','drain',15)],
    blissCrush:[block('hit','fixedDamage',15,'target',{amountMode:'percent',ratioBasis:'hpCurrent',hitIndex:1}),
      block('hit','fixedDamage',15,'target',{amountMode:'percent',ratioBasis:'hpCurrent',hitIndex:2})],
    blissHymn:[block('hit','drain',20),block('hit','nextSlow',2)],
    blissRush:[block('hit','drain',8),shield('hit',10,30)],
    blissWall:[shield('hit',18,30),block('hit','heal',12,'self',{directRestore:true})],
    blissCall:[block('hit','pull',1)],
    stopEye:[special('use','confessionMark','고백의 시선 표식','정신력이 가장 낮은 승객에게 고백의 시선 지정')],
    stopHand:[special('use','pardonCleanse','표식 확인 및 정화','최근 표식 · 인접 · 이번 라운드 공격하지 않은 승객의 약화와 지속 피해 정화'),
      block('use','heal',15,'target',condition('pardonEligible',1)),
      block('use','mind',10,'target',condition('pardonEligible',1)),
      addStack('use','죄 사함의 광배',1,'target',condition('pardonEligible',1))],
    stopSilence:[special('use','sanctuaryRoll','정신 피해 주사위 판정','주변 2칸 · 대상별 2d6+4 정신 피해 · 성역 위 피해 −1','allEnemies'),
      addStack('use','죄책감',1,'allEnemies',{stackCap:3,condition:'sanctuaryDamaged'})],
    stopTeleport:[special('use','farthestTeleport','가장 먼 빈 칸으로 이동','승객들과의 최소 거리가 가장 큰 빈 칸으로 순간이동','self'),shield('use',12,999)],
    stopRattle:[special('use','peaceOpen','평화 해소 기회 개방','평화 해소 기회를 엶','self'),shield('use',10,999,'allEnemies',2),
      block('use','remove',1,'allEnemies',{tag:'죄책감'})],
    survivalQuiet:[block('end','drain',6,'allEnemies',condition('survivalPhaseOne',1,{directMind:true}))],
    survivalWave:[block('end','damage',18,'allEnemies',{countsAsAttack:true})],
    paperPressure:[special('turnStart','tearHand','손패 카드 파괴','2라운드부터 승객마다 손패 한 장 파괴 · 저지불가 카드 우선','allEnemies')]

  };
})();
