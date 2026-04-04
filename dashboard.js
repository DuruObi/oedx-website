// PROTECT PAGE
if(!user){
  window.location.href = "auth.html";
}

// SHOW USERNAME
document.getElementById("username").textContent = user;

// LOGOUT
function logout(){
  localStorage.removeItem("user");
  window.location.href = "index.html";
}

const user = JSON.parse(localStorage.getItem("currentUser"));

if(!user){
  window.location.href = "auth.html";
}

// SHOW USER NAME
document.getElementById("username").textContent = user.name;

// LOGOUT
function logout(){
  localStorage.removeItem("currentUser");
  window.location.href = "index.html";
}

// LOAD PROJECTS
let projects = JSON.parse(localStorage.getItem("projects")) || [];

// UPDATE UI
function updateDashboard(){
  document.getElementById("totalProjects").textContent = projects.length;
}

updateDashboard();

function addProject(){
  const name = document.getElementById("projectName").value;

  if(!name) return;

  projects.push({ name });
  localStorage.setItem("projects", JSON.stringify(projects));

  renderProjects();
  updateDashboard();

  document.getElementById("projectName").value = "";
}

function renderProjects(){
  const container = document.getElementById("projectList");
  container.innerHTML = "";

  projects.forEach(project => {
    const div = document.createElement("div");
    div.className = "card";
    div.textContent = project.name;
    container.appendChild(div);
  });
}

renderProjects();

id="fnt002"
const token = localStorage.getItem("token");

if(!token){
  window.location.href = "auth.html";
}

// FETCH PROJECTS
async function loadProjects(){
  const res = await fetch("http://localhost:5000/api/projects",{
    headers:{
      Authorization: token
    }
  });

  const data = await res.json();
  console.log(data);
}

loadProjects();