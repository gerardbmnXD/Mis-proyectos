// ======== DATOS INICIALES ========
let clicks = window.PHP_CLICKS || 0;
let clickValue = 1;

let upgrades = {
    kitten: { icon: "🐱", cost: 10, cps: 1, count: window.PHP_UPGRADES['kitten'] || 0 },
    catnip: { icon: "🌿", cost: 75, cps: 2, count: window.PHP_UPGRADES['catnip'] || 0 },
    ball: { icon: "⚽", cost: 150, cps: 5, count: window.PHP_UPGRADES['ball'] || 0 },
    grandma: { icon: "👵", cost: 200, cps: 10, count: window.PHP_UPGRADES['grandma'] || 0 },
    shelter: { icon: "🏠", cost: 250, cps: 15, count: window.PHP_UPGRADES['shelter'] || 0 },
    laser: { icon: "🔦", cost: 500, cps: 25, count: window.PHP_UPGRADES['laser'] || 0 },
    catTower: { icon: "🏰", cost: 1500, cps: 30, count: window.PHP_UPGRADES['catTower'] || 0 },
    catCafe: { icon: "☕", cost: 5000, cps: 50, count: window.PHP_UPGRADES['catCafe'] || 0 },
    catArmy: { icon: "🐾", cost: 10000, cps: 200, count: window.PHP_UPGRADES['catArmy'] || 0 },
    catKingdom: { icon: "👑", cost: 20000, cps: 500, count: window.PHP_UPGRADES['catKingdom'] || 0 },
  };
  
// ======== ELEMENTOS DEL DOM ========
const cat = document.getElementById("cat");
const counter = document.getElementById("counter");
const cpsDisplay = document.getElementById("cps");
const upgradesContainer = document.getElementById("upgrades");

// ======== SONIDOS ========
const meowPool = [];
const MAX_SOUNDS = 5;
for (let i = 0; i < MAX_SOUNDS; i++) {
  const audio = document.getElementById("meowSound").cloneNode();
  meowPool.push(audio);
}
let soundIndex = 0;
function playMeow() {
  const sound = meowPool[soundIndex];
  sound.pause();
  sound.currentTime = 0;
  sound.volume = Math.random() * 0.7 + 0.3;
  sound.playbackRate = Math.random() + 0.5;
  sound.play().catch(()=>{});
  soundIndex = (soundIndex + 1) % MAX_SOUNDS;
}

// ======== CLICK DEL GATO ========
cat.addEventListener("click", e => {
    clicks += clickValue;
    playMeow();
    updateCounter();
    showClickFeedback(e);
    animateCat();
});

function animateCat() {
    cat.classList.add("clicked");
    setTimeout(()=>cat.classList.remove("clicked"), 100);
}

function showClickFeedback(e){
    const floating = document.createElement("div");
    floating.classList.add("floatingText");
    floating.textContent = `+${clickValue} 🐾`;
    floating.style.left = e.clientX + "px";
    floating.style.top = e.clientY + "px";
    document.body.appendChild(floating);
    floating.animate([{ transform: 'translateY(0) scale(1)', opacity: 1 },
                      { transform: 'translateY(-60px) scale(1.5)', opacity: 0 }], 
                     { duration: 1000, easing: 'ease-out' });
    setTimeout(()=>floating.remove(),1000);
}

// ======== TIENDA ========
function createShop(){
    upgradesContainer.innerHTML = '';
    for(let key in upgrades){
        const upg = upgrades[key];
        const btn = document.createElement("button");
        btn.id = key;
        btn.innerHTML = `${key} - <span id="${key}Cost">${upg.cost}</span> 🐾 - <span id="${key}Count">${upg.count}</span>`;
        btn.onclick = ()=>buyUpgrade(key);
        upgradesContainer.appendChild(btn);
    }
}

function buyUpgrade(name){
    const upg = upgrades[name];
    if(clicks < upg.cost) return;
    clicks -= upg.cost;
    upg.count++;
    upg.cost = Math.floor(upg.cost * 1.3);
    updateCounter();
}

// ======== ACTUALIZAR CONTADOR ========
function updateCounter(){
    counter.textContent = `Michiclicks: ${clicks}`;
    let totalCPS = 0;
    for(let key in upgrades){
        const upg = upgrades[key];
        totalCPS += upg.cps * upg.count;
        const countSpan = document.getElementById(key+"Count");
        const costSpan = document.getElementById(key+"Cost");
        if(countSpan) countSpan.textContent = upg.count;
        if(costSpan) costSpan.textContent = upg.cost;
        const btn = document.getElementById(key);
        if(btn){
            if(clicks >= upg.cost) btn.classList.remove("disabled");
            else btn.classList.add("disabled");
        }
    }
    cpsDisplay.textContent = `CPS: ${totalCPS}`;
}

// ======== CLICK AUTOMÁTICO ========
setInterval(()=>{
    let totalCPS = 0;
    for(let key in upgrades){
        totalCPS += upgrades[key].cps * upgrades[key].count;
    }
    clicks += totalCPS;
    updateCounter();
},1000);

// ======== GUARDAR AUTOMÁTICO ========
setInterval(()=>{
    console.log("🟢 Guardando juego...");
    console.log("Clicks actuales:", clicks);
    console.log("Upgrades actuales:", upgrades);

    fetch('clicks/save_clicks.php',{
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({ clicks: clicks, upgrades: upgrades })
    })
    .then(res => res.json())
    .then(data => console.log("✅ Respuesta del servidor:", data))
    .catch(err => console.error("❌ Error al guardar:", err));
},5000);


// ======== LEADERBOARD ========
const leaderboardContainer = document.getElementById("leaderboard");

async function loadLeaderboard() {
  try {
    const res = await fetch("leaderboard.php");
    const data = await res.json();

    leaderboardContainer.innerHTML = '';
    data.forEach((player, index) => {
      const div = document.createElement("div");
      div.classList.add("leaderboardItem");
      div.innerHTML = `
        <span class="rank">${index + 1}.</span>
        <span class="leaderName">${player.username}</span>
        <span class="leaderScore">${player.clicks} 🐾</span>
      `;
      leaderboardContainer.appendChild(div);
    });
  } catch (err) {
    leaderboardContainer.innerHTML = "<p>Error cargando leaderboard 😿</p>";
  }
}

window.addEventListener("beforeunload", ()=>{
    navigator.sendBeacon('clicks/save_clicks.php', JSON.stringify({ clicks: clicks, upgrades: upgrades }));
});

// cargar leaderboard cada 10 segundos
loadLeaderboard();
setInterval(loadLeaderboard, 10000);

// ======== INICIALIZAR ========
createShop();
updateCounter();