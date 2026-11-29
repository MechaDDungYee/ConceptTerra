import assert from 'node:assert/strict';
import test from 'node:test';
import {bindBattleBoardControls} from '../public/battle-camera.js';

function cameraFixture(){
  const field=new EventTarget();
  const reset=new EventTarget();
  const projection=new Map();
  const captures=new Set();
  const camera={style:{}};
  Object.assign(field,{
    dataset:{},
    clientWidth:667,
    clientHeight:180,
    style:{setProperty:(name,value)=>projection.set(name,parseFloat(value))},
    classList:{add(){},remove(){}},
    getBoundingClientRect:()=>({left:10,top:20}),
    setPointerCapture(id){captures.add(id);},
    hasPointerCapture(id){return captures.has(id);},
    releasePointerCapture(id){captures.delete(id);}
  });
  const resize=bindBattleBoardControls(field,camera,{
    querySelector:()=>reset,querySelectorAll:()=>[]
  },()=>{},true);
  resize({offsetLeft:333,offsetTop:90});
  reset.dispatchEvent(new Event('click'));
  const touch=(type,{target,...options}={})=>{
    const event=Object.assign(new Event(type,{cancelable:true}),{
      pointerId:1,pointerType:'touch',button:0,clientX:50,clientY:50,...options
    });
    if(target)Object.defineProperty(event,'target',{value:target});
    field.dispatchEvent(event);
    return event;
  };
  const position=()=>camera.style.transform==='none'?[0,0,1]:
    camera.style.transform.match(/-?[\d.]+/g).map(Number);
  return {touch,position,captures,reset,projection};
}

test('touch rotation continues after capture transfers from a tile to the field',()=>{
  const {touch,position,captures,reset,projection}=cameraFixture();
  touch('pointerdown');
  touch('pointermove',{clientX:53,clientY:51});
  assert.equal(projection.get('--battle-rot'),0);
  touch('pointermove',{clientX:80,clientY:65});
  assert.deepEqual([...captures],[1]);
  touch('lostpointercapture',{target:{className:'battle-cell'}});
  touch('pointermove',{clientX:150,clientY:85});
  assert.equal(projection.get('--battle-rot'),-60);
  assert.ok(projection.get('--battle-tilt')<16);
  assert.deepEqual(position(),[0,0,1]);
  touch('pointerup');
  assert.equal(captures.size,0);
  assert.ok(touch('click',{detail:1}).defaultPrevented);

  touch('pointerdown');
  touch('pointermove',{clientY:0});
  assert.ok(projection.get('--battle-tilt')>30);
  touch('pointercancel');
  reset.dispatchEvent(new Event('click'));
  assert.equal(projection.get('--battle-rot'),0);
  assert.equal(projection.get('--battle-tilt'),27);
});

test('two fingers zoom around their midpoint, pan, and keep the board reachable',()=>{
  const {touch,position,captures,projection}=cameraFixture();
  const finger=(type,pointerId,clientX,clientY=100)=>touch(type,{pointerId,clientX,clientY});
  finger('pointerdown',1,300);
  finger('pointerdown',2,400);
  assert.equal(captures.size,2);
  finger('pointermove',1,280);
  finger('pointermove',2,420);
  const [zoomX,zoomY,zoom]=position();
  assert.equal(zoom,1.38);
  assert.ok(Math.abs(zoomX+340*zoom-340)<.001);
  assert.ok(Math.abs(zoomY+80*zoom-80)<.001);
  finger('pointermove',1,330,120);
  finger('pointermove',2,470,120);
  assert.ok(Math.abs(position()[0]-zoomX-50)<.001);
  assert.ok(Math.abs(position()[1]-zoomY-20)<.001);
  finger('pointermove',1,380,120);
  finger('pointermove',2,420,120);
  assert.equal(position()[2],.72);
  const beforeRelease=position();
  finger('pointerup',2,420,120);
  assert.deepEqual(position(),beforeRelease);
  finger('pointermove',1,5000,-5000);
  const [x,y,scale]=position();
  assert.ok(Math.abs(x+333*scale-(667-24))<.001);
  assert.ok(Math.abs(y+90*scale-24)<.001);
  assert.equal(projection.get('--battle-rot'),0);
  finger('pointercancel',1,5000,-5000);
  assert.equal(captures.size,0);
  assert.ok(touch('click',{detail:1}).defaultPrevented);
  finger('pointerdown',1,350);
  finger('pointerup',1,350);
  assert.equal(touch('click',{detail:1}).defaultPrevented,false);
});
