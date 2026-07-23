let tasks = [];

if(localStorage.getItem("tasks")){
    tasks = JSON.parse(localStorage.getItem("tasks"));
}

showTasks();

function save(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask(){

    let text = document.getElementById("task").value;
    let date = document.getElementById("date").value;

    if(text==""){
        return;
    }

    tasks.push({
        text:text,
        date:date,
        done:false,
        checked:false
    });

    save();

    showTasks();

    document.getElementById("task").value="";
    document.getElementById("date").value="";
}

function showTasks(){

    let list=document.getElementById("list");

    list.innerHTML="";

    for(let i=0;i<tasks.length;i++){

        let card=document.createElement("div");

        card.className="task";

        if(tasks[i].done){
            card.classList.add("done");
        }

        card.innerHTML=
        "<input type='checkbox' "+(tasks[i].checked?"checked":"")+" onchange='checkTask("+i+")'> "+
        "<b>"+tasks[i].text+"</b><br>"+
        "Дата: "+tasks[i].date+"<br><br>"+
        "<button onclick='doneTask("+i+")'>Выполнено</button>";

        list.appendChild(card);

    }

}

function doneTask(i){

    tasks[i].done=!tasks[i].done;

    save();

    showTasks();

}

function checkTask(i){

    tasks[i].checked=!tasks[i].checked;

    save();

}

function deleteSelected(){

    tasks=tasks.filter(task=>!task.checked);

    save();

    showTasks();

}