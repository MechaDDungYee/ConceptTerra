import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {effects, newEffects} from '../public/rules.js';
import {explainCardEffect} from '../public/effect-help.js';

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

test('published custom effect labels resolve to independent explanations',()=>{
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
    const description=explainCardEffect(effect,cardId);
    assert.ok(description,effect.kind??cardId);
    assert.notEqual(description,effect.publicLabel,effect.kind??cardId);
  }
});
