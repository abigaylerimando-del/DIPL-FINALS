let users = ["alice","guest","jay"];
let topics = ["Variables","Operators","Loops","Functions"];

function loadUsers() {
  let list = document.getElementById("userList");
  list.innerHTML = "";
  users.forEach(u => {
    list.innerHTML += `<li onclick="loginUser('${u}')">${u}</li>`;
  });
}

function loadTopics() {
  let area = document.getElementById("topicsArea");
  area.innerHTML = "";
  topics.forEach(t => {
    area.innerHTML += `<div class="topic" onclick="openTopic('${t}')">${t}</div>`;
  });
}

function login() {
  let name = document.getElementById("username").value;
  if (name && !users.includes(name)) users.push(name);
  loadUsers();
  alert("Logged in as " + name);
}

function loginUser(name) {
  alert("Logged in as " + name);
}

function openTopic(t) {
  alert("Topic: " + t + "\nPractice then Quiz after 5 levels.");
}

loadUsers();
loadTopics();
