// Episode 4. Court rendering and the ballot use the same immutable match log.
const dodgeBeat={length:4.8,release:1.22,impact:2.58}
function dodgeEpisode({cast,groups,teams,rng,bonds,scores,previous,setup}){
 const shots=[],rounds=[],events=[],ids=groups.flat(),wins=[0,0]
 const team=id=>Number(groups[1].includes(id)),name=id=>cast[id].name
 const has=(id,...traits)=>cast[id].traits.some(trait=>traits.includes(trait))
 const add=(kind,label,headline,text,people,seconds,music,offset,data={})=>
   shots.push({kind,label,headline,text,people,seconds,music,offset,...data})
 function change(a,b,title,value){
   value=conversationValue(cast,a,b,value)
   const previous=bonds[a][b]
   bonds[a][b]+=value;bonds[b][a]+=value
   const e={title,a,b,previous,value,after:bonds[a][b]}
   events.push(e)
   return e
 }
 function talk(place,story,location,a,b,first,answer,offset,value){
   const opts={story,location,team:team(a)}
   add('dialogue',place,name(a),first,[a,b],6,'laces',offset,opts)
   add('dialogue',place,name(b),answer,[b,a],6,'laces',offset+6,
     {...opts,reverse:true,event:change(a,b,story,value)})
 }
 const booth=(i,subject,text,take)=>add('confession','Vallomásfülke',name(i),text,[i],7,'booth',take%4*8,{take,subject,team:team(i)})
 const {out,watch}=previous
 const tired=watch.champion,side=team(tired)
 const mate=groups[side].filter(i=>i!==tired).sort((a,b)=>bonds[tired][b]-bonds[tired][a])[0]
 const survivor=previous.shots.find(s=>s.ritual==='last').people[0]
 const friend=previous.shots.find(s=>s.ritual==='friend').people[0]
 const partner=friend===survivor?previous.voters.find(i=>i!==out&&i!==survivor):friend
 const [a,b]=rng.shuffle(groups[1-side].filter(i=>i!==survivor&&i!==partner))
 const betrayed=previous.result.rounds[0].some(([i,j])=>i===partner&&j===survivor)
 add('court','04   /   Az ötödik nap','Az utolsó dobás','A tóparti pálya · 07:10',[],6,'laces',0,{court:'title',chapter:'Reggel a parton'})
 add('court','Faház · 07:20','Egy üres ágy','Az éjjeliszekrényen maradt karkötő',[],4,'laces',6,
   {court:'bracelet',team:team(survivor),engraving:name(out),chapter:'A hátrahagyott karkötő'})
 talk('Faház · 07:24','A megmaradt karkötő','cabin',survivor,partner,
   name(out)+' itt hagyta a csapatkarkötőjét. Tegnap még mindketten ott ültünk a tűznél. Ezt most hova tegyem?',
   betrayed?'Tedd el. Nekem pedig van egy vallomásom. A te nevedet írtam a papírra tegnap este.':'Kösd a csuklódra. Ha ma te dobod az utolsót, legalább egy kicsit ő is velünk lesz.',10,betrayed?-3:3)
 booth(survivor,partner,betrayed?'Pont tőle nem vártam. A pályán ma úgy helyezkedem, hogy végig lássam, mit csinál.':'Azt hittem, csak én gondolok még a tegnap estére. Most már ketten visszük magunkkal azt a karkötőt.',1)
 talk('Ebédlő · 08:15','A reggeli alku','mess',tired,mate,
   'Egész éjjel a tavat bámultam értetek. A reggelimet is majdnem állva aludtam végig. Az elején hagyjatok a padon.',
   'Jó. Addig figyeld, hova céloznak. Ha szorul a hurok, viszont szükségem lesz rád.',22,2)
 add('court','Stég · 08:59','Bemelegítés','Az első dobás után',[],4,'laces',34,
   {court:'shoe',team:team(a),chapter:'Bemelegítés a tónál'})
 talk('Stég · 09:00','Kinek a hibája?','pier',a,b,
   'Amikor azt mondtam, hogy dobj meg, egy puha labdára gondoltam. A cipőm még mindig a vízben úszik!',
   'Azt mondtad, kapjam el, amit csak tudok. Az előbb a cipődet is elkaptam. Csak aztán visszadobtam.',38,-2)
 talk('Faház · 09:40','Titkos kézjel','cabin',survivor,a,
   'Ha megérintem a karkötőmet, húzódj félre! Mögötted pont lesz helyem elkapni a labdát.',
   'Benne vagyok. De előbb segíts kihalászni a cipőmet, különben fél lábon fogom játszani az egészet.',50,3)
 add('presenter','Műsorvezető','Öt az öt ellen','Öt az öt ellen! Ha eltalálnak, leülsz. Ha elkapod a labdát, a dobó ül le. Imádom, amikor visszafelé sül el a dolog!',[],8,'whistle',0,{role:setup?.host,location:'pier',chapter:'Kidobós · Játékszabályok'})
 add('presenter','Táborvezető','Három győzelem','Kitérésnél mindketten maradtok. Az üres térfél elveszti a kört. Új körben lehet cserélni. Három győzelem védettséget ér!',[],8,'whistle',8,{role:setup?.guide,location:'pier'})
 const stats=cast.map((_,id)=>({id,played:0,throws:0,hits:0,catches:0,dodges:0,outs:0,rest:0}))
 const skill=cast.map((_,i)=>scores[i]*.32+(has(i,'gymrat','versengo','hiperaktiv')?10:0)-(has(i,'ugyetlen','letargikus')?7:0))
 // Dialogue does not consume any random draws from the match simulation.
 const calls={
   aim:['Na, ezt figyeld!','Most én jövök!','Készen állsz?','Megvan a rés!','Jön a labda!','Próbáld elkapni!','Ezt neked szánom!','Vigyázz, csavarom!'],
   counter:['Vissza a feladónak!','Köszi a labdát!','Fordul a kocka!','Most te jössz!'],
   hit:['Áú! Pont a bordám!','Oké, ez megvolt.','Hé! Ki szólt, hogy dobj?!','Pedig láttam, hogy jön!','Jól van, megyek…','Ezt még visszakapod!','Azt hittem, mellémegy!','Én meg pont odaléptem!','Hű, ez csípett!','Legközelebb lehajolok.'],
   catch:['Megvagy!','Ez most nálam marad!','Egyenesen a kezembe!','Most te ülsz le!','Majdnem kicsúszott!','Köszi! Erre vártam.','Elkaptam! Láttátok?!','Ezért gyakoroltam!'],
   dodge:['Hú, ez közel volt!','Majdnem!','A cipőmet se súrolta!','Ez simán átment alattam!','Na, hol vagyok?','Még itt vagyok!','Ennyit az ugrókötélről!'],
   duck:['A hajam nem ér!','Ez a fülem mellett ment el!','Megúsztam!','Jó, hogy lehajoltam!']
 }
 const starter=rng.int(2)
 const turns=Object.fromEntries(Object.keys(calls).map(k=>[k,ids[0]+starter]))
 const say=key=>calls[key][turns[key]++ % calls[key].length]
 const accepts=rng.chance(Math.max(.28,Math.min(.95,.67+bonds[tired][mate]*.045+(has(tired,'huseges','versengo')?.16:0))))
 const bench=(id,text,r,offset,chapter,event)=>{
   add('court','Kispad · '+teams[team(id)],name(id),text,r.bench[team(id)],6,'bench',offset,
     {court:'bench',speaker:id,team:team(id),chapter,event,round:r})
 }
 while(Math.max(...wins)<3){
   const n=rounds.length+1
   const lineup=groups.map(g=>g.map(id=>{
     const v=stats[id]
     // Fresh reserves have priority, especially after two consecutive starts.
     const priority=skill[id]+v.rest*17-v.played*10+rng.int(23)
     return {id,priority:id===tired?(n<3||!accepts?-999:n===3?999:priority):priority}
   }).sort((a,b)=>b.priority-a.priority).slice(0,5).map(v=>v.id))
   const reserve=groups.map((g,t)=>g.filter(i=>!lineup[t].includes(i)))
   const round={n,lineup,bench:reserve,before:wins.slice(),plays:[]}
   for(const i of ids){
     const v=stats[i]
     if(lineup[team(i)].includes(i)){v.played++;v.rest=0}else v.rest++
   }
   const live=lineup.map(g=>g.slice())
   const strength=i=>skill[i]+live[team(i)].reduce((acc,b)=>acc+(i===b?0:Math.min(5,bonds[i][b])),0)*.62-stats[i].played*2
   const pick=g=>rng.weightedPick(g,g.map(i=>Math.max(4,23+strength(i))))
   let attack=(starter+n-1)%2,lastDodge=false,holder=null
   while(live[0].length&&live[1].length){
     const thrower=holder??pick(live[attack])
     const target=rng.pick(live[1-attack])
     const diff=strength(target)-strength(thrower)
     const dodge=!lastDodge&&rng.chance(.19+diff*.002)
     const caught=!dodge&&rng.chance(.22+diff*.004+(has(target,'okos','strategiaz')?.07:0))
     const result=dodge?'dodge':caught?'catch':'hit'
     const removed=dodge?null:caught?thrower:target
     const play={attack,thrower,target,result,removed,before:live.map(g=>g.slice()),arc:rng.int(3)}
     play.call=holder!=null?say('counter'):live[attack].length===1?'Ezt most muszáj!':say('aim')
     play.reply=say(dodge&&play.arc===2?'duck':result)
     stats[thrower].throws++
     if(dodge)stats[target].dodges++
     else{
       stats[removed].outs++
       if(caught)stats[target].catches++
       else stats[thrower].hits++
       live[team(removed)].splice(live[team(removed)].indexOf(removed),1)
     }
     play.after=live.map(g=>g.slice())
     round.plays.push(play)
     attack=1-attack;holder=caught?target:null;lastDodge=dodge
   }
   round.winner=Number(live[0].length===0)
   wins[round.winner]++
   round.after=wins.slice()
   const point=wins.includes(3)
   const decisive=round.plays.at(-1)
   decisive.reply=decisive.result==='catch'?(point?'Megvan! Nyertünk!':'Elkaptam! Miénk a kör!'):
     point?'Ne! Ezen múlt az egész?!':'Jaj, én voltam az utolsó!'
   round.hero=decisive.result==='catch'?decisive.target:decisive.thrower
   rounds.push(round)
   const start=n===1?'Az első sípszó':n===3&&accepts?'Beáll a tartalék':n===5?'Mindent eldöntő kör':round.before.includes(2)?'Meccslabda':'Új felállás'
   add('court',n+'. kör',start,n===3&&accepts?name(tired)+' most lép először pályára.':'Öt játékos mindkét térfélen.',ids,4,'whistle',16+(n-1)*4,
     {court:'lineup',round,chapter:n+'. kör · Felállás'})
   add('court','Kidobós',n+'. kör','Az utolsó talpon maradó csapaté a kör.',ids,round.plays.length*dodgeBeat.length,
     round.before.includes(2)?'matchPoint':'rally',(n%2)*dodgeBeat.length,{court:'play',round,chapter:n+'. kör · Élő játék'})
   if(point){
     add('court','Lassítás',name(round.hero),decisive.result==='catch'?'Az utolsó elkapás':'Az utolsó találat',ids,6,'overtime',0,{court:'replay',round,chapter:'A döntő labda · Lassítás'})
   }
   add('court','Körgyőzelem',teams[round.winner],name(round.hero)+(decisive.result==='catch'?' elkapása':' találata')+' döntötte el a kört.',ids,4,'bench',32+(n-1)*4,
     {court:'point',round,chapter:n+'. kör · Eredmény'})
   if(point)break
   if(n===2){
     bench(tired,accepts?'Megvan a ritmusuk. Add ide a labdát, most én jövök!':'Látom, mit kéne csinálni, de remeg a lábam. Inkább más menjen be helyettem.',round,6,'Kispad · A döntés',
       change(tired,mate,'Az ígéret',accepts?3:-4))
   }else{
     const spectator=reserve[1-round.winner].find(i=>i!==tired)
     const reply=n===1?(decisive.result==='catch'?'Láttátok, hogy kinyúlt érte? Legközelebb inkább a lábát célozzuk!':'Túl közel álltunk egymáshoz. A következő körben széthúzódunk!'):
        n===4?'Kettő-kettő. Most már a padon sem tudok ülve maradni.':'A következő dobást én akarom. Már a tenyerem is viszket.'
     bench(spectator,reply,round,(n-1)*6,'Kispad · '+n+'. kör')
   }
 }
 const winner=Number(wins[1]===3),loser=1-winner
 for(const i of ids){
   const v=stats[i]
   scores[i]=Math.max(2,Math.min(98,36+v.played*5+v.hits*8+v.catches*11+v.dodges*3-v.outs*6-(i===tired&&!accepts?32:0)))
 }
 const best=t=>groups[t].slice().sort((i,j)=>scores[j]-scores[i])
 const last=rounds.at(-1)
 const hero=last.hero,leader=best(loser)[0]
 const weak=best(loser).at(-1)
 add('victory','Védettség · Kidobós',teams[winner],wins[winner]+'–'+wins[loser]+' a végeredmény. Az utolsó pontot '+name(hero)+' szerezte.',[hero,...best(winner).filter(i=>i!==hero).slice(0,2)],7,'overtime',6,{team:winner,location:'pier',chapter:'A győztes csapat'})
 booth(hero,last.plays.at(-1).removed,last.plays.at(-1).result==='catch'?'Még most is érzem a tenyeremben a labdát. A többiek már ordítottak, én meg csak álltam és szorítottam.':'Már elengedtem, amikor arra gondoltam, hogy el fogja kapni. Aztán megláttam, hogy lepattan róla.',2)
 booth(tired,mate,!accepts?'Tudom, mit ígértem. De a padról legalább tudtam segíteni. Remélem, ők is így látták.':stats[tired].hits+stats[tired].catches>0?'Két körig néztem őket a padról. Amikor végre pontot szereztem, elfelejtettem, mennyire álmos vagyok.':'Jó ötletnek tűnt beszállni. Most inkább nem nézem vissza azt a kört.',3)
 const shared=rounds.flatMap(r=>r.plays).filter(p=>p.before[team(a)].includes(survivor)&&p.before[team(a)].includes(a))
 const saved=shared.some(p=>p.target===survivor&&p.result==='catch')
 const caught=shared.some(p=>p.target===a&&p.result==='catch')
 booth(a,survivor,saved?'Megvillant a karkötő. Félreugrottam, ő meg elkapta! Most már elhiszem, hogy tényleg volt terve.':
   caught?'Annyira figyeltem a karkötőt, hogy észre sem vettem, hogy felém repül a labda. Fogalmam sincs, hogy kaptam el.':
   shared.length?'Ott álltunk egymás mellett, én meg elfelejtettem, mit jelent a karkötő. Remélem, nem látszott az arcomon.':
   'Kitaláltuk a világ legjobb kézjelét. Erre egyszer sem voltunk együtt a pályán!',4)
 talk('Stég · 18:25','Számadás a parton','pier',leader,weak,
    stats[weak].played===0?'Te végig a padon maradtál. Miért nekünk kellett mindent elvinni a hátunkon?':'Most mindenki azt nézi, ki esett ki leghamarabb. Te mit mondasz majd a tűznél?',
    stats[weak].played===0?'Én kiabáltam be, mikor kell kitérni. A padról is láttam, hol hagytatok rést.':'Azt, hogy a tiéd is volt az a kör. Ha veszítünk, akkor együtt veszítünk.',62,stats[weak].played===0?-3:1)
 return {shots,rounds,winner,loser,wins,stats,events,tired,accepts,hero,missing:out}
}
