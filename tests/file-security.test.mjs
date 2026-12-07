import {test} from 'node:test'
import assert from 'node:assert/strict'
import {checkFile} from '../src/file-security.mjs'
const pdf = data => new Blob(['%PDF-1.7\n',data,'\n%%EOF\n'],{type:'application/pdf'})
test('accepts PDF markers and a one pixel PNG',async()=>{
  await checkFile(pdf('demo'))
  await checkFile(new Blob([Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=','base64')],{type:'image/png'}))
})
test('rejects MIME spoofing, active PDF names, empty and oversized files',async()=>{
  for (const file of [pdf('/Java#53cript'),pdf('/Launch'),new Blob(['<svg/>'],{type:'image/jpeg'}),new Blob([]),pdf('x'.repeat(5242880))]) await assert.rejects(checkFile(file))
  await assert.rejects(checkFile(pdf('demo'),'image/png'))
})
