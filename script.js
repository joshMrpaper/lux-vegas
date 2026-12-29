const data = {
  Football: [
    {league:"ENGLISH PREMIER LEAGUE · SAMPLE",home:"Arsenal",away:"Chelsea",time:"20:00 EAT",odds:["1.85","3.60","4.20"]},
    {league:"SPANISH LA LIGA · SAMPLE",home:"Real Madrid",away:"Sevilla",time:"21:00 EAT",odds:["1.55","4.20","5.80"]},
    {league:"ITALIAN SERIE A · SAMPLE",home:"Inter Milan",away:"AC Milan",time:"21:45 EAT",odds:["2.05","3.30","3.50"]},
    {league:"UEFA CHAMPIONS LEAGUE · SAMPLE",home:"Barcelona",away:"Bayern Munich",time:"22:00 EAT",odds:["2.10","3.50","3.00"]}
  ],
  Basketball: [
    {league:"NBA · SAMPLE",home:"LA Lakers",away:"Golden State",time:"23:30 EAT",odds:["1.90","—","1.90"]},
    {league:"NBA · SAMPLE",home:"Boston Celtics",away:"Miami Heat",time:"01:00 EAT",odds:["1.65","—","2.20"]}
  ],
  Tennis: [
    {league:"ATP TOUR · PLACEHOLDER",home:"Player A",away:"Player B",time:"18:00 EAT",odds:["1.75","—","2.05"]},
    {league:"WTA TOUR · PLACEHOLDER",home:"Player C",away:"Player D",time:"19:30 EAT",odds:["1.90","—","1.90"]}
  ],
  More: []
};
let currentSport = "Football";
let activeFilter = "all";
let picks = [];
const matchesEl = document.getElementById("matches");
const slipEl = document.getElementById("slipSelections");
const toast = document.getElementById("toast");
function notify(message){toast.textContent=message;toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),2800)}
function renderMatches(){
  document.getElementById("sportTitle").textContent=currentSport==="More"?"More sports":currentSport;
  if(!data[currentSport].length){matchesEl.innerHTML='<div class="slip-empty"><span>🏆</span><b>More sports coming soon</b><p>Volleyball, cricket, rugby and other sports categories can be added in a later release.</p></div>';return}
  const visibleMatches=data[currentSport].map((m,mi)=>({m,mi})).filter(({m,mi})=>activeFilter==="all" || (activeFilter==="early" ? mi%2===0 : /PREMIER|NBA|ATP|CHAMPIONS/i.test(m.league)));
  if(!visibleMatches.length){matchesEl.innerHTML='<div class="slip-empty"><b>No sample fixtures in this view</b><p>Choose Featured to see all illustrative matchups.</p></div>';return}
  matchesEl.innerHTML=visibleMatches.map(({m,mi})=>`<article class="match-card"><div class="league">${m.league}</div><div class="teams"><span>${m.home}</span><span class="versus">VS · ${m.time}</span><span>${m.away}</span></div><div class="odds">${m.odds.map((o,i)=>{const label=i===0?"1 · HOME":i===1?"X · DRAW":"2 · AWAY";const key=currentSport+"-"+mi+"-"+i;const chosen=picks.some(p=>p.key===key);return `<button class="odd ${chosen?"chosen":""}" data-key="${key}" data-mi="${mi}" data-idx="${i}" ${o==="—"?"disabled":""}><small>${label}</small><b>${o}</b></button>`}).join("")}</div></article>`).join("");
  matchesEl.querySelectorAll(".odd:not(:disabled)").forEach(btn=>btn.addEventListener("click",()=>togglePick(btn)));
}
function togglePick(btn){
  const mi=Number(btn.dataset.mi),idx=Number(btn.dataset.idx),m=data[currentSport][mi],key=btn.dataset.key;
  if(picks.some(p=>p.key===key))picks=picks.filter(p=>p.key!==key);
  else picks=[...picks.filter(p=>!p.key.startsWith(currentSport+"-"+mi+"-")),{key,home:m.home,away:m.away,pick:idx===0?"Home":idx===1?"Draw":"Away",odd:Number(m.odds[idx])}];
  renderMatches();renderSlip();
}
function renderSlip(){
  document.getElementById("selectionCount").textContent=picks.length;
  document.getElementById("slipEmpty").hidden=picks.length>0;
  document.getElementById("stakeArea").hidden=picks.length===0;
  slipEl.innerHTML=picks.map((p,i)=>`<div class="selection"><div class="selection-head"><b>${p.home} vs ${p.away}</b><button class="remove" data-remove="${i}" aria-label="Remove selection">✕</button></div><small>${p.pick} · Sample odds ${p.odd.toFixed(2)}</small></div>`).join("");
  slipEl.querySelectorAll("[data-remove]").forEach(b=>b.addEventListener("click",()=>{picks.splice(Number(b.dataset.remove),1);renderMatches();renderSlip()}));
  const total=picks.reduce((v,p)=>v*p.odd,1);
  document.getElementById("totalOdds").textContent=picks.length?total.toFixed(2):"—";
  updateReturn();
}
function updateReturn(){const stake=Math.max(0,Number(document.getElementById("stake").value)||0);const total=picks.reduce((v,p)=>v*p.odd,1);document.getElementById("potentialReturn").textContent="UGX "+Math.round(stake*total).toLocaleString("en-US")}
document.querySelectorAll(".sport-tab").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".sport-tab").forEach(x=>x.classList.remove("selected"));b.classList.add("selected");currentSport=b.dataset.sport;activeFilter="all";document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x.dataset.filter==="all"));renderMatches()}));
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");activeFilter=b.dataset.filter||"all";renderMatches()}));
document.getElementById("stake").addEventListener("input",updateReturn);
document.getElementById("demoBet").addEventListener("click",()=>notify("Demo only: no wager was placed and no money was taken."));
document.getElementById("loginBtn").addEventListener("click",()=>notify("Account login will be added with a secure backend."));
document.getElementById("joinBtn").addEventListener("click",()=>notify("Registration will be added with a secure backend."));
document.getElementById("year").textContent=new Date().getFullYear();
renderMatches();renderSlip();
