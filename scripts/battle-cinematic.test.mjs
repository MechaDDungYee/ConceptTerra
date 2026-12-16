import test from 'node:test';
import assert from 'node:assert/strict';
import {gridActionSeparation} from '../public/grid.js';
import {actionApproach,actionFacing,actionFraming} from '../public/battle-cinematic.js';

test('both clash actors stop at the longer effective range along the board',()=>{
  const from=0,to=27; // Three columns and three rows apart.
  const short={range:'1'};
  const long={range:'1~2',rangeOffset:1};
  const gap=gridActionSeparation(from,to,short,long);
  assert.equal(gap,3);
  assert.equal(actionApproach(from,to,gap,true),.25);
  assert.equal(actionApproach(from,to,gap,false),.5);
  assert.equal(gridActionSeparation(from,to,long,short),gap);
});

test('in-range actions hold position, including directional and board-wide ranges',()=>{
  assert.equal(gridActionSeparation(0,4,{range:'1'},{rangeShape:{kind:'cross',radius:4}}),4);
  assert.equal(gridActionSeparation(0,39,{boardReach:true},{range:'1'}),11);
  assert.equal(actionApproach(0,1,4,true),0);
  assert.equal(actionApproach(0,0,1,true),0);
  assert.equal(actionApproach(0,7,undefined,true),0);
});

test('framing includes both complete actors when the camera was panned or the screen is narrow',()=>{
  const subjects=[{left:-95,right:55,top:-24,bottom:105},{left:345,right:505,top:330,bottom:490}];
  for(const [width,height] of [[390,720],[720,360],[1400,810]]){
    const {x,y,scale}=actionFraming(subjects,width,height);
    for(const subject of subjects){
      assert.ok(subject.left*scale+x>=0);
      assert.ok(subject.right*scale+x<=width);
      assert.ok(subject.top*scale+y>=0);
      assert.ok(subject.bottom*scale+y<=height);
    }
  }
  assert.ok(actionFraming([subjects[0]],390,720).scale>1);
});

test('fighters turn toward the projected position of their opponent',()=>{
  assert.equal(actionFacing({x:80},{x:200},-1),1);
  assert.equal(actionFacing({x:200},{x:80},1),-1);
  assert.equal(actionFacing({x:100},{x:100.5},-1),-1);
  assert.equal(actionFacing({x:100},undefined,1),1);
});
