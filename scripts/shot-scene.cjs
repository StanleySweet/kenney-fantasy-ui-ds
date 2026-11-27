// Config: BROWSER_PATH (Chrome/Edge executable), BASE_URL (dev server).
const BASE = process.env.BASE_URL || "http://localhost:5173";
const BROWSER = process.env.BROWSER_PATH || "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const puppeteer=require("puppeteer-core");
(async()=>{
 const b=await puppeteer.launch({executablePath:BROWSER,headless:"new",args:["--force-device-scale-factor=1"]});
 const p=await b.newPage();await p.setViewport({width:1000,height:700,deviceScaleFactor:1});
 await p.goto(BASE + "/?scene",{waitUntil:"networkidle0"});await p.evaluateHandle("document.fonts.ready");
 await new Promise(r=>setTimeout(r,500));
 const el=await p.$("#root > div");await el.screenshot({path:"ours.png"});
 await b.close();console.log("ok");
})().catch(e=>{console.error(e.message);process.exit(1)});
