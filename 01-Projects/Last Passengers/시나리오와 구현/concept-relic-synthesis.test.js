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

test('카탈로그 무결성: 정본 등급 3단계 · 재료 29 · 1차 완성 9 · 2중 2 · 비밀 1 · 종이 3 · 단독 10 = 54종', () => {
  assert.deepEqual([...S.CONCEPT_GRADES], ['소문', '괴담', '전설']);
  assert.equal(S.MATERIALS.length, 29);
  assert.equal(S.COMPLETED_TOOLS.length, 9);
  assert.equal(S.TIER2_TOOLS.length, 2);
  assert.equal(S.HIDDEN_TOOLS.length, 1);
  assert.equal(S.PAPER_ITEMS.length, 3);
  assert.equal(S.STANDALONE_TOOLS.length, 10);
  assert.equal(S.CATALOG.length, 54);

  const report = S.validateCatalog();
  assert.equal(report.ok, true, report.errors.join('\n'));
  assert.deepEqual(report.errors, []);
  assert.deepEqual(report.stats, {
    total: 54,
    materials: 29,
    completed: 9,
    tier2: 2,
    hidden: 1,
    papers: 3,
    standalone: 10,
    grades: ['소문', '괴담', '전설'],
    materialGrades: { '소문': 23, '괴담': 6 },
    completedGrades: { '괴담': 6, '전설': 3 },
    standaloneGrades: { '소문': 3, '괴담': 4, '전설': 3 },
    paperGrades: { '소문': 1, '괴담': 1, '전설': 1 }
  });

  // 재료 29종 이름(기존 25종 + 익사자들의 푸른 창 재료 4종).
  assert.deepEqual(S.MATERIALS.map(m => m.name), [
    '빨간 색종이', '오토바이 헬멧', '전대물 비디오', '별 모양 뱃지', '찢어지지 않는 검은 천',
    '의리의 매듭끈', '기합의 호루라기', '한쪽 날개 표식', '미색 판금 조각', '검은 속티 자락',
    '점선이 그어진 포장지', '접힌 칼날 조각', '흰 벽 가루', '되감긴 실타래', '미로 입구 표지판',
    '물에 젖은 종의 추', '빈 관 나무못', '인양의 밧줄', '검은 가죽 표지', '이름이 지워진 줄',
    '무게가 남은 빈칸', '12월 31일 달력 쪽', '뼈 장식 높은 모자', '검붉은 식탁보', '은빛 나이프와 포크',
    '창날 파편', '심해수', '깨진 용골', '부러지지 않는 신념(봉)'
  ]);

  // 재료 등급·가격: 소문 14조각 / 괴담 21조각
  for (const m of S.MATERIALS) {
    if (m.grade === '소문') assert.equal(m.cost, 14, m.name);
    else assert.equal(m.cost, 21, m.name);
    assert.equal(m.effects.length, 1, m.name);
    assert.equal(m.recipe, null, m.name);
  }

  // 완성 9종: 이름 · 등급 · 조합비 (2재료 8 / 3재료 10 / 4재료 12)
  assert.deepEqual(S.COMPLETED_TOOLS.map(t => [t.name, t.grade, t.cost]), [
    ['최고의 히어로 피규어', '전설', 12],
    ['불굴의 검은 반바지', '괴담', 10],
    ['미색 기계식 마스크', '괴담', 10],
    ['절취선 사냥개의 이빨', '괴담', 8],
    ['흰색 미로의 실타래', '괴담', 10],
    ['빈 관을 끄는 종', '괴담', 10],
    ['이름을 지운 호적부', '전설', 12],
    ['미식가의 상차림', '괴담', 10],
    ['익사자들의 푸른 창', '전설', 12]
  ]);
  for (const t of S.COMPLETED_TOOLS) {
    assert.ok(t.recipe.length >= 2 && t.recipe.length <= 4, t.name);
    // 핵심 고유 효과: 절취선 사냥개의 이빨은 고유 지속 1개, 익사자들의 푸른 창은 3개(고유 지속·주기 발동·위기 발동), 나머지 7종은 2개.
    const coreEffects = t.effects.filter(e => e.type !== '재료 계승');
    if (t.id === 'perforation-hound-fang') assert.equal(coreEffects.length, 1, t.name);
    else if (t.id === 'drowned-blue-spear') assert.equal(coreEffects.length, 3, t.name);
    else assert.equal(coreEffects.length, 2, t.name);
    assert.equal(coreEffects[0].type, '고유 지속', t.name);
    for (const core of coreEffects.slice(1)) assert.ok(['사용', '위기 발동', '주기 발동'].includes(core.type), t.name);

    // 전역 규칙 1: 레시피 재료 전부가 inheritedEffects에 1:1로 계승/강화돼 있고, effects에도 '재료 계승' 효과가 있다.
    assert.equal(t.inheritedEffects.length, t.recipe.length, t.name);
    assert.deepEqual(t.inheritedEffects.map(e => e.materialId).sort(), [...t.recipe].sort(), t.name);
    for (const entry of t.inheritedEffects) {
      const mat = S.MATERIALS.find(m => m.id === entry.materialId);
      assert.equal(entry.materialName, mat.name, `${t.name}: ${entry.materialId}`);
      assert.ok(['inherited', 'upgraded'].includes(entry.mode), t.name);
      assert.ok(entry.summary.length > 0, t.name);
      const inheritedEffect = t.effects.find(e => e.type === '재료 계승' && e.materialId === entry.materialId);
      assert.ok(inheritedEffect, `${t.name}: ${entry.materialId}`);
      assert.equal(inheritedEffect.text, entry.summary, t.name);
      if (entry.mode === 'upgraded') assert.notEqual(entry.summary, mat.effects[0].text, `${t.name}: ${entry.materialId} 강화 문장`);
    }
  }
  // 4재료 조합은 전설 3종(히어로 피규어 · 이름을 지운 호적부 · 익사자들의 푸른 창)뿐이다.
  assert.deepEqual(
    S.COMPLETED_TOOLS.filter(t => t.recipe.length === 4).map(t => t.name).sort(),
    ['이름을 지운 호적부', '익사자들의 푸른 창', '최고의 히어로 피규어'].sort()
  );

  // 익사자들의 푸른 창: 4재료 전설 12조각 · 대상 익사자들의 군주 · 재료 계승 4/4(3강화 1계승).
  const spear = S.COMPLETED_TOOLS.find(t => t.id === 'drowned-blue-spear');
  assert.equal(spear.grade, '전설');
  assert.equal(spear.cost, 12);
  assert.equal(spear.target, '익사자들의 군주');
  assert.deepEqual(spear.recipe, ['spear-tip-shard', 'deep-sea-water', 'broken-keel', 'unbreakable-faith-rod']);
  assert.deepEqual(spear.inheritedEffects.map(e => [e.materialId, e.mode]), [
    ['spear-tip-shard', 'upgraded'],
    ['deep-sea-water', 'upgraded'],
    ['broken-keel', 'upgraded'],
    ['unbreakable-faith-rod', 'inherited']
  ]);
  assert.deepEqual(spear.effects.filter(e => e.type !== '재료 계승').map(e => [e.type, e.name]), [
    ['고유 지속', '녹슬게 하는 심해'],
    ['주기 발동', '슈퍼문의 조공'],
    ['위기 발동', '가라앉지 않는 자']
  ]);

  // 모든 재료가 정확히 한 조합식에만 쓰이고, 29개 슬롯을 모두 채운다.
  const slots = S.COMPLETED_TOOLS.flatMap(t => t.recipe);
  assert.equal(slots.length, 29);
  assert.equal(new Set(slots).size, 29);
  assert.deepEqual([...slots].sort(), S.MATERIALS.map(m => m.id).sort());

  // 단독 개념 도구 10종: 승인 사양의 이름·등급, isCraftable: false, source '단독 획득', top-level triggers.
  assert.deepEqual(S.STANDALONE_TOOLS.map(t => [t.name, t.grade]), [
    ['녹슨 검표원의 펀치', '소문'],
    ['젖은 성냥갑', '소문'],
    ['남겨 둔 우산', '소문'],
    ['깨진 시계태엽', '괴담'],
    ['피 묻은 영수증', '괴담'],
    ['오방색 부적', '괴담'],
    ['거울 속 도장', '괴담'],
    ['멈추지 않는 톱니 심장', '전설'],
    ['빈 의자의 주인', '전설'],
    ['지워진 마지막 정류장', '전설']
  ]);
  for (const t of S.STANDALONE_TOOLS) {
    assert.equal(t.kind, 'standalone', t.name);
    assert.equal(t.isCraftable, false, t.name);
    assert.equal(t.source, '단독 획득', t.name);
    assert.equal(t.cost, 0, t.name);
    assert.equal(t.recipe, null, t.name);
    assert.ok(Array.isArray(t.triggers) && t.triggers.length > 0, t.name);
    const effectTriggers = [...new Set(t.effects.flatMap(e => e.triggers))];
    assert.deepEqual(t.triggers.slice().sort(), effectTriggers.sort(), t.name);
    for (const effect of t.effects) assert.ok(['고유 지속', '사용', '위기 발동'].includes(effect.type), t.name);
  }

  // 실패 부산물 종이 3종: 소문 종이 조각(4조각) · 괴담 낡은 종이(8조각) · 전설 종이(14조각), 상점 판매 전용.
  assert.deepEqual(S.PAPER_ITEMS.map(p => [p.id, p.name, p.grade, p.sellPrice, p.kind]), [
    ['paper-scrap', '종이 조각', '소문', 4, 'paper'],
    ['worn-paper', '낡은 종이', '괴담', 8, 'paper'],
    ['blank-paper', '종이', '전설', 14, 'paper']
  ]);
  for (const p of S.PAPER_ITEMS) {
    assert.equal(p.cost, 0, p.name);
    assert.equal(p.recipe, null, p.name);
    assert.equal(p.target, null, p.name);
    assert.ok(p.description.length > 0, p.name);
  }
  assert.deepEqual(S.FAILURE_PAPER_BY_GRADE, { '소문': 'paper-scrap', '괴담': 'worn-paper', '전설': 'blank-paper' });

  // 비밀 조합 도구 1종: 누군가의 종이 · 전설 · isHidden · secret · tier hidden · 종이 5장 · 최종 위력 +100%.
  const hidden = S.HIDDEN_TOOLS[0];
  assert.equal(S.HIDDEN_TOOLS.length, 1);
  assert.equal(hidden.id, 'someones-paper');
  assert.equal(hidden.name, '누군가의 종이');
  assert.equal(hidden.kind, 'hidden');
  assert.equal(hidden.tier, 'hidden');
  assert.equal(hidden.isHidden, true);
  assert.equal(hidden.secret, true);
  assert.equal(hidden.grade, '전설');
  assert.equal(hidden.cost, 0);
  assert.deepEqual(hidden.recipe, ['blank-paper', 'blank-paper', 'blank-paper', 'blank-paper', 'blank-paper']);
  assert.deepEqual(S.SOMEONES_PAPER_RECIPE, hidden.recipe);
  assert.equal(hidden.effects.length, 1);
  assert.equal(hidden.effects[0].text, '아군 모든 최종 위력 +100%.');
  assert.equal(hidden.effects[0].params.finalPowerBonusPercent, 100);
  assert.equal(S.SOMEONES_PAPER_FINAL_POWER_BONUS_PERCENT, 100);
  assert.equal(S.findItem('누군가의 종이').id, 'someones-paper');

  // 2중 조합(2차 합성) 도구 2종: tier 2 · 전설 · 14조각 · 3재료 · 재료 계승·강화 3/3.
  assert.deepEqual(S.TIER2_TOOLS.map(t => [t.id, t.name, t.grade, t.cost, t.tier, t.kind]), [
    ['endless-voyage-legend', '끝나지 않는 항해의 전설', '전설', 14, 2, 'complete'],
    ['nameless-hero-record', '이름 없는 영웅의 기록', '전설', 14, 2, 'complete']
  ]);
  const endless = S.TIER2_TOOLS[0];
  assert.deepEqual(endless.recipe, ['drowned-blue-spear', 'empty-coffin-bell', 'rewound-thread-spool']);
  assert.deepEqual(endless.inheritedEffects.map(e => [e.materialId, e.mode]), [
    ['drowned-blue-spear', 'inherited'], ['empty-coffin-bell', 'upgraded'], ['rewound-thread-spool', 'upgraded']
  ]);
  assert.deepEqual(endless.effects.filter(e => e.type !== '재료 계승').map(e => [e.type, e.name]), [
    ['고유 지속', '끝나지 않는 항해'], ['주기 발동', '〈끝나지 않는 조공〉']
  ]);
  assert.ok(endless.effects[0].text.includes('적 전체 속도 -2 (1턴)'));
  assert.ok(endless.effects[1].text.includes('30%'));
  assert.ok(endless.effects[1].text.includes('상한 30'));

  const record = S.TIER2_TOOLS[1];
  assert.deepEqual(record.recipe, ['best-hero-figure', 'nameless-registry', 'dec31-calendar-page']);
  assert.deepEqual(record.inheritedEffects.map(e => [e.materialId, e.mode]), [
    ['best-hero-figure', 'inherited'], ['nameless-registry', 'upgraded'], ['dec31-calendar-page', 'upgraded']
  ]);
  assert.deepEqual(record.effects.filter(e => e.type !== '재료 계승').map(e => [e.type, e.name]), [
    ['고유 지속', '기억의 투지']
  ]);
  assert.ok(record.effects[0].text.includes('`기억의 투지` +1(최대 5)'));
  assert.ok(record.effects[0].text.includes('추가 행동 1회'));
  assert.ok(record.effects[0].text.includes('보호막 16'));
  assert.ok(record.effects[0].text.includes('〈영원의 합체 일격〉'));
  const upgradedRegistry = record.inheritedEffects.find(e => e.materialId === 'nameless-registry');
  assert.ok(upgradedRegistry.summary.includes('+15%') && upgradedRegistry.summary.includes('-10%'));
  const upgradedCalendar = record.inheritedEffects.find(e => e.materialId === 'dec31-calendar-page');
  assert.ok(upgradedCalendar.summary.includes('2라운드마다'));

  // 비밀 조합식은 어떤 공개 목록에도 없다: getVisibleRecipes() 11종(9 + 2중 2), 비밀 ID·이름 없음.
  const visible = S.getVisibleRecipes();
  assert.equal(visible.length, 11);
  const visibleJson = JSON.stringify(visible);
  assert.equal(visibleJson.includes('someones-paper'), false);
  assert.equal(visibleJson.includes('누군가의 종이'), false);
  assert.equal(S.VISIBLE_RECIPE_TOOLS.length, 11);
  assert.equal(S.VISIBLE_RECIPE_TOOLS.some(t => t.id === 'someones-paper'), false);
  const emptyState = S.createWorkshopState({ pieces: 999, items: {} });
  const scrolls = S.getShopRecipeScrolls(emptyState);
  assert.equal(scrolls.length, 11);
  assert.equal(scrolls.some(s => s.recipeId === 'someones-paper'), false);
  assert.equal(JSON.stringify(scrolls).includes('누군가의 종이'), false);
  const emptyBookJson = JSON.stringify(S.getVisibleRecipeBook(emptyState));
  assert.equal(emptyBookJson.includes('someones-paper'), false);
  assert.equal(emptyBookJson.includes('누군가의 종이'), false);
  assert.equal(emptyBookJson.includes('hidden'), false);

  // 전투 훅 요약: 재료 29 + 1차 완성(핵심 18 + 재료 계승 29) + 2중(핵심 3 + 재료 계승 6) + 비밀 1 + 단독 11 = 97개.
  const hooks = S.listCombatHooks();
  assert.equal(hooks.length, 29 + 18 + 29 + 3 + 6 + 1 + 11);
  assert.equal(hooks.filter(h => h.kind === 'standalone').length, 11);
  assert.equal(hooks.filter(h => h.effectType === '재료 계승').length, 29 + 6);
  assert.equal(hooks.filter(h => h.kind === 'hidden').length, 1);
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
  assert.ok(report.errors.some(e => e.includes('29종')));
});

test('validateCatalog는 재료 계승·강화(inheritedEffects) 누락·불일치를 잡아낸다', () => {
  // 1) inheritedEffects 배열 자체가 없음
  let broken = cloneCatalog();
  delete broken.find(i => i.id === 'best-hero-figure').inheritedEffects;
  let report = S.validateCatalog(broken);
  assert.equal(report.ok, false);
  assert.ok(report.errors.some(e => e.includes('inheritedEffects 배열이 없습니다')));

  // 2) 레시피 재료 한 종이 계승 목록에서 빠짐(1:1 매핑 누락)
  broken = cloneCatalog();
  broken.find(i => i.id === 'best-hero-figure').inheritedEffects =
    broken.find(i => i.id === 'best-hero-figure').inheritedEffects.filter(e => e.materialId !== 'star-badge');
  report = S.validateCatalog(broken);
  assert.equal(report.ok, false);
  assert.ok(report.errors.some(e => e.includes('star-badge') && e.includes('계승·강화되지 않았습니다')));

  // 3) 같은 재료가 중복 매핑됨
  broken = cloneCatalog();
  broken.find(i => i.id === 'drowned-blue-spear').inheritedEffects.push(
    broken.find(i => i.id === 'drowned-blue-spear').inheritedEffects[0]
  );
  report = S.validateCatalog(broken);
  assert.equal(report.ok, false);
  assert.ok(report.errors.some(e => e.includes('중복 매핑')));

  // 4) materialName 불일치
  broken = cloneCatalog();
  broken.find(i => i.id === 'best-hero-figure').inheritedEffects[0].materialName = '다른 이름';
  report = S.validateCatalog(broken);
  assert.equal(report.ok, false);
  assert.ok(report.errors.some(e => e.includes('materialName')));

  // 5) mode 오값
  broken = cloneCatalog();
  broken.find(i => i.id === 'best-hero-figure').inheritedEffects[0].mode = 'same';
  report = S.validateCatalog(broken);
  assert.equal(report.ok, false);
  assert.ok(report.errors.some(e => e.includes('inherited 또는 upgraded')));

  // 6) summary 빈 문자열
  broken = cloneCatalog();
  broken.find(i => i.id === 'best-hero-figure').inheritedEffects[0].summary = '   ';
  report = S.validateCatalog(broken);
  assert.equal(report.ok, false);
  assert.ok(report.errors.some(e => e.includes('summary가 비어')));

  // 7) upgraded인데 재료 효과와 문장이 그대로 같음(강화 내용 없음)
  broken = cloneCatalog();
  const hero = broken.find(i => i.id === 'best-hero-figure');
  hero.inheritedEffects[0].summary = '피격 후 다음 공격 피해 +15%.';
  hero.effects.find(e => e.type === '재료 계승' && e.materialId === 'red-paper').text = '피격 후 다음 공격 피해 +15%.';
  report = S.validateCatalog(broken);
  assert.equal(report.ok, false);
  assert.ok(report.errors.some(e => e.includes('upgraded인데')));

  // 8) summary와 effects의 재료 계승 문장 불일치
  broken = cloneCatalog();
  broken.find(i => i.id === 'best-hero-figure').inheritedEffects[0].summary = '피격 후 다음 공격 피해 +99%.';
  report = S.validateCatalog(broken);
  assert.equal(report.ok, false);
  assert.ok(report.errors.some(e => e.includes('일치하지 않습니다')));

  // 9) effects에서 재료 계승 효과 하나가 빠짐
  broken = cloneCatalog();
  const hero2 = broken.find(i => i.id === 'best-hero-figure');
  hero2.effects = hero2.effects.filter(e => !(e.type === '재료 계승' && e.materialId === 'star-badge'));
  report = S.validateCatalog(broken);
  assert.equal(report.ok, false);
  assert.ok(report.errors.some(e => e.includes('대응하는') && e.includes('재료 계승')));
});

test('전역 규칙: 직접 순서 밀기 금지 표현이 카탈로그·코드에 0건이고 validateCatalog가 잡아낸다', () => {
  // 금지 표현을 유니코드 이스케이프로 만들어 소스 grep에는 걸리지 않게 한다.
  const directOrder = '\ud589\ub3d9 \uc21c\uc11c';
  const lastPlace = '\ub9e8 \ub4a4';
  const backwardText = '\ub4a4\ub85c \ubc00';
  const forbiddenFieldNames = ['push' + 'TurnOrder', 'delay' + 'TurnOrder', 'initiative' + 'ToLast', 'order' + 'PushedBack', 'push' + 'AttackerOrderBack'];

  // 카탈로그 전체(설명·효과·params·inheritedEffects)에 금지 표현 0건
  const serialized = JSON.stringify(S.CATALOG);
  for (const phrase of [directOrder, lastPlace, backwardText, ...forbiddenFieldNames]) {
    assert.equal(serialized.includes(phrase), false, `카탈로그에 남은 금지 표현: ${phrase}`);
  }

  // 속도 감소 표현은 명시돼 있다.
  const whiteMaze = S.findItem('white-maze-thread');
  assert.ok(whiteMaze.effects[0].text.includes('공격자 속도 -3 (1턴)'));
  const rusty = S.findItem('rusty-conductor-punch');
  assert.ok(rusty.effects[0].text.includes('대상 속도 -4 (1턴)'));
  const coffin = S.findItem('empty-coffin-bell');
  assert.ok(coffin.effects.find(e => e.name === '만조의 종').text.includes('적 전체 속도 -2 (1턴)'));
  const spear = S.findItem('drowned-blue-spear');
  assert.ok(spear.effects[0].text.includes('대상 속도 -3 (1턴)'));

  // 금지 표현이 섞이면 validateCatalog가 실패한다.
  let broken = cloneCatalog();
  broken[0].effects[0].text = `적의 ${directOrder}를 ${lastPlace}로 ${backwardText}다.`;
  let report = S.validateCatalog(broken);
  assert.equal(report.ok, false);
  assert.ok(report.errors.some(e => e.includes('직접 순서 밀기 금지 표현')));

  broken = cloneCatalog();
  broken.find(i => i.id === 'white-maze-thread').effects[0].params.onShieldBreak[forbiddenFieldNames[4]] = true;
  report = S.validateCatalog(broken);
  assert.equal(report.ok, false);
  assert.ok(report.errors.some(e => e.includes(forbiddenFieldNames[4])));
});

test('전 조합식 9종 성공: 재료 소모 · 조각 차감 · 완성 도구 1개 지급', () => {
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
  // 계승·강화(무게가 남은 빈칸): 이름 소거 시 자신 정신력 +8 & 다음 피격 반감
  assert.equal(ne1.mindGained, 8);
  assert.equal(state.mind, 8);
  assert.equal(ne1.nextHitHalved, true);
  assert.equal(state.nextHitHalved, true);

  const ne2 = S.resolveRegistryNameErasure(state, target);
  assert.equal(ne2.ok, false);
  assert.equal(ne2.reason, 'already_used_this_battle');
  assert.equal(state.shield, 12);
  assert.equal(state.mind, 8);
});

test('validateCatalog는 손상된 단독 도구 카탈로그를 잡아낸다', () => {
  let broken = cloneCatalog();
  broken.find(i => i.id === 'wet-matchbox').isCraftable = true;
  let report = S.validateCatalog(broken);
  assert.equal(report.ok, false);
  assert.ok(report.errors.some(e => e.includes('isCraftable')));

  broken = cloneCatalog();
  broken.find(i => i.id === 'wet-matchbox').source = '합성';
  report = S.validateCatalog(broken);
  assert.equal(report.ok, false);
  assert.ok(report.errors.some(e => e.includes('source')));

  broken = cloneCatalog();
  broken.find(i => i.id === 'wet-matchbox').cost = 14;
  report = S.validateCatalog(broken);
  assert.equal(report.ok, false);
  assert.ok(report.errors.some(e => e.includes('조각 비용이 0')));

  broken = cloneCatalog();
  broken.find(i => i.id === 'wet-matchbox').triggers = [];
  report = S.validateCatalog(broken);
  assert.equal(report.ok, false);
  assert.ok(report.errors.some(e => e.includes('triggers 배열')));

  broken = cloneCatalog();
  broken.find(i => i.id === 'wet-matchbox').triggers = ['roundFirstAttack', 'roundFirstAttack'];
  report = S.validateCatalog(broken);
  assert.equal(report.ok, false);
  assert.ok(report.errors.some(e => e.includes('중복')));

  broken = cloneCatalog();
  broken.find(i => i.id === 'wet-matchbox').triggers = ['roundFirstAttack', 'turnStart'];
  report = S.validateCatalog(broken);
  assert.equal(report.ok, false);
  assert.ok(report.errors.some(e => e.includes('turnStart')));

  broken = cloneCatalog();
  broken.find(i => i.id === 'wet-matchbox').triggers = ['whenever'];
  report = S.validateCatalog(broken);
  assert.equal(report.ok, false);
  assert.ok(report.errors.some(e => e.includes('whenever')));

  broken = cloneCatalog();
  broken.find(i => i.id === 'wet-matchbox').recipe = ['wet-matchbox'];
  report = S.validateCatalog(broken);
  assert.equal(report.ok, false);
  assert.ok(report.errors.some(e => e.includes('recipe')));

  broken = cloneCatalog();
  broken.find(i => i.id === 'wet-matchbox').grade = '일반';
  report = S.validateCatalog(broken);
  assert.equal(report.ok, false);
  assert.ok(report.errors.some(e => e.includes('등급')));

  broken = cloneCatalog().filter(i => i.id !== 'wet-matchbox');
  report = S.validateCatalog(broken);
  assert.equal(report.ok, false);
  assert.ok(report.errors.some(e => e.includes('10종')));
});

test('단독 개념 도구는 조합 대상이 아니다: canCraft·craftConceptTool 거부, 재고 보유는 가능', () => {
  const inv = S.createInventory({ pieces: 50, items: { 'wet-matchbox': 1, 'bloody-receipt': 1, 'red-paper': 1 } });
  const snapshot = structuredClone(inv);
  for (const tool of S.STANDALONE_TOOLS) {
    const check = S.canCraft(inv, tool.id);
    assert.equal(check.ok, false, tool.name);
    assert.equal(check.reason, 'not_a_recipe', tool.name);
    assert.ok(check.message.includes('단독 획득'), tool.name);
    const result = S.craftConceptTool(inv, tool.name);
    assert.equal(result.ok, false, tool.name);
    assert.equal(result.reason, 'not_a_recipe', tool.name);
    assert.equal(result.inventory, inv);
  }
  assert.deepEqual(inv, snapshot);
  assert.equal(inv.items['wet-matchbox'], 1);
  // 이름·id로 찾을 수 있고, 조합식 매칭에는 끼지 않는다.
  assert.equal(S.findItem('녹슨 검표원의 펀치').id, 'rusty-conductor-punch');
  assert.equal(S.findItem('obang-charm').name, '오방색 부적');
  assert.equal(S.findRecipeByMaterials(['wet-matchbox', 'bloody-receipt']), null);
});

test('녹슨 검표원의 펀치: 전투당 1회 적 1명의 다음 공격 무효화 + 정차 1턴(대상 속도 -4)', () => {
  const state = S.createRustyPunchState();
  const enemy = { id: 'enemy-1', nextAttackNullified: 0 };
  const r1 = S.resolveRustyPunchUse(state, enemy);
  assert.equal(r1.ok, true);
  assert.equal(r1.targetId, 'enemy-1');
  assert.equal(r1.nullifiedNextAttack, true);
  assert.equal(enemy.nextAttackNullified, 1);
  assert.equal(enemy.statuses['정차'], 1);
  // 정차 1턴 = 다음 공격 무효화 + 대상 속도 -4 (1턴)
  assert.equal(enemy.speedDelta, -4);
  assert.equal(enemy.speedDownTurns, 1);
  assert.equal(r1.targetSpeedDelta, -4);
  assert.equal(r1.speedDownTurns, 1);
  assert.deepEqual(r1.statusApplied, { name: '정차', turns: 1, speedDelta: -4 });

  const r2 = S.resolveRustyPunchUse(state, { id: 'enemy-2' });
  assert.equal(r2.ok, false);
  assert.equal(r2.reason, 'already_used_this_battle');

  assert.equal(S.resolveRustyPunchUse(S.createRustyPunchState(), {}).reason, 'no_target');
  assert.equal(S.resolveRustyPunchUse(S.createRustyPunchState({ equipped: false }), enemy).reason, 'not_equipped');
});

test('젖은 성냥갑: 매 라운드 첫 공격에 화상 1, 이미 화상이면 피해 +12%, 물·침수면 불발', () => {
  const state = S.createWetMatchboxState();
  const fresh = { id: 'e1', burnStacks: 0 };
  const r1 = S.resolveWetMatchboxAttack(state, { round: 1, target: fresh });
  assert.equal(r1.ok, true);
  assert.equal(r1.firstAttackThisRound, true);
  assert.equal(r1.misfired, false);
  assert.equal(r1.burnApplied, 1);
  assert.equal(r1.bonusDamagePercent, 0);
  assert.equal(fresh.burnStacks, 1);

  // 같은 라운드 두 번째 공격은 발동하지 않는다.
  const dup = S.resolveWetMatchboxAttack(state, { round: 1, target: fresh });
  assert.equal(dup.ok, false);
  assert.equal(dup.reason, 'already_attacked_this_round');
  assert.equal(fresh.burnStacks, 1);

  // 다음 라운드 첫 공격: 이미 화상 상태 → 화상 +1, 이번 공격 피해 +12%
  const r2 = S.resolveWetMatchboxAttack(state, { round: 2, target: fresh });
  assert.equal(r2.ok, true);
  assert.equal(r2.alreadyBurning, true);
  assert.equal(r2.bonusDamagePercent, 12);
  assert.equal(r2.burnApplied, 1);
  assert.equal(fresh.burnStacks, 2);

  // 물/침수 상태 → 불발(화상 미부여, 보너스 없음)
  const wetTarget = { id: 'e2', burnStacks: 0 };
  const r3 = S.resolveWetMatchboxAttack(state, { round: 3, target: wetTarget, wet: true });
  assert.equal(r3.ok, true);
  assert.equal(r3.misfired, true);
  assert.equal(r3.reason, 'misfired_wet');
  assert.equal(r3.burnApplied, 0);
  assert.equal(wetTarget.burnStacks, 0);
  assert.equal(state.misfires, 1);

  // 불발도 그 라운드의 첫 공격은 소진한다.
  assert.equal(S.resolveWetMatchboxAttack(state, { round: 3, target: wetTarget }).reason, 'already_attacked_this_round');
  assert.equal(S.resolveWetMatchboxAttack(S.createWetMatchboxState({ equipped: false }), { round: 1, target: fresh }).reason, 'not_equipped');
});

test('남겨 둔 우산: 체력 비율이 더 낮은 인접 아군의 피해 30% 대신 맞기 + 다음 턴 방어/보호막 +4', () => {
  const state = S.createUmbrellaState({ hp: 30, maxHp: 30 }); // 100%
  const ally = { id: 'ally-2', hp: 10, maxHp: 30, adjacent: true }; // 33%
  const r = S.resolveUmbrellaAllyHit(state, { ally, damage: 10 });
  assert.equal(r.ok, true);
  assert.equal(r.triggered, true);
  assert.equal(r.redirectedDamage, 3);
  assert.equal(r.allyDamageTaken, 7);
  assert.equal(state.hp, 27);
  assert.equal(state.nextTurnDefenseBonus, 4);
  assert.equal(r.nextTurnDefenseBonus, 4);

  // 체력 비율이 낮지 않은 아군은 보호하지 않는다.
  const state2 = S.createUmbrellaState({ hp: 15, maxHp: 30 }); // 50%
  const healthyAlly = { id: 'ally-3', hp: 25, maxHp: 30, adjacent: true }; // 83%
  const no = S.resolveUmbrellaAllyHit(state2, { ally: healthyAlly, damage: 10 });
  assert.equal(no.triggered, false);
  assert.equal(no.reason, 'ally_hp_ratio_not_lower');
  assert.equal(state2.hp, 15);
  assert.equal(no.allyDamageTaken, 10);
  assert.equal(state2.nextTurnDefenseBonus, 0);

  // 비율이 같아도 발동하지 않는다(더 낮은 아군만).
  const equalAlly = { id: 'ally-4', hp: 15, maxHp: 30 };
  assert.equal(S.resolveUmbrellaAllyHit(state2, { ally: equalAlly, damage: 10 }).reason, 'ally_hp_ratio_not_lower');

  // 인접하지 않으면 발동하지 않는다.
  const farAlly = { id: 'ally-5', hp: 3, maxHp: 30, adjacent: false };
  assert.equal(S.resolveUmbrellaAllyHit(state2, { ally: farAlly, damage: 10 }).reason, 'not_adjacent');
  assert.equal(state2.hp, 15);
  assert.equal(S.resolveUmbrellaAllyHit(state2, {}).reason, 'no_ally');
});

test('깨진 시계태엽: 짝수 라운드 속도 +3 · 다음 스킬 코스트 -1, 홀수 라운드는 받는 피해 +10%', () => {
  const state = S.createBrokenClockworkState({ speed: 5 });
  const r1 = S.resolveBrokenClockworkRoundStart(state, 1);
  assert.equal(r1.mode, 'odd');
  assert.equal(r1.damageTakenPercent, 10);
  assert.equal(r1.speedBonus, 0);
  assert.equal(r1.nextSkillCostReduction, 0);
  assert.equal(state.speed, 5);
  const dmg = S.resolveBrokenClockworkTakeDamage(state, { damage: 20 });
  assert.equal(dmg.damageTaken, 22); // 20 × 1.10
  assert.equal(dmg.damageTakenPercent, 10);

  const r2 = S.resolveBrokenClockworkRoundStart(state, 2);
  assert.equal(r2.mode, 'even');
  assert.equal(r2.speedBonus, 3);
  assert.equal(state.speed, 8);
  assert.equal(r2.nextSkillCostReduction, 1);
  assert.equal(r2.damageTakenPercent, 0);
  const dmg2 = S.resolveBrokenClockworkTakeDamage(state, { damage: 20 });
  assert.equal(dmg2.damageTaken, 20);

  // 다음 스킬 1회 코스트 -1, 소모되면 사라진다.
  const use1 = S.resolveBrokenClockworkSkillUse(state, { cost: 3 });
  assert.equal(use1.reduction, 1);
  assert.equal(use1.paidCost, 2);
  const use2 = S.resolveBrokenClockworkSkillUse(state, { cost: 3 });
  assert.equal(use2.reduction, 0);
  assert.equal(use2.paidCost, 3);

  // 짝수→홀수로 돌아오면 속도 보너스가 사라지고 받는 피해 +10%가 돌아온다.
  const r3 = S.resolveBrokenClockworkRoundStart(state, 3);
  assert.equal(r3.mode, 'odd');
  assert.equal(state.speed, 5);
  // 코스트 0 스킬에는 감소가 붙지 않는다.
  const r4 = S.resolveBrokenClockworkRoundStart(state, 4);
  assert.equal(r4.mode, 'even');
  const zero = S.resolveBrokenClockworkSkillUse(state, { cost: 0 });
  assert.equal(zero.reduction, 0);
  assert.equal(zero.paidCost, 0);
});

test('피 묻은 영수증: 잃은 체력 5마다 미수금 +1 · 전투 종료 조각 최대 +12 · 사용(1회) 폭발', () => {
  // 누적 계산: 4 잃음 → 0, 1 더 잃음 → 1(나머지 0), 13 잃음 → 2(나머지 3)
  const state = S.createBloodyReceiptState();
  assert.equal(S.resolveBloodyReceiptHealthLost(state, 4).stacksGained, 0);
  assert.equal(state.debt, 0);
  const r = S.resolveBloodyReceiptHealthLost(state, 1);
  assert.equal(r.stacksGained, 1);
  assert.equal(state.debt, 1);
  const r2 = S.resolveBloodyReceiptHealthLost(state, 13);
  assert.equal(r2.stacksGained, 2);
  assert.equal(r2.remainder, 3);
  assert.equal(state.debt, 3);
  // 남은 나머지 3 + 2 = 5 → +1
  assert.equal(S.resolveBloodyReceiptHealthLost(state, 2).stacksGained, 1);
  assert.equal(state.debt, 4);

  // 전투 종료: 미수금만큼 조각
  const end1 = S.resolveBloodyReceiptBattleEnd(state);
  assert.equal(end1.piecesGained, 4);
  assert.equal(end1.capped, false);

  // 상한 12조각: 미수금 20이어도 12조각
  const rich = S.createBloodyReceiptState();
  S.resolveBloodyReceiptHealthLost(rich, 100); // 20
  assert.equal(rich.debt, 20);
  const end2 = S.resolveBloodyReceiptBattleEnd(rich);
  assert.equal(end2.piecesGained, 12);
  assert.equal(end2.capped, true);
  assert.equal(rich.piecesEarned, 12);

  // 사용(1회): 미수금 전량 소모 → 중첩당 고정 피해 +3
  const burstState = S.createBloodyReceiptState();
  S.resolveBloodyReceiptHealthLost(burstState, 30); // 6
  const burst = S.resolveBloodyReceiptBurst(burstState);
  assert.equal(burst.ok, true);
  assert.equal(burst.spentDebt, 6);
  assert.equal(burst.flatDamage, 18);
  assert.equal(burstState.debt, 0);
  assert.equal(S.resolveBloodyReceiptBurst(burstState).reason, 'already_used_this_battle');
  assert.equal(S.resolveBloodyReceiptBurst(S.createBloodyReceiptState()).reason, 'no_debt');
  assert.equal(S.resolveBloodyReceiptHealthLost(S.createBloodyReceiptState(), 0).reason, 'no_health_lost');
});

test('오방색 부적: 라운드 시작 시 오방 자동 부여 · 면역 발동 시 정신력 +5 & 공격자 방어 -10%', () => {
  const state = S.createObangCharmState({ allies: [{ id: 'ally-1' }, { id: 'ally-2' }] });
  const r1 = S.resolveObangCharmRoundStart(state);
  assert.equal(r1.ok, true);
  assert.equal(r1.grantedTo, 'ally-1');
  assert.equal(state.allies[0].obang, 1);
  // 다음 라운드는 아직 오방이 없는 아군에게 우선 부여
  const r2 = S.resolveObangCharmRoundStart(state);
  assert.equal(r2.grantedTo, 'ally-2');

  // ally-1 에 대한 디버프 시도: 오방이 대신 막고, 시전자 정신력 +5, 공격자 방어 -10%
  const attacker = { id: 'enemy-1' };
  const blocked = S.resolveObangCharmDebuffAttempt(state, { allyId: 'ally-1', attacker });
  assert.equal(blocked.blocked, true);
  assert.equal(blocked.mindGained, 5);
  assert.equal(state.mind, 5);
  assert.equal(blocked.attackerDefensePercent, -10);
  assert.equal(attacker.defenseModifierPercent, -10);
  assert.equal(state.allies[0].obang, 0);

  // 오방이 소진된 뒤 같은 아군에 대한 디버프는 막지 못한다.
  const after = S.resolveObangCharmDebuffAttempt(state, { allyId: 'ally-1', attacker });
  assert.equal(after.blocked, false);
  assert.equal(after.reason, 'no_obang');
  assert.equal(state.mind, 5);
  assert.equal(attacker.defenseModifierPercent, -10);

  // 두 번째 면역: 누적 방어 감소 -20%
  const blocked2 = S.resolveObangCharmDebuffAttempt(state, { allyId: 'ally-2', attacker });
  assert.equal(blocked2.blocked, true);
  assert.equal(attacker.defenseModifierPercent, -20);
  assert.equal(state.mind, 10);
  assert.equal(state.immunitiesTriggered, 2);
});

test('거울 속 도장: 전투당 1회 직전 아군 공격 스킬 50% 즉시 복제(코스트 0 · 연속 2턴 불가)', () => {
  const state = S.createMirrorStampState();
  const skill = { name: '관통 사격', baseDamage: 22 };
  const r = S.resolveMirrorStampUse(state, { lastAttackSkill: skill, turn: 3 });
  assert.equal(r.ok, true);
  assert.equal(r.copiedSkillName, '관통 사격');
  assert.equal(r.powerPercent, 50);
  assert.equal(r.cost, 0);
  assert.equal(r.immediate, true);
  assert.equal(r.damage, 11); // 22 × 50%
  assert.equal(state.used, true);
  // 전투당 1회
  assert.equal(S.resolveMirrorStampUse(state, { lastAttackSkill: skill, turn: 5 }).reason, 'already_used_this_battle');

  // 연속 2턴 사용 불가: 턴 3에 썼으면 턴 4에는 다시 써도 막힌다(새 충전 상태 가정).
  state.used = false;
  const consecutive = S.resolveMirrorStampUse(state, { lastAttackSkill: skill, turn: 4 });
  assert.equal(consecutive.ok, false);
  assert.equal(consecutive.reason, 'consecutive_turn_forbidden');
  // 한 턴 건너뛰면 사용 가능
  const later = S.resolveMirrorStampUse(state, { lastAttackSkill: skill, turn: 5 });
  assert.equal(later.ok, true);
  assert.equal(later.damage, 11);

  // 복제할 스킬이 없으면 발동하지 않는다.
  const noSkill = S.resolveMirrorStampUse(S.createMirrorStampState(), { turn: 1 });
  assert.equal(noSkill.ok, false);
  assert.equal(noSkill.reason, 'no_skill_to_copy');
});

test('멈추지 않는 톱니 심장: 턴 시작 체력 4 지불 → 피해 +30% · 치명타 +20%, 처치 시 환급 + 정신력 6', () => {
  const state = S.createTickingHeartState({ hp: 30, maxHp: 30 });
  const t1 = S.resolveTickingHeartTurnStart(state);
  assert.equal(t1.hpPaid, 4);
  assert.equal(state.hp, 26);
  assert.equal(t1.attackDamagePercent, 30);
  assert.equal(t1.critRatePercent, 20);
  assert.equal(state.attackDamagePercent, 30);
  assert.equal(state.critRatePercent, 20);

  // 처치: 이번 턴 지불한 4를 되돌려받고 정신력 +6
  const k1 = S.resolveTickingHeartKill(state);
  assert.equal(k1.refundedHp, 4);
  assert.equal(state.hp, 30);
  assert.equal(k1.mindGained, 6);
  assert.equal(state.mind, 6);

  // 같은 턴 두 번째 처치에는 환급이 중복되지 않지만 정신력 +6은 얻는다.
  const k2 = S.resolveTickingHeartKill(state);
  assert.equal(k2.refundedHp, 0);
  assert.equal(state.hp, 30);
  assert.equal(state.mind, 12);

  // 다음 턴 지불 → 환급 상한은 최대 체력
  S.resolveTickingHeartTurnStart(state);
  assert.equal(state.hp, 26);
  state.hp = 29;
  const k3 = S.resolveTickingHeartKill(state);
  assert.equal(k3.refundedHp, 4);
  assert.equal(state.hp, 30); // 29 + 4 = 33 → 30 상한

  // 체력이 4보다 적으면 남은 체력만 지불한다.
  const low = S.createTickingHeartState({ hp: 3, maxHp: 30 });
  const t2 = S.resolveTickingHeartTurnStart(low);
  assert.equal(t2.hpPaid, 3);
  assert.equal(low.hp, 0);
  assert.equal(t2.attackDamagePercent, 30);
  // 체력이 0이면 지불할 수 없다.
  assert.equal(S.resolveTickingHeartTurnStart(low).reason, 'no_hp');
});

test('빈 의자의 주인: 빈 슬롯 1칸당 피해 +20% · 최대 체력 +10 · 라운드당 정신력 +3, 1인 출격 시 행동 +1', () => {
  // 4인 파티에 2명 → 빈 슬롯 2칸
  const state = S.createEmptyChairState({
    partySlots: 4,
    allies: [{ id: 'a1', hp: 20, maxHp: 30 }, { id: 'a2', hp: 30, maxHp: 30 }]
  });
  assert.equal(state.emptySlots, 2);
  assert.equal(state.soloSortie, false);
  assert.equal(state.partyDamagePercent, 40);
  assert.equal(state.partyMaxHpBonus, 20);
  assert.equal(state.partyMindPerRound, 6);
  assert.equal(state.extraActionsPerRound, 0);

  const start = S.resolveEmptyChairBattleStart(state);
  assert.equal(start.partyDamagePercent, 40);
  assert.equal(start.partyMaxHpBonus, 20);
  assert.equal(state.allies[0].maxHp, 50); // 30 + 20
  assert.equal(state.allies[1].maxHp, 50);
  // 최대 체력 보너스는 한 번만 적용된다.
  S.resolveEmptyChairBattleStart(state);
  assert.equal(state.allies[0].maxHp, 50);

  const r1 = S.resolveEmptyChairRoundStart(state);
  assert.equal(r1.mindGainedPerAlly, 6);
  assert.equal(state.allies[0].mind, 6);
  assert.equal(state.allies[1].mind, 6);
  assert.equal(r1.extraActions, 0);

  // 빈 슬롯 0칸 → 보너스 없음
  const full = S.createEmptyChairState({
    partySlots: 4,
    allies: [
      { id: 'a1', hp: 30, maxHp: 30 }, { id: 'a2', hp: 30, maxHp: 30 },
      { id: 'a3', hp: 30, maxHp: 30 }, { id: 'a4', hp: 30, maxHp: 30 }
    ]
  });
  assert.equal(full.emptySlots, 0);
  assert.equal(full.partyDamagePercent, 0);
  assert.equal(full.partyMaxHpBonus, 0);
  assert.equal(full.partyMindPerRound, 0);
  assert.equal(full.extraActionsPerRound, 0);
  const fs = S.resolveEmptyChairBattleStart(full);
  assert.equal(fs.appliedMaxHp.length, 0);
  assert.equal(S.resolveEmptyChairRoundStart(full).mindGainedPerAlly, 0);

  // 1인 단독 출격: 빈 슬롯 3칸 + 매 라운드 행동 횟수 +1
  const solo = S.createEmptyChairState({ partySlots: 4, allies: [{ id: 'solo', hp: 30, maxHp: 30 }] });
  assert.equal(solo.soloSortie, true);
  assert.equal(solo.emptySlots, 3);
  assert.equal(solo.partyDamagePercent, 60);
  assert.equal(solo.partyMaxHpBonus, 30);
  assert.equal(solo.partyMindPerRound, 9);
  assert.equal(solo.extraActionsPerRound, 1);
  const sr = S.resolveEmptyChairRoundStart(solo);
  assert.equal(sr.extraActions, 1);
  assert.equal(sr.mindGainedPerAlly, 9);
  assert.equal(solo.allies[0].mind, 9);
});

test('지워진 마지막 정류장: 라운드 스냅샷 → 턴 종료 직전 되감기(전투당 1회)로 라운드 전 상태 복구', () => {
  const saveSnapshot = S.saveRoundSnapshot;
  const state = S.createRewindStationState({
    round: 2, hp: 30, maxHp: 30, mind: 4, shield: 12,
    consumables: { '회복 물약': 2, '폭탄': 1 },
    enemyState: { 'enemy-1': { hp: 40, acted: false }, 'enemy-2': { hp: 20, acted: false } }
  });
  const saved = saveSnapshot(state);
  assert.equal(saved.ok, true);
  assert.equal(saved.round, 2);
  assert.equal(state.snapshot.round, 2);

  // 라운드가 진행되며 상태가 바뀐다.
  state.hp = 9;
  state.mind = 0;
  state.shield = 0;
  state.consumables['회복 물약'] = 0;
  state.consumables['폭탄'] = 0;
  state.enemyState['enemy-1'].hp = 5;
  state.enemyState['enemy-1'].acted = true;
  state.enemyState['enemy-2'].acted = true;

  const rewind = S.resolveRewindRound(state);
  assert.equal(rewind.ok, true);
  assert.equal(rewind.round, 2);
  assert.equal(rewind.restoredRound, 2);
  assert.equal(rewind.retryRound, true);
  assert.equal(rewind.used, true);
  assert.equal(state.round, 2);
  assert.equal(state.hp, 30);
  assert.equal(state.mind, 4);
  assert.equal(state.shield, 12);
  assert.deepEqual(state.consumables, { '회복 물약': 2, '폭탄': 1 });
  assert.deepEqual(state.enemyState, { 'enemy-1': { hp: 40, acted: false }, 'enemy-2': { hp: 20, acted: false } });
  assert.deepEqual(rewind.restored.enemyState, state.enemyState);
  assert.equal(state.used, true);
  assert.equal(state.rewindCount, 1);

  // 스냅샷과 현재 상태는 분리되어 있다(스냅샷은 되감은 뒤에도 그대로).
  state.consumables['폭탄'] = 5;
  assert.equal(state.snapshot.consumables['폭탄'], 1);

  // 전투당 1회: 두 번째 되감기는 거부되고 상태가 그대로다.
  const snapshot = structuredClone(state);
  const second = S.resolveRewindRound(state);
  assert.equal(second.ok, false);
  assert.equal(second.reason, 'already_used_this_battle');
  assert.deepEqual(state, snapshot);

  // 스냅샷이 없으면 되감을 수 없다.
  const fresh = S.createRewindStationState();
  const none = S.resolveRewindRound(fresh);
  assert.equal(none.ok, false);
  assert.equal(none.reason, 'no_snapshot');
  assert.equal(fresh.used, false);
});

test('흰색 미로의 실타래: 라운드 시작 50% 보호막 재생 · 보호막 파괴 시 공격자 속도 -3 (1턴) + 피해 감소 · 길 잃기', () => {
  const state = S.createWhiteMazeState({ shield: 20 });
  // 1라운드: 직전 라운드 시작 보호막이 없으니 재생 0, 20을 기록
  const r1 = S.resolveWhiteMazeRoundStart(state);
  assert.equal(r1.restored, 0);
  assert.equal(state.lastRoundStartShield, 20);
  assert.equal(state.shield, 20);

  // 보호막이 깨진다 → 공격자 명중 감소 + 공격자 속도 -3 (1턴) + 피해 감소 디버프
  const attacker = { id: 'enemy-1' };
  state.shield = 0;
  const br = S.resolveWhiteMazeShieldBreak(state, attacker);
  assert.equal(br.ok, true);
  assert.equal(br.attackerAccuracyDown, true);
  assert.equal(br.attackerSpeedDelta, -3);
  assert.equal(br.speedDownTurns, 1);
  assert.equal(br.debuffApplied, '피해 감소');
  assert.equal(attacker.accuracyDown, true);
  assert.equal(attacker.speedDelta, -3);
  assert.equal(attacker.speedDownTurns, 1);
  assert.deepEqual(attacker.debuffs, ['피해 감소']);
  assert.equal(br.speedDownCount, 1);
  assert.equal(br.attackerId, 'enemy-1');

  // 보호막이 다시 깨지면 속도 감소는 누적 -6, 지속 턴은 1턴으로 갱신
  S.resolveWhiteMazeShieldBreak(state, attacker);
  assert.equal(attacker.speedDelta, -6);
  assert.equal(attacker.speedDownTurns, 1);
  assert.equal(state.speedDownCount, 2);

  // 2라운드 시작: 직전 라운드 시작 보호막 20의 50% → 10 재생
  const r2 = S.resolveWhiteMazeRoundStart(state);
  assert.equal(r2.previousRoundStartShield, 20);
  assert.equal(r2.restored, 10);
  assert.equal(state.shield, 10);
  assert.equal(state.lastRoundStartShield, 10);

  // 3라운드 시작: 10의 50% → 5 재생
  const r3 = S.resolveWhiteMazeRoundStart(state);
  assert.equal(r3.restored, 5);
  assert.equal(state.shield, 15);

  // 길 잃기: 전투당 1회, 적 버프 1개 무효화 + 정신력 +6
  const target = { id: 'enemy-2', buffs: ['방어 강화', '가속'] };
  const lw1 = S.resolveWhiteMazeLoseWay(state, target);
  assert.equal(lw1.ok, true);
  assert.equal(lw1.nullifiedBuff, '방어 강화');
  assert.equal(lw1.buffsRemaining, 1);
  assert.deepEqual(target.buffs, ['가속']);
  assert.equal(lw1.mindGained, 6);
  assert.equal(state.mind, 6);
  // 계승·강화(미로 입구 표지판): 대상 다음 타겟팅/어그로 혼란 부여
  assert.equal(lw1.aggroConfusionApplied, true);
  assert.equal(target.aggroConfusedNextTurn, true);
  const lw2 = S.resolveWhiteMazeLoseWay(state, target);
  assert.equal(lw2.ok, false);
  assert.equal(lw2.reason, 'already_used_this_battle');
  assert.deepEqual(target.buffs, ['가속']);
});

test('빈 관을 끄는 종: 체력 손실·지불마다 침수 +1(최대 4) · 공격당 중첩×2 고정 피해 · 만조의 종', () => {
  const state = S.createEmptyCoffinState({ hp: 30, maxHp: 30 });
  for (let i = 1; i <= 4; i += 1) {
    const r = S.resolveEmptyCoffinHealthLoss(state, { amount: 3 });
    assert.equal(r.ok, true);
    assert.equal(r.stackGained, 1);
    assert.equal(state.floodStacks, i);
    assert.equal(r.capped, false);
  }
  // 상한 4중첩
  const over = S.resolveEmptyCoffinHealthLoss(state, { amount: 10 });
  assert.equal(over.stackGained, 0);
  assert.equal(over.capped, true);
  assert.equal(state.floodStacks, 4);

  // 매 공격 시 중첩당 고정 추가 피해 +2
  const atk = S.resolveEmptyCoffinAttack(state, { baseDamage: 10 });
  assert.equal(atk.flatBonus, 8);
  assert.equal(atk.totalDamage, 18);

  // 만조의 종: 전투당 1회, 체력 8 지불 → 4중첩 · 임시 보호막 18 · 적 전체 속도 감소
  const tide = S.resolveEmptyCoffinTideOfBell(state);
  assert.equal(tide.ok, true);
  assert.equal(tide.healthPaid, 8);
  assert.equal(state.hp, 22);
  assert.equal(state.floodStacks, 4);
  assert.equal(tide.shieldGained, 18);
  assert.equal(state.shield, 18);
  assert.equal(tide.enemySpeedDownAll, true);
  assert.equal(tide.enemySpeedDelta, -2);
  assert.equal(tide.speedDownTurns, 1);
  assert.equal(state.enemySpeedDelta, -2);
  assert.equal(state.speedDownTurns, 1);
  const tide2 = S.resolveEmptyCoffinTideOfBell(state);
  assert.equal(tide2.ok, false);
  assert.equal(tide2.reason, 'already_used_this_battle');
  assert.equal(state.hp, 22);

  // 침수가 없는 상태에서도 사용 가능, 4중첩으로 채운다
  const fresh = S.createEmptyCoffinState({ hp: 20 });
  const freshTide = S.resolveEmptyCoffinTideOfBell(fresh);
  assert.equal(freshTide.stacksBefore, 0);
  assert.equal(freshTide.stacks, 4);
  assert.equal(fresh.hp, 12);

  // 체력이 8 이하면 지불할 수 없다
  const weak = S.createEmptyCoffinState({ hp: 8 });
  assert.equal(S.resolveEmptyCoffinTideOfBell(weak).reason, 'insufficient_hp');
  assert.equal(weak.tideUsed, false);
});

test('미식가의 상차림: 처치·강타 최대치 시 가장 많이 다친 아군 회복(10)+정신력 4 · 만찬 배분', () => {
  const state = S.createGourmetState({
    hp: 30, maxHp: 30,
    party: [
      { id: 'ally-1', hp: 30, maxHp: 30 },
      { id: 'ally-2', hp: 12, maxHp: 30 }, // 18 missing
      { id: 'ally-3', hp: 25, maxHp: 30 }  // 5 missing
    ]
  });
  // 처치 → 가장 많이 다친 ally-2 회복 10, 정신력 +4
  const k = S.resolveGourmetTrigger(state, 'kill');
  assert.equal(k.triggered, true);
  assert.equal(k.healedAllyId, 'ally-2');
  assert.equal(k.healed, 10);
  assert.equal(state.party[1].hp, 22);
  assert.equal(k.mindGained, 4);
  assert.equal(state.mind, 4);

  // 강타 최대치 → 다시 가장 많이 다친 ally-2(잃은 8) 회복 8(상한), 정신력 +4
  const f = S.resolveGourmetTrigger(state, { type: 'forceMax' });
  assert.equal(f.triggered, true);
  assert.equal(f.healedAllyId, 'ally-2');
  assert.equal(f.healed, 8);
  assert.equal(state.party[1].hp, 30);
  assert.equal(state.mind, 8);
  assert.equal(state.healsResolved, 2);

  // 상처 없는 아군만 있으면 회복 0, 정신력 +4는 얻는다
  const healthy = S.createGourmetState({ party: [{ id: 'a', hp: 30, maxHp: 30 }] });
  const h = S.resolveGourmetTrigger(healthy, 'forceMax');
  assert.equal(h.healed, 0);
  assert.equal(h.healedAllyId, null);
  assert.equal(healthy.mind, 4);
  assert.equal(S.resolveGourmetTrigger(healthy, 'allyHeal').reason, 'unknown_event');

  // 만찬 배분: 전투당 1회, 체력 8 지불 → 아군 전체 8 회복 + 이번 라운드 피해 +15%
  const b = S.resolveGourmetBanquet(state);
  assert.equal(b.ok, true);
  assert.equal(b.healthPaid, 8);
  assert.equal(state.hp, 22);
  assert.equal(b.totalHealed, 5); // ally-3 5 회복(30 상한), 나머지는 이미 최대
  assert.equal(state.party[2].hp, 30);
  assert.equal(state.partyDamageBonusThisRound, 15);
  assert.equal(b.partyDamageBonusThisRound, 15);
  const b2 = S.resolveGourmetBanquet(state);
  assert.equal(b2.ok, false);
  assert.equal(b2.reason, 'already_used_this_battle');
  // 라운드가 끝나면 이번 라운드 피해 보너스는 초기화
  S.resetGourmetRoundBonus(state);
  assert.equal(state.partyDamageBonusThisRound, 0);

  // 체력 8 이하면 만찬 배분 불가
  const weak = S.createGourmetState({ hp: 8 });
  assert.equal(S.resolveGourmetBanquet(weak).reason, 'insufficient_hp');
  assert.equal(weak.banquetUsed, false);
});

test('전 합성 도구 9종 재료 계승·강화 표: 레시피 재료별 계승(강화) 효과가 빠짐없이 일치한다', () => {
  const expected = {
    'best-hero-figure': [
      ['red-paper', 'upgraded', '피격 후 다음 공격 피해 +20%.'],
      ['motorcycle-helmet', 'upgraded', '전투 첫 피격 피해 -50%.'],
      ['sentai-video', 'upgraded', '사용(전투당 1회): 정신력 +10 & 이번 턴 치명타율 +25%.'],
      ['star-badge', 'upgraded', '아군 2명 이상 생존 시 매 공격 추가 피해 +5.']
    ],
    'unyielding-black-shorts': [
      ['unbreakable-black-cloth', 'upgraded', '체력 50% 이하일 때 받는 피해 -25%.'],
      ['loyalty-knot-cord', 'upgraded', '인접 아군 피격 시 정신력 +4 회복.'],
      ['spirit-whistle', 'upgraded', '`기합!` 발동 시 디버프 1개 해제 + 정신력 +12를 함께 적용.']
    ],
    'ivory-mechanical-mask': [
      ['one-wing-emblem', 'upgraded', '회피/방어 성공 시 다음 턴 감각 판정 유리 + `과열` +1.'],
      ['ivory-plate-shard', 'upgraded', '라운드당 1회 치명타 피해의 40% 경감.'],
      ['black-undershirt-hem', 'inherited', '전투 첫 라운드 속도 최상위(선제) + 이동 +1.']
    ],
    'perforation-hound-fang': [
      ['dotted-wrapping-paper', 'upgraded', '첫 공격 적중 시 대상 방어 1턴 -20%.'],
      ['folded-blade-shard', 'upgraded', '체력 50% 이하 적에게 피해 +25%.']
    ],
    'white-maze-thread': [
      ['white-wall-dust', 'upgraded', '전투 시작 시 보호막 8, 깨질 때 적 명중 감소 + 공격자 속도 -3 (1턴) + 피해 감소.'],
      ['rewound-thread-spool', 'upgraded', '라운드 시작 보호막 재생 50%.'],
      ['maze-entrance-sign', 'upgraded', '`길 잃기` 발동 시 버프 1개 무효화 + 정신력 +6 + 대상 다음 타겟팅/어그로 혼란 부여.']
    ],
    'empty-coffin-bell': [
      ['wet-bell-weight', 'upgraded', '체력 10 이상 손실 누적 시 다음 공격 고정 피해 +8.'],
      ['empty-coffin-nail', 'upgraded', '보호막 상대 피해 +50%.'],
      ['salvage-rope', 'upgraded', '밀기·끌기 효과 적용 시 추가 피해 +6.']
    ],
    'nameless-registry': [
      ['black-leather-cover', 'upgraded', '정신력 피해 -30%.'],
      ['erased-name-line', 'upgraded', '턴당 1회 적 디버프 1개 자동 저항 (보호막 유지 시 2개).'],
      ['heavy-blank-space', 'upgraded', '`이름 소거` 사용 시 자신 정신력 +8 & 다음 피격 반감 함께 적용.'],
      ['dec31-calendar-page', 'inherited', '3라운드마다 1턴간 모든 스킬 재사용 대기 -1.']
    ],
    'gourmet-table-setting': [
      ['bone-high-hat', 'upgraded', '적 처치 시 자신 체력 +8 회복.'],
      ['dark-red-tablecloth', 'upgraded', '아군 회복 효과 적용 시 +5 추가 회복.'],
      ['silver-cutlery', 'upgraded', '`강타` 중첩 2회 이상 획득 시 고정 피해 +5.']
    ],
    'drowned-blue-spear': [
      ['spear-tip-shard', 'upgraded', '보호막이 있는 적 공격 시 피해 +35%.'],
      ['deep-sea-water', 'upgraded', '피격된 적에게 1턴간 `침식`(받는 피해 +15%)을 부여한다(`부식`과 중첩).'],
      ['broken-keel', 'upgraded', '라운드당 1회, 치명타/보호막 파괴 시 추가 고정 피해 +10.'],
      ['unbreakable-faith-rod', 'inherited', '체력 50% 이하일 때 방어력·상태이상 저항 +25%, 공격 시 대상 `방어 강화` 무시.']
    ]
  };

  for (const tool of S.COMPLETED_TOOLS) {
    assert.ok(expected[tool.id], tool.id);
    assert.deepEqual(
      tool.inheritedEffects.map(e => [e.materialId, e.mode, e.summary]),
      expected[tool.id],
      tool.name
    );
  }
});

test('익사자들의 푸른 창: 부식 4중첩까지 쌓고 〈용골 파괴〉(보호막 전부 파쇄 + 최대 체력 12% 고정 피해 + 속도 -3 (1턴))', () => {
  const state = S.createDrownedSpearState({ hp: 30, maxHp: 30 });
  const target = { id: 'enemy-1', tier: '일반', hp: 100, maxHp: 100, shield: 30 };

  // 1타: 보호막 상대 +35%, 부식 +1(방어 -10% · 보호막 획득 -15%), 침식 부여
  const a1 = S.resolveDrownedSpearAttack(state, target, { baseDamage: 10, round: 1 });
  assert.equal(a1.ok, true);
  assert.equal(a1.hadShield, true);
  assert.equal(a1.shieldTargetBonusPercent, 35);
  assert.equal(a1.totalDamage, 14); // 10 × 1.35 = 13.5 → 14
  assert.equal(a1.corrosionGained, 1);
  assert.equal(a1.corrosion, 1);
  assert.equal(a1.corrosionDefensePercent, -10);
  assert.equal(a1.corrosionShieldGainPercent, -15);
  assert.deepEqual(a1.erosionApplied, { name: '침식', turns: 1, damageTakenPercent: 15 });
  assert.equal(target.erosionTurns, 1);
  assert.equal(target.corrosion, 1);
  assert.equal(target.shield, 16); // 30 - 14
  assert.equal(target.hp, 100);
  assert.equal(a1.keelBreak, null);

  // 2타: 보호막 상대 +35% & 기존 침식 +15%
  const a2 = S.resolveDrownedSpearAttack(state, target, { baseDamage: 10, round: 1 });
  assert.equal(a2.existingErosionBonusPercent, 15);
  assert.equal(a2.totalDamage, 16); // 10 × 1.35 × 1.15 = 15.525 → 16
  assert.equal(a2.corrosion, 2);
  assert.equal(a2.corrosionDefensePercent, -20);
  assert.equal(a2.corrosionShieldGainPercent, -30);
  assert.equal(target.shield, 0);
  assert.equal(target.hp, 100);

  // 3타: 보호막 없음, 기존 침식만 +15%
  const a3 = S.resolveDrownedSpearAttack(state, target, { baseDamage: 10, round: 1 });
  assert.equal(a3.hadShield, false);
  assert.equal(a3.shieldTargetBonusPercent, 0);
  assert.equal(a3.totalDamage, 12); // 10 × 1.15 = 11.5 → 12
  assert.equal(a3.corrosion, 3);
  assert.equal(target.hp, 88);

  // 4타: 부식 4중첩 즉시 〈용골 파괴〉
  const a4 = S.resolveDrownedSpearAttack(state, target, { baseDamage: 10, round: 1 });
  assert.ok(a4.keelBreak);
  assert.equal(a4.keelBreak.triggered, true);
  assert.equal(a4.keelBreak.name, '〈용골 파괴〉');
  assert.equal(a4.keelBreak.shieldShattered, 0);
  assert.equal(a4.keelBreak.fixedDamage, 12); // 100 × 12%
  assert.equal(a4.keelBreak.damageCapApplied, false);
  assert.equal(a4.keelBreak.speedDelta, -3);
  assert.equal(a4.keelBreak.speedDownTurns, 1);
  assert.equal(a4.corrosion, 0, '용골 파괴 후 부식 초기화');
  assert.equal(target.corrosion, 0);
  assert.equal(target.speedDelta, -3);
  assert.equal(target.speedDownTurns, 1);
  assert.equal(a4.targetSpeedDelta, -3);
  assert.equal(a4.speedDownTurns, 1);
  assert.equal(a4.totalDamage, 24); // 침식 12 + 고정 12
  assert.equal(target.hp, 64); // 88 - 12 - 12
  assert.equal(state.keelBreaks, 1);

  // 보호막이 남아 있을 때 4중첩이면 보호막을 전부 파쇄한다
  const shielded = { id: 'enemy-2', tier: '일반', hp: 100, maxHp: 100, shield: 40, corrosion: 3 };
  const b = S.resolveDrownedSpearAttack(S.createDrownedSpearState(), shielded, { baseDamage: 10, round: 1 });
  assert.equal(b.keelBreak.triggered, true);
  assert.equal(b.keelBreak.shieldShattered, 40);
  assert.equal(b.targetShieldAfter, 0);
  assert.equal(shielded.shield, 0);
  assert.equal(b.totalDamage, 26); // 보호막 상대 10×1.35=14 + 고정 12
  assert.equal(b.targetHpAfter, 74); // 100 - 12(고정) - 14(본 공격)
});

test('익사자들의 푸른 창: 강적·보스 〈용골 파괴〉 고정 피해 상한 24', () => {
  for (const tier of ['강적', '보스']) {
    const state = S.createDrownedSpearState();
    const target = { id: `t-${tier}`, tier, hp: 400, maxHp: 400, shield: 50, corrosion: 3 };
    const r = S.resolveDrownedSpearAttack(state, target, { baseDamage: 10, round: 2 });
    assert.equal(r.keelBreak.triggered, true, tier);
    assert.equal(r.keelBreak.fixedDamage, 24, tier); // 400 × 12% = 48 → 상한 24
    assert.equal(r.keelBreak.damageCapApplied, true, tier);
    assert.equal(r.keelBreak.shieldShattered, 50, tier);
    assert.equal(r.keelBreak.speedDelta, -3, tier);
    assert.equal(target.speedDelta, -3, tier);
    assert.equal(target.speedDownTurns, 1, tier);
    // 본 공격 14(보호막 상대 +35%)는 방금 파쇄된 뒤라 체력에 들어간다: 400 - 24 - 14 = 362
    assert.equal(target.hp, 362, tier);
    assert.equal(target.shield, 0, tier);
  }

  // 일반 적은 상한 없이 최대 체력의 12% 전부가 들어간다
  const normal = { id: 'n', tier: '일반', hp: 400, maxHp: 400, shield: 0, corrosion: 3 };
  const rn = S.resolveDrownedSpearAttack(S.createDrownedSpearState(), normal, { baseDamage: 10, round: 2 });
  assert.equal(rn.keelBreak.fixedDamage, 48);
  assert.equal(rn.keelBreak.damageCapApplied, false);
  assert.equal(normal.hp, 342); // 400 - 48 - 10
});

test('익사자들의 푸른 창: 저체력 방어·저항 +25% · 방어 강화 무시 · 라운드당 1회 치명타/보호막 파괴 +10', () => {
  // 체력 50% 이하(15/30)
  const state = S.createDrownedSpearState({ hp: 15, maxHp: 30 });
  const target = { id: 't1', tier: '일반', hp: 100, maxHp: 100, shield: 0, buffs: ['방어 강화', '가속'] };
  const r1 = S.resolveDrownedSpearAttack(state, target, { baseDamage: 10, round: 2, isCrit: true });
  assert.equal(r1.lowHpBonusActive, true);
  assert.equal(state.defenseBonusPercent, 25);
  assert.equal(state.statusResistBonusPercent, 25);
  assert.equal(r1.ignoredDefenseUp, true);
  assert.deepEqual(target.buffs, ['가속']);
  assert.equal(target.defenseUpIgnored, true);
  assert.equal(r1.roundFlatDamage, 10);
  assert.equal(r1.totalDamage, 20); // 10 + 고정 10
  assert.equal(target.hp, 80);

  // 같은 라운드 두 번째 치명타는 고정 피해 없음(라운드당 1회)
  const r2 = S.resolveDrownedSpearAttack(state, target, { baseDamage: 10, round: 2, isCrit: true });
  assert.equal(r2.roundFlatDamage, 0);
  assert.equal(r2.existingErosionBonusPercent, 15);
  assert.equal(r2.totalDamage, 12); // 10 × 1.15
  assert.equal(target.hp, 68);

  // 다음 라운드에는 다시 발동(치명타 또는 보호막 파괴)
  const r3 = S.resolveDrownedSpearAttack(state, target, { baseDamage: 10, round: 3, isShieldBreak: true });
  assert.equal(r3.roundFlatDamage, 10);
  assert.equal(r3.totalDamage, 22); // 12 + 10
  assert.equal(target.hp, 46);
  const r4 = S.resolveDrownedSpearAttack(state, target, { baseDamage: 10, round: 3, isCrit: true });
  assert.equal(r4.roundFlatDamage, 0);

  // 체력 50% 초과(16/30)면 저체력 보너스 없음
  const healthy = S.createDrownedSpearState({ hp: 16, maxHp: 30 });
  const t2 = { id: 't2', tier: '일반', hp: 100, maxHp: 100, shield: 0 };
  const h = S.resolveDrownedSpearAttack(healthy, t2, { baseDamage: 10, round: 1 });
  assert.equal(h.lowHpBonusActive, false);
  assert.equal(healthy.defenseBonusPercent, 0);
  assert.equal(healthy.statusResistBonusPercent, 0);
});

test('익사자들의 푸른 창: 슈퍼문의 조공 — 매 4라운드 25% 침식 · 보호막 우선 · 상한 24 · 50% 아군 보호막 분배', () => {
  const state = S.createDrownedSpearState();
  const enemies = [
    { id: 'e1', tier: '일반', hp: 100, shield: 20 },   // pool 120 → 25% 30 → 보호막 20 + 체력 10
    { id: 'e2', tier: '보스', hp: 200, shield: 100 },  // pool 300 → 25% 75 → 상한 24 → 보호막 24만
    { id: 'e3', tier: '강적', hp: 100, shield: 10 }    // pool 110 → 25% 27 → 상한 24 → 보호막 10 + 체력 14
  ];
  const allies = [{ id: 'a1', shield: 0 }, { id: 'a2', shield: 5 }];

  // 4라운드가 아니면 발동하지 않는다
  const early = S.resolveDrownedSpearSuperMoon(state, { round: 3, enemies, allies });
  assert.equal(early.ok, false);
  assert.equal(early.reason, 'not_supermoon_round');
  assert.equal(state.superMoonActivations, 0);

  const r = S.resolveDrownedSpearSuperMoon(state, { round: 4, enemies, allies });
  assert.equal(r.ok, true);
  assert.equal(r.enemiesEroded.length, 3);
  assert.deepEqual(enemies[0], { id: 'e1', tier: '일반', hp: 90, shield: 0 });
  assert.equal(r.enemiesEroded[0].erodedShield, 20);
  assert.equal(r.enemiesEroded[0].erodedHp, 10);
  assert.equal(r.enemiesEroded[0].capped, false);
  assert.equal(enemies[1].hp, 200);
  assert.equal(enemies[1].shield, 76);
  assert.equal(r.enemiesEroded[1].erodedShield, 24);
  assert.equal(r.enemiesEroded[1].erodedHp, 0);
  assert.equal(r.enemiesEroded[1].capped, true);
  assert.equal(enemies[2].hp, 86);
  assert.equal(enemies[2].shield, 0);
  assert.equal(r.enemiesEroded[2].erodedShield, 10);
  assert.equal(r.enemiesEroded[2].erodedHp, 14);
  assert.equal(r.enemiesEroded[2].capped, true);

  // 빼앗은 총량 30 + 24 + 24 = 78 → 50% = 39 → 아군 2명에게 20 / 19 분배
  assert.equal(r.totalStolen, 78);
  assert.equal(r.partyShieldPool, 39);
  assert.deepEqual(allies, [{ id: 'a1', shield: 20 }, { id: 'a2', shield: 24 }]);
  assert.deepEqual(r.partyShieldDistributed, [
    { id: 'a1', shieldGained: 20, shield: 20 },
    { id: 'a2', shieldGained: 19, shield: 24 }
  ]);
  assert.equal(state.superMoonActivations, 1);
  assert.equal(r.activations, 1);
});

test('익사자들의 푸른 창: 가라앉지 않는 자 — 전투당 1회 심해의 형상, 행동 1회 수행 후 다음 라운드 퇴장', () => {
  const state = S.createDrownedSpearState();
  assert.equal(S.resolveDrownedSpearUndrowned(state, { lethal: false, enemyAfflicted: true, round: 1 }).reason, 'not_lethal');
  assert.equal(S.resolveDrownedSpearUndrowned(state, { lethal: true, enemyAfflicted: false, round: 1 }).reason, 'no_afflicted_enemy');
  assert.equal(state.undrownedUsed, false);

  const r = S.resolveDrownedSpearUndrowned(state, { lethal: true, enemyAfflicted: true, round: 2 });
  assert.equal(r.ok, true);
  assert.equal(r.form, '심해의 형상');
  assert.equal(r.actionsRemaining, 1);
  assert.equal(r.remainsUntilRound, 3);
  assert.equal(state.deepSeaForm, true);
  assert.equal(state.undrownedUsed, true);

  // 전투당 1회
  const again = S.resolveDrownedSpearUndrowned(state, { lethal: true, enemyAfflicted: true, round: 2 });
  assert.equal(again.ok, false);
  assert.equal(again.reason, 'already_used_this_battle');

  // 행동 1회 수행 후 퇴장 대기
  const act1 = S.resolveDrownedSpearDeepSeaAction(state);
  assert.equal(act1.ok, true);
  assert.equal(act1.actionsPerformed, 1);
  assert.equal(act1.actionsRemaining, 0);
  assert.equal(act1.exitsNextRound, true);
  const act2 = S.resolveDrownedSpearDeepSeaAction(state);
  assert.equal(act2.ok, false);
  assert.equal(act2.reason, 'no_actions_remaining');

  // 같은 라운드에는 나가지 않고, 다음 라운드가 시작되면 퇴장한다
  const sameRound = S.resolveDrownedSpearRoundAdvance(state, 2);
  assert.equal(sameRound.exited, false);
  assert.equal(state.deepSeaForm, true);
  const nextRound = S.resolveDrownedSpearRoundAdvance(state, 3);
  assert.equal(nextRound.exited, true);
  assert.equal(state.deepSeaForm, false);
  assert.equal(state.deepSeaExited, true);
  // 퇴장 후에는 다시 형상 행동 불가
  assert.equal(S.resolveDrownedSpearDeepSeaAction(state).reason, 'not_in_deep_sea_form');

  // 장착하지 않으면 아무것도 일어나지 않는다
  const off = S.createDrownedSpearState({ equipped: false });
  assert.equal(S.resolveDrownedSpearUndrowned(off, { lethal: true, enemyAfflicted: true, round: 1 }).reason, 'not_equipped');
  assert.equal(S.resolveDrownedSpearAttack(off, { id: 'x', hp: 10, maxHp: 10 }, { baseDamage: 5 }).reason, 'not_equipped');
});

/* ------------------------------------------------------------------ *
 *  별도 조합창 · 실패 부산물 종이 · 상점 판매 · 조합식 해금 · 2중 조합 · 비밀 조합식
 * ------------------------------------------------------------------ */

test('별도 조합창: 일반 1차 조합식을 직접 넣은 재료로 성공 · 순서 무관 · discoveredRecipes 자동 등록', () => {
  const state = S.createWorkshopState({
    pieces: 12,
    items: { 'red-paper': 1, 'motorcycle-helmet': 1, 'sentai-video': 1, 'star-badge': 1 }
  });
  assert.ok(state.discoveredRecipes instanceof Set);
  assert.ok(state.discoveredHiddenRecipes instanceof Set);
  assert.deepEqual(state.synthesisLog, []);
  assert.equal(S.getShopRecipeScrolls(state).length, 11);

  const result = S.attemptManualSynthesis(state, ['star-badge', 'red-paper', 'sentai-video', 'motorcycle-helmet']);
  assert.equal(result.ok, true, result.message);
  assert.equal(result.status, 'success');
  assert.equal(result.crafted.id, 'best-hero-figure');
  assert.equal(result.recipeId, 'best-hero-figure');
  assert.equal(result.spentPieces, 12);
  assert.equal(result.tier, 1);
  assert.equal(result.hidden, false);
  assert.equal(result.discoveredNew, true);
  assert.equal(result.discoveredHiddenRecipes, undefined);
  assert.equal(result.state, state);
  assert.equal(result.inventory, state.inventory);
  assert.equal(state.inventory.pieces, 0);
  assert.equal(state.inventory.items['best-hero-figure'], 1);
  for (const id of ['red-paper', 'motorcycle-helmet', 'sentai-video', 'star-badge']) {
    assert.equal(state.inventory.items[id], undefined);
  }
  assert.equal(state.discoveredRecipes.has('best-hero-figure'), true);
  assert.equal(state.discoveredRecipes.size, 1);
  assert.equal(state.discoveredHiddenRecipes.size, 0);
  assert.equal(state.synthesisLog.length, 1);
  assert.equal(state.synthesisLog[0].status, 'success');
  assert.equal(state.synthesisLog[0].recipeId, 'best-hero-figure');
  assert.deepEqual(result.consumed.map(c => c.quantity), [1, 1, 1, 1]);
  assert.equal(result.consumed.length, 4);

  // 이미 보유했으면 중복 제작 차단(무소모 · 원자적 실패)
  state.inventory = { pieces: 20, items: { 'red-paper': 1, 'motorcycle-helmet': 1, 'sentai-video': 1, 'star-badge': 1, 'best-hero-figure': 1 } };
  const snapshot = structuredClone(state.inventory);
  const dup = S.attemptManualSynthesis(state, ['red-paper', 'motorcycle-helmet', 'sentai-video', 'star-badge']);
  assert.equal(dup.ok, false);
  assert.equal(dup.status, 'invalid_input');
  assert.equal(dup.reason, 'already_owned');
  assert.equal(dup.inventory, state.inventory);
  assert.deepEqual(state.inventory, snapshot);

  // 기존 버튼형 craftConceptTool()은 그대로 유지된다(무변경)
  const inv = S.createInventory({ pieces: 8, items: { 'dotted-wrapping-paper': 1, 'folded-blade-shard': 1 } });
  assert.equal(S.canCraft(inv, 'perforation-hound-fang').ok, true);
  assert.equal(S.craftConceptTool(inv, 'perforation-hound-fang').ok, true);
});

test('별도 조합창: 2중 조합 2종(전설 · 14조각) 직접 제작 성공 · discoveredRecipes 등록', () => {
  const state = S.createWorkshopState({
    pieces: 20,
    items: { 'drowned-blue-spear': 1, 'empty-coffin-bell': 1, 'rewound-thread-spool': 1 }
  });
  const r1 = S.attemptManualSynthesis(state, ['rewound-thread-spool', 'drowned-blue-spear', 'empty-coffin-bell']);
  assert.equal(r1.ok, true, r1.message);
  assert.equal(r1.status, 'success');
  assert.equal(r1.crafted.id, 'endless-voyage-legend');
  assert.equal(r1.tier, 2);
  assert.equal(r1.spentPieces, 14);
  assert.equal(state.inventory.pieces, 6);
  assert.equal(state.inventory.items['endless-voyage-legend'], 1);
  assert.equal(state.inventory.items['drowned-blue-spear'], undefined);
  assert.equal(state.inventory.items['empty-coffin-bell'], undefined);
  assert.equal(state.inventory.items['rewound-thread-spool'], undefined);
  assert.equal(state.discoveredRecipes.has('endless-voyage-legend'), true);

  const state2 = S.createWorkshopState({
    pieces: 14,
    items: { 'best-hero-figure': 1, 'nameless-registry': 1, 'dec31-calendar-page': 1 }
  });
  const r2 = S.attemptManualSynthesis(state2, ['best-hero-figure', 'nameless-registry', 'dec31-calendar-page']);
  assert.equal(r2.ok, true, r2.message);
  assert.equal(r2.crafted.id, 'nameless-hero-record');
  assert.equal(r2.tier, 2);
  assert.equal(state2.inventory.pieces, 0);
  assert.equal(state2.inventory.items['nameless-hero-record'], 1);
  assert.equal(state2.discoveredRecipes.has('nameless-hero-record'), true);

  // 조각이 1조각 부족하면 원자적 실패(status: invalid_input) · 아무것도 소모하지 않는다
  const state3 = S.createWorkshopState({
    pieces: 13,
    items: { 'best-hero-figure': 1, 'nameless-registry': 1, 'dec31-calendar-page': 1 }
  });
  const snapshot = structuredClone(state3.inventory);
  const poor = S.attemptManualSynthesis(state3, ['best-hero-figure', 'nameless-registry', 'dec31-calendar-page']);
  assert.equal(poor.ok, false);
  assert.equal(poor.status, 'invalid_input');
  assert.equal(poor.reason, 'insufficient_pieces');
  assert.equal(poor.missingPieces, 1);
  assert.equal(poor.inventory, state3.inventory);
  assert.deepEqual(state3.inventory, snapshot);
  assert.equal(state3.synthesisLog.length, 0);
});

test('비밀 조합식: 종이 5장을 조합창에 직접 넣어 성공했을 때만 알게 된다(discoveredHiddenRecipes)', () => {
  const state = S.createWorkshopState({ pieces: 0, items: { 'blank-paper': 5 } });
  const result = S.attemptManualSynthesis(state, ['종이', '종이', '종이', '종이', '종이']);
  assert.equal(result.ok, true, result.message);
  assert.equal(result.status, 'success');
  assert.equal(result.hidden, true);
  assert.equal(result.crafted.id, 'someones-paper');
  assert.equal(result.crafted.name, '누군가의 종이');
  assert.equal(result.spentPieces, 0);
  assert.equal(result.discoveredNew, true);
  assert.equal(state.inventory.pieces, 0);
  assert.equal(state.inventory.items['blank-paper'], undefined);
  assert.equal(state.inventory.items['someones-paper'], 1);
  assert.equal(state.discoveredHiddenRecipes.has('someones-paper'), true);
  assert.equal(state.discoveredRecipes.size, 0);
  assert.equal(state.discoveredRecipes.has('someones-paper'), false);
  assert.equal(state.synthesisLog.length, 1);
  assert.equal(state.synthesisLog[0].hidden, true);

  // 발견 후 조합식 도감에만 비밀 조합식이 표시된다
  const book = S.getVisibleRecipeBook(state);
  assert.equal(book.entries.length, 12);
  const hiddenEntry = book.entries.find(e => e.recipeId === 'someones-paper');
  assert.ok(hiddenEntry);
  assert.equal(hiddenEntry.hidden, true);
  assert.equal(hiddenEntry.discovered, true);
  assert.deepEqual(hiddenEntry.recipe, ['blank-paper', 'blank-paper', 'blank-paper', 'blank-paper', 'blank-paper']);
  assert.deepEqual(hiddenEntry.recipeNames, ['종이', '종이', '종이', '종이', '종이']);
  assert.deepEqual(hiddenEntry.effectSummaries, ['아군 모든 최종 위력 +100%.']);

  // 중복 보유 시 다시 조합할 수 없다(무소모)
  state.inventory.items['blank-paper'] = 5;
  const snapshot = structuredClone(state.inventory);
  const again = S.attemptManualSynthesis(state, ['blank-paper', 'blank-paper', 'blank-paper', 'blank-paper', 'blank-paper']);
  assert.equal(again.ok, false);
  assert.equal(again.status, 'invalid_input');
  assert.equal(again.reason, 'already_owned');
  assert.deepEqual(state.inventory, snapshot);

  // 반대로 종이 5장이 아닌 조합은 성공하지 않는다(4장은 재고 부족으로 원자적 실패)
  const partial = S.createWorkshopState({ pieces: 0, items: { 'blank-paper': 4 } });
  const partialSnap = structuredClone(partial.inventory);
  const fail = S.attemptManualSynthesis(partial, ['blank-paper', 'blank-paper', 'blank-paper', 'blank-paper', 'blank-paper']);
  assert.equal(fail.ok, false);
  assert.equal(fail.status, 'invalid_input');
  assert.equal(fail.reason, 'missing_inputs');
  assert.equal(fail.missing[0].needed, 5);
  assert.equal(fail.missing[0].have, 4);
  assert.deepEqual(partial.inventory, partialSnap);
  assert.equal(partial.synthesisLog.length, 0);
});

test('비밀 조합식은 어느 공개 목록·상점·모험 해금 풀·도감에도 절대 노출되지 않는다', () => {
  const state = S.createWorkshopState({ pieces: 500, items: {} });
  // 1) 공개 조합식 목록
  assert.equal(S.getVisibleRecipes().some(r => r.recipeId === 'someones-paper'), false);
  // 2) 상점 조합식서
  const scrolls = S.getShopRecipeScrolls(state);
  assert.equal(scrolls.some(s => s.recipeId === 'someones-paper'), false);
  assert.equal(JSON.stringify(scrolls).includes('누군가의 종이'), false);
  // 3) 모험 랜덤 해금: 11종을 전부 개방해도 비밀 조합식은 나오지 않는다
  const rolls = [];
  for (let i = 0; i < 11; i += 1) {
    const r = S.unlockRandomAdventureRecipe(state, () => 0);
    assert.equal(r.ok, true);
    assert.notEqual(r.recipeId, 'someones-paper');
    rolls.push(r.recipeId);
  }
  assert.equal(new Set(rolls).size, 11);
  assert.equal(state.discoveredRecipes.size, 11);
  assert.equal(state.discoveredHiddenRecipes.size, 0);
  const exhausted = S.unlockRandomAdventureRecipe(state, () => 0);
  assert.equal(exhausted.ok, false);
  assert.equal(exhausted.reason, 'pool_empty');
  // 4) 미발견 상태의 조합식 도감에는 흔적조차 없다
  const fresh = S.createWorkshopState({ pieces: 0, items: {} });
  const bookJson = JSON.stringify(S.getVisibleRecipeBook(fresh));
  assert.equal(bookJson.includes('someones-paper'), false);
  assert.equal(bookJson.includes('누군가의 종이'), false);
  assert.equal(bookJson.includes('hidden'), false);
  // 5) 상점 구매·모험 지정 해금에서도 거부된다
  const fresh2 = S.createWorkshopState({ pieces: 500, items: {} });
  const buyHidden = S.buyRecipeScroll(fresh2, 'someones-paper');
  assert.equal(buyHidden.ok, false);
  assert.equal(buyHidden.reason, 'hidden_not_for_sale');
  assert.equal(fresh2.inventory.pieces, 500);
  assert.equal(fresh2.discoveredRecipes.size, 0);
  const buyHiddenByName = S.buyRecipeScroll(fresh2, '누군가의 종이');
  assert.equal(buyHiddenByName.ok, false);
  assert.equal(buyHiddenByName.reason, 'hidden_not_for_sale');
  const unlockHidden = S.unlockRecipeFromAdventure(fresh2, 'someones-paper');
  assert.equal(unlockHidden.ok, false);
  assert.equal(unlockHidden.reason, 'hidden_not_unlockable');
  assert.equal(fresh2.discoveredRecipes.size, 0);
  assert.equal(fresh2.discoveredHiddenRecipes.size, 0);
  // 6) 유효 레시피로는 발견되지 않는다: 종이 5장은 오직 조합창 직접 투입으로만
  assert.equal(S.findRecipeByMaterials(['blank-paper', 'blank-paper', 'blank-paper', 'blank-paper', 'blank-paper']), null);
  assert.equal(S.canCraft(S.createInventory({ pieces: 0, items: { 'blank-paper': 5 } }), 'someones-paper').reason, 'not_a_recipe');
});

test('별도 조합창 오조합: 투입 재료 소모 + 최고 등급별 종이 1장(조각 미차감 · failed_paper_created)', () => {
  // 1) 소문 등급 이하 → 종이 조각
  {
    const state = S.createWorkshopState({ pieces: 12, items: { 'red-paper': 1, 'motorcycle-helmet': 1 } });
    const result = S.attemptManualSynthesis(state, ['red-paper', 'motorcycle-helmet']);
    assert.equal(result.ok, false);
    assert.equal(result.status, 'failed_paper_created');
    assert.equal(result.reason, 'recipe_mismatch');
    assert.equal(result.createdPaperId, 'paper-scrap');
    assert.equal(result.createdPaperName, '종이 조각');
    assert.equal(result.highestGrade, '소문');
    assert.equal(result.crafted, null);
    assert.equal(result.spentPieces, 0);
    assert.equal(state.inventory.pieces, 12); // 조합비는 차감하지 않는다
    assert.equal(state.inventory.items['paper-scrap'], 1);
    assert.equal(state.inventory.items['red-paper'], undefined);
    assert.equal(state.inventory.items['motorcycle-helmet'], undefined);
    assert.equal(state.discoveredRecipes.size, 0);
    assert.equal(state.synthesisLog.length, 1);
    assert.equal(state.synthesisLog[0].status, 'failed_paper_created');
    assert.equal(state.synthesisLog[0].createdPaperId, 'paper-scrap');
  }
  // 2) 최고 등급이 괴담 → 낡은 종이
  {
    const state = S.createWorkshopState({ pieces: 12, items: { 'red-paper': 1, 'star-badge': 1 } });
    const result = S.attemptManualSynthesis(state, ['red-paper', 'star-badge']);
    assert.equal(result.status, 'failed_paper_created');
    assert.equal(result.createdPaperId, 'worn-paper');
    assert.equal(result.highestGrade, '괴담');
    assert.equal(state.inventory.pieces, 12);
    assert.equal(state.inventory.items['worn-paper'], 1);
  }
  // 3) 최고 등급이 전설(합성 도구 포함) → 종이
  {
    const state = S.createWorkshopState({ pieces: 0, items: { 'best-hero-figure': 1, 'red-paper': 1 } });
    const result = S.attemptManualSynthesis(state, ['best-hero-figure', 'red-paper']);
    assert.equal(result.status, 'failed_paper_created');
    assert.equal(result.createdPaperId, 'blank-paper');
    assert.equal(result.createdPaperName, '종이');
    assert.equal(result.highestGrade, '전설');
    assert.equal(state.inventory.items['best-hero-figure'], undefined);
    assert.equal(state.inventory.items['blank-paper'], 1);
  }
  // 4) 정답 조합식에 여분 재료가 하나 섞이면 오조합(최고 등급 괴담 → 낡은 종이)
  {
    const state = S.createWorkshopState({
      pieces: 12,
      items: { 'red-paper': 1, 'motorcycle-helmet': 1, 'sentai-video': 1, 'star-badge': 1, 'silver-cutlery': 1 }
    });
    const result = S.attemptManualSynthesis(state, ['red-paper', 'motorcycle-helmet', 'sentai-video', 'star-badge', 'silver-cutlery']);
    assert.equal(result.status, 'failed_paper_created');
    assert.equal(result.createdPaperId, 'worn-paper');
    assert.equal(state.inventory.items['best-hero-figure'], undefined);
    assert.equal(state.inventory.pieces, 12);
    assert.equal(state.inventory.items['worn-paper'], 1);
    assert.equal(result.consumed.length, 5);
  }
  // 5) 종이도 오조합 재료로 쓸 수 있다: 종이 3장 → 최고 등급 전설 → 종이 1장(순손실 2장)
  {
    const state = S.createWorkshopState({ pieces: 0, items: { 'blank-paper': 3 } });
    const result = S.attemptManualSynthesis(state, ['blank-paper', 'blank-paper', 'blank-paper']);
    assert.equal(result.status, 'failed_paper_created');
    assert.equal(result.createdPaperId, 'blank-paper');
    assert.equal(state.inventory.items['blank-paper'], 1);
  }
});

test('별도 조합창 원자적 실패: 빈 입력 · 알 수 없는 도구 · 재고 부족 · 조각 부족은 상태를 전혀 바꾸지 않는다', () => {
  const state = S.createWorkshopState({ pieces: 5, items: { 'red-paper': 1 } });
  const snapshot = structuredClone(state.inventory);

  const empty = S.attemptManualSynthesis(state, []);
  assert.equal(empty.ok, false);
  assert.equal(empty.status, 'invalid_input');
  assert.equal(empty.reason, 'empty_input');
  assert.equal(empty.inventory, state.inventory);

  const notArray = S.attemptManualSynthesis(state, 'red-paper');
  assert.equal(notArray.ok, false);
  assert.equal(notArray.status, 'invalid_input');

  const unknown = S.attemptManualSynthesis(state, ['red-paper', '없는 도구']);
  assert.equal(unknown.ok, false);
  assert.equal(unknown.status, 'invalid_input');
  assert.equal(unknown.reason, 'unknown_item');

  const missing = S.attemptManualSynthesis(state, ['red-paper', 'motorcycle-helmet']);
  assert.equal(missing.ok, false);
  assert.equal(missing.status, 'invalid_input');
  assert.equal(missing.reason, 'missing_inputs');

  // 2장이 필요한데 1장만 있는 중복 투입도 거부
  const dupMissing = S.attemptManualSynthesis(state, ['red-paper', 'red-paper']);
  assert.equal(dupMissing.ok, false);
  assert.equal(dupMissing.reason, 'missing_inputs');
  assert.equal(dupMissing.missing[0].needed, 2);
  assert.equal(dupMissing.missing[0].have, 1);

  assert.deepEqual(state.inventory, snapshot);
  assert.equal(state.synthesisLog.length, 0);
  assert.equal(state.discoveredRecipes.size, 0);
  assert.equal(state.discoveredHiddenRecipes.size, 0);

  // 잘못된 상태 객체
  assert.throws(() => S.attemptManualSynthesis({}, ['red-paper']), /조합창 상태/);
});

test('종이 상점 판매(sellPaperItem): 종이 조각 4조각 · 낡은 종이 8조각 · 종이 14조각 · 원자적 실패', () => {
  const inv = S.createInventory({ pieces: 0, items: { 'paper-scrap': 3, 'worn-paper': 2, 'blank-paper': 1, 'red-paper': 1 } });
  const snap = structuredClone(inv);

  const s1 = S.sellPaperItem(inv, '종이 조각', 2);
  assert.equal(s1.ok, true);
  assert.equal(s1.unitPrice, 4);
  assert.equal(s1.piecesGained, 8);
  assert.equal(s1.inventory.pieces, 8);
  assert.equal(s1.inventory.items['paper-scrap'], 1);
  assert.equal(inv.pieces, 0); // 원본 불변
  assert.equal(inv.items['paper-scrap'], 3);

  const s2 = S.sellPaperItem(inv, 'worn-paper');
  assert.equal(s2.ok, true);
  assert.equal(s2.unitPrice, 8);
  assert.equal(s2.piecesGained, 8);
  assert.equal(s2.inventory.pieces, 8);
  assert.equal(s2.inventory.items['worn-paper'], 1);

  const s3 = S.sellPaperItem(inv, 'blank-paper', 1);
  assert.equal(s3.ok, true);
  assert.equal(s3.unitPrice, 14);
  assert.equal(s3.piecesGained, 14);
  assert.equal(s3.inventory.pieces, 14);
  assert.equal(s3.inventory.items['blank-paper'], undefined);

  // 수량 초과 · 비종이 · 0/음수/소수 수량 · 알 수 없는 도구 → 원자적 실패
  const tooMany = S.sellPaperItem(inv, 'paper-scrap', 4);
  assert.equal(tooMany.ok, false);
  assert.equal(tooMany.reason, 'insufficient_paper');
  assert.equal(tooMany.inventory, inv);

  const notPaper = S.sellPaperItem(inv, 'red-paper', 1);
  assert.equal(notPaper.ok, false);
  assert.equal(notPaper.reason, 'not_paper_item');
  assert.equal(notPaper.inventory, inv);

  for (const badCount of [0, -1, 1.5, '1']) {
    const bad = S.sellPaperItem(inv, 'paper-scrap', badCount);
    assert.equal(bad.ok, false, String(badCount));
    assert.equal(bad.reason, 'invalid_count', String(badCount));
    assert.equal(bad.inventory, inv);
  }

  const unknown = S.sellPaperItem(inv, '없는 종이', 1);
  assert.equal(unknown.ok, false);
  assert.equal(unknown.reason, 'unknown_item');

  // 비밀 조합 도구도 종이류가 아니다
  const hiddenSell = S.sellPaperItem(S.createInventory({ items: { 'someones-paper': 1 } }), 'someones-paper', 1);
  assert.equal(hiddenSell.ok, false);
  assert.equal(hiddenSell.reason, 'not_paper_item');

  assert.deepEqual(inv, snap);
});

test('조합식 해금 시스템: 상점 조합식서(괴담 8 · 전설 14 · 2중 18조각) 구매 · 모험 해금 · 가격과 목록', () => {
  const state = S.createWorkshopState({ pieces: 100, items: {} });
  const scrolls = S.getShopRecipeScrolls(state);
  assert.equal(scrolls.length, 11);
  const byId = Object.fromEntries(scrolls.map(s => [s.recipeId, s]));
  assert.equal(byId['unyielding-black-shorts'].price, 8); // 1차 괴담
  assert.equal(byId['unyielding-black-shorts'].tier, 1);
  assert.equal(byId['best-hero-figure'].price, 14); // 1차 전설
  assert.equal(byId['endless-voyage-legend'].price, 18); // 2중 전설
  assert.equal(byId['endless-voyage-legend'].tier, 2);
  assert.equal(byId['nameless-hero-record'].price, 18);
  // 조합식서는 재료를 공개하지 않는다(구매 전 미공개)
  assert.equal(scrolls.every(s => s.recipe === undefined), true);

  // 구매: 조각 차감 + discoveredRecipes 등록 + 목록에서 제거
  const bought = S.buyRecipeScroll(state, 'unyielding-black-shorts');
  assert.equal(bought.ok, true, bought.message);
  assert.equal(bought.price, 8);
  assert.equal(bought.spentPieces, 8);
  assert.equal(bought.discoveredNew, true);
  assert.deepEqual(bought.recipe, ['unbreakable-black-cloth', 'loyalty-knot-cord', 'spirit-whistle']);
  assert.equal(state.inventory.pieces, 92);
  assert.equal(state.discoveredRecipes.has('unyielding-black-shorts'), true);
  assert.equal(S.getShopRecipeScrolls(state).length, 10);
  assert.equal(S.getShopRecipeScrolls(state).some(s => s.recipeId === 'unyielding-black-shorts'), false);

  // 이미 아는 조합식은 다시 살 수 없다(무차감)
  const again = S.buyRecipeScroll(state, 'unyielding-black-shorts');
  assert.equal(again.ok, false);
  assert.equal(again.reason, 'already_discovered');
  assert.equal(state.inventory.pieces, 92);

  // 2중 전설 조합식서 구매 18조각
  const boughtTier2 = S.buyRecipeScroll(state, 'nameless-hero-record');
  assert.equal(boughtTier2.ok, true);
  assert.equal(boughtTier2.price, 18);
  assert.equal(state.inventory.pieces, 74);
  assert.equal(state.discoveredRecipes.has('nameless-hero-record'), true);

  // 모험 보상 해금: 조각 미차감 · discoveredRecipes 등록
  const adv = S.unlockRecipeFromAdventure(state, 'best-hero-figure');
  assert.equal(adv.ok, true);
  assert.equal(adv.discoveredNew, true);
  assert.equal(state.discoveredRecipes.has('best-hero-figure'), true);
  assert.equal(state.inventory.pieces, 74);
  const advAgain = S.unlockRecipeFromAdventure(state, 'best-hero-figure');
  assert.equal(advAgain.ok, true);
  assert.equal(advAgain.discoveredNew, false);
  assert.equal(advAgain.alreadyDiscovered, true);

  // 모험 랜덤 해금: 0 → 첫 항목, 0.999... → 마지막 항목, 비밀 제외
  const s2 = S.createWorkshopState({ pieces: 0, items: {} });
  const first = S.unlockRandomAdventureRecipe(s2, () => 0);
  assert.equal(first.ok, true);
  assert.equal(first.recipeId, S.VISIBLE_RECIPE_TOOLS[0].id);
  const last = S.unlockRandomAdventureRecipe(s2, () => 0.999999);
  assert.equal(last.ok, true);
  assert.equal(last.recipeId, S.VISIBLE_RECIPE_TOOLS[S.VISIBLE_RECIPE_TOOLS.length - 1].id);
  assert.equal(s2.discoveredHiddenRecipes.size, 0);

  // 조각 부족 · 알 수 없는 조합식 → 원자적 실패
  const poor = S.createWorkshopState({ pieces: 7, items: {} });
  const poorSnap = structuredClone(poor.inventory);
  const buyPoor = S.buyRecipeScroll(poor, 'unyielding-black-shorts');
  assert.equal(buyPoor.ok, false);
  assert.equal(buyPoor.reason, 'insufficient_pieces');
  assert.equal(buyPoor.missingPieces, 1);
  assert.deepEqual(poor.inventory, poorSnap);
  assert.equal(poor.discoveredRecipes.size, 0);
  const poorTier2 = S.buyRecipeScroll(poor, 'endless-voyage-legend');
  assert.equal(poorTier2.ok, false);
  assert.equal(poorTier2.reason, 'insufficient_pieces');
  assert.deepEqual(poor.inventory, poorSnap);

  const unknownBuy = S.buyRecipeScroll(state, '없는 조합식');
  assert.equal(unknownBuy.ok, false);
  assert.equal(unknownBuy.reason, 'unknown_recipe');
  const unknownAdv = S.unlockRecipeFromAdventure(state, '없는 조합식');
  assert.equal(unknownAdv.ok, false);
  assert.equal(unknownAdv.reason, 'unknown_recipe');
});

test('조합식 도감(getVisibleRecipeBook): 해금 현황 · 미해금은 재료 비공개 · 비밀은 발견 후에만 표시', () => {
  const state = S.createWorkshopState({ pieces: 100, items: {} });
  let book = S.getVisibleRecipeBook(state);
  assert.equal(book.entries.length, 11);
  assert.equal(book.totalVisibleRecipes, 11);
  assert.equal(book.discoveredVisibleCount, 0);
  for (const entry of book.entries) {
    assert.equal(entry.discovered, false);
    assert.equal(entry.recipe, null);
    assert.equal(entry.recipeNames, null);
    assert.equal(entry.effectSummaries, undefined);
    assert.ok(['소문', '괴담', '전설'].includes(entry.grade));
  }
  assert.equal(JSON.stringify(book).includes('누군가의 종이'), false);

  S.buyRecipeScroll(state, 'best-hero-figure');
  S.unlockRecipeFromAdventure(state, 'endless-voyage-legend');
  book = S.getVisibleRecipeBook(state);
  assert.equal(book.discoveredVisibleCount, 2);
  const heroEntry = book.entries.find(e => e.recipeId === 'best-hero-figure');
  assert.equal(heroEntry.discovered, true);
  assert.deepEqual(heroEntry.recipe, ['red-paper', 'motorcycle-helmet', 'sentai-video', 'star-badge']);
  assert.deepEqual(heroEntry.recipeNames, ['빨간 색종이', '오토바이 헬멧', '전대물 비디오', '별 모양 뱃지']);
  assert.ok(heroEntry.effectSummaries.length >= 2);
  const endlessEntry = book.entries.find(e => e.recipeId === 'endless-voyage-legend');
  assert.equal(endlessEntry.tier, 2);
  assert.deepEqual(endlessEntry.recipe, ['drowned-blue-spear', 'empty-coffin-bell', 'rewound-thread-spool']);
  assert.equal(book.entries.length, 11); // 아직 비밀 조합식은 없다

  // 비밀 조합식을 직접 찾아내면 그때만 도감에 12번째 항목으로 나타난다
  state.inventory.items['blank-paper'] = 5;
  S.attemptManualSynthesis(state, ['blank-paper', 'blank-paper', 'blank-paper', 'blank-paper', 'blank-paper']);
  book = S.getVisibleRecipeBook(state);
  assert.equal(book.entries.length, 12);
  assert.equal(book.discoveredVisibleCount, 2);
  assert.equal(book.entries[11].hidden, true);
  assert.equal(book.entries[11].recipeId, 'someones-paper');
});

test('validateCatalog: 새 카탈로그(2중 계승 매핑 · 비밀 조합식 · 종이 판매가) 손상을 잡아낸다', () => {
  // 1) 2중 조합 inheritedEffects 누락
  let broken = cloneCatalog();
  broken.find(i => i.id === 'endless-voyage-legend').inheritedEffects =
    broken.find(i => i.id === 'endless-voyage-legend').inheritedEffects.filter(e => e.materialId !== 'rewound-thread-spool');
  let report = S.validateCatalog(broken);
  assert.equal(report.ok, false);
  assert.ok(report.errors.some(e => e.includes('rewound-thread-spool') && e.includes('계승·강화되지 않았습니다')));

  // 2) 2중 조합비 오값
  broken = cloneCatalog();
  broken.find(i => i.id === 'endless-voyage-legend').cost = 12;
  report = S.validateCatalog(broken);
  assert.equal(report.ok, false);
  assert.ok(report.errors.some(e => e.includes('14조각')));

  // 3) 2중 조합에 2중 도구를 재료로 넣음
  broken = cloneCatalog();
  broken.find(i => i.id === 'nameless-hero-record').recipe = ['endless-voyage-legend', 'nameless-registry', 'dec31-calendar-page'];
  report = S.validateCatalog(broken);
  assert.equal(report.ok, false);
  assert.ok(report.errors.some(e => e.includes('2중 조합 도구여서')));

  // 4) 2중 조합 upgraded인데 재료 원문과 문장이 같음
  broken = cloneCatalog();
  const rec = broken.find(i => i.id === 'nameless-hero-record');
  const calEntry = rec.inheritedEffects.find(e => e.materialId === 'dec31-calendar-page');
  const calSource = broken.find(i => i.id === 'dec31-calendar-page');
  calEntry.summary = calSource.effects[0].text;
  rec.effects.find(e => e.type === '재료 계승' && e.materialId === 'dec31-calendar-page').text = calSource.effects[0].text;
  report = S.validateCatalog(broken);
  assert.equal(report.ok, false);
  assert.ok(report.errors.some(e => e.includes('upgraded인데')));

  // 5) 비밀 조합 도구 속성 훼손
  broken = cloneCatalog();
  broken.find(i => i.id === 'someones-paper').secret = false;
  report = S.validateCatalog(broken);
  assert.equal(report.ok, false);
  assert.ok(report.errors.some(e => e.includes('secret')));

  broken = cloneCatalog();
  broken.find(i => i.id === 'someones-paper').tier = 2;
  report = S.validateCatalog(broken);
  assert.equal(report.ok, false);
  assert.ok(report.errors.some(e => e.includes('hidden')));

  broken = cloneCatalog();
  broken.find(i => i.id === 'someones-paper').recipe = ['blank-paper', 'blank-paper', 'blank-paper', 'blank-paper'];
  report = S.validateCatalog(broken);
  assert.equal(report.ok, false);
  assert.ok(report.errors.some(e => e.includes('종이 5장')));

  broken = cloneCatalog();
  broken.find(i => i.id === 'someones-paper').recipe = ['blank-paper', 'blank-paper', 'blank-paper', 'blank-paper', 'red-paper'];
  report = S.validateCatalog(broken);
  assert.equal(report.ok, false);
  assert.ok(report.errors.some(e => e.includes('blank-paper')));

  broken = cloneCatalog();
  broken.find(i => i.id === 'someones-paper').effects[0].params.finalPowerBonusPercent = 50;
  report = S.validateCatalog(broken);
  assert.equal(report.ok, false);
  assert.ok(report.errors.some(e => e.includes('finalPowerBonusPercent')));

  // 6) 종이 판매가·등급 훼손
  broken = cloneCatalog();
  broken.find(i => i.id === 'blank-paper').sellPrice = 10;
  report = S.validateCatalog(broken);
  assert.equal(report.ok, false);
  assert.ok(report.errors.some(e => e.includes('14조각')));

  broken = cloneCatalog();
  broken.find(i => i.id === 'paper-scrap').grade = '괴담';
  report = S.validateCatalog(broken);
  assert.equal(report.ok, false);
  assert.ok(report.errors.length > 0);

  // 7) 종이 하나가 빠지면 개수 오류
  broken = cloneCatalog().filter(i => i.id !== 'paper-scrap');
  report = S.validateCatalog(broken);
  assert.equal(report.ok, false);
  assert.ok(report.errors.some(e => e.includes('3종')));

  // 8) 비밀 조합 도구가 빠지면 개수 오류
  broken = cloneCatalog().filter(i => i.id !== 'someones-paper');
  report = S.validateCatalog(broken);
  assert.equal(report.ok, false);
  assert.ok(report.errors.some(e => e.includes('1종')));
});

test('누군가의 종이: 아군 모든 최종 위력 +100% 리졸버(resolveSomeonesPaperPower) — 정수·소수 안전', () => {
  assert.equal(S.resolveSomeonesPaperPower(100), 200);
  assert.equal(S.resolveSomeonesPaperPower(7), 14);
  assert.equal(S.resolveSomeonesPaperPower(0), 0);
  assert.equal(S.resolveSomeonesPaperPower(12.5), 25);
  assert.equal(S.resolveSomeonesPaperPower(0.1), 0.2);
  assert.equal(S.resolveSomeonesPaperPower(33.3), 66.6);
  assert.equal(S.resolveSomeonesPaperPower('15'), 30);
  assert.equal(Number.isInteger(S.resolveSomeonesPaperPower(100)), true);
  assert.throws(() => S.resolveSomeonesPaperPower('abc'), TypeError);
  assert.throws(() => S.resolveSomeonesPaperPower(NaN), TypeError);
  assert.throws(() => S.resolveSomeonesPaperPower(Infinity), TypeError);
});

test('끝나지 않는 항해의 전설: 매 2라운드 적 전체 부식 +1 & 속도 -2 (1턴) · 매 4라운드 〈끝나지 않는 조공〉 30% 침식(상한 30)', () => {
  const state = S.createEndlessVoyageState({ shield: 10 });
  const e1 = { id: 'e1', tier: '일반', hp: 100, shield: 0 };
  const e2 = { id: 'e2', tier: '보스', hp: 200, shield: 20 };
  const enemies = [e1, e2];
  const allies = [{ id: 'a1', shield: 0 }, { id: 'a2', shield: 5 }];

  // 1라운드: 보호막 재생 없음(기록만), 부식·조공 없음
  const r1 = S.resolveEndlessVoyageRoundStart(state, { round: 1, enemies, allies });
  assert.equal(r1.ok, true);
  assert.equal(r1.shieldRestored, 0);
  assert.equal(state.lastRoundStartShield, 10);
  assert.equal(r1.corrosionApplied.length, 0);
  assert.equal(r1.tribute, null);
  assert.equal(e1.corrosion, undefined);

  // 2라운드: 직전 라운드 시작 보호막 60% 재생(6) · 적 전체 부식 +1 & 속도 -2 (1턴)
  const r2 = S.resolveEndlessVoyageRoundStart(state, { round: 2, enemies, allies });
  assert.equal(r2.shieldRestored, 6);
  assert.equal(state.shield, 16);
  assert.equal(state.lastRoundStartShield, 16);
  assert.equal(r2.corrosionApplied.length, 2);
  assert.equal(e1.corrosion, 1);
  assert.equal(e1.corrosionDefensePercent, -10);
  assert.equal(e1.corrosionShieldGainPercent, -15);
  assert.equal(e1.speedDelta, -2);
  assert.equal(e1.speedDownTurns, 1);
  assert.equal(e2.corrosion, 1);
  assert.equal(e2.speedDelta, -2);
  assert.equal(r2.tribute, null);
  assert.equal(r2.activations, 0);

  // 3라운드: 보호막 재생만(16 × 60% = 9 → 25)
  const r3 = S.resolveEndlessVoyageRoundStart(state, { round: 3, enemies, allies });
  assert.equal(r3.shieldRestored, 9);
  assert.equal(state.shield, 25);
  assert.equal(r3.corrosionApplied.length, 0);
  assert.equal(e1.corrosion, 1);

  // 4라운드: 부식 +1(2중첩) & 〈조공〉 — 일반 100%×30%=30, 보스 (200+20)×30%=66→상한 30(보호막 20 우선 + 체력 10)
  const r4 = S.resolveEndlessVoyageRoundStart(state, { round: 4, enemies, allies });
  assert.equal(r4.shieldRestored, 15); // 25 × 0.6 = 15 → 40
  assert.equal(state.shield, 40);
  assert.equal(e1.corrosion, 2);
  assert.equal(e1.corrosionDefensePercent, -20);
  assert.equal(e2.corrosion, 2);
  assert.equal(e1.speedDelta, -4);
  assert.equal(e1.speedDownTurns, 1);
  assert.ok(r4.tribute);
  assert.equal(r4.tribute.totalStolen, 60); // 30 + 30
  assert.equal(r4.tribute.partyShieldPool, 30); // 50%
  assert.deepEqual(r4.tribute.enemiesEroded[0], {
    id: 'e1', tier: '일반', protectedTier: false, pool: 100,
    erodedShield: 0, erodedHp: 30, totalEroded: 30, capped: false, hpAfter: 70, shieldAfter: 0
  });
  assert.equal(r4.tribute.enemiesEroded[1].protectedTier, true);
  assert.equal(r4.tribute.enemiesEroded[1].capped, true);
  assert.equal(r4.tribute.enemiesEroded[1].erodedShield, 20);
  assert.equal(r4.tribute.enemiesEroded[1].erodedHp, 10);
  assert.equal(e2.hp, 190);
  assert.equal(e2.shield, 0);
  assert.deepEqual(allies, [{ id: 'a1', shield: 15 }, { id: 'a2', shield: 20 }]);
  assert.equal(r4.activations, 1);
  assert.equal(state.tributeActivations, 1);

  // 부식 상한 4중첩
  const capState = S.createEndlessVoyageState({ shield: 0 });
  const dummy = { id: 'd', hp: 50, shield: 0 };
  for (const round of [2, 4, 6, 8, 10]) {
    S.resolveEndlessVoyageRoundStart(capState, { round, enemies: [dummy], allies: [] });
  }
  assert.equal(dummy.corrosion, 4);
  assert.equal(dummy.corrosionDefensePercent, -40);

  // 장착 해제·잘못된 라운드
  const off = S.createEndlessVoyageState({ equipped: false });
  assert.equal(S.resolveEndlessVoyageRoundStart(off, { round: 2, enemies, allies }).reason, 'not_equipped');
  const offRound = S.resolveEndlessVoyageRoundStart(state, { round: 0, enemies, allies });
  assert.equal(offRound.ok, false);
  assert.equal(offRound.reason, 'invalid_round');
});

test('이름 없는 영웅의 기록: 기억의 투지 5중첩 → 추가 행동 1회 + 전원 보호막 16 + 피해 +30% + 〈영원의 합체 일격〉', () => {
  const state = S.createNamelessHeroRecordState();
  assert.equal(state.allies.length, 4);
  for (let i = 0; i < 4; i += 1) {
    const r = S.resolveNamelessHeroRecordTrigger(state, i % 2 === 0 ? 'allyHit' : 'crit');
    assert.equal(r.ok, true);
    assert.equal(r.finisherTriggered, false);
    assert.equal(state.stacks, i + 1);
  }
  assert.equal(state.extraActions, 0);
  assert.equal(state.finisher, null);
  assert.equal(state.allies.every(a => a.shield === 0), true);

  const fifth = S.resolveNamelessHeroRecordTrigger(state, 'allyHit');
  assert.equal(fifth.ok, true);
  assert.equal(fifth.finisherTriggered, true);
  assert.equal(state.activations, 1);
  assert.equal(state.extraActions, 1);
  assert.equal(state.partyShieldGained, 16 * 4);
  assert.deepEqual(state.allies.map(a => a.shield), [16, 16, 16, 16]);
  assert.equal(state.partyDamageBonusPercent, 30);
  assert.equal(state.stacks, 0); // 발동 후 초기화
  assert.equal(state.finisher.name, '〈영원의 합체 일격〉');
  assert.equal(state.finisher.ignoreShield, true);
  assert.equal(state.finisher.guaranteedCrit, true);
  assert.equal(fifth.effects[0].extraActions, 1);
  assert.equal(fifth.effects[0].partyShield, 16);
  assert.equal(fifth.effects[0].partyDamagePercent, 30);
  assert.equal(fifth.effects[0].nextAttack.name, '〈영원의 합체 일격〉');

  // 〈영원의 합체 일격〉 소비: ×2 × 피해 +30% = 2.6배 · 보호막 무시 · 확정 치명타 · 화상 4
  const consumed = S.consumeNamelessHeroFinisher(state, { baseDamage: 100, targetId: 'boss' });
  assert.equal(consumed.ok, true);
  assert.equal(consumed.attack.name, '〈영원의 합체 일격〉');
  assert.equal(consumed.attack.damageMultiplier, 2.6);
  assert.equal(consumed.attack.damage, 260);
  assert.equal(consumed.attack.ignoreShield, true);
  assert.equal(consumed.attack.guaranteedCrit, true);
  assert.equal(consumed.attack.burn, 4);
  assert.equal(consumed.attack.targetId, 'boss');
  assert.equal(state.finisher, null);
  assert.equal(state.partyDamageBonusPercent, 0);
  assert.equal(S.consumeNamelessHeroFinisher(state, { baseDamage: 10 }).reason, 'no_finisher');

  // 계승 강화: 빈칸의 무게 — 전투불능(allyDowned)마다 등록 중첩 +1(최대 3) → 피해 +15% · 받는 피해 -10%씩
  const s2 = S.createNamelessHeroRecordState();
  for (let i = 1; i <= 3; i += 1) {
    const r = S.resolveNamelessHeroRecordTrigger(s2, { type: 'allyDowned', allyId: 'ally-1' });
    assert.equal(r.ok, true);
    assert.equal(r.registryStacks, i);
    assert.equal(r.registryDamageBonusPercent, 15 * i);
    assert.equal(r.registryDamageReductionPercent, 10 * i);
  }
  const capped = S.resolveNamelessHeroRecordTrigger(s2, 'allyDowned');
  assert.equal(capped.registryStacks, 3);
  assert.equal(s2.registryDamageBonusPercent, 45);
  assert.equal(s2.registryDamageReductionPercent, 30);

  // 잘못된 이벤트·장착 해제
  assert.equal(S.resolveNamelessHeroRecordTrigger(s2, 'death').reason, 'unknown_event');
  const off = S.createNamelessHeroRecordState({ equipped: false });
  assert.equal(S.resolveNamelessHeroRecordTrigger(off, 'allyHit').reason, 'not_equipped');

  // 계승 강화: 12월 31일 달력 쪽 — 2라운드마다 1턴간 모든 스킬 재사용 대기 -1
  const s3 = S.createNamelessHeroRecordState();
  const odd = S.resolveNamelessHeroRecordRoundStart(s3, 1);
  assert.equal(odd.cooldownReductionActive, false);
  assert.equal(odd.cooldownReduction, 0);
  const even = S.resolveNamelessHeroRecordRoundStart(s3, 2);
  assert.equal(even.cooldownReductionActive, true);
  assert.equal(even.cooldownReduction, 1);
  assert.equal(even.durationTurns, 1);
  assert.equal(S.resolveNamelessHeroRecordRoundStart(s3, 3).cooldownReductionActive, false);
  assert.equal(S.resolveNamelessHeroRecordRoundStart(s3, 4).cooldownReductionActive, true);
});

