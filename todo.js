// // // // let button = document.getElementById("btn");

// // // // button.addEventListener("click",function(){
// // // //     let input = document.getElementById("taskinput"). value;
// // // //      if(input==="")
// // // //     {
// // // //          input.innerText = "please enter task";  
// // // //     }
// // // //     else{
// // // //         let items = document.createElement("li");
// // // //         items.innerText=input;
// // // //         items.append(input);
// // // //     }    
// // // // });


// // // let button = document.getElementById("btn");

// // // button.addEventListener("click", function () {
// // //     let input = document.getElementById("taskinput").value.trim();
// // //     let list = document.getElementById("taskList");
// // //     document.getElementById("taskinput").addEventListener("keydown", function (e) {
// // //     if (e.key === "Enter") {
// // //         e.preventDefault();
// // //         document.getElementById("btn").click();
// // //     }
// // // });


// // //     if (input === "") {
// // //         alert("Please enter a task");
// // //     } else {
// // //         let item = document.createElement("li");
// // //         item.innerText = input;

// // //         item.addEventListener("click", function () {
// // //         item.style.textDecoration = "line-through";
// // //         });

// // //          item.addEventListener("dblclick", function () {
// // //          item.remove();
// // //          });

// // //         list.appendChild(item);

// // //         document.getElementById("taskinput").value = ""; // clear input

// // //     }
// // // });
// // function addTask() {
// //     let inputField = document.getElementById("taskinput");
// //     let input = inputField.value.trim();
// //     let list = document.getElementById("taskList");

// //     if (input === "") {
// //         alert("Please enter a task");
// //         return;
// //     }

// //     let item = document.createElement("li");
// //     item.innerText = input;

// //     list.appendChild(item);

// //     inputField.value = "";
// // }

// // document.getElementById("btn").addEventListener("click", addTask);

// // 
// // document.addEventListener("DOMContentLoaded", function () {
// // 
//     // let list = document.getElementById("taskList");
// // 
//     // let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
// // 
//     // tasks.forEach(function(task) {
//         // let li = document.createElement("li");
//         // li.innerText = task;
// // 
//         // list.appendChild(li);
//     // });
// // 
// // });
// // 
// // 
// // let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
// // 
// // tasks.push(input);
// // 
// // localStorage.setItem("tasks", JSON.stringify(tasks));
// // 

// function addTask() {
//     let inputField = document.getElementById("taskinput");
//     let input = inputField.value.trim();
//     let list = document.getElementById("taskList");

//     if (input === "") {
//         alert("Please enter a task");
//         return;
//     }

//     let li = document.createElement("li");

//     let text = document.createElement("span");
//     text.innerText = input;

//     let delBtn = document.createElement("button");
//     delBtn.innerText = "Delete";
//     delBtn.style.marginLeft = "10px";

//     delBtn.addEventListener("click", function () {
//         li.remove();
//     });

//     li.appendChild(text);
//     li.appendChild(delBtn);

//     list.appendChild(li);

//     inputField.value = "";
// }

// document.getElementById("btn").addEventListener("click", addTask);

// document.getElementById("taskinput").addEventListener("keydown", function (e) {
//     if (e.key === "Enter") {
//         e.preventDefault();
//         addTask();
//     }
// });\







document.addEventListener("DOMContentLoaded", function () {

    let inputField = document.getElementById("taskinput");
    let list = document.getElementById("taskList");
    let button = document.getElementById("btn");

    // 🔹 Load tasks from localStorage
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach(task => {
        createTaskElement(task);
    });

    // 🔹 Add Task Function
    function addTask() {
        let input = inputField.value.trim();

        if (input === "") {
            alert("Please enter a task");
            return;
        }

        tasks.push(input);
        localStorage.setItem("tasks", JSON.stringify(tasks));

        createTaskElement(input);

        inputField.value = "";
    }

    // 🔹 Create Task UI
    function createTaskElement(taskText) {
        let li = document.createElement("li");

        let text = document.createElement("span");
        text.innerText = taskText;

        // ✔ Mark as completed
        text.addEventListener("click", function () {
            text.style.textDecoration = "line-through";
        });

        let delBtn = document.createElement("button");
        delBtn.innerText = "Delete";
        delBtn.style.marginLeft = "10px";

        // ❌ Delete task
        delBtn.addEventListener("click", function () {
            li.remove();

            // update storage
            tasks = tasks.filter(t => t !== taskText);
            localStorage.setItem("tasks", JSON.stringify(tasks));
        });

        li.appendChild(text);
        li.appendChild(delBtn);

        list.appendChild(li);
    }

    // 🔹 Button Click
    button.addEventListener("click", addTask);

    // 🔹 Enter Key
    inputField.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
            e.preventDefault();
            addTask();
        }
    });

});