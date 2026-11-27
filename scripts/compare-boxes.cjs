const {PNG}=require("pngjs"),fs=require("fs");
function boxes(file){const p=PNG.sync.read(fs.readFileSync(file));const W=p.width,H=p.height;
 const px=(x,y)=>{const i=(y*W+x)*4;return [p.data[i],p.data[i+1],p.data[i+2]]};
 const bright=new Uint8Array(W*H);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const [r,g,b]=px(x,y);if(Math.max(r,g,b)>150)bright[y*W+x]=1}
 const lab=new Int32Array(W*H);let n=0;const out=[];const D=7;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(lab[y*W+x]||!bright[y*W+x])continue;n++;const st=[[x,y]];lab[y*W+x]=n;let b=[x,y,x,y];
  while(st.length){const [cx,cy]=st.pop();b=[Math.min(b[0],cx),Math.min(b[1],cy),Math.max(b[2],cx),Math.max(b[3],cy)];
   for(let dy=-3;dy<=3;dy++)for(let dx=-D;dx<=D;dx++){const xx=cx+dx,yy=cy+dy;if(xx>=0&&yy>=0&&xx<W&&yy<H&&bright[yy*W+xx]&&!lab[yy*W+xx]){lab[yy*W+xx]=n;st.push([xx,yy])}}}
  out.push(b)}
 return {W,H,out:out.filter(b=>b[2]-b[0]>6&&b[1]<480).sort((a,b)=>a[1]-b[1]||a[0]-b[0])}}
const a=boxes(process.argv[2]),b=boxes(process.argv[3]);
console.log("sample",a.W,a.H,"ours",b.W,b.H);
const f=o=>o.join(",")+" w"+(o[2]-o[0]+1)+" h"+(o[3]-o[1]+1);
for(let i=0;i<Math.max(a.out.length,b.out.length);i++)console.log((a.out[i]?f(a.out[i]):"-").padEnd(28),"|",b.out[i]?f(b.out[i]):"-");
