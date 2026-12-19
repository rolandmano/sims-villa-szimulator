// The guide and runner share a clock, including on seeks and recap replays.
const trustFilm=(()=>{
 const {actor,place,stride,ease,mix}=pierArrival
 const {sin,cos,min,max,PI}=Math
 const ink='#28182b',paper='#fff1c8',gold='#ffbc55'
 const sim=id=>typeof id==='string'?byId.get(live[id]):catalog.cast[id]
 let c,W,H,t,small,still,stage,speaker,split,tone
 function at(x,y,k,f){
   c.save();c.translate(x,y);c.scale(k,k);f();c.restore()
 }
 function path(col,width,...p){
   c.beginPath();c.moveTo(p[0],p[1])
   for(let j=2;j<p.length;j+=2)c.lineTo(p[j],p[j+1])
   if(width){c.strokeStyle=col;c.lineJoin=c.lineCap='round';c.lineWidth=width;c.stroke()}
   else{c.fillStyle=col;c.fill()}
 }
 function box(x,y,w,h,col,r=0){
   c.fillStyle=col
   if(!r)return c.fillRect(x,y,w,h)
   c.beginPath();c.roundRect(x,y,w,h,r);c.fill()
 }
 function oval(x,y,a,b,col){
   c.fillStyle=col;c.beginPath();c.ellipse(x,y,a,b,0,0,2*PI);c.fill()
 }
 function grad(a,b,...stops){
   const g=c.createLinearGradient(0,a,0,b)
   stops.forEach((v,i)=>g.addColorStop(i/(stops.length-1),v))
   return g
 }
 function glow(x,y,r,col){
   const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00')
   oval(x,y,r,r,g)
 }

 function pine(x,y,k,color){
   at(x,y,k,()=>{
     box(-4,-100,8,105,color)
     for(let j=0;j<4;j++)path(color,0,0,-184+j*33,-22-j*7,-105+j*31,2,-117+j*31,26+j*6,-101+j*31)
   })
 }
 function lakeView(track,u){
   const sunset=track==='zip',wood=track==='cart'
   box(0,0,W,H,sunset?grad(0,570,'#482351','#fa7458','#ffd68a'):grad(0,540,'#12638b','#56c4cb','#fff2bc'))
   const sun=W*.81
   glow(sun,312,300,'#ffe79cd9');oval(sun,312,93,81,paper)
   for(let j=0;j<8;j++){
     const x=W*j/7-110+14*t-j*11,y=122+144*sin(j*71)+75
     path('#ffedc681',0,x-125,y,x-26,y-11,x+7,y-42,x+57,y-18,x+166,y)
     box(x-53,y+8,137,3,'#ffefcc99')
   }
   for(let j=0;j<3;j++){
     for(let i=0;i<8;i++){
       const x=i*W*.174-u*(j+1)*28,y=280+103*j+79*sin(i*8+j)
       path((sunset?['#c56158','#883c51','#493651']:['#7fa7a3','#47818a','#215364'])[j],0,x-W*.21,620,x,y,x+W*.19,620)
       path('#18284548',0,x,y,x-33,y+109,x+21,y+96,x-30,610,x+W*.18,620)
     }
   }
   for(let j=0;j<6;j++){
     const x=.56*W+j*54+t*22,y=224+31*sin(j*43+t*.43),wing=sin(t*4+j)*7
     path('#302339',3,x-12,y-wing,x,y+4,x+12,y-wing)
   }
   for(let j=0;j<62;j++)pine(j*W/57-u*64,625,.38+.24*sin(j*56),sunset?'#392b47':'#123f4a')
   if(wood){
     for(let i=0;i<19;i++)pine((i*W/13+W-u*W*.39)%W,693,1.8+.87*sin(i*12),'#153d3f')
     box(0,614,W,289,grad(649,900,'#78803f','#343938'))
   }else{
     box(0,620,W,285,sunset?grad(620,900,'#e28c73','#704564','#252548'):grad(620,900,'#3db9b4','#156083','#103455'))
     for(let j=0;j<160;j++){
       const x=(j*W*.618+14*t)%W,y=624+j*1.76
       box(x,y,19+17*sin(j),2.6,Math.abs(sun-x)<60+j*.68?'#ffe295ba':'#83ecef6b')
     }
   }
 }
 function pole(x,y,h,col){
   box(x-9,y-h,18,h+18,'#492231',4);box(x-7,y-h,6,h,'#b3633a')
   for(let i=0;i<3;i++)box(x-11,y-h+10+6*i,22,4,'#ffd688')
   path(ink,0,x+6,y-h,x+83,y-h+23,x+6,y-h+51)
   path(col,0,x+7,y-h,x+76,y-h+21,x+7,y-h+45)
   path(paper,4,x+23,y-h+10,x+37,y-h+22,x+23,y-h+34)
 }
 function platform(x,y,width){
   box(x,y,width,190,'#362235')
   for(let i=0;i<5;i++){
     box(x,y+i*27,width,23,i%2?'#724038':'#914e35')
     box(x,y+i*27,width,4,'#cd7849')
   }
   box(x-6,y-6,width+12,12,'#ffc075',4)
 }
 function drum(x,y,r,spin){
   at(x,y,r/100,()=>{
     c.rotate(spin)
     for(const [a,b] of [[100,ink],[94,'#537784'],[86,'#163540'],[78,'#ee8745'],[73,'#963e30'],[63,'#e8a157'],[56,'#612d32'],[43,ink],[34,'#bdcfbc'],[21,ink]])oval(0,0,a,a,b)
     for(let i=0;i<6;i++){c.rotate(PI/3);box(-5,42,10,46,'#668b95',4);oval(0,83,4,4,paper)}
   })
 }
 function bridge(left,right,p,u,shock){
   const y=f=>636+78*sin(f*PI)+8*sin(t*4+f*7)*sin(PI*f)+shock*27*sin(f*PI)
   const x=f=>mix(left,right,f)
   platform(left-W*.28,636,W*.28);platform(right,636,W*.26)
   for(const h of [0,97]){
     for(let j=0;j<18;j++){
       const a=j/18,b=(j+1)/18
       path('#472637',10,x(a),y(a)-h,x(b),y(b)-h)
       path('#ffcc84',4,x(a),y(a)-h-3,x(b),y(b)-h-3)
       if(!h){
         box(x(a)+1,y(a),x(b)-x(a)-2,22,'#663529')
         box(x(a)+1,y(a)-5,x(b)-x(a)-2,11,j===8?gold:'#d68b49')
         if(!(j%2))path('#87482b',6,x(a),y(a),x(a),y(a)-97)
       }
     }
   }
   for(const a of [left,right])pole(a,636,154,tone)
   return [x(p),y(p),-2+shock*14,.94]
 }
 function wall(left,right,p,u,shock){
   const x=mix(left,right,.32),y=502+283*p
   path('#442d40',0,split,900,split,360,x-32,353,x+86,601,x+50,706,x+107,900)
   for(let j=0;j<9;j++){
     const a=x-32+j*15,b=361+j*68
     path(j%2?'#855048':'#ab6546',0,split,b-14,a-12,b-22,a+11,b+26,a-28,b+53,split,b+51)
     path('#e8a360',0,split,b-14,a-12,b-22,a+11,b+26,a-23,b-7)
     path('#523246',0,a-84,b-6,a-20,b+22,a-51,b+40)
   }
   platform(x-32,790,right-x+120)
   pole(x-43,370,135,tone)
   const h=small?166:202
   const ax=x+min(1,W/1160)*(67+p*114+sin(u*PI)*27+shock*41)
   for(let j=0;j<20;j++){
     const px=split+(x-split)*((j*.38)%1),py=394+(j*79)%365
     path('#4c28396b',0,px,py,px+24,py+4,px+43,py-6,px+29,py+16)
   }
   for(let j=0;j<6;j++)pine(mix(split,x-.058*W,j/6),364,.35+.39*sin(13*j),'#163f42')
   for(let j=0;j<4;j++){
     const px=x-15+33*j,py=433+92*j
     path(ink,0,px-30,py,px+28,py-6,px+17,py+16,px-30,py+10)
     path(j===2?gold:'#b87858',0,px-31,py,px+25,py-5,px+12,py+4)
   }

   drum(x,326,34,8*p)
   return [ax,y,12+9*shock,.49,h]
 }
 function trackBed(left,right,p,u,shock){
   const y=f=>596+95*f+31*sin(f*7)
   for(let i=-5;i<30;i++){
     const a=i/22,b=(i+1)/22,x=mix(left,right,a),end=mix(left,right,b)
     path('#97513c',0,x,y(a),end+2,y(b),end+2,y(b)+87,x,y(a)+87)
     path('#ffbe69',14,x,y(a),end,y(b))
     path('#583135',10,x,y(a)+24,end,y(b)+24)
     box(x,y(a)+40,14,30,'#cf8351')
   }
   pole(right+.037*W,693,small?114:192,tone)
   return [mix(left,right,p),y(p)-19-shock*25,4*cos(p*7)-11*shock,0]
 }
 function wire(left,right,p,u,shock){
   const y=f=>300+152*f+95*sin(f*PI)
   for(let j=-3;j<25;j++){
     const a=j/21,b=(j+1)/21
     path(ink,10,mix(left,right,a),y(a),mix(left,right,b),y(b))
     path('#accad3',3,mix(left,right,a),y(a)-3,mix(left,right,b),y(b)-3)
   }
   platform(right-66,790,W*.22)
   const x=mix(left,right,p)
   drum(x,y(p),24,24*p)
   return [x,y(p)+328+47*shock,-11+7*sin(p*6),.2,small?176:238]
 }
 function tower(x,front,u){
   const edge=split+.038*W
   c.save()
   c.beginPath();c.moveTo(0,0);c.lineTo(edge,0);c.lineTo(split-.038*W,H);c.lineTo(0,H);c.clip()
   if(!front){
     box(0,0,edge,H,grad(0,H,'#0e3447','#248585','#f7b264'))
     for(let i=0;i<13;i++)pine(i*edge/11,800,2+1.5*sin(7*i),'#15474b')
     for(const a of [15,edge-38]){
       box(a-13,0,27,900,'#402535')
       box(a-10,0,9,900,'#a85639')
       for(let j=0;j<6;j++)box(a-14,270+j*6,31,5,'#ffb260')
     }
     path('#542a35',8,0,274,edge*.5,305,edge,263)
     for(let j=0;j<9;j++){
       const a=j*edge/8,b=306-Math.abs(j-4)*9
       glow(a,b,45,'#ffd052ab');oval(a,b,7,10,'#ffe99b')
     }
   }else{
     platform(-8,728,edge+18)
     const size=min(1,split/440)
     at(x,728,size,()=>{
       box(-140,-65,280,126,ink,16)
       box(-130,-56,260,102,'#41616a',10)
       box(-115,-44,191,75,'#0a282d',6)
       for(let i=0;i<21;i++){
         const a=(speaker==='guide'?29:9)*(.56+.42*sin(t*16+5*i))
         box(-107+i*8.6,-6-a,5,2*a,tone,3)
       }
       oval(101,-6,19,19,ink);oval(101,-6,14,14,'#ec5d3b')
       path(ink,12,-103,-60,-148,-173,-95,-214)
       path('#74888c',5,-103,-60,-148,-173,-95,-214)
       path(ink,35,-109,-207,-79,-224)
       path('#577a85',23,-109,-207,-79,-224)
       drum(-118,123,74,u*16)
       path(gold,8,-118,184,218,156)
     })
   }
   c.restore()
   if(front){
     path(ink,17,edge,0,split-.038*W,H);path(tone,6,edge,0,split-.038*W,H)
   }
 }
 function courseFx(r,x,y,h,p,lean,shock,left,right){
   if(r.track==='cart'){
     at(x,y,min(1,W/1000),()=>{
       c.rotate(-shock*.15)
       path(ink,0,-111,-121,117,-121,83,4,-88,4)
       path(tone,0,-102,-112,106,-112,75,-6,-81,-6)
       path(paper,8,-24,-94,4,-64,-24,-34,11,-34,41,-64,11,-94)
       for(const dx of [-71,71])drum(dx,0,37,p*29)
     })
     for(let i=0;i<16;i++){
       const f=(t*2+i*.618)%1
       oval(x-47-134*f,y-8-94*f*f,7+14*f,6+6*f,'#ffdb925a')
     }
   }
   if(['wall','zip'].includes(r.track)){
     const waist=lean*PI/180,wx=x+.43*h*sin(waist),wy=y-.43*h*cos(waist)
     const tx=r.track==='zip'?x:mix(left,right,.32),ty=r.track==='zip'?300+152*p+95*sin(p*PI):326
     const side=wx-h*.108
     path(ink,8,tx,ty,side,wy,wx,wy)
     path(gold,3,tx,ty,side,wy,wx,wy)
     at(wx,wy,h/218,()=>{
       c.rotate(waist)
       path(ink,7,-20,-22,-9,21,0,0,11,21,19,-22)
       box(-25,-6,50,12,ink,4)
       box(-7,-6,14,12,gold,2)
     })
   }
   const gx=r.track==='wall'?mix(left,right,.32)+min(1,W/1160)*166:mix(left,right,.62)
   const gy={wall:698,cart:650,bridge:719,zip:780}[r.track]
   const done=t>=9,accent=done?r.fault?'#ff5444':'#63ffbb':gold
   at(gx,gy,small?.54:.86,()=>{
     // Paired transponders light up as the runner clears or misses the gate.
     for(const side of [-1,1]){
       const a=side*98
       box(a-9,-117,18,119,ink,6)
       for(let j=0;j<3;j++)box(a-6,-99+j*29,12,13,accent)
       glow(a,-121,36,accent+'99')
       oval(a,-121,13,13,ink);oval(a,-121,9,9,accent)
     }
     for(let j=0;j<3;j++){
       c.strokeStyle=accent;c.lineWidth=7
       c.beginPath();c.arc(0,0,22+j*14,PI*.13,PI*.87);c.stroke()
     }
     if(done&&t<11){
       for(let i=0;i<26;i++){
         const v=(t-9)*.74
         box(v*164*cos(i*7),v*223*sin(i*7)+116*v*v,9,14,i%3?accent:paper)
       }
     }
   })
   // The brass finish bell swings as the runner crosses the line.
   const bellX=r.track==='wall'?min(.94*W,gx+.106*W):right+.054*W
   at(bellX,r.track==='wall'?543:397,small?.6:1,()=>{
     path(ink,6,0,-560,0,0)
     c.rotate(t>11.8?.64*sin((t-11.8)*10)*Math.exp(11.8-t):.05*sin(t*2))
     oval(0,56,12,12,ink);oval(0,56,8,8,gold)
     path(ink,0,-39,56,-31,42,-25,7,0,-9,25,7,31,42,39,56)
     path(gold,0,-31,50,-25,41,-19,10,0,-2,19,10,25,41,31,50)
     path(paper,6,-14,32,-10,14)
     if(t>=12)glow(0,44,92,'#ffcf53ac')
   })
 }
 function mount(s,root){
   stage=root
   el('mark').hidden=true
   root.className='cinematic relayScene'
   root.style.setProperty('--flag',live.teams[s.team].color)
   root.innerHTML='<canvas id="set"></canvas><div class="relayLens"><div class="jettyCast">'+
     s.people.map(id=>actor(sim(id))).join('')+'</div></div><canvas class="relayFx"></canvas><div class="relayShade"></div>'+
     '<div class="relayTitle"><b>'+esc(s.label)+'</b><span>'+esc(s.headline)+'</span></div>'+
     '<div class="relayClock"></div><div class="lifeTalk"><h1></h1><p class="speech"></p></div>'+
     '<div class="relayGuide"><i></i>'+person(s.run.guide)+'</div><div class="relayStatus"></div>'
   const lens=root.querySelector('.relayLens')
   pierArrival.mount(lens,s)
   const actors=lens.firstElementChild.children
   actors[1].querySelector('.is-torso').insertAdjacentHTML('beforeend',
     '<svg class="relayMask" viewBox="0 0 120 46"><path fill="#28182b" d="M12 5Q60 13 106 5L104 32Q58 40 14 31Z"/><path fill="var(--flag)" d="M14 8Q60 17 105 8L103 27Q58 34 15 28Z"/><path fill="#183341" d="M14 15L103 18 105 24 13 21Z"/><path fill="var(--flag)" d="M14 12L2 4 2 15 13 18 0 39 15 28Z"/></svg>')
   return true
 }
 function draw(s,time){
   stage=el('stage')
   const canvas=el('set'),fx=stage.querySelector('.relayFx'),lens=stage.querySelector('.relayLens')
   lake.fit(canvas)
   if(fx.width!==canvas.width||fx.height!==canvas.height){fx.width=canvas.width;fx.height=canvas.height}
   H=900;W=H*canvas.width/canvas.height;small=W<H*1.15
   const r=s.run,line=s.lines[min(4,Math.floor(time/3))]
   still=reduced.matches;t=still?(time>=12?14:time>=9?11:5):time
   speaker=line[0]===r.guide?'guide':'runner'
   tone=live.teams[r.k].color
   const u=ease(.85,12.1,t),shock=r.slip?ease(5.5,6.6,t)*(1-ease(7.5,9.3,t)):0
   const p=r.slip?u-.122*shock:u
   split=W*((small?.327:.293)+.038*(1-ease(1,3.8,t))-.045*shock)
   const left=split+.104*W,right=(small?.804:.872)*W,base=canvas.height/H
   c=canvas.getContext('2d');c.save();c.scale(base,base)
   lakeView(r.track,u)
   const [x,feet,lean,walk,h=small?188:268]=({bridge,wall,cart:trackBed,zip:wire})[r.track](left,right,p,u,shock)
   const miss=r.fault?ease(7.25,8.35,t)*(1-ease(8.35,9.7,t)):0
   const y=feet-miss*(r.track==='zip'?-39:63)
   const gx=split*.49,gh=min(819,split*2.29)
   tower(gx,false,u)
   c.restore()
   const [guide,runner]=lens.firstElementChild.children,px=stage.clientWidth/W
   place(guide,gx*px,(719+.49*gh)*px,gh*px,(speaker==='guide'?1.5:0)+sin(t*3)-3*shock)
   stride(guide,t,0,0,.4*sin(4*t))
   place(runner,x*px,y*px,h*px,lean,-lean*.4)
   stride(runner,t*10,walk*min(1,12*u,12*(1-u)),0,.55*sin(t*6))
   guide.classList.toggle('speaks',speaker==='guide')
   runner.classList.toggle('speaks',speaker==='runner')
   c=fx.getContext('2d');c.save();c.scale(base,base);c.clearRect(0,0,W,H)
   courseFx(r,x,y,h,p,lean,shock,left,right)
   tower(gx,true,u)
   c.restore()
   const zoom=1+(small?.018:.043)*shock+.021*u
   for(const layer of [canvas,lens,fx]){
     layer.style.transformOrigin='59% 61%'
     layer.style.transform='scale('+zoom+')'
   }
   const shown=time>=12
   if(s.broll)return
   const bubble=stage.querySelector('.lifeTalk')
   const source=speaker==='guide'?gx:x
   bubble.style.setProperty('--source',(59+(100*source/W-59)*zoom)+'cqw')
   if(bubble.dataset.beat!==line[1]){
     bubble.dataset.beat=line[1]
     bubble.querySelector('h1').textContent=sim(line[0]).name
     bubble.querySelector('p').textContent=line[1]
   }
   const clock=stage.querySelector('.relayClock'),status=stage.querySelector('.relayStatus')
   clock.textContent=(shown?r.raw:Math.floor(r.raw*time/12))+' mp'+(shown&&r.fault?' +5':'')
   const state=shown?'finish':time>=9?'gate':time>=6&&r.slip?'alarm':'run'
   if(status.dataset.state!==state){
     status.dataset.state=state
     status.textContent=state==='finish'?'Bizalom '+(r.event.value>0?'+':'')+r.event.value+'  ·  Összidő '+r.after[r.k]+' mp':
       state==='alarm'?'Vigyázz!':state==='gate'?(r.fault?'Kihagyott kapu · +5 mp':r.rescue?'Mentés!':'Tiszta áthaladás'):
       sim(r.runner).name+'  ·  Eddig '+r.before[r.k]+' mp'
     status.classList.toggle('danger',state==='alarm'||r.fault&&time>=9)
     journal(season.shows[episode].shots,cut,time)
   }
 }
 function journal(shots,index,time){
   const rows=[]
   shots.slice(0,index+1).forEach((s,i)=>{
     if(!s.trustCut||!s.run||i===index&&time<12)return
     const r=s.run
     rows.unshift('<button data-cut="'+i+'">'+avatar(sim(r.guide))+avatar(sim(r.runner))+
       '<span><b>'+person(r.guide)+' → '+person(r.runner)+'</b><br>'+esc(r.title)+
       '</span><strong>'+(r.raw+r.penalty)+' mp</strong></button>')
   })
   el('journal').innerHTML='<h3>Páros futamok</h3>'+rows.join('')
 }
 function report(g){
   return '<details class="matchReport relayReport"><summary>Bizalompróba · Futamidők és mentések</summary><div>'+g.groups.map((group,k)=>
     '<table><caption>'+esc(live.teams[k].name)+' · '+g.totals[k]+' mp</caption><thead><tr><th>Irányító → Versenyző</th><th>Idő</th><th>Kapu</th><th>Bizalom</th></tr></thead><tbody>'+
     g.runs.filter(r=>r.k===k).map(r=>'<tr><th>'+person(r.guide)+' → '+person(r.runner)+'<small>'+esc(r.title)+'</small></th><td>'+r.raw+' mp</td><td>'+(r.fault?'+5 mp':r.rescue?'Mentés':'Tiszta')+'</td><td>'+(r.event.value>0?'+':'')+r.event.value+'</td></tr>').join('')+
     '</tbody></table>').join('')+'</div></details>'
 }
 return {mount,draw,journal,report}
})()
