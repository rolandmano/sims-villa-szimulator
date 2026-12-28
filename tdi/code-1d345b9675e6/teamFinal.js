// A single camera for the entire active cast. All cues are seekable.
const teamFinal=(()=>{
 const {actor,place,stride,ease}=pierArrival
 const {sin,cos,PI}=Math
 const reveal=2
 const isShot=s=>!s.broll&&(s.kind==='victory'||s.show==='win'||s.trail==='result'||s.river==='result'||s.hunt==='result'||s.stunt==='result'||s.drillCut==='result'||s.trustCut==='result'||s.kitchen==='result'||s.fearCut==='result'||s.kind==='trial'&&s.label==='A győztes csapat')
 const winner=s=>s.team??Number(s.people[0]>=11)
 const cheers=[
   ['Megcsináltuk! Még a medence is egyben maradt!','Pár másodperc… és most mi szavazunk.'],
   ['Végre alhatunk!','Most kéne a legjobban észnél lennünk.'],
   ['Ez az! Micsoda utolsó pont!','Ne már! Azt a labdát…'],
   ['Ráadást! Ráadást!','Azt hittem, elég lesz a pontunk.'],
   ['Na, ki találta meg a célvonalat?','Vissza az erdőbe inkább, mint a tűzhöz.'],
   ['Én még mindig remegek. De nyertünk!','Ennyi bátorság sem volt elég?'],
   ['Nyertünk! Ki ugrik be velem a vízbe?','A visszaúton már alig bírtam a lapátot…'],
   ['Ezt a festékfoltot bekeretezem!','Legalább a mályvacukor legyen fehér…'],
   ['Nyertünk! A torta szélét meghagytátok nekem?','Ma már egy falatot sem bírok. Talán egy mályvacukrot…'],
   ['Legközelebb is veled indulok!','Bárcsak még egyszer nekifuthatnánk!'],
   ['Miénk a győzelem! Most már leteheted a lábad!','Egyetlen lépésen múlt…'],
   ['Ezt a zászlót még egyszer emeljük fel!','Ennyi volt. Utoljára megyünk így a tűzhöz.']
 ]
 function mount(s,stage){
   const sh=season.shows[episode],win=winner(s),host=byId.get(s.drillCut?live.guide:live.host)
   const teams=live.teams,lines=cheers[episode-1]||['Ma együtt maradunk!','Ez most fáj.']
   const groups=teams.map((_,k)=>sh.before.filter(i=>Number(i>=11)===k))
   const actors=[host,...groups.flat().map(id=>catalog.cast[id])]
   el('mark').hidden=true
   stage.className='cinematic teamFinal'
   stage.style.setProperty('--tone','#ffbe64')
   stage.innerHTML='<section class="jettyCast">'+actors.map(m=>actor(m)).join('')+'</section><canvas id="set"></canvas>'+
     '<section class="announcement voiceCard"><h1>'+esc(host.name)+'</h1><p></p></section>'+
     teams.map((tm,k)=>'<section class="squadCall" style="--cloth:'+tm.color+'"><b>'+emblem(tm)+esc(tm.name)+'</b><p>'+esc(lines[Number(k!==win)])+'</p></section>').join('')+
     '<section class="finalScore" style="--cloth:'+teams[win].color+'">'+menuArt('ranks')+'<div><b>'+(s.shield!=null?person(s.shield):esc(teams[win].name))+' · Védettség</b><span>'+
     (s.kind==='trial'?'A csapat legjobbjai · '+s.people.map(person).join(', '):esc(s.text))+'</span></div></section>'
   pierArrival.mount(stage,{index:0})
   const [chris,...nodes]=stage.firstElementChild.children
   stage.players={chris,groups:groups.map((g,k)=>({ids:g,nodes:nodes.splice(0,g.length),flag:stage.querySelectorAll('.squadCall')[k]}))}
   return true
 }
 function sparkle(canvas,k,age,color){
   const c=canvas.getContext('2d'),w=canvas.width,h=canvas.height
   c.save()
   for(let i=0;i<94;i++){
     const a=age-i%7*.084
     if(a<0)continue
     const x=w*((k?.773:.227)+.158*sin(i*37)+.043*a*cos(i*11))
     const y=h*(.68-(.72+.21*sin(i*9))*a+.22*a*a)
     if(y<0||y>h)continue
     const r=Math.min(w,h)*.006
     c.save();c.translate(x,y);c.rotate(i+5*a);c.fillStyle=[color,'#ffb32a','#fff2c4'][i%3]
     c.fillRect(-r,-r,r*1.6,r*3*cos(i+6*a));c.restore()
   }
   c.restore()
 }
 function draw(s,time){
   const stage=el('stage'),canvas=el('set'),{chris,groups}=stage.players
   lake.fit(canvas)
   const w=canvas.clientWidth,h=canvas.clientHeight,small=w<h*1.12
   const age=time-reveal,won=age>=0,win=winner(s),still=reduced.matches,t=still?0:time
   const close=still?0:ease(0,1.58,t)*(1-ease(1.7,2.77,t))
   const chat=time>campPlayer.seconds(s)-2.85
   const phase=chat?'response':won?'won':'wait'
   if(stage.dataset.cue!==phase||!stage.querySelector('.announcement p').textContent){
     stage.dataset.cue=phase
     stage.querySelector('.announcement p').textContent=won&&s.shield!=null?live.teams[win].name+', ti nyertetek! '+catalog.cast[s.shield].name+' ma védett.':won?live.teams[win].name+(s.verdict?', védettek vagytok! '+s.verdict:', ti nyertetek! Ma este védettek vagytok!'):'A mai próba győztese…'
     for(const [k,g] of groups.entries()){
       g.flag.classList.toggle('champion',won&&k===win)
       g.flag.classList.toggle('defeat',won&&k!==win)
     }
   }
   pierArrival.draw(canvas,null,{index:episode===2||episode===5?1:12},0,t,still,
     {zoom:.97+.08*close,eye:.275,center:.5,pan:18*close})
   if(won&&!still)sparkle(canvas,win,age,live.teams[win].color)
   const hostH=small?.28:.529
   place(chris,w*.5,h*(small?.904:.815),h*(hostH+close*(small?.12:.071)),sin(t*3)*1.4,12*sin(2*t))
   stride(chris,0,0,0,sin(t*4)*.64)
   chris.style.zIndex=8
   for(const [k,{ids,nodes}] of groups.entries()){
     const sign=k?1:-1,center=.5+sign*(small?.246:.274)
     const rows=Math.ceil(ids.length/(small?4:6)),cols=Math.ceil(ids.length/rows)
     nodes.forEach((node,i)=>{
       const row=Math.floor(i/cols),count=Math.min(cols,ids.length-row*cols)
       const col=i%cols-(count-1)/2,depth=rows-1-row
       const x=center+col*(small?.108:.062)+sign*(depth%2?.01:0)
       const y=(small?.693:.807)-depth*(small?.133:.164)+.023*cos(col)
       const size=small?Math.min(.24,w/h*.39)-depth*.014:.366-.036*depth
       const a=age-(i%4)*.085,joy=win===k
       const slump=joy||!won?0:still?1:ease(0,.84,a)
       const hop=!still&&joy&&a>0?Math.max(0,sin(a*6.8))*Math.exp(-a*.59):0
       const sway=sin(2.6*t+i)
       node.style.zIndex=row+1
       node.style.filter=slump?'saturate(.51) brightness(.77)':joy&&won?'drop-shadow(0 0 6px #ffdf847d)':''
       place(node,x*w,y*h,h*size,sign*(hop*5-1.6)+sway*.65,-sign*13)
       stride(node,a*6.8,hop*.72,hop,hop*33+1.1*sway)
       node.querySelector('.is-torso').style.transform='scaleY('+(1-.095*slump)+') rotate('+(slump*sign*(6+i%3))+'deg)'
     })
   }
 }
 return {mount,draw,isShot,reveal}
})()
