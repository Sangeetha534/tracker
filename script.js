let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let filter="all";

function save(){
localStorage.setItem("tasks",JSON.stringify(tasks));
}

function addTask(){

let text=document.getElementById("taskInput").value;
let priority=document.getElementById("priority").value;
let category=document.getElementById("category").value;
let date=document.getElementById("dueDate").value;

if(text===""){
alert("Enter task");
return;
}

tasks.push({
text,
priority,
category,
date,
completed:false
});

save();
showTasks();
}

function showTasks(){

let list=document.getElementById("taskList");
if(!list) return;

list.innerHTML="";

tasks.forEach((task,index)=>{

if(filter==="completed" && !task.completed) return;
if(filter==="pending" && task.completed) return;

let li=document.createElement("li");

li.classList.add(task.priority);

if(task.completed) li.classList.add("completed");

li.innerHTML=`
<span onclick="toggleTask(${index})">
${task.text} (${task.category}) - ${task.date}
</span>

<div>
<button onclick="editTask(${index})">Edit</button>
<button onclick="deleteTask(${index})">X</button>
</div>
`;

list.appendChild(li);

});

updateProgress();
}

function toggleTask(index){
tasks[index].completed=!tasks[index].completed;
save();
showTasks();
}

function deleteTask(index){
tasks.splice(index,1);
save();
showTasks();
}

function editTask(index){
let newTask=prompt("Edit task",tasks[index].text);
if(newTask){
tasks[index].text=newTask;
save();
showTasks();
}
}

function filterTasks(type){
filter=type;
showTasks();
}

function searchTask(){

let search=document.getElementById("search").value.toLowerCase();

let list=document.getElementById("taskList");
let items=list.getElementsByTagName("li");

for(let i=0;i<items.length;i++){

let text=items[i].innerText.toLowerCase();

if(text.includes(search))
items[i].style.display="";
else
items[i].style.display="none";

}
}

function updateProgress(){

let progress=document.getElementById("progressBar");

if(!progress) return;

let completed=tasks.filter(t=>t.completed).length;

let percent=(completed/tasks.length)*100 || 0;

progress.style.width=percent+"%";

}

function loadDashboard(){

let total=document.getElementById("total");

if(!total) return;

let completed=tasks.filter(t=>t.completed).length;

document.getElementById("total").innerText=tasks.length;
document.getElementById("completed").innerText=completed;
document.getElementById("pending").innerText=tasks.length-completed;

}

showTasks();
loadDashboard();