// Episode 13. The shot list holds every attempt, including the score at each cut.
function extremeEpisode({groups,cast,teams,setup,bonds,previous,rng,scores}){
 const shots=[],events=[]
 const team=id=>Number(groups[1].includes(id)),name=id=>cast[id].name
 const has=(id,...traits)=>cast[id].traits.some(x=>traits.includes(x))
 const clamp=n=>Math.max(0,Math.min(10,n))
 const add=(kind,label,headline,text,people,seconds,music,offset,extra={})=>
   shots.push({kind,label,headline,text,people,seconds,music,offset,...extra})
 function trust(a,b,title,v){
   const previous=bonds[a][b],value=conversationValue(cast,a,b,v)
   bonds[a][b]+=value;bonds[b][a]+=value
   const e={a,b,title,previous,value,after:bonds[a][b]}
   events.push(e)
   return e
 }
 function chat(location,label,story,a,b,line,reply,at,v,music='windup'){
   const where={location,team:team(a),story}
   add('dialogue',label,name(a),line,[a,b],6,music,at,{...where,chapter:story})
   add('dialogue',label,name(b),reply,[b,a],6,music,at+6,{...where,reverse:true,event:trust(a,b,story,v)})
 }
 function booth(id,subject,text,take){
   add('confession','Vallomásfülke',name(id),text,[id],8,'booth',take*8,{team:team(id),take,subject})
 }

 const all=groups.flat()
 const close=(a,b)=>bonds[a][b]+bonds[b][a]
 const closest=(id,ids)=>ids.filter(i=>i!==id).sort((a,b)=>close(id,b)-close(id,a))[0]
 const friend=previous.shots.find(s=>s.ritual==='friend').people[0]
 const room=closest(friend,groups[team(friend)])??closest(friend,all)
 const champ=previous.drill.champion
 const pal=closest(champ,all)
 const [a,b]=rng.shuffle(groups.slice().sort((x,y)=>y.length-x.length)[0].filter(id=>![friend,room,champ,pal].includes(id)))
 const campaign=previous.drill.campaign
 chat('cabin','Faház · 06:55','Az utolsó ébresztő',friend,room,
   'Nem fújt a síp. Egy pillanatig azt hittem, '+name(previous.out)+' még ott alszik a túloldalon.',
   campaign?.decisive?'Még mindig hallom, mit ígértek tegnap este a priccs mellett. Egyetlen szóval eldőlt az egész.':'Ma reggel senki nem kérte kölcsön a zoknimat. Kezd túl nagy lenni ez a ház.',0,3)
 chat('mess','Ebédlő · 07:25','A cölöp bajnoka',champ,pal,
   'Arra ébredtem, hogy fél lábon állok az ágy mellett. Még mindig azt hiszem, a Séf figyel.',
   'Figyel is. Épp most tette a tányérodra azt az egyetlen szál virslit. Szerintem ez a díjad.',12,2)
 chat('pier','Stég · 08:05','Kié lesz a zászló?',a,b,
   'Tegnap este láttam, hogy a Séf leoldotta a kötelet a zászlórúdról. Szerinted vége a csapatoknak?',
   'Ha igen, akkor mondd meg most. Holnap is mellém állsz, ha már nem kötelező?',24,-2)
 booth(b,a,'Volt egy kis szünet, mielőtt válaszolt. Annyi idő alatt pont ki lehet találni egy nagyon szép hazugságot.',0)
 chat('pier','Csónakház · 08:30','Csomó a sarkán',a,b,
   'Nézd, kötöttem egy csomót a zászló sarkára. Ha visszajövünk, megkeressük együtt. Jó?',
   'Rendben. De előbb magyarázd meg, mit keres egy repülőgép a tó fölött.',36,4)
 const solo=groups.find(g=>g.length===1)?.[0]
 const seats=Math.ceil(Math.max(...groups.map(g=>g.length))/3)
 function host(chef,title,text,at){
   add('presenter','Extrém sportok',title,text,[],8,'takeoff',at,
     {role:chef?setup?.guide:setup?.host,location:'pier',chapter:title})
 }
 host(false,'Az utolsó csapatzászló','Visszakaptam a műsort! Ma még a két zászlóért versenyeztek. Holnap már csak a saját nevetek lesz a táblán.',0)
 host(true,'Három pálya','Ejtőernyő, gördeszka, vízisí. Számonként mindkét oldal '+seats+' alkalommal indul. A csapatotokból mindenki kerüljön sorra, mielőtt valaki újra indul!',8)
 host(false,'A tó duplán számít','Mutatványonként tíz pontot kaphattok. A vízen megduplázom! Ha az összpontszám egyezik, jön egy utolsó célugrás.',16)
 if(solo!=null)host(false,'Egyetlen csapattag',name(solo)+' egyedül maradt, így ma védett. A túloldal szavaz. Ha ők nyernek, a legjobbjuk is védett lesz.',24)
 const sports=[
   {key:'chute',title:'Ejtőernyős célugrás',music:'freefall',traits:['okos','beketuro','kalandvagyo'],goal:'plan',
    rule:'A céltábla közepe tíz pont. Minden fél méter eltérés egy pont mínusz. Figyeljétek a szélzsákot!',
    start:['A gépből akkora az egész tó, mint egy kávéscsésze!','Azt hittem, a motor hangos. Aztán meghallottam magamat.','A felhők fölött még nagyon jó ötletnek tűnt.','Innen még a tegnapi két cölöpöt is látom!','Remélem, a pilóta nem kérdezi meg, kérek-e retúrt.','A zászlók között az a pötty lenne a cél?','A cipőfűzőmet most már így hagyom.','Ha integettek, legalább tudom, merre van a part!'],
    cue:['Megvan az ernyő! Most már csak a célt kell megtalálnom.','Én jobbra mennék, de a szélnek más terve van!','Egy sirály éppen megelőzött. Ő tud valamit.','Látom a sárga kört! Most már ne mozdítsátok el!'],
    cheer:['Megfordult a szélzsák!','Ott a kör, már majdnem fölötte vagy!','A zászlót nézd, abból látod a szelet!','Még egy kicsit a közepe felé!','Pont felém sodródsz!', 'A sárga kör fölé!', 'Most fordul a szél!', 'Már látom a cipődet!'],
    good:['Talált! Még a cipőm is száraz maradt!','Ezt a koppanást a gépen is hallották!'],
    bad:['Kérhetek még egy kört? Most már tudom, hol van a cél.','Legközelebb a szélzsákot hozom magammal.']},
   {key:'pipe',title:'Gördeszkás félcső',music:'wheelsUp',traits:['hiperaktiv','gymrat','versengo'],goal:'bold',
    rule:'Öt pont a levegőben bemutatott trükkért, öt a leérkezésért. A deszkának is veletek kell visszajönnie!',
    start:['A rámpa tetejéről ez inkább szakadéknak látszik.','A jobb oldali peremnél elengedem a féket. Ja, ezen nincs is!','Négy kerék. Két láb. Eddig minden megvan.','Ha ezt megcsinálom, hazaviszem a deszkát.','Azt mondták, guruljak le. Eddig értem.','Felírtam a trükköt a tenyeremre. Már elmosódott.','Most jól jönne két pótkerék.','Megígértem, hogy megpróbálom a dupla fordulatot.'],
    cue:['Még egy lendület, aztán fel a perem fölé!','Most jön az a rész, amit csak fejben gyakoroltam.','Érzem a ritmust. Ne szóljatok hozzám egy pillanatig!','A túloldalon mintha magasabb lenne a fal.'],
    cheer:['Ott repül a deszka is!','Ezt hogy fogja visszatenni a lába alá?','Nézzétek, milyen magasan van!','Ezt még egyszer látni akarom!','Jön a fordulat!', 'A kerekeket nézzétek!', 'Vissza a rámpára!', 'Most kapd el a ritmust!'],
    good:['Mind a négy kerék egyszerre ért le. Hallottátok?','Még a végén tényleg megtanulok gördeszkázni.'],
    bad:['A deszka és én másképp képzeltük a befejezést.','Kicsit megbillentem. Jó, nagyon.']},
   {key:'ski',title:'Vízisíugrás',music:'towrope',traits:['gymrat','kalandvagyo','hiperaktiv'],goal:'win',
    rule:'Minden két méter egy pont, legfeljebb tíz. Ezt duplázzuk meg. A landolásnál nézzétek a bójákat!',
    start:['A Séf vezet? Ezt az apróságot miért csak most tudom meg?','A motor már jár. A térdem is.','Azt a nagy hullámot ugye megvárjuk? Nem várjuk meg.','Na, még egyszer a zászlóért!','Ha leesik a napszemüvegem, valaki kapja el!','Azt hittem, ez a kötél hosszabb.','Még a hajó is remeg. Vagy ez én vagyok?','A stégről sokkal közelebb volt az ugrató.'],
    cue:['Ott az ugrató, most már látom a tetejét!','Gyorsulunk! A parton maradt a hangom fele!','A piros bójáig akarok repülni!','Azt hiszem, a Séf most kapcsolt rá igazán!'],
    cheer:['Még mindig a levegőben van!','Onnan már látszik az egész tábor!','Nézzétek a bójákat! Ez messzire megy!','Gyerünk, még egy métert!','Már az elsőt nézem!', 'Végig számolom!', 'Eddig én is látom!', 'Gyerünk, repülj még!'],
    good:['Akkorát csattant a léc, hogy a halak is tapsoltak!','A partról kisebbnek tűnt ez a hullám!'],
    bad:['A tó ízét már jól ismerem. A távolságot mondjátok!','Nem erre a bójára gondoltam.']}
 ]
 const totals=[0,0],runs=[],rounds=[],stats=cast.map(()=>({count:0,sum:0}))
 const queues=[[],[]]
 function choose(k,sport){
   if(!queues[k].length)queues[k]=rng.shuffle(groups[k])
   const list=queues[k]
   const fit=id=>2*has(id,...sport.traits)+pursues(cast[id],sport.goal)
   list.sort((i,j)=>fit(j)-fit(i))
   return list.shift()
 }
 function attempt(k,index,slot,duel=false){
   const sport=sports[index],id=choose(k,sport)
   const buddy=closest(id,groups[k])??closest(id,all)
   const help=team(buddy)===k&&bonds[id][buddy]>2
   const boost=has(id,...sport.traits)+pursues(cast[id],sport.goal)+Number(help)
   const risk=rng.chance(.3+.23*has(id,'versengo','kalandvagyo')+.12*pursues(cast[id],'bold'))
   const slip=rng.chance(.19+.15*risk+.1*has(id,'ugyetlen')-.05*boost)
   const trick=Math.min(5,2+rng.int(3)+Number(risk)+Number(boost>1))
   const landing=slip?rng.int(2):Math.min(5,3+rng.int(3)+Number(help))
   const raw=index===1?trick+landing:clamp(4+rng.int(5)+boost+2*risk-4*slip)
   const metric=index===0?(10-raw)*50+rng.int(50):index===2?raw*2:null
   const points=raw*(index===2?2:1)
   const before=totals.slice()
   if(!duel){
     totals[k]+=points
     stats[id].count++;stats[id].sum+=raw
   }
   const run={id,k,buddy,index,slot,track:sport.key,title:sport.title,duel,risk,slip,trick,landing,raw,metric,points,before,after:totals.slice()}
   runs.push(run)
   return run
 }
 function air(r,number){
   const sport=sports[r.index],{id,buddy,k,slot}=r
   const event=team(buddy)===k?trust(id,buddy,r.slip?'Biztatás a hiba után':'Szurkolás a parton',r.slip?2:3):null
   const response=r.raw>=7&&!r.slip?sport.good:sport.bad
   const opening=r.duel?(k?'Csak egy centivel kell közelebb érnem.':'Egyetlen ugrás. Csak a kör közepét nézem.'):sport.start[number]
   const calls=['látod, merre fúj a szél?','figyeld a deszkát a fordulónál!','számold nekem a bójákat!']
   const cue=sport.cue[number]??name(buddy)+', '+calls[r.index]
   const reaction=[
     response[k],response[k],name(buddy)+', ezt láttad?',r.points+' pont! Ennyit írhattok fel mellém.',
     'Megvan! Mennyi az állás?', 'Most már levegőt is vehetek.', 'Ezt otthon úgysem hiszik el.', 'Hú, hogy remeg a lábam!'
   ][number]
   const lines=[
     [id,opening],[id,cue],[buddy,sport.cheer[number]],
     [id,r.duel?'Mennyit mértek? Innen nem látom!':reaction]
   ]
   const title=(r.duel?'Szétugrás':sport.title)+' · '+name(id)
   add('sport',teams[k]+' · '+(r.duel?'Ráadás':(slot+1)+'/'+seats),title,name(id)+' a pályán.',[id,buddy],16,
     r.duel?'tiebreak':sport.music,number*16,{stunt:sport.key,team:k,run:r,lines,event,chapter:title})
 }
 for(const [index,sport] of sports.entries()){
   const before=totals.slice(),first=Number(before[1]<before[0])
   const hint=index===2?(before[0]===before[1]?'Fej fej mellett értek a tóhoz!':teams[first]+', '+Math.abs(before[1]-before[0])+' pont a hátrányotok. Ti kezdtek!'):''
   if(hint)host(false,'Állás a döntő előtt',hint,56)
   add('presenter',sport.title,sport.title,sport.rule,[],8,'takeoff',32+8*index,
     {chapter:sport.title,role:index===1?setup?.guide:setup?.host,location:'pier',brief:index})
   for(let j=0;j<seats*2;j++){
     const r=attempt((first+j)%2,index,Math.floor(j/2))
     air(r,j)
   }
   rounds.push({title:sport.title,before,after:totals.slice()})
   const best=runs.filter(r=>r.index===index).sort((a,b)=>b.raw-a.raw)[0]
   const lines=[['host',teams[0]+' '+totals[0]+', '+teams[1]+' '+totals[1]+' pont.'],
     ['host',[
       name(best.id)+' a levegőben! A szél az utolsó pillanatban is beleszól.',
       name(best.id)+' a perem fölött! Figyeljétek, mikor fordul vissza a deszka!',
       name(best.id)+' ugrása '+best.metric+' métert ért. Számoljátok a bójákat!'
     ][index]]]
   add('sport','Lassítás',sport.title,'Visszajátszás · '+name(best.id),[best.id,best.buddy],8,'slowMotion',index*8,
     {stunt:'replay',run:best,roundScore:totals.slice(),team:best.k,chapter:'Lassítás · '+sport.title,lines})
   if(index===0)booth(best.id,best.buddy,'Az ernyő alatt csak a szelet hallottam. Aztán egyszer csak felismertem egy hangot a parton. Attól megnyugodtam.',1)
   if(index===1)booth(best.id,best.buddy,'Ma még együtt számoljuk a pontokat. Holnap lehet, hogy pont azzal kell megküzdenem, aki most a leghangosabban szurkolt.',2)
 }
 let duel=null
 if(totals[0]===totals[1]){
   host(false,'Szétugrás','Pontazonosság! Még egy ugrás a gépből. Most centire mérünk. Aki közelebb ér földet a középponthoz, nyer.',64)
   duel=groups.map((_,k)=>attempt(k,0,0,true))
   if(duel[0].metric===duel[1].metric)duel[1].metric+=duel[1].metric%50===49?-1:1
   duel.forEach(air)
 }
 const winner=duel?Number(duel[1].metric<duel[0].metric):Number(totals[1]>totals[0]),loser=1-winner
 for(const id of all)scores[id]=.18*scores[id]+8*stats[id].sum/stats[id].count
 const bestOf=k=>groups[k].slice().sort((i,j)=>stats[j].sum/stats[j].count-stats[i].sum/stats[i].count)[0]
 const leader=bestOf(winner)
 // If a flag has a single remaining member, the other side votes for individual survival.
 const shield=solo!=null&&team(solo)===loser?leader:null
 const voters=shield==null?groups[loser]:groups[winner].filter(id=>id!==leader)
 const verdict=duel?'A szétugrás döntött!':Math.abs(totals[0]-totals[1])+' ponttal nyertetek!'
 add('sport','Védettség',teams[winner],totals.join(' – ')+' pont · '+(duel?duel.map(r=>r.metric).join(' – ')+' cm':name(leader)+' volt a legjobb átlagú versenyző.'),groups[winner],8,'lastColors',0,
   {stunt:'result',chapter:'Az utolsó csapatgyőzelem',team:winner,verdict,shield})
 const ally=closest(leader,groups[winner])??closest(leader,all)
 chat('pier','Stég · 18:20','A dobogó után',leader,ally,
   'A végén már csak a partot néztem. Kíváncsi voltam, ott leszel-e még, mire visszaérek.',
   'Most is itt vagyok. És ha a Séf megkérdezi, a törölköző már eleve ilyen vizes volt.',8,4,'lastColors')
 const critic=voters.slice().sort((i,j)=>scores[j]-scores[i])[0]
 const tense=voters.filter(i=>i!==critic).sort((i,j)=>close(critic,i)-close(critic,j))[0]
 chat('cabin','Faház · 19:10','Holnap már ellenfelek?',tense,critic,
   'Most már azt számolod, ki ellen lenne nehéz nyerni egyedül? Még ott a zászló a házon.',
   voters.length===2?'Ketten vagyunk. Ma a boríték dönt, nem én.':'Pont ezért kérdezem. Ha holnap egymás ellen indulunk, akkor is szólsz, ha valamit rosszul csinálok?',20,-4,'lastColors')
 booth(critic,tense,'Eddig örültem, ha valaki gyorsabb volt nálam. Ma először azon kaptam magam, hogy ettől félek.',3)
 return {shots,events,groups,knot:{team:team(a),pair:[a,b]},runs,rounds,stats,seats,totals,winner,loser,duel,leader,voters,shield}
}
