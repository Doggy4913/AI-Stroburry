// --------------------- ELEMENTOS ---------------------
const chatBox = document.getElementById("chatBox");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const topicsList = document.getElementById("topicsList");
const topicSearch = document.getElementById("topicSearch");
const chatTitle = document.getElementById("chatTitle");
const typingIndicator = document.getElementById("typingIndicator");

const darkModeBtn = document.getElementById("darkModeBtn");
const clearBtn = document.getElementById("clearBtn");
const downloadBtn = document.getElementById("downloadBtn");

const languageSelect = document.getElementById("languageSelect");

const adminCodeInput = document.getElementById("adminCodeInput");
const adminBtn = document.getElementById("adminBtn");
const adminPanel = document.getElementById("adminPanel");
const viewMemoryBtn = document.getElementById("viewMemoryBtn");
const clearMemoryBtn = document.getElementById("clearMemoryBtn");
const exportMemoryBtn = document.getElementById("exportMemoryBtn");

let currentMode = "General Chat 🍓";
let adminMode = false;
const ADMIN_CODE = "Odie260181";

// --------------------- MEMORIA ---------------------
function loadMemory() { return JSON.parse(localStorage.getItem("stroburry_memory")||"{}"); }
function saveMemory(memory){localStorage.setItem("stroburry_memory",JSON.stringify(memory));}
function clearMemoryData(){localStorage.removeItem("stroburry_memory");}
function loadLanguage(){const saved=localStorage.getItem("stroburry_language");if(saved) languageSelect.value=saved;}
function saveLanguage(lang){localStorage.setItem("stroburry_language",lang);}

// --------------------- TEMAS ---------------------
const topics=[
  {name:"General Chat",emoji:"🍓"},
  {name:"Mathematics",emoji:"🔢"},
  {name:"Programming",emoji:"💻"},
  {name:"History",emoji:"🏛️"},
  {name:"Geography",emoji:"🌍"},
  {name:"Science",emoji:"🧪"},
  {name:"Art",emoji:"🎨"},
  {name:"Music",emoji:"🎵"},
];

function renderTopics(filter=""){
  topicsList.innerHTML="";
  topics.filter(t=>t.name.toLowerCase().includes(filter.toLowerCase()))
    .forEach(topic=>{
      const item=document.createElement("div");
      item.className="topic";
      if(topic.name==="General Chat") item.classList.add("active");
      item.innerHTML=`<div class="topic-icon">${topic.emoji}</div><div class="topic-name">${topic.name}</div>`;
      item.onclick=()=>{
        document.querySelectorAll(".topic").forEach(x=>x.classList.remove("active"));
        item.classList.add("active");
        currentMode=`${topic.name} ${topic.emoji}`;
        chatTitle.textContent=currentMode;
        addMessage(`🍓 Mode changed to: ${currentMode}`,"bot");
      };
      topicsList.appendChild(item);
    });
}

// --------------------- FUNCIONES ---------------------
function addMessage(text,sender){
  const msg=document.createElement("div");
  msg.className=`message ${sender}`;
  const bubble=document.createElement("div");bubble.className="bubble";bubble.textContent=text;
  const time=document.createElement("div");time.className="time";time.textContent=new Date().toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"});
  msg.appendChild(bubble);msg.appendChild(time);chatBox.appendChild(msg);chatBox.scrollTop=chatBox.scrollHeight;
}

function showTyping(show){typingIndicator.style.display=show?"block":"none";}

// --------------------- ENVÍO ---------------------
function sendMessage(){
  const text=userInput.value.trim();
  if(!text) return;
  addMessage(text,"user");
  userInput.value="";
  showTyping(true);
  setTimeout(()=>{
    const reply=generateReply(text);
    addMessage(reply,"bot");
    showTyping(false);
  },500);
}

// --------------------- RESPUESTAS OFFLINE ---------------------
function generateReply(input){
  input=input.toLowerCase();
  if(input.includes("hola")) return "¡Hola! ¿Cómo estás?";
  if(input.includes("cómo estás")) return "Estoy bien, gracias por preguntar 😊";
  if(input.includes("ayuda")) return "Claro, dime en qué tema necesitas ayuda: Matemáticas, Programación, Historia...";
  if(input.includes("matemática")) return "Puedo ayudarte con álgebra, geometría o aritmética. ¿Cuál prefieres?";
  if(input.includes("programación")) return "Soy capaz de enseñarte JavaScript, Python, HTML, CSS, y más.";
  if(input.includes("historia")) return "Historia es fascinante. Puedo hablar de civilizaciones antiguas o eventos recientes.";
  return "🍓 Hmm… no estoy seguro, pero puedo aprender sobre eso más tarde.";
}

// --------------------- EVENTOS ---------------------
sendBtn.onclick=sendMessage;
userInput.addEventListener("keydown",e=>{if(e.key==="Enter") sendMessage();});
topicSearch.addEventListener("input",()=>{renderTopics(topicSearch.value);});
darkModeBtn.onclick=()=>{document.body.classList.toggle("dark");};
clearBtn.onclick=()=>{chatBox.innerHTML="";addMessage("🍓 Chat cleared. Ask me anything!","bot");};
downloadBtn.onclick=()=>{
  let text="";
  document.querySelectorAll(".message").forEach(msg=>{
    const sender=msg.classList.contains("user")?"Gabriel":"Stroburry";
    const bubble=msg.querySelector(".bubble").textContent;
    text+=`${sender}: ${bubble}\n\n`;
  });
  const blob=new Blob([text],{type:"text/plain"});
  const link=document.createElement("a");link.href=URL.createObjectURL(blob);link.download="stroburry_chat.txt";link.click();
};

// --------------------- ADMIN ---------------------
adminBtn.onclick=()=>{
  if(adminCodeInput.value===ADMIN_CODE){adminMode=true; adminPanel.style.display="block"; addMessage("🍓 Admin mode activated.","bot");} 
  else addMessage("❌ Incorrect admin code.","bot");
};

viewMemoryBtn.onclick=()=>{addMessage("📂 Memory: "+JSON.stringify(loadMemory()),"bot");};
clearMemoryBtn.onclick=()=>{clearMemoryData(); addMessage("🗑️ Memory cleared.","bot");};
exportMemoryBtn.onclick=()=>{const blob=new Blob([JSON.stringify(loadMemory())],{type:"application/json"});const link=document.createElement("a");link.href=URL.createObjectURL(blob);link.download="stroburry_memory.json";link.click();};

// --------------------- INICIO ---------------------
renderTopics();
loadLanguage();
addMessage("🍓 Hi! I'm Stroburry IA. Ask me anything!","bot");
