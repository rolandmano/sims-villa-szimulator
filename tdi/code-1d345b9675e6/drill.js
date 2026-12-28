// Episode 12. Resolve endurance, friendships and voting intentions once per season.
function drillEpisode({groups,cast,teams,setup,bonds,previous,rng,scores}){
 const shots=[],events=[]
 const team=id=>Number(groups[1].includes(id)),name=id=>cast[id].name
 const has=(id,...traits)=>cast[id].traits.some(x=>traits.includes(x))
 const clamp=n=>Math.max(0,Math.min(100,n))
 const add=(kind,label,headline,text,people,seconds,music,offset,extra={})=>
   shots.push({kind,label,headline,text,people,seconds,music,offset,...extra})
 function trust(a,b,title,v){
   const previous=bonds[a][b],value=conversationValue(cast,a,b,v)
   bonds[a][b]+=value;bonds[b][a]+=value
   const e={a,b,title,previous,value,after:bonds[a][b]}
   events.push(e)
   return e
 }
 function chat(location,label,story,a,b,line,reply,at,v,music='reveille'){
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
 const {guide:left,runner:right}=previous.trust.runs.find(r=>r.k===previous.trust.winner)
 const [a,b]=all.flatMap((id,i)=>all.slice(i+1).map(j=>[id,j])).sort(([i,j],[k,l])=>close(k,l)-close(i,j))[0]
 const rest=rng.shuffle(all.filter(id=>![a,b,friend,room,left,right].includes(id)))
 chat('cabin','Faház · 05:12','A sípszó előtt',friend,room,
   'Még hallom, ahogy '+name(previous.out)+' visszakiabált a hajóról. Azt hittem, ma legalább alhatunk.',
   'A Séf az ablak alatt áll egy síppal. Tegyél úgy, mintha már felöltöztél volna!',0,3)
 chat('mess','Ebédlő · 05:40','Két bögre víz',left,right,
   'Tegnap még a levegőben lógtam. Most meg a bögrém alján keresem a reggelimet.',
   'Nézd a falat! A Séf felírta a menüt. Hat kör a tó körül. Repetázni kötelező.',12,2)
 chat('pier','Stég · 06:05','Fél szendvics',a,b,
   'A sajátomból hagytam neked egy felet. Csak gyere kicsit közelebb, mindjárt szétszedik a sirályok.',
   'Most is a sirályok miatt ülsz mellém? Mert én tegnap este óta keresem az alkalmat, hogy kettesben legyünk.',24,5)
 booth(b,a,'Azt beszéltük meg, hogy ez kettőnk között marad. Aztán megláttam a piros lámpát a stég végében. Szia, anya!',0)
 chat('cabin','Faház · 06:20','Egy pár száraz zokni',rest[0],rest[1],
   'A szárítókötélen a nevem volt a zoknimon. Most meg a te lábadon van.',
   'Akkor így már azt is tudom, miért szorít. Csak a sorakozóig kérem kölcsön!',36,-3)
 function host(chef,title,text,offset){
   add('presenter','Katonai kiképzés',title,text,[],8,'bugle',offset,
     {role:chef?setup?.guide:setup?.host,location:'pier',chapter:title})
 }
 host(false,'Szabadnap','Ma a Séf kapta a műsort. Én kaptam egy nyugágyat. Szerintem mind a ketten jól jártunk. Ti majd meséljetek!',0)
 host(true,'Sorakozó!','Tizenkét újonc! Öt szakasz! Aki kiesik, leül a padra. Aki utoljára állva marad, az egész csapatát megmenti!',8)
 const solo=groups.find(g=>g.length===1)?.[0]
 host(true,'A csapat utolsó embere',solo==null?'Csapatonként az utolsó ember eljut a döntőig. Mindenki más minden körben a helyéért küzd. Sípra indultok!':
   name(solo)+', egyedül maradtál, így már biztos a helyed holnap. A másik csapat ma mindenképp szavaz.',16)
 const stations=[
   ['mud','Bakancs a sárban','06:30','boots',3,'Végig a gumik között! Aki mellélép, annak vége a futásnak!',
    ['Ez az első pocsolya mélyebb, mint a tegnapi tó.','Előbb a jobb, aztán a bal! Nézz rám, ne a sárra!'],
    ['A bakancsom bent maradt. Én kijöttem.','A zoknira már tényleg nem lesz szükségem.','Visszamehetek a cipőfűzőmért?']],
   ['hurdle','A vörös sorompó','09:15','hurdles',3,'Nézzétek a piros lécet! Minden sípszóra feljebb kerül. Aki leveri, kiáll!',
    ['Tegnap a rádióban még szóltak, hogy mikor ugorjak!','Most én szólok. Három, kettő… most!'],
    ['Hozzáért a sarkam. Azt a hangot sosem felejtem el.','Na jó. A harmadiknál már a léc ugrott nagyobbat.','A lábam maradt lent vagy a léc jött fel?']],
   ['signal','Vigyázz, kész… állj!','12:40','freeze',2,'Zöldre meneteltek. Pirosra megálltok. Egyetlen plusz lépés, és mehettek a padra!',
    ['Ha még egyszer zöldre vált, a lábam magától indul.','A lámpát figyeld! A Séf direkt járkál előttünk.'],
    ['Én megálltam. A térdem még tett egy kört.','Azt hittem, csak villant. Rosszul hittem.']],
   ['beam','Gerenda a viharban','16:05','deluge',2,'Az eső marad. A gerenda mozog. Csapatonként egy ember jut tovább a tóhoz!',
    ['Neked is billeg vagy csak én szédülök?','A túlparton azt a sárga fényt nézd. Az legalább egy helyben marad!'],
    ['Hű, ez hideg! Hozna valaki egy törölközőt?','A gerenda mehet tovább nélkülem. Én úszom.']],
   ['post','Az utolsó őrség','19:30','vigil',1,'Két cölöp, két újonc. Egy lábon maradtok. Aki először vízbe esik, a csapatát viszi a tűzhöz!',
    ['Ha most hunyok egyet, szerintem reggel lesz.','Én már a hullámokat számolom. A háromszáznál abbahagytam.'],
    ['Megcsúsztam… Ennyi volt. Sajnálom, srácok.']]
 ]
 const endurance=cast.map((m,i)=>76+rng.int(14)+5*has(i,'gymrat','hiperaktiv')+3*pursues(m,'win'))
 const order=[],rounds=[]
 let active=rng.shuffle(all)
 const film=(round,ids,drop,lines,offset,extra={})=>{
   const intro=drop==null
   add('training',round.time+' · '+round.title,intro?round.title:name(drop),lines[0][1],ids,12,round.music,offset,
     {drillCut:round.track,round:round.index,drop,lines,chapter:intro?round.title:round.title+' · '+(offset/12)+'. futam',...extra})
 }
 for(const [index,[track,title,time,music,count,rule,opening,exits]] of stations.entries()){
   const row={index,track,title,time,music,ids:active.slice(),drops:[]}
   rounds.push(row)
   const focus=rng.shuffle(active)
   film(row,active,null,[['guide',rule],[focus[0],opening[0]],[focus[1],opening[1]]],0)
   const relevant=[['gymrat','hiperaktiv'],['kalandvagyo','gymrat'],['okos','beketuro'],['beketuro','versengo'],['versengo','gymrat']][index]
   const power=new Map()
   for(const id of active){
     const ally=closest(id,active)
     const help=Math.max(-3,Math.min(5,bonds[id][ally]))
     const loss=8+rng.int(9)+3*has(id,'letargikus','ugyetlen')-3*has(id,...relevant)-2*pursues(cast[id],'team')
     endurance[id]=clamp(endurance[id]-loss)
     power.set(id,endurance[id]+help+9*has(id,...relevant)+3*pursues(cast[id],'bold')+rng.int(24))
   }
   for(let j=0;j<count;j++){
     const pool=active.filter(id=>index===4?id!==solo:active.some(i=>i!==id&&team(i)===team(id)))
     const drop=pool.sort((i,j)=>power.get(i)-power.get(j))[0]
     const next=active.filter(i=>i!==drop)
     const reply=closest(drop,next.filter(i=>team(i)===team(drop)))??next[0]
     const support=index===4||rng.chance(.57+.023*bonds[reply][drop]+.18*has(reply,'gondoskodo','onzetlen'))
     const event=trust(drop,reply,index===4?'Tisztelgés a döntőben':support?'Biztatás a pálya szélén':'Gúny a sorban',support?3:-4)
     const advice=[
       ['Rövid lépések!','A második sorban már süpped a föld.','Még egy sor gumi. Meglesz!'],
       ['Vedd fel a ritmust!','Most emelt egyet a lécen!','Csak a felső csíkot figyeld!'],
       ['Ez most hosszú zöld.','Ne dőlj be a sípnak!'],
       ['Feltámadt a szél!','Jön még egy hullám!'],
       ['Hallod a többieket? Még mindig itt vannak velünk.']
     ][index][j]
     const reaction=index===4?'Nagyon megszorongattál. Ezt a kört holnap is érezni fogom.':
       support?['Pihenj, innen átveszem!','Nagyot mentél! A többiek is látták.','Szurkolj nekem a padról, jó?'][j]:
       ['Most legalább tudjuk, ki nem fogja megnyerni.','Hát ezért kár volt ilyen korán felkelni.','Még jó, hogy nekünk is maradt hely.'][j]
     const result={id:drop,team:team(drop),rank:active.length,title,energy:endurance[drop],index}
     row.drops.push(result)
     order.push(result)
     film(row,active,drop,[[reply,advice],[drop,exits[j]],[reply,reaction]],12*(j+1),
       {reply,event,energy:result.energy,rank:result.rank})
     active=next
   }
   row.after=active.slice()
   if(index===1||index===3){
     const id=row.drops.at(-1).id
     booth(id,active[0],index===1?'A saját köröm alatt alig kaptam levegőt. Most meg itt ülök, és teli torokból kiabálok, hogy hajrá!':
       'A partról nézve ez két keskeny cölöp. Ott fent viszont egy egész csapat súlya van az ember vállán.',index)
   }
 }
 const champion=active[0],winner=team(champion),loser=1-winner
 order.push({id:champion,team:winner,rank:1,title:'Az utolsó őrség',energy:endurance[champion],index:4})
 order.reverse()
 for(const r of order)scores[r.id]=clamp(94-5*r.rank+r.energy*.13)
 add('training','Védettség',teams[winner],name(champion)+' maradt talpon az utolsó őrségben.',groups[winner],8,'dogtags',0,
   {drillCut:'result',chapter:'A kiképzés győztese',team:winner,verdict:name(champion)+' tartott ki a legtovább!'})
 const finalists=rounds[4].ids
 if(finalists.includes(a)&&finalists.includes(b)){
   chat('pier','Stég · 20:10','Ketten a lámpásnál',a,b,
     'Azon a két cölöpön állva egyetlen dologra tudtam gondolni.',
     'Hogy itt a stég végében még pont elférnénk egy padon? Én is.',8,5,'dogtags')
 }else if(finalists.includes(a)||finalists.includes(b)){
   const onPost=finalists.includes(a)?a:b
   chat('pier','Stég · 20:10','Ketten a lámpásnál',onPost,onPost===a?b:a,
     'A cölöpről végig láttalak. A többiek kiabáltak, te meg egyszer csak rám mosolyogtál.',
     'Arra gondoltam, hogy ha holnap is itt vagyunk, most én hozom a szendvicset.',8,5,'dogtags')
 }else chat('pier','Stég · 20:10','Ketten a lámpásnál',a,b,
   'A végén már a parton is mindenki fél lábon állt. Te miért nem?',
   'Mert végig nekem dőltél. Ha én is felemelem a lábam, most mindketten a tóban ülünk.',8,5,'dogtags')
 const squad=groups[loser]
 let campaign=null
 if(squad.length>=3){
   const mover=squad.slice().sort((i,j)=>Number(pursues(cast[j],'plan'))-Number(pursues(cast[i],'plan'))||scores[i]-scores[j])[0]
   const rival=squad.filter(i=>i!==mover).sort((i,j)=>close(mover,i)-close(mover,j))[0]
   const target=closest(rival,squad.filter(i=>i!==mover))
   const listener=closest(mover,squad.filter(i=>i!==target))
   const agrees=rng.chance(Math.min(.92,Math.max(.12,.52+.035*(bonds[listener][mover]-bonds[listener][target])+.16*pursues(cast[mover],'plan'))))
   const prompt=listener===rival?'Tudom, hogy '+name(target)+' közel áll hozzád. De ha egymást véditek, akkor rám kerül sor.':
     name(rival)+' engem küldene haza. Ha ma '+name(target)+' megy, holnap már nem lesznek ketten ellenem.'
   chat('cabin','Faház · 20:35','Suttogás a priccsnél',mover,listener,prompt,
     agrees?'Jó. Azt írom a lapra, hogy '+name(target)+'. Akkor viszont holnap mellém állsz.':'Ne engem kérj erre. Ha bajod van vele, mondd el neki is!',20,agrees?4:-3,'dogtags')
   campaign={mover,rival,target,listener,agrees,source:shots.at(-1)}
   booth(mover,target,'Ha most nem bontom meg ezt a párost, holnap ők dönthetik el, hogy ki megy haza. Én nem várom meg.',2)
 }else{
   chat('cabin','Faház · 20:35','Két név maradt',squad[0],squad[1],
     'Ketten vagyunk. Pontosan tudom, melyik nevet fogod leírni.',
     'Akkor legalább megígérhetjük, hogy a rövid szál után is szóba állunk egymással.',20,3,'dogtags')
 }
 return {shots,events,groups,rounds,order,champion,winner,loser,campaign}
}

// A promise affects the decision before the first ballot. Runoffs use the normal voting rules.
function drillDecision(campaign,voter,choice){
 if(!campaign)return choice
 const {mover,listener,target,agrees}=campaign
 if(voter===mover)return target
 if(voter!==listener||!agrees)return choice
 campaign.intention=choice
 return target
}
function drillReplay(game,result){
 const c=game.campaign
 if(!c||!c.agrees||c.intention===c.target||result.out!==c.target)return []
 const votes=result.rounds[0].filter(([,id])=>id===c.target).length
 const half=game.groups[game.loser].length/2
 if(votes<=half||votes-1>half)return []
 c.decisive=true
 return [{...c.source,event:null,chapter:'A döntő beszélgetés',story:'A döntő beszélgetés',label:'Visszajátszás · 20:35',music:'dogtags',offset:32}]
}
