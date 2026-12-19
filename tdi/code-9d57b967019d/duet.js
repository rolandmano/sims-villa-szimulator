// Episode 21. Store the times and the cause of each delay before rendering any shot.
const duetNames=['Borostyán','Türkiz','Málna']
const duetStages=['Gördülő híd','A szél fala','Tutajos szlalom']
const duetTime=cs=>(cs/100).toFixed(2).replace('.',',')+' mp'
function duetEpisode({before,cast,bonds,previous,setup,rng,scores}){
 const {shots,name,add,trust,talk,booth}=campScenes({before,cast,bonds,setup},'sixSeats')
 const [a,b,c,d,e,f]=rng.shuffle(before)
 const won=previous.wild.winner===previous.out
 talk(a,b,'mess','Ebédlő · 07:15','Hat szék',
   name(previous.out)+' helyén van még egy célfotó. A hátuljára mind a hatunk nevét felírta.',
   won?'Tegnap még ő kapta a vacsorát. Aztán neki kellett kimennie a hajóhoz.':'Add ide, kirakom a falra a többi mellé. Már alig van hely.',0,2)
 talk(c,d,'pier','Stég · 08:05','Két öv, egy kötél',
   'Hat öv van a stégen, de csak három kötél. Ugye te is ugyanarra gondolsz?',
   'Arra, hogy ha veled kötnek össze, végre megvárod, amíg befejezem a mondatot?',12,-2)
 talk(e,f,'cabin','Faház · 08:40','A tegnapi desszert',
   'Még most is azon megy a vita, ki mit ígért egy szelet tortáért.',
   'Akkor ma együnk külön. A szavazás előtt viszont beszéljünk, jó?',24,2)
 booth(d,'Tudom, hogy gyors vagyok. De ha még egyszer azt hallom, hogy „várj meg”, lehet, hogy tényleg megpróbálom.',0)
 const cue=(duetCut,title,people,music,offset,lines,extra={})=>add('duet',title,title,'Három pár, hat ellenfél',people,lines.length*4,music,offset,
   {duetCut,chapter:title,lines,...extra})
 const trustOf=([x,y])=>bonds[x][y]+bonds[y][x]
 const pool=rng.shuffle(before)
 // Put the two campers with the least mutual trust together, then draw the other two pairs.
 const rivals=pool.flatMap((id,i)=>pool.slice(i+1).map(j=>[id,j])).sort((p,q)=>trustOf(p)-trustOf(q))[0]
 const rest=pool.filter(x=>!rivals.includes(x))
 const pairs=rng.shuffle([rivals,rest.slice(0,2),rest.slice(2)])
 const lineup=pairs.flat()
 const start=pairs.map(trustOf)
 cue('draw','Három szín, három pár',lineup,'doubleKnot',0,[
   ['host','A két Sim, aki a legkevésbé bízik egymásban, ma egy kötélen indul. A másik két párról a sors döntött.'],
   ['guide','Az öveket összekapcsoltam. Ha egyikőtök elindul, a másik is megy. Akár tervezte, akár nem.'],
   ['host','Állomásonként egy pont. Két győzelemmel mindketten védettek vagytok. Ha mindenki egyet nyer, senki sem az!']],{pairs})
 const voice=pair=>pair===rivals?0:1+rest.indexOf(pair[0])/2
 const pre=[
   ['Legutóbb még a stégen is elmentünk egymás mellett. Hogy fogunk így együtt futni?','Ha én azt mondom, bal, legalább most az egyszer ne menj jobbra.'],
   ['Van egy jelünk. Kettőt koppintok, és egyszerre lépünk.','Egyszer már működött. Igaz, akkor csak a faházból jöttünk ki.'],
   ['Az öv pont jó. A tempójával még lesz egy kis dolgom.','Csak addig beszél ilyen nyugodtan, amíg meg nem látja a magasságot.']
 ]
 pairs.forEach((pair,j)=>{
   const lines=pre[voice(pair)]
   cue('before',duetNames[j]+' · Rajt előtt',pair,'twoSides',8*j,pair.map((id,k)=>[id,lines[k]]),{j})
 })
 const rules=[
   ['A rönkök forognak. Hatot kell átlépnetek, és csak a második embernél áll meg az óra.','Ha lecsúsztok, a megjelölt rönktől újra kell indulnotok. Figyeljétek egymás lábát!'],
   ['Két öv, egy közös kötél. A piros zászlónál erős oldalszelet kaptok!','Ha megfeszül a kötél, a csörlő visszaenged egy szintet. Fent két lámpának kell kigyulladnia.'],
   ['Az utolsó pont a tavon vár. Három kapu, egy tutaj, kormány helyett a testsúlyotok.','Egyszerre dőljetek! Aki bóját érint, annak vissza kell fordulnia a kapuhoz.']
 ]
 const cues=[
   [
     ['Bal, jobb… Hé, ezt a rönköt valaki olajozza?','Az első billeg. A következőn a világos csíkra lépj!','Még a cipőm is ütemre nyikorog.'],
     ['Kettőt koppintok. A harmadikra egyszerre!','Koppant a fa is. Most melyik voltál te?','A következő kettőt már én számolom!'],
     ['Ne a vizet nézd! Én is csak egyszer néztem le.','Késő. Az ott tényleg egy cipő a vízben?','Mindkét cipőm megvan. Mehetünk!']
   ],[
     ['A fenyők teteje már alattunk van.','A zászlót nézd! Most jön a szél!','Csak még egy fok. A többit nem nézem.'],
     ['A csörlő azt a hangot adja, amit a faház ajtaja.','Az legalább még egyszer sem esett le. Azt hiszem.','Egyszerre a sárgára!'],
     ['Innen látom az ágyamat. Most nagyon hiányzik.','Nézz rám! Egy szintre kell érnünk.','Bal láb fent. Most te!']
   ],[
     ['Az első kapu balra van. Dőlj velem!','Én már dőlök. A tutaj még gondolkodik.','A harmadik kapu után egyenesen a stéghez!'],
     ['Ha még egyszer fröcskölsz, én is visszadőlök.','A hullám volt! Most jobbra, együtt!','Már látom a célzászlót!'],
     ['Olyan csend van. Ez nem tetszik nekem.','Azért, mert mind a ketten visszatartjuk a levegőt.','Most! Együtt a habos csík felé!']
   ]
 ]
 const finishLines=[
   ['Ez volt az első hat lépésünk vita nélkül!','A végére már hallottam, mikor lépsz.','Mindkét cipő megvan. Neked is?'],
   ['Két zöld fény! Most már le is nézhetek?','Ki gondolta, hogy a lefelé úttól fogok félni?','Fent vagyunk! Ugye van lift?'],
   ['A célban vagyunk, és még a hajam is száraz!','Kiszállhatok? Még mindig dőlök.','A stégig már kibírom levegő nélkül!']
 ]
 const rescued=[
   ['Köszi, hogy megvártál. Már majdnem úsztam.','A második koppanást már a víz alatt hallottam.','Egy cipőnyi vízzel jöttem be. Ez pluszpont?'],
   ['Jó, hogy megálltál. Még mindig remeg a térdem.','Éreztem, hogy engedsz a kötélen. Köszi!','A szél kétszer lökött meg. Te egyszer sem.'],
   ['Így már elfértünk. Legközelebb te számolj!','Ezt a kanyart ketten hoztuk vissza!','A bóját még látom. Az ebédemet is majdnem.']
 ]
 const bitter=[
   'A cél megvan. A bokámat majd megnézem a parton.',
   'A lámpák zöldek. Most elmondhatod, hová siettél.',
   'A bója legalább bocsánatot kért, amikor nekem jött.'
 ]
 const rounds=[],points=[0,0,0]
 const music=['rollingLogs','upwind','currentLine'],bells=['knockOne','ledgeBell','bankBell']
 const traits=[['hiperaktiv','gymrat','laza'],['kalandvagyo','versengo','gymrat'],['okos','strategiaz','beketuro']]
 const faults=['Lecsúszás','Visszacsúszás','Bójaérintés']
 const setbacks=['Várj, megcsúsztam! Újra a csíkos rönktől!','Visszaenged a csörlő! Egy szinttel lejjebb!','Hozzáértünk! Vissza a bója elé!']
 const saves=['Lassítok. Kettőre együtt, jó?','Megvárlak ezen a fokon. Most indulj!','Kivárom a hullámot. Jelezz, amikor dőljünk!']
 for(let leg=0;leg<3;leg++){
   const title=duetStages[leg]
   cue('rules',title,lineup,music[leg],0,[['host',rules[leg][0]],['guide',rules[leg][1]]],{leg,pairs})
   const times=new Set(),rows=[]
   for(const [j,pair] of pairs.entries()){
     const [x,y]=pair,skill=pair.reduce((sum,id)=>sum+Number(cast[id].traits.some(t=>traits[leg].includes(t)))+.6*pursues(cast[id],'win'),0)
     const clumsy=pair.some(id=>cast[id].traits.includes('ugyetlen'))
     const bond=trustOf(pair)
     const sync=Math.max(.16,Math.min(.94,.58+.016*bond+.065*skill-.13*clumsy))
     const slip=!rng.chance(sync)
     const rescue=slip&&rng.chance(Math.min(.95,.55+.23*pair.some(id=>pursues(cast[id],'friend'))+.16*(bond>0)))
     const delay=slip?(rescue?230:510)+rng.int(145):0
     let base=[2460,3520,2980][leg]+rng.int(1260)-Math.round(skill*135+sync*245)
     while(times.has(base+delay))base++
     const cs=base+delay
     times.add(cs)
     const row={j,pair,leg,base,delay,slip,rescue,cs,fault:slip?faults[leg]:''}
     rows.push(row)
     const lines=cues[leg][j]
     const event=trust(x,y,title,slip?(rescue?3:-3):2)
     cue('race',title+' · '+duetNames[j],pair,music[leg],8+j*16,[
       [x,lines[0]],[y,slip?setbacks[leg]:lines[1]],
       [x,slip?(rescue?saves[leg]:['Ne engem húzz! Lépj már!','Szóltam, hogy túl gyors vagy!','Most az egyszer arra dőlj, amerre mondom!'][leg]):lines[2]],
       [y,slip?(rescue?rescued[leg][j]:bitter[leg]):finishLines[leg][j]]],{row,event})

   }
   const rank=rows.slice().sort((x,y)=>x.cs-y.cs),best=rank[0]
   points[best.j]++
   const round={leg,rows,rank,best,points:points.slice()}
   rounds.push(round)
   cue('board',title+' · Részidők',lineup,bells[leg],0,[
     ['guide','Megvan mindhárom idő. Az első két párost '+duetTime(rank[1].cs-best.cs)+' választotta el.'],
     ['host',name(best.pair[0])+' és '+name(best.pair[1])+' volt a leggyorsabb! Övék a pont.']],{round,pairs})
 }
 const top=points.indexOf(Math.max(...points))
 const safe=points[top]>=2?pairs[top].slice():[]
 pairs.forEach((pair,j)=>{
   const [x,y]=pair
   const change=trustOf(pair)-start[j]
   const saved=rounds.some(r=>r.rows[j].rescue)
   const lines=(change<0?[
     ['Amikor elfogyott a kötél, elfogyott a türelmem is.','A célban azt kérdezte, jól vagyok-e. Előbb is eszébe juthatott volna.'],
     ['A két koppantásból az egyik biztosan a térdem volt.','Volt egy jelünk. Kár, hogy egyikünk sem figyelt rá.'],
     ['Az öv nem szorított. A társam annál inkább.','Legközelebb egy picit több kötelet kérek. Úgy húsz métert.']
   ]:saved?[
     ['Először nézett hátra miattam. Pedig még a reggelinél is arrébb húzta a székét.','Azt hittem, ha megállok érte, veszítünk. Most már örülök, hogy megtettem.'],
     ['Már lemondtam a futamról. Aztán meghallottam a két koppanást.','Ott döntöttem el, hogy együtt fejezzük be. Az idő ráért.'],
     ['Egyszer megvárt. Attól kezdve nem kellett folyton a hátát néznem.','Életemben először örültem, hogy valaki rám szólt, hogy lassítsak.']
   ]:[
     ['Reggel még egy asztalhoz sem ültem volna vele.','Most meg már szólni sem kell, tudom, mikor indul.'],
     ['A végén már ugyanarra a lábra léptünk. Végre a sajátunkra.','Azt hittem, én fogom húzni őt. Aztán egyszer csak mellettem volt.'],
     ['Még a falon is ugyanakkor vettünk levegőt.','Most, hogy nincs köztünk kötél, furcsa egyedül elindulni.']
   ])[voice(pair)]
   cue('after',duetNames[j]+' · A cél után',pair,'unbound',j*8,[[x,lines[0]],[y,lines[1]]],{j})
 })
 cue('result','A három pont',lineup,safe.length?'doubleShield':'threeOnes',0,[
   ['host','Hat övet kaptatok. A köteleket levehetitek. Nézzük, kinek jut ma este pajzs!'],
   ['host',safe.length?name(safe[0])+' és '+name(safe[1])+' védett! A másik négy névből választhattok.':'Egy, egy, egy. Hármas döntetlen! Ma este mind a hat név játékban marad.'],
   [safe[0]??rivals[0],safe.length?'Két pajzs! Még jó, hogy a kötelet már le lehet venni.':'Egész nap azon voltunk, hogy együtt maradjunk. Most meg egymásra is írhatunk.']],{pairs,safe,points})
 const candidates=pairs.filter(p=>!safe.includes(p[0]))
 const focus=candidates.includes(rivals)?rivals:candidates.slice().sort((p,q)=>trustOf(p)-trustOf(q))[0]
 const [x,y]=focus
 const pledge=rng.chance(Math.max(.12,Math.min(.96,.54+.026*trustOf(focus)+.09*focus.some(id=>pursues(cast[id],'friend')))))
 talk(x,y,'pier','Stég · 19:10','Kötél nélkül',
   'Most, hogy már nem vagyunk összekötve… kihagyjuk egymást az első szavazásnál?',
   pledge?'Megbeszéltük. Az első körben egyikünk sem írja a másikat.':'Ezt nem ígérem meg. A célig voltunk egy pár.',0,pledge?4:-3,'quietDeal')
 const [u,v]=candidates.find(p=>p!==focus)
 talk(u,v,'embers','Tábortűz · 20:05','A túloldali stég',
   name(x)+' és '+name(y)+' még mindig együtt vannak a stégen.',
   safe.length?'Négyünkre lehet szavazni. Ha egymást nem írják, akkor maradunk mi.':'Két szavazat is elég lehet ma este. Ne hagyjuk, hogy helyettünk döntsenek.',12,2,'quietDeal')
 booth(y,pledge?'Azt megígértem, hogy először nem írom rá a nevét. Egy újraszavazásról nem beszéltünk.':'Ma már egyszer engedtem, hogy ő szabja meg a tempót. A fülkében én döntök.',1)
 for(const [j,pair] of pairs.entries()){
   const places=rounds.reduce((sum,r)=>sum+r.rank.findIndex(row=>row.j===j),0)
   for(const id of pair)scores[id]=Math.round(75-places*9+scores[id]*.18)
 }
 return {shots,pairs,rounds,points,safe,partners:pledge?focus:[]}
}
