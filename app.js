const KEY = "controlx-v1";
const $ = id => document.getElementById(id);
const today = () => new Date().toLocaleDateString("en-CA");
const dateLabel = d => new Date(d + "T12:00:00").toLocaleDateString(undefined,{month:"short",day:"numeric"});
let state = load();
function load(){
  try { return JSON.parse(localStorage.getItem(KEY)) || {checks:{},goal:5}; }
  catch { return {checks:{},goal:5}; }
}
function save(){ localStorage.setItem(KEY, JSON.stringify(state)); render(); }
function dateOffset(days){
  const d = new Date(); d.setHours(12,0,0,0); d.setDate(d.getDate()+days);
  return d.toLocaleDateString("en-CA");
}
function render(){
  const dates = Object.keys(state.checks).sort();
  let streak = 0;
  for(let i=0;i<3660;i++){
    const key=dateOffset(-i);
    if(state.checks[key] === true) streak++;
    else if(i===0 && state.checks[key] === undefined) continue;
    else break;
  }
  // If today's check-in is still pending, show the streak through yesterday.
  if(state.checks[today()] === undefined){
    streak=0;
    for(let i=1;i<3660 && state.checks[dateOffset(-i)]===true;i++) streak++;
  }
  let best=0, run=0, previous=null;
  for(const d of dates){
    const next=new Date(d+"T12:00:00");
    if(state.checks[d]===true){
      if(previous && (next-new Date(previous+"T12:00:00"))/86400000===1) run++;
      else run=1;
      best=Math.max(best,run); previous=d;
    } else {run=0;previous=d;}
  }
  const checks=dates.filter(d=>state.checks[d]===true).length;
  $("streak").textContent=streak;
  $("best").textContent=best+" days";
  $("checks").textContent=checks;
  $("streakMessage").textContent=streak===0?"Start with one small step today.":streak===1?"One day at a time. Keep going.":"You're building a routine, one day at a time.";
  const weekCount=Array.from({length:7},(_,i)=>state.checks[dateOffset(-i)]===true).filter(Boolean).length;
  $("meterFill").style.width=Math.min(100,weekCount/7*100)+"%";
  $("goalProgress").textContent=weekCount+" of "+state.goal+" days toward your weekly goal";
  $("goalInput").value=state.goal;
  const value=state.checks[today()];
  $("checkinStatus").textContent=value===true?"Today's check-in: goal followed.":value===false?"Today's check-in: goal not followed. Be kind to yourself and try again tomorrow.":"No check-in recorded today.";
  $("yesBtn").disabled=value===true; $("noBtn").disabled=value===false;
  $("yesBtn").style.opacity=value===true?".55":"1"; $("noBtn").style.opacity=value===false?".55":"1";
  $("week").innerHTML="";
  for(let i=6;i>=0;i--){
    const d=dateOffset(-i), v=state.checks[d];
    const item=document.createElement("div"); item.className="day";
    const label=document.createElement("div");
    label.textContent=new Date(d+"T12:00:00").toLocaleDateString(undefined,{weekday:"short"});
    const dot=document.createElement("div"); dot.className="dot"+(v===true?" done":v===false?" missed":"");
    dot.title=dateLabel(d)+(v===true?" — goal followed":v===false?" — goal not followed":" — no check-in");
    item.append(label,dot); $("week").append(item);
  }
}
$("todayDate").textContent=new Date().toLocaleDateString(undefined,{month:"short",day:"numeric",year:"numeric"});
$("yesBtn").addEventListener("click",()=>{state.checks[today()]=true;save();});
$("noBtn").addEventListener("click",()=>{state.checks[today()]=false;save();});
$("saveGoal").addEventListener("click",()=>{
  const n=Number($("goalInput").value);
  if(!Number.isInteger(n)||n<1||n>7){alert("Choose a number from 1 to 7.");return;}
  state.goal=n;save();
});
let timerInterval=null, seconds=120;
$("pauseBtn").addEventListener("click",()=>{
  if(timerInterval){clearInterval(timerInterval);timerInterval=null;$("pauseBtn").textContent="Start 2-minute pause";$("timer").hidden=true;return;}
  seconds=120;$("timer").hidden=false;$("pauseBtn").textContent="Cancel pause";
  const update=()=>{$("timer").textContent=String(Math.floor(seconds/60)).padStart(2,"0")+":"+String(seconds%60).padStart(2,"0");};
  update();
  timerInterval=setInterval(()=>{seconds--;update();if(seconds<=0){clearInterval(timerInterval);timerInterval=null;$("pauseBtn").textContent="Start again";$("timer").textContent="Pause complete";}},1000);
});
$("resetBtn").addEventListener("click",()=>{
  if(confirm("Delete all ControlX check-ins and settings from this device?")){
    localStorage.removeItem(KEY);state={checks:{},goal:5};render();
  }
});
render();
if("serviceWorker" in navigator && location.protocol.startsWith("http")){
  window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
}