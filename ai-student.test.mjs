import assert from 'node:assert/strict'
import {ai} from './ai.mjs'
const url='https://career.vt.edu/resources/ut-prosim-fund/'
const req=task=>new Request('http://localhost/api/ai',{method:'POST',headers:{origin:'http://localhost','content-type':'application/json'},body:JSON.stringify({task,campus:'Virginia Tech',cat:'Internships',goal:'Take an unpaid internship',bio:'never pass this'})})
assert.equal((await ai(req('search'),{})).status,503)
for(const task of ['search','email']){
 const response=await ai(req(task),{OPENAI_API_KEY:'mock'},async(_,opts)=>{
 const b=JSON.parse(opts.body)
 assert.equal(JSON.parse(b.input).campus,'Virginia Tech')
 assert(!b.input.includes('never pass this'))
 assert(b.instructions.includes('college student'))
 const item={url,title:'Ut Prosim',fit:'Internship',check:'Check enrollment',deadline:'rolling'}
 const result=task==='search'?{items:[item,{...item,url:'https://example.org/'}]}:{subject:'Internship',body:'Can I apply?'}
 return Response.json({status:'completed',output:[{type:'web_search_call',action:{sources:[{url}]}},{content:[{type:'output_text',text:JSON.stringify(result)}]}]})
 })
 assert.equal(response.status,200)
 const result=await response.json()
 if(task==='search')assert.deepEqual(result.items.map(x=>x.url),[url])
 else assert.equal(result.body,'Can I apply?')
}
console.log('AI mock checks passed')