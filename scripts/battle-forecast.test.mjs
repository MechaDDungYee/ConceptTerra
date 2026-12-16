import test from 'node:test';
import assert from 'node:assert/strict';
import {forecastAction,forecastWin,forecastScrollPosition} from '../public/battle-forecast.js';

const player={id:'one',enemy:false,hp:20,mind:50,shield:2,stacks:{},combat:{attackPower:0}};
const enemy={id:'enemy',enemy:true,hp:50,shield:3,reduce:1,stacks:{}};
const card=(power,effects=[])=>({power,target:1,role:'normal',effects});

test('battle forecast applies clash-only power to the judgment and leaves damage on the attack roll',()=>{
  const attack=card('2d6+2',[{kind:'hitClashBonus',amount:3,when:'battleStart',to:'self'}]);
  const unit={...player,clashMemory:2};
  const ordinary=forecastAction(attack,unit,enemy);
  assert.deepEqual(ordinary.power,[4,14]);
  assert.deepEqual(ordinary.hp,[0,10]);
  const clash=forecastAction(attack,unit,enemy,{clash:true,distribution:true});
  assert.deepEqual(clash.power,[9,19]);
  assert.deepEqual(clash.hp,[2,12]);
  assert.ok(Math.abs([...clash.outcomes.values()].reduce((sum,value)=>sum+value,0)-1)<1e-12);
});

test('battle forecast respects dice locks, custom hit expressions, and hidden card formulas',()=>{
  const unit={...player,stats:[60,50,50,50,50,50],diceLock:{face:5,through:2,uses:1}};
  const attack={...card('2d4+1'),hitPowers:['2d4+1','1d6'],hitPowerExpressions:[{
    type:'math',op:'add',terms:[{type:'powerBase'},{type:'powerCoefficient',stat:'strength',rate:10}]
  },null]};
  const forecast=forecastAction(attack,unit,enemy,{round:2,distribution:true});
  assert.deepEqual(forecast.power,[20,20]);
  assert.deepEqual(forecast.hp,[16,16]);
  assert.deepEqual([...forecast.outcomes],[[20,1]]);
  assert.equal(forecastAction({...attack,power:undefined,hitPowers:undefined},enemy,unit),null);
});

test('forecast damage includes possible critical hits and preserves piercing damage',()=>{
  const unit={...player,critChance:25};
  const attack={...card('4'),baseDamageType:'piercingFixedHp'};
  assert.deepEqual(forecastAction(attack,unit,enemy).hp,[4,6]);
  assert.deepEqual(forecastAction(attack,{...unit,critCharges:1},enemy).hp,[6,6]);
});

test('clash win chance rerolls tied rolls but remains zero when all rolls tie',()=>{
  const dist=(power,unit,target)=>forecastAction(card(power),unit,target,{clash:true,distribution:true}).outcomes;
  const left=dist('1d6',player,enemy);
  const right=dist('1d6+1',enemy,player);
  assert.ok(Math.abs(forecastWin(left,right)-10/31)<1e-12);
  assert.equal(forecastWin(dist('5',player,enemy),dist('5',enemy,player)),0);
});

test('overflowing forecast text pauses at each end and uses the selected scroll speed',()=>{
  assert.equal(forecastScrollPosition(1200,60,30),0);
  assert.equal(forecastScrollPosition(2400,60,30),30);
  assert.equal(forecastScrollPosition(2400,60,10),10);
  assert.equal(forecastScrollPosition(4600,60,30),60);
  assert.equal(forecastScrollPosition(5200,60,30),0);
  assert.equal(forecastScrollPosition(2400,60,0),0);
  assert.equal(forecastScrollPosition(2400,0,30),0);
});
