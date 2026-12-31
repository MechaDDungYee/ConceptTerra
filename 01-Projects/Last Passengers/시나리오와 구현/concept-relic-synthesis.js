/*
 * 라스트 패신저 — 개념물 합성 공방 v2
 *
 * 독립 실행 가능한 카탈로그(재료 29 · 1차 완성 9 · 2중 조합 2 · 비밀 1 · 종이 3 · 단독 10 = 54종)와
 * 합성(조합) 엔진, 전투 훅 리졸버를 담은 모듈이다.
 * 브라우저에서는 globalThis.ConceptRelicSynthesis, Node에서는 require()로 쓴다.
 *
 * 등급 정본: 소문 → 괴담 → 전설
 *  - 재료 개념 도구: 소문 14조각 / 괴담 21조각
 *  - 2재료 조합: 괴담 · 8조각 / 3재료 조합: 괴담 · 10조각 / 4재료 조합: 전설 · 12조각
 *  - 2중 조합(2차 합성, tier: 2): 전설 · 14조각 (1차 완성 도구 + 재료 도구)
 *  - 조합은 재료 2~4개의 순서 무관 매칭이며, 실패 시 아무것도 소모하지 않는다(원자적 실패).
 *  - 완성 개념 도구는 1회 한정이며 이미 보유하고 있으면 다시 조합할 수 없다.
 *  - 단독 개념 도구 10종(소문 3 · 괴담 4 · 전설 3)은 조합 대상이 아니며(isCraftable: false),
 *    전투·필드에서 단독으로 획득한다(source: '단독 획득').
 *  - 별도 조합창(attemptManualSynthesis)은 플레이어가 직접 넣은 재료를 매칭한다. 오조합이면 투입 재료를
 *    소모하고 최고 등급에 따라 실패 부산물 종이(종이 조각·낡은 종이·종이) 1장을 준다(조합비 미차감).
 *    종이는 상점에서 sellPaperItem()으로 판매할 수 있다.
 *  - 비밀 조합식(〈누군가의 종이〉)은 getVisibleRecipes()·getShopRecipeScrolls()·
 *    unlockRandomAdventureRecipe()·getVisibleRecipeBook()(미발견 시) 어디에도 노출되지 않는다.
 *
 * 전역 규칙
 *  1. 재료 효과 계승·강화(inheritedEffects): 모든 완성 개념 도구(1차 9종 + 2중 2종)는 조합 재료 각각의
 *     효과를 빠짐없이 계승(inherited)하거나 상위 버전으로 강화(upgraded)해 effects에 '재료 계승' 효과로 갖는다.
 *     validateCatalog()가 레시피 재료 ID와 inheritedEffects의 1:1 매핑을 전부 검사한다.
 *  2. 속도 감소 통일: 대상을 직접 순서로 미는 표현·필드를 쓰지 않고 `속도 -N (지속 턴)`으로만 표현한다.
 *     validateCatalog()가 직접 순서 밀기 금지 표현을 검사한다.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.ConceptRelicSynthesis = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  /* ------------------------------------------------------------------ *
   *  등급 · 규칙
   * ------------------------------------------------------------------ */

  const CONCEPT_GRADES = Object.freeze(['소문', '괴담', '전설']);

  const SYNTHESIS_RULES = Object.freeze({
    materialCostByGrade: Object.freeze({ '소문': 14, '괴담': 21 }),
    craftCostByRecipeSize: Object.freeze({ 2: 8, 3: 10, 4: 12 }),
    craftGradeByRecipeSize: Object.freeze({ 2: '괴담', 3: '괴담', 4: '전설' }),
    minRecipeSize: 2,
    maxRecipeSize: 4,
    expectedMaterialCount: 29,
    expectedCompletedCount: 9,
    expectedTier2Count: 2,
    expectedHiddenCount: 1,
    expectedPaperCount: 3,
    expectedStandaloneCount: 10,
    standaloneSource: '단독 획득',
    // 2중 조합(2차 합성)
    tier2CraftCost: 14,
    tier2Grade: '전설',
    tier2RecipeScrollPrice: 18,
    // 상점에서 미해금 일반 조합식서를 살 때의 가격 (등급별)
    recipeScrollPriceByGrade: Object.freeze({ '괴담': 8, '전설': 14 }),
    // 실패 부산물 종이 등급별 상점 판매가
    paperSellPriceByGrade: Object.freeze({ '소문': 4, '괴담': 8, '전설': 14 }),
    // 조합식 불일치(오조합) 시 투입 재료의 최고 등급 → 실패 부산물 종이
    paperFailureGradeOrder: Object.freeze(['소문', '괴담', '전설']),
    // 비밀 조합식: 종이 5장(조합비 0조각)
    hiddenRecipeItemId: 'blank-paper',
    hiddenRecipeCount: 5,
    hiddenFinalPowerBonusPercent: 100
  });

  // 완성 도구 효과 종류: 고유 지속 · 사용 · 위기 발동 · 주기 발동 · 재료 계승
  const COMPLETED_EFFECT_TYPES = Object.freeze(['고유 지속', '사용', '위기 발동', '주기 발동', '재료 계승']);
  const STANDALONE_EFFECT_TYPES = Object.freeze(['고유 지속', '사용', '위기 발동']);
  const INHERIT_MODES = Object.freeze(['inherited', 'upgraded']);
  // 전역 규칙 2: 대상을 직접 순서로 미는 표현·필드는 금지한다. 모든 지연은 `속도 -N (N턴)`으로만 표현한다.
  // (금지 문자열 자체가 소스 grep에 걸리지 않도록 유니코드 이스케이프와 결합으로 둔다.)
  const FORBIDDEN_ORDER_PUSH_PATTERNS = Object.freeze([
    '\ud589\ub3d9 \uc21c\uc11c', '\ub9e8 \ub4a4', '\ub4a4\ub85c \ubc00',
    'push' + 'TurnOrder', 'delay' + 'TurnOrder',
    'initiative' + 'ToLast', 'order' + 'PushedBack', 'push' + 'AttackerOrderBack', 'push' + 'Back'
  ]);

  // 전투 훅(트리거) 식별자와 한국어 시점 설명.
  const TRIGGER_LABELS = Object.freeze({
    afterHit: '피격 후',
    firstHitInBattle: '전투 첫 피격 시',
    use: '사용(전투당 1회)',
    attack: '공격 시',
    hitTaken: '피격 시',
    adjacentAllyHit: '인접 아군 피격 시',
    dodgeOrDefendSuccess: '회피·방어 성공 시',
    critTaken: '치명타 피격 시(라운드당 1회)',
    battleStart: '전투 시작 시',
    firstHit: '전투 첫 공격 적중 시',
    roundStart: '라운드 시작 시',
    roundEnd: '라운드 종료 시',
    cumulativeHealthLoss: '체력 10 이상 손실 누적 시',
    pushOrPull: '밀기·끌기 효과 적용 시',
    mindDamageTaken: '정신력 피해 시',
    debuffReceive: '디버프 적용 시(턴당 1회)',
    kill: '적 처치 시',
    forceMax: '강타 최대치 도달 시',
    allyHeal: '아군 회복 효과 적용 시',
    gainForce: '강타 중첩 2회 이상 획득 시',
    allyHit: '아군 피격 시',
    crit: '아군이 치명타를 띄울 때',
    lethal: '아군이 치명상을 입었을 때',
    death: '사망 피해를 받았을 때',
    consecutiveAttack: '같은 적을 연속 2회 공격 시',
    shieldBreak: '보호막이 깨졌을 때',
    healthPaidOrLost: '체력을 지불하거나 잃을 때',
    allyDowned: '장착자나 아군이 쓰러질 때',
    roundFirstAttack: '매 라운드 첫 공격 시',
    lowerHpRatioAllyHit: '체력 비율이 더 낮은 인접 아군 피격 시',
    healthLost: '체력 손실 시',
    debuffImmunityTriggered: '디버프 면역 발동 시',
    turnStart: '턴 시작 시',
    beforeTurnEnd: '턴 종료 선언 직전',
    passive: '상시 적용'
  });

  /* ------------------------------------------------------------------ *
   *  재료 개념 도구 25종 (전부 단독 고유 효과 보유)
   * ------------------------------------------------------------------ */

  function material(id, name, grade, description, effect) {
    return {
      id,
      name,
      kind: 'material',
      grade,
      cost: SYNTHESIS_RULES.materialCostByGrade[grade],
      recipe: null,
      target: null,
      description,
      effects: [effect]
    };
  }

  const MATERIALS = [
    material('red-paper', '빨간 색종이', '소문',
      '펼치면 작은 망토 접힌 자국이 남는다. 히어로의 빨간색에 마음이 먼저 움직인다.',
      { triggers: ['afterHit'], text: '피격 후 다음 공격 피해 +15%.', params: { nextAttackDamagePercent: 15 } }),

    material('motorcycle-helmet', '오토바이 헬멧', '소문',
      '맞아도 머리는 지킨다는 고집이 깃든 헬멧. 바이저 안쪽에 별이 그려져 있다.',
      { triggers: ['firstHitInBattle'], text: '전투 첫 피격 피해 -40%.', params: { damageReductionPercent: 40 } }),

    material('sentai-video', '전대물 비디오', '소문',
      '몇 번을 돌려도 마지막 합체 장면에서 손에 힘이 들어간다.',
      { triggers: ['use'], text: '사용(전투당 1회): 정신력 +6 & 이번 턴 치명타율 +15%.', params: { oncePerBattle: true, mind: 6, critRatePercent: 15, durationTurns: 1 } }),

    material('star-badge', '별 모양 뱃지', '괴담',
      '가슴에 다는 순간 등이 펴지는 뱃지. 뾰족한 별 하나가 떨어지지 않는다.',
      { triggers: ['attack'], text: '아군 2명 이상 생존 시 매 공격 추가 피해 +3.', params: { condition: 'alliesAlive >= 2', flatDamage: 3 } }),

    material('unbreakable-black-cloth', '찢어지지 않는 검은 천', '소문',
      '칼로 베어도 자국만 남는 거친 검은 천. 안쪽에 ‘불굴’이라 적혀 있다.',
      { triggers: ['hitTaken'], text: '체력 50% 이하일 때 받는 피해 -15%.', params: { condition: 'selfHpPercent <= 50', damageReductionPercent: 15 } }),

    material('loyalty-knot-cord', '의리의 매듭끈', '소문',
      '한 번 묶으면 풀리지 않는다는 약속의 끈.',
      { triggers: ['adjacentAllyHit'], text: '인접 아군이 피격되면 정신력 +2 회복.', params: { mindRecover: 2 } }),

    material('spirit-whistle', '기합의 호루라기', '괴담',
      '불면 가슴 안쪽에서 누가 대신 소리쳐 준다.',
      { triggers: ['use'], text: '사용(전투당 1회): 디버프 1개 해제 + 정신력 +10.', params: { oncePerBattle: true, cleanseDebuffs: 1, mind: 10 } }),

    material('one-wing-emblem', '한쪽 날개 표식', '소문',
      '마스크 한쪽 끝에 붙어 있던 작은 금속 날개.',
      { triggers: ['dodgeOrDefendSuccess'], text: '회피/방어 성공 시 다음 턴 감각 판정 유리.', params: { nextTurnSenseAdvantage: true } }),

    material('ivory-plate-shard', '미색 판금 조각', '소문',
      '가볍지만 턱과 광대를 단단히 받쳐 주는 미색 판.',
      { triggers: ['critTaken'], text: '라운드당 1회 치명타 피해의 30% 경감.', params: { oncePerRound: true, critDamageReductionPercent: 30 } }),

    material('black-undershirt-hem', '검은 속티 자락', '소문',
      '흰 재킷 안에 받쳐 입던 검은 천.',
      { triggers: ['battleStart'], text: '전투 첫 라운드 속도 최상위(선제) + 이동 +1.', params: { firstRoundSpeedHighest: true, movement: 1 } }),

    material('dotted-wrapping-paper', '점선이 그어진 포장지', '소문',
      '뜯는 선을 따라 구멍이 나 있다. 만지면 선이 살짝 벌어진다.',
      { triggers: ['firstHit'], text: '첫 공격 적중 시 대상 방어 1턴 -15%.', params: { targetDefensePercent: -15, durationTurns: 1 } }),

    material('folded-blade-shard', '접힌 칼날 조각', '소문',
      '몸을 숙이면 안으로 접히는 사냥개의 등 칼날.',
      { triggers: ['attack'], text: '체력 50% 이하 적에게 피해 +15%.', params: { condition: 'targetHpPercent <= 50', damagePercent: 15 } }),

    material('white-wall-dust', '흰 벽 가루', '소문',
      '부수면 다시 닫히는 벽에서 떨어진 흰 가루. 쥐면 도로 벽이 된다.',
      { triggers: ['battleStart'], text: '전투 시작 시 보호막 6, 깨질 때 적 명중 감소.', params: { shield: 6, onBreak: { attackerAccuracyDown: true } } }),

    material('rewound-thread-spool', '되감긴 실타래', '소문',
      '감으면 왔던 길이 다시 돌아온다.',
      { triggers: ['roundStart'], text: '매 2라운드 시작 시 직전 턴 소모 보호막의 25% 복구.', params: { everyRounds: 2, restorePercentOfShieldSpentLastTurn: 25 } }),

    material('maze-entrance-sign', '미로 입구 표지판', '괴담',
      '어느 쪽을 가리켜도 ‘입구’. 문은 이미 사라졌다.',
      { triggers: ['use'], text: '사용(전투당 1회): 적 1명의 다음 타겟팅/어그로 혼란 부여.', params: { oncePerBattle: true, confuseTargeting: 1 } }),

    material('wet-bell-weight', '물에 젖은 종의 추', '소문',
      '물이 들면 무거워지고, 말라도 종소리는 남는다.',
      { triggers: ['cumulativeHealthLoss'], text: '체력 10 이상 손실 누적 시 다음 공격 고정 피해 +5.', params: { threshold: 10, nextAttackFlatDamage: 5 } }),

    material('empty-coffin-nail', '빈 관 나무못', '소문',
      '관 뚜껑을 두 번 못 박았던 못. 뽑아도 구멍은 남는다.',
      { triggers: ['attack'], text: '적에게 피해를 줄 때 보호막 상대로 +35%.', params: { condition: 'targetHasShield', damagePercent: 35 } }),

    material('salvage-rope', '인양의 밧줄', '소문',
      '관을 끌어올리던 밧줄. 손을 대면 아직 미끄럽다.',
      { triggers: ['pushOrPull'], text: '밀기·끌기 효과 적용 시 추가 피해 +4.', params: { flatDamage: 4 } }),

    material('black-leather-cover', '검은 가죽 표지', '소문',
      '제목을 적을 자리만 움푹 꺼져 있는 검은 가죽.',
      { triggers: ['mindDamageTaken'], text: '정신력 피해 -20%.', params: { reductionPercent: 20 } }),

    material('erased-name-line', '이름이 지워진 줄', '소문',
      '읽으려 하는 순간 한 겹 얇아지는 종이 줄.',
      { triggers: ['debuffReceive'], text: '턴당 1회 적의 디버프 1개 저항.', params: { oncePerTurn: true, resist: 1 } }),

    material('heavy-blank-space', '무게가 남은 빈칸', '소문',
      '이름이 빠진 자리. 아무것도 없는데 손이 무겁다.',
      { triggers: ['use'], text: '사용(전투당 1회): 자신 정신력 +6 & 다음 피격 반감.', params: { oncePerBattle: true, mind: 6, nextHitHalved: true } }),

    material('dec31-calendar-page', '12월 31일 달력 쪽', '괴담',
      '그 날짜만 유독 손때로 닳은 달력 한 장.',
      { triggers: ['roundStart'], text: '3라운드마다 1턴간 모든 스킬 재사용 대기 -1.', params: { everyRounds: 3, cooldownReduction: 1, durationTurns: 1 } }),

    material('bone-high-hat', '뼈 장식 높은 모자', '소문',
      '뼈와 치아를 닮은 장식이 둘린 모자. 안쪽에도 입이 있다.',
      { triggers: ['kill'], text: '적 처치 시 체력 5 회복.', params: { heal: 5 } }),

    material('dark-red-tablecloth', '검붉은 식탁보', '소문',
      '식사 예절이 자수로 박힌 검붉은 천.',
      { triggers: ['allyHeal'], text: '아군 회복 효과 적용 시 +3 추가 회복.', params: { bonusHeal: 3 } }),

    material('silver-cutlery', '은빛 나이프와 포크', '괴담',
      '섭취와 분배를 위한 개념 식기.',
      { triggers: ['gainForce'], text: '`강타` 중첩 2회 이상 획득 시 고정 피해 +3.', params: { condition: 'forceStacksGained >= 2', flatDamage: 3 } }),

    material('spear-tip-shard', '창날 파편', '소문',
      '심해에서 부러진 창끝의 조각. 아직 물속의 것을 찌르려 든다.',
      { triggers: ['attack'], text: '보호막이 있는 적 공격 시 피해 +25%.', params: { condition: 'targetHasShield', damagePercent: 25 } }),

    material('deep-sea-water', '심해수', '소문',
      '빛이 닿지 않는 깊이에서 길어 올린 물. 닿은 것은 오래 젖어 있다. `젖은 성냥갑` 불발 트리거와 시너지를 낸다.',
      { triggers: ['attack'], text: '피격된 적에게 1턴간 `침식`(받는 피해 +10%)을 부여한다.', params: { applyStatus: { name: '침식', turns: 1, damageTakenPercent: 10 }, synergyWith: 'wet-matchbox-misfire' } }),

    material('broken-keel', '깨진 용골', '소문',
      '배의 척추를 이루던 뼈가 부러져 나온 조각. 한 번 부러진 배는 다시 뜨지 못한다.',
      { triggers: ['crit', 'shieldBreak'], text: '라운드당 1회, 적에게 치명타나 보호막 파괴를 일으키면 추가 고정 피해 +6.', params: { oncePerRound: true, flatDamage: 6 } }),

    material('unbreakable-faith-rod', '부러지지 않는 신념(봉)', '괴담',
      '휘어질지언정 꺾이지 않는 봉. 쥔 자가 반쯤 가라앉아도 손을 놓지 않는다.',
      { triggers: ['hitTaken', 'attack'], text: '체력 50% 이하일 때 방어력·상태이상 저항 +25%, 공격 시 대상의 `방어 강화` 무시.', params: { condition: 'selfHpPercent <= 50', defensePercent: 25, statusResistPercent: 25, ignoreTargetDefenseUp: true } })
  ];

  /* ------------------------------------------------------------------ *
   *  완성 개념 도구 8종 (전부 고유 효과)
   * ------------------------------------------------------------------ */

  // 재료 도구 1종의 효과를 계승(inherited)하거나 상위 버전으로 강화(upgraded)한 항목을 만든다.
  // effect는 완성 도구의 effects에 '재료 계승' 종류로 붙고, meta는 inheritedEffects에 1:1로 남는다.
  function inherit(materialId, mode, summary, triggers, params) {
    const mat = MATERIALS.find(m => m.id === materialId);
    if (!mat) throw new Error(`알 수 없는 재료 개념 도구입니다: ${materialId}`);
    return {
      effect: {
        type: '재료 계승',
        name: `${mode === 'upgraded' ? '강화' : '계승'} · ${mat.name}`,
        materialId,
        mode,
        triggers,
        text: summary,
        params
      },
      meta: { materialId, materialName: mat.name, mode, summary }
    };
  }

  function completed(id, name, grade, target, recipe, description, coreEffects, inherited = []) {
    return {
      id,
      name,
      kind: 'complete',
      grade,
      cost: SYNTHESIS_RULES.craftCostByRecipeSize[recipe.length],
      recipe: [...recipe],
      target,
      description,
      effects: [...coreEffects, ...inherited.map(entry => entry.effect)],
      inheritedEffects: inherited.map(entry => ({ ...entry.meta }))
    };
  }

  const COMPLETED_TOOLS = [
    completed('best-hero-figure', '최고의 히어로 피규어', '전설', '히어로 레드',
      ['red-paper', 'motorcycle-helmet', 'sentai-video', 'star-badge'],
      '빨간 색종이·헬멧·비디오·뱃지가 볼트와 너트처럼 맞물려 얼굴을 가린 레드 슈트의 피규어로 굳는다. 등에는 작은 망토, 가슴에는 별. ‘뚫린 하늘’을 향하는 열혈과 합체의 이미지를 담았다.',
      [
        {
          type: '고유 지속',
          name: '변신 합체: 피날레',
          triggers: ['allyHit', 'crit'],
          text: '아군이 피격되거나 치명타를 띄울 때마다 `열혈` +1(최대 5). 5중첩에 도달하면 즉시 추가 행동 1회 + 아군 전원 보호막 12 + 피해 +25% + 다음 공격이 〈최종 합체 일격〉(보호막 무시 · 확정 치명타 · 피해 2배 · 화상 4)으로 발동한다.',
          params: {
            stack: '열혈',
            maxStacks: 5,
            stacksPerEvent: 1,
            onMaxStacks: {
              extraActions: 1,
              partyShield: 12,
              partyDamagePercent: 25,
              nextAttack: { name: '〈최종 합체 일격〉', ignoreShield: true, guaranteedCrit: true, damageMultiplier: 2, burn: 4 }
            }
          }
        },
        {
          type: '위기 발동',
          name: '주인공 보정',
          triggers: ['lethal'],
          text: '전투당 1회, 아군 누군가가 치명상을 입으면 체력 1로 버티고 즉시 `열혈`을 최대치(5)까지 충전하며 다음 1턴 동안 피해 면역을 얻는다.',
          params: { oncePerBattle: true, surviveAtHp: 1, fillStacks: 5, immunityTurns: 1 }
        }
      ],
      [
        inherit('red-paper', 'upgraded', '피격 후 다음 공격 피해 +20%.', ['afterHit'], { nextAttackDamagePercent: 20 }),
        inherit('motorcycle-helmet', 'upgraded', '전투 첫 피격 피해 -50%.', ['firstHitInBattle'], { damageReductionPercent: 50 }),
        inherit('sentai-video', 'upgraded', '사용(전투당 1회): 정신력 +10 & 이번 턴 치명타율 +25%.', ['use'], { oncePerBattle: true, mind: 10, critRatePercent: 25, durationTurns: 1 }),
        inherit('star-badge', 'upgraded', '아군 2명 이상 생존 시 매 공격 추가 피해 +5.', ['attack'], { condition: 'alliesAlive >= 2', flatDamage: 5 })
      ]),

    completed('unyielding-black-shorts', '불굴의 검은 반바지', '괴담', '사나이 42',
      ['unbreakable-black-cloth', 'loyalty-knot-cord', 'spirit-whistle'],
      '천·매듭끈·호루라기가 한 벌의 검은 반바지로. 쓰러져도 다시 일어서는 불굴과 약속, 기합의 이미지.',
      [
        {
          type: '고유 지속',
          name: '부러지지 않는 허리',
          triggers: ['death'],
          text: '전투당 1회, 사망 피해를 받으면 체력 1로 생존하고 보호막 14와 정신력 +8을 얻는다.',
          params: { oncePerBattle: true, surviveAtHp: 1, shield: 14, mind: 8 }
        },
        {
          type: '사용',
          name: '기합!',
          triggers: ['use'],
          text: '전투당 1회, 이번 라운드 아군 전체 공격 1회를 대신 맞고, 받은 피해의 50%만큼 다음 공격에 고정 추가 피해를 더한다.',
          params: { oncePerBattle: true, redirectPartyAttacksThisRound: true, fixedBonusPercentOfDamageTaken: 50 }
        }
      ],
      [
        inherit('unbreakable-black-cloth', 'upgraded', '체력 50% 이하일 때 받는 피해 -25%.', ['hitTaken'], { condition: 'selfHpPercent <= 50', damageReductionPercent: 25 }),
        inherit('loyalty-knot-cord', 'upgraded', '인접 아군 피격 시 정신력 +4 회복.', ['adjacentAllyHit'], { mindRecover: 4 }),
        inherit('spirit-whistle', 'upgraded', '`기합!` 발동 시 디버프 1개 해제 + 정신력 +12를 함께 적용.', ['use'], { oncePerBattle: true, cleanseDebuffs: 1, mind: 12 })
      ]),

    completed('ivory-mechanical-mask', '미색 기계식 마스크', '괴담', '이준영',
      ['one-wing-emblem', 'ivory-plate-shard', 'black-undershirt-hem'],
      '코·입·턱·광대를 덮는 미색 마스크에 한쪽 날개 표식. 초회복을 닮아 라운드가 끝날 때마다 조금씩 몸을 되돌린다.',
      [
        {
          type: '고유 지속',
          name: '초회복 가동',
          triggers: ['roundEnd'],
          text: '라운드 종료 시 잃은 체력의 25%를 자동 회복한다(최대 8). 그리고 `과열` +1.',
          params: { stack: '과열', healPercentOfMissingHp: 25, maxHeal: 8, heatPerRoundEnd: 1 }
        },
        {
          type: '사용',
          name: '봉합',
          triggers: ['use'],
          text: '전투당 1회, `과열`을 전부 소모해 중첩당 체력 4 회복 + 디버프 1개 제거.',
          params: { oncePerBattle: true, heatSpent: 'all', healPerHeat: 4, cleanseDebuffs: 1 }
        }
      ],
      [
        inherit('one-wing-emblem', 'upgraded', '회피/방어 성공 시 다음 턴 감각 판정 유리 + `과열` +1.', ['dodgeOrDefendSuccess'], { nextTurnSenseAdvantage: true, heat: 1 }),
        inherit('ivory-plate-shard', 'upgraded', '라운드당 1회 치명타 피해의 40% 경감.', ['critTaken'], { oncePerRound: true, critDamageReductionPercent: 40 }),
        inherit('black-undershirt-hem', 'inherited', '전투 첫 라운드 속도 최상위(선제) + 이동 +1.', ['battleStart'], { firstRoundSpeedHighest: true, movement: 1 })
      ]),

    completed('perforation-hound-fang', '절취선 사냥개의 이빨', '괴담', '절취선 사냥개',
      ['dotted-wrapping-paper', 'folded-blade-shard'],
      '점선 포장지와 접힌 칼날이 맞물려 송곳니로. ‘떼어낼 수 있도록 미리 그어 둔 선’의 잔향.',
      [
        {
          type: '고유 지속',
          name: '미리 그어 둔 선',
          triggers: ['attack', 'consecutiveAttack'],
          text: '같은 적을 연속 2회 공격하면 `절취선`을 각인한다(받는 피해 +20%). 체력 15% 이하인 일반 적만 즉시 처형하고 정신력 +4를 얻는다. 강적·보스·전설 적에게는 처형이 발동하지 않으며, 대신 `절취선` 고정 추가 피해 +10%를 더한다.',
          params: {
            stack: '절취선',
            consecutiveHitsRequired: 2,
            markDamagePercent: 20,
            executeThresholdPercent: 15,
            executableTiers: ['일반'],
            protectedTiers: ['강적', '보스', '전설'],
            executeMind: 4,
            protectedTierFixedBonusPercent: 10
          }
        }
      ],
      [
        inherit('dotted-wrapping-paper', 'upgraded', '첫 공격 적중 시 대상 방어 1턴 -20%.', ['firstHit'], { targetDefensePercent: -20, durationTurns: 1 }),
        inherit('folded-blade-shard', 'upgraded', '체력 50% 이하 적에게 피해 +25%.', ['attack'], { condition: 'targetHpPercent <= 50', damagePercent: 25 })
      ]),

    completed('white-maze-thread', '흰색 미로의 실타래', '괴담', '흰색 미로',
      ['white-wall-dust', 'rewound-thread-spool', 'maze-entrance-sign'],
      '가루·실타래·표지판이 한 올의 흰 실로 엉킨다. 눈을 뜨면 다시 같은 복도에 서는 ‘되감김’을 등에 두른다.',
      [
        {
          type: '고유 지속',
          name: '되감기',
          triggers: ['roundStart', 'shieldBreak'],
          text: '라운드 시작 시 직전 라운드 시작 보호막의 50%를 재생한다. 보호막이 깨지면 공격자 명중 감소 + 공격자 속도 -3 (1턴) + 피해 감소 디버프를 부여한다.',
          params: { restorePercentOfLastRoundStartShield: 50, onShieldBreak: { attackerAccuracyDown: true, attackerSpeedDelta: -3, speedDownTurns: 1, debuff: '피해 감소' } }
        },
        {
          type: '사용',
          name: '길 잃기',
          triggers: ['use'],
          text: '전투당 1회, 적 1명의 강화/버프 1개를 무효화하고 정신력 +6을 얻는다. 대상에게 다음 타겟팅/어그로 혼란을 부여한다.',
          params: { oncePerBattle: true, nullifyBuff: 1, mind: 6, confuseTargetingNextTurn: true }
        }
      ],
      [
        inherit('white-wall-dust', 'upgraded', '전투 시작 시 보호막 8, 깨질 때 적 명중 감소 + 공격자 속도 -3 (1턴) + 피해 감소.', ['battleStart', 'shieldBreak'], { shield: 8, onBreak: { attackerAccuracyDown: true, attackerSpeedDelta: -3, speedDownTurns: 1, debuff: '피해 감소' } }),
        inherit('rewound-thread-spool', 'upgraded', '라운드 시작 보호막 재생 50%.', ['roundStart'], { everyRounds: 2, restorePercentOfShieldSpentLastTurn: 50 }),
        inherit('maze-entrance-sign', 'upgraded', '`길 잃기` 발동 시 버프 1개 무효화 + 정신력 +6 + 대상 다음 타겟팅/어그로 혼란 부여.', ['use'], { oncePerBattle: true, nullifyBuff: 1, mind: 6, confuseTargetingNextTurn: true })
      ]),

    completed('empty-coffin-bell', '빈 관을 끄는 종', '괴담', '빈 관을 끄는 것',
      ['wet-bell-weight', 'empty-coffin-nail', 'salvage-rope'],
      '추·못·밧줄이 녹슨 청동 종으로. 종이 울리면 물이 밀려오고 빈 관이 스스로 끌려온다.',
      [
        {
          type: '고유 지속',
          name: '물이 차오른다',
          triggers: ['healthPaidOrLost', 'attack'],
          text: '체력을 지불하거나 잃을 때마다 `침수` +1(최대 4). 매 공격 시 중첩당 고정 추가 피해 +2.',
          params: { stack: '침수', maxStacks: 4, flatDamagePerStack: 2 }
        },
        {
          type: '사용',
          name: '만조의 종',
          triggers: ['use'],
          text: '전투당 1회, 체력 8을 지불해 `침수`를 즉시 4중첩으로 채우고 임시 보호막 18을 얻으며 적 전체 속도 -2 (1턴)을 부여한다.',
          params: { oncePerBattle: true, healthCost: 8, setStacks: 4, temporaryShield: 18, enemySpeedDownAll: true, enemySpeedDelta: -2, speedDownTurns: 1 }
        }
      ],
      [
        inherit('wet-bell-weight', 'upgraded', '체력 10 이상 손실 누적 시 다음 공격 고정 피해 +8.', ['cumulativeHealthLoss'], { threshold: 10, nextAttackFlatDamage: 8 }),
        inherit('empty-coffin-nail', 'upgraded', '보호막 상대 피해 +50%.', ['attack'], { condition: 'targetHasShield', damagePercent: 50 }),
        inherit('salvage-rope', 'upgraded', '밀기·끌기 효과 적용 시 추가 피해 +6.', ['pushOrPull'], { flatDamage: 6 })
      ]),

    completed('nameless-registry', '이름을 지운 호적부', '전설', '마모된 이름의 호적부',
      ['black-leather-cover', 'erased-name-line', 'heavy-blank-space', 'dec31-calendar-page'],
      '표지·줄·빈칸·달력 쪽이 한 권의 검은 장부로 묶인다. ‘이름은 지워지지만 지워진 자리의 무게는 남는다.’',
      [
        {
          type: '고유 지속',
          name: '빈칸의 무게',
          triggers: ['allyDowned'],
          text: '장착자나 아군이 쓰러질 때마다 남은 아군 전체의 피해 +12%, 받는 피해 -8%를 얻는다(최대 3중첩, 전투 끝까지).',
          params: { maxStacks: 3, partyDamagePercentPerStack: 12, partyDamageReductionPercentPerStack: 8, duration: 'battle' }
        },
        {
          type: '사용',
          name: '이름 소거',
          triggers: ['use'],
          text: '전투당 1회, 적 1명에게 2턴 동안 상태이상·강화 중첩 획득을 봉인하고 보호막 12를 얻는다. 사용 시 자신 정신력 +8을 얻고 다음 피격이 반감된다.',
          params: { oncePerBattle: true, sealStackGainTurns: 2, shield: 12, mind: 8, nextHitHalved: true }
        }
      ],
      [
        inherit('black-leather-cover', 'upgraded', '정신력 피해 -30%.', ['mindDamageTaken'], { reductionPercent: 30 }),
        inherit('erased-name-line', 'upgraded', '턴당 1회 적 디버프 1개 자동 저항 (보호막 유지 시 2개).', ['debuffReceive'], { oncePerTurn: true, resist: 1, resistWhileShielded: 2 }),
        inherit('heavy-blank-space', 'upgraded', '`이름 소거` 사용 시 자신 정신력 +8 & 다음 피격 반감 함께 적용.', ['use'], { oncePerBattle: true, mind: 8, nextHitHalved: true }),
        inherit('dec31-calendar-page', 'inherited', '3라운드마다 1턴간 모든 스킬 재사용 대기 -1.', ['roundStart'], { everyRounds: 3, cooldownReduction: 1, durationTurns: 1 })
      ]),

    completed('gourmet-table-setting', '미식가의 상차림', '괴담', '미식가',
      ['bone-high-hat', 'dark-red-tablecloth', 'silver-cutlery'],
      '모자·식탁보·식기가 한 상으로 차려진다. 값을 치르고, 대가를 먹고, 먹은 만큼 나눠 준다.',
      [
        {
          type: '고유 지속',
          name: '값을 치르고 먹다',
          triggers: ['kill', 'forceMax'],
          text: '적을 처치하거나 `강타`가 최대치에 도달하면 가장 많이 다친 아군 1명의 체력을 10 회복하고 정신력 +4를 얻는다.',
          params: { triggerEvents: ['kill', 'forceMax'], healWoundedAlly: 10, mind: 4 }
        },
        {
          type: '사용',
          name: '만찬 배분',
          triggers: ['use'],
          text: '전투당 1회, 체력 8을 지불해 아군 전체의 체력을 8 회복하고 이번 라운드 피해 +15%를 얻는다.',
          params: { oncePerBattle: true, healthCost: 8, partyHeal: 8, partyDamagePercentThisRound: 15 }
        }
      ],
      [
        inherit('bone-high-hat', 'upgraded', '적 처치 시 자신 체력 +8 회복.', ['kill'], { heal: 8 }),
        inherit('dark-red-tablecloth', 'upgraded', '아군 회복 효과 적용 시 +5 추가 회복.', ['allyHeal'], { bonusHeal: 5 }),
        inherit('silver-cutlery', 'upgraded', '`강타` 중첩 2회 이상 획득 시 고정 피해 +5.', ['gainForce'], { condition: 'forceStacksGained >= 2', flatDamage: 5 })
      ]),

    completed('drowned-blue-spear', '익사자들의 푸른 창', '전설', '익사자들의 군주',
      ['spear-tip-shard', 'deep-sea-water', 'broken-keel', 'unbreakable-faith-rod'],
      '부러진 창날·심해수·깨진 용골·꺾이지 않는 봉이 한 자루의 푸른 창으로 굳는다. 물에 잠긴 자들의 군주가 쥐던 창끝은 닿은 배의 용골을 부러뜨린다.',
      [
        {
          type: '고유 지속',
          name: '녹슬게 하는 심해',
          triggers: ['attack'],
          text: '장착자의 공격에 맞은 적은 `부식` +1(최대 4, 중첩당 방어 -10% · 보호막 획득량 -15%). `부식` 4중첩 즉시 〈용골 파괴〉: 보호막 전부 파쇄 + 최대 체력 12% 고정 피해(강적·보스 상한 24) + 대상 속도 -3 (1턴).',
          params: {
            stack: '부식',
            maxStacks: 4,
            perStack: { defensePercent: -10, shieldGainPercent: -15 },
            keelBreak: { shieldShatter: 'all', fixedDamagePercentOfMaxHp: 12, protectedTierCap: 24, protectedTiers: ['강적', '보스'], speedDelta: -3, speedDownTurns: 1, resetStacks: true }
          }
        },
        {
          type: '주기 발동',
          name: '슈퍼문의 조공',
          triggers: ['roundStart'],
          text: '매 4라운드 시작 시 모든 적의 현재 체력·보호막 중 25%를 침식한다(강적·보스는 보호막 우선 침식 + 피해 상한 24). 빼앗은 총량의 50%를 아군 전체 보호막으로 분배한다.',
          params: { everyRounds: 4, erodePercent: 25, protectedTierCap: 24, protectedTiers: ['강적', '보스'], shieldFirstForProtected: true, partyShieldSharePercent: 50 }
        },
        {
          type: '위기 발동',
          name: '가라앉지 않는 자',
          triggers: ['lethal'],
          text: '전투당 1회, `침수`·`부식` 걸린 적과의 전투 중 쓰러지면 다음 라운드까지 심해의 형상으로 남아 행동 1회 수행 후 퇴장한다.',
          params: { oncePerBattle: true, requiresEnemyStatus: ['침수', '부식'], actionsWhileForm: 1, remainsUntilNextRound: true }
        }
      ],
      [
        inherit('spear-tip-shard', 'upgraded', '보호막이 있는 적 공격 시 피해 +35%.', ['attack'], { condition: 'targetHasShield', damagePercent: 35 }),
        inherit('deep-sea-water', 'upgraded', '피격된 적에게 1턴간 `침식`(받는 피해 +15%)을 부여한다(`부식`과 중첩).', ['attack'], { applyStatus: { name: '침식', turns: 1, damageTakenPercent: 15 }, stacksWith: '부식' }),
        inherit('broken-keel', 'upgraded', '라운드당 1회, 치명타/보호막 파괴 시 추가 고정 피해 +10.', ['crit', 'shieldBreak'], { oncePerRound: true, flatDamage: 10 }),
        inherit('unbreakable-faith-rod', 'inherited', '체력 50% 이하일 때 방어력·상태이상 저항 +25%, 공격 시 대상 `방어 강화` 무시.', ['hitTaken', 'attack'], { condition: 'selfHpPercent <= 50', defensePercent: 25, statusResistPercent: 25, ignoreTargetDefenseUp: true })
      ])
  ];

  /* ------------------------------------------------------------------ *
   *  단독 개념 도구 10종 (소문 3 · 괴담 4 · 전설 3)
   *  조합 없이 바로 얻어 쓰는 롤/림컴 스타일 고유 효과 도구. isCraftable: false.
   * ------------------------------------------------------------------ */

  function standalone(id, name, grade, description, effects) {
    const triggers = [];
    for (const effect of effects) {
      for (const trigger of effect.triggers) {
        if (!triggers.includes(trigger)) triggers.push(trigger);
      }
    }
    return {
      id,
      name,
      kind: 'standalone',
      grade,
      cost: 0,
      recipe: null,
      target: null,
      isCraftable: false,
      source: SYNTHESIS_RULES.standaloneSource,
      description,
      effects,
      triggers
    };
  }

  const STANDALONE_TOOLS = [
    standalone('rusty-conductor-punch', '녹슨 검표원의 펀치', '소문',
      '종이 표를 한 번에 꽉 찍어 내던 낡은 펀치. 찍힌 자리는 그 턴을 건너뛴다.',
      [
        {
          type: '사용',
          name: '정차 검표',
          triggers: ['use'],
          text: '사용(전투당 1회): 적 1명의 다음 공격을 무효화하고, 그 적에게 `정차` 1턴(다음 공격 무효화 + 대상 속도 -4 (1턴))을 부여한다.',
          params: {
            oncePerBattle: true,
            nullifyNextAttack: 1,
            applyStatus: { name: '정차', turns: 1, speedDelta: -4, speedDownTurns: 1 }
          }
        }
      ]),

    standalone('wet-matchbox', '젖은 성냥갑', '소문',
      '눅눅해서 겨우 한 개비 붙는 성냥갑. 그래도 한 번은 불이 옮겨 붙는다.',
      [
        {
          type: '고유 지속',
          name: '한 개비의 불씨',
          triggers: ['roundFirstAttack'],
          text: '매 라운드 첫 공격 시 적에게 `화상` 1을 부여한다. 대상이 이미 `화상` 상태면 이번 공격 피해 +12%. 물·침수 상태일 때는 불발한다.',
          params: {
            oncePerRound: true,
            applyStatus: { name: '화상', stacks: 1 },
            bonusDamagePercentIfAlreadyBurning: 12,
            misfiresWhenWet: true
          }
        }
      ]),

    standalone('left-behind-umbrella', '남겨 둔 우산', '소문',
      '누군가 놓고 간 우산. 우산을 쓴 쪽보다 더 젖은 사람 쪽으로 살짝 기울어져 있다.',
      [
        {
          type: '고유 지속',
          name: '기울어진 우산',
          triggers: ['lowerHpRatioAllyHit'],
          text: '자신보다 체력 비율이 낮은 인접 아군이 피격될 때, 피해의 30%를 대신 맞고 다음 턴 자신의 방어/보호막 +4.',
          params: {
            requiresLowerHpRatioThanSelf: true,
            adjacentOnly: true,
            redirectDamagePercent: 30,
            nextTurnDefenseOrShield: 4
          }
        }
      ]),

    standalone('broken-clockwork-spring', '깨진 시계태엽', '괴담',
      '한 칸씩 걸렀다가 다시 세 칸을 뛰는 태엽. 박자가 어긋난 만큼 대가도 어긋난다.',
      [
        {
          type: '고유 지속',
          name: '어긋난 박자',
          triggers: ['roundStart'],
          text: '매 짝수 라운드 시작 시 행동 속도 +3 & 다음 스킬 코스트 -1. 단, 매 홀수 라운드에는 받는 피해 +10%.',
          params: {
            evenRound: { speed: 3, nextSkillCostReduction: 1 },
            oddRound: { damageTakenPercent: 10 }
          }
        }
      ]),

    standalone('bloody-receipt', '피 묻은 영수증', '괴담',
      '잃은 것을 하나하나 적어 두는 영수증. 끝에는 반드시 갚으라고 적혀 있다.',
      [
        {
          type: '고유 지속',
          name: '외상 장부',
          triggers: ['healthLost'],
          text: '전투 중 자신이 잃은 체력 5마다 `미수금` +1. 전투 종료 시 `미수금`만큼 조각(재화)을 추가 획득한다(최대 +12조각).',
          params: {
            stack: '미수금',
            hpLostPerStack: 5,
            rewardPiecesPerStack: 1,
            maxRewardPieces: 12
          }
        },
        {
          type: '사용',
          name: '청구 폭발',
          triggers: ['use'],
          text: '전투 중 사용(1회): `미수금`을 전량 소모해 중첩당 고정 피해 +3으로 터뜨린다.',
          params: { oncePerBattle: true, spendAllStacks: true, flatDamagePerStack: 3 }
        }
      ]),

    standalone('obang-charm', '오방색 부적', '괴담',
      '다섯 방위의 색을 고루 물들인 부적. 진도사의 옷고름에서 떨어져 나온 듯하다.',
      [
        {
          type: '고유 지속',
          name: '오방 수호',
          triggers: ['roundStart', 'debuffImmunityTriggered'],
          text: '라운드 시작 시 아군 1명에게 `오방` 버프(다음 디버프 1회 완전 면역)를 자동 부여한다. 면역이 터질 때마다 시전자 정신력 +5 회복 & 공격자 방어 -10%.',
          params: {
            grantBuff: { name: '오방', debuffImmunity: 1, targets: 1 },
            onImmunityTriggered: { mindRecover: 5, attackerDefensePercent: -10 }
          }
        }
      ]),

    standalone('mirror-stamp', '거울 속 도장', '괴담',
      '거울에 비친 동작을 그대로 찍어 내는 도장. 이름은 없고 자국만 남는다.',
      [
        {
          type: '사용',
          name: '복제 날인',
          triggers: ['use'],
          text: '전투당 1회, 사용으로 직전에 사용한 아군의 공격 스킬을 50% 위력으로 즉시 복제 발동한다(코스트 0, 연속 2턴 사용 불가).',
          params: {
            oncePerBattle: true,
            copyLastAllyAttackSkill: true,
            powerPercent: 50,
            cost: 0,
            forbidConsecutiveTurns: true
          }
        }
      ]),

    standalone('unstoppable-gear-heart', '멈추지 않는 톱니 심장', '전설',
      '피를 연료로 돌아가는 톱니 심장. 멈추지 않는 대신 몸을 태운다.',
      [
        {
          type: '고유 지속',
          name: '피로 도는 톱니',
          triggers: ['turnStart', 'kill'],
          text: '매 턴 시작 시 체력 4를 자동 지불하는 대신 모든 공격 피해 +30% · 치명타율 +20%. 처치 시 이번 턴 지불한 체력을 되돌려받고 정신력 +6 회복.',
          params: {
            hpCostPerTurn: 4,
            attackDamagePercent: 30,
            critRatePercent: 20,
            onKill: { refundTurnHpPaid: true, mindRecover: 6 }
          }
        }
      ]),

    standalone('master-of-empty-chair', '빈 의자의 주인', '전설',
      '아무도 앉지 않은 의자 하나가 식탁 전체의 힘을 키운다. 빈 자리가 곧 주인이다.',
      [
        {
          type: '고유 지속',
          name: '빈 의자의 몫',
          triggers: ['battleStart', 'roundStart'],
          text: '파티에 빈 슬롯이 1칸 있을 때마다 생존 아군 전체가 피해 +20% · 최대 체력 +10 · 라운드당 정신력 +3을 획득한다. 1인 단독 출격 시 매 라운드 행동 횟수 +1.',
          params: {
            perEmptySlot: { partyDamagePercent: 20, partyMaxHp: 10, partyMindPerRound: 3 },
            soloSortie: { extraActionsPerRound: 1 }
          }
        }
      ]),

    standalone('erased-last-stop', '지워진 마지막 정류장', '전설',
      '노선도 끝에서 지워진 정류장. 그 자리에서 라운드는 처음으로 되감긴다.',
      [
        {
          type: '사용',
          name: '라운드 되감기',
          triggers: ['beforeTurnEnd'],
          text: '전투당 1회, 턴 종료 선언 직전에 발동한다. 현재 라운드를 통째로 되감아(아군 체력·정신력·보호막·소모품·적 행동 전 상태 복구) 이번 라운드만 1회 재도전한다.',
          params: {
            oncePerBattle: true,
            rewindCurrentRound: true,
            restore: { allyHp: true, mind: true, shield: true, consumables: true, enemyStateBeforeAction: true },
            retryCurrentRound: 1
          }
        }
      ])
  ];

  /* ------------------------------------------------------------------ *
   *  실패 부산물 종이 3종 (상점 판매 가능)
   *  조합창에서 조합식이 틀렸을 때, 투입한 재료 중 최고 등급에 따라 1장이 나온다.
   *   - 소문 등급 → 종이 조각 (4조각) / 괴담 등급 → 낡은 종이 (8조각) / 전설 등급 → 종이 (14조각)
   * ------------------------------------------------------------------ */

  function paperItem(id, name, grade, sellPrice, description) {
    return {
      id,
      name,
      kind: 'paper',
      grade,
      cost: 0,
      sellPrice,
      recipe: null,
      target: null,
      source: '실패 부산물',
      description,
      effects: []
    };
  }

  const PAPER_ITEMS = [
    paperItem('paper-scrap', '종이 조각', '소문', 4,
      '조합식이 어긋나 뭉개진 종이 자락. 소문 등급 이하의 재료를 넣었다가 실패하면 나온다. 상점에 팔면 4조각.'),
    paperItem('worn-paper', '낡은 종이', '괴담', 8,
      '괴담 등급의 재료를 넣었다가 어긋나 나온 낡은 종이. 가장자리가 바랬다. 상점에 팔면 8조각.'),
    paperItem('blank-paper', '종이', '전설', 14,
      '전설 등급의 재료를 넣었다가 어긋나 나온 빈 종이. 아무것도 적혀 있지 않다. 상점에 팔면 14조각.')
  ];

  // 오조합 시 투입 재료의 최고 등급 → 지급할 종이 id
  const FAILURE_PAPER_BY_GRADE = Object.freeze({
    '소문': 'paper-scrap',
    '괴담': 'worn-paper',
    '전설': 'blank-paper'
  });

  const GRADE_RANK = Object.freeze({ '소문': 0, '괴담': 1, '전설': 2 });

  /* ------------------------------------------------------------------ *
   *  비밀 조합식 — 〈누군가의 종이〉 (완전 비밀)
   *  어느 목록·상점·모험 해금 풀에도 절대 노출되지 않는다.
   *  오직 플레이어가 조합창에 종이 5장을 직접 넣어 성공했을 때만 discoveredHiddenRecipes에 기록된다.
   * ------------------------------------------------------------------ */

  const SOMEONES_PAPER_RECIPE = Object.freeze([
    SYNTHESIS_RULES.hiddenRecipeItemId,
    SYNTHESIS_RULES.hiddenRecipeItemId,
    SYNTHESIS_RULES.hiddenRecipeItemId,
    SYNTHESIS_RULES.hiddenRecipeItemId,
    SYNTHESIS_RULES.hiddenRecipeItemId
  ]);
  const SOMEONES_PAPER_FINAL_POWER_BONUS_PERCENT = SYNTHESIS_RULES.hiddenFinalPowerBonusPercent;

  const HIDDEN_TOOLS = [
    {
      id: 'someones-paper',
      name: '누군가의 종이',
      kind: 'hidden',
      tier: 'hidden',
      isHidden: true,
      secret: true,
      grade: '전설',
      cost: 0,
      recipe: [...SOMEONES_PAPER_RECIPE],
      allowDuplicateRecipe: true,
      target: null,
      source: '비밀 조합',
      description: '빈 종이 다섯 장이 겹쳐져 한 사람의 종이가 된다. 종이 위에는 아무 이름도 없지만, 그것을 쥔 아군 모두가 더 강해진다.',
      effects: [
        {
          type: '고유 지속',
          name: '누군가의 최종 위력',
          triggers: ['passive'],
          text: '아군 모든 최종 위력 +100%.',
          params: { finalPowerBonusPercent: SOMEONES_PAPER_FINAL_POWER_BONUS_PERCENT }
        }
      ],
      inheritedEffects: []
    }
  ];

  /* ------------------------------------------------------------------ *
   *  2중 조합(2차 합성) 개념 도구 2종 (tier: 2 · 전설 · 14조각)
   *  1차 완성 도구(합성) + 1차 완성 도구(합성) + 재료 도구의 3재료 조합.
   *  재료 효과를 100% 계승(inherited)·강화(upgraded)한다(inheritedEffects 1:1 매핑).
   * ------------------------------------------------------------------ */

  // 2중 조합의 재료(1차 완성 도구 또는 재료 도구) 1종의 효과를 계승·강화한다.
  function inheritSource(sourceId, mode, summary, triggers, params) {
    const source = [...MATERIALS, ...COMPLETED_TOOLS].find(item => item.id === sourceId);
    if (!source) throw new Error(`알 수 없는 2중 조합 재료입니다: ${sourceId}`);
    return {
      effect: {
        type: '재료 계승',
        name: `${mode === 'upgraded' ? '강화' : '계승'} · ${source.name}`,
        materialId: sourceId,
        mode,
        triggers,
        text: summary,
        params
      },
      meta: { materialId: sourceId, materialName: source.name, mode, summary }
    };
  }

  function tier2(id, name, grade, target, recipe, description, coreEffects, inherited = []) {
    return {
      id,
      name,
      kind: 'complete',
      tier: 2,
      grade,
      cost: SYNTHESIS_RULES.tier2CraftCost,
      recipe: [...recipe],
      target,
      description,
      effects: [...coreEffects, ...inherited.map(entry => entry.effect)],
      inheritedEffects: inherited.map(entry => ({ ...entry.meta }))
    };
  }

  const TIER2_TOOLS = [
    tier2('endless-voyage-legend', '끝나지 않는 항해의 전설', '전설', '끝나지 않는 항해',
      ['drowned-blue-spear', 'empty-coffin-bell', 'rewound-thread-spool'],
      '익사자들의 푸른 창과 빈 관을 끄는 종, 되감긴 실타래가 한데 감겨 끝없이 돌아가는 항해가 된다. 배는 가라앉지 않고 종은 멈추지 않으며 물은 끝없이 차오른다.',
      [
        {
          type: '고유 지속',
          name: '끝나지 않는 항해',
          triggers: ['roundStart'],
          text: '매 2라운드 시작 시 적 전체에게 `부식` +1을 부여하고 적 전체 속도 -2 (1턴)을 적용한다. `부식`은 최대 4중첩이다.',
          params: {
            everyRounds: 2,
            applyStatusAllEnemies: { name: '부식', stacks: 1, maxStacks: 4 },
            corrosionDefensePercentPerStack: -10,
            corrosionShieldGainPercentPerStack: -15,
            enemySpeedDelta: -2,
            speedDownTurns: 1
          }
        },
        {
          type: '주기 발동',
          name: '〈끝나지 않는 조공〉',
          triggers: ['roundStart'],
          text: '매 4라운드 시작 시 모든 적의 현재 체력·보호막 중 30%를 침식한다(강적·보스는 보호막 우선 침식 + 피해 상한 30). 빼앗은 총량의 50%를 아군 전체 보호막으로 분배한다.',
          params: {
            everyRounds: 4,
            erodePercent: 30,
            protectedTierCap: 30,
            protectedTiers: ['강적', '보스'],
            shieldFirstForProtected: true,
            partyShieldSharePercent: 50
          }
        }
      ],
      [
        inheritSource('drowned-blue-spear', 'inherited', '`부식`·〈용골 파괴〉·`가라앉지 않는 자` 유지.', ['attack', 'roundStart', 'lethal'], { retains: ['부식', '용골 파괴', '가라앉지 않는 자'], sourceToolId: 'drowned-blue-spear' }),
        inheritSource('empty-coffin-bell', 'upgraded', '체력 손실 시 `침수` +1(최대 4), `만조의 종` 적 전체 속도 -3 (1턴).', ['healthPaidOrLost', 'attack', 'use'], { stack: '침수', maxStacks: 4, flatDamagePerStack: 2, tideOfBell: { enemySpeedDelta: -3, speedDownTurns: 1 } }),
        inheritSource('rewound-thread-spool', 'upgraded', '라운드 시작 시 직전 라운드 시작 보호막 60% 재생.', ['roundStart'], { restorePercentOfLastRoundStartShield: 60 })
      ]),

    tier2('nameless-hero-record', '이름 없는 영웅의 기록', '전설', '이름 없는 영웅',
      ['best-hero-figure', 'nameless-registry', 'dec31-calendar-page'],
      '최고의 히어로 피규어와 이름을 지운 호적부, 12월 31일 달력 쪽이 겹쳐져 한 권의 기록이 된다. 이름은 없지만, 그것을 쥔 이의 곁에 선 이들은 모두 영웅이 된다.',
      [
        {
          type: '고유 지속',
          name: '기억의 투지',
          triggers: ['allyHit', 'crit', 'allyDowned'],
          text: '전투 중 아군이 피격·치명타·전투불능 중 하나를 겪을 때마다 `기억의 투지` +1(최대 5). 5중첩에 도달하면 즉시 추가 행동 1회 + 아군 전원 보호막 16 + 피해 +30% + 다음 공격이 〈영원의 합체 일격〉으로 발동한다.',
          params: {
            stack: '기억의 투지',
            maxStacks: 5,
            stacksPerEvent: 1,
            triggerEvents: ['allyHit', 'crit', 'allyDowned'],
            onMaxStacks: {
              extraActions: 1,
              partyShield: 16,
              partyDamagePercent: 30,
              nextAttack: { name: '〈영원의 합체 일격〉', ignoreShield: true, guaranteedCrit: true, damageMultiplier: 2, burn: 4 }
            }
          }
        }
      ],
      [
        inheritSource('best-hero-figure', 'inherited', '`열혈`·〈최종 합체 일격〉·`주인공 보정` 유지.', ['allyHit', 'crit', 'lethal'], { retains: ['열혈', '〈최종 합체 일격〉', '주인공 보정'], sourceToolId: 'best-hero-figure' }),
        inheritSource('nameless-registry', 'upgraded', '`빈칸의 무게` 피해 +15% · 받는 피해 -10%(최대 3중첩), `이름 소거` 유지.', ['allyDowned', 'use'], { maxStacks: 3, partyDamagePercentPerStack: 15, partyDamageReductionPercentPerStack: 10, duration: 'battle', keepsNameErasure: true }),
        inheritSource('dec31-calendar-page', 'upgraded', '2라운드마다 1턴간 모든 스킬 재사용 대기 -1.', ['roundStart'], { everyRounds: 2, cooldownReduction: 1, durationTurns: 1 })
      ])
  ];

  const CATALOG = Object.freeze([...MATERIALS, ...COMPLETED_TOOLS, ...TIER2_TOOLS, ...HIDDEN_TOOLS, ...PAPER_ITEMS, ...STANDALONE_TOOLS]);
  const CATALOG_BY_ID = new Map(CATALOG.map(item => [item.id, item]));
  const CATALOG_BY_NAME = new Map(CATALOG.map(item => [item.name, item]));

  // 조합식(도감·상점·모험 해금)에 노출되는 도구들 — 비밀 도구(HIDDEN_TOOLS)는 절대 포함하지 않는다.
  const VISIBLE_RECIPE_TOOLS = Object.freeze([...COMPLETED_TOOLS, ...TIER2_TOOLS]);
  const VISIBLE_RECIPE_BY_ID = new Map(VISIBLE_RECIPE_TOOLS.map(tool => [tool.id, tool]));
  const HIDDEN_RECIPE_IDS = new Set(HIDDEN_TOOLS.map(tool => tool.id));
  const HIDDEN_RECIPE_NAMES = new Set(HIDDEN_TOOLS.map(tool => tool.name));

  function recipeSignature(ids) {
    return ids.slice().sort().join('|');
  }

  const VISIBLE_RECIPE_BY_SIGNATURE = new Map(VISIBLE_RECIPE_TOOLS.map(tool => [recipeSignature(tool.recipe), tool]));
  const HIDDEN_RECIPE_BY_SIGNATURE = new Map(HIDDEN_TOOLS.map(tool => [recipeSignature(tool.recipe), tool]));

  function findItem(key) {
    if (typeof key !== 'string') return null;
    return CATALOG_BY_ID.get(key) || CATALOG_BY_NAME.get(key) || null;
  }

  /* ------------------------------------------------------------------ *
   *  카탈로그 검증
   * ------------------------------------------------------------------ */

  function validateCatalog(catalog = CATALOG) {
    const errors = [];
    if (!Array.isArray(catalog)) {
      return { ok: false, errors: ['카탈로그가 배열이 아닙니다.'], stats: { total: 0, materials: 0, completed: 0, grades: [...CONCEPT_GRADES] } };
    }
    const seenIds = new Set();
    const seenNames = new Set();
    const byId = new Map();
    const materials = [];
    const completedTools = [];
    const tier2Tools = [];
    const hiddenTools = [];
    const paperItems = [];
    const standaloneTools = [];

    for (const item of catalog) {
      if (!item || typeof item !== 'object') { errors.push('카탈로그 항목이 객체가 아닙니다.'); continue; }
      const label = item.id || item.name || '(id 없음)';
      if (typeof item.id !== 'string' || !item.id) errors.push(`${label}: id가 비어 있습니다.`);
      else if (seenIds.has(item.id)) errors.push(`${label}: id가 중복됩니다.`);
      else { seenIds.add(item.id); byId.set(item.id, item); }
      if (typeof item.name !== 'string' || !item.name) errors.push(`${label}: 이름이 비어 있습니다.`);
      else if (seenNames.has(item.name)) errors.push(`${label}: 이름이 중복됩니다.`);
      else seenNames.add(item.name);
      if (!CONCEPT_GRADES.includes(item.grade)) errors.push(`${label}: 등급 '${item.grade}'이(가) 정본 등급(소문·괴담·전설)이 아닙니다.`);
      if (typeof item.description !== 'string' || !item.description.trim()) errors.push(`${label}: 설명이 비어 있습니다.`);
      if (item.kind !== 'standalone' && item.kind !== 'paper' && item.kind !== 'hidden' && (typeof item.cost !== 'number' || !Number.isInteger(item.cost) || item.cost <= 0)) errors.push(`${label}: 조각 비용이 올바른 양의 정수가 아닙니다.`);
      if (item.kind === 'paper') {
        if (item.effects !== undefined && !Array.isArray(item.effects)) errors.push(`${label}: effects는 배열이어야 합니다.`);
      } else if (!Array.isArray(item.effects) || item.effects.length === 0) {
        errors.push(`${label}: 효과가 비어 있습니다.`);
      } else {
        item.effects.forEach((effect, index) => {
          const where = `${label}: ${index + 1}번 효과`;
          if (!effect || typeof effect !== 'object') { errors.push(`${where}가 객체가 아닙니다.`); return; }
          if (typeof effect.text !== 'string' || !effect.text.trim()) errors.push(`${where} 문장이 비어 있습니다.`);
          if (!effect.params || typeof effect.params !== 'object') errors.push(`${where}에 params 객체가 없습니다.`);
          if (!Array.isArray(effect.triggers) || effect.triggers.length === 0) errors.push(`${where}에 triggers가 없습니다.`);
          else effect.triggers.forEach(trigger => {
            if (!Object.hasOwn(TRIGGER_LABELS, trigger)) errors.push(`${where}에 알 수 없는 트리거 '${trigger}'가 있습니다.`);
          });
        });
      }
      if (item.kind === 'material') materials.push(item);
      else if (item.kind === 'complete') {
        if (item.tier === 2) tier2Tools.push(item);
        else completedTools.push(item);
      }
      else if (item.kind === 'standalone') standaloneTools.push(item);
      else if (item.kind === 'paper') paperItems.push(item);
      else if (item.kind === 'hidden') hiddenTools.push(item);
      else errors.push(`${label}: kind가 material, complete, standalone, paper, hidden 중 하나가 아닙니다.`);
    }

    for (const item of materials) {
      if (item.recipe !== null && item.recipe !== undefined) errors.push(`${item.id}: 재료 도구는 recipe를 가질 수 없습니다.`);
      if (item.grade !== '소문' && item.grade !== '괴담') errors.push(`${item.id}: 재료 등급은 소문 또는 괴담이어야 합니다.`);
      else if (item.cost !== SYNTHESIS_RULES.materialCostByGrade[item.grade]) {
        errors.push(`${item.id}: ${item.grade} 재료 비용은 ${SYNTHESIS_RULES.materialCostByGrade[item.grade]}조각이어야 합니다(현재 ${item.cost}).`);
      }
      if (item.target !== null && item.target !== undefined) errors.push(`${item.id}: 재료 도구는 target을 가질 수 없습니다.`);
    }

    const materialUsedBy = new Map();
    for (const item of completedTools) {
      if (!Array.isArray(item.recipe)) { errors.push(`${item.id}: 완성 도구에는 recipe 배열이 필요합니다.`); continue; }
      const size = item.recipe.length;
      if (size < SYNTHESIS_RULES.minRecipeSize || size > SYNTHESIS_RULES.maxRecipeSize) {
        errors.push(`${item.id}: 조합 재료는 2~4개여야 합니다(현재 ${size}개).`);
      }
      if (new Set(item.recipe).size !== size) errors.push(`${item.id}: 조합에 같은 재료가 중복됩니다.`);
      for (const matId of item.recipe) {
        const mat = byId.get(matId);
        if (!mat) { errors.push(`${item.id}: 조합 재료 '${matId}'가 카탈로그에 없습니다.`); continue; }
        if (mat.kind !== 'material') errors.push(`${item.id}: '${matId}'는 재료 도구가 아닙니다.`);
        if (materialUsedBy.has(matId) && materialUsedBy.get(matId) !== item.id) {
          errors.push(`${item.id}: 재료 '${matId}'가 다른 조합식(${materialUsedBy.get(matId)})과 겹칩니다.`);
        }
        materialUsedBy.set(matId, item.id);
      }
      const expectedCost = SYNTHESIS_RULES.craftCostByRecipeSize[size];
      const expectedGrade = SYNTHESIS_RULES.craftGradeByRecipeSize[size];
      if (expectedCost !== undefined && item.cost !== expectedCost) errors.push(`${item.id}: ${size}재료 조합비는 ${expectedCost}조각이어야 합니다(현재 ${item.cost}).`);
      if (expectedGrade !== undefined && item.grade !== expectedGrade) errors.push(`${item.id}: ${size}재료 완성 등급은 ${expectedGrade}이어야 합니다(현재 ${item.grade}).`);
      if (typeof item.target !== 'string' || !item.target.trim()) errors.push(`${item.id}: 대상(target)이 비어 있습니다.`);
      const itemEffects = Array.isArray(item.effects) ? item.effects : [];
      if (itemEffects.length === 0) errors.push(`${item.id}: 효과가 비어 있습니다.`);
      itemEffects.forEach((effect, index) => {
        const where = `${item.id}: ${index + 1}번 효과`;
        if (!effect || typeof effect !== 'object') return;
        if (!COMPLETED_EFFECT_TYPES.includes(effect.type)) errors.push(`${where} 종류 '${effect.type}'가 올바르지 않습니다.`);
        if (typeof effect.name !== 'string' || !effect.name.trim()) errors.push(`${where} 이름이 비어 있습니다.`);
        if (effect.type === '재료 계승') {
          if (!item.recipe.includes(effect.materialId)) errors.push(`${where} 재료 계승의 materialId '${effect.materialId}'가 조합식에 없습니다.`);
          if (!INHERIT_MODES.includes(effect.mode)) errors.push(`${where} 재료 계승의 mode '${effect.mode}'가 올바르지 않습니다.`);
        }
      });

      // 전역 규칙 1: 레시피 재료 ID와 inheritedEffects의 100% 1:1 매핑 검증(누락 시 실패).
      if (!Array.isArray(item.inheritedEffects)) {
        errors.push(`${item.id}: inheritedEffects 배열이 없습니다.`);
        continue;
      }
      const coveredMaterialIds = [];
      item.inheritedEffects.forEach((entry, index) => {
        const where = `${item.id}: inheritedEffects ${index + 1}번`;
        if (!entry || typeof entry !== 'object') { errors.push(`${where}가 객체가 아닙니다.`); return; }
        if (typeof entry.materialId !== 'string' || !entry.materialId) { errors.push(`${where}에 materialId가 없습니다.`); return; }
        const mat = byId.get(entry.materialId);
        if (!mat || mat.kind !== 'material') { errors.push(`${where}의 materialId '${entry.materialId}'가 재료 도구가 아닙니다.`); return; }
        if (!item.recipe.includes(entry.materialId)) errors.push(`${where}의 재료 '${entry.materialId}'가 조합식에 없습니다.`);
        if (coveredMaterialIds.includes(entry.materialId)) errors.push(`${where}의 재료 '${entry.materialId}'가 중복 매핑됩니다.`);
        coveredMaterialIds.push(entry.materialId);
        if (entry.materialName !== mat.name) errors.push(`${where}의 materialName이 '${mat.name}'이어야 합니다(현재 '${entry.materialName}').`);
        if (!INHERIT_MODES.includes(entry.mode)) errors.push(`${where}의 mode '${entry.mode}'는 inherited 또는 upgraded여야 합니다.`);
        if (typeof entry.summary !== 'string' || !entry.summary.trim()) errors.push(`${where}의 summary가 비어 있습니다.`);
        if (entry.mode === 'upgraded' && mat.effects && mat.effects[0] && entry.summary === mat.effects[0].text) {
          errors.push(`${where}는 upgraded인데 재료 효과와 문장이 같습니다(강화 내용이 필요).`);
        }
        const linked = itemEffects.find(effect => effect && effect.type === '재료 계승' && effect.materialId === entry.materialId);
        if (!linked) errors.push(`${where}에 대응하는 '재료 계승' 효과가 effects에 없습니다.`);
        else {
          if (linked.text !== entry.summary) errors.push(`${where}의 summary가 effects의 재료 계승 문장과 일치하지 않습니다.`);
          if (linked.mode !== entry.mode) errors.push(`${where}의 mode가 effects의 재료 계승 mode와 일치하지 않습니다.`);
        }
      });
      for (const matId of item.recipe) {
        if (!coveredMaterialIds.includes(matId)) errors.push(`${item.id}: 조합 재료 '${matId}'의 효과가 inheritedEffects에 계승·강화되지 않았습니다.`);
      }
      for (const effect of itemEffects) {
        if (effect && effect.type === '재료 계승' && !item.inheritedEffects.some(entry => entry && entry.materialId === effect.materialId)) {
          errors.push(`${item.id}: effects의 재료 계승 '${effect.materialId}'가 inheritedEffects에 없습니다.`);
        }
      }
    }

    for (const item of standaloneTools) {
      if (item.cost !== 0) errors.push(`${item.id}: 단독 획득 도구는 조각 비용이 0이어야 합니다(현재 ${item.cost}).`);
      if (item.isCraftable !== false) errors.push(`${item.id}: 단독 획득 도구는 isCraftable이 false여야 합니다.`);
      if (item.source !== SYNTHESIS_RULES.standaloneSource) errors.push(`${item.id}: 단독 획득 도구의 source는 '${SYNTHESIS_RULES.standaloneSource}'여야 합니다.`);
      if (item.recipe !== null && item.recipe !== undefined) errors.push(`${item.id}: 단독 획득 도구는 recipe를 가질 수 없습니다.`);
      if (item.target !== null && item.target !== undefined) errors.push(`${item.id}: 단독 획득 도구는 target을 가질 수 없습니다.`);
      const effectTriggers = [];
      for (const effect of (Array.isArray(item.effects) ? item.effects : [])) {
        if (!effect || typeof effect !== 'object') continue;
        if (!STANDALONE_EFFECT_TYPES.includes(effect.type)) errors.push(`${item.id}: 효과 종류 '${effect.type}'가 올바르지 않습니다.`);
        if (typeof effect.name !== 'string' || !effect.name.trim()) errors.push(`${item.id}: 효과 이름이 비어 있습니다.`);
        for (const trigger of (Array.isArray(effect.triggers) ? effect.triggers : [])) {
          if (!effectTriggers.includes(trigger)) effectTriggers.push(trigger);
        }
      }
      if (!Array.isArray(item.triggers) || item.triggers.length === 0) {
        errors.push(`${item.id}: 단독 획득 도구에는 triggers 배열이 필요합니다.`);
      } else {
        if (new Set(item.triggers).size !== item.triggers.length) errors.push(`${item.id}: triggers에 같은 트리거가 중복됩니다.`);
        for (const trigger of item.triggers) {
          if (!Object.hasOwn(TRIGGER_LABELS, trigger)) errors.push(`${item.id}: triggers에 알 수 없는 트리거 '${trigger}'가 있습니다.`);
          else if (!effectTriggers.includes(trigger)) errors.push(`${item.id}: triggers의 '${trigger}'가 어떤 효과의 트리거에도 없습니다.`);
        }
        for (const trigger of effectTriggers) {
          if (!item.triggers.includes(trigger)) errors.push(`${item.id}: 효과 트리거 '${trigger}'가 도구 triggers에 빠졌습니다.`);
        }
      }
    }

    // 2중 조합(2차 합성) 도구 검증: tier 2 · 전설 · 14조각 · 1차 완성 도구 포함 · 재료 계승·강화 1:1 매핑
    for (const item of tier2Tools) {
      if (item.tier !== 2) errors.push(`${item.id}: 2중 조합 도구는 tier가 2여야 합니다.`);
      if (item.grade !== SYNTHESIS_RULES.tier2Grade) errors.push(`${item.id}: 2중 조합 도구 등급은 ${SYNTHESIS_RULES.tier2Grade}이어야 합니다(현재 ${item.grade}).`);
      if (item.cost !== SYNTHESIS_RULES.tier2CraftCost) errors.push(`${item.id}: 2중 조합비는 ${SYNTHESIS_RULES.tier2CraftCost}조각이어야 합니다(현재 ${item.cost}).`);
      if (typeof item.target !== 'string' || !item.target.trim()) errors.push(`${item.id}: 대상(target)이 비어 있습니다.`);
      if (!Array.isArray(item.recipe) || item.recipe.length < SYNTHESIS_RULES.minRecipeSize) { errors.push(`${item.id}: 2중 조합 도구에는 ${SYNTHESIS_RULES.minRecipeSize}개 이상의 조합 재료가 필요합니다.`); continue; }
      if (new Set(item.recipe).size !== item.recipe.length) errors.push(`${item.id}: 2중 조합에 같은 재료가 중복됩니다.`);
      let tier1SourceCount = 0;
      for (const sourceId of item.recipe) {
        const source = byId.get(sourceId);
        if (!source) { errors.push(`${item.id}: 조합 재료 '${sourceId}'가 카탈로그에 없습니다.`); continue; }
        if (source.kind === 'complete' && source.tier === 2) errors.push(`${item.id}: '${sourceId}'는 2중 조합 도구여서 2중 조합 재료로 쓸 수 없습니다.`);
        else if (source.kind === 'complete') tier1SourceCount += 1;
        else if (source.kind === 'material') { /* 재료 도구 허용 */ }
        else errors.push(`${item.id}: '${sourceId}'는 2중 조합 재료(1차 완성 도구 또는 재료 도구)가 아닙니다.`);
      }
      if (tier1SourceCount === 0) errors.push(`${item.id}: 2중 조합에는 1차 완성 도구가 최소 1개 포함되어야 합니다.`);
      const itemEffects = Array.isArray(item.effects) ? item.effects : [];
      if (itemEffects.length === 0) errors.push(`${item.id}: 효과가 비어 있습니다.`);
      itemEffects.forEach((effect, index) => {
        const where = `${item.id}: ${index + 1}번 효과`;
        if (!effect || typeof effect !== 'object') return;
        if (!COMPLETED_EFFECT_TYPES.includes(effect.type)) errors.push(`${where} 종류 '${effect.type}'가 올바르지 않습니다.`);
        if (typeof effect.name !== 'string' || !effect.name.trim()) errors.push(`${where} 이름이 비어 있습니다.`);
        if (effect.type === '재료 계승') {
          if (!item.recipe.includes(effect.materialId)) errors.push(`${where} 재료 계승의 materialId '${effect.materialId}'가 조합식에 없습니다.`);
          if (!INHERIT_MODES.includes(effect.mode)) errors.push(`${where} 재료 계승의 mode '${effect.mode}'가 올바르지 않습니다.`);
        }
      });
      // 전역 규칙 1: 2중 조합 레시피 재료 ID와 inheritedEffects의 100% 1:1 매핑 검증.
      if (!Array.isArray(item.inheritedEffects)) {
        errors.push(`${item.id}: inheritedEffects 배열이 없습니다.`);
        continue;
      }
      const coveredSourceIds = [];
      item.inheritedEffects.forEach((entry, index) => {
        const where = `${item.id}: inheritedEffects ${index + 1}번`;
        if (!entry || typeof entry !== 'object') { errors.push(`${where}가 객체가 아닙니다.`); return; }
        if (typeof entry.materialId !== 'string' || !entry.materialId) { errors.push(`${where}에 materialId가 없습니다.`); return; }
        const source = byId.get(entry.materialId);
        if (!source || (source.kind !== 'material' && !(source.kind === 'complete' && source.tier !== 2))) { errors.push(`${where}의 materialId '${entry.materialId}'가 2중 조합 재료 도구가 아닙니다.`); return; }
        if (!item.recipe.includes(entry.materialId)) errors.push(`${where}의 재료 '${entry.materialId}'가 조합식에 없습니다.`);
        if (coveredSourceIds.includes(entry.materialId)) errors.push(`${where}의 재료 '${entry.materialId}'가 중복 매핑됩니다.`);
        coveredSourceIds.push(entry.materialId);
        if (entry.materialName !== source.name) errors.push(`${where}의 materialName이 '${source.name}'이어야 합니다(현재 '${entry.materialName}').`);
        if (!INHERIT_MODES.includes(entry.mode)) errors.push(`${where}의 mode '${entry.mode}'는 inherited 또는 upgraded여야 합니다.`);
        if (typeof entry.summary !== 'string' || !entry.summary.trim()) errors.push(`${where}의 summary가 비어 있습니다.`);
        if (entry.mode === 'upgraded' && source.effects && source.effects[0] && entry.summary === source.effects[0].text) {
          errors.push(`${where}는 upgraded인데 재료 효과와 문장이 같습니다(강화 내용이 필요).`);
        }
        const linked = itemEffects.find(effect => effect && effect.type === '재료 계승' && effect.materialId === entry.materialId);
        if (!linked) errors.push(`${where}에 대응하는 '재료 계승' 효과가 effects에 없습니다.`);
        else {
          if (linked.text !== entry.summary) errors.push(`${where}의 summary가 effects의 재료 계승 문장과 일치하지 않습니다.`);
          if (linked.mode !== entry.mode) errors.push(`${where}의 mode가 effects의 재료 계승 mode와 일치하지 않습니다.`);
        }
      });
      for (const sourceId of item.recipe) {
        if (!coveredSourceIds.includes(sourceId)) errors.push(`${item.id}: 조합 재료 '${sourceId}'의 효과가 inheritedEffects에 계승·강화되지 않았습니다.`);
      }
      for (const effect of itemEffects) {
        if (effect && effect.type === '재료 계승' && !item.inheritedEffects.some(entry => entry && entry.materialId === effect.materialId)) {
          errors.push(`${item.id}: effects의 재료 계승 '${effect.materialId}'가 inheritedEffects에 없습니다.`);
        }
      }
    }

    // 실패 부산물 종이 3종 검증: 등급별 1종(소문·괴담·전설), 판매가 4·8·14조각, 조각 비용 0.
    const seenPaperGrades = new Set();
    for (const item of paperItems) {
      if (item.cost !== 0) errors.push(`${item.id}: 종이류는 조각 비용이 0이어야 합니다(현재 ${item.cost}).`);
      if (!Number.isInteger(item.sellPrice) || item.sellPrice <= 0) errors.push(`${item.id}: 종이 판매가(sellPrice)가 올바른 양의 정수가 아닙니다.`);
      else if (SYNTHESIS_RULES.paperSellPriceByGrade[item.grade] !== undefined && item.sellPrice !== SYNTHESIS_RULES.paperSellPriceByGrade[item.grade]) {
        errors.push(`${item.id}: ${item.grade} 종이 판매가는 ${SYNTHESIS_RULES.paperSellPriceByGrade[item.grade]}조각이어야 합니다(현재 ${item.sellPrice}).`);
      }
      if (seenPaperGrades.has(item.grade)) errors.push(`${item.id}: ${item.grade} 등급 종이가 중복됩니다.`);
      seenPaperGrades.add(item.grade);
      if (item.recipe !== null && item.recipe !== undefined) errors.push(`${item.id}: 종이류는 recipe를 가질 수 없습니다.`);
      if (item.target !== null && item.target !== undefined) errors.push(`${item.id}: 종이류는 target을 가질 수 없습니다.`);
    }
    for (const grade of CONCEPT_GRADES) {
      if (!paperItems.some(item => item.grade === grade)) errors.push(`${grade} 등급 종이가 없습니다.`);
    }
    for (const [grade, paperId] of Object.entries(FAILURE_PAPER_BY_GRADE)) {
      const paper = paperItems.find(item => item.id === paperId);
      if (!paper || paper.grade !== grade) errors.push(`실패 부산물 매핑 오류: ${grade} 등급 → '${paperId}' 종이가 없습니다.`);
    }

    // 비밀 조합 도구 검증: isHidden · secret · tier 'hidden' · 전설 · 0조각 · 종이 5장 · 최종 위력 +100%.
    for (const item of hiddenTools) {
      if (item.isHidden !== true) errors.push(`${item.id}: 비밀 조합 도구는 isHidden이 true여야 합니다.`);
      if (item.secret !== true) errors.push(`${item.id}: 비밀 조합 도구는 secret이 true여야 합니다.`);
      if (item.tier !== 'hidden') errors.push(`${item.id}: 비밀 조합 도구는 tier가 'hidden'이어야 합니다.`);
      if (item.grade !== '전설') errors.push(`${item.id}: 비밀 조합 도구 등급은 전설이어야 합니다(현재 ${item.grade}).`);
      if (item.cost !== 0) errors.push(`${item.id}: 비밀 조합 도구의 조합비는 0조각이어야 합니다(현재 ${item.cost}).`);
      if (!Array.isArray(item.recipe) || item.recipe.length !== SYNTHESIS_RULES.hiddenRecipeCount) {
        errors.push(`${item.id}: 비밀 조합식은 종이 ${SYNTHESIS_RULES.hiddenRecipeCount}장 조합이어야 합니다.`);
      } else {
        if (item.recipe.some(id => id !== SYNTHESIS_RULES.hiddenRecipeItemId)) errors.push(`${item.id}: 비밀 조합식의 재료는 전부 '${SYNTHESIS_RULES.hiddenRecipeItemId}'(종이)여야 합니다.`);
        for (const id of item.recipe) {
          const paper = byId.get(id);
          if (!paper || paper.kind !== 'paper') errors.push(`${item.id}: 비밀 조합 재료 '${id}'가 종이류가 아닙니다.`);
        }
      }
      const hiddenEffects = Array.isArray(item.effects) ? item.effects : [];
      const hasFinalPowerBonus = hiddenEffects.some(effect => effect && effect.params && effect.params.finalPowerBonusPercent === SOMEONES_PAPER_FINAL_POWER_BONUS_PERCENT);
      if (!hasFinalPowerBonus) errors.push(`${item.id}: 비밀 조합 도구는 finalPowerBonusPercent ${SOMEONES_PAPER_FINAL_POWER_BONUS_PERCENT} 효과가 있어야 합니다.`);
    }

    // 비밀 조합식 비노출 검증: 어느 공개 목록·상점·모험 해금 풀·도감에도 절대 나타나면 안 된다.
    for (const hidden of hiddenTools) {
      const visibleRecipes = getVisibleRecipes();
      if (visibleRecipes.some(recipe => recipe.recipeId === hidden.id || recipe.name === hidden.name)) {
        errors.push(`${hidden.id}: 비밀 조합식이 getVisibleRecipes()에 노출됩니다.`);
      }
      const probeState = createWorkshopState({ pieces: 999, items: {} });
      const scrolls = getShopRecipeScrolls(probeState);
      if (scrolls.some(scroll => scroll.recipeId === hidden.id || scroll.name === hidden.name)) {
        errors.push(`${hidden.id}: 비밀 조합식이 상점 조합식서 목록에 노출됩니다.`);
      }
      const bookJson = JSON.stringify(getVisibleRecipeBook(probeState));
      if (bookJson.includes(hidden.id) || bookJson.includes(hidden.name)) {
        errors.push(`${hidden.id}: 비밀 조합식이 미발견 상태의 조합식 도감에 노출됩니다.`);
      }
      const rollState = createWorkshopState({ pieces: 0, items: {} });
      for (let i = 0; i < VISIBLE_RECIPE_TOOLS.length + 3; i += 1) {
        const unlock = unlockRandomAdventureRecipe(rollState, () => (i % VISIBLE_RECIPE_TOOLS.length) / VISIBLE_RECIPE_TOOLS.length);
        if (!unlock.ok) break;
        if (unlock.recipeId === hidden.id) { errors.push(`${hidden.id}: 비밀 조합식이 모험 해금 풀에 노출됩니다.`); break; }
      }
      if (rollState.discoveredHiddenRecipes.has(hidden.id)) errors.push(`${hidden.id}: 비밀 조합식이 모험 해금으로 발견 처리되었습니다.`);
      if (VISIBLE_RECIPE_TOOLS.some(tool => tool.id === hidden.id) || COMPLETED_TOOLS.some(tool => tool.id === hidden.id)) {
        errors.push(`${hidden.id}: 비밀 조합 도구가 공개 조합 목록에 들어 있습니다.`);
      }
      if (findRecipeByMaterials([...hidden.recipe]) !== null) {
        errors.push(`${hidden.id}: 비밀 조합식이 findRecipeByMaterials()로 찾아집니다.`);
      }
    }

    for (const mat of materials) {
      if (!materialUsedBy.has(mat.id)) errors.push(`${mat.id}: 어떤 조합식에도 쓰이지 않습니다.`);
    }

    // 전역 규칙 2: 직접 순서 밀기 표현·필드 금지 검증.
    for (const item of catalog) {
      if (!item || typeof item !== 'object') continue;
      const serialized = JSON.stringify(item);
      for (const phrase of FORBIDDEN_ORDER_PUSH_PATTERNS) {
        if (serialized.includes(phrase)) {
          errors.push(`${item.id || item.name}: 직접 순서 밀기 금지 표현 '${phrase}'가 있습니다. 속도 감소(속도 -N (N턴))로 표현해야 합니다.`);
        }
      }
    }

    if (materials.length !== SYNTHESIS_RULES.expectedMaterialCount) errors.push(`재료 개념 도구는 ${SYNTHESIS_RULES.expectedMaterialCount}종이어야 합니다(현재 ${materials.length}종).`);
    if (completedTools.length !== SYNTHESIS_RULES.expectedCompletedCount) errors.push(`1차 완성 개념 도구는 ${SYNTHESIS_RULES.expectedCompletedCount}종이어야 합니다(현재 ${completedTools.length}종).`);
    if (tier2Tools.length !== SYNTHESIS_RULES.expectedTier2Count) errors.push(`2중 조합 개념 도구는 ${SYNTHESIS_RULES.expectedTier2Count}종이어야 합니다(현재 ${tier2Tools.length}종).`);
    if (hiddenTools.length !== SYNTHESIS_RULES.expectedHiddenCount) errors.push(`비밀 조합 개념 도구는 ${SYNTHESIS_RULES.expectedHiddenCount}종이어야 합니다(현재 ${hiddenTools.length}종).`);
    if (paperItems.length !== SYNTHESIS_RULES.expectedPaperCount) errors.push(`실패 부산물 종이는 ${SYNTHESIS_RULES.expectedPaperCount}종이어야 합니다(현재 ${paperItems.length}종).`);
    if (standaloneTools.length !== SYNTHESIS_RULES.expectedStandaloneCount) errors.push(`단독 획득 개념 도구는 ${SYNTHESIS_RULES.expectedStandaloneCount}종이어야 합니다(현재 ${standaloneTools.length}종).`);
    const expectedTotal = SYNTHESIS_RULES.expectedMaterialCount + SYNTHESIS_RULES.expectedCompletedCount + SYNTHESIS_RULES.expectedTier2Count + SYNTHESIS_RULES.expectedHiddenCount + SYNTHESIS_RULES.expectedPaperCount + SYNTHESIS_RULES.expectedStandaloneCount;
    if (catalog.length !== expectedTotal) errors.push(`카탈로그는 ${expectedTotal}종이어야 합니다(현재 ${catalog.length}종).`);

    return {
      ok: errors.length === 0,
      errors,
      stats: {
        total: catalog.length,
        materials: materials.length,
        completed: completedTools.length,
        tier2: tier2Tools.length,
        hidden: hiddenTools.length,
        papers: paperItems.length,
        standalone: standaloneTools.length,
        grades: [...CONCEPT_GRADES],
        materialGrades: {
          '소문': materials.filter(m => m.grade === '소문').length,
          '괴담': materials.filter(m => m.grade === '괴담').length
        },
        completedGrades: {
          '괴담': completedTools.filter(t => t.grade === '괴담').length,
          '전설': completedTools.filter(t => t.grade === '전설').length
        },
        standaloneGrades: {
          '소문': standaloneTools.filter(t => t.grade === '소문').length,
          '괴담': standaloneTools.filter(t => t.grade === '괴담').length,
          '전설': standaloneTools.filter(t => t.grade === '전설').length
        },
        paperGrades: {
          '소문': paperItems.filter(p => p.grade === '소문').length,
          '괴담': paperItems.filter(p => p.grade === '괴담').length,
          '전설': paperItems.filter(p => p.grade === '전설').length
        }
      }
    };
  }

  /* ------------------------------------------------------------------ *
   *  재고(inventory)와 합성(조합) 엔진
   *  inventory = { pieces: 잔향 조각 수, items: { [도구 id]: 수량 } }
   * ------------------------------------------------------------------ */

  function createInventory({ pieces = 0, items = {} } = {}) {
    if (!Number.isInteger(pieces) || pieces < 0) throw new Error('조각 수량은 0 이상의 정수여야 합니다.');
    const normalized = {};
    for (const [key, quantity] of Object.entries(items)) {
      const item = findItem(key);
      if (!item) throw new Error(`알 수 없는 개념 도구입니다: ${key}`);
      if (!Number.isInteger(quantity) || quantity < 0) throw new Error(`수량은 0 이상의 정수여야 합니다: ${key}`);
      if (quantity === 0) continue;
      normalized[item.id] = (normalized[item.id] || 0) + quantity;
    }
    return { pieces, items: normalized };
  }

  function cloneInventory(inventory) {
    return { pieces: inventory.pieces, items: { ...inventory.items } };
  }

  // 조합 가능 여부. 재고를 바꾸지 않으며 실패 사유와 부족분을 돌려준다.
  function canCraft(inventory, targetKey) {
    const target = findItem(targetKey);
    if (!target) {
      return {
        ok: false, reason: 'unknown_item', target: null, targetId: null, targetName: String(targetKey),
        missingMaterials: [], missingMaterialNames: [], missingPieces: 0, requiredPieces: 0,
        ownedPieces: inventory?.pieces ?? 0, message: `알 수 없는 개념 도구입니다: ${targetKey}`
      };
    }
    const ownedPieces = inventory.pieces;
    if (target.kind !== 'complete') {
      const kindLabel = target.kind === 'standalone' ? '단독 획득 개념 도구'
        : target.kind === 'paper' ? '실패 부산물 종이'
        : target.kind === 'hidden' ? '비밀 조합 도구(별도 조합창 전용)'
        : '재료 개념 도구';
      return {
        ok: false, reason: 'not_a_recipe', target, targetId: target.id, targetName: target.name,
        missingMaterials: [], missingMaterialNames: [], missingPieces: 0, requiredPieces: 0, ownedPieces,
        message: `${target.name}은(는) 조합 대상 완성 도구가 아닌 ${kindLabel}입니다.`
      };
    }
    if ((inventory.items[target.id] || 0) > 0) {
      return {
        ok: false, reason: 'already_owned', target, targetId: target.id, targetName: target.name,
        missingMaterials: [], missingMaterialNames: [], missingPieces: 0, requiredPieces: target.cost, ownedPieces,
        message: `${target.name}은(는) 이미 보유하고 있어 다시 조합할 수 없습니다.`
      };
    }
    const missingMaterials = target.recipe.filter(id => (inventory.items[id] || 0) < 1);
    const missingMaterialNames = missingMaterials.map(id => CATALOG_BY_ID.get(id).name);
    const missingPieces = Math.max(0, target.cost - ownedPieces);
    let reason = null;
    let message = `${target.name} 조합 가능.`;
    if (missingMaterials.length && missingPieces > 0) {
      reason = 'missing_materials';
      message = `재료와 잔향 조각이 부족합니다. 부족한 재료: ${missingMaterialNames.join(', ')} · ${missingPieces}조각 더 필요.`;
    } else if (missingMaterials.length) {
      reason = 'missing_materials';
      message = `재료가 부족합니다: ${missingMaterialNames.join(', ')}.`;
    } else if (missingPieces > 0) {
      reason = 'insufficient_pieces';
      message = `잔향 조각이 부족합니다. ${missingPieces}조각 더 필요합니다.`;
    }
    return {
      ok: reason === null, reason, target, targetId: target.id, targetName: target.name,
      missingMaterials, missingMaterialNames, missingPieces, requiredPieces: target.cost, ownedPieces, message
    };
  }

  // 조합 실행. 성공하면 재료 각 1개와 조각을 소모하고 완성 도구 1개를 넣은 새 재고를 돌려준다.
  // 실패하면 입력 재고를 전혀 건드리지 않고 같은 객체를 그대로 돌려준다(원자적 실패).
  function craftConceptTool(inventory, targetKey) {
    const check = canCraft(inventory, targetKey);
    if (!check.ok) {
      return {
        ok: false, reason: check.reason, message: check.message, check,
        inventory, crafted: null, spentPieces: 0, consumed: []
      };
    }
    const target = check.target;
    const next = cloneInventory(inventory);
    const consumed = [];
    for (const id of target.recipe) {
      next.items[id] -= 1;
      const mat = CATALOG_BY_ID.get(id);
      consumed.push({ id, name: mat.name, grade: mat.grade, quantity: 1 });
      if (next.items[id] <= 0) delete next.items[id];
    }
    next.pieces -= target.cost;
    next.items[target.id] = (next.items[target.id] || 0) + 1;
    return {
      ok: true, reason: null, message: `${target.name} 조합 완료!`, check,
      inventory: next, crafted: target, spentPieces: target.cost, consumed
    };
  }

  // 재료 목록(순서 무관)으로 조합식을 찾는다. 정확히 같은 재료 집합일 때만 완성 도구를 돌려준다.
  function findRecipeByMaterials(materialKeys) {
    if (!Array.isArray(materialKeys)) return null;
    const ids = [];
    for (const key of materialKeys) {
      const item = findItem(key);
      if (!item || item.kind !== 'material') return null;
      ids.push(item.id);
    }
    if (new Set(ids).size !== ids.length) return null;
    const signature = ids.slice().sort().join('|');
    return COMPLETED_TOOLS.find(tool => tool.recipe.slice().sort().join('|') === signature) || null;
  }

  /* ------------------------------------------------------------------ *
   *  별도 조합창(workshop) · 조합식 발견·구매·모험 해금 · 종이 판매
   *  state = createWorkshopState() → { inventory, discoveredRecipes: Set,
   *    discoveredHiddenRecipes: Set, synthesisLog: [] }
   * ------------------------------------------------------------------ */

  function requireWorkshopState(state) {
    if (!state || typeof state !== 'object' || !state.inventory ||
        !(state.discoveredRecipes instanceof Set) || !(state.discoveredHiddenRecipes instanceof Set) ||
        !Array.isArray(state.synthesisLog)) {
      throw new Error('유효한 조합창 상태가 아닙니다. createWorkshopState()로 만들어 주세요.');
    }
    return state;
  }

  function createWorkshopState(initialInventory = {}) {
    const inventory = cloneInventory(createInventory(initialInventory || {}));
    return {
      inventory,
      discoveredRecipes: new Set(),
      discoveredHiddenRecipes: new Set(),
      synthesisLog: []
    };
  }

  // 조합에 실패했을 때(오조합) 투입 재료의 최고 등급에 따라 지급할 종이.
  function failurePaperForInputs(items) {
    let highestGrade = '소문';
    for (const item of items) {
      if (GRADE_RANK[item.grade] > GRADE_RANK[highestGrade]) highestGrade = item.grade;
    }
    const paperId = FAILURE_PAPER_BY_GRADE[highestGrade];
    return { highestGrade, paperId, paper: CATALOG_BY_ID.get(paperId) };
  }

  // 별도 조합창: 플레이어가 직접 넣은 inputIds 배열(중복 허용 — 종이 5장!)을 조합식과 대조한다.
  // 성공: 재료 소모 + 조합비 차감 → 완성 도구 1개 지급 + 조합식 자동 발견 등록.
  // 오조합: 투입 재료 전부 소모 + 최고 등급에 따른 종이 1장 지급(조합비는 차감하지 않음).
  // 입력 오류·재고 부족·조각 부족·중복 보유: 상태를 전혀 바꾸지 않는 원자적 실패(status: 'invalid_input').
  function attemptManualSynthesis(state, inputIds, options = {}) {
    requireWorkshopState(state);

    const invalidInput = (reason, message, extra = {}) => ({
      ok: false, status: 'invalid_input', reason, message,
      state, inventory: state.inventory, crafted: null, recipeId: null,
      spentPieces: 0, consumed: [], createdPaperId: null, createdPaperName: null,
      discoveredNew: false, hidden: false, ...extra
    });

    if (!Array.isArray(inputIds) || inputIds.length === 0) {
      return invalidInput('empty_input', '조합창에 넣은 재료가 없습니다.');
    }
    const resolved = [];
    for (const key of inputIds) {
      const item = findItem(key);
      if (!item) return invalidInput('unknown_item', `알 수 없는 개념 도구입니다: ${key}`, { unknown: String(key) });
      resolved.push(item);
    }

    // 재고 확인(중복 투입 수량 포함). 부족하면 아무것도 바꾸지 않는다.
    const needed = new Map();
    for (const item of resolved) needed.set(item.id, (needed.get(item.id) || 0) + 1);
    const missing = [];
    for (const [id, need] of needed) {
      const have = state.inventory.items[id] || 0;
      if (have < need) missing.push({ id, name: CATALOG_BY_ID.get(id).name, needed: need, have });
    }
    if (missing.length) {
      return invalidInput('missing_inputs',
        `재고가 부족한 재료가 있습니다: ${missing.map(m => `${m.name}(필요 ${m.needed}, 보유 ${m.have})`).join(', ')}.`, { missing });
    }

    const ids = resolved.map(item => item.id);
    const signature = recipeSignature(ids);
    const consumedSummary = () => [...needed].map(([id, quantity]) => {
      const item = CATALOG_BY_ID.get(id);
      return { id, name: item.name, grade: item.grade, quantity };
    });
    const reduceInputs = (next) => {
      for (const [id, quantity] of needed) {
        next.items[id] -= quantity;
        if (next.items[id] <= 0) delete next.items[id];
      }
    };
    const pushLog = (entry) => {
      state.synthesisLog.push({ index: state.synthesisLog.length, ...entry });
    };

    // 1) 비밀 조합식: 종이 5장 → 누군가의 종이 (조합비 0조각). 발견 시에만 discoveredHiddenRecipes에 기록.
    const hiddenRecipe = HIDDEN_RECIPE_BY_SIGNATURE.get(signature) || null;
    if (hiddenRecipe) {
      if ((state.inventory.items[hiddenRecipe.id] || 0) > 0) {
        return invalidInput('already_owned', `${hiddenRecipe.name}은(는) 이미 보유하고 있어 다시 조합할 수 없습니다.`, { recipeId: hiddenRecipe.id });
      }
      const next = cloneInventory(state.inventory);
      reduceInputs(next);
      next.items[hiddenRecipe.id] = (next.items[hiddenRecipe.id] || 0) + 1;
      state.inventory = next;
      const wasDiscovered = state.discoveredHiddenRecipes.has(hiddenRecipe.id);
      state.discoveredHiddenRecipes.add(hiddenRecipe.id);
      const consumed = consumedSummary();
      const message = `${hiddenRecipe.name} 조합 완성!`;
      pushLog({ type: 'manual_synthesis', status: 'success', hidden: true, recipeId: hiddenRecipe.id, inputs: ids, consumed, spentPieces: 0, createdPaperId: null, message });
      return {
        ok: true, status: 'success', reason: null, message,
        state, inventory: state.inventory, crafted: hiddenRecipe, recipeId: hiddenRecipe.id,
        spentPieces: 0, consumed, createdPaperId: null, createdPaperName: null,
        discoveredNew: !wasDiscovered, hidden: true
      };
    }

    // 2) 일반 1차·2차 조합식 일치
    const recipe = VISIBLE_RECIPE_BY_SIGNATURE.get(signature) || null;
    if (recipe) {
      if ((state.inventory.items[recipe.id] || 0) > 0) {
        return invalidInput('already_owned', `${recipe.name}은(는) 이미 보유하고 있어 다시 조합할 수 없습니다.`, { recipeId: recipe.id });
      }
      if (state.inventory.pieces < recipe.cost) {
        const missingPieces = recipe.cost - state.inventory.pieces;
        return invalidInput('insufficient_pieces', `잔향 조각이 부족합니다. ${missingPieces}조각 더 필요합니다.`, {
          recipeId: recipe.id, requiredPieces: recipe.cost, ownedPieces: state.inventory.pieces, missingPieces
        });
      }
      const next = cloneInventory(state.inventory);
      reduceInputs(next);
      next.pieces -= recipe.cost;
      next.items[recipe.id] = (next.items[recipe.id] || 0) + 1;
      state.inventory = next;
      const wasDiscovered = state.discoveredRecipes.has(recipe.id);
      state.discoveredRecipes.add(recipe.id);
      const consumed = consumedSummary();
      const message = `${recipe.name} 조합 완성!`;
      pushLog({ type: 'manual_synthesis', status: 'success', hidden: false, recipeId: recipe.id, inputs: ids, consumed, spentPieces: recipe.cost, createdPaperId: null, message });
      return {
        ok: true, status: 'success', reason: null, message,
        state, inventory: state.inventory, crafted: recipe, recipeId: recipe.id,
        tier: recipe.tier === 2 ? 2 : 1,
        spentPieces: recipe.cost, consumed, createdPaperId: null, createdPaperName: null,
        discoveredNew: !wasDiscovered, hidden: false
      };
    }

    // 3) 오조합: 투입 재료 소모 + 최고 등급에 따른 종이 1장 (조합비는 차감하지 않음)
    const { highestGrade, paperId, paper } = failurePaperForInputs(resolved);
    const next = cloneInventory(state.inventory);
    reduceInputs(next);
    next.items[paperId] = (next.items[paperId] || 0) + 1;
    state.inventory = next;
    const consumed = consumedSummary();
    const message = `조합식이 맞지 않아 투입한 재료가 소모되고 ${paper.name} 1장이 되었습니다.`;
    pushLog({ type: 'manual_synthesis', status: 'failed_paper_created', hidden: false, recipeId: null, inputs: ids, consumed, spentPieces: 0, createdPaperId: paperId, highestGrade, message });
    return {
      ok: false, status: 'failed_paper_created', reason: 'recipe_mismatch', message,
      state, inventory: state.inventory, crafted: null, recipeId: null,
      spentPieces: 0, consumed, createdPaperId: paperId, createdPaperName: paper.name,
      highestGrade, discoveredNew: false, hidden: false
    };
  }

  // 종이 재고를 차감하고 판매가 × 수량만큼 조각을 지급한다. 실패 시 재고를 바꾸지 않는다(원자적 실패).
  function sellPaperItem(inventory, paperId, count = 1) {
    const paper = findItem(paperId);
    if (!paper) {
      return { ok: false, reason: 'unknown_item', message: `알 수 없는 개념 도구입니다: ${paperId}`, inventory, paperId: null, paperName: null, count: 0, unitPrice: 0, piecesGained: 0, pieces: inventory?.pieces ?? 0 };
    }
    if (paper.kind !== 'paper') {
      return { ok: false, reason: 'not_paper_item', message: `${paper.name}은(는) 상점에 팔 수 있는 종이가 아닙니다.`, inventory, paperId: paper.id, paperName: paper.name, count: 0, unitPrice: 0, piecesGained: 0, pieces: inventory?.pieces ?? 0 };
    }
    if (!Number.isInteger(count) || count <= 0) {
      return { ok: false, reason: 'invalid_count', message: '판매 수량은 1 이상의 정수여야 합니다.', inventory, paperId: paper.id, paperName: paper.name, count, unitPrice: paper.sellPrice, piecesGained: 0, pieces: inventory?.pieces ?? 0 };
    }
    const have = inventory?.items?.[paper.id] || 0;
    if (have < count) {
      return { ok: false, reason: 'insufficient_paper', message: `${paper.name}이(가) 부족합니다(보유 ${have}장, 필요 ${count}장).`, inventory, paperId: paper.id, paperName: paper.name, count, unitPrice: paper.sellPrice, piecesGained: 0, pieces: inventory?.pieces ?? 0 };
    }
    const next = cloneInventory(inventory);
    next.items[paper.id] -= count;
    if (next.items[paper.id] <= 0) delete next.items[paper.id];
    const piecesGained = paper.sellPrice * count;
    next.pieces += piecesGained;
    return {
      ok: true, reason: null, message: `${paper.name} ${count}장을 팔아 ${piecesGained}조각을 받았습니다.`,
      inventory: next, paperId: paper.id, paperName: paper.name, count,
      unitPrice: paper.sellPrice, piecesGained, pieces: next.pieces
    };
  }

  // 공개 조합식(1차 + 2중). 비밀 조합식은 절대 포함되지 않는다.
  function getVisibleRecipes() {
    return VISIBLE_RECIPE_TOOLS.map(tool => ({
      recipeId: tool.id,
      name: tool.name,
      grade: tool.grade,
      tier: tool.tier === 2 ? 2 : 1,
      cost: tool.cost,
      recipe: [...tool.recipe],
      recipeNames: tool.recipe.map(id => CATALOG_BY_ID.get(id).name)
    }));
  }

  function findVisibleRecipe(key) {
    if (typeof key !== 'string') return null;
    const byId = VISIBLE_RECIPE_BY_ID.get(key);
    if (byId) return byId;
    return VISIBLE_RECIPE_TOOLS.find(tool => tool.name === key) || null;
  }

  function getRecipeScrollPrice(tool) {
    if (!tool) return 0;
    if (tool.tier === 2) return SYNTHESIS_RULES.tier2RecipeScrollPrice;
    return SYNTHESIS_RULES.recipeScrollPriceByGrade[tool.grade] ?? 0;
  }

  // 상점에서 구매 가능한 미해금 일반·2중 조합식서 목록. 비밀 조합식은 절대 제외한다.
  function getShopRecipeScrolls(state) {
    const discovered = state && state.discoveredRecipes instanceof Set ? state.discoveredRecipes : new Set();
    return VISIBLE_RECIPE_TOOLS
      .filter(tool => !discovered.has(tool.id))
      .map(tool => ({
        recipeId: tool.id,
        name: tool.name,
        grade: tool.grade,
        tier: tool.tier === 2 ? 2 : 1,
        price: getRecipeScrollPrice(tool)
      }));
  }

  // 조각을 지불하고 조합식서를 산다. 비밀 조합식 id/이름은 거부한다.
  function buyRecipeScroll(state, recipeId) {
    requireWorkshopState(state);
    if (typeof recipeId === 'string' && (HIDDEN_RECIPE_IDS.has(recipeId) || HIDDEN_RECIPE_NAMES.has(recipeId))) {
      return { ok: false, reason: 'hidden_not_for_sale', message: '비밀 조합식은 상점에서 팔지 않습니다.', state, inventory: state.inventory, recipeId: null, price: 0, spentPieces: 0, discoveredNew: false };
    }
    const tool = findVisibleRecipe(recipeId);
    if (!tool) {
      return { ok: false, reason: 'unknown_recipe', message: `알 수 없는 조합식입니다: ${recipeId}`, state, inventory: state.inventory, recipeId: null, price: 0, spentPieces: 0, discoveredNew: false };
    }
    if (state.discoveredRecipes.has(tool.id)) {
      return { ok: false, reason: 'already_discovered', message: `${tool.name} 조합식은 이미 알고 있습니다.`, state, inventory: state.inventory, recipeId: tool.id, price: 0, spentPieces: 0, discoveredNew: false };
    }
    const price = getRecipeScrollPrice(tool);
    if (state.inventory.pieces < price) {
      const missingPieces = price - state.inventory.pieces;
      return { ok: false, reason: 'insufficient_pieces', message: `잔향 조각이 부족합니다. ${missingPieces}조각 더 필요합니다.`, state, inventory: state.inventory, recipeId: tool.id, price, requiredPieces: price, ownedPieces: state.inventory.pieces, missingPieces, spentPieces: 0, discoveredNew: false };
    }
    state.inventory = { pieces: state.inventory.pieces - price, items: { ...state.inventory.items } };
    state.discoveredRecipes.add(tool.id);
    state.synthesisLog.push({ index: state.synthesisLog.length, type: 'scroll_purchase', status: 'success', recipeId: tool.id, spentPieces: price });
    return {
      ok: true, reason: null, message: `${tool.name} 조합식서를 ${price}조각에 구매했습니다.`,
      state, inventory: state.inventory, recipeId: tool.id,
      recipe: [...tool.recipe], recipeNames: tool.recipe.map(id => CATALOG_BY_ID.get(id).name),
      price, spentPieces: price, discoveredNew: true
    };
  }

  // 모험 보상으로 조합식을 개방한다. 비밀 조합식 id/이름은 거부한다.
  function unlockRecipeFromAdventure(state, recipeId) {
    requireWorkshopState(state);
    if (typeof recipeId === 'string' && (HIDDEN_RECIPE_IDS.has(recipeId) || HIDDEN_RECIPE_NAMES.has(recipeId))) {
      return { ok: false, reason: 'hidden_not_unlockable', message: '비밀 조합식은 모험 해금 대상이 아닙니다.', state, inventory: state.inventory, recipeId: null, recipe: null, discoveredNew: false };
    }
    const tool = findVisibleRecipe(recipeId);
    if (!tool) {
      return { ok: false, reason: 'unknown_recipe', message: `알 수 없는 조합식입니다: ${recipeId}`, state, inventory: state.inventory, recipeId: null, recipe: null, discoveredNew: false };
    }
    const already = state.discoveredRecipes.has(tool.id);
    if (!already) {
      state.discoveredRecipes.add(tool.id);
      state.synthesisLog.push({ index: state.synthesisLog.length, type: 'adventure_unlock', status: 'success', recipeId: tool.id, spentPieces: 0 });
    }
    return {
      ok: true, reason: null, alreadyDiscovered: already, discoveredNew: !already,
      message: already ? `${tool.name} 조합식은 이미 알고 있습니다.` : `모험 보상으로 ${tool.name} 조합식이 개방되었습니다.`,
      state, inventory: state.inventory, recipeId: tool.id,
      recipe: [...tool.recipe], recipeNames: tool.recipe.map(id => CATALOG_BY_ID.get(id).name)
    };
  }

  // 모험 보상 랜덤 조합식 개방. 풀에는 공개 조합식(1차 + 2중)만 들어가며 비밀 조합식은 절대 포함되지 않는다.
  function unlockRandomAdventureRecipe(state, rng = Math.random) {
    requireWorkshopState(state);
    const pool = VISIBLE_RECIPE_TOOLS.filter(tool => !state.discoveredRecipes.has(tool.id));
    if (pool.length === 0) {
      return { ok: false, reason: 'pool_empty', message: '개방할 조합식이 남아 있지 않습니다.', state, inventory: state.inventory, recipeId: null, recipe: null, discoveredNew: false };
    }
    const raw = typeof rng === 'function' ? Number(rng()) : 0;
    const clamped = Number.isFinite(raw) ? Math.min(Math.max(raw, 0), 0.999999999) : 0;
    const index = Math.min(pool.length - 1, Math.floor(clamped * pool.length));
    const tool = pool[index];
    return unlockRecipeFromAdventure(state, tool.id);
  }

  // 조합식 도감: 일반·2중 조합식 해금 현황 + 발견한 경우에만 비밀 조합식 표시(미발견 시 완전 미노출).
  function getVisibleRecipeBook(state) {
    const discovered = state && state.discoveredRecipes instanceof Set ? state.discoveredRecipes : new Set();
    const hiddenDiscovered = state && state.discoveredHiddenRecipes instanceof Set ? state.discoveredHiddenRecipes : new Set();
    const entries = VISIBLE_RECIPE_TOOLS.map(tool => {
      const isDiscovered = discovered.has(tool.id);
      const entry = {
        recipeId: tool.id,
        name: tool.name,
        grade: tool.grade,
        tier: tool.tier === 2 ? 2 : 1,
        discovered: isDiscovered,
        cost: tool.cost,
        recipe: isDiscovered ? [...tool.recipe] : null,
        recipeNames: isDiscovered ? tool.recipe.map(id => CATALOG_BY_ID.get(id).name) : null
      };
      if (isDiscovered) {
        entry.effectSummaries = tool.effects.filter(effect => effect.type !== '재료 계승').map(effect => effect.text);
      }
      return entry;
    });
    for (const hidden of HIDDEN_TOOLS) {
      if (hiddenDiscovered.has(hidden.id)) {
        entries.push({
          recipeId: hidden.id,
          name: hidden.name,
          grade: hidden.grade,
          tier: 'hidden',
          hidden: true,
          discovered: true,
          cost: hidden.cost,
          recipe: [...hidden.recipe],
          recipeNames: hidden.recipe.map(id => CATALOG_BY_ID.get(id).name),
          effectSummaries: hidden.effects.map(effect => effect.text)
        });
      }
    }
    return {
      entries,
      totalVisibleRecipes: VISIBLE_RECIPE_TOOLS.length,
      discoveredVisibleCount: VISIBLE_RECIPE_TOOLS.filter(tool => discovered.has(tool.id)).length
    };
  }

  /* ------------------------------------------------------------------ *
   *  대표 전투 훅 리졸버
   *  모두 전투 상태 객체를 받아 결과 보고를 돌려준다. 상태 객체는 제자리에서 갱신된다.
   * ------------------------------------------------------------------ */

  /* ---- 1. 최고의 히어로 피규어 (히어로 레드) ---- */

  const HERO_RED_FINISHER = Object.freeze({
    name: '〈최종 합체 일격〉',
    ignoreShield: true,
    guaranteedCrit: true,
    damageMultiplier: 2,
    burn: 4
  });

  function createHeroRedState({ equipped = true, allies } = {}) {
    const roster = (allies && allies.length ? allies : [
      { id: 'ally-1', hp: 30, maxHp: 30 },
      { id: 'ally-2', hp: 30, maxHp: 30 },
      { id: 'ally-3', hp: 30, maxHp: 30 },
      { id: 'ally-4', hp: 30, maxHp: 30 }
    ]).map(ally => ({
      id: ally.id,
      hp: ally.hp,
      maxHp: ally.maxHp ?? ally.hp,
      shield: ally.shield ?? 0
    }));
    return {
      equipped,
      stacks: 0,
      maxStacks: 5,
      allies: roster,
      extraActions: 0,
      partyDamageBonusPercent: 0,
      finisher: null,
      finisherCount: 0,
      crisisUsed: false,
      immunityTurns: 0
    };
  }

  function applyHeroRedFinisher(state, result) {
    state.stacks = 0;
    state.extraActions += 1;
    for (const ally of state.allies) ally.shield += 12;
    state.partyDamageBonusPercent = 25;
    state.finisher = { ...HERO_RED_FINISHER };
    state.finisherCount += 1;
    result.finisherTriggered = true;
    result.stacks = state.stacks;
    result.effects.push({
      kind: 'finisher',
      name: '변신 합체: 피날레',
      extraActions: 1,
      partyShield: 12,
      partyDamagePercent: 25,
      nextAttack: { ...HERO_RED_FINISHER }
    });
  }

  // event: 'allyHit' | 'crit' | 'lethal'(문자열) 또는 { type, allyId }.
  function resolveHeroRedTrigger(state, event) {
    const payload = typeof event === 'string' ? { type: event } : (event || {});
    const type = payload.type;
    const result = {
      ok: true, event: type, reason: null,
      stackGained: 0, stacks: state.stacks,
      finisherTriggered: false, crisisTriggered: false,
      survivedAllyId: null, hpSetTo: null, immunityTurns: 0,
      effects: []
    };
    if (!state.equipped) {
      result.ok = false;
      result.reason = 'not_equipped';
      return result;
    }
    if (type === 'allyHit' || type === 'crit') {
      state.stacks = Math.min(state.maxStacks, state.stacks + 1);
      result.stackGained = 1;
      result.stacks = state.stacks;
      if (state.stacks >= state.maxStacks) applyHeroRedFinisher(state, result);
      return result;
    }
    if (type === 'lethal') {
      if (state.crisisUsed) {
        result.ok = false;
        result.reason = 'crisis_already_used';
        return result;
      }
      state.crisisUsed = true;
      const ally = payload.allyId ? state.allies.find(a => a.id === payload.allyId) : state.allies[0];
      if (ally) ally.hp = 1;
      state.immunityTurns = 1;
      state.stacks = state.maxStacks;
      result.crisisTriggered = true;
      result.survivedAllyId = ally ? ally.id : null;
      result.hpSetTo = 1;
      result.immunityTurns = 1;
      result.effects.push({
        kind: 'crisis',
        name: '주인공 보정',
        survivedAllyId: result.survivedAllyId,
        hpSetTo: 1,
        filledStacks: state.maxStacks,
        immunityTurns: 1
      });
      result.stacks = state.stacks;
      if (state.stacks >= state.maxStacks) applyHeroRedFinisher(state, result);
      return result;
    }
    result.ok = false;
    result.reason = 'unknown_event';
    return result;
  }

  // 〈최종 합체 일격〉 소비: 다음 공격 하나에 ×2(피해 2배) × 1.25(피해 +25%)를 적용한다.
  // 확정 치명타 배율은 엔진의 치명타 처리에 맡기고 여기서는 플래그만 세운다.
  function consumeHeroRedFinisher(state, attack = {}) {
    if (!state.finisher) return { ok: false, reason: 'no_finisher', state, attack: null };
    const baseDamage = Number(attack.baseDamage ?? attack.damage ?? 0);
    const multiplier = state.finisher.damageMultiplier * (1 + state.partyDamageBonusPercent / 100);
    const resolved = {
      name: state.finisher.name,
      baseDamage,
      damage: Math.round(baseDamage * multiplier),
      damageMultiplier: multiplier,
      ignoreShield: state.finisher.ignoreShield,
      guaranteedCrit: state.finisher.guaranteedCrit,
      critMultiplierApplied: false,
      burn: state.finisher.burn,
      targetId: attack.targetId ?? null
    };
    state.finisher = null;
    state.partyDamageBonusPercent = 0;
    return { ok: true, reason: null, state, attack: resolved };
  }

  /* ---- 4. 절취선 사냥개의 이빨 (일반 적 처형 · 강적/보스/전설 제한) ---- */

  const EXECUTABLE_TIERS = Object.freeze(['일반']);
  const EXECUTE_PROTECTED_TIERS = Object.freeze(['강적', '보스', '전설']);
  const PERFORATION_THRESHOLD_PERCENT = 15;
  const PERFORATION_MARK_DAMAGE_PERCENT = 20;
  const PERFORATION_PROTECTED_FIXED_PERCENT = 10;

  function createPerforationState({ equipped = true } = {}) {
    return {
      equipped,
      lastTargetId: null,
      consecutiveHits: 0,
      marks: {},
      marksApplied: 0,
      executions: 0
    };
  }

  // target: { id, name?, tier: '일반' | '강적' | '보스' | '전설', hp, maxHp }
  // 이번 호출은 대상에 대한 공격 1회를 뜻한다.
  function resolvePerforationExecute(state, target) {
    const tier = target && target.tier ? target.tier : null;
    const maxHp = Number(target?.maxHp ?? target?.hp ?? 0);
    const hp = Number(target?.hp ?? 0);
    const targetId = target?.id ?? null;
    const result = {
      ok: true, reason: null,
      targetId, tier,
      hpBefore: hp, hpAfter: hp,
      hpRatio: maxHp > 0 ? hp / maxHp : 0,
      consecutiveHits: 0,
      markApplied: false,
      markDamagePercent: 0,
      executed: false,
      executedTier: null,
      protectedByTier: false,
      fixedBonusDamagePercent: 0,
      totalDamageBonusPercent: 0,
      mindGained: 0
    };
    if (!state.equipped) {
      result.ok = false;
      result.reason = 'not_equipped';
      return result;
    }
    if (state.lastTargetId === targetId) state.consecutiveHits += 1;
    else { state.lastTargetId = targetId; state.consecutiveHits = 1; }
    result.consecutiveHits = state.consecutiveHits;

    if (state.consecutiveHits >= 2) {
      if (!state.marks[targetId]) {
        state.marks[targetId] = true;
        state.marksApplied += 1;
        result.markApplied = true;
      }
      result.markDamagePercent = PERFORATION_MARK_DAMAGE_PERCENT;
    }

    const atOrBelowThreshold = maxHp > 0 && hp * 100 <= maxHp * PERFORATION_THRESHOLD_PERCENT;
    if (!atOrBelowThreshold) {
      result.reason = 'above_threshold';
      result.totalDamageBonusPercent = result.markDamagePercent;
      return result;
    }

    if (EXECUTABLE_TIERS.includes(tier)) {
      result.executed = true;
      result.executedTier = tier;
      result.hpAfter = 0;
      result.mindGained = 4;
      result.reason = 'executed';
      state.executions += 1;
      delete state.marks[targetId];
      result.totalDamageBonusPercent = result.markDamagePercent;
      return result;
    }

    // 강적·보스·전설(그리고 목록에 없는 등급)은 처형 면역. 대신 절취선 고정 추가 피해 +10%.
    result.protectedByTier = true;
    result.fixedBonusDamagePercent = PERFORATION_PROTECTED_FIXED_PERCENT;
    result.reason = EXECUTE_PROTECTED_TIERS.includes(tier) ? 'protected_tier' : 'unlisted_tier_protected';
    result.totalDamageBonusPercent = result.markDamagePercent + result.fixedBonusDamagePercent;
    return result;
  }

  /* ---- 3. 미색 기계식 마스크 (초회복 가동 · 봉합) ---- */

  function createMachineMaskState({ hp = 30, maxHp = 40, debuffs = [] } = {}) {
    return { hp, maxHp, heat: 0, debuffs: [...debuffs], sutureUsed: false, roundEndsResolved: 0 };
  }

  function resolveMachineMaskRoundEnd(state) {
    const missing = Math.max(0, state.maxHp - state.hp);
    const heal = Math.min(8, Math.floor(missing * 0.25));
    state.hp = Math.min(state.maxHp, state.hp + heal);
    state.heat += 1;
    state.roundEndsResolved += 1;
    return { ok: true, healed: heal, heatGained: 1, heat: state.heat, hp: state.hp, maxHp: state.maxHp };
  }

  function resolveMachineMaskSuture(state) {
    if (state.sutureUsed) return { ok: false, reason: 'already_used_this_battle', healed: 0, heatSpent: 0, removedDebuff: null };
    if (state.heat <= 0) return { ok: false, reason: 'no_heat', healed: 0, heatSpent: 0, removedDebuff: null };
    const heatSpent = state.heat;
    const heal = Math.min(heatSpent * 4, Math.max(0, state.maxHp - state.hp));
    state.hp += heal;
    state.heat = 0;
    const removedDebuff = state.debuffs.length ? state.debuffs.shift() : null;
    state.sutureUsed = true;
    return { ok: true, reason: null, healed: heal, heatSpent, removedDebuff, hp: state.hp, heat: state.heat };
  }

  /* ---- 2. 불굴의 검은 반바지 (부러지지 않는 허리 · 기합!) ---- */

  function createBlackShortsState({ hp = 10, maxHp = 30, shield = 0, mind = 0 } = {}) {
    return { hp, maxHp, shield, mind, deathSaveUsed: false, spiritUsed: false, nextAttackFlatBonus: 0 };
  }

  function resolveBlackShortsDeathSave(state) {
    if (state.deathSaveUsed) return { ok: false, reason: 'already_used_this_battle', hp: state.hp };
    state.deathSaveUsed = true;
    state.hp = 1;
    state.shield += 14;
    state.mind += 8;
    return { ok: true, reason: null, hp: 1, shieldGained: 14, shield: state.shield, mindGained: 8, mind: state.mind };
  }

  function resolveBlackShortsSpirit(state, { damageTaken = 0 } = {}) {
    if (state.spiritUsed) return { ok: false, reason: 'already_used_this_battle', fixedBonusAdded: 0, fixedBonusNextAttack: state.nextAttackFlatBonus };
    state.spiritUsed = true;
    const bonus = Math.floor(Math.max(0, damageTaken) * 0.5);
    state.nextAttackFlatBonus += bonus;
    return { ok: true, reason: null, fixedBonusAdded: bonus, fixedBonusNextAttack: state.nextAttackFlatBonus, redirectingPartyAttacksThisRound: true };
  }

  /* ---- 7. 이름을 지운 호적부 (빈칸의 무게 · 이름 소거) ---- */

  function createRegistryState() {
    return { stacks: 0, maxStacks: 3, partyDamageBonusPercent: 0, partyDamageReductionPercent: 0, shield: 0, mind: 0, nextHitHalved: false, nameErasureUsed: false };
  }

  function resolveRegistryDownedAlly(state) {
    const before = state.stacks;
    state.stacks = Math.min(state.maxStacks, state.stacks + 1);
    state.partyDamageBonusPercent = state.stacks * 12;
    state.partyDamageReductionPercent = state.stacks * 8;
    return {
      ok: true, stackGained: state.stacks - before, stacks: state.stacks, capped: before === state.stacks,
      partyDamageBonusPercent: state.partyDamageBonusPercent,
      partyDamageReductionPercent: state.partyDamageReductionPercent
    };
  }

  function resolveRegistryNameErasure(state, target = {}) {
    if (state.nameErasureUsed) return { ok: false, reason: 'already_used_this_battle', sealedTurns: 0, shield: state.shield, mindGained: 0, nextHitHalved: state.nextHitHalved };
    state.nameErasureUsed = true;
    state.shield += 12;
    state.mind += 8;
    state.nextHitHalved = true;
    if (target && typeof target === 'object') target.sealedTurns = 2;
    return { ok: true, reason: null, targetId: target?.id ?? null, sealedTurns: 2, sealStackGain: true, shieldGained: 12, shield: state.shield, mindGained: 8, mind: state.mind, nextHitHalved: true };
  }

  /* ---- 5. 흰색 미로의 실타래 (되감기 · 길 잃기) ---- */

  function createWhiteMazeState({ equipped = true, shield = 0, mind = 0 } = {}) {
    return {
      equipped,
      shield,
      mind,
      lastRoundStartShield: null,
      roundStartsResolved: 0,
      speedDownCount: 0,
      debuffsApplied: 0,
      lostWayUsed: false
    };
  }

  // 라운드 시작: 직전 라운드 시작 보호막의 50%(내림)를 재생한다. 첫 라운드는 기록만 한다.
  function resolveWhiteMazeRoundStart(state) {
    const result = {
      ok: true, reason: null,
      previousRoundStartShield: state.lastRoundStartShield,
      restored: 0, shieldBefore: state.shield, shield: state.shield,
      roundStartShieldRecorded: state.lastRoundStartShield
    };
    if (!state.equipped) { result.ok = false; result.reason = 'not_equipped'; return result; }
    const previous = state.lastRoundStartShield;
    const restored = previous === null ? 0 : Math.floor(previous * 0.5);
    state.shield += restored;
    state.lastRoundStartShield = state.shield;
    state.roundStartsResolved += 1;
    result.restored = restored;
    result.shield = state.shield;
    result.roundStartShieldRecorded = state.lastRoundStartShield;
    return result;
  }

  // 보호막이 깨졌을 때: 공격자 명중 감소 + 공격자 속도 -3 (1턴) + 피해 감소 디버프를 부여한다.
  function resolveWhiteMazeShieldBreak(state, attacker = {}) {
    const result = {
      ok: true, reason: null, shield: 0, attackerId: null,
      attackerAccuracyDown: false, attackerSpeedDelta: 0, speedDownTurns: 0,
      debuffApplied: null, speedDownCount: state.speedDownCount, debuffsApplied: state.debuffsApplied
    };
    if (!state.equipped) { result.ok = false; result.reason = 'not_equipped'; return result; }
    state.shield = 0;
    state.speedDownCount += 1;
    state.debuffsApplied += 1;
    if (attacker && typeof attacker === 'object') {
      attacker.accuracyDown = true;
      attacker.speedDelta = (Number(attacker.speedDelta) || 0) - 3;
      attacker.speedDownTurns = 1;
      if (!Array.isArray(attacker.debuffs)) attacker.debuffs = [];
      if (!attacker.debuffs.includes('피해 감소')) attacker.debuffs.push('피해 감소');
      result.attackerId = attacker.id ?? null;
    }
    result.attackerAccuracyDown = true;
    result.attackerSpeedDelta = -3;
    result.speedDownTurns = 1;
    result.debuffApplied = '피해 감소';
    result.speedDownCount = state.speedDownCount;
    result.debuffsApplied = state.debuffsApplied;
    return result;
  }

  // 사용(전투당 1회): 적 1명의 강화/버프 1개를 무효화하고 정신력 +6 + 대상 다음 타겟팅/어그로 혼란 부여.
  function resolveWhiteMazeLoseWay(state, target = {}) {
    const result = {
      ok: true, reason: null, targetId: target?.id ?? null,
      nullifiedBuff: null, buffsRemaining: null,
      aggroConfusionApplied: false,
      mindGained: 0, mind: state.mind
    };
    if (!state.equipped) { result.ok = false; result.reason = 'not_equipped'; return result; }
    if (state.lostWayUsed) { result.ok = false; result.reason = 'already_used_this_battle'; return result; }
    state.lostWayUsed = true;
    if (target && Array.isArray(target.buffs)) {
      result.nullifiedBuff = target.buffs.length ? target.buffs.shift() : null;
      result.buffsRemaining = target.buffs.length;
    }
    if (target && typeof target === 'object') {
      target.aggroConfusedNextTurn = true;
      result.aggroConfusionApplied = true;
    }
    state.mind += 6;
    result.mindGained = 6;
    result.mind = state.mind;
    return result;
  }

  /* ---- 6. 빈 관을 끄는 종 (물이 차오른다 · 만조의 종) ---- */

  function createEmptyCoffinState({ equipped = true, hp = 30, maxHp = 30, shield = 0 } = {}) {
    return {
      equipped, hp, maxHp, shield,
      floodStacks: 0, maxFloodStacks: 4,
      healthLossEvents: 0, tideUsed: false, enemySpeedDownAll: false,
      enemySpeedDelta: 0, speedDownTurns: 0
    };
  }

  // 체력을 지불하거나 잃을 때마다 침수 +1(최대 4). amount는 이번 이벤트에서 잃거나 지불한 체력.
  function resolveEmptyCoffinHealthLoss(state, { amount = 0 } = {}) {
    const result = {
      ok: true, reason: null, healthLost: 0, stackGained: 0,
      stacks: state.floodStacks, capped: false
    };
    if (!state.equipped) { result.ok = false; result.reason = 'not_equipped'; return result; }
    const lost = Number(amount) || 0;
    if (lost <= 0) { result.ok = false; result.reason = 'no_health_lost'; return result; }
    state.healthLossEvents += 1;
    const before = state.floodStacks;
    state.floodStacks = Math.min(state.maxFloodStacks, state.floodStacks + 1);
    result.healthLost = lost;
    result.stackGained = state.floodStacks - before;
    result.stacks = state.floodStacks;
    result.capped = state.floodStacks === before;
    return result;
  }

  // 매 공격 시 침수 중첩당 고정 추가 피해 +2.
  function resolveEmptyCoffinAttack(state, attack = {}) {
    const result = {
      ok: true, reason: null, stacks: state.floodStacks,
      flatBonusPerStack: 2, flatBonus: 0, baseDamage: 0, totalDamage: 0
    };
    if (!state.equipped) { result.ok = false; result.reason = 'not_equipped'; return result; }
    const baseDamage = Number(attack.baseDamage ?? attack.damage ?? 0);
    const flatBonus = state.floodStacks * 2;
    result.baseDamage = baseDamage;
    result.flatBonus = flatBonus;
    result.totalDamage = baseDamage + flatBonus;
    return result;
  }

  // 사용(전투당 1회): 체력 8 지불 → 침수 4중첩 · 임시 보호막 18 · 적 전체 속도 -2 (1턴).
  function resolveEmptyCoffinTideOfBell(state) {
    const result = {
      ok: true, reason: null, healthPaid: 0, hp: state.hp,
      stacksBefore: state.floodStacks, stacks: state.floodStacks,
      shieldGained: 0, shield: state.shield, enemySpeedDownAll: false,
      enemySpeedDelta: 0, speedDownTurns: 0
    };
    if (!state.equipped) { result.ok = false; result.reason = 'not_equipped'; return result; }
    if (state.tideUsed) { result.ok = false; result.reason = 'already_used_this_battle'; return result; }
    if (state.hp <= 8) { result.ok = false; result.reason = 'insufficient_hp'; return result; }
    state.tideUsed = true;
    state.hp -= 8;
    state.floodStacks = state.maxFloodStacks;
    state.shield += 18;
    state.enemySpeedDownAll = true;
    state.enemySpeedDelta = -2;
    state.speedDownTurns = 1;
    result.healthPaid = 8;
    result.hp = state.hp;
    result.stacks = state.floodStacks;
    result.shieldGained = 18;
    result.shield = state.shield;
    result.enemySpeedDownAll = true;
    result.enemySpeedDelta = -2;
    result.speedDownTurns = 1;
    return result;
  }

  /* ---- 8. 미식가의 상차림 (값을 치르고 먹다 · 만찬 배분) ---- */

  function createGourmetState({ equipped = true, hp = 30, maxHp = 30, party } = {}) {
    const roster = (party && party.length ? party : [
      { id: 'ally-1', hp: 20, maxHp: 30 },
      { id: 'ally-2', hp: 30, maxHp: 30 }
    ]).map(ally => ({ id: ally.id, hp: ally.hp, maxHp: ally.maxHp ?? ally.hp }));
    return {
      equipped, hp, maxHp, party: roster, mind: 0,
      banquetUsed: false, healsResolved: 0, partyDamageBonusThisRound: 0
    };
  }

  // event: 'kill' | 'forceMax' (또는 { type }). 가장 많이 다친 아군 1명을 10 회복, 정신력 +4.
  function resolveGourmetTrigger(state, event) {
    const payload = typeof event === 'string' ? { type: event } : (event || {});
    const type = payload.type;
    const result = {
      ok: true, event: type, reason: null, triggered: false,
      healedAllyId: null, healed: 0,
      mindGained: 0, mind: state.mind,
      partyDamageBonusThisRound: state.partyDamageBonusThisRound
    };
    if (!state.equipped) { result.ok = false; result.reason = 'not_equipped'; return result; }
    if (type !== 'kill' && type !== 'forceMax') { result.ok = false; result.reason = 'unknown_event'; return result; }
    result.triggered = true;
    let target = null;
    let maxMissing = 0;
    for (const ally of state.party) {
      if (ally.hp <= 0) continue;
      const missing = Math.max(0, ally.maxHp - ally.hp);
      if (missing > maxMissing) { maxMissing = missing; target = ally; }
    }
    if (target) {
      const healed = Math.min(10, maxMissing);
      target.hp += healed;
      result.healedAllyId = target.id;
      result.healed = healed;
    }
    state.mind += 4;
    state.healsResolved += 1;
    result.mindGained = 4;
    result.mind = state.mind;
    return result;
  }

  // 사용(전투당 1회): 체력 8 지불 → 아군 전체 체력 8 회복 + 이번 라운드 피해 +15%.
  function resolveGourmetBanquet(state) {
    const result = {
      ok: true, reason: null, healthPaid: 0, hp: state.hp,
      healed: [], totalHealed: 0, partyDamageBonusThisRound: 0
    };
    if (!state.equipped) { result.ok = false; result.reason = 'not_equipped'; return result; }
    if (state.banquetUsed) { result.ok = false; result.reason = 'already_used_this_battle'; return result; }
    if (state.hp <= 8) { result.ok = false; result.reason = 'insufficient_hp'; return result; }
    state.banquetUsed = true;
    state.hp -= 8;
    result.healthPaid = 8;
    result.hp = state.hp;
    for (const ally of state.party) {
      const missing = Math.max(0, ally.maxHp - ally.hp);
      const healed = Math.min(8, missing);
      ally.hp += healed;
      result.healed.push({ id: ally.id, healed });
      result.totalHealed += healed;
    }
    state.partyDamageBonusThisRound = 15;
    result.partyDamageBonusThisRound = 15;
    return result;
  }

  function resetGourmetRoundBonus(state) {
    state.partyDamageBonusThisRound = 0;
    return { ok: true, partyDamageBonusThisRound: 0 };
  }

  /* ---- 9. 녹슨 검표원의 펀치 (정차 검표) ---- */

  function createRustyPunchState({ equipped = true } = {}) {
    return { equipped, used: false };
  }

  // 사용(전투당 1회): 적 1명의 다음 공격 무효화 + `정차` 1턴(다음 공격 무효화 + 대상 속도 -4 (1턴)).
  function resolveRustyPunchUse(state, target = {}) {
    const result = {
      ok: true, reason: null, targetId: null,
      nullifiedNextAttack: false, statusApplied: null,
      targetSpeedDelta: 0, speedDownTurns: 0,
      used: state.used
    };
    if (!state.equipped) { result.ok = false; result.reason = 'not_equipped'; return result; }
    if (state.used) { result.ok = false; result.reason = 'already_used_this_battle'; return result; }
    if (!target || typeof target !== 'object' || !target.id) { result.ok = false; result.reason = 'no_target'; return result; }
    state.used = true;
    target.nextAttackNullified = (Number(target.nextAttackNullified) || 0) + 1;
    if (!target.statuses || typeof target.statuses !== 'object') target.statuses = {};
    target.statuses['정차'] = 1;
    target.speedDelta = (Number(target.speedDelta) || 0) - 4;
    target.speedDownTurns = 1;
    result.targetId = target.id;
    result.nullifiedNextAttack = true;
    result.statusApplied = { name: '정차', turns: 1, speedDelta: -4 };
    result.targetSpeedDelta = -4;
    result.speedDownTurns = 1;
    result.used = true;
    return result;
  }

  /* ---- 10. 젖은 성냥갑 (한 개비의 불씨) ---- */

  function createWetMatchboxState({ equipped = true, wet = false } = {}) {
    return { equipped, wet, lastAttackRound: null, burnsApplied: 0, bonusAttacks: 0, misfires: 0 };
  }

  // round: 현재 라운드 번호. target: { id?, burnStacks? }. wet: 물/침수 상태 여부(생략 시 state.wet).
  function resolveWetMatchboxAttack(state, { round = 1, target = {}, wet } = {}) {
    const targetBurnStacks = Number(target?.burnStacks) || 0;
    const result = {
      ok: true, reason: null, round, targetId: target?.id ?? null,
      firstAttackThisRound: false, misfired: false,
      alreadyBurning: targetBurnStacks > 0, burnApplied: 0, bonusDamagePercent: 0,
      targetBurnStacksAfter: targetBurnStacks
    };
    if (!state.equipped) { result.ok = false; result.reason = 'not_equipped'; return result; }
    if (state.lastAttackRound === round) { result.ok = false; result.reason = 'already_attacked_this_round'; return result; }
    state.lastAttackRound = round;
    result.firstAttackThisRound = true;
    const isWet = wet === undefined ? Boolean(state.wet) : Boolean(wet);
    if (isWet) {
      state.misfires += 1;
      result.misfired = true;
      result.reason = 'misfired_wet';
      return result;
    }
    if (target && typeof target === 'object') {
      target.burnStacks = targetBurnStacks + 1;
      result.targetBurnStacksAfter = target.burnStacks;
    }
    result.burnApplied = 1;
    state.burnsApplied += 1;
    if (targetBurnStacks > 0) {
      result.bonusDamagePercent = 12;
      state.bonusAttacks += 1;
    }
    return result;
  }

  /* ---- 11. 남겨 둔 우산 (기울어진 우산) ---- */

  function createUmbrellaState({ equipped = true, hp = 30, maxHp = 30, defense = 0, shield = 0 } = {}) {
    return {
      equipped, hp, maxHp, defense, shield,
      nextTurnDefenseBonus: 0, redirects: 0, totalRedirected: 0
    };
  }

  // ally: { id, hp, maxHp, adjacent? }. damage: 이번 피격 피해량.
  function resolveUmbrellaAllyHit(state, { ally, damage = 0 } = {}) {
    const dmg = Math.max(0, Number(damage) || 0);
    const result = {
      ok: true, reason: null, allyId: ally?.id ?? null, triggered: false,
      incomingDamage: dmg, redirectedDamage: 0, allyDamageTaken: dmg,
      selfHp: state.hp, nextTurnDefenseBonus: state.nextTurnDefenseBonus
    };
    if (!state.equipped) { result.ok = false; result.reason = 'not_equipped'; return result; }
    if (!ally || typeof ally !== 'object') { result.ok = false; result.reason = 'no_ally'; return result; }
    if (ally.adjacent === false) { result.reason = 'not_adjacent'; return result; }
    const allyRatio = ally.maxHp > 0 ? ally.hp / ally.maxHp : 0;
    const selfRatio = state.maxHp > 0 ? state.hp / state.maxHp : 0;
    if (!(allyRatio < selfRatio)) { result.reason = 'ally_hp_ratio_not_lower'; return result; }
    const redirected = Math.floor(dmg * 0.3);
    state.hp = Math.max(0, state.hp - redirected);
    state.nextTurnDefenseBonus = 4;
    state.redirects += 1;
    state.totalRedirected += redirected;
    result.triggered = true;
    result.redirectedDamage = redirected;
    result.allyDamageTaken = dmg - redirected;
    result.selfHp = state.hp;
    result.nextTurnDefenseBonus = 4;
    return result;
  }

  /* ---- 12. 깨진 시계태엽 (어긋난 박자) ---- */

  function createBrokenClockworkState({ equipped = true, speed = 0 } = {}) {
    return { equipped, baseSpeed: speed, speed, nextSkillCostReduction: 0, damageTakenPercent: 0, round: 0, mode: null };
  }

  // 짝수 라운드: 행동 속도 +3 · 다음 스킬 코스트 -1 / 홀수 라운드: 받는 피해 +10%.
  function resolveBrokenClockworkRoundStart(state, round) {
    const r = Number.isInteger(round) ? round : state.round + 1;
    const even = r % 2 === 0;
    const result = {
      ok: true, reason: null, round: r, mode: even ? 'even' : 'odd',
      speedBonus: 0, speed: state.speed, nextSkillCostReduction: 0, damageTakenPercent: 0
    };
    if (!state.equipped) { result.ok = false; result.reason = 'not_equipped'; return result; }
    state.round = r;
    state.mode = result.mode;
    if (even) {
      state.speed = state.baseSpeed + 3;
      state.nextSkillCostReduction = 1;
      state.damageTakenPercent = 0;
      result.speedBonus = 3;
      result.nextSkillCostReduction = 1;
    } else {
      state.speed = state.baseSpeed;
      state.nextSkillCostReduction = 0;
      state.damageTakenPercent = 10;
      result.damageTakenPercent = 10;
    }
    result.speed = state.speed;
    return result;
  }

  function resolveBrokenClockworkTakeDamage(state, { damage = 0 } = {}) {
    const base = Math.max(0, Number(damage) || 0);
    const percent = state.damageTakenPercent || 0;
    const damageTaken = Math.floor(base * (100 + percent) / 100);
    return {
      ok: state.equipped !== false, reason: state.equipped === false ? 'not_equipped' : null,
      round: state.round, mode: state.mode, damageTakenPercent: percent,
      damage, damageTaken
    };
  }

  // 다음 스킬 1회에 한해 코스트 -1(최소 0)을 적용하고 감소치를 소모한다.
  function resolveBrokenClockworkSkillUse(state, { cost = 0 } = {}) {
    const baseCost = Math.max(0, Number(cost) || 0);
    const reduction = Math.min(state.nextSkillCostReduction || 0, baseCost);
    const paidCost = baseCost - reduction;
    state.nextSkillCostReduction = 0;
    return { ok: true, reason: null, round: state.round, baseCost, reduction, paidCost };
  }

  /* ---- 13. 피 묻은 영수증 (외상 장부 · 청구 폭발) ---- */

  function createBloodyReceiptState({ equipped = true } = {}) {
    return { equipped, hpLostAccumulated: 0, debt: 0, burstUsed: false, piecesEarned: 0 };
  }

  // 전투 중 잃은 체력 5마다 `미수금` +1.
  function resolveBloodyReceiptHealthLost(state, amount) {
    const raw = typeof amount === 'object' && amount !== null ? amount.amount : amount;
    const lost = Math.max(0, Number(raw) || 0);
    const result = {
      ok: true, reason: null, hpLost: lost, stacksGained: 0,
      debt: state.debt, remainder: state.hpLostAccumulated
    };
    if (!state.equipped) { result.ok = false; result.reason = 'not_equipped'; return result; }
    if (lost <= 0) { result.ok = false; result.reason = 'no_health_lost'; return result; }
    state.hpLostAccumulated += lost;
    const gained = Math.floor(state.hpLostAccumulated / 5);
    state.hpLostAccumulated %= 5;
    state.debt += gained;
    result.stacksGained = gained;
    result.debt = state.debt;
    result.remainder = state.hpLostAccumulated;
    return result;
  }

  // 전투 종료: `미수금`만큼 조각 추가 획득(최대 +12조각).
  function resolveBloodyReceiptBattleEnd(state) {
    const result = { ok: true, reason: null, debt: state.debt, piecesGained: 0, capped: false, piecesEarned: state.piecesEarned };
    if (!state.equipped) { result.ok = false; result.reason = 'not_equipped'; return result; }
    const pieces = Math.min(12, state.debt);
    state.piecesEarned += pieces;
    result.piecesGained = pieces;
    result.capped = state.debt > 12;
    result.piecesEarned = state.piecesEarned;
    return result;
  }

  // 사용(1회): `미수금` 전량 소모 → 중첩당 고정 피해 +3.
  function resolveBloodyReceiptBurst(state) {
    const result = { ok: true, reason: null, spentDebt: 0, flatDamage: 0, debt: state.debt, burstUsed: state.burstUsed };
    if (!state.equipped) { result.ok = false; result.reason = 'not_equipped'; return result; }
    if (state.burstUsed) { result.ok = false; result.reason = 'already_used_this_battle'; return result; }
    if (state.debt <= 0) { result.ok = false; result.reason = 'no_debt'; return result; }
    state.burstUsed = true;
    result.spentDebt = state.debt;
    result.flatDamage = state.debt * 3;
    state.debt = 0;
    result.debt = 0;
    result.burstUsed = true;
    return result;
  }

  /* ---- 14. 오방색 부적 (오방 수호) ---- */

  function createObangCharmState({ equipped = true, mind = 0, allies } = {}) {
    const roster = (allies && allies.length ? allies : [
      { id: 'ally-1', mind: 0 },
      { id: 'ally-2', mind: 0 }
    ]).map(ally => ({ id: ally.id, mind: ally.mind ?? 0, obang: 0 }));
    return { equipped, mind, allies: roster, buffsGranted: 0, immunitiesTriggered: 0 };
  }

  // 라운드 시작: 아군 1명에게 `오방`(다음 디버프 1회 완전 면역)을 자동 부여한다.
  function resolveObangCharmRoundStart(state, { allyId } = {}) {
    const result = { ok: true, reason: null, grantedTo: null, obang: 0 };
    if (!state.equipped) { result.ok = false; result.reason = 'not_equipped'; return result; }
    const ally = allyId
      ? state.allies.find(a => a.id === allyId)
      : (state.allies.find(a => a.obang <= 0) || state.allies[0]);
    if (!ally) { result.ok = false; result.reason = 'no_ally'; return result; }
    ally.obang = 1;
    state.buffsGranted += 1;
    result.grantedTo = ally.id;
    result.obang = ally.obang;
    return result;
  }

  // 디버프가 들어오려 할 때 호출. `오방`이 있으면 완전 면역 → 시전자 정신력 +5, 공격자 방어 -10%.
  function resolveObangCharmDebuffAttempt(state, { allyId, attacker = {} } = {}) {
    const result = {
      ok: true, reason: null, allyId: allyId ?? null, blocked: false,
      mindGained: 0, mind: state.mind, attackerDefensePercent: 0, attackerDefenseModifierPercent: null
    };
    if (!state.equipped) { result.ok = false; result.reason = 'not_equipped'; return result; }
    const ally = allyId ? state.allies.find(a => a.id === allyId) : state.allies.find(a => a.obang > 0);
    if (!ally) { result.ok = false; result.reason = 'no_ally'; return result; }
    result.allyId = ally.id;
    if (ally.obang <= 0) { result.reason = 'no_obang'; return result; }
    ally.obang -= 1;
    state.mind += 5;
    state.immunitiesTriggered += 1;
    if (attacker && typeof attacker === 'object') {
      attacker.defenseModifierPercent = (Number(attacker.defenseModifierPercent) || 0) - 10;
      attacker.defenseDebuffed = true;
      result.attackerDefenseModifierPercent = attacker.defenseModifierPercent;
    }
    result.blocked = true;
    result.mindGained = 5;
    result.mind = state.mind;
    result.attackerDefensePercent = -10;
    return result;
  }

  /* ---- 15. 거울 속 도장 (복제 날인) ---- */

  function createMirrorStampState({ equipped = true } = {}) {
    return { equipped, used: false, lastUsedTurn: null, copiesResolved: 0 };
  }

  // 전투당 1회 · 연속 2턴 사용 불가 · 코스트 0. lastAttackSkill: { name, baseDamage }.
  function resolveMirrorStampUse(state, { lastAttackSkill = null, turn = 1 } = {}) {
    const result = {
      ok: true, reason: null, turn, copiedSkillName: null, powerPercent: 50, cost: 0,
      immediate: false, baseDamage: 0, damage: 0
    };
    if (!state.equipped) { result.ok = false; result.reason = 'not_equipped'; return result; }
    if (state.used) { result.ok = false; result.reason = 'already_used_this_battle'; return result; }
    if (state.lastUsedTurn !== null && turn - state.lastUsedTurn <= 1) { result.ok = false; result.reason = 'consecutive_turn_forbidden'; return result; }
    if (!lastAttackSkill || typeof lastAttackSkill !== 'object') { result.ok = false; result.reason = 'no_skill_to_copy'; return result; }
    state.used = true;
    state.lastUsedTurn = turn;
    state.copiesResolved += 1;
    const baseDamage = Number(lastAttackSkill.baseDamage ?? lastAttackSkill.damage ?? 0);
    result.copiedSkillName = lastAttackSkill.name ?? null;
    result.baseDamage = baseDamage;
    result.damage = Math.floor(baseDamage * 0.5);
    result.immediate = true;
    return result;
  }

  /* ---- 16. 멈추지 않는 톱니 심장 (피로 도는 톱니) ---- */

  function createTickingHeartState({ equipped = true, hp = 30, maxHp = 30 } = {}) {
    return {
      equipped, hp, maxHp, mind: 0, hpPaidThisTurn: 0,
      turnsPaid: 0, kills: 0, attackDamagePercent: 0, critRatePercent: 0
    };
  }

  // 매 턴 시작: 체력 4 자동 지불 → 모든 공격 피해 +30% · 치명타율 +20%.
  function resolveTickingHeartTurnStart(state) {
    const result = { ok: true, reason: null, hpPaid: 0, hp: state.hp, attackDamagePercent: 0, critRatePercent: 0 };
    if (!state.equipped) { result.ok = false; result.reason = 'not_equipped'; return result; }
    if (state.hp <= 0) { result.ok = false; result.reason = 'no_hp'; return result; }
    const paid = Math.min(4, state.hp);
    state.hp -= paid;
    state.hpPaidThisTurn = paid;
    state.turnsPaid += 1;
    state.attackDamagePercent = 30;
    state.critRatePercent = 20;
    result.hpPaid = paid;
    result.hp = state.hp;
    result.attackDamagePercent = 30;
    result.critRatePercent = 20;
    return result;
  }

  // 처치 시 이번 턴 지불한 체력을 되돌려받고 정신력 +6.
  function resolveTickingHeartKill(state) {
    const result = { ok: true, reason: null, refundedHp: 0, hp: state.hp, mindGained: 0, mind: state.mind };
    if (!state.equipped) { result.ok = false; result.reason = 'not_equipped'; return result; }
    const refund = state.hpPaidThisTurn;
    state.hp = Math.min(state.maxHp, state.hp + refund);
    state.hpPaidThisTurn = 0;
    state.mind += 6;
    state.kills += 1;
    result.refundedHp = refund;
    result.hp = state.hp;
    result.mindGained = 6;
    result.mind = state.mind;
    return result;
  }

  /* ---- 17. 빈 의자의 주인 (빈 의자의 몫) ---- */

  const EMPTY_CHAIR_PER_SLOT = Object.freeze({ partyDamagePercent: 20, partyMaxHp: 10, partyMindPerRound: 3 });
  const EMPTY_CHAIR_SOLO_EXTRA_ACTIONS = 1;

  function createEmptyChairState({ equipped = true, partySlots = 4, allies } = {}) {
    const roster = (allies && allies.length ? allies : [
      { id: 'ally-1', hp: 30, maxHp: 30 },
      { id: 'ally-2', hp: 30, maxHp: 30 }
    ]).map(ally => ({
      id: ally.id, hp: ally.hp, maxHp: ally.maxHp ?? ally.hp,
      mind: ally.mind ?? 0, alive: ally.alive !== false
    }));
    const partySize = roster.length;
    const emptySlots = Math.max(0, partySlots - partySize);
    const soloSortie = partySize === 1;
    return {
      equipped, partySlots, partySize, emptySlots, soloSortie, allies: roster,
      partyDamagePercent: emptySlots * EMPTY_CHAIR_PER_SLOT.partyDamagePercent,
      partyMaxHpBonus: emptySlots * EMPTY_CHAIR_PER_SLOT.partyMaxHp,
      partyMindPerRound: emptySlots * EMPTY_CHAIR_PER_SLOT.partyMindPerRound,
      extraActionsPerRound: soloSortie ? EMPTY_CHAIR_SOLO_EXTRA_ACTIONS : 0,
      maxHpApplied: false, roundsResolved: 0
    };
  }

  // 전투 시작: 빈 슬롯 1칸당 생존 아군 전체 최대 체력 +10 (1회).
  function resolveEmptyChairBattleStart(state) {
    const result = {
      ok: true, reason: null,
      partySize: state.partySize, emptySlots: state.emptySlots, soloSortie: state.soloSortie,
      partyDamagePercent: state.partyDamagePercent, partyMaxHpBonus: state.partyMaxHpBonus,
      partyMindPerRound: state.partyMindPerRound, extraActionsPerRound: state.extraActionsPerRound,
      appliedMaxHp: []
    };
    if (!state.equipped) { result.ok = false; result.reason = 'not_equipped'; return result; }
    if (!state.maxHpApplied && state.partyMaxHpBonus > 0) {
      for (const ally of state.allies) {
        if (!ally.alive) continue;
        ally.maxHp += state.partyMaxHpBonus;
        result.appliedMaxHp.push({ id: ally.id, maxHp: ally.maxHp });
      }
      state.maxHpApplied = true;
    }
    return result;
  }

  // 라운드 시작: 생존 아군 전체 정신력 +3×빈슬롯, 1인 단독 출격이면 행동 횟수 +1.
  function resolveEmptyChairRoundStart(state) {
    const result = {
      ok: true, reason: null, emptySlots: state.emptySlots, soloSortie: state.soloSortie,
      mindGainedPerAlly: 0, mindByAlly: [], extraActions: 0
    };
    if (!state.equipped) { result.ok = false; result.reason = 'not_equipped'; return result; }
    state.roundsResolved += 1;
    const mind = state.partyMindPerRound;
    for (const ally of state.allies) {
      if (!ally.alive) continue;
      ally.mind += mind;
      result.mindByAlly.push({ id: ally.id, mind: ally.mind });
    }
    result.mindGainedPerAlly = mind;
    result.extraActions = state.soloSortie ? state.extraActionsPerRound : 0;
    return result;
  }

  /* ---- 18. 지워진 마지막 정류장 (라운드 되감기) ---- */

  function cloneJsonValue(value) {
    return value === undefined || value === null ? null : JSON.parse(JSON.stringify(value));
  }

  function createRewindStationState({
    equipped = true, round = 1, hp = 30, maxHp = 30, mind = 0, shield = 0,
    consumables = {}, enemyState = {}
  } = {}) {
    return {
      equipped, round, hp, maxHp, mind, shield,
      consumables: { ...consumables },
      enemyState: cloneJsonValue(enemyState) ?? {},
      snapshot: null, used: false, rewindCount: 0
    };
  }

  // 라운드 시작 시점 등, 되감아 둠 기준 상태를 저장한다.
  function saveRoundSnapshot(state) {
    if (!state.equipped) return { ok: false, reason: 'not_equipped', snapshot: null, round: state.round };
    state.snapshot = {
      round: state.round,
      hp: state.hp,
      maxHp: state.maxHp,
      mind: state.mind,
      shield: state.shield,
      consumables: { ...state.consumables },
      enemyState: cloneJsonValue(state.enemyState) ?? {}
    };
    return { ok: true, reason: null, snapshot: cloneJsonValue(state.snapshot), round: state.round };
  }

  // 턴 종료 선언 직전: 현재 라운드를 통째로 되감는다(전투당 1회).
  function resolveRewindRound(state) {
    const result = {
      ok: true, reason: null, round: state.round, restoredRound: null,
      restored: null, retryRound: false, used: state.used
    };
    if (!state.equipped) { result.ok = false; result.reason = 'not_equipped'; return result; }
    if (state.used) { result.ok = false; result.reason = 'already_used_this_battle'; return result; }
    if (!state.snapshot) { result.ok = false; result.reason = 'no_snapshot'; return result; }
    const snap = state.snapshot;
    state.round = snap.round;
    state.hp = snap.hp;
    state.maxHp = snap.maxHp;
    state.mind = snap.mind;
    state.shield = snap.shield;
    state.consumables = { ...snap.consumables };
    state.enemyState = cloneJsonValue(snap.enemyState) ?? {};
    state.used = true;
    state.rewindCount += 1;
    result.round = state.round;
    result.restoredRound = snap.round;
    result.restored = {
      hp: state.hp, maxHp: state.maxHp, mind: state.mind, shield: state.shield,
      consumables: { ...state.consumables }, enemyState: cloneJsonValue(state.enemyState)
    };
    result.retryRound = true;
    result.used = true;
    return result;
  }

  /* ------------------------------------------------------------------ *
   *  19. 익사자들의 푸른 창 (녹슬게 하는 심해 · 슈퍼문의 조공 · 가라앉지 않는 자)
   * ------------------------------------------------------------------ */

  const DROWNED_SPEAR = Object.freeze({
    corrosionMaxStacks: 4,
    corrosionDefensePercentPerStack: -10,
    corrosionShieldGainPercentPerStack: -15,
    keelBreakFixedDamagePercentOfMaxHp: 12,
    protectedTierCap: 24,
    protectedTiers: Object.freeze(['강적', '보스']),
    keelBreakSpeedDelta: -3,
    speedDownTurns: 1,
    superMoonEveryRounds: 4,
    superMoonErodePercent: 25,
    superMoonProtectedTierCap: 24,
    superMoonPartyShieldSharePercent: 50,
    shieldTargetDamagePercent: 35,
    erosionDamageTakenPercent: 15,
    roundFlatDamage: 10,
    lowHpThresholdPercent: 50,
    lowHpDefensePercent: 25,
    lowHpStatusResistPercent: 25
  });

  function createDrownedSpearState({ equipped = true, hp = 30, maxHp = 30, defense = 0, statusResist = 0 } = {}) {
    return {
      equipped, hp, maxHp, defense, statusResist,
      defenseBonusPercent: 0, statusResistBonusPercent: 0,
      roundFlatDamageUsed: {},
      keelBreaks: 0,
      superMoonActivations: 0,
      undrownedUsed: false,
      deepSeaForm: false,
      deepSeaActionsRemaining: 0,
      deepSeaRound: null,
      deepSeaExited: false
    };
  }

  function isProtectedDrownedTier(tier) {
    return DROWNED_SPEAR.protectedTiers.includes(tier);
  }

  // 공격 1회 해석.
  // target: { id, tier, hp, maxHp, shield, corrosion?, erosionTurns?, buffs? }
  // attack: { baseDamage, round, isCrit?, isShieldBreak? }
  function resolveDrownedSpearAttack(state, target = {}, attack = {}) {
    const baseDamage = Math.max(0, Number(attack.baseDamage ?? attack.damage ?? 0));
    const round = Number.isInteger(attack.round) ? attack.round : 1;
    const result = {
      ok: true, reason: null, targetId: target?.id ?? null, round,
      baseDamage,
      hadShield: false,
      shieldTargetBonusPercent: 0,
      existingErosionBonusPercent: 0,
      totalDamage: 0,
      corrosionBefore: 0, corrosionGained: 0, corrosion: 0,
      corrosionDefensePercent: 0, corrosionShieldGainPercent: 0,
      erosionApplied: null,
      keelBreak: null,
      roundFlatDamage: 0,
      lowHpBonusActive: false,
      ignoredDefenseUp: false,
      targetHpAfter: 0, targetShieldAfter: 0,
      targetSpeedDelta: 0,
      speedDownTurns: 0
    };
    if (!state.equipped) { result.ok = false; result.reason = 'not_equipped'; return result; }
    if (!target || typeof target !== 'object' || !target.id) { result.ok = false; result.reason = 'no_target'; return result; }

    const maxHp = Number(target.maxHp ?? target.hp ?? 0);
    let hp = Math.max(0, Number(target.hp ?? 0));
    let shield = Math.max(0, Number(target.shield ?? 0));
    const tier = target.tier ?? null;
    const protectedTier = isProtectedDrownedTier(tier);

    // 부러지지 않는 신념(봉) 계승: 체력 50% 이하일 때 방어력·상태이상 저항 +25%
    const lowHp = state.maxHp > 0 && state.hp * 100 <= state.maxHp * DROWNED_SPEAR.lowHpThresholdPercent;
    state.defenseBonusPercent = lowHp ? DROWNED_SPEAR.lowHpDefensePercent : 0;
    state.statusResistBonusPercent = lowHp ? DROWNED_SPEAR.lowHpStatusResistPercent : 0;
    result.lowHpBonusActive = lowHp;

    // 공격 시 대상의 `방어 강화` 무시
    let ignoredDefenseUp = false;
    if (Array.isArray(target.buffs) && target.buffs.includes('방어 강화')) {
      target.buffs = target.buffs.filter(buff => buff !== '방어 강화');
      ignoredDefenseUp = true;
    }
    if (ignoredDefenseUp) target.defenseUpIgnored = true;
    result.ignoredDefenseUp = ignoredDefenseUp;

    const hadShield = shield > 0;
    result.hadShield = hadShield;

    const existingErosion = (Number(target.erosionTurns) || 0) > 0;
    const corrosionBefore = Math.min(DROWNED_SPEAR.corrosionMaxStacks, Math.max(0, Number(target.corrosion) || 0));
    result.corrosionBefore = corrosionBefore;

    // 피해: 보호막 상대 +35%(창날 파편 강화), 기존 `침식` +15%
    let damage = baseDamage;
    if (hadShield) {
      damage = Math.round(damage * (100 + DROWNED_SPEAR.shieldTargetDamagePercent) / 100);
      result.shieldTargetBonusPercent = DROWNED_SPEAR.shieldTargetDamagePercent;
    }
    if (existingErosion) {
      damage = Math.round(damage * (100 + DROWNED_SPEAR.erosionDamageTakenPercent) / 100);
      result.existingErosionBonusPercent = DROWNED_SPEAR.erosionDamageTakenPercent;
    }

    // `부식` +1 (최대 4) — 중첩당 방어 -10% · 보호막 획득량 -15%
    const corrosion = Math.min(DROWNED_SPEAR.corrosionMaxStacks, corrosionBefore + 1);
    target.corrosion = corrosion;
    result.corrosionGained = corrosion - corrosionBefore;
    result.corrosion = corrosion;
    target.corrosionDefensePercent = corrosion * DROWNED_SPEAR.corrosionDefensePercentPerStack;
    target.corrosionShieldGainPercent = corrosion * DROWNED_SPEAR.corrosionShieldGainPercentPerStack;
    result.corrosionDefensePercent = target.corrosionDefensePercent;
    result.corrosionShieldGainPercent = target.corrosionShieldGainPercent;

    // 심해수 강화: 피격된 적에게 1턴간 `침식`(받는 피해 +15%) 부여 — `부식`과 중첩
    target.erosionTurns = 1;
    target.erosionDamageTakenPercent = DROWNED_SPEAR.erosionDamageTakenPercent;
    result.erosionApplied = { name: '침식', turns: 1, damageTakenPercent: DROWNED_SPEAR.erosionDamageTakenPercent };

    // `부식` 4중첩 즉시 〈용골 파괴〉: 보호막 전부 파쇄 + 최대 체력 12% 고정 피해(강적·보스 상한 24) + 대상 속도 -3 (1턴)
    if (corrosion >= DROWNED_SPEAR.corrosionMaxStacks) {
      const shieldShattered = shield;
      shield = 0;
      let fixedDamage = Math.floor(maxHp * DROWNED_SPEAR.keelBreakFixedDamagePercentOfMaxHp / 100);
      let capped = false;
      if (protectedTier && fixedDamage > DROWNED_SPEAR.protectedTierCap) {
        fixedDamage = DROWNED_SPEAR.protectedTierCap;
        capped = true;
      }
      fixedDamage = Math.min(fixedDamage, hp);
      hp -= fixedDamage;
      target.corrosion = 0;
      target.corrosionDefensePercent = 0;
      target.corrosionShieldGainPercent = 0;
      target.speedDelta = (Number(target.speedDelta) || 0) + DROWNED_SPEAR.keelBreakSpeedDelta;
      target.speedDownTurns = DROWNED_SPEAR.speedDownTurns;
      state.keelBreaks += 1;
      result.keelBreak = {
        triggered: true,
        name: '〈용골 파괴〉',
        shieldShattered,
        fixedDamage,
        damageCapApplied: capped,
        speedDelta: DROWNED_SPEAR.keelBreakSpeedDelta,
        speedDownTurns: DROWNED_SPEAR.speedDownTurns,
        corrosionReset: true
      };
      result.corrosion = 0;
      result.corrosionDefensePercent = 0;
      result.corrosionShieldGainPercent = 0;
      result.targetSpeedDelta = DROWNED_SPEAR.keelBreakSpeedDelta;
      result.speedDownTurns = DROWNED_SPEAR.speedDownTurns;
    } else {
      result.targetSpeedDelta = Number(target.speedDelta) || 0;
      result.speedDownTurns = Number(target.speedDownTurns) || 0;
    }

    // 깨진 용골 강화: 라운드당 1회, 치명타/보호막 파괴 시 추가 고정 피해 +10
    if ((attack.isCrit || attack.isShieldBreak) && !state.roundFlatDamageUsed[round]) {
      state.roundFlatDamageUsed[round] = true;
      result.roundFlatDamage = DROWNED_SPEAR.roundFlatDamage;
      hp = Math.max(0, hp - DROWNED_SPEAR.roundFlatDamage);
    }

    // 본 공격 피해 반영(보호막이 있으면 보호막부터)
    let remaining = damage;
    if (shield > 0) {
      const absorbed = Math.min(shield, remaining);
      shield -= absorbed;
      remaining -= absorbed;
    }
    hp = Math.max(0, hp - remaining);

    target.hp = hp;
    target.shield = shield;
    result.totalDamage = damage + result.roundFlatDamage + (result.keelBreak ? result.keelBreak.fixedDamage : 0);
    result.targetHpAfter = hp;
    result.targetShieldAfter = shield;
    return result;
  }

  // 주기 발동: 매 4라운드 시작 시 모든 적의 현재 체력·보호막 중 25%를 침식한다.
  // 강적·보스는 보호막 우선 침식 + 침식 상한 24. 빼앗은 총량의 50%를 아군 전체 보호막으로 분배한다.
  function resolveDrownedSpearSuperMoon(state, { round = 1, enemies = [], allies = [] } = {}) {
    const result = {
      ok: true, reason: null, round,
      enemiesEroded: [], totalStolen: 0,
      partyShieldPool: 0, partyShieldDistributed: [], activations: state.superMoonActivations
    };
    if (!state.equipped) { result.ok = false; result.reason = 'not_equipped'; return result; }
    if (!Number.isInteger(round) || round <= 0 || round % DROWNED_SPEAR.superMoonEveryRounds !== 0) {
      result.ok = false; result.reason = 'not_supermoon_round'; return result;
    }
    if (!Array.isArray(enemies) || enemies.length === 0) { result.ok = false; result.reason = 'no_enemies'; return result; }
    for (const enemy of enemies) {
      if (!enemy || typeof enemy !== 'object') continue;
      const tier = enemy.tier ?? null;
      const protectedTier = isProtectedDrownedTier(tier);
      const hpBefore = Math.max(0, Number(enemy.hp) || 0);
      const shieldBefore = Math.max(0, Number(enemy.shield) || 0);
      const pool = hpBefore + shieldBefore;
      let target = Math.floor(pool * DROWNED_SPEAR.superMoonErodePercent / 100);
      let capped = false;
      if (protectedTier && target > DROWNED_SPEAR.superMoonProtectedTierCap) {
        target = DROWNED_SPEAR.superMoonProtectedTierCap;
        capped = true;
      }
      // 보호막 우선 침식
      const erodedShield = Math.min(shieldBefore, target);
      const erodedHp = Math.min(hpBefore, Math.max(0, target - erodedShield));
      enemy.shield = shieldBefore - erodedShield;
      enemy.hp = hpBefore - erodedHp;
      const totalEroded = erodedShield + erodedHp;
      result.totalStolen += totalEroded;
      result.enemiesEroded.push({
        id: enemy.id ?? null, tier, protectedTier, pool,
        erodedShield, erodedHp, totalEroded, capped,
        hpAfter: enemy.hp, shieldAfter: enemy.shield
      });
    }
    const partyShieldPool = Math.floor(result.totalStolen * DROWNED_SPEAR.superMoonPartyShieldSharePercent / 100);
    result.partyShieldPool = partyShieldPool;
    if (partyShieldPool > 0 && Array.isArray(allies) && allies.length > 0) {
      const each = Math.floor(partyShieldPool / allies.length);
      let remainder = partyShieldPool - each * allies.length;
      for (const ally of allies) {
        if (!ally || typeof ally !== 'object') continue;
        const share = each + (remainder > 0 ? 1 : 0);
        if (remainder > 0) remainder -= 1;
        ally.shield = (Number(ally.shield) || 0) + share;
        result.partyShieldDistributed.push({ id: ally.id ?? null, shieldGained: share, shield: ally.shield });
      }
    }
    state.superMoonActivations += 1;
    result.activations = state.superMoonActivations;
    return result;
  }

  // 위기 발동: 전투당 1회, `침수`·`부식` 걸린 적과의 전투 중 쓰러지면 다음 라운드까지 심해의 형상으로 남는다.
  function resolveDrownedSpearUndrowned(state, { lethal = false, enemyAfflicted = false, round = 1 } = {}) {
    const result = {
      ok: true, reason: null, round, form: null, actionsRemaining: 0,
      remainsUntilRound: null, used: state.undrownedUsed, deepSeaForm: state.deepSeaForm
    };
    if (!state.equipped) { result.ok = false; result.reason = 'not_equipped'; return result; }
    if (state.undrownedUsed) { result.ok = false; result.reason = 'already_used_this_battle'; return result; }
    if (!lethal) { result.ok = false; result.reason = 'not_lethal'; return result; }
    if (!enemyAfflicted) { result.ok = false; result.reason = 'no_afflicted_enemy'; return result; }
    state.undrownedUsed = true;
    state.deepSeaForm = true;
    state.deepSeaActionsRemaining = 1;
    state.deepSeaRound = round;
    state.deepSeaExited = false;
    result.form = '심해의 형상';
    result.actionsRemaining = 1;
    result.remainsUntilRound = round + 1;
    result.used = true;
    result.deepSeaForm = true;
    return result;
  }

  // 심해의 형상으로 행동 1회 수행 → 행동을 마치면 다음 라운드 퇴장 대기 상태가 된다.
  function resolveDrownedSpearDeepSeaAction(state) {
    const result = {
      ok: true, reason: null, form: state.deepSeaForm,
      actionsPerformed: 0, actionsRemaining: state.deepSeaActionsRemaining,
      exitsNextRound: false
    };
    if (!state.equipped) { result.ok = false; result.reason = 'not_equipped'; return result; }
    if (!state.deepSeaForm) { result.ok = false; result.reason = 'not_in_deep_sea_form'; return result; }
    if (state.deepSeaActionsRemaining <= 0) { result.ok = false; result.reason = 'no_actions_remaining'; return result; }
    state.deepSeaActionsRemaining -= 1;
    result.actionsPerformed = 1;
    result.actionsRemaining = state.deepSeaActionsRemaining;
    result.exitsNextRound = state.deepSeaActionsRemaining === 0;
    return result;
  }

  // 다음 라운드가 시작되면 심해의 형상에서 퇴장한다.
  function resolveDrownedSpearRoundAdvance(state, round) {
    const result = { ok: true, reason: null, round: round ?? null, exited: false, deepSeaForm: state.deepSeaForm };
    if (!state.equipped) { result.ok = false; result.reason = 'not_equipped'; return result; }
    if (state.deepSeaForm && state.deepSeaActionsRemaining <= 0 && (round === undefined || round > state.deepSeaRound)) {
      state.deepSeaForm = false;
      state.deepSeaExited = true;
      result.exited = true;
      result.deepSeaForm = false;
    }
    return result;
  }

  /* ------------------------------------------------------------------ *
   *  20. 누군가의 종이 (비밀 조합 · 아군 모든 최종 위력 +100%)
   * ------------------------------------------------------------------ */

  // 아군 모든 최종 위력 +100% → 최종 위력 ×2. 정수·소수 모두 안전하게 돌려준다.
  function resolveSomeonesPaperPower(baseFinalPower) {
    const base = typeof baseFinalPower === 'number' ? baseFinalPower : Number(baseFinalPower);
    if (!Number.isFinite(base)) throw new TypeError('최종 위력은 유한한 숫자여야 합니다.');
    const powered = base * (1 + SOMEONES_PAPER_FINAL_POWER_BONUS_PERCENT / 100);
    return Number.isInteger(powered) ? powered : Math.round(powered * 1e6) / 1e6;
  }

  /* ------------------------------------------------------------------ *
   *  21. 끝나지 않는 항해의 전설 (2중 조합 · tier 2)
   * ------------------------------------------------------------------ */

  const ENDLESS_VOYAGE = Object.freeze({
    corrosionEveryRounds: 2,
    corrosionMaxStacks: 4,
    corrosionDefensePercentPerStack: -10,
    corrosionShieldGainPercentPerStack: -15,
    corrosionSpeedDelta: -2,
    speedDownTurns: 1,
    tributeEveryRounds: 4,
    tributeErodePercent: 30,
    tributeProtectedTierCap: 30,
    tributeProtectedTiers: Object.freeze(['강적', '보스']),
    tributePartyShieldSharePercent: 50,
    shieldRestorePercent: 60
  });

  function createEndlessVoyageState({ equipped = true, shield = 0 } = {}) {
    return {
      equipped,
      shield,
      lastRoundStartShield: null,
      roundStartsResolved: 0,
      corrosionApplications: 0,
      tributeActivations: 0,
      shieldRestoredTotal: 0
    };
  }

  // 라운드 시작 1회 해석:
  //  - 되감긴 실타래 강화: 직전 라운드 시작 보호막의 60% 재생(첫 라운드는 기록만).
  //  - 매 2라운드: 적 전체 `부식` +1(최대 4) & 적 전체 속도 -2 (1턴).
  //  - 매 4라운드: 〈끝나지 않는 조공〉 — 적 현재 체력·보호막 30% 침식(강적·보스 보호막 우선 + 상한 30),
  //    빼앗은 총량의 50%를 아군 전체 보호막으로 분배.
  function resolveEndlessVoyageRoundStart(state, { round = 1, enemies = [], allies = [] } = {}) {
    const result = {
      ok: true, reason: null, round,
      shieldRestored: 0, shield: state.shield,
      corrosionApplied: [], tribute: null, activations: state.tributeActivations
    };
    if (!state.equipped) { result.ok = false; result.reason = 'not_equipped'; return result; }
    if (!Number.isInteger(round) || round <= 0) { result.ok = false; result.reason = 'invalid_round'; return result; }

    const previous = state.lastRoundStartShield;
    const restored = previous === null ? 0 : Math.floor(previous * ENDLESS_VOYAGE.shieldRestorePercent / 100);
    state.shield += restored;
    state.shieldRestoredTotal += restored;
    state.lastRoundStartShield = state.shield;
    result.shieldRestored = restored;
    result.shield = state.shield;

    if (round % ENDLESS_VOYAGE.corrosionEveryRounds === 0 && Array.isArray(enemies)) {
      state.corrosionApplications += 1;
      for (const enemy of enemies) {
        if (!enemy || typeof enemy !== 'object') continue;
        const before = Math.min(ENDLESS_VOYAGE.corrosionMaxStacks, Math.max(0, Number(enemy.corrosion) || 0));
        const after = Math.min(ENDLESS_VOYAGE.corrosionMaxStacks, before + 1);
        enemy.corrosion = after;
        enemy.corrosionDefensePercent = after * ENDLESS_VOYAGE.corrosionDefensePercentPerStack;
        enemy.corrosionShieldGainPercent = after * ENDLESS_VOYAGE.corrosionShieldGainPercentPerStack;
        enemy.speedDelta = (Number(enemy.speedDelta) || 0) + ENDLESS_VOYAGE.corrosionSpeedDelta;
        enemy.speedDownTurns = ENDLESS_VOYAGE.speedDownTurns;
        result.corrosionApplied.push({
          id: enemy.id ?? null, corrosionBefore: before, corrosion: after,
          stackGained: after - before, capped: after === before,
          speedDelta: ENDLESS_VOYAGE.corrosionSpeedDelta, speedDownTurns: ENDLESS_VOYAGE.speedDownTurns
        });
      }
    }

    if (round % ENDLESS_VOYAGE.tributeEveryRounds === 0 && Array.isArray(enemies) && enemies.length > 0) {
      const tribute = { enemiesEroded: [], totalStolen: 0, partyShieldPool: 0, partyShieldDistributed: [] };
      for (const enemy of enemies) {
        if (!enemy || typeof enemy !== 'object') continue;
        const tier = enemy.tier ?? null;
        const protectedTier = ENDLESS_VOYAGE.tributeProtectedTiers.includes(tier);
        const hpBefore = Math.max(0, Number(enemy.hp) || 0);
        const shieldBefore = Math.max(0, Number(enemy.shield) || 0);
        const pool = hpBefore + shieldBefore;
        let target = Math.floor(pool * ENDLESS_VOYAGE.tributeErodePercent / 100);
        let capped = false;
        if (protectedTier && target > ENDLESS_VOYAGE.tributeProtectedTierCap) {
          target = ENDLESS_VOYAGE.tributeProtectedTierCap;
          capped = true;
        }
        const erodedShield = Math.min(shieldBefore, target);
        const erodedHp = Math.min(hpBefore, Math.max(0, target - erodedShield));
        enemy.shield = shieldBefore - erodedShield;
        enemy.hp = hpBefore - erodedHp;
        const totalEroded = erodedShield + erodedHp;
        tribute.totalStolen += totalEroded;
        tribute.enemiesEroded.push({
          id: enemy.id ?? null, tier, protectedTier, pool,
          erodedShield, erodedHp, totalEroded, capped,
          hpAfter: enemy.hp, shieldAfter: enemy.shield
        });
      }
      const partyShieldPool = Math.floor(tribute.totalStolen * ENDLESS_VOYAGE.tributePartyShieldSharePercent / 100);
      tribute.partyShieldPool = partyShieldPool;
      if (partyShieldPool > 0 && Array.isArray(allies) && allies.length > 0) {
        const each = Math.floor(partyShieldPool / allies.length);
        let remainder = partyShieldPool - each * allies.length;
        for (const ally of allies) {
          if (!ally || typeof ally !== 'object') continue;
          const share = each + (remainder > 0 ? 1 : 0);
          if (remainder > 0) remainder -= 1;
          ally.shield = (Number(ally.shield) || 0) + share;
          tribute.partyShieldDistributed.push({ id: ally.id ?? null, shieldGained: share, shield: ally.shield });
        }
      }
      state.tributeActivations += 1;
      result.tribute = tribute;
      result.activations = state.tributeActivations;
    }

    state.roundStartsResolved += 1;
    return result;
  }

  /* ------------------------------------------------------------------ *
   *  22. 이름 없는 영웅의 기록 (2중 조합 · tier 2)
   * ------------------------------------------------------------------ */

  const NAMELESS_HERO_RECORD = Object.freeze({
    stack: '기억의 투지',
    maxStacks: 5,
    stacksPerEvent: 1,
    triggerEvents: Object.freeze(['allyHit', 'crit', 'allyDowned']),
    onMaxStacks: Object.freeze({ extraActions: 1, partyShield: 16, partyDamagePercent: 30 }),
    finisher: Object.freeze({ name: '〈영원의 합체 일격〉', ignoreShield: true, guaranteedCrit: true, damageMultiplier: 2, burn: 4 }),
    registryMaxStacks: 3,
    registryDamagePercentPerStack: 15,
    registryDamageReductionPercentPerStack: 10,
    calendarEveryRounds: 2,
    calendarCooldownReduction: 1,
    calendarDurationTurns: 1
  });

  function createNamelessHeroRecordState({ equipped = true, allies } = {}) {
    const roster = (allies && allies.length ? allies : [
      { id: 'ally-1', hp: 30, maxHp: 30 },
      { id: 'ally-2', hp: 30, maxHp: 30 },
      { id: 'ally-3', hp: 30, maxHp: 30 },
      { id: 'ally-4', hp: 30, maxHp: 30 }
    ]).map(ally => ({
      id: ally.id,
      hp: ally.hp,
      maxHp: ally.maxHp ?? ally.hp,
      shield: ally.shield ?? 0
    }));
    return {
      equipped,
      stacks: 0,
      maxStacks: NAMELESS_HERO_RECORD.maxStacks,
      allies: roster,
      registryStacks: 0,
      registryDamageBonusPercent: 0,
      registryDamageReductionPercent: 0,
      extraActions: 0,
      partyShieldGained: 0,
      partyDamageBonusPercent: 0,
      finisher: null,
      finisherCount: 0,
      activations: 0,
      triggersResolved: 0,
      roundStartsResolved: 0,
      cooldownReductionActive: false,
      cooldownReduction: 0
    };
  }

  function applyNamelessHeroRecordFinisher(state, result) {
    state.stacks = 0;
    state.extraActions += 1;
    for (const ally of state.allies) ally.shield += NAMELESS_HERO_RECORD.onMaxStacks.partyShield;
    state.partyShieldGained += NAMELESS_HERO_RECORD.onMaxStacks.partyShield * state.allies.length;
    state.partyDamageBonusPercent = NAMELESS_HERO_RECORD.onMaxStacks.partyDamagePercent;
    state.finisher = { ...NAMELESS_HERO_RECORD.finisher };
    state.finisherCount += 1;
    state.activations += 1;
    result.finisherTriggered = true;
    result.stacks = state.stacks;
    result.effects.push({
      kind: 'finisher',
      name: '기억의 투지',
      extraActions: NAMELESS_HERO_RECORD.onMaxStacks.extraActions,
      partyShield: NAMELESS_HERO_RECORD.onMaxStacks.partyShield,
      partyDamagePercent: NAMELESS_HERO_RECORD.onMaxStacks.partyDamagePercent,
      nextAttack: { ...NAMELESS_HERO_RECORD.finisher }
    });
  }

  // event: 'allyHit' | 'crit' | 'allyDowned' (문자열) 또는 { type, allyId }.
  function resolveNamelessHeroRecordTrigger(state, event) {
    const payload = typeof event === 'string' ? { type: event } : (event || {});
    const type = payload.type;
    const result = {
      ok: true, event: type, reason: null,
      stackGained: 0, stacks: state.stacks,
      registryStackGained: 0, registryStacks: state.registryStacks,
      registryDamageBonusPercent: state.registryDamageBonusPercent,
      registryDamageReductionPercent: state.registryDamageReductionPercent,
      finisherTriggered: false, activations: state.activations,
      effects: []
    };
    if (!state.equipped) { result.ok = false; result.reason = 'not_equipped'; return result; }
    if (!NAMELESS_HERO_RECORD.triggerEvents.includes(type)) { result.ok = false; result.reason = 'unknown_event'; return result; }
    state.triggersResolved += 1;
    const before = state.stacks;
    state.stacks = Math.min(state.maxStacks, state.stacks + NAMELESS_HERO_RECORD.stacksPerEvent);
    result.stackGained = state.stacks - before;
    result.stacks = state.stacks;
    if (type === 'allyDowned') {
      const registryBefore = state.registryStacks;
      state.registryStacks = Math.min(NAMELESS_HERO_RECORD.registryMaxStacks, state.registryStacks + 1);
      state.registryDamageBonusPercent = state.registryStacks * NAMELESS_HERO_RECORD.registryDamagePercentPerStack;
      state.registryDamageReductionPercent = state.registryStacks * NAMELESS_HERO_RECORD.registryDamageReductionPercentPerStack;
      result.registryStackGained = state.registryStacks - registryBefore;
      result.registryStacks = state.registryStacks;
      result.registryDamageBonusPercent = state.registryDamageBonusPercent;
      result.registryDamageReductionPercent = state.registryDamageReductionPercent;
    }
    if (state.stacks >= state.maxStacks) applyNamelessHeroRecordFinisher(state, result);
    result.activations = state.activations;
    return result;
  }

  // 〈영원의 합체 일격〉 소비: 다음 공격 하나에 ×2 · 피해 +30% · 보호막 무시 · 확정 치명타 · 화상 4.
  function consumeNamelessHeroFinisher(state, attack = {}) {
    if (!state.finisher) return { ok: false, reason: 'no_finisher', state, attack: null };
    const baseDamage = Number(attack.baseDamage ?? attack.damage ?? 0);
    const bonusPercent = state.partyDamageBonusPercent + state.registryDamageBonusPercent;
    const multiplier = state.finisher.damageMultiplier * (1 + bonusPercent / 100);
    const resolved = {
      name: state.finisher.name,
      baseDamage,
      damage: Math.round(baseDamage * multiplier),
      damageMultiplier: multiplier,
      ignoreShield: state.finisher.ignoreShield,
      guaranteedCrit: state.finisher.guaranteedCrit,
      critMultiplierApplied: false,
      burn: state.finisher.burn,
      targetId: attack.targetId ?? null
    };
    state.finisher = null;
    state.partyDamageBonusPercent = 0;
    return { ok: true, reason: null, state, attack: resolved };
  }

  // 12월 31일 달력 쪽 강화: 2라운드마다 1턴간 모든 스킬 재사용 대기 -1.
  function resolveNamelessHeroRecordRoundStart(state, round = 1) {
    const result = { ok: true, reason: null, round, cooldownReductionActive: false, cooldownReduction: 0, durationTurns: 0 };
    if (!state.equipped) { result.ok = false; result.reason = 'not_equipped'; return result; }
    if (!Number.isInteger(round) || round <= 0) { result.ok = false; result.reason = 'invalid_round'; return result; }
    state.roundStartsResolved += 1;
    if (round % NAMELESS_HERO_RECORD.calendarEveryRounds === 0) {
      state.cooldownReductionActive = true;
      state.cooldownReduction = NAMELESS_HERO_RECORD.calendarCooldownReduction;
      result.cooldownReductionActive = true;
      result.cooldownReduction = NAMELESS_HERO_RECORD.calendarCooldownReduction;
      result.durationTurns = NAMELESS_HERO_RECORD.calendarDurationTurns;
    } else {
      state.cooldownReductionActive = false;
      state.cooldownReduction = 0;
    }
    return result;
  }

  /* ------------------------------------------------------------------ *
   *  전투 훅 요약 (문서·검증용)
   * ------------------------------------------------------------------ */

  function listCombatHooks() {
    const rows = [];
    for (const item of CATALOG) {
      for (const effect of item.effects) {
        rows.push({
          toolId: item.id,
          toolName: item.name,
          kind: item.kind,
          grade: item.grade,
          effectType: effect.type ?? '고유 효과',
          effectName: effect.name ?? null,
          triggers: [...effect.triggers],
          triggerLabels: effect.triggers.map(trigger => TRIGGER_LABELS[trigger]),
          text: effect.text
        });
      }
    }
    return rows;
  }

  return Object.freeze({
    CONCEPT_GRADES,
    SYNTHESIS_RULES,
    TRIGGER_LABELS,
    COMPLETED_EFFECT_TYPES,
    STANDALONE_EFFECT_TYPES,
    INHERIT_MODES,
    FORBIDDEN_ORDER_PUSH_PATTERNS,
    DROWNED_SPEAR,
    ENDLESS_VOYAGE,
    NAMELESS_HERO_RECORD,
    FAILURE_PAPER_BY_GRADE,
    SOMEONES_PAPER_RECIPE,
    SOMEONES_PAPER_FINAL_POWER_BONUS_PERCENT,
    MATERIALS: Object.freeze(MATERIALS),
    COMPLETED_TOOLS: Object.freeze(COMPLETED_TOOLS),
    TIER2_TOOLS: Object.freeze(TIER2_TOOLS),
    HIDDEN_TOOLS: Object.freeze(HIDDEN_TOOLS),
    PAPER_ITEMS: Object.freeze(PAPER_ITEMS),
    STANDALONE_TOOLS: Object.freeze(STANDALONE_TOOLS),
    VISIBLE_RECIPE_TOOLS,
    CATALOG,
    HERO_RED_FINISHER,
    EXECUTABLE_TIERS,
    EXECUTE_PROTECTED_TIERS,
    PERFORATION_THRESHOLD_PERCENT,
    EMPTY_CHAIR_PER_SLOT,
    EMPTY_CHAIR_SOLO_EXTRA_ACTIONS,
    findItem,
    validateCatalog,
    createInventory,
    cloneInventory,
    canCraft,
    craftConceptTool,
    findRecipeByMaterials,
    createWorkshopState,
    attemptManualSynthesis,
    sellPaperItem,
    getVisibleRecipes,
    getShopRecipeScrolls,
    buyRecipeScroll,
    unlockRecipeFromAdventure,
    unlockRandomAdventureRecipe,
    getVisibleRecipeBook,
    getRecipeScrollPrice,
    listCombatHooks,
    resolveSomeonesPaperPower,
    createEndlessVoyageState,
    resolveEndlessVoyageRoundStart,
    createNamelessHeroRecordState,
    resolveNamelessHeroRecordTrigger,
    consumeNamelessHeroFinisher,
    resolveNamelessHeroRecordRoundStart,
    createHeroRedState,
    resolveHeroRedTrigger,
    consumeHeroRedFinisher,
    createPerforationState,
    resolvePerforationExecute,
    createMachineMaskState,
    resolveMachineMaskRoundEnd,
    resolveMachineMaskSuture,
    createBlackShortsState,
    resolveBlackShortsDeathSave,
    resolveBlackShortsSpirit,
    createRegistryState,
    resolveRegistryDownedAlly,
    resolveRegistryNameErasure,
    createWhiteMazeState,
    resolveWhiteMazeRoundStart,
    resolveWhiteMazeShieldBreak,
    resolveWhiteMazeLoseWay,
    createEmptyCoffinState,
    resolveEmptyCoffinHealthLoss,
    resolveEmptyCoffinAttack,
    resolveEmptyCoffinTideOfBell,
    createGourmetState,
    resolveGourmetTrigger,
    resolveGourmetBanquet,
    resetGourmetRoundBonus,
    createRustyPunchState,
    resolveRustyPunchUse,
    createWetMatchboxState,
    resolveWetMatchboxAttack,
    createUmbrellaState,
    resolveUmbrellaAllyHit,
    createBrokenClockworkState,
    resolveBrokenClockworkRoundStart,
    resolveBrokenClockworkTakeDamage,
    resolveBrokenClockworkSkillUse,
    createBloodyReceiptState,
    resolveBloodyReceiptHealthLost,
    resolveBloodyReceiptBattleEnd,
    resolveBloodyReceiptBurst,
    createObangCharmState,
    resolveObangCharmRoundStart,
    resolveObangCharmDebuffAttempt,
    createMirrorStampState,
    resolveMirrorStampUse,
    createTickingHeartState,
    resolveTickingHeartTurnStart,
    resolveTickingHeartKill,
    createEmptyChairState,
    resolveEmptyChairBattleStart,
    resolveEmptyChairRoundStart,
    createRewindStationState,
    saveRoundSnapshot,
    resolveRewindRound,
    createDrownedSpearState,
    resolveDrownedSpearAttack,
    resolveDrownedSpearSuperMoon,
    resolveDrownedSpearUndrowned,
    resolveDrownedSpearDeepSeaAction,
    resolveDrownedSpearRoundAdvance
  });
});
