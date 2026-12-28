// The preset is reversible. Keep normal casting independent from the island-only pool.
;(()=>{
 const classic=el('classicCast'),room=el('castingRoom')
 classic.innerHTML=`<svg class="horizon" viewBox="0 0 640 86" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
   <defs><linearGradient id="twilight" x2="0" y2="1"><stop stop-color="#83455b"/><stop offset=".62" stop-color="#ffac59"/><stop offset="1" stop-color="#eb7247"/></linearGradient></defs>
   <path fill="url(#twilight)" d="M0 0h640v86H0z"/><circle fill="#fff2b1" cx="494" cy="45" r="32"/>
   <path fill="#9e4b54" d="M300 59l110-38 50 31 16-9 24 13 61-42 79 30v28H300"/>
   <path fill="#273541" d="M0 60V0h374l69 47 36 13m26 0 64-25 71-29v54"/>
   <path fill="#266669" d="M0 60h640v26H0z"/>
   <path class="glints" stroke="#ffd681" stroke-width="2" d="M458 62h60m-42 5h38m-27 4h41m-54 7h30m-60-6h23"/>
   <g fill="#102b2c">${[361,395,415,552,571,594,611,636].map((x,i)=>'<path transform="translate('+x+' 64) scale('+(i%3*.45+.63)+')" d="M0-57L-12-25H-6L-18-6H-3V0H3V-6H18L7-25H12Z"/>').join('')}</g>
   <path fill="#11242b" d="M0 57H410L473 86H0M535 86L587 57H640V86"/>
   <path class="gulls" d="M432 19q6-3 10 2q2-6 10-7m8 10q5-2 8 2q2-5 7-5" fill="none" stroke="#522435" stroke-width="2"/>
 </svg>${islandOriginals.teams.map(emblem).join('')}<span>Eredeti szereplős évad<small>22 exkluzív Sim · Wawanakwa</small><small>Aktív · Vissza a saját válogatáshoz</small></span>`
 classic.onclick=()=>{
   if(draft.original){
     const old=draft.custom
     Object.assign(draft,old&&valid({...draft,...old,title:draft.title.trim()||defaults().title,original:false},true)?
       {...old,ids:constrainCast(old.ids)}:{ids:defaultIds(),teams:defaults().teams})
     delete draft.original
     delete draft.custom
   }else{
     draft.custom={ids:draft.ids,teams:draft.teams}
     draft.original=true
     draft.ids=islandOriginals.members.map(m=>m.id)
     draft.teams=structuredClone(islandOriginals.teams)
   }
   finishEdit()
 }
 const options=values=>Array.from(new Set(values.filter(Boolean))).sort((a,b)=>a.localeCompare(b,'hu')).map(v=>'<option>'+esc(v)+'</option>').join('')
 el('chooseCast').onclick=()=>{
   if(draft.original||!allowedCast?.size)return
   const pool=availableCast()
   let slots=draft.ids.map(id=>allowedCast.has(id)?id:null),page=0
   room.innerHTML=`<header><h2>Szereplőválogatás</h2><button id="emptyCast">Kiürítés</button><button id="fillCast">Véletlen feltöltés</button><button id="dismissCast">Mégse</button></header>
   <div class="castPicks"></div>
   <div class="castControls">
    <input id="castText" type="search" aria-label="Keresés" placeholder="Név vagy készítő…">
    <select id="castGender" aria-label="Nem"><option value="">Minden Sim</option><option value="female">Nő</option><option value="male">Férfi</option></select>
    <select id="castMaker" aria-label="Készítő"><option value="">Minden készítő</option>${options(pool.map(m=>m.createdBy))}</select>
    <select id="castTag" aria-label="Címke"><option value="">Minden címke</option>${options(pool.flatMap(m=>m.tags))}</select>
    <select id="castTrait" aria-label="Tulajdonság"><option value="">Minden tulajdonság</option>${options(Object.values(traits))}</select>
   </div>
   <div class="talentGrid"></div>
   <div class="castNav"><button id="castPrev" aria-label="Előző oldal">←</button><span id="castTotal"></span><button id="castNext" aria-label="Következő oldal">→</button>
    <select id="castSize" aria-label="Oldalméret"><option value="24">24 / oldal</option><option value="48">48 / oldal</option><option value="96">96 / oldal</option></select>
    <button class="go" id="acceptCast"></button></div>`
   const picks=room.querySelector('.castPicks'),grid=room.querySelector('.talentGrid')
   function render(){
     const q=normalized(el('castText').value),maker=el('castMaker').value,tag=el('castTag').value,gender=el('castGender').value,trait=el('castTrait').value
     const hits=pool.filter(m=>normalized(m.name+' '+m.createdBy).includes(q)&&(!gender||gender===m.gender)&&(!maker||maker===m.createdBy)&&(!tag||m.tags.includes(tag))&&(!trait||m.traits.some(t=>traits[t]===trait)))
     const size=+el('castSize').value,total=Math.max(1,Math.ceil(hits.length/size)),n=slots.filter(Boolean).length
     picks.innerHTML=draft.teams.map((team,i)=>'<section style="--ink:'+team.color+'"><b>'+esc(team.name)+'</b>'+slots.slice(i*11,i*11+11).map((id,j)=>id?'<button data-cast="'+esc(id)+'" title="Kivétel · '+esc(byId.get(id).name)+'">'+avatar(byId.get(id))+'</button>':'<span>'+(j+1)+'</span>').join('')+'</section>').join('')
     grid.innerHTML=hits.slice(page*size,(page+1)*size).map(m=>{
       const picked=slots.includes(m.id)
       return '<button data-cast="'+esc(m.id)+'" aria-pressed="'+picked+'" '+(!picked&&n===22?'disabled':'')+' title="'+esc(m.traits.map(t=>traits[t]).join(' · '))+'"><i>'+(picked?'✓':'+')+'</i>'+avatar(m)+'<b>'+esc(m.name)+'</b><small>'+esc(m.createdBy||m.tags[0]||'')+'</small></button>'
     }).join('')||'<p>Nincs találat.</p>'
     el('castTotal').textContent=hits.length+' találat · '+(page+1)+' / '+total
     el('castPrev').disabled=!page
     el('castNext').disabled=page>=total-1
     el('acceptCast').textContent='Kész · '+n+' / 22'
     el('fillCast').disabled=n===22||n>=pool.length
   }
   picks.onclick=grid.onclick=e=>{
     const id=e.target.closest('button')?.dataset.cast
     if(!id||!allowedCast?.has(id))return
     if(slots.includes(id))slots[slots.indexOf(id)]=null
     else if(slots.includes(null))slots[slots.indexOf(null)]=id
     render()
   }
   room.oninput=()=>{page=0;render()}
   el('castPrev').onclick=()=>{page--;render()}
   el('castNext').onclick=()=>{page++;render()}
   el('dismissCast').onclick=()=>room.close()
   el('emptyCast').onclick=()=>{slots.fill(null);render()}
   el('fillCast').onclick=()=>{
     const free=shuffle(pool.map(m=>m.id).filter(id=>!slots.includes(id)))
     slots=slots.map(id=>id??free.pop()??null)
     render()
   }
   el('acceptCast').onclick=()=>{
     if(draft.original||!allowedCast||slots.some(id=>id!==null&&!allowedCast.has(id)))return
     draft.ids=slots;room.close();finishEdit()
   }
   render()
   room.showModal()
   room.scrollTop=0
 }
})()
