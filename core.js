(function(g){'use strict';
const spots=['Left corner','Left wing','Top','Right wing','Right corner'];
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
['Catch and shoot','Short-range circuit','Use an age-appropriate distance.',spots],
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
['Finishing','Alternating layups','Alternate sides, resetting safely between attempts.',['Close left','Close right']],
['Finishing','Short floaters','Use soft touch at a comfortable distance.',['Short left','Short center','Short right']],
['Finishing','Angle finishes','Use the backboard when helpful.',['Close left','Close right','Close center']],
['Free throws','Routine builder','Repeat the same comfortable pre-shot routine.',['Free throw']],
['Free throws','Two-shot sets','Pause and reset after every pair.',['Free throw','Free throw','Free throw']],
['Free throws','Pressure practice','Record every attempt; focus on routine, not punishment.',['Free throw']],
['Mixed','Complete shooter','Use controlled footwork; select age-appropriate distance.',['Close center','Left wing','Right wing','Top','Free throw']],
['Mixed','Baseline assessment','Keep the same distances and shot types on future tests.',spots.concat('Free throw')]
];
const workouts=templates.map(([category,name,cue,locations],i)=>({id:i+1,category,name,drills:locations.map(s=>drill(name,s,Math.max(4,Math.round(50/locations.length)),cue))}));
const programs=[{name:'Youth foundations',weeks:8,ids:[1,2,3,5,21,22,26,9]},{name:'Build your jump shot',weeks:6,ids:[1,4,5,6,11,12,26,30]},{name:'Complete shooter',weeks:12,ids:[5,11,12,16,17,24,27,29,30]}];
function plan(id,level){const w=workouts.find(x=>x.id===id);if(!w)throw Error('Unknown workout');const factor={youth:.5,intermediate:1,advanced:1.5}[level]||1;return {...w,drills:w.drills.map(d=>({...d,n:Math.max(2,Math.round(d.n*factor))}))};}
function summary(shots){const n=shots.length,m=shots.filter(x=>x.make).length;return {n,m,p:n?Math.round(m/n*100):0};}
function addShot(s,make){if(s.index>=s.drills.length)return s;const d=s.drills[s.index];const shots=[...s.shots,{make:!!make,spot:d.spot,drill:s.index}];let index=s.index;if(shots.filter(x=>x.drill===index).length>=d.n)index++;return {...s,shots,index};}
function undo(s){if(!s.shots.length)return s;const last=s.shots[s.shots.length-1];return {...s,index:last.drill,shots:s.shots.slice(0,-1)};}
function programDay(p,week,day){return p.ids[((week-1)*3+day-1)%p.ids.length];}
const api={workouts,programs,plan,summary,addShot,undo,programDay};if(typeof module!=='undefined')module.exports=api;else g.Hoops=api;
})(globalThis);
