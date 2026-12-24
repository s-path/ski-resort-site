(async(all)=>{
const norm=s=>s.normalize("NFKC").replace(/(\d),(?=\d{3})/g,"$1").replace(/\s+/g," ");
const txt=d=>{d.querySelectorAll("style").forEach(e=>e.remove());return (d.body?d.body.textContent:"")+" "+[...d.querySelectorAll("[alt],[title]")].map(e=>(e.getAttribute("alt")||"")+" "+(e.getAttribute("title")||"")).join(" ")};
const h=location.host,b=h.replace(/^www\./,"");const L=Object.entries(all).filter(([k])=>k.replace(/^www\./,"")===b).flatMap(([,v])=>v);
const by={};L.forEach(x=>(by[x.u]??=[]).push(x));const res=[];
await Promise.all(Object.entries(by).map(async([u,cl])=>{let t="",e="",nm=new URL(u);const same=decodeURI(location.pathname+location.search)===decodeURI(nm.pathname+nm.search);
try{const r=await fetch(location.origin+nm.pathname+nm.search,{signal:AbortSignal.timeout(12000)});e=r.ok?"":"HTTP"+r.status;if(r.redirected)e+=" →"+r.url;const a=await r.arrayBuffer();const head=new TextDecoder("latin1").decode(a.slice(0,3000));const cs=(head.match(/charset=["']?([\w-]+)/i)||[])[1]||"utf-8";t=txt(new DOMParser().parseFromString(new TextDecoder(cs).decode(a),"text/html"))}catch(x){e="ERR "+x.message}
if(same)t+=" "+document.body.innerText;const raw=t.length;t=norm(t);const sq=t.replace(/[\s・（）()「」]/g,"");
const has=k=>{if(k[0]==="#"){const n=norm(k.slice(1)).replace(/[\s・（）()「」]/g,"");return sq.toLowerCase().includes(n.toLowerCase())}
let m=k.match(/^(\d+)\/(\d+)$/);if(m)return new RegExp("(^|\\D)0?"+m[1]+"\\s*[/月.\\-]\\s*0?"+m[2]+"(\\D|$)").test(t);
m=k.match(/^(\d+):(\d\d)$/);if(m)return new RegExp("(^|\\D)0?"+m[1]+"\\s*[:時]\\s*"+m[2]+"(\\D|$)").test(t)||(m[2]==="00"&&new RegExp("(^|\\D)"+m[1]+"\\s*時").test(t))||(+m[1]>12&&new RegExp("(^|\\D)0?"+(m[1]-12)+"\\s*[:時]\\s*"+m[2]).test(t));
return new RegExp("(^|[^\\d])"+k.replace(".","\\.")+"(?!\\d)").test(t)};
cl.forEach(c=>{const miss=c.t.filter(k=>!has(k));if(miss.length||e)res.push((nm.pathname+nm.search).slice(0,60)+" "+raw+(e?" "+e.slice(0,90):"")+" | "+c.k+" | "+miss.length+"/"+c.t.length+" "+miss.slice(0,40).join(" "))})}));
return L.length+"件 NG"+res.length+"\n"+res.join("\n")})
