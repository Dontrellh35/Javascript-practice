let heading = document.getElementById("main-heading")
let button = document.getElementById("myButton")
let input = document.getElementById("myInput")

const taskInput = document.getElementById("taskInput")
const addButton = document.getElementById("addButton")
const taskList = document.getElementById("taskList")

addButton.addEventListener("click", function() {

    let taskValue = taskInput.value

    let newItem = document.createElement("li")

    newItem.innerHTML = taskValue

    taskList.appendChild(newItem)
    taskInput.value = ""
})