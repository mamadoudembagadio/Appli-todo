const input = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const list = document.getElementById("task-list");
const counter = document.getElementById("counter");
const toggleTheme = document.getElementById("theme-toggle");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let theme = localStorage.getItem("theme");

if(theme === "dark"){
document.body.classList.add("dark");
toggleTheme.textContent = "☀️";
}

toggleTheme.onclick = ()=>{
document.body.classList.toggle("dark");
localStorage.setItem("theme",
document.body.classList.contains("dark") ? "dark" : "light");
toggleTheme.textContent =
document.body.classList.contains("dark") ? "☀️" : "🌙";
};

function save(){
localStorage.setItem("tasks", JSON.stringify(tasks));
}

function render(){

list.innerHTML = "";

tasks.forEach((task,index)=>{

const li = document.createElement("li");

li.innerHTML = `
<span class="${task.completed?'completed':''}" 
onclick="toggle(${index})">${task.text}</span>
<button class="delete" onclick="remove(${index})">X</button>
`;

list.appendChild(li);

});

counter.textContent = 
`${tasks.filter(t=>!t.completed).length} tâche(s) restante(s)`;
}

function add(){

if(input.value.trim()==="") return;

tasks.push({
text:input.value,
completed:false
});

input.value="";
save();
render();
}

function remove(index){
tasks.splice(index,1);
save();
render();
}

function toggle(index){
tasks[index].completed=!tasks[index].completed;
save();
render();
}

addBtn.onclick = add;

input.addEventListener("keypress",function(e){
if(e.key==="Enter") add();
});

render();
