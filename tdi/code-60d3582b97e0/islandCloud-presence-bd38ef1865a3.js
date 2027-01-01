// Cloud runs live in memory. Keep only unacknowledged writes on disk, scoped by account.
const islandCloud=(()=>{
 const db=window.islandDb,rows=new Map(),pending=new Map(),status=document.querySelector('#studio .status')
 const freeByDefault=new Set(offlineFreeIds)
 const rosterIds=new Set(catalog.roster.map(m=>m.id))
 let owner,ready=false,failed=false,castRequest
 const key=id=>'sv.tdi.outbox.1.'+owner+'.'+id
 const label=()=>{
   if(!owner)return
   status.textContent=failed?'Felhőmentés sikertelen':[...pending.values()].some(j=>j.conflict)?'Eltérő mentés · frissítsd az oldalt':pending.size?'Szinkronizálás…':'Felhőmentés aktív'
 }
 async function call(op,id,body,rev=0,target=owner){
   const {data,error}=await db.rpc('sv_tdi_cloud',{p_op:op,p_owner:target,p_id:id,p_body:body,p_rev:rev})
     .abortSignal(AbortSignal.timeout(18000))
   if(error)throw error
   return data
 }
 async function send(id){
   const job=pending.get(id)
   if(!job||job.busy||job.conflict)return
   clearTimeout(job.timer)
   job.busy=true
   try{
     while(job.body){
       const body=job.body
       const rev=await call('save',id,body,job.rev)
       if(!Number.isInteger(rev)||rev<1)throw Error('revision')
       job.rev=rev
       rows.set(id,{body:job.body,rev})
       if(body===job.body){
         pending.delete(id)
         try{localStorage.removeItem(key(id))}catch{}
         if(job.imported)job.imported()
         if(job.manual&&!(body.reward?.step===26&&el('saveNotice').textContent.includes('jóváírva')&&!el('saveNotice').hidden))job.notice('Felhőbe mentve · '+body.config.title)
         break
       }
       journal(job)
     }
   }catch(error){
     job.conflict=error.message==='conflict'
     if(!job.warned||job.manual)job.notice(job.conflict?
       'Másik eszközön újabb mentés van. A felhőben lévő példányt nem írtuk felül.':
       'A mentés még nem jutott el a felhőbe. Kapcsolódás után újrapróbáljuk.')
     job.warned=true
     if(!job.conflict)job.timer=setTimeout(()=>send(id),30000)
   }finally{job.busy=false;label()}
 }
 function journal(job){
   try{localStorage.setItem(key(job.body.id),JSON.stringify({body:job.body,rev:job.rev}))}
   catch{job.notice('Nincs hely az ideiglenes másolatnak. Ellenőrizd a felhőmentést.')}
 }
 function save(run,notice,urgent=false,manual=false,imported){
   if(!owner||run.viewer)return
   const id=run.id,rev=rows.get(id)?.rev||0
   const job=pending.get(id)||{rev,notice}
   if(job.conflict){
     if(manual)notice('A mentés ütközik egy másik eszközével. Frissítsd az oldalt a felhőben lévő változathoz.')
     return
   }
   job.body=structuredClone(run)
   // Only the selected contestants' introductions belong in the shared replay.
   const c=job.body.config
   c.lines=Object.fromEntries(Object.entries(c.lines||{}).filter(([id])=>c.ids.includes(id)))
   job.manual||=manual
   if(imported)job.imported=imported
   rows.set(id,{body:job.body,rev})
   pending.set(id,job)
   journal(job)
   label()
   if(urgent||!rev)void send(id)
   else if(!job.timer)job.timer=setTimeout(()=>send(id),12000)
 }
 function flush(){
   for(const id of pending.keys())void send(id)
 }
 // The standalone Island page replaces the Villa's LiveSession. Use a fresh
 // tab ID so a game never takes over a broadcast in another tab.
 function startPresence(account){
   let tab,busy=false
   async function ping(){
     if(owner!==account||busy)return
     busy=true
     try{
       tab??=crypto.randomUUID()
       await db.rpc('sv_live',{p_tab:tab,p_action:{action:'poll'}}).abortSignal(AbortSignal.timeout(8000))
     }catch{/* Retry independently of cloud saves. */}
     finally{busy=false}
   }
   void ping()
   setInterval(ping,10000) // sv_live expires presence after 25 seconds.
   addEventListener('online',ping)
   addEventListener('pageshow',event=>{if(event.persisted)void ping()})
   document.addEventListener('visibilitychange',()=>{if(!document.hidden)void ping()})
 }
 function syncCast(){
   if(castRequest||owner===undefined||document.hidden)return
   const account=owner
   castRequest=(async()=>{
     try{
       const {data,error}=await db.rpc('sv_sim_catalog').abortSignal(AbortSignal.timeout(20000))
       if(owner!==account)return
       if(error||data?.accountId!==account||!Array.isArray(data.records))throw Error('catalog')
       const ids=data.records.filter(({member,status,access,configured,price,ownerId,grants})=>
         rosterIds.has(member?.id)&&status==='approved'&&access==='public'&&(
           (account&&(ownerId===account||grants?.includes(account)))||
           (configured?price===0&&byId.get(member.id).createdBy!=='Pammy':freeByDefault.has(member.id))
         )
       ).map(row=>row.member.id)
       updateCastAccess(ids)
     }catch{
       if(owner===account)updateCastAccess(null,true)
     }finally{castRequest=null}
   })()
 }
 async function init(notice){
   if(!db){ready=true;return}
   status.textContent='Fiók ellenőrzése…'
   try{
     const {data,error}=await db.auth.getSession()
     if(error)throw error
     owner=data.session?.user.id??null
     db.auth.onAuthStateChange((_,s)=>{
       if((s?.user.id??null)!==owner){
         owner=undefined
         updateCastAccess(null)
         location.reload()
       }
     })
     syncCast()
     addEventListener('focus',syncCast)
     addEventListener('online',syncCast)
     document.addEventListener('visibilitychange',syncCast)
     if(!owner){status.textContent='Vendég · helyi mentés';return}
     startPresence(owner)
     status.textContent='Mentések betöltése…'
     for(let offset=0;;offset+=50){
       const page=await call('list',null,null,offset)
       if(!Array.isArray(page))throw Error('list')
       for(const entry of page)rows.set(entry.body.id,entry)
       if(page.length<50)break
     }
     for(const k of Object.keys(localStorage).filter(k=>k.startsWith(key('')))){
       try{
         const {body,rev}=JSON.parse(localStorage.getItem(k))
         if(k!==key(body.id))continue
         const remote=rows.get(body.id)
         if((remote?.rev||0)!==rev){
           if(remote?.body.updated===body.updated) localStorage.removeItem(k)
           else notice('Egy másik eszköz mentése van érvényben. A helyi változatot külön megőriztük.')
           continue
         }
         save(body,notice,true)
       }catch{}
     }
     label()
   }catch{
     failed=true
     if(owner===undefined)updateCastAccess(null,true)
     status.textContent='Felhő nem elérhető'
     notice('Nem sikerült betölteni a fiók mentéseit. Kapcsolódás után frissítsd az oldalt.')
   }finally{ready=true}
 }
 async function remove(id){
   if(pending.has(id))throw Error('pending')
   const row=rows.get(id)
   if(!row)return
   await call('remove',id,null,row.rev)
   rows.delete(id)
 }
 addEventListener('online',flush)
 addEventListener('pagehide',flush)
 document.addEventListener('visibilitychange',()=>{if(document.hidden)flush()})
 return {init,save,remove,flush,rows,get owner(){return owner},get ready(){return ready},get failed(){return failed},
   report:(id,target)=>call('report',id,null,0,target)}
})()
