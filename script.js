
// this function is called when add task button is clicked
function addTask() {
    const taskName = document.getElementById("taskName").value || "no name";
    const taskDescription = document.getElementById("taskDescription").value;

    let newTask = {
        "name": taskName,
        "description": taskDescription,
        "status": false,
        "id": crypto.randomUUID()
    }; // this is the format i am using for the data storage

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
    // var x = [];
    // try {
    //     const response = await fetch('data.json');
    //     if (!response.ok) {
    //     throw new Error(`Response status: ${response.status}`);
    //     }
    //     const result = await response.json();
    //     console.log(result);
    //     x = result;
    // } catch (error) {
    //     console.error(error.message);
    // }

    // console.log(x);
    if (x) {
        x = JSON.parse(x);
        // console.log(x)
        let tasks = "";
        for (i = 0; i < x.length; i++ ){
                if (tasks == ""){
                    tasks += "<h3>Tasks List</h3><br><br>";
                }
                const tempId = x[i]["id"];
                let string = `
                    <div id = "${tempId}" class="task">
                    <input id="${tempId}checkbox" type="checkbox" onchange= changeStatus("${tempId}") ${x[i]["status"] ? "checked" : ""}>
                    <br>
                    <span>${x[i]["name"]}</span><br>
                    <span>${x[i]["description"]}</span><br>
                    <button onclick= deleteTask("${tempId}")>Delete Task</button>
                    <br><br>
                    </div>
                `;
                tasks += string
        }
        document.getElementById("tasks").innerHTML = `
            <br><br>
            ${tasks}     
        `;
    }
}

function deleteTask(taskid){ // this function is to remove the tasks from both the localstorage array and the html document
    document.getElementById(taskid).remove();
    var x = localStorage.getItem("tasks");
    // try {
    //     const response = await fetch('data.json');
    //     if (!response.ok) {
    //     throw new Error(`Response status: ${response.status}`);
    //     }
    //     const result = await response.json();
    //     console.log(result);
    //     x = result;
    // } catch (error) {
    //     console.error(error.message);
    // }
    if (x) {
        x = JSON.parse(x);
        for (i = 0; i < x.length; i++ ){
            if (x[i]['id'] == taskid){
                x.splice(i, 1);
            }
        }
        // console.log(x);
        localStorage.setItem("tasks", JSON.stringify(x));
    }
}

function changeStatus(taskid) { // this function is called everytime a checkbox is checked or unchecked to update storage
    taskid = taskid.trim();
    let checkbox = document.getElementById(taskid+"checkbox");
    var x = localStorage.getItem("tasks");
    if (x) {
        x = JSON.parse(x);
        for (i = 0; i < x.length; i++ ){
            if (x[i]['id'] == taskid){
                if(x[i]['status']) {
                    x[i]['status'] = false;
                    checkbox.checked = false;
                }
                else{ 
                    x[i]['status'] = true;
                    checkbox.checked = true;
                }
            }
        }
        localStorage.setItem("tasks", JSON.stringify(x));
    }
}

getTasks() // this is to load the tasks everytime the page is loaded
