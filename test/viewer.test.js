import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {zipSync,strToU8} from 'fflate';
import {openObject,resizedParts} from '../src/object.js';
const bytes=readFileSync('reference/vanity.object.json');
test('opens a canonical object, snapshot and a multi-entry file locally',()=>{
 const [d]=openObject(bytes),manifest={format:'cabinitron-construction-library',version:1,units:'in',entries:[{definition:d},{definition:d}],dependencies:[]};
 assert.equal(openObject(zipSync({'library.json':strToU8(JSON.stringify(manifest))},{level:0})).length,2);
 assert.deepEqual(openObject(strToU8(JSON.stringify({format:'cabinitron-construction-design',version:1,study:{elements:[{customCabinet:{definition:d}}]}}))),[d]);
 assert.throws(()=>openObject(strToU8('{}')));
});
test('resizing preserves side stock, right edge and original object',()=>{
 const [d]=openObject(bytes);const p=resizedParts(d,{...d,width:40});
 assert.equal(p[1].width,.75);assert.equal(p[1].x,39.25);assert.equal(p[2].width,40);
 assert.equal(d.width,29);assert.equal(d.parts[1].x,28.25);
});
