// The wallet tracks episode endings independently of the viewer's current bookmark.
const islandReward=(()=>{
 const db=window.islandDb
 const prize=el('islandPrize')
 let account, active, ready=false
 if(db){
   prize.hidden=false
   db.auth.onAuthStateChange((event,session)=>{
     ready=true
     account=session?.user.id
     if(active&&active.run.reward.owner===undefined){
       active.run.reward.owner=account||null
       active.save()
     }
     if(active&&event!=='TOKEN_REFRESHED')setTimeout(()=>sync(active),0)
   })
 }
 function attach(run,shows,notice,save){
   active=null
   if(!db||run.viewer||run.closed&&!run.reward)return
   if(!run.reward)run.reward={completed:[],step:-1}
   if(ready&&run.reward.owner===undefined)run.reward.owner=account||null
   const state={run,shows,notice,save,busy:false,failed:false}
   active=state
   sync(state)
 }
 function update(state){
   if(active!==state)return
   const box=el('rewardStatus')
   if(!box)return
   const {owner,step,completed}=state.run.reward
   const missing=state.shows.findIndex((_,i)=>!completed.includes(i+1))
   box.querySelector('strong').textContent=step===26&&owner===account?'+100 Villa Coin':'Évadjutalom'
   box.querySelector('span').textContent=!ready?'Fiók ellenőrzése…':!owner?'Vendégként ehhez az évadhoz nem jár jutalom.':
     account!==owner?'A jutalomhoz jelentkezz be az évadot indító fiókba.':
     step===26?'A jutalmat jóváírtuk a fiókodban.':
     missing>=0?'A jutalomhoz fejezd be a kimaradt részeket. Innen folytasd: '+(missing+1)+'. epizód.':
     state.failed?'A jóváírás még nem sikerült. Ellenőrizd a kapcsolatot.':
     'Eredmények ellenőrzése · '+Math.max(0,step)+' / 26'
   box.querySelector('button').hidden=!state.failed||account!==owner
 }
 function report(root){
   if(!active)return
   const box=prize.cloneNode(true)
   box.id='rewardStatus'
   box.setAttribute('role','status')
   box.querySelector('svg').remove()
   const retry=document.createElement('button')
   retry.textContent='Újra'
   retry.onclick=()=>sync(active)
   box.append(retry)
   root.querySelector('header').after(box)
   update(active)
 }
 async function sync(state){
   if(!state||active!==state||state.busy)return
   const {run,shows,notice,save}=state
   const r=run.reward
   update(state)
   if(!account||r.owner!==account||r.step===26)return
   state.busy=true
   state.failed=false
   try{
     while(state===active&&account===r.owner&&r.step<26){
       const n=r.step+1
       if(n&&!r.completed.includes(n))break
       const {data,error}=await db.rpc('sv_tdi',{p_owner:r.owner,p_id:run.id,p_step:n,
         p_alive:n?shows[n-1].after:shows[0].before}).abortSignal(AbortSignal.timeout(15000))
       if(error)throw error
       if(data?.wait>0){
         await new Promise(resolve=>setTimeout(resolve,data.wait*1000))
         continue
       }
       if(!Number.isInteger(data?.step)||data.step<n||data.step>26)throw Error('Érvénytelen válasz')
       r.step=data.step
       save()
       if(r.step===26&&active===state&&account===r.owner){
         notice('Évad teljesítve · +100 Villa Coin jóváírva')
       }
       update(state)
     }
   }catch{
     state.failed=true
     if(active===state&&run.closed)notice('A jutalom ellenőrzése függőben van. A statisztikánál újrapróbálhatod.')
   }finally{
     state.busy=false
     update(state)
   }
 }
 function record(run,e,i){
   if(!active||active.run!==run||run.reward.owner===null||e<0||e>=26)return
   const shots=active.shows[e].shots
   if((e===25?shots[i]?.finalCut!=='end':i!==shots.length-1)||run.reward.completed.includes(e+1))return
   run.reward.completed.push(e+1)
   sync(active)
 }
 addEventListener('online',()=>sync(active))
 return {attach,report,record}
})()
