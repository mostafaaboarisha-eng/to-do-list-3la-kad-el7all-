let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
// [
//     {
//         taskName: "Gym", taskDesc: "Play cardio", taskStatus: true
//     },
//     {
//         taskName: "School", taskDesc: "Study math", taskStatus: false
//     },
//     {
//         taskName: "Cinema", taskDesc: "watching movie", taskStatus: true
//     }
// ];
function saveToLocalStorage(){
    localStorage.setItem("tasks",JSON.stringify(tasks))
}
let tableBody = document.querySelector("tbody");

function displayAll(){
    tableBody.innerHTML="";
    tasks.forEach((element,index) => {
        tableBody.innerHTML += `
        <tr>
        <th scope="row">${index + 1}</th>
        <td>${element.taskName}</td>
        <td>${element.taskDesc}</td>
        <td style ="color:${element.taskStatus ? "green" : "red"} ">${element.taskStatus ? "completed" : "Uncompleted"}</td>
        </tr>
        `
    });
}
displayAll();
function showCompleted(){
     tableBody.innerHTML="";
    let completed=tasks.filter((task)=>{
        return task.taskStatus===true;
    })
    completed.forEach((task,index) => {
             tableBody.innerHTML += `
                <tr>
                <th scope="row">${index + 1}</th>
                <td>${task.taskName}</td>
                <td>${task.taskDesc}</td>
                <td style ="color:green">completed</td>
                </tr>
             
            `
    })
}
showCompleted();
function showUnCompleted(){
     tableBody.innerHTML="";
    let Uncompleted=tasks.filter((task)=>{
        return task.taskStatus===false;
    })
    Uncompleted.forEach((task,index) => {
             tableBody.innerHTML += `
                <tr>
                <th scope="row">${index + 1}</th>
                <td>${task.taskName}</td>
                <td>${task.taskDesc}</td>
                <td style ="color:red">Uncompleted</td>
                </tr>
             
            `
    })
}
showUnCompleted();

function addNewTask(){
    var newTaskName = document.querySelector("#taskName");
    var newTaskDesc = document.querySelector("#taskDesc");
    if(newTaskName.value==="" || newTaskDesc.value===""){
        alert("empty");
        return;
    }
    else{
        tasks.push({
        taskName: newTaskName.value,
        taskDesc: newTaskDesc.value,
        taskStatus: false
        })
        displayAll()
    }
    saveToLocalStorage();
    newTaskName.value="";
    newTaskDesc.value="";
    
}

function updateTask(){
    let numTask= +prompt("enter task number");
    let index = numTask - 1;
    if(tasks[index]){
        tasks[index].taskName= prompt("enter new task name");
        tasks[index].taskDesc= prompt("enter new task desc");

    }
    else{
        alert("task not found");
    }
    displayAll()

}

function deleteTask() {
    taskNum= +prompt("enter number of task");
    index = taskNum -1 ;
    tasks.splice(index, 1);
    displayAll();
    saveToLocalStorage();
}

function editStatus(){
    taskNum= +prompt("enter number of task");
    index = taskNum -1 ;
    if(tasks[index].taskStatus===true){
        tasks[index].taskStatus=false;
    }
    else{
        tasks[index].taskStatus=true;
    }
    saveToLocalStorage();
    displayAll();
    
}
displayAll();