const MAX_TASK_NAME_LENGTH = 20;
const MAX_TASK_DESCRIPTION_LENGTH = 60;


function validate(taskName,taskDescription){
    //checking presence
    message = "";
    if (! (taskName && taskDescription)){
        message += "Please enter task ";
        if (!taskName){
            if (!taskDescription){
                message += "name and description.\n";
            }
            else{
                message += "name.\n";
            }
        } 
        else {
            message += "description.\n"
        }
    }
    //checking length
    if (taskName.length > MAX_TASK_NAME_LENGTH){
        message += `Task name must be less than ${MAX_TASK_NAME_LENGTH} chars.\n`;
    }
    if (taskDescription.length > MAX_TASK_DESCRIPTION_LENGTH){
        message += `Task description must be less than ${MAX_TASK_DESCRIPTION_LENGTH} chars.\n`;
    }

    if (message === '') return true;
    alert(message);
    return false;
}


// this function is called when add task button is clicked
function addTask() {
    const taskName = document.getElementById("taskName");
    const taskDescription = document.getElementById("taskDescription");
    if (!validate(taskName.value ,taskDescription.value)){

        return;
    }
    let newTask = {
        "name": taskName.value,
        "description": taskDescription.value,
        "status": false,
        "id": crypto.randomUUID()
    }; // this is the format i am using for the data storage

    //clearing the tasknamae and desc test inputs
    taskName.value = "";
    taskDescription.value = "";

    let tasks = [];

    if (localStorage.getItem("tasks")){
        tasks = JSON.parse(localStorage.getItem("tasks"));
    } else tasks = [];
    tasks.push(newTask);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    getTasks(); // this is so that the added task is updated
}

function getTasks() {  // this function prints the tasks in the html file
    var x = localStorage.getItem("tasks");
    if (x) {
        x = JSON.parse(x);
        let tasks = "";
        if (x.length > 0){
            document.getElementById("tasks-display").style.display = "";
            document.getElementById("no-task-display").style.display = "none";
            for (i = 0; i < x.length; i++ ){
                    if (tasks == ""){
                    }
                    const tempId = x[i]["id"];
                    let string = `
                        <div id = "${tempId}" class="task">
                        <div style="flex-direction:row">
                            <input id="${tempId}checkbox" type="checkbox" onchange= changeStatus("${tempId}") ${x[i]["status"] ? "checked" : ""}>
                            <span id="${tempId}checkboxcontent">${x[i]["status"] ? "[Completed]":"[Not Done]"}</span>
                        </div>
                        <br>
                        <span>${x[i]["name"]}</span><br>
                        <span>${x[i]["description"]}</span><br>
                        <button onclick= "deleteTask('${tempId}', '${x[i]["name"]}')">Delete Task</button>
                        <br><br>
                        </div>
                    `;
                    tasks += string
            }
            document.getElementById("tasks-inner").innerHTML = `
                <br><br>
                ${tasks}     
            `;
        }
        else {
            document.getElementById("tasks-display").style.display = "none";
            document.getElementById("no-task-display").style.display = "";
        }
    }
}


function deleteTask(taskid, name){ // this function is to remove the tasks from both the localstorage array and the html document
    var result = confirm(`Want to delete task '${name}'?`);
    if (!result) {
        return;
    }
    document.getElementById(taskid).remove();
    var x = localStorage.getItem("tasks");
    if (x) {
        x = JSON.parse(x);
        for (i = 0; i < x.length; i++ ){
            if (x[i]['id'] == taskid){
                x.splice(i, 1);
            }
        }
        // console.log(x);
        localStorage.setItem("tasks", JSON.stringify(x));
        if (x.length == 0) {
            document.getElementById("tasks-display").style.display = "none";
            document.getElementById("no-task-display").style.display = "";
        }
    }
}

function changeStatus(taskid) { // this function is called everytime a checkbox is checked or unchecked to update storage
    taskid = taskid.trim();
    let checkbox = document.getElementById(taskid+"checkbox");
    let checkboxContent = document.getElementById(taskid+"checkboxcontent");
    var x = localStorage.getItem("tasks");
    if (x) {
        x = JSON.parse(x);
        for (i = 0; i < x.length; i++ ){
            if (x[i]['id'] == taskid){
                if(x[i]['status']) {
                    x[i]['status'] = false;
                    checkbox.checked = false;
                    checkboxContent.innerText = "[Not Done]";

                }
                else{ 
                    x[i]['status'] = true;
                    checkbox.checked = true;
                    checkboxContent.innerText = "[Completed]";
                }
            }
        }
        localStorage.setItem("tasks", JSON.stringify(x));
    }
}

const enterKey = (e) => {
    if (e.key === "Enter"){
        e.preventDefault();
        addTask();
    }
}

document.addEventListener("keydown", enterKey)
getTasks() // this is to load the tasks everytime the page is loaded
