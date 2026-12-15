import http from "node:http";import fs from "node:fs";import path from "node:path";import {fileURLToPath} from "node:url";
import {stats,localAsk,contradictions,timeline,handoff,buildSavantPrompt} from "./lib/memory.mjs";
import {savantConfigured,savantAsk} from "./lib/savant.mjs";
const root=path.dirname(fileURLToPath(import.meta.url));
let entries=JSON.parse(fs.readFileSync(path.join(root,"data/seed.json"),"utf8"));
const send=(res,code,body,type="application/json")=>{res.writeHead(code,{"Content-Type":type});res.end(type==="application/json"?JSON.stringify(body):body);};
const body=req=>new Promise(r=>{let d="";req.on("data",c=>d+=c);req.on("end",()=>{try{r(JSON.parse(d||"{}"))}catch{r({})}});});
async function answer(task,local){
  if(savantConfigured()){try{return{answer:await savantAsk(buildSavantPrompt(entries,task)),engine:"subq-savant-1.4 (live, whole history one request)"};}catch(e){return{...local,warning:String(e.message)};}}
  return local;
}
const handler=async(req,res)=>{
  const u=new URL(req.url,"http://x");
  try{
    if(u.pathname==="/")return send(res,200,fs.readFileSync(path.join(root,"public/index.html"),"utf8"),"text/html");
    if(u.pathname==="/api/stats")return send(res,200,{...stats(entries),savant:savantConfigured()?"live":"demo — set SUBQ_API_KEY"});
    if(u.pathname==="/api/timeline")return send(res,200,timeline(entries));
    if(u.pathname==="/api/contradictions")return send(res,200,await answer("List every contradiction or superseded decision with citations.",{items:contradictions(entries),engine:"local-demo"}));
    if(u.pathname==="/api/handoff")return send(res,200,await answer("Write a handoff brief: open commitments, current decisions, risks, with citations.",handoff(entries)));
    if(u.pathname==="/api/ask"&&req.method==="POST"){const{q}=await body(req);if(!q)return send(res,400,{error:"q required"});
      return send(res,200,await answer(q,localAsk(entries,q)));}
    if(u.pathname==="/api/ingest"&&req.method==="POST"){const{text,kind="fact",actor="user"}=await body(req);
      if(!text)return send(res,400,{error:"text required"});
      const e={id:"m"+String(entries.length+1).padStart(3,"0"),ts:new Date().toISOString().slice(0,10),kind,actor,text};
      entries.push(e);return send(res,201,e);}
    return send(res,404,{error:"not found"});
  }catch(e){return send(res,500,{error:String(e.message)});}
};
const server=http.createServer(handler);
const port=process.env.PORT||4173;
if(import.meta.url===`file://${process.argv[1]}`)server.listen(port,()=>console.log(`RecallOS http://localhost:${port}`));
export default handler;
