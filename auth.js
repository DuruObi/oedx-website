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