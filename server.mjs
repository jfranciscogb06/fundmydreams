import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {ai} from './ai.mjs'
const port=Number(process.env.PORT||8000)
const files=['index.html','pdf.min.mjs','pdf.worker.min.mjs','LICENSE.pdfjs']
createServer(async(req,res)=>{
 try{
 if(!['localhost:'+port,'127.0.0.1:'+port].includes(req.headers.host))return res.writeHead(403).end()
 const url=new URL(req.url,'http://'+req.headers.host)
 if(url.pathname==='/api/ai'&&req.method==='POST'){
 let body=''
 req.setEncoding('utf8')
 for await(const part of req){body+=part;if(body.length>6000)return res.writeHead(413).end()}
 const result=await ai(new Request(url,{method:'POST',headers:req.headers,body}),process.env)
 res.writeHead(result.status,Object.fromEntries(result.headers));res.end(await result.text());return
 }
 const file=url.pathname.slice(1)||'index.html'
 if(!files.includes(file)||req.method!=='GET')return res.writeHead(404).end()
 const content=await readFile(new URL(file,import.meta.url))
 res.writeHead(200,{'Content-Type':file.endsWith('.mjs')?'text/javascript':file==='index.html'?'text/html; charset=utf-8':'text/plain'});res.end(content)
 }catch{res.writeHead(500).end()}
}).listen(port,'127.0.0.1',()=>console.log('http://127.0.0.1:'+port))
