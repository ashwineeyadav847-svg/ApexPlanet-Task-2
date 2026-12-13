 
// Contact Form Validation
const contactForm = document.getElementById("contactForm");
 
contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
 
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
 
    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const messageError = document.getElementById("messageError");
    const formMessage = document.getElementById("formMessage");
 
    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";
    formMessage.textContent = "";
 
    let isValid = true;
 
    if (name === "") {
        nameError.textContent = "Please enter your name.";
        isValid = false;
    }
 
    if (email === "") {
        emailError.textContent = "Please enter your email.";
        isValid = false;
    } else {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
 
        if (!emailPattern.test(email)) {
            emailError.textContent = "Please enter a valid email address.";
            isValid = false;
        }
    }
 
    if (message === "") {
        messageError.textContent = "Please enter your message.";
        isValid = false;
    }
 
    if (isValid) {
        formMessage.textContent = "Your form has been submitted successfully!";
        contactForm.reset();
    }
});
 
 
// Dynamic To-Do List
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const taskMessage = document.getElementById("taskMessage");
 
function addTask() {
    const taskText = taskInput.value.trim();
 
    taskMessage.textContent = "";
 
    if (taskText === "") {
        taskMessage.textContent = "Please enter a task.";
        return;
    }
 
    // Create a new list item
    const listItem = document.createElement("li");
 
    // Create task text
    const taskName = document.createElement("span");
    taskName.textContent = taskText;
 
    // Create remove button
    const removeButton = document.createElement("button");
    removeButton.textContent = "Remove";
    removeButton.className = "remove-button";
    removeButton.type = "button";
 
    // Remove task when button is clicked
    removeButton.addEventListener("click", function () {
        listItem.remove();
    });
 
    // Add elements to the list
    listItem.appendChild(taskName);
    listItem.appendChild(removeButton);
    taskList.appendChild(listItem);
 
    // Clear input
    taskInput.value = "";
    taskInput.focus();
}
 
// Add task using button
addTaskBtn.addEventListener("click", addTask);
 
// Add task by pressing Enter
taskInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        addTask();
    }
});
 