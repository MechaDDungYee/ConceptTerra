/*
 * 라스트 패신저 — 개념물 합성 공방 v2 자동 테스트
 * 실행: node --test concept-relic-synthesis.test.js
 *  (또는 node concept-relic-synthesis.test.js)
 */
'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const S = require('./concept-relic-synthesis.js');

const cloneCatalog = () => S.CATALOG.map(item => JSON.parse(JSON.stringify(item)));

test('카탈로그 무결성: 정본 등급 3단계 · 재료 25종 · 완성 8종', () => {
  assert.deepEqual([...S.CONCEPT_GRADES], ['소문', '괴담', '전설']);
  assert.equal(S.MATERIALS.length, 25);
  assert.equal(S.COMPLETED_TOOLS.length, 8);
  assert.equal(S.CATALOG.length, 33);

  const report = S.validateCatalog();
  assert.equal(report.ok, true, report.errors.join('\n'));
  assert.deepEqual(report.errors, []);
  assert.deepEqual(report.stats, {
    total: 33,
    materials: 25,
    completed: 8,
    grades: ['소문', '괴담', '전설'],
    materialGrades: { '소문': 20, '괴담': 5 },
    completedGrades: { '괴담': 6, '전설': 2 }
  });

  // 승인 사양의 재료 25종 이름이 그대로 들어 있다.
  assert.deepEqual(S.MATERIALS.map(m => m.name), [
    '빨간 색종이', '오토바이 헬멧', '전대물 비디오', '별 모양 뱃지', '찢어지지 않는 검은 천',
    '의리의 매듭끈', '기합의 호루라기', '한쪽 날개 표식', '미색 판금 조각', '검은 속티 자락',
    '점선이 그어진 포장지', '접힌 칼날 조각', '흰 벽 가루', '되감긴 실타래', '미로 입구 표지판',
    '물에 젖은 종의 추', '빈 관 나무못', '인양의 밧줄', '검은 가죽 표지', '이름이 지워진 줄',
    '무게가 남은 빈칸', '12월 31일 달력 쪽', '뼈 장식 높은 모자', '검붉은 식탁보', '은빛 나이프와 포크'
  ]);

  // 재료 등급·가격: 소문 14조각 / 괴담 21조각
  for (const m of S.MATERIALS) {
    if (m.grade === '소문') assert.equal(m.cost, 14, m.name);
    else assert.equal(m.cost, 21, m.name);
    assert.equal(m.effects.length, 1, m.name);
    assert.equal(m.recipe, null, m.name);
  }

  // 완성 8종: 이름 · 등급 · 조합비 (2재료 8 / 3재료 10 / 4재료 12)
  assert.deepEqual(S.COMPLETED_TOOLS.map(t => [t.name, t.grade, t.cost]), [
    ['최고의 히어로 피규어', '전설', 12],
    ['불굴의 검은 반바지', '괴담', 10],
    ['미색 기계식 마스크', '괴담', 10],
    ['절취선 사냥개의 이빨', '괴담', 8],
    ['흰색 미로의 실타래', '괴담', 10],
    ['빈 관을 끄는 종', '괴담', 10],
    ['이름을 지운 호적부', '전설', 12],
    ['미식가의 상차림', '괴담', 10]
  ]);
  for (const t of S.COMPLETED_TOOLS) {
    assert.ok(t.recipe.length >= 2 && t.recipe.length <= 4, t.name);
    // 절취선 사냥개의 이빨은 고유 지속 1개, 나머지 7종은 고유 지속 + 사용/위기 발동 2개.
    if (t.id === 'perforation-hound-fang') assert.equal(t.effects.length, 1, t.name);
    else assert.equal(t.effects.length, 2, t.name);
    assert.equal(t.effects[0].type, '고유 지속', t.name);
    if (t.effects[1]) assert.ok(['사용', '위기 발동'].includes(t.effects[1].type), t.name);
  }
  // 4재료 조합은 전설(히어로 피규어 · 이름을 지운 호적부)뿐이다.
  assert.deepEqual(
    S.COMPLETED_TOOLS.filter(t => t.recipe.length === 4).map(t => t.name).sort(),
    ['이름을 지운 호적부', '최고의 히어로 피규어'].sort()
  );

  // 모든 재료가 정확히 한 조합식에만 쓰이고, 25개 슬롯을 모두 채운다.
  const slots = S.COMPLETED_TOOLS.flatMap(t => t.recipe);
  assert.equal(slots.length, 25);
  assert.equal(new Set(slots).size, 25);
  assert.deepEqual([...slots].sort(), S.MATERIALS.map(m => m.id).sort());

  // 전투 훅 요약: 모든 트리거에 한국어 시점 설명이 있다.
  const hooks = S.listCombatHooks();
  assert.equal(hooks.length, 25 + 7 * 2 + 1);
  for (const hook of hooks) {
    for (const trigger of hook.triggers) assert.ok(S.TRIGGER_LABELS[trigger], `${hook.toolName}: ${trigger}`);
  }
});

test('validateCatalog는 손상된 카탈로그를 잡아낸다', () => {
  let broken = cloneCatalog();
  broken.find(i => i.id === 'best-hero-figure').cost = 10;
  let report = S.validateCatalog(broken);
  assert.equal(report.ok, false);
  assert.ok(report.errors.some(e => e.includes('조합비')));

  broken = cloneCatalog();
  broken.find(i => i.id === 'red-paper').grade = '일반';
  report = S.validateCatalog(broken);
  assert.equal(report.ok, false);
  assert.ok(report.errors.some(e => e.includes('등급')));

  broken = cloneCatalog();
  broken.find(i => i.id === 'red-paper').cost = 20;
  report = S.validateCatalog(broken);
  assert.equal(report.ok, false);
  assert.ok(report.errors.some(e => e.includes('14조각')));

  broken = cloneCatalog();
  broken[0].effects[0].text = '';
  report = S.validateCatalog(broken);
  assert.equal(report.ok, false);
  assert.ok(report.errors.some(e => e.includes('문장')));

  broken = cloneCatalog();
  broken[0].effects[0].triggers = ['whenever'];
  report = S.validateCatalog(broken);
  assert.equal(report.ok, false);
  assert.ok(report.errors.some(e => e.includes('whenever')));

  broken = cloneCatalog();
  broken.find(i => i.id === 'perforation-hound-fang').recipe.push('no-such-material');
  report = S.validateCatalog(broken);
  assert.equal(report.ok, false);
  assert.ok(report.errors.some(e => e.includes('no-such-material')));

  broken = cloneCatalog();
  broken.find(i => i.id === 'perforation-hound-fang').recipe = ['dotted-wrapping-paper', 'folded-blade-shard', 'folded-blade-shard'];
  report = S.validateCatalog(broken);
  assert.equal(report.ok, false);
  assert.ok(report.errors.some(e => e.includes('중복')));

  broken = cloneCatalog().filter(i => i.id !== 'red-paper');
  report = S.validateCatalog(broken);
  assert.equal(report.ok, false);
  assert.ok(report.errors.some(e => e.includes('25종')));
});

test('전 조합식 8종 성공: 재료 소모 · 조각 차감 · 완성 도구 1개 지급', () => {
  for (const tool of S.COMPLETED_TOOLS) {
    const extra = S.MATERIALS.find(m => !tool.recipe.includes(m.id)); // 조합에 안 쓰는 여분 재료
    const items = Object.fromEntries(tool.recipe.map(id => [id, 1]));
    items[extra.id] = 2;
    const inv = S.createInventory({ pieces: tool.cost + 5, items });

    const check = S.canCraft(inv, tool.id);
    assert.equal(check.ok, true, `${tool.name}: ${check.message}`);
    assert.equal(check.requiredPieces, tool.cost);
    assert.equal(check.missingPieces, 0);

    const result = S.craftConceptTool(inv, tool.name); // 이름으로도 조합된다
    assert.equal(result.ok, true, `${tool.name}: ${result.message}`);
    assert.equal(result.crafted.id, tool.id);
    assert.equal(result.spentPieces, tool.cost);
    assert.equal(result.consumed.length, tool.recipe.length);
    assert.deepEqual(result.consumed.map(c => c.id), tool.recipe);

    // 새 재고: 재료 소모 · 조각 차감 · 완성 도구 1개
    assert.equal(result.inventory.pieces, 5, tool.name);
    assert.equal(result.inventory.items[tool.id], 1, tool.name);
    for (const id of tool.recipe) assert.equal(result.inventory.items[id], undefined, `${tool.name}: ${id}`);
    assert.equal(result.inventory.items[extra.id], 2, tool.name);

    // 원본 재고는 그대로(비변경)
    assert.equal(inv.pieces, tool.cost + 5);
    assert.equal(inv.items[tool.id], undefined);
    for (const id of tool.recipe) assert.equal(inv.items[id], 1);

    // 완성 도구는 1회 한정: 이미 보유하면 다시 조합할 수 없다.
    const dupCheck = S.canCraft(result.inventory, tool.id);
    assert.equal(dupCheck.ok, false);
    assert.equal(dupCheck.reason, 'already_owned');
  }
});

test('히어로 레드 4재료: 순서를 뒤바꿔 넣어도 같은 조합식으로 성공한다', () => {
  const hero = S.COMPLETED_TOOLS.find(t => t.id === 'best-hero-figure');
  assert.deepEqual(hero.recipe.slice().sort(), ['motorcycle-helmet', 'red-paper', 'sentai-video', 'star-badge']);

  const reversed = hero.recipe.slice().reverse();
  const scrambled = [hero.recipe[2], hero.recipe[0], hero.recipe[3], hero.recipe[1]];

  for (const order of [reversed, scrambled]) {
    assert.equal(S.findRecipeByMaterials(order).id, 'best-hero-figure');
    const items = Object.fromEntries(order.map(id => [id, 1]));
    const inv = S.createInventory({ pieces: 12, items });
    const result = S.craftConceptTool(inv, 'best-hero-figure');
    assert.equal(result.ok, true, result.message);
    assert.equal(result.crafted.name, '최고의 히어로 피규어');
    assert.equal(result.crafted.grade, '전설');
    assert.equal(result.inventory.pieces, 0);
    assert.equal(result.inventory.items['best-hero-figure'], 1);
    for (const id of order) assert.equal(result.inventory.items[id], undefined);
  }

  // 재료 집합이 다르면(오조합) 어떤 레시피에도 맞지 않는다.
  assert.equal(S.findRecipeByMaterials(['red-paper', 'motorcycle-helmet', 'sentai-video']), null);
  assert.equal(S.findRecipeByMaterials(['red-paper', 'motorcycle-helmet', 'sentai-video', 'silver-cutlery']), null);
  assert.equal(S.findRecipeByMaterials(['red-paper', 'red-paper']), null);
  assert.equal(S.findRecipeByMaterials(['red-paper', 'best-hero-figure']), null);
});

test('원자적 실패: 재료 부족 · 조각 부족 · 오조합 · 중복 제작 · 알 수 없는 도구', () => {
  const hero = S.COMPLETED_TOOLS.find(t => t.id === 'best-hero-figure');
  const fullItems = Object.fromEntries(hero.recipe.map(id => [id, 1]));

  // 1) 재료 부족 (한 재료가 빠짐)
  {
    const inv = S.createInventory({ pieces: 12, items: { 'red-paper': 1, 'motorcycle-helmet': 1, 'sentai-video': 1 } });
    const snapshot = structuredClone(inv);
    const check = S.canCraft(inv, 'best-hero-figure');
    assert.equal(check.ok, false);
    assert.equal(check.reason, 'missing_materials');
    assert.deepEqual(check.missingMaterials, ['star-badge']);
    assert.deepEqual(check.missingMaterialNames, ['별 모양 뱃지']);
    const result = S.craftConceptTool(inv, 'best-hero-figure');
    assert.equal(result.ok, false);
    assert.equal(result.reason, 'missing_materials');
    assert.equal(result.crafted, null);
    assert.equal(result.spentPieces, 0);
    assert.deepEqual(result.consumed, []);
    assert.equal(result.inventory, inv); // 같은 객체 그대로
    assert.deepEqual(inv, snapshot);    // 상태 불변
  }

  // 2) 조각 부족 (재료는 전부 보유, 11조각만 있음)
  {
    const inv = S.createInventory({ pieces: 11, items: fullItems });
    const snapshot = structuredClone(inv);
    const check = S.canCraft(inv, 'best-hero-figure');
    assert.equal(check.ok, false);
    assert.equal(check.reason, 'insufficient_pieces');
    assert.equal(check.missingPieces, 1);
    assert.equal(check.requiredPieces, 12);
    assert.deepEqual(check.missingMaterials, []);
    const result = S.craftConceptTool(inv, 'best-hero-figure');
    assert.equal(result.ok, false);
    assert.equal(result.reason, 'insufficient_pieces');
    assert.equal(result.inventory, inv);
    assert.deepEqual(inv, snapshot);
  }

  // 3) 오조합 (레시피에 없는 재료가 섞이고 하나가 빠짐) — 8조각은 충분
  {
    const inv = S.createInventory({
      pieces: 12,
      items: { 'red-paper': 1, 'motorcycle-helmet': 1, 'sentai-video': 1, 'silver-cutlery': 1 }
    });
    const snapshot = structuredClone(inv);
    assert.equal(S.findRecipeByMaterials(Object.keys(inv.items)), null);
    const result = S.craftConceptTool(inv, 'best-hero-figure');
    assert.equal(result.ok, false);
    assert.equal(result.reason, 'missing_materials');
    assert.deepEqual(result.check.missingMaterials, ['star-badge']);
    assert.deepEqual(inv, snapshot);

    // 재료 도구 자체는 조합 대상이 아니다.
    const matResult = S.craftConceptTool(inv, 'red-paper');
    assert.equal(matResult.ok, false);
    assert.equal(matResult.reason, 'not_a_recipe');
    assert.deepEqual(inv, snapshot);
  }

  // 4) 중복 제작 (이미 완성 도구를 보유)
  {
    const inv = S.createInventory({ pieces: 20, items: { ...fullItems, 'best-hero-figure': 1 } });
    const snapshot = structuredClone(inv);
    const check = S.canCraft(inv, 'best-hero-figure');
    assert.equal(check.ok, false);
    assert.equal(check.reason, 'already_owned');
    const result = S.craftConceptTool(inv, 'best-hero-figure');
    assert.equal(result.ok, false);
    assert.equal(result.reason, 'already_owned');
    assert.equal(result.inventory, inv);
    assert.deepEqual(inv, snapshot);
  }

  // 5) 알 수 없는 도구
  {
    const inv = S.createInventory({ pieces: 20, items: fullItems });
    const snapshot = structuredClone(inv);
    const result = S.craftConceptTool(inv, '없는 도구');
    assert.equal(result.ok, false);
    assert.equal(result.reason, 'unknown_item');
    assert.equal(result.inventory, inv);
    assert.deepEqual(inv, snapshot);
  }

  // 6) 재료와 조각이 동시에 부족해도 아무것도 소모되지 않는다.
  {
    const inv = S.createInventory({ pieces: 3, items: { 'red-paper': 1 } });
    const snapshot = structuredClone(inv);
    const result = S.craftConceptTool(inv, 'best-hero-figure');
    assert.equal(result.ok, false);
    assert.equal(result.reason, 'missing_materials');
    assert.equal(result.check.missingPieces, 9);
    assert.equal(result.check.missingMaterials.length, 3);
    assert.deepEqual(inv, snapshot);
  }
});

test('절취선 사냥개의 이빨: 체력 15% 이하 일반 적은 즉시 처형된다', () => {
  const state = S.createPerforationState();
  const normal = { id: 'normal-1', tier: '일반', hp: 4, maxHp: 40 }; // 10%
  const result = S.resolvePerforationExecute(state, normal);
  assert.equal(result.ok, true);
  assert.equal(result.executed, true);
  assert.equal(result.executedTier, '일반');
  assert.equal(result.hpAfter, 0);
  assert.equal(result.mindGained, 4);
  assert.equal(result.protectedByTier, false);
  assert.equal(result.reason, 'executed');
  assert.equal(state.executions, 1);

  // 경계: 정확히 15% 포함, 15% 초과는 미발동
  const atThreshold = S.resolvePerforationExecute(S.createPerforationState(), { id: 'n2', tier: '일반', hp: 6, maxHp: 40 }); // 15%
  assert.equal(atThreshold.executed, true);
  const aboveThreshold = S.resolvePerforationExecute(S.createPerforationState(), { id: 'n3', tier: '일반', hp: 7, maxHp: 40 }); // 17.5%
  assert.equal(aboveThreshold.executed, false);
  assert.equal(aboveThreshold.reason, 'above_threshold');
  assert.equal(aboveThreshold.hpAfter, 7);
  assert.equal(aboveThreshold.mindGained, 0);
});

test('절취선 사냥개의 이빨: 강적·보스·전설 적은 처형 미발동, 대신 절취선 고정 추가 피해 +10%', () => {
  for (const tier of ['강적', '보스', '전설']) {
    const state = S.createPerforationState();
    const target = { id: `t-${tier}`, tier, hp: 4, maxHp: 40 }; // 10%
    const first = S.resolvePerforationExecute(state, target);
    assert.equal(first.executed, false, tier);
    assert.equal(first.protectedByTier, true, tier);
    assert.equal(first.reason, 'protected_tier', tier);
    assert.equal(first.fixedBonusDamagePercent, 10, tier);
    assert.equal(first.hpAfter, 4, tier);
    assert.equal(first.mindGained, 0, tier);

    // 같은 적을 연속 2회 공격 → 절취선 각인(피해 +20%) + 고정 추가 피해 +10% = 30%
    const second = S.resolvePerforationExecute(state, target);
    assert.equal(second.consecutiveHits, 2, tier);
    assert.equal(second.markApplied, true, tier);
    assert.equal(second.markDamagePercent, 20, tier);
    assert.equal(second.executed, false, tier);
    assert.equal(second.protectedByTier, true, tier);
    assert.equal(second.fixedBonusDamagePercent, 10, tier);
    assert.equal(second.totalDamageBonusPercent, 30, tier);
    assert.equal(second.hpAfter, 4, tier);
    assert.equal(second.mindGained, 0, tier);
    assert.equal(state.executions, 0, tier);
    assert.equal(state.marks[target.id], true, tier);
  }

  // 등급이 비어 있는 대상은 일반 적으로 간주하지 않는다(처형 금지).
  const unknown = S.resolvePerforationExecute(S.createPerforationState(), { id: 'x', hp: 1, maxHp: 40 });
  assert.equal(unknown.executed, false);
  assert.equal(unknown.protectedByTier, true);
  assert.equal(unknown.reason, 'unlisted_tier_protected');
});

test('절취선 사냥개의 이빨: 같은 적 연속 2회에만 각인 · 대상이 바뀌면 연속 수 초기화', () => {
  const state = S.createPerforationState();
  const a = { id: 'a', tier: '일반', hp: 30, maxHp: 40 }; // 75%
  const b = { id: 'b', tier: '일반', hp: 30, maxHp: 40 };

  const a1 = S.resolvePerforationExecute(state, a);
  assert.equal(a1.consecutiveHits, 1);
  assert.equal(a1.markApplied, false);
  assert.equal(a1.markDamagePercent, 0);
  assert.equal(a1.executed, false);

  const b1 = S.resolvePerforationExecute(state, b);
  assert.equal(b1.consecutiveHits, 1, '대상이 바뀌면 1부터');
  assert.equal(b1.markApplied, false);

  const a2 = S.resolvePerforationExecute(state, a);
  assert.equal(a2.consecutiveHits, 1, '다시 돌아와도 앞선 연속은 끊겼다');
  assert.equal(a2.markApplied, false);

  const a3 = S.resolvePerforationExecute(state, a);
  assert.equal(a3.consecutiveHits, 2);
  assert.equal(a3.markApplied, true);
  assert.equal(a3.markDamagePercent, 20);
  assert.equal(a3.totalDamageBonusPercent, 20);

  // 세 번째 연속 공격: 각인은 한 번만 적용되고 보너스는 유지된다.
  const a4 = S.resolvePerforationExecute(state, a);
  assert.equal(a4.consecutiveHits, 3);
  assert.equal(a4.markApplied, false);
  assert.equal(a4.markDamagePercent, 20);
  assert.equal(state.marksApplied, 1);
});

test('최고의 히어로 피규어: 열혈 5중첩 즉시 피날레 발동 · 〈최종 합체 일격〉 소비', () => {
  const state = S.createHeroRedState({
    allies: [
      { id: 'ally-1', hp: 20, maxHp: 20 },
      { id: 'ally-2', hp: 20, maxHp: 20 },
      { id: 'ally-3', hp: 20, maxHp: 20 },
      { id: 'ally-4', hp: 20, maxHp: 20 }
    ]
  });

  // 피격·치명타로 열혈 4까지는 아무것도 발동하지 않는다.
  for (let i = 1; i <= 4; i += 1) {
    const r = S.resolveHeroRedTrigger(state, i % 2 === 0 ? 'crit' : 'allyHit');
    assert.equal(r.ok, true);
    assert.equal(r.stackGained, 1);
    assert.equal(state.stacks, i);
    assert.equal(r.finisherTriggered, false);
    assert.equal(state.extraActions, 0);
  }
  assert.equal(state.allies.every(a => a.shield === 0), true);
  assert.equal(state.finisher, null);

  // 5번째: 열혈 최대치 → 즉시 추가 행동 1회 + 아군 전원 보호막 12 + 피해 +25% + 최종 합체 일격 예약
  const fifth = S.resolveHeroRedTrigger(state, 'crit');
  assert.equal(fifth.finisherTriggered, true);
  assert.equal(fifth.stackGained, 1);
  assert.equal(state.stacks, 0, '5중첩 발동 후 열혈 초기화');
  assert.equal(state.extraActions, 1);
  assert.equal(state.finisherCount, 1);
  assert.equal(state.partyDamageBonusPercent, 25);
  assert.equal(state.allies.every(a => a.shield === 12), true);
  assert.deepEqual(state.finisher, {
    name: '〈최종 합체 일격〉',
    ignoreShield: true,
    guaranteedCrit: true,
    damageMultiplier: 2,
    burn: 4
  });
  const finisherEffect = fifth.effects.find(e => e.kind === 'finisher');
  assert.ok(finisherEffect);
  assert.equal(finisherEffect.extraActions, 1);
  assert.equal(finisherEffect.partyShield, 12);
  assert.equal(finisherEffect.partyDamagePercent, 25);
  assert.deepEqual(finisherEffect.nextAttack, state.finisher);

  // 다음 공격은 〈최종 합체 일격〉: ×2(피해 2배) × 1.25(피해 +25%) = 2.5배, 보호막 무시 · 확정 치명타 · 화상 4
  const consumed = S.consumeHeroRedFinisher(state, { baseDamage: 20, targetId: 'boss-1' });
  assert.equal(consumed.ok, true);
  assert.equal(consumed.attack.name, '〈최종 합체 일격〉');
  assert.equal(consumed.attack.damage, 50);
  assert.equal(consumed.attack.damageMultiplier, 2.5);
  assert.equal(consumed.attack.ignoreShield, true);
  assert.equal(consumed.attack.guaranteedCrit, true);
  assert.equal(consumed.attack.burn, 4);
  assert.equal(consumed.attack.targetId, 'boss-1');
  assert.equal(state.finisher, null);
  assert.equal(state.partyDamageBonusPercent, 0);

  // 한 번만 소비된다.
  const again = S.consumeHeroRedFinisher(state, { baseDamage: 20 });
  assert.equal(again.ok, false);
  assert.equal(again.reason, 'no_finisher');

  // 다음 열혈은 다시 1부터 쌓인다.
  const next = S.resolveHeroRedTrigger(state, 'allyHit');
  assert.equal(state.stacks, 1);
  assert.equal(next.finisherTriggered, false);
});

test('최고의 히어로 피규어: 주인공 보정 — 전투당 1회, 치명상에서 체력 1 · 열혈 5 · 1턴 면역', () => {
  const state = S.createHeroRedState();
  const result = S.resolveHeroRedTrigger(state, { type: 'lethal', allyId: 'ally-2' });

  assert.equal(result.ok, true);
  assert.equal(result.crisisTriggered, true);
  assert.equal(result.hpSetTo, 1);
  assert.equal(result.survivedAllyId, 'ally-2');
  assert.equal(result.immunityTurns, 1);
  assert.equal(state.crisisUsed, true);
  assert.equal(state.allies.find(a => a.id === 'ally-2').hp, 1);
  assert.equal(state.immunityTurns, 1);

  // 열혈이 최대치(5)로 충전되므로 피날레도 즉시 발동한다.
  assert.equal(result.finisherTriggered, true);
  assert.equal(state.finisherCount, 1);
  assert.equal(state.extraActions, 1);
  assert.equal(state.finisher.name, '〈최종 합체 일격〉');
  assert.equal(state.allies.every(a => a.shield === 12), true);
  const kinds = result.effects.map(e => e.kind);
  assert.deepEqual(kinds, ['crisis', 'finisher']);
  assert.equal(result.effects[0].filledStacks, 5);
  assert.equal(result.effects[0].name, '주인공 보정');

  // 전투당 1회: 두 번째 치명상에는 발동하지 않고 상태도 그대로다.
  const snapshot = structuredClone(state);
  const second = S.resolveHeroRedTrigger(state, { type: 'lethal', allyId: 'ally-3' });
  assert.equal(second.ok, false);
  assert.equal(second.reason, 'crisis_already_used');
  assert.equal(second.crisisTriggered, false);
  assert.deepEqual(state, snapshot);
  assert.equal(state.allies.find(a => a.id === 'ally-3').hp, 30);

  // 장착하지 않았으면 아무 효과도 없다.
  const off = S.createHeroRedState({ equipped: false });
  const offResult = S.resolveHeroRedTrigger(off, 'allyHit');
  assert.equal(offResult.ok, false);
  assert.equal(offResult.reason, 'not_equipped');
  assert.equal(off.stacks, 0);
  assert.equal(S.resolveHeroRedTrigger(off, { type: 'lethal', allyId: 'ally-1' }).crisisTriggered, false);
  assert.equal(off.allies.find(a => a.id === 'ally-1').hp, 30);
});

test('미색 기계식 마스크: 라운드 종료 초회복(25% · 최대 8) + 과열, 봉합(과열 소모)', () => {
  const state = S.createMachineMaskState({ hp: 20, maxHp: 40, debuffs: ['출혈', '화상'] });

  const r1 = S.resolveMachineMaskRoundEnd(state);
  assert.equal(r1.healed, 5); // 잃은 20 × 25%
  assert.equal(state.hp, 25);
  assert.equal(state.heat, 1);

  const r2 = S.resolveMachineMaskRoundEnd(state);
  assert.equal(r2.healed, 3); // 잃은 15 × 25% = 3.75 → 3
  assert.equal(state.hp, 28);
  assert.equal(state.heat, 2);

  const s1 = S.resolveMachineMaskSuture(state);
  assert.equal(s1.ok, true);
  assert.equal(s1.heatSpent, 2);
  assert.equal(s1.healed, 8); // 2중첩 × 4
  assert.equal(state.hp, 36);
  assert.equal(state.heat, 0);
  assert.equal(s1.removedDebuff, '출혈');
  assert.deepEqual(state.debuffs, ['화상']);

  // 전투당 1회
  const s2 = S.resolveMachineMaskSuture(state);
  assert.equal(s2.ok, false);
  assert.equal(s2.reason, 'already_used_this_battle');
  assert.equal(state.hp, 36);

  // 회복 상한 8
  const cap = S.createMachineMaskState({ hp: 1, maxHp: 60 });
  assert.equal(S.resolveMachineMaskRoundEnd(cap).healed, 8);
  assert.equal(cap.hp, 9);

  // 과열이 없으면 봉합할 수 없다.
  const cold = S.createMachineMaskState({ hp: 10, maxHp: 40 });
  const noHeat = S.resolveMachineMaskSuture(cold);
  assert.equal(noHeat.ok, false);
  assert.equal(noHeat.reason, 'no_heat');
  assert.equal(cold.sutureUsed, false);
});

test('불굴의 검은 반바지: 부러지지 않는 허리(사망 생존) · 기합!', () => {
  const state = S.createBlackShortsState({ hp: 0, maxHp: 30 });

  const d1 = S.resolveBlackShortsDeathSave(state);
  assert.equal(d1.ok, true);
  assert.equal(state.hp, 1);
  assert.equal(state.shield, 14);
  assert.equal(state.mind, 8);
  assert.equal(d1.shieldGained, 14);
  assert.equal(d1.mindGained, 8);

  const d2 = S.resolveBlackShortsDeathSave(state);
  assert.equal(d2.ok, false);
  assert.equal(d2.reason, 'already_used_this_battle');
  assert.equal(state.hp, 1);
  assert.equal(state.shield, 14);
  assert.equal(state.mind, 8);

  // 기합!: 받은 피해 11의 50% → 5(내림) 고정 추가 피해, 전투당 1회
  const sp1 = S.resolveBlackShortsSpirit(state, { damageTaken: 11 });
  assert.equal(sp1.ok, true);
  assert.equal(sp1.fixedBonusAdded, 5);
  assert.equal(state.nextAttackFlatBonus, 5);
  assert.equal(sp1.redirectingPartyAttacksThisRound, true);

  const sp2 = S.resolveBlackShortsSpirit(state, { damageTaken: 20 });
  assert.equal(sp2.ok, false);
  assert.equal(sp2.reason, 'already_used_this_battle');
  assert.equal(state.nextAttackFlatBonus, 5);
});

test('이름을 지운 호적부: 빈칸의 무게 3중첩 상한 · 이름 소거', () => {
  const state = S.createRegistryState();
  for (let i = 1; i <= 3; i += 1) {
    const r = S.resolveRegistryDownedAlly(state);
    assert.equal(r.ok, true);
    assert.equal(r.stacks, i);
    assert.equal(r.capped, false);
    assert.equal(state.partyDamageBonusPercent, i * 12);
    assert.equal(state.partyDamageReductionPercent, i * 8);
  }
  const fourth = S.resolveRegistryDownedAlly(state);
  assert.equal(fourth.stacks, 3);
  assert.equal(fourth.capped, true);
  assert.equal(fourth.stackGained, 0);
  assert.equal(state.partyDamageBonusPercent, 36);
  assert.equal(state.partyDamageReductionPercent, 24);

  const target = { id: 'enemy-1' };
  const ne1 = S.resolveRegistryNameErasure(state, target);
  assert.equal(ne1.ok, true);
  assert.equal(ne1.sealedTurns, 2);
  assert.equal(ne1.sealStackGain, true);
  assert.equal(target.sealedTurns, 2);
  assert.equal(state.shield, 12);

  const ne2 = S.resolveRegistryNameErasure(state, target);
  assert.equal(ne2.ok, false);
  assert.equal(ne2.reason, 'already_used_this_battle');
  assert.equal(state.shield, 12);
});
