// Episode 18. Times are centiseconds. A heat qualifies the machine and its builder.
const bikeTime=cs=>(cs/100).toFixed(2).replace('.',',')+' mp'
function bikeEpisode({before,cast,bonds,previous,setup,rng}){
 const {shots,name,add,trust,talk,booth,host}=campScenes({before,cast,bonds,setup},'bikeDawn','bikeRules','Az utolsó befutó')
 const has=(id,...traits)=>cast[id].traits.some(v=>traits.includes(v))
 const strong=id=>8*has(id,'gymrat','versengo','hiperaktiv')+5*pursues(cast[id],'win')
 const old=previous.hide
 const [a,b]=old.safe
 const witness=previous.shots.find(s=>s.ritual==='friend').people[0]
 const friend=before.filter(id=>id!==witness).sort((i,j)=>bonds[witness][j]-bonds[witness][i])[0]
 talk(witness,friend,'cabin','Faház · 06:20','Két villanás',
   'Még láttam a két villanást a hajóról. Aztán egész éjjel a szemközti üres ágyat néztem.',
   name(previous.out)+' itt hagyta a csengőjét. Tegnap még ezzel akart minket felébreszteni.',0,3)
 talk(a,b,'mess','Ebédlő · 07:10','A jelvény helye',
   'A Séf visszakérte a jelvényemet. A tiédet is? Vagy azzal fizettél a reggeliért?',
   old.defects?'Odaadtam. Tegnap még nemet mondhattam az alkura. Ma már nincs, ami megvédjen.':'Oda. Tegnap még hárman szavaztunk együtt. Kíváncsi vagyok, ma hányan ülnek mellém.',12,old.defects?2:-2)
 const [p,q]=rng.shuffle(before.filter(i=>i!==witness&&i!==friend))
 talk(p,q,'pier','Stég · 08:05','Kilenc rozsdás láda',
   'A stég alatt kilenc láda van. Az egyikből kilóg egy kormány.',
   'És ezért keltettél fel? Azt álmodtam, hogy végre innen is elvisz egy busz.',24,1)
 booth(witness,'A csengőt felteszem, akármit is építünk. Kettőt csengetek vele. Azt hiszem, értené.',0)
 host('Műhely a parton','Kilenc láda, kilenc bringa. A selejtezőben a szomszédod hajtja a gépedet. Futamonként a két leggyorsabb bringa építője döntős!',0)
 host('A döntő ára','A döntőben a saját biciklidet hajtod. Az utolsó célba érő azonnal kiesik. Aki elakad, az versenyidő nélkül is a táborban marad!',8)
 host('Egy apró betűs rész','Ha ketten sem értek be, mind a hatan újra rajtoltok egy rövid pályán. Sisakot fel, a csavarkulcsokat kérem vissza!',16,true)
 const cue=(mode,title,people,music,offset,lines,extra={})=>add('bike',title,title,'Kerékpárverseny',people,lines.length*4,music,offset,
   {bikeCut:mode,chapter:title,lines,...extra})
 const builds=[
   ['Darázs','#ffba26','Könnyű váz, kis áttétel. A dombon fogom megnyerni.','Akkor most jöhet a nyereg!'],
   ['Tajték','#70ece5','Ezt a gumit a csónakház mögött találtam.','Akkor most már tudjuk, hová lett a mentőöv.'],
   ['Villám','#ff5849','Ezzel a nagy lánckerékkel úgy fogok száguldani!','Csak egyszer sikerüljön elindulni vele.'],
   ['Szeder','#cb94ff','A küllők közé kártyát rakok. Hadd hallják, hogy jövök!','Ha megint elbújunk, ezt azért vedd ki.'],
   ['Menta','#9cec63','Nézd, rugózik a nyereg!','Ismerős ez a rugó. Az ágyam alól vetted ki?'],
   ['Kék villanás','#59a9ff','Ferde a kormány vagy a padló lejt?','Fordítsd meg! Most meg a másik oldalra ferde.'],
   ['Barack','#ff9667','Tartsd így, amíg ráteszem a láncot!','Jó, de a láncot azért olajozd is meg!'],
   ['Jegesmedve','#fff2c8','Két vastag gumi. Ezzel a sárban is átgurulok.','És ha száraz az út, majd tolunk.'],
   ['Flamingó','#ff78ae','Megpörgetem. Hallod? Már nem súrolja a féket.','Szuper! Most nézzük meg, hogy meg is áll-e.']
 ]
 const field=rng.shuffle(before).map((id,i)=>{
   const [model,color,line,reply]=builds[i]
   return {id,i,model,color,line,reply,bell:id===witness,heat:1+Math.floor(i/3)}
 })
 const refusals=[
   'Én maradok a saját padomnál. A te kulcsod már kétszer eltűnt.',
   'Nekem is hiányzik egy anya. Inkább nézd át még egyszer a ládádat!',
   'Ezt neked kell összeraknod. Én csak kipróbálom.',
   'A kártyával ráérsz. Ha most segítek, az én gépem sose készül el.',
   'Az én nyergemhez ne nyúlj! Épp most sikerült vízszintbe hozni.',
   'Ezt inkább ne rám bízd. A sajátomat is fordítva tettem fel.',
   'Tele van olajjal a kezem. Támaszd oda a padhoz!',
   'Kár, hogy nekem kell majd hajtani. A pumpát azért megtartom.',
   'Én ehhez egy ujjal se nyúlok. A Séf már így is engem figyel.'
 ]
 const mates=r=>field[3*(r.heat-1)+(r.i+1)%3]
 for(const r of field){
   const {id,i}=r,rider=mates(r).id
   r.rider=rider
   r.helped=bonds[rider][id]+(pursues(cast[rider],'friend')?4:0)>=0
   r.quality=54+rng.int(28)+9*has(id,'okos','strategiaz')-6*has(id,'ugyetlen')+6*r.helped
   const event=trust(id,rider,'A szerelőpadnál',r.helped?2:-2)
   cue('work',name(id)+' · '+r.model,[id,rider],['spokes','driveChain','testLap'][Math.floor(i/3)],8*(i%3),
     [[id,r.bell?'Ez az a csengő. Hallod? Kettő, ahogy ígértem.':r.line],
      [rider,r.helped?(r.bell?'Hallom. Add ide a kulcsot, rögzítem neked!':r.reply):r.bell?'Hallom. De ma mindenki a saját gépéért felel.':refusals[i]]],
     {bike:r,event})
 }
 const finalists=[],heats=[]
 for(let j=0;j<3;j++){
   const lanes=field.slice(j*3,j*3+3)
   const used=new Set()
   for(const r of lanes){
     r.qual=3550-7*r.quality-14*strong(r.rider)+rng.int(423)
     while(used.has(r.qual))r.qual++
     used.add(r.qual)
   }
   const order=lanes.slice().sort((x,y)=>x.qual-y.qual)
   order.forEach((r,k)=>{r.place=k+1})
   finalists.push(...order.slice(0,2));heats.push(order)
   const [x,y,z]=order
   cue('heat','Selejtező · '+(j+1)+'. futam',lanes.map(r=>r.rider),'borrowed',16*(j%2),
     [[lanes[0].rider,['A nyereg túl magas. Ha leszállok, vissza se tudok ülni!','Ezt a kormányt mintha rám méretezték volna!','Na, lássuk, mire képes ez a gép!'][j]],
      [lanes[1].rider,['Hé, az az én bringám! Óvatosan a kanyarban!','Még csak most találtam meg a váltót!','Aki mögöttem jön, csukja be a száját! Kavics!'][j]],
      [lanes[2].rider,['Mindjárt ott a zászló!','Ne most essen le a lánc!','Most kell belehúzni!'][j]],
      ['host',name(x.id)+' és '+name(y.id)+' építette a két leggyorsabb gépet. Irány a döntő!']],{lanes,order})
   talk(z.id,z.rider,'pier','Depó · '+(j+1)+'. futam','A harmadik gép · '+z.model,
    ['Te csak mosolyogsz? A bringám harmadik lett!','Én azért azzal a kanyarral még elszámoltatlak.','Egy órát szereltem, és most nézhetem a többieket?'][j],
    ['Pontosan. Már biztosan itt leszel holnap is. Szívesen!','Cseréljünk? Én még ma este hazamehetek, ha elrontom.','Igen. A célba érés ma veszélyesebb, mint a lelátó.'][j],j*12,j===1?-2:2,'bikeDawn')
 }
 const ids=rows=>rows.map(r=>r.id)
 cue('grid','A hat döntős',ids(finalists),'gridBell',0,[
   ['guide','Saját gép, saját nyereg! A fenyőkön túl palló, sár és egy szűk kanyar vár.'],
   ['host','Figyelem! Az utolsó érvényes befutó megy haza. Két befutó alatt pótverseny.'],
   [finalists[1].id,'Először életemben félek a kockás zászlótól.'],
   [finalists[0].id,'Ha már idáig eljutottam, én tekerni fogok!']],{lanes:finalists})
 const obstacles=[
   ['A recsegő palló','Lelazult a lánc','A deszkák között látom a vizet!','Középen tartsd, ott kevésbé ráz!','Leesett a láncom! Hiába tekerek!','Húzódj félre, jönnek a többiek!'],
   ['Sártenger','Beragadt a kerék','Azt hittem, ez csak egy pocsolya!','A part felől kerüld, ott még látni az utat!','Meg se mozdul a hátsó kerekem!','Ez a sár még a cipődet is megtartja.'],
   ['A hajtűkanyar','Kicsúszott a pályáról','A tábla szerint jobbra! Nagyon jobbra!','A külső íven több a hely!','Átcsúsztam a szalag alatt!','A szénabálák legalább puhák.']
 ]
 const active=finalists.slice()
 for(const r of finalists)r.total=8800-8*r.quality-22*strong(r.id)+rng.int(540)
 for(const [leg,[title,reason,call,reply,ouch,answer]] of obstacles.entries()){
   if(!active.length)break
   const lanes=active.slice()
   for(const r of lanes){
     r.total+=rng.int(220)
     if(rng.chance(.18+(70-r.quality)/237-strong(r.id)/235)){
       r.dnf=reason;r.leg=leg
       active.splice(active.indexOf(r),1)
     }
   }
   const stopped=lanes.filter(r=>r.leg===leg)
   cue('leg',title,ids(lanes),['conesRide','mudRide','bendRide'][leg],0,[
     [lanes[0].id,call],[lanes[1]?.id??'guide',reply],
     [stopped[0]?.id??'host',stopped.length?ouch:lanes.length===1?'Már csak egy bringás van a pályán!':'Aki ide eljutott, most át is ért!'],
     ['guide',stopped.length?answer:'Gyerünk, a féket csak a kanyar előtt kell keresni!']],{lanes,leg,stopped})
 }
 const retry=active.length<2
 const finish=(retry?finalists:active).slice()
 if(retry){
   for(const r of finish)r.total=1470+rng.int(250)-strong(r.id)*9
   cue('retry','Pótverseny · 100 méter',ids(finish),'conesRide',16,[
    ['host',(active.length?'Egyetlen érvényes befutó lenne.':'Egyetlen érvényes befutó sincs.')+' Újra rajtol mind a hat döntős!'],
    ['guide','Hat egyforma tartalékbicikli. Száz méter sík út. Most mindenki beér!'],
    [finish[0].id,'Kár volt elpakolni a sisakot.'],[finish[2].id,'Most már csak a lábamon múlik.']],{lanes:finish.slice()})
 }
 finish.sort((a,b)=>a.total-b.total)
 for(const [i,r] of finish.entries()){
   r.time=Math.max(r.total,(finish[i-1]?.time??0)+1)
   r.rank=i+1
 }
 const last=finish.at(-1),ahead=finish.at(-2),out=last.id,champion=finish[0].id
 const gap=last.time-ahead.time
 const race={lanes:finish,retry,gap}
 if(finish.length>2){
   const leaders=finish.slice(0,-2),crowd=heats.map(h=>h[2].id)
   cue('leaders','Az első befutók',[...ids(leaders),...crowd],'finishLine',0,[
     [champion,'Ott a kockás zászló! Az utolsó métereket már kibírom.'],
     ['host',name(champion)+' elsőként a célban!'],
     [crowd[1],'Még ketten jönnek! Innen pont látom a kanyart!']],{lanes:leaders,crowd,retry})
 }
 cue('sprint','A célegyenes',[ahead.id,out],'finishLine',12,[
   [out,'Már látom a csíkot. Csak tartsak ki addig!'],[ahead.id,'Van még egy hely belül. Most vagy soha!'],
   ['host','Az első kerék számít! Állítsátok meg a képet!']],{...race,lanes:[ahead,last]})
 cue('photo','Célfotó · visszajátszás',[ahead.id,out],'finishPhoto',0,[
   ['host','Tekerjük vissza! Nézzétek a két első kereket!'],
   [ahead.id,'Itt még mögötted voltam. Aztán kiálltam a nyeregből.'],
   [out,'Ennyin múlt? Inkább ne is mondd, hány másodperc.']],{...race,lanes:[ahead,last]})
 cue('result','Az utolsó érvényes befutó',[champion,out],'lastWheel',0,[
   ['host',name(champion)+' ért be elsőként. Az utolsó két idő között '+bikeTime(gap)+' a különbség.'],
   ['host',name(out)+', a te kereked ért be utoljára. Ma te szállsz hajóra.'],
   [out,'Azért csak beértem. Ezt a csíkot még egyszer látni sem akarom.']],race)
 const pal=before.filter(id=>id!==out).sort((i,j)=>bonds[out][j]-bonds[out][i])[0]
 talk(pal,out,'embers','Tábortűz · 20:40','A kormányon maradt',
   'Ezt még leszedtem a kormányodról. A rajtszámot. Mindenki aláírta a hátát.',
   pal===ahead.id?'Még te is? Jó, akkor egyszer visszavágó. De legközelebb gyalog.':'Ezt hazaviszem. A biciklit nyugodtan tartsátok meg.',12,4,'lastWheel')
 booth(out,'Amikor átértem a vonalon, egy pillanatra nagyon boldog voltam. Aztán megláttam Chris arcát.',2)
 add('dock','A hajó indul',name(out),'Holnap valaki más ébressze a többieket!',[out],11,'lastWheel',24,{ritual:'sail',chapter:'Búcsú a szigettől'})
 return {shots,field,heats,finalists,finish,retry,out,champion,gap,pal}
}
