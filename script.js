let time = 1500;
let interval;
let xp = 0;
let level = 1;
let streak = 0;

function login() {
  const name = document.getElementById("username").value;
  if (!name) return;

  localStorage.setItem("user", name);
  document.getElementById("welcome").innerText = "Olá, " + name;
  document.getElementById("loginScreen").classList.add("hidden");
  document.getElementById("app").classList.remove("hidden");

  loadData();
}

function loadData() {
  xp = parseInt(localStorage.getItem("xp")) || 0;
  level = parseInt(localStorage.getItem("level")) || 1;
  streak = parseInt(localStorage.getItem("streak")) || 0;
  document.getElementById("xp").innerText = xp;
  document.getElementById("level").innerText = level;
  document.getElementById("streak").innerText = streak;

  const notes = JSON.parse(localStorage.getItem("notes")) || [];
  notes.forEach(n => createNote(n));
}

function saveData() {
  localStorage.setItem("xp", xp);
  localStorage.setItem("level", level);
  localStorage.setItem("streak", streak);
}

function gainXP(amount) {
  xp += amount;
  if (xp >= level * 100) {
    xp = 0;
    level++;
    alert("Você subiu de nível! 🔥");
  }
  document.getElementById("xp").innerText = xp;
  document.getElementById("level").innerText = level;
  saveData();
}

function startTimer() {
  if (interval) return;

  interval = setInterval(() => {
    if (time > 0) {
      time--;
      updateTimer();
    } else {
      clearInterval(interval);
      interval = null;
      alert("Sessão concluída! +20 XP");
      gainXP(20);
      streak++;
      document.getElementById("streak").innerText = streak;
      saveData();
    }
  },1000);
}

function resetTimer() {
  clearInterval(interval);
  interval = null;
  time = 1500;
  updateTimer();
}

function updateTimer() {
  let min = Math.floor(time/60);
  let sec = time%60;
  document.getElementById("timer").innerText =
  `${min}:${sec<10?"0":""}${sec}`;
}

function addNote() {
  const input = document.getElementById("noteInput");
  if (!input.value) return;

  createNote(input.value);

  let notes = JSON.parse(localStorage.getItem("notes")) || [];
  notes.push(input.value);
  localStorage.setItem("notes", JSON.stringify(notes));

  input.value = "";
}

function createNote(text) {
  let li = document.createElement("li");
  li.innerText = text;
  li.onclick = () => li.style.textDecoration="line-through";
  document.getElementById("notesList").appendChild(li);
}

window.onload = function() {
  const savedUser = localStorage.getItem("user");
  if (savedUser) {
    document.getElementById("welcome").innerText = "Olá, " + savedUser;
    document.getElementById("loginScreen").classList.add("hidden");
    document.getElementById("app").classList.remove("hidden");
    loadData();
  }
}