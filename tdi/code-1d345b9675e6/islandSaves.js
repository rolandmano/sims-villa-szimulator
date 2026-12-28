// Deterministic season saves. One atomic record per run; replay never reopens a finished season.
const islandSaves=(()=>{
 const prefix='sv.tdi.run.1.'
 const clock=t=>Math.floor(t/60)+':'+pad(Math.floor(t%60))
 const date=t=>new Date(t).toLocaleString('hu-HU',{dateStyle:'short',timeStyle:'short'})
 let current, opening, last, noticeTimer
 const validPoint=p=>Number.isInteger(p?.e)&&p.e>=-1&&p.e<=26&&Number.isInteger(p.i)&&p.i>=0&&Number.isFinite(p.at)&&p.at>=0
 const cloud=islandCloud
 const read=(id,legacy=false)=>{
   try{
     const r=!legacy&&cloud.rows.has(id)?structuredClone(cloud.rows.get(id).body):JSON.parse(localStorage.getItem(prefix+id))
     if(r?.reward?.owner&&r.reward.owner!==cloud.owner)return
     if(r?.id===id&&valid(r.config)&&Number.isInteger(r.config.seed)&&Array.isArray(r.config.arrivals)&&r.config.arrivals.length===22&&validPoint(r.point)&&Array.isArray(r.pins)&&r.pins.every(validPoint))return r
   }catch{}
 }
 function all(){
   const ids=new Set(cloud.rows.keys())
   try{for(const k of Object.keys(localStorage))if(k.startsWith(prefix))ids.add(k.slice(prefix.length))}catch{}
   return [...ids].map(id=>read(id)).filter(Boolean).sort((a,b)=>b.updated-a.updated)
 }
 function notice(msg){
   const output=el('saveNotice')
   ;(el('movie').open?el('movie'):document.fullscreenElement||document.body).append(output)
   output.hidden=false;output.textContent=msg
   clearTimeout(noticeTimer)
   noticeTimer=setTimeout(()=>output.hidden=true,3200)
 }
 function fresh(config){return {id:crypto.randomUUID(),config,pins:[],created:Date.now()}}
 function persist(run,point,pin=false,force=false){
   if(run.viewer){if(pin)notice('Más játékos évada csak megtekinthető.');return}
   const closing=!run.closed&&point.e>=25&&(point.e===26||activeShot().finalCut==='end')
   const key=run.id+'/'+point.e+'/'+point.i+'/'+Math.floor(point.at/4)
   if(!closing&&!pin&&key===last)return
   run.point=point
   run.updated=Date.now()
   islandReward.record(run,point.e,point.i)
   if(pin){
     run.pins=run.pins.filter(p=>p.e!==point.e||p.i!==point.i||Math.abs(p.at-point.at)>.5)
     run.pins.unshift({...point,date:run.updated})
   }
   if(point.e>=25&&(!run.closed||!run.winner)&&(point.e===26||activeShot().finalCut==='end')){
     const m=catalog.cast[season.standings[0]]
     run.closed=Date.now()
     run.winner={name:m.name,src:m.src,id:m.id}
   }
   try{
     if(cloud.owner)cloud.save(run,notice,pin||force||closing,pin)
     else localStorage.setItem(prefix+run.id,JSON.stringify(run))
     last=key
     if(pin&&!cloud.owner)notice('Mentve · '+point.label+' · '+clock(point.at))
   }catch{notice('Nem sikerült menteni. Ellenőrizd a böngésző tárhelyét.')}
 }
 function record(pin=false,force=false){
   if(!current||el('show').hidden||opening)return
   if(force)last=null
   const s=activeShot()
   persist(current,{e:episode,i:cut,at:elapsed,label:pad(episode+1)+'. '+(s.chapter||s.label||activeShow().ep.title)},pin,force)
 }
 function moviePoint(pos,manual=false,force=false){
   if(!opening){
     // A bookmark in a replay must not replace the live broadcast position.
     if(manual&&current&&el('movie').open){
       persist(current,{e:-1,i:0,at:pos,label:'Nyitófilm'},true)
       record(false,true)
     }
     return
   }
   if(force)last=null
   persist(opening,{e:-1,i:0,at:pos,label:'Nyitófilm'},manual,force)
 }
 function intro(config,previous){
   opening=previous||fresh(config)
   last=null
   menuMusic(false)
   film.run(config,false,()=>{
     const r=opening;opening=null
     startSeason(config,r)
   },()=>{opening=null;lobbyMusic()},previous?.point.at)
 }
 function attach(config,run){
   current=run||fresh(config)
   last=null
 }
 function trackReward(){
   const run=current
   islandReward.attach(run,season.shows,notice,()=>{
     const saved=read(run.id)
     if(saved&&current===run){
       if(cloud.owner)return cloud.save({...saved,reward:run.reward},notice,run.reward.step===26)
       try{localStorage.setItem(prefix+run.id,JSON.stringify({...saved,reward:run.reward}))}
       catch{notice('A jutalom állapotát nem sikerült helyben menteni.')}
     }
   })
 }
 async function load(id,index=-1,stats=false,target=null){
   if(!cloud.ready)return notice('A mentések még töltődnek.')
   const shared=stats&&target&&target!==cloud.owner
   let run
   try{
     if(shared){
       if(!cloud.owner)return notice('Az évadhoz jelentkezz be a Sims Villa oldalán.')
       const result=await cloud.report(id,target)
       const c=result.config
       if(!valid(c)||!Number.isInteger(c.seed)||c.arrivals.length!==22||new Set(c.arrivals).size!==22||
         !c.arrivals.every(i=>Number.isInteger(i)&&i>=0&&i<22))throw Error('config')
       const clean=x=>String(x??'').replace(/[<>]/g,'').slice(0,160)
       const config={...hosts,title:clean(c.title),ids:c.ids,seed:c.seed,arrivals:c.arrivals,original:!!c.original,
        teams:c.teams.map(t=>({name:clean(t.name),color:String(t.color),symbol:t.symbol})),
        lines:Object.fromEntries(c.ids.map(i=>[i,clean(c.lines?.[i])])),
        profiles:Object.fromEntries(c.ids.map(i=>[i,{fear:clean(c.profiles?.[i]?.fear),goal:simGoal(byId.get(i)).goal.title}])),
        encounters:[5,10,16,21].map((p,j)=>({a:c.arrivals[p-1],b:c.arrivals[p],value:[3,-3,3,-3][j]}))}
       run={id,config,closed:result.closed,viewer:true,point:{e:25,i:0,at:0},pins:[]}
     }else run=read(id)
   }catch{return notice('Az évad nem érhető el.')}
   if(!shared&&run&&cloud.owner&&!cloud.rows.has(id)){
     if(!confirm('Átveszed ezt a helyi évadot a fiókodba? A lezárt évad az Összes nézetben is megjelenik.'))return
     transfer(run)
   }
   if(!run||stats&&!run.closed)return notice('A mentés nem érhető el ebben a böngészőben.')
   const point=index<0?run.point:run.pins[index]
   if(!point)return
   if(location.search && location.protocol!=='file:')history.replaceState(null,'',location.pathname+(stats?'?report=':'?resume=')+encodeURIComponent(id)+(shared?'&owner='+encodeURIComponent(target):''))
   el('library').close();el('seasonReport').hidden=true
   const config=run.config
   if(!stats&&point.e===-1){
     el('studio').hidden=false
     return intro(config,{...run,point})
   }
   menuMusic(false);stop();island.leave()
   live=config;attach(config,run)
   catalog.cast=config.ids.map(id=>byId.get(id))
   season=simulate(config.seed,config)
   trackReward()
   island.reset()
   episode=stats?25:point.e
   const shots=activeShow().shots
   cut=stats?shots.length-1:Math.min(shots.length-1,point.i)
   elapsed=stats?0:Math.min(point.at,campPlayer.seconds(activeShot()))
   impacted=!!activeShot().row?.jump&&elapsed>=cliffFilm.impact
   el('lastSeason').hidden=false
   if(stats){showReport();return}
   showBroadcast()
 }
 function transfer(run){
   cloud.save(run,notice,true,true,()=>{
     try{localStorage.removeItem(prefix+run.id)}catch{}
     if(el('library').open)archive()
   })
 }
 function archive(){
   if(!cloud.ready)return notice('A mentések még töltődnek.')
   const dlg=el('library'),rows=all()
   dlg.innerHTML='<header><h2>Évadaim</h2><button aria-label="Bezárás" id="closeShelf">✕</button></header>'+
     (cloud.owner?'<p>Fiókodhoz mentjük az évadot és a könyvjelzőket. A lezárt évadok statisztikáit a többi játékos is láthatja.</p>':
       '<p>Vendégként a mentések csak ebben a böngészőben érhetők el.</p>')+
     [false,true].map(done=>{
       const list=rows.filter(r=>!!r.closed===done)
       return '<h3>'+(done?'Lezárt évadok':'Folyamatban')+' · '+list.length+'</h3><div class="runList">'+list.map(r=>{
         const m=byId.get(r.winner?.id)
         return '<article data-run="'+esc(r.id)+'"><div class="runCover"><canvas></canvas><img alt="" src="'+esc((m||byId.get(hosts.host)).src)+'"><div><small>'+date(r.updated)+'</small><h3>'+esc(r.config.title)+'</h3><b>'+esc(m?'Győztes · '+m.name:r.point.label)+'</b></div></div>'+
          '<div class="runActions">'+(cloud.owner&&!cloud.rows.has(r.id)?'<button data-op="transfer">Átvitel a fiókba</button>':'')+(done?'<button data-op="stats" class="go">Statisztika</button>':'')+'<button data-op="load">▶ Folytatás · '+clock(r.point.at)+'</button>'+
          '<button data-op="remove" aria-label="Mentés törlése">Törlés</button></div>'+
          (r.pins.length?'<details><summary>Könyvjelzők · '+r.pins.length+'</summary>'+r.pins.map((p,j)=>'<button data-pin="'+j+'">'+esc(p.label)+' · '+clock(p.at)+'<small>'+date(p.date)+'</small></button>').join('')+'</details>':'')+'</article>'
       }).join('')+'</div>'
     }).join('')
   el('closeShelf').onclick=()=>dlg.close()
   dlg.onclick=async e=>{
     const b=e.target.closest('button'),id=b?.closest('article')?.dataset.run
     if(!id)return
     if(b.dataset.op==='transfer'){
       if(confirm('Átveszed a helyi évadot? Lezárás után a többi játékos is látni fogja.'))transfer(read(id))
       return
     }
     if(b.dataset.op==='remove'){
       if(!confirm('Törlöd az évadot az összes mentési pontjával együtt?'))return
       try{await cloud.remove(id)}catch{return notice('A törlés sikertelen. Várd meg a mentést, majd próbáld újra.')}
       localStorage.removeItem(prefix+id)
       if(current?.id===id){current=null;el('lastSeason').hidden=true}
       archive()
     }else load(id,Number(b.dataset.pin??-1),b.dataset.op==='stats')
   }
   if(!dlg.open)dlg.showModal()
   panoramas(dlg)
 }
 function panoramas(root){
   const canvases=[...root.querySelectorAll('canvas')]
   let stamp=-100
   function paint(now){
     if(root.hidden||root.tagName==='DIALOG'&&!root.open||!canvases[0]?.isConnected)return
     if(now-stamp>95&&!document.hidden){
       stamp=now
       for(const [j,cv] of canvases.entries()){
         const {top,bottom}=cv.getBoundingClientRect()
         if(top>innerHeight||bottom<0)continue
         lake.fit(cv)
         lake.draw(cv,now/1000+j*2,{hero:true,focus:1060,ship:.3+(now/30000+j*.23)%1})
       }
     }
     if(!reduced.matches)requestAnimationFrame(paint)
   }
   paint(performance.now())
 }

 function showReport(){
   if(!current?.closed)return
   stop();island.leave();menuMusic(false)
   el('studio').hidden=el('show').hidden=true
   const root=el('seasonReport')
   root.hidden=false
   resultsBook.dashboard(root)
   islandReward.report(root)
   el('toStudio').onclick=()=>{root.hidden=true;el('back').click()}
   el('toShelf').onclick=archive
   el('toFinal').onclick=()=>{root.hidden=true;showBroadcast()}
   root.querySelector('.yearEpisodes').onclick=e=>{
     const b=e.target.closest('button')
     if(!b)return
     root.hidden=true;episode=+b.dataset.episode;cut=0;elapsed=0;impacted=false;showBroadcast();el('play').click()
   }
   window.scrollTo(0,0);panoramas(root)
 }
 function stage(){
   record()
   el('reportButton').hidden=!current?.closed
   el('endReport').hidden=activeShot().finalCut!=='end'&&activeShot().caseCut!=='end'
 }
 el('back').addEventListener('click',()=>{
   if(location.search&&location.protocol!=='file:')history.replaceState(null,'',location.pathname)
 })
 el('openShelf').onclick=archive
 el('wideSave').onclick=el('saveRun').onclick=el('arenaSave').onclick=()=>record(true)
 el('saveMovie').onclick=()=>moviePoint(Number(el('seek').value),true)
 el('reportButton').onclick=el('endReport').onclick=showReport
 addEventListener('pagehide',()=>opening?moviePoint(Number(el('seek').value),false,true):record(false,true))
 const query=new URLSearchParams(location.search)
 cloud.init(notice).then(()=>{
   if(query.has('shelf'))return archive()
   if(query.has('report')||query.has('resume')){
     const id=query.get('report')||query.get('resume')
     load(id,-1,query.has('report'),query.get('owner')).catch(()=>notice('Az évad betöltése nem sikerült.'))
   }
 })
 return {intro,attach,trackReward,record,stage,moviePoint}
})()
