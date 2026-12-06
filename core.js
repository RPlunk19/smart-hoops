(function(g){'use strict';
const locations={
'Close left':{x:144,y:48,ft:4},'Close center':{x:170,y:53,ft:4},'Close right':{x:196,y:48,ft:4},
'Left layup':{x:143,y:38,ft:3},'Right layup':{x:197,y:38,ft:3},
'Short left':{x:125,y:70,ft:8},'Short center':{x:170,y:80,ft:8},'Short right':{x:215,y:70,ft:8},
'Left short corner':{x:99,y:35,ft:11},'Right short corner':{x:241,y:35,ft:11},
'Left elbow':{x:130,y:113,ft:14},'Right elbow':{x:210,y:113,ft:14},
'Midrange center':{x:170,y:130,ft:16},'Left midrange wing':{x:81,y:91,ft:16},'Right midrange wing':{x:259,y:91,ft:16},
'Free throw':{x:170,y:113,ft:13},'Short free throw':{x:170,y:94,ft:10},
'Left corner':{x:35,y:35,ft:21},'Right corner':{x:305,y:35,ft:21},
'Left wing':{x:52,y:141,ft:23},'Right wing':{x:288,y:141,ft:23},'Top':{x:170,y:184,ft:24}};
const spots=['Left corner','Left wing','Top','Right wing','Right corner'];
const mid=['Left short corner','Left midrange wing','Midrange center','Right midrange wing','Right short corner'];
const close=['Close left','Short left','Short center','Short right','Close right'];
const ranges=['close','midrange','full'];
function recommendedRange(age,level){const n=Number(age);if(age!==''&&age!=null&&Number.isFinite(n)&&n>0){if(n<10)return 'close';if(n<14)return 'midrange';return level==='youth'?'midrange':'full'}return level==='youth'?'close':level==='advanced'?'full':'midrange'}
function adaptSpot(spot,range,hand='right'){if(spot==='Strong side')return hand==='left'?'Left layup':'Right layup';if(spot==='Weak side')return hand==='left'?'Right layup':'Left layup';if(range==='full')return spot;const i=spots.indexOf(spot);if(i>=0)return (range==='close'?close:mid)[i];if(range==='close'){return {'Left elbow':'Short left','Right elbow':'Short right','Left short corner':'Close left','Right short corner':'Close right','Left midrange wing':'Short left','Right midrange wing':'Short right','Midrange center':'Short center','Free throw':'Short free throw','Short free throw':'Short center'}[spot]||spot}return spot}
function shuffle(list,rng){const a=[...list];for(let i=a.length-1;i>0;i--){let j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}

const drill=(name,spot,n,cue)=>({name,spot,n,cue});
const templates=[
['Form','Close-range foundation','Stay close enough to shoot comfortably; finish naturally.',['Close left','Close center','Close right']],
['Form','One-hand release','Use the shooting hand; add guide hand as needed.',['Close center','Close left','Close right']],
['Form','Balanced finish','Land comfortably and hold your finish.',['Close left','Close center','Close right']],
['Form','Range ladder','Move back only while maintaining comfortable form.',['Close center','Short center','Midrange center']],
['Catch and shoot','Five-spot accuracy','Prepare your feet before receiving or self-tossing.',spots],
['Catch and shoot','Wing rhythm','Use a consistent pickup and smooth release.',['Left wing','Right wing']],
['Catch and shoot','Corner rhythm','Set your feet with room from the boundary.',['Left corner','Right corner']],
['Catch and shoot','Top of key','Self-toss or receive a pass; prepare early.',['Top']],
['Catch and shoot','Short-range circuit','Use an age-appropriate distance.',close],
['Catch and shoot','Alternating sides','Alternate your starting footwork.',['Left wing','Right wing','Left corner','Right corner']],
['Off dribble','One-dribble left','Control the pickup after one leftward dribble.',['Left wing','Top','Right wing']],
['Off dribble','One-dribble right','Control the pickup after one rightward dribble.',['Left wing','Top','Right wing']],
['Off dribble','Two-dribble pull-up','Decelerate before rising comfortably.',['Left wing','Right wing']],
['Off dribble','Change of direction','Use a controlled crossover into a shot.',['Top','Left wing','Right wing']],
['Off dribble','Retreat and reset','Create space with a controlled retreat; shoot in range.',['Left wing','Right wing']],
['Movement','Relocation circuit','Move to the next spot after each attempt; reset before shooting.',spots],
['Movement','Corner to wing','Start at corner, relocate to wing, then shoot.',['Left wing','Right wing']],
['Movement','Wing to corner','Start at wing, relocate to corner, then shoot.',['Left corner','Right corner']],
['Movement','Curl footwork','Curve around an imaginary screen at controlled speed.',['Left wing','Right wing']],
['Movement','Transition stop','Jog into a balanced stop before shooting.',['Top','Left wing','Right wing']],
['Finishing','Strong-hand layups','Use a comfortable approach and soft touch.',['Strong side']],
['Finishing','Weak-hand layups','Slow down and practice the other hand.',['Weak side']],
['Finishing','Alternating layups','Alternate sides, resetting safely between attempts.',['Left layup','Right layup']],
['Finishing','Short floaters','Use soft touch at a comfortable distance.',['Short left','Short center','Short right']],
['Finishing','Angle finishes','Use the backboard when helpful.',['Close left','Close right','Close center']],
['Free throws','Routine builder','Repeat the same comfortable pre-shot routine.',['Free throw']],
['Free throws','Two-shot sets','Pause and reset after every pair.',['Free throw','Free throw','Free throw']],
['Free throws','Pressure practice','Record every attempt; focus on routine, not punishment.',['Free throw']],
['Mixed','Complete shooter','Use controlled footwork; select age-appropriate distance.',['Close center','Left wing','Right wing','Top','Free throw']],
['Mixed','Baseline assessment','Keep the same distances and shot types on future tests.',spots.concat('Free throw')]
];
const workouts=templates.map(([category,name,cue,locations],i)=>({id:i+1,category,name,drills:locations.map(s=>drill(name,s,Math.max(4,Math.round(50/locations.length)),cue))}));
workouts.push(
{id:31,category:'Mixed',name:'Complete Court Circuit',rounds:5,pattern:'sequential',fixed:true,drills:[drill('Elbow jumper','Left elbow',5,'Set your feet and rise smoothly.'),drill('Elbow jumper','Right elbow',5,'Set your feet and rise smoothly.'),drill('Layup','Left layup',5,'Finish with your left hand when comfortable.'),drill('Layup','Right layup',5,'Finish with your right hand when comfortable.'),drill('Short corner jumper','Left short corner',5,'Use soft touch.'),drill('Short corner jumper','Right short corner',5,'Use soft touch.'),drill('Wing jumper','Left midrange wing',5,'Prepare your feet.'),drill('Wing jumper','Right midrange wing',5,'Prepare your feet.'),drill('Free throws','Free throw',10,'Repeat your routine.')]},
{id:32,category:'Catch and shoot',name:'Random Read and React',rounds:3,pattern:'random',drills:mid.map(s=>drill('Catch and shoot',s,5,'Find the highlighted spot and reset before shooting.'))},
{id:33,category:'Form',name:'Paint Touch Circuit',rounds:3,pattern:'cyclical',drills:close.map(s=>drill('Close-range shot',s,5,'Stay balanced and use a comfortable release.'))},
{id:34,category:'Finishing',name:'Alternating Finishes',rounds:3,pattern:'cyclical',drills:['Left layup','Right layup','Short left','Short right'].map(s=>drill('Finish',s,5,'Use controlled footwork and alternate sides.'))},
{id:35,category:'Catch and shoot',name:'Elbow and Short Corner Circuit',rounds:3,pattern:'sequential',drills:['Left elbow','Right elbow','Left short corner','Right short corner','Free throw'].map(s=>drill('Set shot',s,5,'Prepare your feet before shooting.'))},
{id:36,category:'Movement',name:'Random Range Ladder',rounds:3,pattern:'random',drills:['Close center','Short left','Short right','Left elbow','Right elbow','Left wing','Right wing','Top'].map(s=>drill('Movement shot',s,3,'Move at a controlled pace and stop before shooting.'))}
);
// Original workouts use 5–10 distinct shooting stations per round wherever
// practical. A focused workout may use fewer stations and a shorter round.
const stationSets={
1:['Close left','Close center','Close right','Short left','Short right'],
2:['Close left','Close center','Close right','Short left','Short right'],
3:['Close left','Close center','Close right','Short left','Short right'],
4:['Close left','Close center','Close right','Short center','Midrange center'],
6:['Left midrange wing','Right midrange wing','Left wing','Right wing','Midrange center'],
7:['Left short corner','Right short corner','Left corner','Right corner','Close center'],
8:['Close center','Short center','Midrange center','Top','Free throw'],
10:['Left wing','Right wing','Left corner','Right corner','Top'],
11:['Left elbow','Right elbow','Left wing','Right wing','Top'],
12:['Left elbow','Right elbow','Left wing','Right wing','Top'],
13:['Left elbow','Right elbow','Left midrange wing','Right midrange wing','Top'],
14:['Left elbow','Right elbow','Left wing','Right wing','Top'],
15:['Left elbow','Right elbow','Left midrange wing','Right midrange wing','Top'],
17:['Left short corner','Right short corner','Left midrange wing','Right midrange wing','Top'],
18:['Left corner','Right corner','Left short corner','Right short corner','Top'],
19:['Left elbow','Right elbow','Left wing','Right wing','Midrange center'],
20:['Left elbow','Right elbow','Left wing','Right wing','Top'],
21:['Strong side'],22:['Weak side'],23:['Left layup','Right layup','Close left','Close right','Close center'],
24:['Short left','Short center','Short right','Close left','Close right'],
25:['Close left','Close right','Close center','Left short corner','Right short corner'],
26:['Free throw'],27:['Free throw'],28:['Free throw'],
29:['Close center','Left elbow','Right elbow','Left wing','Right wing','Free throw'],
34:['Left layup','Right layup','Short left','Short right','Close center']
};
for(const w of workouts){
  w.origin='original';
  if(stationSets[w.id])w.drills=stationSets[w.id].map(s=>({...w.drills[0],spot:s}));
  if(w.id===31){w.target=50;continue}
  if([16,29,30,36].includes(w.id)){const extra=['Left elbow','Right elbow','Left short corner','Right short corner','Left midrange wing','Right midrange wing','Free throw','Close center','Short left','Short right'];for(const spot of extra){if(w.drills.length>=10)break;if(!w.drills.some(d=>d.spot===spot))w.drills.push({...w.drills[0],spot})}}
  w.target=[16,29,30,36].includes(w.id)?75:50;
  if([21,22,26,27,28].includes(w.id))w.target=10;
  w.rounds=w.rounds||([21,22,26,27,28].includes(w.id)?5:2);
}
// Allocate quotas AFTER age/range adaptation, because distinct requested
// stations can collapse onto the same physical location. Never add unrelated
// shot types merely to reach a round target.
function roundBase(w,range,level,options){
  const adapted=w.drills.map(d=>({...d,spot:adaptSpot(d.spot,range,options.hand)}));
  if(w.origin==='published'&&w.source&&w.publishedPrescription===true)return adapted;
  if(w.id===31){const used={};return adapted.map(d=>{let n=Math.min(d.n,10-(used[d.spot]||0));used[d.spot]=(used[d.spot]||0)+n;return {...d,n}}).filter(d=>d.n>0)}
  const unique=[...new Set(adapted.map(d=>d.spot))];
  const target=w.target===10?10:level==='youth'?50:level==='advanced'?Math.min(100,w.target+25):w.target;
  const total=Math.min(target,unique.length*10);
  const quotas=Object.fromEntries(unique.map((s,i)=>[s,Math.floor(total/unique.length)+(i<total%unique.length?1:0)]));
  const result=[];
  for(const spot of unique){let ds=adapted.filter(d=>d.spot===spot),n=quotas[spot];for(let i=0;i<ds.length;i++){let count=Math.floor(n/ds.length)+(i<n%ds.length?1:0);if(count)result.push({...ds[i],n:count})}}
  if(w.id===27)return result.flatMap(d=>Array.from({length:Math.ceil(d.n/2)},(_,i)=>({...d,n:Math.min(2,d.n-i*2)})));
  return result;
}
const programs=[{name:'Youth foundations',weeks:8,ids:[1,2,3,5,21,22,26,9]},{name:'Build your jump shot',weeks:6,ids:[1,4,5,6,11,12,26,30]},{name:'Complete shooter',weeks:12,ids:[5,11,12,16,17,24,27,29,30]}];
function plan(id,level,options={}){const w=workouts.find(x=>x.id===id);if(!w)throw Error('Unknown workout');const range=ranges.includes(options.range)?options.range:recommendedRange(options.age,level);const maxRounds=w.rounds||1;const rounds=Number.isInteger(options.rounds)?Math.max(1,Math.min(10,options.rounds)):((level==='youth'||(options.age&&Number(options.age)<10))&&maxRounds>1?1:maxRounds);const pattern=['sequential','cyclical','random'].includes(options.pattern)?options.pattern:(w.pattern||([16,23].includes(id)?'cyclical':'sequential'));const base=roundBase(w,range,level,options);let drills=[];for(let round=1;round<=rounds;round++){let seq=base.flatMap(d=>Array.from({length:d.n},()=>({...d,n:1,round})));if(pattern==='cyclical'){seq=[];for(let i=0;i<Math.max(...base.map(d=>d.n));i++)for(const d of base)if(i<d.n)seq.push({...d,n:1,round})}else if(pattern==='random')seq=shuffle(seq,options.rng||Math.random);else seq=base.map(d=>({...d,round}));drills.push(...seq)}return {...w,range,pattern,rounds,shotsPerRound:base.reduce((n,d)=>n+d.n,0),drills};}
function summary(shots){const n=shots.length,m=shots.filter(x=>x.make).length;return {n,m,p:n?Math.round(m/n*100):0};}
function addShot(s,make){if(s.index>=s.drills.length)return s;const d=s.drills[s.index];const shots=[...s.shots,{make:!!make,spot:d.spot,drill:s.index,round:d.round||1,range:s.range||'legacy',type:d.name}];let index=s.index;if(shots.filter(x=>x.drill===index).length>=d.n)index++;return {...s,shots,index};}
function undo(s){if(!s.shots.length)return s;const last=s.shots[s.shots.length-1];return {...s,index:last.drill,shots:s.shots.slice(0,-1)};}
function programDay(p,week,day){return p.ids[((week-1)*3+day-1)%p.ids.length];}
const api={workouts,programs,plan,summary,addShot,undo,programDay,locations,recommendedRange,adaptSpot};if(typeof module!=='undefined')module.exports=api;else g.Hoops=api;
})(globalThis);
