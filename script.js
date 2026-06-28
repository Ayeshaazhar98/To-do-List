const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

function addTask(){

if(taskInput.value.trim()===""){

alert("Please enter a task!");

return;

}

const li=document.createElement("li");

const span=document.createElement("span");

span.innerText=taskInput.value;

li.appendChild(span);

const actions=document.createElement("div");

actions.className="actions";

const complete=document.createElement("button");

complete.innerText="✓";

complete.className="complete";

complete.onclick=function(){

span.classList.toggle("completed");

}

const del=document.createElement("button");

del.innerText="🗑";

del.className="delete";

del.onclick=function(){

li.remove();

}

actions.appendChild(complete);

actions.appendChild(del);

li.appendChild(actions);

taskList.appendChild(li);

taskInput.value="";

}

taskInput.addEventListener("keypress",function(e){

if(e.key==="Enter"){

addTask();

}

});