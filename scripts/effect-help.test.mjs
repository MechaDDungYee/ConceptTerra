import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {basicStacks, effects, newEffects} from '../public/rules.js';
import {cardBodyKeywordTraits,cardKeywordPattern,encounterKeywordTraits,explainCardEffect} from '../public/effect-help.js';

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
  for(const [,catalogue,rows] of worker.matchAll(/const (brightCards|conceptEncounterCards|railCards|judgeCards|collectorCards)=Object\.fromEntries\(\[\r?\n([\s\S]*?)\r?\n\]\.map/g)){
    const prefix={brightCards:'bright',railCards:'rail',judgeCards:'judge',collectorCards:'collector'}[catalogue];
    for(const [,id,publicLabel] of rows.matchAll(/^\s*\['(\w+)'[^\r\n]*,'([^']+)'\]/gm)){
      descriptions.push([{kind:prefix?prefix+':'+id:undefined,publicLabel},id]);
    }
  }
  assert.ok(descriptions.length>=100);
  for(const [effect,cardId] of descriptions){
    assert.equal(explainCardEffect(effect),'이 효과는 고유한 효과입니다.',effect.kind??cardId);
  }
});

test('encounter card body links use encounter-specific rules',()=>{
  const worker=readFileSync(new URL('../worker/game.js',import.meta.url),'utf8');
  const expected={
    commuteAsk:['지연','합','합','근무 증명'],
    commuteWatch:['지연'],
    commuteLedger:['지연','속박'],
    clapStanding:['박수','정신력 환급 표식'],
    clapScorn:['박수','박수','고정 피해','해방의 틈'],
    mazeLamp:['입구 각인','백색 미궁'],
    mazeSill:['미궁','고정 피해'],
    fleshFrenzy:['소양감','역화'],
    scribeOver:['녹음','테이프 엉킴'],
    censusBlank:['빈칸','이름 봉인'],
    pitTwotone:['마젠타','고정 피해','시안','출혈'],
    pitDrag:['부식 지대','용해'],
    pitReflux:['용해','경직'],
    railPierce:['대상 변경 불가','방어막 관통','조준선'],
    judgeNail:['대상 변경 불가','표식','보호막'],
    collectOverdue:['미수금','봉인'],
    blissWhisper:['세뇌','황홀한 빛'],
  };
  const bodies=new Map([...worker.matchAll(/^\s*\['(\w+)'[^\r\n]*,'([^']+)'\]/gm)]
    .map(([,id,body])=>[id,body]));
  for(const [id,names] of Object.entries(expected)){
    assert.ok(bodies.has(id),id);
    const traits={...encounterKeywordTraits,...basicStacks,...cardBodyKeywordTraits(id)};
    assert.deepEqual([...bodies.get(id).matchAll(cardKeywordPattern(Object.keys(traits)))]
      .map(([name])=>name),names,id);
    for(const name of names)assert.ok(traits[name].description,name);
  }
  assert.equal(cardBodyKeywordTraits('otherCard')['지연'],undefined);
});
