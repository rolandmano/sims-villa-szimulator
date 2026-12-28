// The menu receives only results already revealed on air. It never seeks the player.
const resultsBook=(()=>{
 const face=id=>avatar(catalog.cast[id])
 const photo=id=>'<img alt="" class="bookPhoto" src="'+esc(catalog.cast[id].headshot||catalog.cast[id].src)+'">'
 const title=(key,label)=>'<h3>'+menuArt(key)+label+'</h3>'
 const pct=(n,total)=>Math.round(n*100/Math.max(1,total))
 const bar=(n,max,color)=>'<span class="bookTrack"><i style="--width:'+pct(n,max)+'%;--tone:'+color+'"></i></span>'
 const clock=n=>Math.floor(n/60)+':'+pad(n%60)
 const lakeBg='<canvas class="resultLake" aria-hidden="true"></canvas>'
 const stack=ids=>'<div class="bookStack">'+ids.map(id=>'<span title="'+person(id)+'">'+face(id)+'</span>').join('')+'</div>'
 function hero(label,name,subtitle,artwork){
   return '<div class="resultHero">'+lakeBg+'<div class="bookText"><small>'+label+'</small><h2>'+name+'</h2><p>'+subtitle+'</p></div><div class="bookArt">'+artwork+'</div></div>'
 }
 function vote({j,sh},tally,icon){
   const {out,result:{rounds,duel}}=sh
   const total=rounds.flat().length,last=rounds.at(-1),count=last.filter(([,b])=>b===out).length
   const mode=sh.hotel?'A kiesők szavazása':j<13?esc(live.teams[+(out>=11)].name):'Egyéni játék'
   const reason=duel.length?'Sorshúzás döntött · '+duel.map(person).join(', '):
     (rounds.length>1?'Újraszavazás · ':'')+last.length+' voksból '+count+' érkezett rá.'
   const tabs=rounds.length>1?'<div class="roundTabs">'+rounds.map((_,k)=>'<button data-round-tab="'+k+'" aria-pressed="'+(k===rounds.length-1)+'">'+(k?'Újraszavazás':'Első kör')+'</button>').join('')+'</div>':''
   return '<article class="resultPage ballots">'+hero(pad(j+1)+'. epizód · '+mode,person(out)+' búcsúzott',reason,photo(out))+
    '<div class="roundBar">'+title('votes',rounds.length+' kör · '+total+' leadott voks')+tabs+'</div>'+
    rounds.map((r,k)=>{
      const counts=tally(r)
      const rows=counts.map(([id,n])=>{
        const color=k===rounds.length-1&&id===out?'#ff9572':'#69dfc2'
        return '<button class="voteBar" data-candidate="'+id+'" aria-pressed="false" style="--tone:'+color+'">'+face(id)+'<span><b>'+person(id)+'</b>'+bar(n,r.length,color)+'</span><strong>'+n+'<em>'+pct(n,r.length)+'%</em></strong></button>'
      }).join('')
      return '<div class="roundGrid" data-round="'+k+'"'+(k===rounds.length-1?'':' hidden')+'><section class="paper">'+title('ranks','Kapott voksok')+'<p>'+r.length+' szavazó · '+counts.length+' jelölt</p>'+rows+
        '<p class="filterHint">Válassz egy nevet a szavazók szűréséhez.</p></section>'+
        '<section class="paper"><div class="voteTop">'+title('profiles','Ki kire szavazott?')+'<button data-clear hidden>Mind</button></div><div class="ballotList">'+
        r.map(([from,to])=>'<div data-target="'+to+'"><span>'+face(from)+person(from)+'</span>'+icon('next')+'<span>'+face(to)+person(to)+'</span></div>').join('')+
        '</div></section></div>'
    }).join('')+(sh.drill?.campaign?.decisive?'<p>'+person(sh.drill.campaign.listener)+' ígérete hozta meg a többséget '+person(out)+' ellen.</p>':'')+'</article>'
 }
 function mount(root,key){
   const canvas=root.querySelector('.resultLake')
   lake.fit(canvas)
   lake.draw(canvas,4,{style:key==='votes'?2:1,focus:1020,hero:true,ship:.59})
   root.querySelectorAll('.matchReport').forEach(el=>el.open=true)
   const page=root.querySelector('.resultPage')
   page.onclick=e=>{
     const b=e.target.closest('button')
     if(!b)return
     if(b.hasAttribute('data-round-tab')){
       page.querySelectorAll('[data-round-tab]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn===b)))
       page.querySelectorAll('[data-round]').forEach(row=>row.hidden=row.dataset.round!==b.dataset.roundTab)
     }
     const round=b.closest('[data-round]')
     if(!round)return
     const id=b.getAttribute('aria-pressed')==='true'?undefined:b.dataset.candidate
     round.querySelectorAll('[data-candidate]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.candidate===id)))
     round.querySelectorAll('[data-target]').forEach(row=>row.hidden=id!==undefined&&row.dataset.target!==id)
     round.querySelector('[data-clear]').hidden=id===undefined
   }
 }
 // The value behind a bar stays in the simulation's native units, even for formatted times.
 function teamNumbers(n,g){
   switch(n){
     case 2:return g.builders.map(r=>r.total)
     case 3:return g.counts
     case 4:return g.wins
     case 6:return g.finish.map(r=>r.seconds)
     case 7:return g.totals.map((v,k)=>v/g.groups[k].length)
     case 8:return g.legs.map(r=>r.total)
     case 12:return [0,1].map(k=>g.order.find(r=>r.team===k).rank)
     default:return g.totals
   }
 }
 function solo(sh){
   const {ep:{n},banquet,endurance,keys,hide,bike,horror,wild,duet,way,dare,finale}=sh
   const bars=(label,data,key,format,scale)=>{
     const max=scale||Math.max(1,...data.map(r=>r[key]))
     return '<section class="paper soloChart">'+title('trials',label)+'<div>'+data.map(r=>{
       const v=r[key],ids=r.pair||[r.id]
       return '<div class="metricRow">'+stack(ids)+'<b>'+ids.map(person).join(' + ')+'</b>'+bar(v,max,'#63dec0')+'<strong>'+format(v,r)+'</strong></div>'
     }).join('')+'</div></section>'
   }
   switch(n){
     case 14:return '<div class="trialSides">'+banquet.groups.map((ids,k)=>'<section class="paper"><b>'+esc(banquet.tables[k])+' · '+banquet.totals[k]+' pont</b>'+bar(banquet.totals[k],Math.max(...banquet.totals),'#ffbd5c')+stack(ids)+'</section>').join('')+'</div>'
     case 15:return bars('Idő a lengőpadon',endurance.order,'clock',enduranceFilm.clock)
     case 16:return bars('Kulcskeresés ideje',keys.order,'time',clock)
     case 17:return bars('Rejtőzködés ideje',hide.field.slice().sort((a,b)=>b.seconds-a.seconds),'seconds',clock)
     case 18:return bars(bike.retry?'Pótverseny · befutók':'Döntő · befutók',bike.finish.filter(r=>Number.isFinite(r.time)),'time',bikeTime)
     case 19:return bars('Teljesítmény az éjszakán',horror.ranking,'score',v=>v+' / 10',10)
     case 20:return bars('Befogási idő',wild.ranking,'cs',wildTime)
     case 21:return bars('Párosok pontszáma',duet.pairs.map((pair,k)=>({pair,points:duet.points[k]})),'points',v=>v+' pont',3)
     case 24:return bars('Páros összidők',way.rows,'total',duetTime)
     case 25:return bars('Találatok a fénypróbán',dare.warm,'hits',v=>v+' / 3',3)
     case 26:return bars('Időeredmények',finale.rows.slice().sort((a,b)=>a.total-b.total),'total',duetTime)
   }
 }
 function trial(t,scores,note,art,report){
   const {j,game:g,team:w,name}=t,sh=season.shows[j],n=j+1
   let chart,label,visual
   if(w!=null){
     label='Győztes · '+esc(live.teams[w].name)
     visual=emblem(live.teams[w])
     const values=teamNumbers(n,g)
     chart='<div class="trialSides">'+live.teams.map((tm,k)=>{
       const [value,hint]=scores[k]
       return '<section class="paper sideScore" style="--tone:'+tm.color+'"><div>'+emblem(tm)+'<b>'+esc(tm.name)+'</b>'+(k===w?menuArt('ranks'):'')+'</div><strong>'+value+'</strong>'+
        bar(values[k],Math.max(...values),tm.color)+'<p>'+hint+'</p>'+stack(sh.before.filter(id=>+(id>=11)===k))+'</section>'
     }).join('')+'</div>'
   }else{
     let ids=sh.safe
     label='Védettség'
     if(n===14){ids=sh.banquet.winners;label='Öt belépő · '+esc(sh.banquet.tables[sh.banquet.winner])}
     if(n===18){ids=[sh.bike.champion];label='Győztes'}
     if(n===19){ids=[sh.horror.winner.id];label='Győztes'}
     if(n===20){ids=[sh.wild.winner];label='A vacsora nyertese'}
     if(n===24){ids=sh.way.win.pair;label='Győztes páros'}
     if(n===25){ids=sh.dare.finalists;label='Döntősök'}
     if(n===26){ids=sh.after;label='Az évad győztese'}
     if(!ids.length)label='Hármas döntetlen · Nincs védettség'
     else if(n!==14)label+=' · '+ids.map(person).join(' és ')
     visual=ids.length&&ids.length<=2?ids.map(photo).join(''):art
     chart=solo(sh)
     if([18,19,24,25].includes(n))note+=' · Kiesett '+person(sh.out)+'.'
   }
   return '<article class="contest resultPage" data-result="'+j+'">'+hero(pad(n)+'. epizód · '+label,esc(name),note,visual)+chart+
     '<section class="paper fullReport">'+title('chapters','Részletes eredmények')+report+'</section></article>'
 }
 function dashboard(root){
   const {shows,standings}=season
   const votes=shows.filter(s=>s.result)
   const rounds=votes.flatMap(s=>s.result.rounds)
   const ballots=rounds.flat()
   const teams=[season.opening.match,...shows.map(sh=>sh.watch||sh.dodge||sh.talent||sh.forest||sh.courage||sh.canoe||sh.paint||sh.kitchen||sh.trust||sh.drill||sh.extreme).filter(Boolean)]
   const cast=standings.map((id,j)=>{
     const exits=shows.filter(s=>s.out===id).map(s=>s.ep.n)
     const played=shows.filter(s=>s.before.includes(id)||s.returned.includes(id)).length
     const wins=teams.filter((g,i)=>g.winner===+(id>=11)&&shows[i+1].before.includes(id)).length
     return {id,rank:j+1,played,exits,wins,safe:shows.filter(s=>s.safe.includes(id)).length,
       received:ballots.filter(([,to])=>to===id).length,sent:ballots.filter(([from])=>from===id).length}
   })
   const counters=[['episodes',shows.length,'Epizód'],['profiles',cast.length,'Versenyző'],['votes',votes.length,'Szavazás'],['chapters',ballots.length,'Leadott voks'],['memories',rounds.length-votes.length,'Újraszavazás']]
   const top=cast.slice(0,3)
   const podium='<div class="runCover bookPodium"><canvas></canvas><div class="podiumName"><small>'+esc(live.title)+' · Évadstatisztika</small><h2>'+person(top[0].id)+'</h2><b>'+menuArt('ranks')+'Az évad győztese · 100 000 $</b></div>'+
     top.map(({id,rank})=>'<figure class="podiumPlace place'+rank+'">'+photo(id)+'<figcaption>'+rank+'. '+person(id)+'</figcaption></figure>').join('')+'</div>'
   const numbers='<div class="tally reportTotals">'+counters.map(([k,n,label])=>'<div class="panel">'+menuArt(k)+'<span><strong>'+n+'</strong>'+label+'</span></div>').join('')+'</div>'
   const teamChart='<section class="panel">'+title('teams','Csapatverseny')+
     live.teams.map((tm,k)=>{
       const wins=teams.filter(g=>g.winner===k).length
       return '<div class="teamScore">'+emblem(tm)+'<b>'+esc(tm.name)+'</b><strong>'+wins+' / '+teams.length+'</strong></div>'+bar(wins,teams.length,tm.color)
     }).join('')+'<p>Győztes csapat epizódonként</p><div class="winStrip">'+teams.map(({winner},k)=>{
       const tm=live.teams[winner]
       return '<span style="--tone:'+tm.color+'" title="'+pad(k+2)+'. epizód · '+esc(tm.name)+'">'+emblem(tm)+pad(k+2)+'</span>'
     }).join('')+'</div></section>'
   const records='<section class="panel">'+title('popular','Évadrekordok')+
     [['safe','Legtöbb védettség'],['received','Legtöbb kapott voks'],['wins','Legtöbb csapatgyőzelem']].map(([key,label])=>{
       const max=Math.max(...cast.map(r=>r[key])),ids=cast.filter(r=>r[key]===max).map(r=>r.id)
       return '<div class="bookRecord"><div><b>'+label+'</b><span>'+ids.map(person).join(', ')+'</span></div>'+stack(ids.slice(0,4))+'<strong>'+max+'</strong></div>'
     }).join('')+'</section>'
   const rankings='<section class="panel finishTable">'+title('ranks','Végeredmény')+
     '<div class="resultsScroll"><table><thead><tr>'+[['rank','Hely'],[null,'Versenyző'],[null,'Csapat'],['played','Epizódok'],['wins','Csapatgyőzelem'],['safe','Védettség'],['sent','Leadott voks'],['received','Kapott voks'],[null,'Kiesés']].map(([key,label])=>'<th scope="col">'+(key?'<button data-sort="'+key+'">'+label+'</button>':label)+'</th>').join('')+
     '</tr></thead><tbody></tbody></table></div><p>A nevek megnyitják a játékos évadlapját. A csapatgyőzelmek az aktív tagság idejére vonatkoznak. A védettség az összevonás utáni egyéni és páros védelmet jelzi. A voksokba az újraszavazások is beleszámítanak.</p></section>'
   const episodes='<section class="panel">'+title('episodes','Az évad története')+'<div class="yearEpisodes">'+shows.map((s,i)=>'<button data-episode="'+i+'"><small>'+pad(i+1)+'. epizód</small>'+esc(s.ep.title)+'<span>'+(i===25?'Győztes · '+person(top[0].id):s.out==null?'Nincs kieső':'Távozott · '+person(s.out))+'</span></button>').join('')+'<button class="go" data-episode="26">27. különkiadás →</button></div></section>'
   root.innerHTML='<header><button id="toStudio">← Évadszerkesztő</button><button id="toShelf">Évadaim</button><button id="toFinal" class="go">Vissza az adáshoz</button></header>'+
     podium+numbers+'<div class="seasonSplit">'+teamChart+records+'</div>'+
     '<section class="panel" id="bookFocus"><div class="voteTop">'+title('profiles','Játékos évadlapja')+
     '<select id="bookSelect" aria-label="Versenyző">'+cast.map(r=>'<option value="'+r.id+'">'+r.rank+'. '+person(r.id)+'</option>').join('')+'</select></div><div id="bookJourney"></div></section>'+rankings+episodes
   function focus(id){
     const r=cast.find(c=>c.id===id)
     const tm=live.teams[+(id>=11)]
     el('bookSelect').value=id
     const received=shows.map(s=>s.result?.rounds.flat().filter(([,to])=>to===id).length||0)
     const max=Math.max(1,...received)
     const chart=shows.map((s,k)=>{
       const out=s.out===id,back=s.returned.includes(id),safe=s.safe.includes(id),active=s.before.includes(id)||back
       const status=out?'Kiesés':back?'Visszatérés':safe?'Védettség':active?'Versenyben':'Kiesett'
       return '<span class="'+(out?'lost':safe?'immune':back?'returned':active?'active':'absent')+'" title="'+pad(k+1)+'. epizód · '+status+' · '+received[k]+' kapott voks"><i style="--height:'+pct(received[k],max)+'%"><b>'+(received[k]||'')+'</b></i><em>'+pad(k+1)+'</em></span>'
     }).join('')
     const summary=(ix,heading)=>{
       const counts=new Map()
       for(const pair of ballots)if(pair[ix]===id)counts.set(pair[1-ix],(counts.get(pair[1-ix])||0)+1)
       return '<div><b>'+heading+'</b><div class="peerVotes">'+([...counts].sort((a,b)=>b[1]-a[1]).map(([peer,n])=>'<span>'+face(peer)+person(peer)+' <strong>'+n+'×</strong></span>').join('')||'Nincs szavazat')+'</div></div>'
     }
     el('bookJourney').innerHTML='<div class="journey"><div class="journeyName">'+face(id)+'<div><strong>'+person(id)+'</strong><b style="color:'+tm.color+'">'+r.rank+'. hely · '+esc(tm.name)+'</b></div></div><div><b>Kapott voksok epizódonként</b><div class="historyBars">'+chart+'</div><div class="legend"><span>Védettség</span><span>Kiesés</span><span>Visszatérés</span></div></div></div>'+
       '<div class="seasonSplit">'+summary(0,'Kire szavazott? · '+r.sent)+summary(1,'Kiktől kapott voksot? · '+r.received)+'</div>'
   }
   function sort(key,asc){
     root.querySelectorAll('[data-sort]').forEach(b=>b.parentElement.setAttribute('aria-sort',key===b.dataset.sort?asc?'ascending':'descending':'none'))
     root.querySelector('tbody').innerHTML=cast.slice().sort((a,b)=>(a[key]-b[key])*(asc?1:-1)).map(r=>{
       const tm=live.teams[+(r.id>=11)]
       return '<tr data-rank="'+r.rank+'"><td>'+r.rank+'.</td><td><button data-player="'+r.id+'">'+face(r.id)+person(r.id)+'</button></td><td title="'+esc(tm.name)+'">'+emblem(tm)+'</td><td>'+r.played+'</td><td>'+r.wins+'</td><td>'+r.safe+'</td><td>'+r.sent+'</td><td>'+r.received+'</td><td>'+(r.rank===1?'Győztes':r.exits.map(n=>n+'.').join(' / '))+'</td></tr>'
     }).join('')
   }
   root.querySelector('.finishTable').onclick=e=>{
     const b=e.target.closest('button')
     if(!b)return
     if(b.dataset.sort)sort(b.dataset.sort,b.parentElement.getAttribute('aria-sort')==='descending')
     if(b.dataset.player!=null){
       focus(+b.dataset.player)
       el('bookFocus').scrollIntoView({block:'start',behavior:reduced.matches?'auto':'smooth'})
     }
   }
   el('bookSelect').onchange=e=>focus(+e.target.value)
   focus(top[0].id);sort('rank',true)
 }
 return {trial,vote,mount,dashboard}
})()
