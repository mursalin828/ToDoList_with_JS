let todoInput = document.getElementById("todoInput");
let todoList = document.getElementById("todoList");

function addTask(){
    let taskText = todoInput.value;

    if (taskText == ""){
        alert("please enter a task first!");
        return;
    }

    let li = document.createElement("li");
    li.innerText = taskText;

    let deleteBtn = document.createElement("button");
    deleteBtn.innerText ="Delete";
    deleteBtn.className = "delete-btn";

    deleteBtn.onclick = function(){
        todoList.removeChild(li);
    };

    li.appendChild(deleteBtn);

    todoList.appendChild(li);

    todoInput.value = "";
}