// The same audition, stage marks and friendships drive the edit and the ballot.
function talentEpisode({groups,cast,teams,setup,bonds,previous,rng,scores}){
 const acts=[],events=[],shots=[],ids=groups.flat(),totals=[0,0]
 const team=i=>Number(groups[1].includes(i)),name=i=>cast[i].name
 const has=(i,...tags)=>cast[i].traits.some(x=>tags.includes(x))
 const add=(kind,label,headline,text,people,seconds,music,offset,other={})=>
   shots.push({kind,label,headline,text,people,seconds,music,offset,...other})
 const stage=(show,label,headline,text,people,seconds,music,offset,other={})=>
   add('theatre',label,headline,text,people,seconds,music,offset,{show,chapter:headline,...other})
 function change(a,b,title,value){
   value=conversationValue(cast,a,b,value)
   const previous=bonds[a][b]
   bonds[a][b]+=value;bonds[b][a]+=value
   const e={title,a,b,previous,value,after:bonds[a][b]}
   events.push(e)
   return e
 }
 function talk(label,story,location,a,b,text,reply,at,v){
   const opts={story,location,team:team(a)}
   add('dialogue',label,name(a),text,[a,b],6,'wings',at,opts)
   add('dialogue',label,name(b),reply,[b,a],6,'wings',at+6,{...opts,reverse:true,event:change(a,b,story,v)})
 }
 const booth=(i,subject,text,take)=>add('confession','Vallomásfülke',name(i),text,[i],7,'booth',take%4*8,{take,subject,team:team(i)})
 const {out,dodge}=previous
 const buddy=previous.shots.find(s=>s.ritual==='friend').people[0]
 const saved=previous.shots.find(s=>s.ritual==='last').people[0]
 const room=saved===buddy?previous.after.find(i=>team(i)===team(buddy)&&i!==buddy):saved
 const voted=previous.result.rounds[0].some(([i,j])=>i===room&&j===out)
 stage('dawn','05  /  Hatodik nap','Rivaldafény','A tóparti színpad · 06:40',[],6,'wings',0)
 talk('Faház · 07:10','A lelátó alatt','cabin',buddy,room,
   name(out)+' tegnap a lelátó alatt hagyta a kabátját. Ma reggel még utána akartam kiabálni, hogy itt van.',
   voted?'Én is rá szavaztam. Most meg ott lóg a kabátja az ágyam végében. Segítesz becsomagolni?':'A zsebében találtam két jegyet a ma esti műsorra. Üljünk majd egymás mellé!',6,voted?-2:3)
 booth(room,buddy,voted?'Nem így akartam elmondani. De ahogy ott álltunk a kabáttal, többé nem tudtam hallgatni.':'Jó lenne ma úgy hazajönni a színpadról, hogy egyikünknek sem kell csomagolnia.',1)
 const hero=dodge.hero,partner=rng.pick(groups[team(hero)].filter(i=>i!==hero))
 talk('Ebédlő · 08:05','A reggeli zenekar','mess',hero,partner,
   'Tegnap még a labdától zengett a pálya. Ma egyetlen kanállal el tudom érni ugyanezt. Figyelj!',
   'A bögrémnek egész szép hangja van. Megvárnád legalább, amíg kiiszom belőle a kakaót?',18,2)
 add('presenter','Műsorvezető','Ma tiétek a színpad','Csapatonként három fellépőt kérek! A próba után szavaztok. Magatokra tilos. Tudom, én is magamra szavaznék.',[],7,'spotlight',0,{role:setup?.host,location:'pier',chapter:'Tehetségkutató · Válogatás'})
 const styles=[
   ['drums','Hordódob','A tábor pulzusa',['hiperaktiv','gymrat','versengo']],
   ['glass','Pohárzene','Eső a tavon',['okos','gondoskodo','cuki']],
   ['trick','Bűvészet','A csillagok kalapja',['manipulativ','strategiaz','kiserteties']],
   ['mic','Stand-up','A tábor hangjai',['bohoc','karizmatikus','pletykas']],
   ['lights','Fényrajz','Égi róka',['introvertalt','cuki','dramai']],
   ['deck','DJ-szett','Hullámtörés',['diva','laza','flortos']]
 ]
 // Each team auditions different acts. One nominee per act makes the final.
 const order=rng.shuffle(styles.filter((_,i)=>i!==3))
 order.splice(2+rng.int(2),0,styles[3])
 const first=rng.int(2)
 const auditions=order.map(([key,title,work,tags],k)=>{
   const side=(first+k)%2
   return {key,title,work,side,tags,entries:[]}
 })
 const alternates=[]
 let rehearsal=0
 for(const [side,g] of groups.entries()){
   const slots=auditions.filter(x=>x.side===side)
   const queue=rng.shuffle(g)
   // Everyone gets an audition. Distribute candidates evenly and prefer their strongest slot.
   for(const id of queue){
     const n=Math.min(...slots.map(s=>s.entries.length))
     const free=rng.shuffle(slots.filter(s=>s.entries.length===n))
     const slot=free.find(s=>has(id,...s.tags))||free[0]
     const nerves=setup?.profiles?.[cast[id].id]?.fear?.toLowerCase().includes('szerepl')||has(id,'introvertalt')
     slot.entries.push({id,nerves,fit:has(id,...slot.tags),votes:0,practice:4+rng.int(6)+2*pursues(cast[id],'stage')+Number(has(id,...slot.tags))})
   }
   for(const slot of slots){
     slot.ballots=g.map(voter=>{
       const pool=slot.entries.filter(e=>e.id!==voter)
       const e=rng.weightedPick(pool,pool.map(e=>Math.max(1,e.practice+bonds[voter][e.id])))
       e.votes++
       return [voter,e.id]
     })
     slot.entries.sort((a,b)=>b.votes-a.votes||b.practice-a.practice)
     slot.pick=slot.entries[0]
   }
   const extra=slots.flatMap(s=>s.entries.slice(1)).sort((a,b)=>b.votes-a.votes||b.practice-a.practice)[0]
   alternates.push(extra.id)
   for(const slot of slots){
     const candidates=rng.shuffle(slot.entries)
     stage('tryout','Hangbeállás · '+teams[side],slot.title,'Próbaszínpad',candidates.map(e=>e.id),
       candidates.length*2,'soundcheck',rehearsal,{candidates,slot,team:side,chapter:'Próba · '+teams[side]+' · '+slot.title})
     rehearsal+=candidates.length*2
   }
   const chosen=slots.map(s=>s.pick.id)
   stage('cast','Válogatás · '+teams[side],'A három fellépő','A próbaterem szavazatai',chosen,8,'spotlight',7+side*8,
     {team:side,slots,chapter:'Fellépők · '+teams[side]})
 }
 const comicSlot=auditions.find(a=>a.key==='mic'),comic=comicSlot.pick.id,source=alternates[comicSlot.side]
 const secret=rng.pick([
  ['Minden este a kispárnámnak énekelek. Ő az egyetlen, aki soha nem szól közbe.','a kispárnájának énekel elalvás előtt. A párna ma beteget jelentett!', 'Tudjátok, kinek van itt minden este teltháza? Aki pontosan egy nézőnek énekel!'],
  ['Ma hajnalban meghajoltam a stégen három kacsa előtt. Csak gyakoroltam. Az egyik még vissza is hápogott.','három kacsának adott műsort hajnalban. Kettő már az első számnál elúszott!', 'A tavon ma már lement egy tehetségkutató. A zsűri csak annyit mondott, hogy háp!'],
  ['Minden nagy pillanat előtt felhívom anyát egy banánnal. Pont úgy, mint kiskoromban. Megnyugtat.','banánon hívja fel az anyukáját. A vonal jó, csak néha foglalt a gyümölcskosár!', 'Azt mondják, a táborban nincs térerő. Pedig valaki mindig tud telefonálni…']
 ])
 talk('Stég · 15:20','Csak kettőnk között','pier',source,comic,
   'Ezt csak neked mondom el. '+secret[0],
   'Tőlem senki sem fogja megtudni. Leülsz az első sorba? Jólesne egy ismerős arc.',30,3)
 const finale=auditions.at(-1),coach=alternates[finale.side]
 booth(finale.pick.id,coach,finale.pick.nerves?'Én már attól is lámpalázat kapok, ha rám néznek. Most ezzel a két remegő kézzel fogom zárni az egész estét.':'A zárószám az enyém. Aki épp lemaradt a fellépésről, mégis itt maradt velem próbálni. Erre nem számítottam.',2)
 add('presenter','Táborvezető','Két pontozólap','Chris az előadásra ad öt pontot, én a technikára. Már ha megérdemlitek. Döntetlennél a tizenhárom néző választ!',[],8,'spotlight',23,{role:setup?.guide,location:'pier',chapter:'A zsűri szabályai'})
 stage('open','Parti színház · 20:30','Rivaldafény','Hat szám · Egyetlen védett csapat',ids,7,'spotlight',31,{chapter:'Felgördül a függöny'})
 const audience=ids.filter(i=>!auditions.some(s=>s.pick.id===i))
 // The reaction track is deterministic. Every voice belongs to a seated spectator.
 const remarks={
   drums:['Ez a reggeli bögrés ritmus!', 'A lábam már magától veri az ütemet!', 'Azt a pergést még egyszer!'],
   glass:['Várj, ezt tényleg vízzel hangolta?', 'Hallod? Mintha esne a tavon.', 'Az utolsó hangba beleborzongtam.'],
   trick:['Üres volt a kalap. Én láttam!', 'Honnan jön ennyi kártya?!', 'Egy csillagot is előhúzott?!'],
   lights:['Mit rajzol? Az ott két fül?', 'Szerintem ez egy róka!', 'Nézd, felragyogott a szeme!'],
   deck:['Ezt a basszust a padban is érzem!', 'Most jön a kedvenc részem!', 'Ezt kérem a táborzáró bulin!'],
   mic:['Megígérte, hogy az első sorból nézhetem.', 'Várj, én ezt a sztorit ismerem…', 'Ezt csak neki mondtam el…']
 }
 const reactions=(act)=>{
   const {key,side,i,slip}=act
   const pick=k=>audience.filter(id=>team(id)===k)
   const friends=pick(side),rivals=pick(1-side)
   const who=(g,n)=>g[n%g.length]
   const voices=key==='mic'?[source,who(rivals,i),source]:
     [who(friends,i),who(rivals,i+1),who(friends,i+2)]
   const cues=key==='mic'?[[.74,3.8],[9.1,11.38],[17.71,21.95]]:[[4.26,7.37],[10.63,13.61],[17.42,20.64]]
   return cues.map(([from,to],j)=>({from,to,id:voices[j],line:
     j===1&&slip&&key!=='mic'?'Jaj, megtorpant… Gyerünk, folytasd!':remarks[key][j]}))
 }
 const score=n=>Math.max(1,Math.min(5,n))
 for(const [i,slot] of auditions.entries()){
   const {side,key,title,work,pick}=slot,id=pick.id
   const slip=rng.chance((pick.nerves?.38:.13)*(pursues(cast[id],'stage')?.65:1))
   const tech=score(Math.round(pick.practice/3)+rng.int(3)+Number(pick.fit)-Number(slip))
   const impact=score(2+rng.int(4)+Number(has(id,'karizmatikus','diva'))-Number(key==='mic')-Number(slip))
   const before=totals.slice()
   totals[side]+=tech+impact
   const act={id,side,key,title,work,slip,tech,impact,i,before,after:totals.slice(),points:tech+impact}
   acts.push(act)
   const audienceLine=key==='mic'?[secret[2],
      name(source)+' '+secret[1]]:null
   stage('act',title,name(id),work,[id,...audience],24,key,0,{act,team:side,audienceLine,reactions:reactions(act),chapter:(i+1)+'. '+title+' · '+name(id)})
   if(key==='mic'){
     const event=change(source,id,'A megszegett ígéret',-9)
     for(const other of groups[side])if(other!==id&&other!==source)bonds[other][id]-=2
     stage('quiet','Első sor',name(source),'Elhallgat a taps',[source],4,null,0,{act,event,otherEvents:groups[side].filter(i=>i!==id&&i!==source).map(a=>({a,b:id,value:-2,reverse:0,title:event.title})),chapter:'Csend az első sorban'})
   }
   stage('jury','A zsűri',name(id),title,[id],6,'judges',i*6,{act,team:side,chapter:'Pontozás · '+name(id)})
   if(key==='mic'){
     booth(source,comic,'Még én is nevettem az első mondatnál. Aztán kimondta a nevemet. Onnantól csak azt néztem, merre van a kijárat.',3)
   }else if(i===0||i===4){
     const fan=rng.pick(audience.filter(a=>team(a)===side&&a!==source))
     const line=slip?'Láttam, hogy egy pillanatra megakadt. Elkezdtem ütni a ritmust a térdemen, és visszatalált!':
       act.points>=8?'Hallottad, hogy a másik oldal is tapsolt? A végén már én sem hallottam a saját hangomat!':'Én több pontot adtam volna. A próbán még a felét sem mutatta meg annak, amit itt láttunk.'
     stage('fan','Nézőtér · '+teams[side],name(fan),line,[fan],6,'wings',i===0?42:48,{chapter:'Nézőtér · '+name(fan),team:side})
   }
 }
 const tie=totals[0]===totals[1]
 const ballots=tie?audience.map(id=>[id,Number(rng.chance(team(id)?.67:.33))]):[]
 const poll=[0,0]
 ballots.forEach(([,side])=>poll[side]++)
 if(tie)stage('poll','Döntetlen','Közönségszavazás','A nézőtéren ülő tizenhárom Sim dönt.',audience,8,'judges',0,{ballots,chapter:'Döntetlen · A közönség dönt'})
 const winner=Number(tie?poll[1]>poll[0]:totals[1]>totals[0]),loser=1-winner
 const stars=acts.filter(a=>a.side===winner).sort((a,b)=>b.points-a.points).map(a=>a.id)
 stage('win','Védettség · Tehetségkutató',teams[winner],totals[winner]+'–'+totals[loser]+' pont'+(tie?' · A nézők döntése '+poll[winner]+'–'+poll[loser]:''),stars,8,'spotlight',40,{team:winner,chapter:'Meghajlás és végeredmény'})
 const sorry=rng.chance(has(comic,'gondoskodo','huseges')?.91:has(comic,'manipulativ','ordogi')?.19:.54)
 talk('Faház · 22:10','Taps után','cabin',source,comic,
   'Azt kérted, üljek az első sorba. Végig láttad az arcomat. Miért folytattad?',
   sorry?'Elkapott a nevetésük. Mire rád néztem, már késő volt. Sajnálom. A többiek előtt is el fogom mondani.':'Mindenki nevetett. Egyetlen poén volt. Most komolyan emiatt fogunk összeveszni?',0,sorry?4:-3)
 const left=alternates[loser],low=acts.filter(a=>a.side===loser).sort((a,b)=>a.points-b.points)[0].id
 booth(left,low,left===source?'Még ki sem állhattam a színpadra, mégis rólam beszél az egész tábor. A szavazófülkében végre én döntök.':'Egész délután súgtam a függöny mögül. Én is tudtam volna pontot hozni. Vajon most is ugyanazt a hármat választanák?',4)
 for(const i of ids){
   const a=acts.find(a=>a.id===i)
   scores[i]=(a?19+a.points*6:46)+(alternates.includes(i)?6:0)-(i===comic?(sorry?10:24):0)
 }
 return {shots,acts,events,auditions,alternates,audience,comic,source,sorry,missing:out,totals,tie,poll,ballots,winner,loser}
}
