import assert from 'node:assert/strict';
import test from 'node:test';
import {bindFileDrop} from '../public/file-drop.js';

function picker({disabled=false}={}){
  const target=Object.assign(new EventTarget(),{matches:()=>false,dataset:{}});
  const input=Object.assign(new EventTarget(),{matches:()=>disabled,files:[],multiple:false});
  const events=[],errors=[];
  for(const name of ['input','change'])input.addEventListener(name,event=>events.push([name,input.files[0]?.name,event.bubbles]));
  bindFileDrop(target,input,message=>errors.push(message));
  function drag(type,files=[],types=['Files']){
    const event=Object.assign(new Event(type,{cancelable:true}),{dataTransfer:{types,files,dropEffect:'none'}});
    target.dispatchEvent(event);
    return event;
  }
  return {target,input,events,errors,drag};
}

test('a single dropped file goes through the existing input and change events',()=>{
  const {target,input,events,drag}=picker();
  const files=[new File(['{}'],'character.json')];
  drag('dragenter');
  drag('dragenter');
  drag('dragleave');
  assert.ok(Object.hasOwn(target.dataset,'fileDragActive'));
  assert.equal(drag('dragover').dataTransfer.dropEffect,'copy');
  assert.equal(drag('drop',files).defaultPrevented,true);
  assert.equal(input.files,files);
  assert.deepEqual(events,[['input','character.json',true],['change','character.json',true]]);
  assert.ok(!Object.hasOwn(target.dataset,'fileDragActive'));
});

test('locked and single-file fields keep their existing selection, while non-file drags pass through',()=>{
  const locked=picker({disabled:true});
  const files=[new File(['{}'],'one.json'),new File(['{}'],'two.json')];
  locked.drag('dragenter');
  assert.ok(!Object.hasOwn(locked.target.dataset,'fileDragActive'));
  assert.equal(locked.drag('dragover').dataTransfer.dropEffect,'none');
  assert.equal(locked.drag('drop',files.slice(0,1)).defaultPrevented,true);
  assert.deepEqual(locked.input.files,[]);
  assert.deepEqual(locked.events,[]);
  const available=picker();
  assert.equal(available.drag('dragover',[],['text/plain']).defaultPrevented,false);
  available.drag('drop',files);
  assert.deepEqual(available.input.files,[]);
  assert.deepEqual(available.events,[]);
  assert.equal(available.errors.length,1);
});
