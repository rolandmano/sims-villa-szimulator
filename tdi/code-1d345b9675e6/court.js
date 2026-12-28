// The play log is authoritative. A seek never rolls another throw.
const dodgeSet=(()=>{
 const {sin,cos,PI}=Math,clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>clamp(x)**2*(3-2*clamp(x))
 let c,scenery
 const local=(x,y,z,draw)=>{
   c.save();c.translate(x,y);c.scale(z,z);draw();c.restore()
 }
 function box(x,y,w,h,fill,r=0){
   c.fillStyle=fill;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()
 }
 function oval(x,y,w,h,fill){
   c.fillStyle=fill;c.beginPath();c.ellipse(x,y,w,h,0,0,PI*2);c.fill()
 }
 function path(color,width,...p){
   c.beginPath();c.moveTo(p[0],p[1])
   for(let j=2;j<p.length;j+=2)c.lineTo(p[j],p[j+1])
   if(width){c.lineWidth=width;c.strokeStyle=color;c.stroke()}
   else{c.closePath();c.fillStyle=color;c.fill()}
 }
 const poly=(col,...p)=>path(col,0,...p)
 const line=(col,n,...p)=>path(col,n,...p)
 function gradient(x,y,X,Y,...colors){
   const g=c.createLinearGradient(x,y,X,Y)
   colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v))
   return g
 }
 const grad=(a,b,...s)=>gradient(0,a,0,b,...s)
 function light(x,y,r,col){
   const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'#ffb74c00')
   oval(x,y,r,r,g)
 }
 function pine(x,y,z,ink){
   local(x,y,z,()=>{
     box(-4,-112,8,122,'#392431')
     for(let j=0;j<4;j++){
       const a=-151+28*j,b=19+9*j
       poly(ink,0,a,-b,a+63,0,a+53,b,a+63)
       poly('#ffcb7629',0,a,-b,a+63,-7,a+42)
     }
   })
 }
 function set(W,H,small,late){
   const b=document.createElement('canvas'),X=W/2,rand=createRng(623).next
   b.width=W*1.25;b.height=H*1.25
   const old=c;c=b.getContext('2d');c.scale(1.25,1.25)
   const Y=small?365:264
   box(0,0,W,H,grad(0,Y,...(late?['#394675','#ff8563','#ffda7e']:['#1477b1','#6adce0','#fff2ab'])))
   const sx=X*(late?1.52:.48),sy=late?102:69
   light(sx,sy,220,'#ffed93c9');oval(sx,sy,46,46,'#fff9d5')
   for(let i=0;i<17;i++){
     const x=rand()*W,y=rand()*119,w=42+rand()*224
     poly('#fff8d075',x-w,y,x-13,y-17,x+29,y-17,x+53,y-5,x+101,y-5,x+134,y+4)
   }
   for(let i=0;i<2;i++){
     for(let j=-1;j<18;j++){
       const x=j*W/15,y=Y-110-rand()*(i?59:101)+i*31
       poly(i?'#305575':'#5785a0',x-214,Y-37,x,y,x+42,y+32,x+68,y+31,x+223,Y-37)
       poly('#fcf4c433',x-195,Y-37,x,y,x-31,y+48,x-21,y+43,x-60,y+80)
     }
   }
   box(0,Y-65,W,82,grad(Y-65,Y,'#78dad6','#0e8d9f'))
   for(let j=0;j<160;j++)box(rand()*W,Y-61+rand()*56,10+rand()*37,2,'#eeffc665')
   for(let j=0;j<95;j++){
     const x=rand()*W
     pine(x,Y-19,rand()*(.71+Math.abs(x-X)*.001)+.25,j%2?'#144353':'#17615a')
   }
   for(const side of [-1,1]){
     const x=X+side*X*.88
     pine(x,Y,1.6,'#0b393b')
     box(x-8,43,16,Y-29,'#442736');oval(x,40,9,10,'#ffc056')
     line('#19252d',3,x,49,X,79)
     for(let j=0;j<13;j++){
       const u=(j+.4)/13,a=x+(X-x)*u,y=49+30*u
       poly(['#ffd05e','#ef4531','#fef1c7','#1b857c'][j%4],a-12,y,a+12,y,a+4,y+29)
     }
   }
   // Timber bleachers with the reserve squads behind the safety rail.
   for(let y=Y-48;y<Y+19;y+=22){
     box(0,y,W,24,grad(y,y+23,'#f49c56','#a95230','#522533'))
     for(let i=0;i<14;i++)box(i*132+(y%3)*26,y,3,21,'#44182591')
   }
   box(0,Y+12,W,H-Y,grad(Y,H,'#944933','#dd7b48','#904531'))
   for(let j=0;j<36;j++)box(0,Y+13+j*23,W,1.8,'#3b1a2437')
   const top=Y+36,bottom=H-62,corner=small?64:127
   c.save();c.beginPath();c.moveTo(corner,top);c.lineTo(W-corner,top);c.lineTo(W-17,bottom);c.lineTo(17,bottom);c.closePath();c.clip()
   const mid=(top+bottom)/2
   const tints=['#b44330','#0f656e']
   for(let j=0;j<2;j++){
     const x=small?0:j*X,y=small?top+j*(mid-top):top
     const w=small?W:X,h=small?mid-top:bottom-top
     box(x,y,w,h,grad(y,y+h,tints[j],j?'#17888b':'#df683d'))
     box(x,y,w,h,live.teams[j].color+'46')
     for(let i=0;i<9;i++)box(x,y+h*i/9,w,h/18,'#ffdc9412')
   }
   for(let i=0;i<950;i++)oval(W*rand(),top+rand()*(bottom-top),rand()*6,1.15,'#fff2b31c')
   c.lineWidth=7;c.strokeStyle='#ffefc6'
   c.beginPath();c.ellipse(X,mid,small?199:150,small?145:89,0,0,PI*2);c.stroke()
   c.beginPath();c.ellipse(X,mid,small?159:132,small?125:75,0,0,PI*2);c.strokeStyle='#fff9cd44';c.stroke()
   if(small)box(0,mid-4,W,8,'#fff4cf')
   else box(X-4,top,8,bottom-top,'#fff4cf')
   for(const sign of [-1,1])for(let i=0;i<3;i++){
     const x=X+sign*(34+25*i)
     line('#ffefca9b',6,x+sign*16,mid-22,x,mid,x+sign*16,mid+22)
   }
   c.restore()
   line('#fff0c8',8,corner,top,W-corner,top,W-17,bottom,17,bottom,corner,top)
   if(late)box(0,0,W,H,grad(0,H,'#ea473f12','#ffc23d1f','#310f383e'))
   c=old;return {b,key:[W,H,late,...live.teams.map(t=>t.color)].join()}
 }
 function ball(x,y,r,angle){
   local(x,y,r/30,()=>{
     c.rotate(angle)
     oval(0,0,32,32,'#811c32')
     oval(0,-1,30,30,grad(-30,30,'#ff9b27','#f52e23','#970d24'))
     c.save();c.clip()
     for(const side of [-1,1]){
       c.beginPath();c.moveTo(-26,side*27);c.quadraticCurveTo(0,-side*3,26,side*27)
       c.lineWidth=5;c.strokeStyle='#fff7d1';c.stroke()
     }
     box(-3,-34,6,69,'#ffdf95');c.restore()
     oval(-10,-16,8,4,'#fff3da9c')
   })
 }
 // Two short inserts between the wide shot of the court and the morning conversations.
 function detail(s,t,W,H){
   const rand=createRng(843).next,ink=live.teams[s.team].color
   const z=1+ease(t/4)*.13
   c.save();c.beginPath();c.rect(0,0,W,H);c.clip()
   c.translate(W*.5,H*.42);c.scale(z,z)
   const x0=-W/2,y0=-H*.42
   c.lineCap='round'
   if(s.court==='bracelet'){
     box(x0,y0,W,H,'#492138')
     for(let i=-5;i<7;i++){
       const y=147*i-57
       box(x0,y,W,140,grad(y,y+140,'#d67543','#a64631','#842c28'),7)
       box(x0,y,W,5,'#ffb34e')
       for(let j=0;j<39;j++)box(x0+rand()*W,y+rand()*139,rand()*181,rand()*6,'#4b162632',4)
       for(const side of [-1,1])oval(side*(W/2-47),y+46,10,9,'#592334')
     }
     for(let i=-5;i<6;i++)poly('#ffdf7940',i*310-490,y0,i*310-267,y0,i*310+434,H*.58,i*310+208,H*.58)
     light(-261+32*t,-191,477,'#ffe8988a')
     local(0,-18,W>1200?1.14:1.04,()=>{
       c.rotate(-.16+.014*t)
       for(let j=0;j<2;j++)for(let i=0;i<96;i++){
         const a=i/96*PI*2
         local(321*cos(a),173*sin(a)+(j?0:22),1,()=>{
           c.rotate(Math.atan2(173*cos(a),-321*sin(a)))
           box(-15,-35,31,76,j?'#441f27':'#2f101b57',8)
           if(j){
             box(-14,-33,28,66,i%6===0?'#ffe9b7':i%6===1?'#182a40':ink,7)
             line('#ffffff69',4,-9,-18,8,-27)
             line('#2a131c63',8,-9,24,8,17)
           }
         })
       }
       box(-184,124,368,113,'#492138',26)
       box(-180,121,360,104,grad(121,225,'#ffe8a6','#ec9638','#ffc85d'),21)
       box(-166,134,332,76,'#462038',13)
       c.fillStyle='#ffecb6';c.font='52px Sim';c.textAlign='center'
       c.fillText(s.engraving,0,190,300)
       const glint=sin(PI*ease((t-1.1)/1.8))
       light(148,130,103*glint+.001,'#fffdb7')
       if(glint>.05)for(let j=0;j<4;j++)line('#fffbe5',5*glint,148,130,148+cos(j*PI/2)*49*glint,130+sin(j*PI/2)*49*glint)
     })
   }else{
     box(x0,y0,W,H,grad(y0,H*.58,'#87e2cc','#20859d','#123a67'))
     for(let i=0;i<164;i++){
       const x=x0+W*rand(),y=y0+H*rand()
       box(x+sin(i+t)*41,y+8*sin(i+2*t),18+rand()*112,3+6*rand(),i%3?'#fbf2b844':'#0d4b753d',7)
     }
     light(-311,-221,392,'#fff0ad7a')
     const splash=Math.max(0,t-.56)
     for(let i=0;i<4;i++){
       const u=(splash*.57+i*.25)%1
       c.beginPath();c.ellipse(0,70,226+u*234,52+u*131,0,0,PI*2)
       c.strokeStyle='rgba(255,255,219,'+(.87-u*.83)+')';c.lineWidth=7-u*5;c.stroke()
     }
     const x=39-22*t,y=54+9*sin(t*4)-Math.max(0,.56-t)*1370
     oval(x,78,221,43,'#0e395c88')
     local(x,y,1,()=>{
       c.rotate(.05+.12*sin(2.6*t)-Math.max(0,.56-t)*2)
       poly('#201e36',-193,0,-184,-158,-82,-141,-25,-197,76,-90,187,-49,206,2)
       poly(ink,-181,-15,-172,-141,-75,-117,-28,-179,72,-81,178,-38,187,-5)
       poly('#fff5cc',-175,-67,-103,-74,-19,-35,102,-56,121,-39,-18,-9)
       oval(-111,-98,21,21,'#223853');oval(-111,-98,12,12,'#ffcf51')
       for(let j=0;j<4;j++)line('#fff8d9',12,-28+j*24,-114+j*21,8+j*24,-141+j*21)
       box(-197,-20,403,47,'#ffefcc',14)
       box(-197,2,403,6,'#28324b')
     })
     if(splash>0&&splash<1)for(let i=0;i<34;i++){
       const side=i%2?1:-1
       const v=splash*(1.12+rand()*.63)
       if(v<1)oval(side*(137+v*rand()*260),63-v*(1-v)*(440+784*rand()),12*(1-v),21*(1-v),'#ebffff')
     }
     for(let i=0;i<8;i++)box(x-243+i*64,79+sin(t*3+i)*8,84,11,'#a4f5ea',7)
     local(W*.3-t*21,-234+sin(t*3)*9,1,()=>{oval(0,94,83,17,'#24435d80');ball(0,0,95,t*.56);box(-68,84,155,8,'#ffffcd',5)})
   }
   c.restore()
 }
 function photo(img,id,size,clip,t,tilt,athlete=false){
   if(!img?.naturalWidth)return
   const m=typeof id==='string'?byId.get(id):catalog.cast[id],a=m.avatarCrop
   const w=size*a.zoom
   c.save();c.beginPath()
   if(athlete){
     c.moveTo(-w,-w);c.lineTo(w,-w);c.lineTo(w,clip+46);c.lineTo(42,clip+46)
     c.lineTo(34,clip);c.lineTo(-34,clip);c.lineTo(-42,clip+46);c.lineTo(-w,clip+46)
   }else c.rect(-w,-w,2*w,w+clip)
   c.clip()
   c.translate(0,clip);c.rotate(tilt+.015*sin(t*3+clip));c.translate(0,-clip+1.6*sin(t*4))
   c.drawImage(img,-w/2+a.offsetX*size/100,-w/2+a.offsetY*size/100,w,w)
   c.restore()
 }
 function player(img,id,x,y,z,t,dir,pose,ink){
   const {hop,lean,stride,focus,fade}=pose
   local(x,y,z,()=>{
     c.globalAlpha=fade
     oval(0,0,66-hop*.14,15,'#19132968')
     if(focus){
       c.beginPath();c.ellipse(0,0,67,17,0,0,2*PI)
       c.strokeStyle=focus;c.lineWidth=5;c.stroke()
       light(0,-112,135,'#ffd76887')
     }
     c.translate(0,-hop)
     for(const side of [-1,1]){
       const knee=side*(22+stride*8)+dir*(6+stride*10)
       const end=side*(27+stride*25)-dir*3
       c.lineCap='round'
       line('#161624',23,knee,-58,end,-14)
       line('#33334c',17,knee,-57,end,-12)
       line('#e9e9dc',17,end,-27,end,-12)
       line(ink,3,end-7,-23,end+7,-23)
       line('#222139',32,side*16,-96,knee,-56)
       line('#3f4057',23,side*18,-91,knee,-58)
       line(ink,4,side*28,-85,knee+side*11,-56)
       local(end,-4,1,()=>{
         c.scale(side,1)
         box(-11,-15,22,17,'#17192a',4)
         box(-10,-11,33,13,ink,6)
         box(-12,-4,36,7,'#fff1c9',3)
         for(let j=0;j<3;j++)line('#fffbdf',2,j*4,-12,j*4+2,-8)
       })
     }
     box(-37,-106,74,31,'#292639',11)
     c.translate(0,-200)
     photo(img,id,94,105,t+id,lean,true)
     box(-36,104,72,8,'#1d1b32',3)
     box(-33,105,66,3,ink,2)
   })
 }
 function seats(W,H,small,round){
   const positions=new Map()
   const formation=small?[[285,714],[710,712],[146,551],[510,548],[845,558]]:
     [[458,478],[662,607],[221,594],[492,794],[150,807]]
   for(let j=0;j<2;j++)round.lineup[j].forEach((id,i)=>{
     let [x,y]=formation[i]
     if(j){if(small)y=H+300-y;else x=W-x}
     const z=small?.64:.70+.224*(y-468)/343
     positions.set(id,{id,x,y,z,team:j})
   })
   return positions
 }
 function bleachers(images,s,W,small,t){
   const y=small?365:264
   for(let side=0;side<2;side++){
     const g=s.round.bench[side]
     const gap=Math.min(small?69:82,W*.348/g.length)
     g.forEach((id,i)=>{
       const x=W*(side?.753:.247)+(i-(g.length-1)/2)*gap
       local(x,y-gap*.94,gap/120,()=>{
         const talk=s.speaker===id
         const cheer=s.court==='point'&&s.round.winner===side
         if(talk)light(0,-21,135,'#ffd659df')
         c.translate(0,cheer?-17*Math.abs(sin(t*6+i)):0)
         photo(images.get(id),id,95,cheer?131:114,t+i,.042*sin(t*3+i))
       })
     })
     const ink=live.teams[side].color
     box(side*W/2,y-7,W/2,24,grad(y-7,y+17,ink,'#251d32'))
     for(let i=0;i<5;i++){
       const a=(side+.07+i*.2)*W/2
       oval(a,y+4,4,4,'#ffe9b2')
     }
   }
   const factor=Math.min(1,W/1120)
   local(W/2,y,factor,()=>{
   for(const [j,id] of [live.host,live.guide].entries()){
     local((j-.5)*(small?66:92),-(small?83:96),small?.69:.79,()=>{
       photo(images.get(id),id,98,121,t+j,0)
     })
   }
   box(-(small?75:112),-6,small?150:224,28,'#242038',6)
   c.textAlign='center';c.font='19px Sim';c.fillStyle='#ffecb1';c.fillText('WAWANAKWA',0,14)
   })
 }
 function outcome(p){
   return p.result==='dodge'?'Kitérés':p.result==='catch'?'Elkapás':'Találat'
 }
 const mix=(a,b,u)=>a+(b-a)*u
 const ramp=(a,b,t)=>ease((t-a)/(b-a))
 function timing(s,time){
   const replay=s.court==='replay',r=s.round
   const {length,impact}=dodgeBeat
   const index=replay?r.plays.length-1:Math.min(r.plays.length-1,Math.floor((time+1e-6)/length))
   // The final replay has its own score. The impact lands on the drum at 3.90 s.
   const phase=replay?(time<3.9?time*impact/3.9:mix(impact,length,(time-3.9)/2.1)):time-index*length
   const t=Math.abs(phase-impact)<1e-6?impact:phase
   return {index,t,play:r.plays[index],resolved:t>=impact,replay}
 }
 function athlete(img,a,t){
   const {id,x,y,z,dir,ink,hop,tilt,drop,step,grip,walk,exit}=a
   local(x,y,z,()=>{
     c.scale(dir,1)
     oval(0,0,71-hop*.21,14,'#29132e66')
     if(!exit){
       c.beginPath();c.ellipse(0,0,74,16,0,0,2*PI)
       c.lineWidth=4;c.strokeStyle=ink;c.stroke()
       light(0,-95,134,ink+'55')
     }
     c.translate(0,-hop)
     c.lineCap=c.lineJoin='round'
     for(const d of [-1,1]){
       const f=d*(34+step*23)+walk*d*21
       const foot=-10-Math.max(0,d*walk)*34
       const knee=d*(22+step*13)+step*15+walk*d*15
       const ky=-57+drop*.44
       line('#141526',24,knee,ky,f,foot)
       line('#363953',19,knee,ky,f,foot)
       line('#f8eaca',17,mix(knee,f,.58),mix(ky,foot,.58),f,foot)
       line(ink,18,mix(knee,f,.67),mix(ky,foot,.67),mix(knee,f,.71),mix(ky,foot,.71))
       line('#181c32',32,d*17,drop-92,knee,ky)
       line(gradient(knee-16,ky,knee+16,ky,'#191a28','#343951','#4b536b','#25253d'),27,d*17,drop-92,knee,ky)
       line(ink,3,d*25,drop-92,knee+d*8,ky)
       line('#181c32',5,knee-12,ky+5,knee+12,ky+5)
       line('#757895',2,knee-10,ky+1,knee+10,ky+1)
       local(f,foot,1,()=>{
         box(-13,-6,26,15,'#151834',4)
         box(-12,-5,35,13,ink,6)
         box(-14,6,39,6,'#fff1c9',3)
         for(let j=0;j<3;j++)line('#fffbdf',2,j*4,-5,j*4+2,-1)
       })
     }
     c.translate(0,drop-97)
     box(-35,-15,70,30,'#212139',11)
     c.save();c.scale(dir,1);c.translate(0,-103)
     photo(img,id,94,105,t+id,tilt*dir,true)
     c.restore()
     box(-35,0,70,9,'#17192a',3);box(-32,1,64,3,ink,2)
     if(grip)ball(grip.x,grip.y+97-drop,26,t*2)
   })
 }
 function impactFX(x,y,u,result,dir,z){
   if(u<=0||u>=1)return
   local(x,y,z,()=>{
     c.globalAlpha=1-u
     c.scale(dir,1)
     if(result==='dodge'){
       for(let j=-1;j<=1;j++)line('#fffbdf',4,-77+90*u,j*17,75+135*u,j*17+10)
       return
     }
     const color=result==='catch'?'#65ffe8':'#ffb22e'
     light(0,0,127,color+'99')
     c.beginPath();c.arc(0,0,28+u*84,0,PI*2)
     c.lineWidth=7*(1-u);c.strokeStyle=color;c.stroke()
     for(let j=0;j<16;j++){
       const angle=j*PI/8,r=35+u*(52+31*sin(j*77)),len=j%2?34:14
       line(j%2?color:'#fff7dd',5,r*cos(angle),r*sin(angle),(r+len)*cos(angle),(r+len)*sin(angle))
     }
   })
 }
 function rally(images,s,time,w,h){
   const {play:p,index,t,resolved,replay}=timing(s,time),r=s.round
   const {release,impact}=dodgeBeat
   const still=reduced.matches,now=still?0:time
   const phase=still?(resolved?(t<3.92?3.29:dodgeBeat.length):t<1.36?.82:1.92):t
   const dir=p.attack?-1:1,hit=p.result==='hit',caught=p.result==='catch'
   const dodge=!hit&&!caught,dt=phase-impact
   const low=dodge&&p.arc===2
   const f=clamp((phase-release)/(impact-release))
   const W=900*w/h,H=900,narrow=W<1000
   const unit=Math.min(W/575,1.58)
   const baseline=narrow?735:748
   const side=k=>k?.762:.238
   const pull=ramp(.1,.96,phase),swing=ramp(.91,release,phase)
   const relax=ramp(release+.12,release+.8,phase)
   const dash=sin(PI*ramp(.68,1.94,phase))
   const exit=ramp(1.05,2.18,dt),duck=sin(PI*ramp(-.42,.59,dt))
   const retreat=ramp(.03,.38,dt)*(1-ramp(.4,1.06,dt))
   const action=ramp(.08,1.13,phase)*(1-ramp(2.94,4.76,phase))
   const track=sin(PI*f)**2
   const zoom=1+(still?0:action*(replay?.205+track*.74:.075+.017*p.arc+track*.105))
   const pan=dir*(1-2*f)*(zoom-1)*W*.31
   const focusY=baseline-unit*(125+(replay?track*118:0))
   const shake=still||dodge?0:sin(dt*82)*sin(PI*clamp(dt/.21))*6
   const X=(1-zoom)*W/2+pan+shake,Y=(1-zoom)*focusY
   c.setTransform(h/H,0,0,h/H,0,0);c.translate(X,Y);c.scale(zoom,zoom)
   c.drawImage(scenery.b,0,0,W,H)
   const reserveY=narrow?239:275
   c.save();c.translate(0,reserveY-264)
   bleachers(images,s,W,false,now)
   c.restore()
   const winner=hit?p.attack:1-p.attack
   const throwerX=W*side(p.attack),targetX=W*side(1-p.attack)
   // A low wind-up and an underhand release follow the original Sim cutout.
   const hx=mix(mix(37,-38,pull),61,swing)
   const hy=mix(-111,-85,pull)-33*swing
   const tx=throwerX+dir*unit*(31*dash-13*pull*(1-swing))
   const jump=20*dash
   const speedAtRelease=sin(PI*ramp(.68,1.94,release))
   const sx=throwerX+dir*unit*(61+31*speedAtRelease)
   const sy=baseline-unit*(118+20*speedAtRelease)
   const ex=targetX-dir*unit*(caught?17:hit?5:0)
   const ey=baseline-unit*(caught?117:hit?139:low?244:43)
   const arc=(p.arc===0?36:p.arc===1?101:159)*Math.min(1.13,unit)
   const pathAt=q=>[mix(sx,ex,q),mix(sy,ey,q)-4*q*(1-q)*arc]
   const personAt=(id,k)=>({
     id,dir:k?-1:1,ink:live.teams[k].color,z:unit,tilt:0,hop:0,drop:0,step:0,walk:0,y:baseline
   })
   const from=personAt(p.thrower,p.attack),to=personAt(p.target,1-p.attack)
   from.x=tx;from.step=dash;from.hop=jump
   from.tilt=(-.18*pull*(1-swing)+.24*swing)*(1-relax)
   if(phase<release)from.grip={x:hx,y:hy}
   to.x=targetX;to.tilt=.07*sin(now*5)*(1-f)
   to.step=.26+.55*duck
   if(dodge){
     if(low){
       to.drop=47*duck
       to.tilt=.68*duck
       to.x-=dir*20*unit*duck
     }else{
       to.hop=110*duck
       to.x+=dir*28*unit*duck
       to.tilt=-.32*duck
       to.walk=.66*duck
     }
   }else if(caught){
     const holdX=17-14*retreat,holdY=-117+12*retreat
     to.x+=dir*unit*17*retreat;to.tilt=-.16*retreat
     to.drop=14*retreat
     if(dt>=0)to.grip={x:holdX,y:holdY}
   }else{
     to.x+=dir*unit*31*retreat
     to.tilt=-.39*retreat;to.drop=13*retreat
   }
   const removed=p.removed===from.id?from:p.removed===to.id?to:null
   const crowd=[]
   for(const k of [0,1]){
     const companions=p.before[k].filter(id=>id!==from.id&&id!==to.id)
     const edge=k?.93:.07,sign=k?-1:1
     // Out players keep their sideline seats in order of elimination.
     const positions=r.plays.slice(0,index).map(v=>v.removed).filter(id=>r.lineup[k].includes(id))
     const seat=i=>W*(edge+sign*(.025+i*.083))
     const rowZ=Math.min(.413,W/1570)
     for(const [i,id] of positions.entries()){
       local(seat(i),332,rowZ,()=>photo(images.get(id),id,95,85,now+i,.025*sin(now*2+i)))
     }
     if(removed&&k===1-winner){
       const end=seat(positions.length)
       removed.x=mix(removed.x,end,exit)
       removed.y=mix(baseline,332+200*rowZ,exit)
       removed.z=mix(unit,rowZ,exit)
       removed.tilt-=.16*exit
       removed.walk=sin(exit*PI*7)*sin(PI*exit)
       removed.hop+=Math.abs(removed.walk)*12
       removed.exit=exit>.06
     }
     const color=live.teams[k].color
     if(positions.length||removed&&k===1-winner&&exit>.88){
       const left=seat(0)-sign*W*.046,right=seat(4)+sign*W*.046
       for(const pos of [left,right])box(pos-3,346,6,37,'#6c393a',2)
       box(Math.min(left,right),361,Math.abs(right-left),10,'#191b32',4)
       box(Math.min(left,right),361,Math.abs(right-left),3,color)
     }
     companions.forEach((id,j)=>{
       const z=Math.min(.53,W/1470)
       const x=W*(.5-sign*[.047,.138,.336,.411][j])+5*sin(now*3+id)
       const y=484+22*(j%2)
       const cheer=resolved&&k===winner?sin(PI*clamp(dt/1.26)):0
       const lean=resolved&&k!==winner?-.12:.12*action*dir*sign*(2*f-1)
       const pose={hop:cheer*45*Math.abs(sin(now*7+id)),lean:.065*sin(now*4+id)+sign*lean,
         stride:.18+.1*sin(now*5+id),focus:null,fade:1}
       crowd.push({id,x,y,z,sign,pose,color})
     })
   }
   for(const a of crowd.sort((a,b)=>a.y-b.y))player(images.get(a.id),a.id,a.x,a.y,a.z,now,a.sign,a.pose,a.color)
   if(removed&&exit>.87){
     // The departing Sim settles behind the sideline rail.
     c.save();c.beginPath();c.rect(0,0,W,361);c.clip()
     athlete(images.get(removed.id),removed,now);c.restore()
   }
   for(const a of [from,to]){
     if(a===removed&&exit>.87)continue
     if(a.walk||a.step>.58){
       for(let j=0;j<6;j++){
         const q=(phase*2.35+j*.17)%1
         oval(a.x+a.z*(sin(j*3.1+1)*51-27*q),a.y-q*22,a.z*10*(1-q),a.z*6*(1-q),'#ffedb75c')
       }
     }
     athlete(images.get(a.id),a,now)
   }
   if(phase>=release&&(!resolved||!caught)){
     let [bx,by]=pathAt(f)
     if(resolved){
       if(hit){
         bx-=dir*unit*dt*173
         const bounce=dt<.68?139+dt*56-dt*dt*327:24+Math.abs(sin((dt-.68)*6.3))*42*Math.max(0,1-(dt-.68)*1.6)
         by=baseline-unit*bounce
       }else{
         bx+=dir*dt*W*.61;by=ey+unit*dt*57
       }
     }
     if(!resolved){
       for(let j=10;j>=1;j--){
         const [x,y]=pathAt(Math.max(0,f-.019*j))
         line('rgba(255,230,124,'+(.58-j*.05)+')',unit*(38-j*3),x,y,bx,by)
       }
     }
     if(dt<1.38){
       c.save();c.globalAlpha=1-ramp(1.03,1.38,dt)
       oval(bx,baseline,unit*24,unit*6,'#36112562')
       ball(bx,by,unit*(26+8*sin(f*PI)),phase*10*dir)
       c.restore()
     }
   }
   if(!still&&track>.01){
     c.save()
     c.setTransform(h/H,0,0,h/H,0,0)
     for(let j=0;j<18;j++){
       const y=(j*257)%900
       const x=dir>0?0:W
       c.globalAlpha=track*(.13+.19*sin(phase*23+j)**2)
       poly('#fff4d8',x,y,x+dir*W*(.07+.15*sin(j*77+phase*6)**2),y+(450-y)*.06,x,y+5+j%6)
     }
     c.restore()
   }
   if(!still)impactFX(ex,ey,dt/.54,p.result,dir,unit)
   const tag=el('focusName')
   if(!tag)return
   const reply=resolved,actor=reply?to:from
   const active=t<1.36||reply&&(!hit||dt<1.47)&&(!dodge||low||dt>.43)
   tag.hidden=!active
   const px=clamp((X+zoom*actor.x)/W)
   const anchor=Math.min(.785,Math.max(.215,px))
   tag.style.left=anchor*100+'%'
   tag.style.setProperty('--tip',50+(px-anchor)*250+'%')
   tag.style.setProperty('--color',actor.ink)
   const top=(Y+zoom*(baseline-unit*(reply?285:316)))/H
   tag.style.bottom=(1-Math.max(narrow?.36:.245,top))*100+'%'
 }
 function match(images,s,time,W,H,small){
   const r=s.round,now=reduced.matches?0:time,bench=s.court==='bench',point=s.court==='point'
   const map=seats(W,H,small,r)
   let zoom=1,aim=W*.5,level=H*.5
   if(point){
     const hero=map.get(r.hero)
     zoom=1+.64*ease(now/2);aim=hero.x;level=hero.y-64
   }else if(bench){
     const group=r.bench[s.team]
     const gap=Math.min(small?69:82,W*.348/group.length)
     aim=W*(s.team?.753:.247)+(group.indexOf(s.speaker)-(group.length-1)*.5)*gap
     zoom=(small?3.5:2.68)+.17*ease(now/5)
     level=small?336:198
   }
   const pan=(n,a)=>Math.max(n-n*zoom,Math.min(0,n*.5-a*zoom))
   const X=pan(W,aim),Y=pan(H,level)
   c.translate(X,Y);c.scale(zoom,zoom)
   c.drawImage(scenery.b,0,0,W,H)
   bleachers(images,s,W,small,now)
   if(bench){
     const tail=clamp((aim*zoom+X)/W)
     el('stage').style.setProperty('--tip',Math.max(7,Math.min(93,100*(tail-.08)/.84))+'%')
     return
   }
   const ids=(point?r.plays.at(-1).after:r.lineup).flat()
   for(const a of ids.map(i=>map.get(i)).sort((a,b)=>a.y-b.y)){
     const dir=a.team?-1:1
     const run=point||reduced.matches?1:ramp(.1+(a.id%5)*.24,2.1+(a.id%5)*.24,now)
     const walk=sin(run*PI*9)*sin(run*PI)
     const pose={hop:point?Math.abs(sin(now*5+a.id))*43:Math.abs(walk)*12,
        lean:dir*.042*sin(now*4+a.id),stride:.22+.1*sin(a.id+now*4)+.56*walk,
        focus:point&&a.id===r.hero?'#ffdf55':null,fade:1}
     player(images.get(a.id),a.id,mix(dir===1?-55:W+55,a.x,run),a.y,a.z,now,dir,pose,live.teams[a.team].color)
   }
 }
 function mount(s,stage){
   const {court,round:r}=s
   el('mark').hidden=true
   stage.className='cinematic dodgeCourt '+(court==='lineup'?'formation':court)
   stage.style.setProperty('--tone',live.teams[s.team??r?.winner??0].color)
   const all=r?[...r.lineup.flat(),...r.bench.flat(),live.host,live.guide]:[]
   const images=all.map(id=>{
     const a=typeof id==='string'?byId.get(id):catalog.cast[id]
     return '<img src="'+esc(a.src)+'" alt="'+esc(a.name)+'">'
   }).join('')
   const hud=r&&court!=='bench'?'<div class="dodgeScore">'+live.teams.map((g,i)=>
     '<div style="--team:'+g.color+'">'+emblem(g)+'<span>'+esc(g.name)+'</span><b id="pts'+i+'"></b><i id="men'+i+'"></i></div>'
   ).join('')+'</div><strong id="dRound"></strong>':''
   const cap='<div class="dCaption"><small>'+esc(s.label)+'</small><h1>'+esc(s.headline)+'</h1><p class="'+(court==='bench'?'speech':'')+'">'+esc(s.text)+'</p></div>'
   stage.innerHTML='<canvas id="set"></canvas><div hidden>'+images+'</div><div class="shade"></div>'+hud+cap+
     (['play','replay'].includes(court)?'<div id="focusName"><b></b><p class="speech"></p></div>':'')
   const photos=stage.querySelectorAll('img')
   stage.players=new Map(all.map((id,i)=>[id,photos[i]]))
   stage.dataset.action=''
   Promise.all([...photos].map(i=>i.decode())).then(()=>{if(photos[0]?.isConnected)progress(s)}).catch(()=>{})
   return true
 }
 function draw(s,time){
   const canvas=el('set'),stage=el('stage'),r=s.round
   lake.fit(canvas)
   const playing=s.court==='play'||s.court==='replay'
   const w=canvas.width,h=canvas.height,small=!playing&&w/h<1.17
   const W=small?1000:1600,H=small?1320:900,k=Math.min(w/W,h/H),dx=(w-k*W)/2,dy=(h-k*H)/2
   const now=reduced.matches?0:time
   c=canvas.getContext('2d')
   const late=r?.n>=4
   if(!scenery||scenery.key!==[W,H,late,...live.teams.map(t=>t.color)].join())scenery=set(W,H,small,late)
   c.save();box(0,0,w,h,'#10142a')
   c.setTransform(k,0,0,k,dx,dy)
   if(!r&&s.court!=='title'){
     detail(s,reduced.matches?2:time,W,H)
     c.restore();return
   }
   if(!r){
     c.drawImage(scenery.b,0,0,W,H)
     const u=ease(now/4.5),x=W*(.18+u*.36),y=H*.65
     const lift=Math.abs(sin(PI*(now-1.09)/.68))*Math.max(0,1-now/3.2)*H*.59
     oval(x,y+5,91,16,'#3b172980')
     ball(x,y-94-lift,94,now*.94)
     c.restore();return
   }
   if(playing)rally(stage.players,s,time,w,h)
   else match(stage.players,s,time,W,H,small)
   c.restore()
   if(s.broll)return
   const {index,play:p,resolved,replay}=timing(s,time)
   const token=playing?index+'/'+resolved:s.court
   if(stage.dataset.action===token)return
   stage.dataset.action=token
   const over=s.court==='point'||replay||playing&&resolved&&index===r.plays.length-1
   const points=over?r.after:r.before
   const stillIn=playing?(resolved?p.after:p.before):s.court==='point'?r.plays.at(-1).after:r.lineup
   if(el('dRound')){
     el('dRound').textContent=replay?'⟲ Lassítás':r.n+'. kör'
     points.forEach((v,i)=>{
       el('pts'+i).textContent=v
       const n=stillIn[i].length
       el('men'+i).innerHTML='<em>'+'●'.repeat(n)+'</em>'+'○'.repeat(5-n)
       el('men'+i).setAttribute('aria-label',n+' játékos a pályán')
     })
   }
   if(playing){
     const speaker=resolved?p.target:p.thrower
     const tag=el('focusName')
     tag.querySelector('b').textContent=catalog.cast[speaker].name
     tag.querySelector('p').textContent=resolved?p.reply:p.call
     tag.dataset.speaker=speaker
     stage.dataset.result=resolved?p.result:''
     const label=replay?'A döntő labda':(index+1)+'. dobás'
     const message=resolved?(p.removed==null?'Mindketten játékban maradnak.':catalog.cast[p.removed].name+' kiesett a körből.'):
       catalog.cast[p.thrower].name+'  →  '+catalog.cast[p.target].name
     stage.querySelector('.dCaption small').textContent=label
     stage.querySelector('h1').textContent=resolved?outcome(p)+'!':(replay?'Lassítás':r.before.includes(2)?'Meccslabda':'Kidobós')
     stage.querySelector('.dCaption p').textContent=message
     stage.classList.toggle('resolved',resolved)
   }
   if(s.court==='bench'&&s.event){
     stage.querySelector('.dCaption small').textContent=s.label+' · Bizalom '+(s.event.value>0?'+':'')+s.event.value
   }
   journal(shotsForEpisode(),cut,time)
 }
 const shotsForEpisode=()=>season.shows[episode].shots
 function journal(shots,index,time=0){
   const played=[]
   for(let j=0;j<=index;j++){
     const s=shots[j]
     if(s.court!=='play')continue
     const count=j===index?Math.max(0,1+Math.floor((time-dodgeBeat.impact+1e-6)/dodgeBeat.length)):s.round.plays.length
     s.round.plays.slice(0,count).forEach((play,i)=>played.push({play,i,j,n:s.round.n}))
   }
   const area=el('journal')
   area.innerHTML='<h3>Meccsnapló · '+played.length+' dobás</h3>'+(played.length?'<div class="jumpHistory">'+played.reverse().map(({play:p,i,j,n})=>
     '<button data-cut="'+j+'" data-throw="'+i+'">'+avatar(catalog.cast[p.thrower])+'<span><b>'+person(p.thrower)+' → '+person(p.target)+'</b><br>'+n+'. kör · '+(i+1)+'. dobás</span><strong>'+outcome(p)+'</strong></button>').join('')+'</div>':'<p>A dobások után itt lehet visszanézni a találatokat, elkapásokat és kitéréseket.</p>')
 }
 function report(game){
   const first=game.rounds[0]
   const table=live.teams.map((team,i)=>{
     const players=first.lineup[i].concat(first.bench[i]).map(id=>game.stats[id])
     players.sort((a,b)=>(b.hits+b.catches)-(a.hits+a.catches)||b.dodges-a.dodges)
     const rows=players.map(p=>'<tr><th scope="row">'+avatar(catalog.cast[p.id])+person(p.id)+'</th>'+
       [p.played,p.throws,p.hits,p.catches,p.dodges,p.outs].map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')
     return '<table style="--team:'+team.color+'"><caption>'+esc(team.name)+' · '+game.wins[i]+' nyert kör</caption>'+
       '<thead><tr><th>Játékos</th><th>Kör</th><th>Dobás</th><th>Találat</th><th>Elkapás</th><th>Kitérés</th><th>Kiesés</th></tr></thead><tbody>'+rows+'</tbody></table>'
   }).join('')
   return '<details class="matchReport"><summary>Kidobós · Egyéni statisztikák</summary><div>'+table+'</div></details>'
 }
 return {draw,mount,journal,report}
})()
