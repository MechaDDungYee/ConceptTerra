import assert from 'node:assert/strict';
import test from 'node:test';
import {bindBattleBoardControls} from '../public/battle-camera.js';

test('touch rotation continues after capture transfers from a tile to the field',()=>{
  const field=new EventTarget();
  const reset=new EventTarget();
  const projection=new Map();
  let capture=null;
  Object.assign(field,{
    dataset:{},
    clientWidth:667,
    clientHeight:180,
    style:{setProperty:(name,value)=>projection.set(name,parseFloat(value))},
    classList:{add(){},remove(){}},
    setPointerCapture(id){capture=id;},
    hasPointerCapture(id){return capture===id;},
    releasePointerCapture(){capture=null;}
  });
  const resize=bindBattleBoardControls(field,{style:{}},{
    querySelector:()=>reset,querySelectorAll:()=>[]
  },()=>{},true);
  resize({offsetWidth:360,offsetHeight:126});
  const touch=(type,{target,...options}={})=>{
    const event=Object.assign(new Event(type,{cancelable:true}),{
      pointerId:1,pointerType:'touch',button:0,clientX:50,clientY:50,...options
    });
    if(target)Object.defineProperty(event,'target',{value:target});
    field.dispatchEvent(event);
    return event;
  };

  touch('pointerdown');
  touch('pointermove',{clientX:53,clientY:51});
  assert.equal(projection.get('--battle-rot'),0);
  touch('pointermove',{clientX:80,clientY:65});
  assert.equal(capture,1);
  touch('lostpointercapture',{target:{className:'battle-cell'}});
  touch('pointermove',{clientX:150,clientY:85});
  assert.equal(projection.get('--battle-rot'),-60);
  assert.ok(projection.get('--battle-tilt')<16);
  assert.ok(projection.get('--battle-fit')<1);
  touch('pointerup');
  assert.equal(capture,null);
  assert.ok(touch('click',{detail:1}).defaultPrevented);

  touch('pointerdown');
  touch('pointermove',{clientY:0});
  assert.ok(projection.get('--battle-tilt')>30);
  touch('pointercancel');
  reset.dispatchEvent(new Event('click'));
  assert.equal(projection.get('--battle-rot'),0);
  assert.equal(projection.get('--battle-tilt'),27);
});
