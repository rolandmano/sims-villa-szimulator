// Preserve the seeded result of the original three timed sections. The crowd
// only picks sides after the clock is set and never consumes a race roll.
function finaleEpisode({before,eliminated,cast,bonds,shows,skill,rng,setup}){
 const {shots,trust,name}=campScenes({before,cast,bonds})
 const [a,b]=before,guests=eliminated.slice(),all=[...before,...guests]
 const rows=before.map(id=>({id,splits:[0],legs:[],fans:[]}))
 for(let leg=0;leg<3;leg++)for(const r of rows){
   const cs=4200+rng.int(1700)-skill[r.id]*12
   r.legs.push(cs)
   r.splits.push(r.splits.at(-1)+cs)
 }
 const tie=rows[0].splits[3]===rows[1].splits[3]
 const extra=tie?rng.int(2):-1
 for(const [j,r] of rows.entries()){
   r.extra=tie?600+Number(extra===j):0
   r.total=r.splits[3]+r.extra
 }
 const [win,second]=rows.slice().sort((x,y)=>x.total-y.total)
 const winner=win.id,out=second.id,gap=second.total-win.total
 const affinity=(id,target)=>2*bonds[id][target]+bonds[target][id]
 for(const id of guests){
   const diff=affinity(id,a)-affinity(id,b)
   const side=diff===0?Number(rows[0].fans.length>rows[1].fans.length):Number(diff<0)
   rows[side].fans.push(id)
 }
 for(const r of rows)r.fans.sort((x,y)=>affinity(y,r.id)-affinity(x,r.id))
 const bronze=shows[24].out,first=guests[0]
 const rival=guests.slice().sort((x,y)=>affinity(x,winner)-affinity(y,winner))[0]
 const cue=(finalCut,chapter,text,people,key,lines,meta={})=>{
   shots.push({kind:'finale',finalCut,chapter,label:chapter,headline:chapter,text,people,
     lines,seconds:4*lines.length,music:'final'+key,offset:0,rows,...meta})
 }
 const quote=id=>arrivalLine(setup,cast[id],setup?.arrivals?.indexOf(id)??id)
 const flash=(id,chapter,source,line,key,offset,reply)=>{
   const lines=[[id,line]]
   if(reply)lines.push([id,reply])
   cue('flash',chapter,line,[id],key,lines,{archive:{...source,broll:true},offset})
 }
 cue('dawn','Az utolsó reggel','Két bevetetlen ágy. A folyosón valaki már összepakolt.',before,'Dawn',[
   [a,'Ma reggel először nem állt senki a tükör előtt.'],
   [b,'Azért a fogkefédet megint az én poharamba tetted.'],
   [a,'Vidd haza. Majd ha hiányzom, ránézel.'],
   [b,'Akkor inkább írj rám. A fogkeféd marad.']],{event:trust(a,b,'Az utolsó reggel',2)})
 cue('shore','Ismerős kürtszó','A két döntős lesétál az üres stégre.',before,'Shore',[
   [b,'Hallod? Ez az a hajó, amivel idejöttünk.'],
   [a,'Azt hittem, csak este jön értünk.'],
   [b,'Ezt a hangzavart húsz ember is alig hozná össze.']])
 cue('ferry','Húszan a fedélzeten','A túlpart felől befut a tábor összes korábbi versenyzője.',guests,'Ferry',[
   [bronze,'Megígértem, hogy integetek. Azt nem mondtam, hogy milyen közelről!'],
   [first,'Én most az egyszer utoljára akarok leszállni.'],
   [guests[7],'Látom a faházunkat! Ki hagyta nyitva az ablakot?'],
   [guests[12],'Én. Még mindig szárad a cipőm.']])
 cue('dock','Újra a stégen','A két döntős elé húsz régi táborlakó érkezik.',all,'Dock',[
   [a,'Mostanában mindig elment valaki erről a stégről.'],
   [first,'Én meg már elfelejtettem, hogy néz ki innen a tábor.'],
   [b,'Várjatok, ugye nem szavaztok megint?'],
   ['host','Ma csak a hangotokra lesz szükség. Füldugó a Séfnél!']])
 cue('sides','Kinek szurkolsz?','A visszatérők a táborban kialakult kapcsolataik alapján választanak oldalt.',all,'Sides',[
   ['host',name(a)+' szurkolói a borostyánszínű, '+name(b)+' szurkolói a türkiz zászlóhoz!'],
   ['guide','Aki még vacillál, annak adok egy felmosót.'],
   [bronze,'Tegnap még itt álltam köztetek. Most meg muszáj választanom.'],
   ['host','Aki a leghangosabb, kap egy torokcukorkát. Az órát csak a futók állíthatják meg!']])
 for(const [j,r] of rows.entries()){
   const id=r.id,fan=r.fans[0]??'guide'
   cue('fans','A lelátón · '+name(id),r.fans.length+' szurkoló a zászló mellett.',all,'Fans',[
     [fan,!r.fans.length?'Akkor majd én kiabálok. A hangerővel nem lesz gond.':j?'A hídnál figyeld a zászlót! Én fogom lengetni.':'Kitaláltunk egy rigmust. Csak a végét nem tudjuk még.'],
     [id,j?'A víz helyett a zászlót nézem. Jó lesz.':'A vége legyen az, hogy már beértem!'],
     [fan,j?'Csak a lábad elé is nézz néha!':name(id)+'! '+name(id)+'! Na, eddig jutottunk.']],{side:j,offset:12*j})
 }
 for(const [j,id] of before.entries()){
   const offset=20*j,title=name(id)+' · '
   cue('arrival',title+'Az első mondat','Az érkezés napján a stégen.',[id],'Past',[[id,quote(id)]],{offset})
   const exit=shows.find(sh=>sh.out===id)
   if(exit){
     flash(id,title+'A búcsú',exit.shots.find(s=>s.ritual==='sail'),'Akkor azt hittem, ennyi volt.', 'Past',offset+4)
     flash(id,title+'Második esély',shows[14].shots.find(s=>s.solo==='boat'&&s.guest===id),'Aztán még egyszer kikötöttem itt.', 'Past',offset+8)
   }else{
     const jump=shows[1].shots.find(s=>s.kind==='dive'&&s.row.id===id)
     flash(id,title+'A sziklán',jump,jump.row.jump?'Az első lépés volt a legnehezebb.':'Akkor nem mertem leugrani.', 'Past',offset+4)
     const pair=shows[20].shots.find(s=>s.duetCut==='race'&&s.row.leg===2&&s.people.includes(id))
     flash(id,title+'Együtt a tutajon',pair,'Ott még ketten kerestük az egyensúlyt.', 'Past',offset+8)
   }
   flash(id,title+'Hazafelé',shows[23].shots.find(s=>s.wayCut==='rail'&&s.run.id===id),'A csillében csak a kapura gondoltam.', 'Past',offset+12)
   flash(id,title+'Elődöntő',shows[24].shots.find(s=>s.dareCut==='warm'&&s.people[0]===id),'Most már egyetlen futam van hátra.', 'Past',offset+16)
 }
 cue('rules','A célszalag','Parti futás, egyensúlypálya és a célegyenes. A tét százezer dollár.',all,'Rules',[
   ['host','Huszonketten érkeztetek. Ma már csak két rajtszámot hoztam.'],
   ['guide','A fövenyen át a fatörzsekig, aztán fel a hídra. A pallók billegnek. Én ellenőriztem.'],
   ['host','Két időkapu, egy célszalag. Ha egyszerre értek be, jön egy rövid ráadás.'],
   ['host','Aki először szakítja át a szalagot, hazavisz százezer dollárt!']])
 cue('gun','Rajtvonal','Mindkét futó egyszerre indul.',all,'Gun',[
   [a,'A végén megvárjuk egymást?'],[b,'Persze. A vonal túloldalán.'],['guide','Rajt!']])
 const leg=(finalCut,chapter,text,key,lines,index,from,to)=>cue(finalCut,chapter,text,before,key,lines,{index,from,to})
 leg('run','I. · A fövenyen','Az első bójáig a kemény homokon lehet gyorsítani.','Run',[
   [a,'A víz mellett keményebb a homok!'],[b,'Kösz! Pont arra akartam menni!'],
   ['host','Az első kanyar után elfogy a sima út.'],[b,'Hogy kerültek ide ezek a fák?'],
   ['guide','Én is szeretem, ha van egy kis változatosság.']],0,0,.52)
 leg('logs','Három fatörzs','A futók lendületből ugranak át az akadályokon.','Logs',[
   [b,'Egy… kettő…'],[a,'Ott a harmadik is!'],['host','Az első kapunál két külön óra ketyeg.'],
   ['guide','Csak akkor lassíts, ha már átértél!']],0,.52,1)
 function split(index,key){
   const [x,y]=rows.map(r=>r.splits[index]),delta=Math.abs(x-y),lead=x<y?a:b
   const message=delta?name(lead)+' vezet. Az előny '+duetTime(delta)+'.':'Századra azonos idő!'
   cue('split',index===1?'Az első időkapu':'A második időkapu','Az órán a rajt óta eltelt idő látszik.',all,key,[
     ['host',message],[index===1?a:b,index===1?'Nem hallom a lépéseimet a kiabálástól!':'Végre szilárd talaj!'],
     ['guide',index===1?'A pallón egyesével szedd a lábad!':'A kanyar után már látjátok a szalagot!']],{index})
 }
 split(1,'Split')
 cue('chant','A hídfőnél','A szurkolók a korlátnál várják a két futót.',guests,'Chant',[
   [guests[3],'Tegnap még nem billegett ennyire!'],
   [guests[9],'Tegnap még volt alatta tartóoszlop.'],[bronze,'Ne nézzetek le!']])
 leg('bridge','II. · A víz fölött','A kötélhíd hullámzik a futók alatt.','Bridge',[
   [b,'Két deszka között látom a tavat.'],[a,'Én direkt nem nézek oda.'],
   ['guide','A fehér jeleket kövessétek!'],[b,'Egyik jel a másik után. Megvan.'],['host','És most jön a híd mozgó fele!']],1,0,.5)
 leg('tilt','A billenőpallók','A pallók a futók súlyától fordulnak át.','Tilt',[
   [a,'Még egy lépés és átbillen!'],[b,'Pont ezt próbálom elkerülni!'],
   ['host','Már látszik a második kapu!'],['guide','A harang után egyből jobbra!']],1,.5,1)
 split(2,'Bell')
 cue('breath','A kanyar mögött','A nézők a célkapunál gyülekeznek.',guests,'Breath',[
   [guests[5],'A stég végéről fogom nézni.'],[first,'Innen látod a két pályát egyszerre!'],
   [bronze,'Most már értem, miért rekedt be mindig mindenki a lelátón.']])
 leg('sprint','III. · A célegyenes','A tábor kapujától már csak a szalagig kell futni.','Sprint',[
   [a,'Hallom a nevünket!'],[b,'Én már csak a szívemet hallom.'],
   ['host','Még egy kanyar!'],['guide','Most kell beleadni mindent!']],2,0,.71)
 if(tie)leg('tie','Holtverseny','A rendes táv végén mindkét óra ugyanazt mutatja.','Tie',[
   ['guide','Egyszerre! Ugyanaz a század!'],['host','Akkor jöjjön a ráadás a két bója között!'],['guide','Rajt!']],2,.71,1)
 cue('finish','Az utolsó méterek','A befutót a célvonal kamerája rögzíti.',all,'Finish',[
   ['host',tie?'A ráadásban egyetlen lépés is dönthet!':'Már csak a szalag van előttük!'],
   ['guide','A kamera forog.'],[bronze,'Most!'],['host','Állítsuk meg a képet!']],{tie})
 cue('frame','Célfotó','A célbíró visszanézi a célvonal pillanatát.',all,'Frame',[
   ['guide','A piros vonalat figyeld!'],['host','Képkockánként. Még egyet… ott!'],['guide','Az órákat is ellenőriztem. Mehet.']],{tie})
 cue('name','Eredményhirdetés','Chris felbontja a célbíró borítékát.',all,'Name',[
   ['host','A Totál Dráma Sziget győztese…'],['host',name(winner)+'! A százezer dollár a tiéd!'],
   [winner,'Tényleg én? Várj, ezt még egyszer hallanom kell!'],['guide',name(winner)+', te nyertél. Most már megállhatsz.']],{winner})
 cue('silver','A másik oldalon',name(out)+' a második helyen ért célba.',before,'Silver',[
   [out,'A legvégén behunytam a szemem. Pont a szalagot nem láttam.'],
   [winner,'Én meg egyből téged kerestelek.'],[out,'Azt ígértük, megvárjuk egymást.'],
   [out,'Most már mehetünk együtt. Gratulálok!']],{winner,event:trust(out,winner,'A célvonal túloldalán',5)})
 cue('cup','A díjátadás','A győztes megkapja a kupát és a százezer dolláros csekket.',all,'Cup',[
   ['host',name(winner)+', gyere fel a dobogóra!'],
   ['guide','A kupát az alján fogd meg. Tegnap ragasztottam vissza a fülét.'],
   [winner,'A csekk is ekkora? Hogy fogom ezt felvinni a hajóra?'],
   ['host','Majd a Séf evez.']],{winner})
 cue('cheers','A dobogó körül','Az első három helyezett még egyszer együtt áll a tóparton.',all,'Cheers',[
   [rival,'Bevallom, egyszer már elképzeltem, hogy te ülsz azon a hajón.'],
   [winner,'Én is. Minden egyes tábortűznél.'],[rival,'Ma te ülsz fel utoljára. Megérdemled.'],
   [bronze,'A dobogóról le ne gyertek! Hozom a többieket.']],{winner,rival,bronze})
 cue('photo','Az utolsó csoportkép','Huszonkét Sim és a két műsorvezető az utolsó közös képen.',all,'Photo',[
   ['host','A hátsó sorból is szeretnék arcokat látni!'],['guide','Mindenki befér. A kupa is.'],
   [first,'Várjatok, még pislogok!'],['host','Három, kettő, egy… sziget!']],{winner,bronze})
 const votes=shows.filter(sh=>sh.result).map(sh=>{
   const counts=new Map(sh.options.map(id=>[id,0]))
   for(const [,id] of sh.result.rounds[0])counts.set(id,(counts.get(id)||0)+1)
   const [x,y=0]=[...counts.values()].sort((m,n)=>n-m)
   return {sh,diff:x-y}
 }).sort((u,v)=>u.diff-v.diff)
 const {sh,diff}=votes[0]
 const dive=shows[1].shots.find(s=>s.kind==='dive'&&s.row.jump)||shows[1].shots.find(s=>s.kind==='dive')
 flash(dive.row.id,'Az első szikla',dive,'Amikor először lenéztem…','Reel',0,dive.row.jump?'A part sokkal közelebbinek tűnt.':'Azt hittem, ezt könnyebb lesz bevállalni.')
 const ballot=sh.shots.find(s=>s.ritual==='sail')
 flash(sh.out,'A legszorosabb szavazás · '+sh.ep.n+'. rész',ballot,diff?'Az első körben '+diff+' szavazat volt a különbség.':'Az első körben döntetlen volt.','Reel',8,'Aznap én mentem haza.')
 const back=shows[14].returned[0]
 flash(back,'A második esély',shows[14].shots.find(s=>s.guest===back&&s.solo==='boat'),'Másodszor már tudtam, mi vár rám.','Reel',16,'Mégis visszajöttem.')
 const hug=shows[24].shots.find(s=>s.dareCut==='fire')
 flash(bronze,'Az utolsó közös este',hug,'Egy mályvacukor. Három darab.','Reel',24,'Azt az estét hazaviszem.')
 cue('arrival','A győztes első mondata','Vissza az első napra.',[winner],'Reel',[[winner,quote(winner)],[winner,quote(winner)]],{offset:32})
 cue('night','Jó éjt, sziget!','Az üres stégen lassan kialszanak a fények.',[],'Night',[
   ['guide','Mindenki a hajón van?'],['host','Huszonkettő. Most először senkit sem hagytunk itt.'],
   ['guide','Akkor már csak a tüzet kell eloltani.'],['host','Jó éjt, Wawanakwa!']])
 cue('end','Évadzáró','Az évad véget ért. A helyezések és a visszajátszások elérhetők a menüben.',[winner,out,bronze],null,[[winner,name(winner)]],{winner,music:null})
 return {shots,rows,tie,gap,winner,out,guests}
}
