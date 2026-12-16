import test from 'node:test';
import assert from 'node:assert/strict';
import { enemyCardNotes } from '../worker/enemy-intel.js';
import {bossCardBlocks} from '../worker/boss-card-blocks.js';
import {readFileSync} from 'node:fs';
import {basicStacks, effects, newEffects} from '../public/rules.js';
import {cardBodyKeywordTraits,cardKeywordPattern,encounterKeywordTraits,explainCardEffect,splitEffectClauses} from '../public/effect-help.js';

test('each selectable card effect has its own rules explanation',()=>{
  const descriptions=new Set();
  for(const [kind,name] of Object.entries(effects)){
    const description=explainCardEffect({kind});
    assert.ok(description, name);
    assert.ok(!descriptions.has(description), name);
    assert.notEqual(description,newEffects[kind]?.[3],name);
    assert.doesNotMatch(description,/\{n\}|설정된 발동 시점/);
    descriptions.add(description);
  }
  assert.equal(explainCardEffect({kind:'draw',amount:4}),'덱에서 손패로 카드를 뽑습니다.');
});

test('card text links compound keyword names and leaves Korean particles outside the link',()=>{
  const pattern=cardKeywordPattern(['표현','고백의 시선','죄책감','관통 골절','골절','표식 (A+)']);
  const names=[...'표현에게서는 표현 1을 제거. 고백의 시선을 받은 뒤 죄책감만큼, 관통 골절의 위력과 표식 (A+)을 비교. 표현력과 재표현 제외.'.matchAll(pattern)]
    .map(match=>match[0]);
  assert.deepEqual(names,['표현','표현','고백의 시선','죄책감','관통 골절','표식 (A+)']);
  assert.ok(encounterKeywordTraits['죄책감'].description);
  assert.ok(encounterKeywordTraits['고백의 시선'].description);
});

test('published custom effect labels share the standard unique effect explanation',()=>{
  const worker=readFileSync(new URL('../worker/game.js',import.meta.url),'utf8');
  const rules=readFileSync(new URL('../public/rules.js',import.meta.url),'utf8');
  const prefixes={defense:'defense',field:'field',guest:'guest',ruleCard:'rulecard'};
  const descriptions=[];
  for(const [,helper,kind,publicLabel] of worker.matchAll(/\b(defense|field|guest|ruleCard)Effect\('[^']+','([^']+)','([^']+)'/g)){
    descriptions.push([{kind:prefixes[helper]+':'+kind,publicLabel}]);
  }
  for(const [,effectKind,traitKind,publicLabel] of (worker+'\n'+rules).matchAll(/(?:gameEffect\('[^']+','(\w+:\w+)'[^)]*\)|kind:'(\w+:\w+)')[^\r\n]*?publicLabel:'([^']+)'/g)){
    descriptions.push([{kind:effectKind??traitKind,publicLabel}]);
  }
  for(const prefix of Object.values(prefixes))assert.ok(descriptions.some(([effect])=>effect.kind?.startsWith(prefix+':')),prefix);
  for(const [effect,cardId] of descriptions){
    assert.equal(explainCardEffect(effect),'이 효과는 고유한 효과입니다.',effect.kind??cardId);
  }
});

test('encounter card body links use encounter-specific rules',()=>{
  const expected={
    commuteAsk:['지연','합','합','근무 증명'],
    commuteWatch:['지연'],
    commuteLedger:['지연','지연'],
    clapStanding:['박수'],
    clapScorn:['박수','박수','박수','고정 피해','해방의 틈'],
    mazeLamp:['미궁','백색 미궁'],
    mazeSill:['백색 미궁','고정 피해'],
    fleshScratch:['출혈','소양감'],
    fleshThread:['출혈','출혈','출혈'],
    fleshNail:['출혈','출혈','출혈','출혈'],
    fleshToss:['출혈','출혈','출혈'],
    fleshFrenzy:['출혈','소양감','출혈','출혈','역화','출혈','소양감'],
    scribeOver:['녹음','테이프 엉킴'],
    censusBlank:['빈칸'],
    pitTwotone:['마젠타','고정 피해','시안','출혈'],
    pitDrag:['부식 지대','부식 지대','용해'],
    pitReflux:['용해','용해'],
    railPierce:['보호막','조준선'],
    judgeNail:['표식','보호막'],
    collectOverdue:['미수금'],
    blissWhisper:['세뇌','황홀한 빛'],
  };
  for(const [id,names] of Object.entries(expected)){
    const body=enemyCardNotes[id];
    assert.ok(body,id);
    const traits={...encounterKeywordTraits,...basicStacks,...cardBodyKeywordTraits(id)};
    assert.deepEqual([...body.matchAll(cardKeywordPattern(Object.keys(traits)))]
      .map(([name])=>name),names,id);
    for(const name of names)assert.ok(traits[name].description,name);
  }
  assert.equal(cardBodyKeywordTraits('otherCard')['지연'],undefined);
});


test('boss card rows use a named executable effect or an existing editor block',()=>{
  for(const [id,blocks] of Object.entries(bossCardBlocks)){
    for(const block of blocks){
      assert.ok(Object.hasOwn(effects,block.kind)||block.kind.startsWith('encounter:')&&block.blockLabel,id);
      assert.notEqual(explainCardEffect(block),'이 효과는 고유한 효과입니다.',id);
    }
  }
});
test('effect clauses preserve grouped values and names with middle dots',()=>{
  assert.deepEqual(splitEffectClauses('아군 · 「연격 · 삼첩보」 지급 · (시전자 · 2칸) · 최대 1회'),
    ['아군','「연격 · 삼첩보」 지급','(시전자 · 2칸)','최대 1회']);
  assert.deepEqual(splitEffectClauses('대상에게 출혈 2 부여'),['대상에게 출혈 2 부여']);
});
