function showForm(type){
  document.querySelectorAll(".form").forEach(f => f.classList.remove("active"));

  if(type === "login"){
    document.getElementById("loginForm").classList.add("active");
  }
  if(type === "register"){
    document.getElementById("registerForm").classList.add("active");
  }
  if(type === "forgot"){
    document.getElementById("forgotForm").classList.add("active");
  }
}

// GET USERS
function getUsers(){
  return JSON.parse(localStorage.getItem("users")) || [];
}

// SAVE USERS
function saveUsers(users){
  localStorage.setItem("users", JSON.stringify(users));
}

// REGISTER
function register(){
  const name = document.querySelector("#registerForm input[type='text']").value;
  const email = document.querySelector("#registerForm input[type='email']").value;
  const password = document.querySelector("#registerForm input[type='password']").value;

  let users = getUsers();

  // CHECK IF USER EXISTS
  const exists = users.find(user => user.email === email);
  if(exists){
    alert("User already exists");
    return;
  }

  const newUser = { name, email, password };
  users.push(newUser);
  saveUsers(users);

  // LOGIN AFTER REGISTER
  localStorage.setItem("currentUser", JSON.stringify(newUser));
  window.location.href = "dashboard.html";
}

// LOGIN
function login(){
  const email = document.querySelector("#loginForm input[type='email']").value;
  const password = document.querySelector("#loginForm input[type='password']").value;

  let users = getUsers();

  const user = users.find(u => u.email === email && u.password === password);

  if(!user){
    alert("Invalid login");
    return;
  }

  localStorage.setItem("currentUser", JSON.stringify(user));
  window.location.href = "dashboard.html";
}


const API = "http://localhost:5000/api/auth";

// async function register(){
//   const name = document.querySelector("#registerForm input[type='text']").value;
//   const email = document.querySelector("#registerForm input[type='email']").value;
//   const password = document.querySelector("#registerForm input[type='password']").value;
//
//   const res = await fetch(`${API}/register`,{
//     method:"POST",
//     headers:{ "Content-Type":"application/json" },
//     body: JSON.stringify({ name,email,password })
//   });
//
//   const data = await res.json();
//
//   localStorage.setItem("token", data.token);
//   window.location.href = "dashboard.html";
// }
//
// async function login(){
//   const email = document.querySelector("#loginForm input[type='email']").value;
//   const password = document.querySelector("#loginForm input[type='password']").value;
//
//   const res = await fetch(`${API}/login`,{
//     method:"POST",
//     headers:{ "Content-Type":"application/json" },
//     body: JSON.stringify({ email,password })
//   });
//
//   const data = await res.json();
//
//   localStorage.setItem("token", data.token);
//   window.location.href = "dashboard.html";
// }