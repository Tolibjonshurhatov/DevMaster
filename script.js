// NAVBAR SCROLL EFFECT
window.addEventListener("scroll", function () {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 20) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});


// SCROLL TO COURSES
function scrollCourses() {
  document.getElementById("courses").scrollIntoView({ behavior: "smooth" });
}


// LOGIN MODAL OPEN
function openLogin() {
  document.getElementById("loginModal").style.display = "flex";
}


// LOGIN FUNCTION
function login() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;

  if (name && email) {
    localStorage.setItem("user", name);
    localStorage.setItem("email", email);

    if (!localStorage.getItem("rating")) {
      localStorage.setItem("rating", 0);
    }

    document.getElementById("loginModal").style.display = "none";

    showProfile();
  } else {
    alert("Ism va email kiriting");
  }
}


// SHOW PROFILE
function showProfile() {
  const user = localStorage.getItem("user");

  if (user) {
    const loginBtn = document.querySelector(".login-btn");
    const userPanel = document.getElementById("userPanel");

    if (loginBtn) loginBtn.style.display = "none";
    if (userPanel) userPanel.style.display = "flex";

    const profileName = document.getElementById("profileName");
    if (profileName) profileName.innerText = "👤 " + user;

    const rating = localStorage.getItem("rating") || 0;
    const ratingEl = document.getElementById("userRating");
    if (ratingEl) ratingEl.innerText = rating;
  }
}


// LOGOUT
function logout() {
  localStorage.removeItem("user");
  localStorage.removeItem("email");
  location.reload();
}


// VIDEO COMPLETED (RATING)
function completeVideo() {
  let rating = parseInt(localStorage.getItem("rating")) || 0;
  rating++;

  localStorage.setItem("rating", rating);

  const ratingEl = document.getElementById("userRating");
  if (ratingEl) ratingEl.innerText = rating;
}


// COMPLETE LESSON
function completeLesson(id, course) {

  let completedCourses =
    JSON.parse(localStorage.getItem("completedCourses")) ||
    { frontend: [], backend: [] };

  if (course === "frontend" && !completedCourses.frontend.includes(id)) {
    completedCourses.frontend.push(id);
  }

  if (course === "backend" && !completedCourses.backend.includes(id)) {
    completedCourses.backend.push(id);
  }

  localStorage.setItem("completedCourses", JSON.stringify(completedCourses));

  completeVideo();

  checkCertificate();
}


// CHECK CERTIFICATE
function checkCertificate() {

  const btn = document.getElementById("certificateBtn");
  if (!btn) return;

  const completedCourses =
    JSON.parse(localStorage.getItem("completedCourses")) ||
    { frontend: [], backend: [] };

  const totalFrontend = 10;
  const totalBackend = 10;

  const frontendDone = completedCourses.frontend.length >= totalFrontend;
  const backendDone = completedCourses.backend.length >= totalBackend;

  if (frontendDone || backendDone) {
    btn.disabled = false;
    btn.classList.add("active");
    btn.style.background = "#28a745";
  }
}


// OPEN CERTIFICATE
function openCertificate() {

  const user = localStorage.getItem("user");

  if (!user) {
    alert("Avval login qiling");
    return;
  }

  const completedCourses =
    JSON.parse(localStorage.getItem("completedCourses")) ||
    { frontend: [], backend: [] };

  const totalFrontend = 10;
  const totalBackend = 10;

  let title = "";

  if (
    completedCourses.frontend.length >= totalFrontend &&
    completedCourses.backend.length >= totalBackend
  ) {
    title = "Full Stack Developer";
  } else if (completedCourses.frontend.length >= totalFrontend) {
    title = "Frontend Developer";
  } else if (completedCourses.backend.length >= totalBackend) {
    title = "Backend Developer";
  } else {
    alert("Sertifikat olish uchun barcha darslarni ko‘ring");
    return;
  }

  localStorage.setItem("certificateTitle", title);

  window.open("certificate.html", "_blank");
}


// CERTIFICATE PAGE INFO
function loadCertificate() {

  const nameEl = document.getElementById("certName");
  const courseEl = document.querySelector(".course");
  const dateEl = document.getElementById("date");

  if (nameEl) {
    nameEl.innerText = localStorage.getItem("user") || "Student Name";
  }

  if (courseEl) {
    courseEl.innerText =
      localStorage.getItem("certificateTitle") ||
      "DevMaster Programming Course";
  }

  if (dateEl) {
    dateEl.innerText = new Date().toLocaleDateString();
  }
}


// INIT
document.addEventListener("DOMContentLoaded", function () {
  showProfile();
  loadCertificate();
  checkCertificate();
});

window.addEventListener('DOMContentLoaded', () => {
    const user = localStorage.getItem("user") || "Student Name";
    document.getElementById("certName").innerText = user;

    // Sertifikat kurs nomi
    const title = localStorage.getItem("certificateTitle") || "DevMaster Programming Course";
    document.querySelector(".course").innerText = title;

    // Sana
    const today = new Date().toLocaleDateString();
    document.getElementById("date").innerText = today;
});

function openLogin(){
document.getElementById("loginModal").style.display="flex"
}

function login(){

const name=document.getElementById("name").value
const email=document.getElementById("email").value

if(name && email){

localStorage.setItem("user",name)

document.getElementById("loginModal").style.display="none"

showProfile()

}

}

function showProfile(){

const user=localStorage.getItem("user")

if(user){

document.querySelector(".login-btn").style.display="none"

document.getElementById("userPanel").style.display="block"

document.getElementById("profileName").innerText="👤 "+user

}

}

function logout(){

localStorage.removeItem("user")

location.reload()

}

showProfile()

// NAVBAR SCROLL
window.addEventListener("scroll", () => {
const navbar=document.querySelector(".navbar")

if(window.scrollY>20){
navbar.classList.add("scrolled")
}else{
navbar.classList.remove("scrolled")
}

})


// SCROLL COURSES
function scrollCourses(){
document.getElementById("courses").scrollIntoView({behavior:"smooth"})
}


// LOGIN MODAL
function openLogin(){
document.getElementById("loginModal").style.display="flex"
}


// LOGIN
function login(){

const name=document.getElementById("name").value
const email=document.getElementById("email").value

if(name && email){

localStorage.setItem("user",name)
localStorage.setItem("email",email)

if(!localStorage.getItem("rating")){
localStorage.setItem("rating",0)
}

document.getElementById("loginModal").style.display="none"

showProfile()

}else{
alert("Ism va email kiriting")
}

}


// SHOW PROFILE
function showProfile(){

const user=localStorage.getItem("user")

if(user){

document.querySelector(".login-btn").style.display="none"

document.getElementById("userPanel").style.display="flex"

document.getElementById("profileName").innerText="👤 "+user

const rating=localStorage.getItem("rating") || 0
document.getElementById("userRating").innerText=rating

}

}


// LOGOUT
function logout(){

localStorage.removeItem("user")
localStorage.removeItem("email")

location.reload()

}


// VIDEO COMPLETED
function completeVideo(){

let rating=parseInt(localStorage.getItem("rating")) || 0

rating++

localStorage.setItem("rating",rating)

document.getElementById("userRating").innerText=rating

}


// PAGE LOAD
document.addEventListener("DOMContentLoaded",()=>{

showProfile()

})