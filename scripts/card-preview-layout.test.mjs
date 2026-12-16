import test from 'node:test';
import assert from 'node:assert/strict';
import {fitCardPreview,positionKeywordHelp} from '../public/card-preview-layout.js';

test('preview stays within the edges after dragging or viewport shrink',()=>{
  const requested={left:910,top:700,width:680,height:460};
  assert.deepEqual(fitCardPreview(requested,{left:0,top:0,width:1200,height:800}),
    {left:512,top:332,width:680,height:460});
  assert.deepEqual(fitCardPreview(requested,{left:25,top:60,width:375,height:300}),
    {left:33,top:68,width:359,height:284});
});


test('keyword help stays inside a zoomed viewport even when its anchor is beyond the edge',()=>{
  const viewport={left:30,top:60,width:270,height:220};
  const popup=positionKeywordHelp({left:298,top:253,bottom:273},{width:254,height:180},viewport);
  assert.deepEqual(popup,{left:38,top:68,width:254,height:180});
});

test('keyword help opens above a lower anchor and below an upper anchor',()=>{
  const viewport={left:0,top:0,width:420,height:400};
  const size={width:300,height:170};
  assert.equal(positionKeywordHelp({left:200,top:350,bottom:370},size,viewport).top,174);
  assert.equal(positionKeywordHelp({left:200,top:10,bottom:30},size,viewport).top,36);
});
