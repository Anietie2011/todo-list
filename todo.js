const inputBox = document.getElementById("input-box");
const dateInput = document.getElementById("date");
const listContainer = document.getElementById("list-container");
const changeTheme = document.querySelector(".theme");
const themeContainer = document.querySelector(".theme-container");
const container = document.querySelector(".container");



function themeChange(){
  const isDark = document.body.classList.toggle("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
  themeContainer.style.textAlign = isDark ? "right" : "left"; 
  changeTheme.innerHTML = isDark ? "⚫" : "⚪"; 
}
function applyStoredTheme(){
  if(localStorage.getItem("theme") === 'dark'){
    document.body.classList.add("dark");
    themeContainer.style.textAlign = "right";
    changeTheme.innerHTML =  "⚫"; 
  }
}
document.addEventListener('DOMContentLoaded', function(){
  applyStoredTheme();
});
/*if(changeTheme.innerHTML === "⚪"){
    changeTheme.innerHTML = "⚫"
    mainBody.classList.add("dark");
    themeContainer.style.textAlign = "right";
  }else{
    changeTheme.innerHTML = "⚪"
    mainBody.classList.remove("dark");
    themeContainer.style.textAlign = "left"; 
  }*/

function enterTodo(add) {
  if (add.key === 'Enter'){
     addTodo();
  }
}

function addTodo(){
  if(inputBox.value === "" || inputBox.value < 1){
    toastNotification();
  }else{
    let list = document.createElement("li");
    list.innerHTML = `${inputBox.value} <div class="due">${dateInput.value}</div>`;
    listContainer.prepend(list);
    let span = document.createElement("span");
    span.innerHTML = "\u00d7";
    list.appendChild(span);
  }
  inputBox.value = "";
  dateInput.value = "";
  saveList();
}

listContainer.addEventListener("click", (e)=>{
  if(e.target.tagName === "LI"){
    e.target.classList.toggle("checked");
    saveList();
  }else if(e.target.tagName === "SPAN"){
    e.target.parentElement.remove();
    saveList();
  }
}, false);

function saveList(){
  localStorage.setItem("save", listContainer.innerHTML);
}
function getList(){
  listContainer.innerHTML = localStorage.getItem("save");
}
getList();

const noteContainer = document.getElementById("notification");


function toastNotification(){
  let note = document.createElement("div");
  note.classList.add("not");
  note.innerHTML = "you must write something";
  noteContainer.appendChild(note);

 setTimeout(()=>{
    note.remove();
  },3200);
}

