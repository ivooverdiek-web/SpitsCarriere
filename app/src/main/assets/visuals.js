
/* 0.4 presentation layer. World geometry and simulation remain unchanged.
 * All visual randomness is deterministic and does not consume gameplay RNG. */
'use strict';
const VCOLORS=['#f0e2c6','#b1c6ce','#d3c3a2','#678593','#e7b958','#546c77','#1e3845'];
let vCache=null;
function vHash(a,b){let n=Math.imul((a+17)|0,374761393)^Math.imul((b+51)|0,668265263);n=Math.imul(n^(n>>>13),1274126177);return ((n^(n>>>16))>>>0)/4294967296}
function vPoly(g,p,fill,stroke,width=1){g.beginPath();p.forEach((v,i)=>i?g.lineTo(v.x,v.y):g.moveTo(v.x,v.y));g.closePath();if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=width;g.stroke()}}
function vLine(g,p,c,w=1){g.beginPath();p.forEach((v,i)=>i?g.lineTo(v.x,v.y):g.moveTo(v.x,v.y));g.strokeStyle=c;g.lineWidth=w;g.stroke()}
function vRect(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
function vEllipse(g,x,y,rx,ry,c){g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fillStyle=c;g.fill()}
function vShade(c,n){if(!/^#[a-fA-F0-9]{6}$/.test(c))return c;let a=[1,3,5].map(i=>clamp(parseInt(c.slice(i,i+2),16)+n,0,255));return '#'+a.map(i=>Math.round(i).toString(16).padStart(2,'0')).join('')}
function vNight(){return !!M&&((S.round+S.club+M.oi)%3===0)}
function vProject(x,y,z=0){let s=.76+(y-48)/286*.28;return {x:180+(x-180)*s,y:94+(y-48)*.805-z*(.76+(y-48)/286*.23)}}
function vInverse(x,y){let wy=48+(y-94)/.805;return {x:180+(x-180)/(.76+(wy-48)/286*.28),y:wy}}
function vGround(x,y){return vProject(x,y)}
function vWorldLine(g,pts,c='#d8ead2',w=1.35){vLine(g,pts.map(p=>vGround(p[0],p[1])),c,w)}
function vWorldRect(g,x,y,w,h,c){vWorldLine(g,[[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]],c)}
function vCrowd(g,w,h,col,night,t=0){let sky=g.createLinearGradient(0,0,0,h);sky.addColorStop(0,night?'#102638':'#355c72');sky.addColorStop(1,night?'#273841':'#718f97');g.fillStyle=sky;g.fillRect(0,0,w,h);let rows=Math.max(2,Math.floor((h-14)/9));for(let r=0;r<rows;r++){let y=6+r*9;vRect(g,0,y,w,8,r%2?'#3c4e59':'#465b65');vRect(g,0,y+7,w,1,'#21333a');for(let x=2;x<w;x+=5){let q=vHash(x,r),body=q>.65?col:VCOLORS[Math.floor(vHash(x+4,r+12)*VCOLORS.length)];if(q<.09)continue;let dy=vHash(x+2,r)*1.8;vRect(g,x+1,y+dy,2.1,2.2,'#d7ad8b');vRect(g,x,y+2+dy,4.2,3.8,body);if(q>.89)vRect(g,x-1,y+1+dy,1.5,3.3,body)}}
vRect(g,0,h-11,w,3,'#9badae');vRect(g,0,h-8,w,8,'#1b3338');let slogans=['FOOTBALL','MATCHDAY','SPITS','NEDERLAND'];for(let x=0,j=0;x<w;x+=63,j++){let c=j%3===0?'#b9d1c7':j%3===1?'#e4c776':'#d7e3e1';vRect(g,x+1,h-7,60,5.5,c);g.fillStyle='#21363b';g.font='bold 4.3px monospace';g.textAlign='center';g.fillText(slogans[j%4],x+31,h-2.7)}}
function vFlag(g,x,y,col,t){vLine(g,[{x,y:y+14},{x,y:y-3}],'#b3c0c2',.7);let s=Math.sin(t*.006+x)*2;vPoly(g,[{x,y:y-3},{x:x+14,y:y-4+s},{x:x+12,y:y+4+s},{x,y:y+4}],col,'#182a34',.4)}
function vLights(g,w,h,night){for(let x of [18,w-19]){vRect(g,x-1.6,4,3.2,h-7,'#91a6ac');vRect(g,x-11,4,22,9,'#334a56');for(let i=0;i<5;i++)vRect(g,x-9+i*4,5.5,3,6,night?'#fff5c3':'#d9e4dc');if(night){let a=g.createRadialGradient(x,8,2,x,8,27);a.addColorStop(0,'#fff0b34d');a.addColorStop(1,'#fff0b300');g.fillStyle=a;g.fillRect(x-28,0,56,36)}}}
function vPitchBase(g){let night=vNight(),col=kit(S.club);vCrowd(g,W,66,col,night);vLights(g,W,60,night);let a=g.createLinearGradient(0,66,0,PH);a.addColorStop(0,night?'#255b3b':'#397f46');a.addColorStop(1,night?'#347b48':'#4a9253');g.fillStyle=a;g.fillRect(0,66,W,PH-66);for(let y=16,j=0;y<360;y+=38,j++){let y1=vGround(0,y).y,y2=vGround(0,y+38).y;vRect(g,0,Math.max(66,y1),W,Math.max(0,y2-Math.max(66,y1)),j%2?'#09291b18':'#e4f7bd09')}
for(let i=0;i<2100;i++){let x=vHash(i,4)*W,y=66+vHash(i,5)*(PH-66);vRect(g,x,y,vHash(i,7)>.8?1.4:.6,.55,vHash(i,8)>.45?'#e1f4b51c':'#092d1b25')}
let c='#d4e6cc';vWorldRect(g,12,48,336,286,c);vWorldRect(g,63,48,234,201,c);vWorldRect(g,123,48,114,70,c);let spot=vGround(180,185);vEllipse(g,spot.x,spot.y,1.7,1.15,c);let arc=[];for(let i=0;i<=30;i++){let a=Math.PI*i/30;arc.push([180+45*Math.cos(a),249+20*Math.sin(a)])}vWorldLine(g,arc,c,1.2);
let L=vGround(GOAL.left,48),R=vGround(GOAL.right,48),BL=vGround(GOAL.left,29),BR=vGround(GOAL.right,29);
vPoly(g,[L,R,{x:BR.x+9,y:BR.y+6},{x:BL.x+9,y:BL.y+6}],'#152e2860');
}
function vBg(g){let key=[S.club,M?.oi,S.round,vNight()].join('/');if(!vCache||vCache.key!==key){let c=document.createElement('canvas');c.width=W*2;c.height=PH*2;let b=c.getContext('2d');b.scale(2,2);vPitchBase(b);vCache={key,c}}g.drawImage(vCache.c,0,0,W,PH)}
function vGoalGeometry(){let l=vProject(GOAL.left,48),r=vProject(GOAL.right,48),lt=vProject(GOAL.left,48,GOAL.height),rt=vProject(GOAL.right,48,GOAL.height),bl=vProject(GOAL.left,27),br=vProject(GOAL.right,27),blt=vProject(GOAL.left,27,GOAL.height*.76),brt=vProject(GOAL.right,27,GOAL.height*.76);return {l,r,lt,rt,bl,br,blt,brt}}
function vLerp(a,b,k){return {x:a.x+(b.x-a.x)*k,y:a.y+(b.y-a.y)*k}}
function vGoalNet(g,impact=0){let q=vGoalGeometry(),{l,r,lt,rt,bl,br,blt,brt}=q;
vPoly(g,[lt,rt,brt,blt],'#d3e2e33a');vPoly(g,[blt,brt,br,bl],'#d0e7e733');vPoly(g,[l,lt,blt,bl],'#b0c9d22e');vPoly(g,[r,rt,brt,br],'#b0c9d22e');
let c='#c8e5e3a8';for(let i=0;i<=12;i++){let k=i/12,a=vLerp(blt,brt,k),b=vLerp(bl,br,k),f=vLerp(lt,rt,k),bow=Math.sin(k*Math.PI)*impact*5;vLine(g,[f,{x:a.x,y:a.y-bow*.35},{x:(a.x+b.x)/2+bow*.35,y:(a.y+b.y)/2-bow},{x:b.x,y:b.y}],c,.65)}
for(let i=0;i<=5;i++){let k=i/5,a=vLerp(blt,bl,k),b=vLerp(brt,br,k);g.beginPath();g.moveTo(a.x,a.y);g.quadraticCurveTo(180,a.y-impact*5,b.x,b.y);g.strokeStyle=c;g.lineWidth=.55;g.stroke();vLine(g,[vLerp(lt,l,k),a],c,.55);vLine(g,[vLerp(rt,r,k),b],c,.55)}
for(let i=0;i<=5;i++){let k=i/5;vLine(g,[vLerp(lt,blt,k),vLerp(rt,brt,k)],c,.55)}
vLine(g,[bl,blt,brt,br],'#e1e7dbb8',1.2)}
function vGoalFrame(g){let {l,r,lt,rt}=vGoalGeometry();vLine(g,[{x:l.x+1.4,y:l.y+1.4},{x:lt.x+1.4,y:lt.y+1.4},{x:rt.x+1.4,y:rt.y+1.4},{x:r.x+1.4,y:r.y+1.4}],'#1b352f8c',3.3);vLine(g,[l,lt,rt,r],'#f4f4e4',2.5);vEllipse(g,l.x,l.y,2.1,1.4,'#e1e8dc');vEllipse(g,r.x,r.y,2.1,1.4,'#e1e8dc')}
function vKitInfo(i){let col=kit(i);return {col,shorts:['#bc382f','#cb333b','#b93629','#c23c4b'].includes(col)?'#eef0dc':'#263943',stripe:i===1||i===7||i===12||i===15}}
function vTeamColours(){let home=vKitInfo(S.club),away=vKitInfo(M.oi);function rgb(c){return [1,3,5].map(i=>parseInt(c.slice(i,i+2),16))}let a=rgb(home.col),b=rgb(away.col),dist=Math.hypot(...a.map((v,i)=>v-b[i]));if(dist<115){away={col:Math.max(...a)>180&&Math.min(...a)>120?'#263f70':'#f1e8ca',shorts:'#263b4a',stripe:false}}return [home,away]}
function vLimb(g,x,y,x2,y2,c,w){vLine(g,[{x,y},{x:x2,y:y2}],'#142b32',w+1.6);vLine(g,[{x,y},{x:x2,y:y2}],c,w)}
function vPlayer(g,x,y,info,num,scale,phase,pose='idle',dir=1,selected=false,dive=0,id=0){let c=info.col,short=info.shorts||'#23363e',skin=['#d7a47d','#bf875b','#80533d','#e3b795'][Math.abs(id)%4],hair=['#3c322b','#201f20','#654730','#92724a'][Math.abs(id)%4],s=scale;
vEllipse(g,x+3*s,y+3*s,9.3*s,4.2*s,'#102b2180');if(selected){g.strokeStyle='#ffdc78';g.lineWidth=1.4;g.beginPath();g.ellipse(x,y+1,11*s,5.7*s,0,0,7);g.stroke();vPoly(g,[{x:x-5*s,y:y-32*s},{x:x+5*s,y:y-32*s},{x,y:y-25*s}],'#ffe391','#253b2d',.5)}
g.save();g.translate(x,y);g.scale(s,s);
if(pose==='dive'){g.translate(dive*3,-6);g.rotate(dive*1.12)}
if(pose==='header')g.translate(0,-Math.abs(Math.sin(phase))*6);
let walk=pose==='run'?Math.sin(phase)*4:pose==='kick'?Math.sin(phase)*5:0;
let left=-4,right=4,ly=-1+walk,ry=-1-walk;if(pose==='kick'){right=9*dir;ry=-8-Math.abs(walk)}if(pose==='dive'){left=-9;right=9;ly=1;ry=1}
vLimb(g,-4,-7,left,ly-3,skin,3.6);vLimb(g,4,-7,right,ry-3,skin,3.6);
vRect(g,left-2,ly-4,4,4,vShade(c,-16));vRect(g,right-2,ry-4,4,4,vShade(c,-16));vRect(g,left-3,ly-1,6,2.7,'#15272c');vRect(g,right-3,ry-1,6,2.7,'#15272c');
vPoly(g,[{x:-7,y:-12},{x:7,y:-12},{x:6,y:-6},{x:1,y:-6},{x:0,y:-9},{x:-1,y:-6},{x:-6,y:-6}],short,'#263738',.7);
let arm=pose==='celebrate'? -21:pose==='dive'?-17:pose==='kick'?-10: -10;
let lx=pose==='dive'?-19:pose==='celebrate'?-14:-10,rx=pose==='dive'?19:pose==='celebrate'?14:10;
vLimb(g,-6,-20,lx,arm+(pose==='run'?walk*.7:0),skin,3.8);vLimb(g,6,-20,rx,arm-(pose==='run'?walk*.7:0),skin,3.8);
if(num==='1'){vRect(g,lx-2,arm-2,4,4,'#e8f4ed');vRect(g,rx-2,arm-2,4,4,'#e8f4ed')}
vPoly(g,[{x:-5,y:-23},{x:-9,y:-20},{x:-8,y:-16},{x:-6,y:-17},{x:-6,y:-11},{x:6,y:-11},{x:6,y:-17},{x:8,y:-16},{x:9,y:-20},{x:5,y:-23}],c,'#1e2d32',.9);
vRect(g,-5,-22,2,10,vShade(c,28));vRect(g,4,-21,2,10,vShade(c,-26));if(info.stripe){vRect(g,-1.7,-22,3.4,11,'#e9e9dc');vRect(g,-1,-21,2,9,'#f1ece2')}vRect(g,-2,-23,4,1.5,'#e1d7bc');
vRect(g,-4,-30,8,8,skin);vRect(g,-4,-30,8,2.6,hair);vRect(g,-4,-27.5,1.5,3,hair);vRect(g,2.8,-27.5,1.4,3,vShade(skin,-23));vRect(g,-1,-25,2.2,1, vShade(skin,18));if(num){g.fillStyle='#fff';g.strokeStyle='#25343b';g.lineWidth=.9;g.font='bold 6.7px monospace';g.textAlign='center';g.strokeText(num,0,-15);g.fillText(num,0,-15)}
g.restore()}
function vBall(g,x,y,r,t){let glow=g.createRadialGradient(x-r*.3,y-r*.4,.5,x,y,r);glow.addColorStop(0,'#fffdf0');glow.addColorStop(.65,'#e3e9df');glow.addColorStop(1,'#889e9a');g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=glow;g.fill();g.strokeStyle='#283b38';g.lineWidth=.6;g.stroke();g.save();g.translate(x,y);g.rotate(t*.009);let a=[];for(let j=0;j<5;j++){let q=j*Math.PI*2/5;a.push({x:Math.cos(q)*r*.38,y:Math.sin(q)*r*.38})}vPoly(g,a,'#293a3d');for(let j=0;j<5;j++){let q=j*Math.PI*2/5;vLine(g,[a[j],{x:Math.cos(q)*r*.85,y:Math.sin(q)*r*.85}],'#6c7b77',.35)}g.restore()}
function vBanner(g,h,t){let label=h.banner;if(!label)return;let k=clamp((t-(h.outcomeStart||t))/160,0,1),y=PH*.64;g.save();g.globalAlpha=.88+.12*k;let win=label==='GOAL!';let grad=g.createLinearGradient(36,y,324,y);grad.addColorStop(0,'#152d3600');grad.addColorStop(.12,win?'#143d2b':'#25343f');grad.addColorStop(.88,win?'#143d2b':'#25343f');grad.addColorStop(1,'#152d3600');vRect(g,28,y,304,42,grad);vLine(g,[{x:63,y:y+1},{x:297,y:y+1}],win?'#b8ed92':'#cad5d6',1.3);g.font='900 22px system-ui,sans-serif';g.textAlign='center';g.fillStyle=win?'#e2ffd3':'#f1f3e8';g.fillText(label,180,y+28);g.restore()}
function vDrawHighlight(h,t=performance.now(),b=h.ball){let cv=$('#pitch');if(!cv)return;let g=cv.getContext('2d');g.setTransform(cv.width/W,0,0,cv.height/PH,0,0);g.clearRect(0,0,W,PH);let zoom=h.phase==='flight'?1+Math.min(.045,Math.max(0,t-(h.visualKickStart||t))*.00009):1;g.save();g.translate(180,100);g.scale(zoom,zoom);g.translate(-180,-100);vBg(g);
for(let i=0;i<4;i++)vFlag(g,43+i*86,18,kit(S.club),t);
let cs=vTeamColours();vGoalNet(g,h.netImpact||0);
let arr=[{x:h.x,y:h.y+13,info:cs[0],num:h.autoActor?'11':'19',mine:!h.autoActor,kicker:true,id:h.autoActor?11:19},{x:h.mate.x,y:h.mate.y,info:cs[0],num:h.autoActor?'19':'11',mine:!!h.autoActor,id:h.autoActor?19:11},...h.defs.map((d,i)=>({x:d.x,y:d.y,info:cs[1],num:String(4+i),block:d.block,id:4+i})),{x:h.keeper.x,y:h.keeper.y,info:{col:'#e8b34e',shorts:'#344253'},num:'1',dive:h.keeper.dive,id:1}];
let p=vProject(b.x,b.y,b.z||0),ground=vGround(b.x,b.y);vEllipse(g,ground.x,ground.y,4.7,2.1,'#122c2180');if(h.trail&&h.phase==='flight'){let points=h.trail.map(q=>vProject(q.x,q.y,q.z));if(points.length>1){vLine(g,points,'#fff7c245',2.4);vLine(g,points,'#fff9d991',.9)}}
if(h.phase==='arrival'&&h.type.moving){g.setLineDash([3,5]);vLine(g,[p,vGround(h.x,h.y)],'#f5efc2aa',1.25);g.setLineDash([])}
let behind=b.y<GOAL.line&&b.x>GOAL.left&&b.x<GOAL.right;if(behind)vBall(g,p.x,p.y,4.4,t);arr.sort((a,b)=>a.y-b.y).forEach(e=>{let q=vGround(e.x,e.y),scale=clamp(.8+(e.y-48)/286*.42,.79,1.23),pose='idle',phase=t/100;if((e.mine||e.kicker)&&h.banner==='GOAL!')pose='celebrate';else if(e.kicker&&h.phase==='flight'&&t-(h.visualKickStart||t)<250){pose=h.type.header?'header':'kick';phase=(t-(h.visualKickStart||t))/75}else if(e.num==='1'&&Math.abs(e.dive||0)>.16)pose='dive';else if(e.block)pose='kick';else if(h.phase==='flight'&&!e.mine)pose='run';vPlayer(g,q.x,q.y,e.info,e.num,scale,phase,pose,e.x<180?1:-1,e.mine,e.dive||0,e.id)});
vGoalFrame(g);if(!behind)vBall(g,p.x,p.y,clamp(4.5+(b.y-48)/286*1.25+(b.z||0)*.02,4,6.3),t);
if(h.phase==='aim'){if(h.intent==='pass'){let target=vGround(h.mate.x,h.mate.y);g.strokeStyle='#88eddb';g.lineWidth=1.6;g.beginPath();g.ellipse(target.x,target.y+4,10,5,0,0,7);g.stroke();g.fillStyle='#ddffed';g.font='bold 9px system-ui';g.textAlign='center';g.fillText('PASS',target.x,target.y-29)}let dx=h.drag?h.origin.x-h.drag.x:0,dy=h.drag?h.origin.y-h.drag.y:0,l=Math.hypot(dx,dy);g.strokeStyle='#ffdf86';g.lineWidth=1.5;g.beginPath();g.arc(p.x,p.y,10,0,7);g.stroke();if(l>0){let power=clamp(l/112,0,1),len=dy<-.01?clamp((h.y-GOAL.line)*l/-dy,65,420):65+power*145,q=vGround(h.x+dx/l*len,h.y+dy/l*len);g.setLineDash([5,4]);vLine(g,[ground,q],'#172e3280',3);vLine(g,[ground,q],'#fff4bf',1.7);g.setLineDash([]);vEllipse(g,q.x,q.y,2.7,2.7,'#ffe286');let meter=$('#shotmeter i');if(meter)meter.style.width=power*100+'%'}}
g.restore();let grad=g.createLinearGradient(0,PH-32,0,PH);grad.addColorStop(0,'#101c2400');grad.addColorStop(1,'#10251f44');g.fillStyle=grad;g.fillRect(0,PH-32,W,32);vBanner(g,h,t)}
/* Touch input uses the exact inverse of the static aiming camera. Contact screen stays in logical coordinates. */
point=function(ev,cv){let r=cv.getBoundingClientRect();if(cv.id!=='pitch')return {x:(ev.clientX-r.left)*cv.width/r.width,y:(ev.clientY-r.top)*cv.height/r.height};let x=(ev.clientX-r.left)*W/r.width,y=(ev.clientY-r.top)*PH/r.height;return H&&H.phase==='aim'?vInverse(x,y):{x,y}};
drawHighlight=vDrawHighlight;
const vOldContact=drawContact;
drawContact=function(h,t){let cv=$('#pitch'),g=cv.getContext('2d');g.setTransform(cv.width/W,0,0,cv.height/PH,0,0);vOldContact(h,t)};
stadium=function(g,w,h,col,preview=false){vCrowd(g,w,preview?66:30,col,vNight());if(preview){vLights(g,w,60,vNight());let grad=g.createLinearGradient(0,66,0,h);grad.addColorStop(0,'#327347');grad.addColorStop(1,'#51945b');g.fillStyle=grad;g.fillRect(0,66,w,h-66);vPoly(g,[{x:55,y:68},{x:w-55,y:68},{x:w-14,y:h-3},{x:14,y:h-3}],null,'#d3e6cf',1.3);vLine(g,[{x:0,y:95},{x:w,y:95}],'#d3e6cf',1);g.strokeStyle='#d3e6cf';g.beginPath();g.ellipse(w/2,95,28,8,0,0,7);g.stroke()}};
const vOldLive=drawLive;
drawLive=function(cv,t){vOldLive(cv,t);let g=cv.getContext('2d');vFlag(g,60,11,kit(S.club),t);vFlag(g,298,11,kit(S.club),t)};
sprite=function(g,x,y,color,num,scale=1,phase=0,selected=false,dive=0){vPlayer(g,x,y+4*scale,{col:color,shorts:'#d7ded6'},num,scale,phase,dive?'dive':'run',1,selected,dive,num?Number(num)||0:Math.floor(x+y)%20)};
