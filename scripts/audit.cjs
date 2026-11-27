// Config: BROWSER_PATH (Chrome/Edge executable), BASE_URL (dev server).
const BASE = process.env.BASE_URL || "http://localhost:5173";
const BROWSER = process.env.BROWSER_PATH || "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const puppeteer=require("puppeteer-core");
(async()=>{const b=await puppeteer.launch({executablePath:BROWSER,headless:"new"});
const p=await b.newPage();await p.setViewport({width:1000,height:1400});await p.goto(BASE + "/?kitchen",{waitUntil:"networkidle0"});await new Promise(r=>setTimeout(r,600));
const res=await p.evaluate(()=>{
 const fails=[],log=[];const px=v=>parseFloat(v);
 const H={xs:24,sm:28,default:32,lg:40,icon:32,"icon-sm":28},PX={xs:8,sm:12,default:16,lg:20,icon:0,"icon-sm":0};
 const SPACE=[0,4,8,12,16,24],FS=[12,14,15,17,24];
 const chk=(ok,msg)=>{if(!ok)fails.push(msg)};
 const frame=e=>{const s=px(e.style.getPropertyValue("--fui-slice")||0);return s};
 // buttons
 for(const e of document.querySelectorAll(".fui-button")){const r=e.getBoundingClientRect(),c=getComputedStyle(e),v=e.dataset.variant,s=e.dataset.size,tag=`button ${v}/${s}`;
  chk(Math.abs(r.height-H[s])<.5&&v!=="__",`${tag}: height ${r.height} != ${H[s]}`);
  if(s.startsWith("icon"))chk(Math.abs(r.width-H[s])<.5,`${tag}: not square (${r.width}x${r.height})`);
  else if(v!=="link")chk(px(c.paddingLeft)===PX[s]&&px(c.paddingRight)===PX[s],`${tag}: padding ${c.paddingLeft} != ${PX[s]}`);
  chk(e.scrollWidth<=e.clientWidth+.5,`${tag}: content overflows`);
  if(v!=="ghost"&&v!=="link"&&!s.startsWith("icon")){const sl=frame(e);chk(r.height>=2*sl&&r.width>=2*sl,`${tag}: smaller than frame corners (slice ${sl})`);chk(px(c.paddingLeft)>=sl,`${tag}: padding ${c.paddingLeft} < corner ${sl}`)}
  chk(c.marginTop==="0px"&&c.marginLeft==="0px",`${tag}: has margin`)}
 // same-size buttons have identical width across variants
 const w={};for(const e of document.querySelectorAll(".fui-button")){const k=e.dataset.size;if(e.dataset.variant==="link"||k.startsWith("icon")||e.textContent!=="Label")continue;(w[k]??=new Set()).add(Math.round(e.getBoundingClientRect().width*10)/10)}
 for(const [k,s] of Object.entries(w))chk(s.size===1,`button size ${k}: widths differ across variants ${[...s]}`);
 // input/badge/tab/menu/progress/checkbox/switch
 const one=(sel,hh,pp,name)=>{for(const e of document.querySelectorAll(sel)){const r=e.getBoundingClientRect(),c=getComputedStyle(e);chk(Math.abs(r.height-hh)<.5,`${name}: height ${r.height} != ${hh}`);if(pp!=null)chk(px(c.paddingLeft)===pp,`${name}: padding ${c.paddingLeft} != ${pp}`);chk(e.scrollWidth<=e.clientWidth+.5,`${name}: content overflows`)}};
 one(".fui-input",32,16,"input");one(".fui-badge",20,8,"badge");one(".fui-tabs-trigger",28,12,"tab");one(".fui-menu-item",40,20,"menu item");one(".fui-progress",14,null,"progress");one(".fui-checkbox",16,null,"checkbox");one(".fui-switch",20,null,"switch");
 // input and default button align
 const inp=document.querySelector(".fui-input").getBoundingClientRect(),bt=[...document.querySelectorAll(".fui-button")].find(e=>e.textContent==="Beside input").getBoundingClientRect();
 chk(inp.height===bt.height&&inp.top===bt.top,`input ${inp.top}/${inp.height} vs default button ${bt.top}/${bt.height} not aligned`);
 // table
 for(const e of document.querySelectorAll(".fui-table tr")){const h=e.getBoundingClientRect().height;chk(Math.abs(h-32)<=1,`table row height ${h} != 32 (+-1 for the 1px rule)`);for(const c of e.children){const cs=getComputedStyle(c);chk(px(cs.paddingLeft)===16&&px(cs.paddingRight)===16,`table cell padding ${cs.paddingLeft} != 16`)}}
 chk(document.querySelectorAll(".fui-table-frame").length>0,"no table rendered");
 // tier-1 batch
 one(".fui-select-trigger",32,16,"select trigger");one(".fui-tooltip",24,8,"tooltip");one(".fui-item",28,12,"popup item");one(".fui-popup-label",28,12,"popup label");
 chk(document.querySelectorAll(".fui-select-trigger").length&&document.querySelectorAll(".fui-popup").length>=2&&document.querySelectorAll(".fui-tooltip").length&&document.querySelectorAll(".fui-textarea").length&&document.querySelectorAll(".fui-radio").length>=2,"a tier-1 component did not render (popup count "+document.querySelectorAll(".fui-popup").length+")");
 for(const e of document.querySelectorAll(".fui-popup")){const c=getComputedStyle(e);chk(px(c.paddingLeft)===8&&px(c.paddingTop)===8,"popup padding "+c.paddingLeft+" != 8");chk(frame(e)<=px(c.paddingLeft),"popup corner "+frame(e)+" > padding")}
 for(const e of document.querySelectorAll(".fui-textarea")){const c=getComputedStyle(e);chk(px(c.paddingLeft)===16&&px(c.paddingTop)===8,"textarea padding "+c.paddingTop+"/"+c.paddingLeft);chk(px(c.paddingLeft)>=frame(e),"textarea padding < corner")}
 for(const e of document.querySelectorAll(".fui-radio")){const r=e.getBoundingClientRect();chk(r.width===16&&r.height===16,"radio "+r.width+"x"+r.height+" != 16x16")}
 // select trigger matches input
 const stg=document.querySelector(".fui-select-trigger").getBoundingClientRect();chk(stg.height===inp.height,"select trigger height "+stg.height+" != input "+inp.height);
 // tier-1 remainder + game compositions
 for(const e of document.querySelectorAll(".fui-alert,.fui-toast")){const c=getComputedStyle(e);chk(px(c.paddingLeft)===12&&px(c.paddingTop)===12,"alert/toast padding "+c.paddingTop+" != 12");chk(frame(e)<=px(c.paddingLeft),"alert/toast corner "+frame(e)+" > padding")}
 chk(document.querySelectorAll(".fui-alert").length>=2&&document.querySelectorAll(".fui-toast").length>=1,"alert/toast not rendered (alerts "+document.querySelectorAll(".fui-alert").length+", toasts "+document.querySelectorAll(".fui-toast").length+")");
 for(const e of document.querySelectorAll(".fui-toast")){chk(e.getBoundingClientRect().width<=320,"toast wider than 320")}
 {const av={sm:28,default:32,lg:40};for(const e of document.querySelectorAll(".fui-avatar")){const r=e.getBoundingClientRect(),s=e.dataset.size;chk(r.width===av[s]&&r.height===av[s],"avatar "+s+" is "+r.width+"x"+r.height+" != "+av[s]);chk(r.height>=2*frame(e),"avatar smaller than its frame corners")}}
 {const sp={sm:12,default:16,lg:24};for(const e of document.querySelectorAll(".fui-spinner")){const w=e.offsetWidth,h=e.offsetHeight,s=e.dataset.size;chk(w===sp[s]&&h===sp[s],"spinner "+s+" is "+w+"x"+h+" != "+sp[s])}}
 for(const e of document.querySelectorAll(".fui-skeleton")){chk(Math.round(e.getBoundingClientRect().height)===16,"skeleton height "+e.getBoundingClientRect().height+" != 16")}
 for(const e of document.querySelectorAll(".fui-field")){const c=getComputedStyle(e);chk(px(c.rowGap)===8,"field gap "+c.rowGap+" != 8");const l=e.querySelector("label"),i=e.querySelector("input");chk(l&&i&&l.htmlFor===i.id&&i.getAttribute("aria-invalid")==="true"&&(i.getAttribute("aria-describedby")||"").split(" ").length===2,"field a11y wiring (label for/id, aria-invalid, aria-describedby x2)")}
 chk(document.querySelectorAll(".fui-quest,.fui-inventory,.fui-banner").length===3,"game compositions missing");
 for(const e of document.querySelectorAll(".fui-quest,.fui-inventory")){const c=getComputedStyle(e);chk(px(c.paddingTop)===24&&px(c.paddingLeft)===24,e.className.split(" ")[2]+" padding "+c.paddingTop+"/"+c.paddingLeft+" != 24")}
 for(const e of document.querySelectorAll(".fui-banner")){const c=getComputedStyle(e);chk(px(c.paddingTop)===12&&px(c.columnGap)===24,"banner padding/gap "+c.paddingTop+"/"+c.columnGap+" off tokens")}
 // containers
 for(const e of document.querySelectorAll(".fui-card,.fui-dialog")){const c=getComputedStyle(e);chk(px(c.paddingTop)===24&&px(c.paddingLeft)===24,`${e.className.split(" ")[1]}: padding ${c.paddingTop} != 24`);chk(SPACE.includes(px(c.rowGap)),`${e.className.split(" ")[1]}: gap ${c.rowGap} off scale`);chk(frame(e)<=px(c.paddingLeft),`${e.className.split(" ")[1]}: corner ${frame(e)} > padding`)}
 for(const e of document.querySelectorAll("*")){const c=getComputedStyle(e);if(["flex","grid","inline-flex"].includes(c.display)){for(const g of [c.rowGap,c.columnGap]){if(g!=="normal")chk(SPACE.includes(px(g)),`gap ${g} off scale on <${e.tagName.toLowerCase()} class="${e.className}">`)}}}
 // type scale: every element that directly holds text
 const seen=new Set();for(const e of document.querySelectorAll("#root *")){if(e.closest("select"))continue;if(![...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim()))continue;const f=px(getComputedStyle(e).fontSize);seen.add(f);chk(FS.includes(f),`font-size ${f}px off scale on "${e.textContent.trim().slice(0,20)}"`)}
 log.push("font sizes used: "+[...seen].sort((a,b)=>a-b).join(","));
 return {fails,log,n:document.querySelectorAll(".fui-frame").length}});
console.log(res.log.join("\n"),"| frames checked:",res.n);
if(res.fails.length){console.log("FAIL ("+res.fails.length+"):\n"+[...new Set(res.fails)].join("\n"));process.exitCode=1}else console.log("ALL CHECKS PASS");
await b.close()})();
