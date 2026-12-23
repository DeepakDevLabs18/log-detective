import assert from 'node:assert/strict'
import fs from 'node:fs'
function load(name){
 const source=fs.readFileSync(new URL('./tool.js',import.meta.url),'utf8')
 return Function(source+';return tool')()
}
async function sample(name){
 const t=load(name)
 return t.run(t.sample,[],[])
}
const log=await sample('log-detective')
assert.equal(log.requestSpansMs['77'],10000)
assert.equal(log.timeline[0].level,'INFO')
assert.deepEqual(load('log-detective').run('bad timestamp').unparsedLines,[1])
console.log('log-detective tests passed')
