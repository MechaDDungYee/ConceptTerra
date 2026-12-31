/*
 * 라스트 패신저 — 개념물 합성 공방 v2
 *
 * 독립 실행 가능한 카탈로그(재료 개념 도구 25종 · 완성 개념 도구 8종)와
 * 합성(조합) 엔진, 대표 전투 훅 리졸버를 담은 모듈이다.
 * 브라우저에서는 globalThis.ConceptRelicSynthesis, Node에서는 require()로 쓴다.
 *
 * 등급 정본: 소문 → 괴담 → 전설
 *  - 재료 개념 도구: 소문 14조각 / 괴담 21조각
 *  - 2재료 조합: 괴담 · 8조각 / 3재료 조합: 괴담 · 10조각 / 4재료 조합: 전설 · 12조각
 *  - 조합은 재료 2~4개의 순서 무관 매칭이며, 실패 시 아무것도 소모하지 않는다(원자적 실패).
 *  - 완성 개념 도구는 1회 한정이며 이미 보유하고 있으면 다시 조합할 수 없다.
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
    expectedMaterialCount: 25,
    expectedCompletedCount: 8
  });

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
    allyDowned: '장착자나 아군이 쓰러질 때'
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
      { triggers: ['battleStart'], text: '전투 첫 라운드 행동 순서 최우선 + 이동 +1.', params: { firstRoundInitiativeFirst: true, movement: 1 } }),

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
      { triggers: ['gainForce'], text: '`강타` 중첩 2회 이상 획득 시 고정 피해 +3.', params: { condition: 'forceStacksGained >= 2', flatDamage: 3 } })
  ];

  /* ------------------------------------------------------------------ *
   *  완성 개념 도구 8종 (전부 고유 효과)
   * ------------------------------------------------------------------ */

  function completed(id, name, grade, target, recipe, description, effects) {
    return {
      id,
      name,
      kind: 'complete',
      grade,
      cost: SYNTHESIS_RULES.craftCostByRecipeSize[recipe.length],
      recipe: [...recipe],
      target,
      description,
      effects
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
      ]),

    completed('white-maze-thread', '흰색 미로의 실타래', '괴담', '흰색 미로',
      ['white-wall-dust', 'rewound-thread-spool', 'maze-entrance-sign'],
      '가루·실타래·표지판이 한 올의 흰 실로 엉킨다. 눈을 뜨면 다시 같은 복도에 서는 ‘되감김’을 등에 두른다.',
      [
        {
          type: '고유 지속',
          name: '되감기',
          triggers: ['roundStart', 'shieldBreak'],
          text: '라운드 시작 시 직전 라운드 시작 보호막의 50%를 재생한다. 보호막이 깨지면 공격자의 행동 순서를 뒤로 밀고 피해 감소 디버프를 부여한다.',
          params: { restorePercentOfLastRoundStartShield: 50, onShieldBreak: { pushAttackerOrderBack: true, debuff: '피해 감소' } }
        },
        {
          type: '사용',
          name: '길 잃기',
          triggers: ['use'],
          text: '전투당 1회, 적 1명의 강화/버프 1개를 무효화하고 정신력 +6을 얻는다.',
          params: { oncePerBattle: true, nullifyBuff: 1, mind: 6 }
        }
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
          text: '전투당 1회, 체력 8을 지불해 `침수`를 즉시 4중첩으로 채우고 임시 보호막 18을 얻으며 적 전체의 속도를 감소시킨다.',
          params: { oncePerBattle: true, healthCost: 8, setStacks: 4, temporaryShield: 18, enemySpeedDownAll: true }
        }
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
          text: '전투당 1회, 적 1명에게 2턴 동안 상태이상·강화 중첩 획득을 봉인하고 보호막 12를 얻는다.',
          params: { oncePerBattle: true, sealStackGainTurns: 2, shield: 12 }
        }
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
      ])
  ];

  const CATALOG = Object.freeze([...MATERIALS, ...COMPLETED_TOOLS]);
  const CATALOG_BY_ID = new Map(CATALOG.map(item => [item.id, item]));
  const CATALOG_BY_NAME = new Map(CATALOG.map(item => [item.name, item]));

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
      if (typeof item.cost !== 'number' || !Number.isInteger(item.cost) || item.cost <= 0) errors.push(`${label}: 조각 비용이 올바른 양의 정수가 아닙니다.`);
      if (!Array.isArray(item.effects) || item.effects.length === 0) {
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
      else if (item.kind === 'complete') completedTools.push(item);
      else errors.push(`${label}: kind가 material 또는 complete가 아닙니다.`);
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
      if (!Array.isArray(item.effects) || item.effects.length === 0) continue;
      item.effects.forEach((effect, index) => {
        const where = `${item.id}: ${index + 1}번 효과`;
        if (!effect || typeof effect !== 'object') return;
        if (!['고유 지속', '사용', '위기 발동'].includes(effect.type)) errors.push(`${where} 종류 '${effect.type}'가 올바르지 않습니다.`);
        if (typeof effect.name !== 'string' || !effect.name.trim()) errors.push(`${where} 이름이 비어 있습니다.`);
      });
    }

    for (const mat of materials) {
      if (!materialUsedBy.has(mat.id)) errors.push(`${mat.id}: 어떤 조합식에도 쓰이지 않습니다.`);
    }

    if (materials.length !== SYNTHESIS_RULES.expectedMaterialCount) errors.push(`재료 개념 도구는 ${SYNTHESIS_RULES.expectedMaterialCount}종이어야 합니다(현재 ${materials.length}종).`);
    if (completedTools.length !== SYNTHESIS_RULES.expectedCompletedCount) errors.push(`완성 개념 도구는 ${SYNTHESIS_RULES.expectedCompletedCount}종이어야 합니다(현재 ${completedTools.length}종).`);
    const expectedTotal = SYNTHESIS_RULES.expectedMaterialCount + SYNTHESIS_RULES.expectedCompletedCount;
    if (catalog.length !== expectedTotal) errors.push(`카탈로그는 ${expectedTotal}종이어야 합니다(현재 ${catalog.length}종).`);

    return {
      ok: errors.length === 0,
      errors,
      stats: {
        total: catalog.length,
        materials: materials.length,
        completed: completedTools.length,
        grades: [...CONCEPT_GRADES],
        materialGrades: {
          '소문': materials.filter(m => m.grade === '소문').length,
          '괴담': materials.filter(m => m.grade === '괴담').length
        },
        completedGrades: {
          '괴담': completedTools.filter(t => t.grade === '괴담').length,
          '전설': completedTools.filter(t => t.grade === '전설').length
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
      return {
        ok: false, reason: 'not_a_recipe', target, targetId: target.id, targetName: target.name,
        missingMaterials: [], missingMaterialNames: [], missingPieces: 0, requiredPieces: 0, ownedPieces,
        message: `${target.name}은(는) 조합 대상 완성 도구가 아닌 재료 개념 도구입니다.`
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
    return { stacks: 0, maxStacks: 3, partyDamageBonusPercent: 0, partyDamageReductionPercent: 0, shield: 0, nameErasureUsed: false };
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
    if (state.nameErasureUsed) return { ok: false, reason: 'already_used_this_battle', sealedTurns: 0, shield: state.shield };
    state.nameErasureUsed = true;
    state.shield += 12;
    if (target && typeof target === 'object') target.sealedTurns = 2;
    return { ok: true, reason: null, targetId: target?.id ?? null, sealedTurns: 2, sealStackGain: true, shieldGained: 12, shield: state.shield };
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
    MATERIALS: Object.freeze(MATERIALS),
    COMPLETED_TOOLS: Object.freeze(COMPLETED_TOOLS),
    CATALOG,
    HERO_RED_FINISHER,
    EXECUTABLE_TIERS,
    EXECUTE_PROTECTED_TIERS,
    PERFORATION_THRESHOLD_PERCENT,
    findItem,
    validateCatalog,
    createInventory,
    cloneInventory,
    canCraft,
    craftConceptTool,
    findRecipeByMaterials,
    listCombatHooks,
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
    resolveRegistryNameErasure
  });
});
