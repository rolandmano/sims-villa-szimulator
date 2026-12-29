// Season goals depend on the Sim, never on the order in which the editor is opened.
const goals=[
 {id:'win',title:'Megnyerni az évadot',tags:['versengo','gymrat','bosszuallo','forrofeju'],
  effect:'Több erőt tartalékol a versenyekre. A kidobósban és a későbbi próbákon előnyt kap, a döntőben gyorsabban fut.'},
 {id:'team',title:'Két csapatpróbát nyerni',tags:['gondoskodo','onzetlen','huseges','gymrat','beketuro'],
  effect:'Gyorsabban építi a medencét, az erdőben jobb útvonalat keres, és gyakrabban biztatja a társait a félelempróbán.'},
 {id:'friend',title:'Igazi barátot találni',tags:['cuki','flortos','naiv','huseges','gondoskodo','introvertalt','buta'],
  effect:'A jó beszélgetések egy plusz bizalompontot érnek. A barátsághoz mindkét fél bizalma érje el az ötöt.'},
 {id:'stage',title:'Fellépni a tehetségkutatón',tags:['diva','bohoc','karizmatikus','dramai','cringe','partyanimal'],
  effect:'Többet gyakorol a válogatásra, és kisebb eséllyel hibázik a színpadon.'},
 {id:'bold',title:'Legyőzni a saját félelmemet',tags:['kalandvagyo','orult','ugyetlen','kiserteties','introvertalt'],
  effect:'Könnyebben rászánja magát a sziklaugrásra, és a hetedik részben nagyobb eséllyel gyújtja meg mindhárom lámpát.'},
 {id:'awake',title:'Ébren maradni az őrség végéig',tags:['hiperaktiv','partyanimal','kiserteties','letargikus'],
  effect:'Az ébrenmaradásos próbára tartalékolja az energiáját, így tovább bírja alvás nélkül.'},
 {id:'plan',title:'Eljutni az egyéni játékig',tags:['strategiaz','okos','ordogi','manipulativ','felteken','pletykas'],
  effect:'A csapatszavazáson nagyobb eséllyel védi a szövetségeseit, és inkább a gyengébben teljesítőkre szavaz.'},
 {id:'quiet',title:'Az első szavazásomat voks nélkül megúszni',tags:['laza','beketuro','introvertalt','naiv','letargikus'],
  effect:'Az első saját szavazásán igyekszik a háttérben maradni. A bizonytalan társak kisebb eséllyel írják le a nevét.'}
]
const goalCache=new WeakMap()
function simGoal(m){
 if(goalCache.has(m))return goalCache.get(m)
 const options=goals.map(goal=>({goal,matches:m.traits.filter(t=>goal.tags.includes(t))}))
 const best=Math.max(...options.map(o=>o.matches.length))
 const pool=options.filter(o=>o.matches.length===best)
 const chosen=pool[(seedFromString(m.id)>>>0)%pool.length]
 goalCache.set(m,chosen)
 return chosen
}
function pursues(m,id){return simGoal(m).goal.id===id}
function conversationValue(cast,a,b,value){
 return value>0&&(pursues(cast[a],'friend')||pursues(cast[b],'friend'))?value+1:value
}
function goalVoteWeight(voter,candidate,bond,risk,first,teamPhase){
 const tactical=teamPhase&&pursues(voter,'plan')
 const discreet=first&&pursues(candidate,'quiet')&&Math.abs(bond)<=2
 return Math.max(.3,5+risk*(tactical?1.45:1)-bond-(tactical&&bond>=3?1:0))*(discreet?.72:1)
}
