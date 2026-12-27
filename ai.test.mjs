import {ai} from './ai.mjs'
import assert from 'node:assert/strict'
const env={OPENAI_API_KEY:'fake'},origin='https://owner.example'
function req(task='search',from=origin){return new Request(origin+'/api/ai',{method:'POST',headers:{origin:from,'Content-Type':'application/json'},body:JSON.stringify({task,goal:'Record an EP',bio:'private bio'})})}
assert.equal((await ai(req(),{})).status,503)
assert.equal((await ai(req('email','https://other.example'),env)).status,403)
const lead={url:'https://fund.example/apply',title:'Fund',fit:'Audio',check:'Status',deadline:'2099-06-03'}
const stub=async(_,options)=>{
 assert(!options.body.includes('private bio'))
 let data=JSON.parse(options.body)
 assert.equal(data.store,false)
 return Response.json({status:'completed',output:[{type:'web_search_call',action:{sources:[{url:lead.url}]}},{type:'message',content:[{type:'output_text',text:JSON.stringify(data.tools?{items:[{...lead,deadline:'2000-01-01'},{...lead,url:'https://invented.example'},lead,lead]}:{subject:'A question',body:'Hi team'})}]}]})
}
assert.deepEqual((await (await ai(req(),env,stub)).json()).items.map(x=>x.url),[lead.url])
assert.equal((await (await ai(req('email'),env,stub)).json()).body,'Hi team')
assert.equal((await ai(req(),env,()=>Response.json({}, {status:429}))).status,502)
console.log('AI mocks passed')
