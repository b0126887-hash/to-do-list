// JSON array to store all tasks
let tasks = [];

// Select the input field from HTML
let input = document.getElementById("taskInput");
// Listen for "Enter" key press on the input field
input.addEventListener("keypress", function(event) {
  // Check if the key pressed is "Enter"
  if (event.key === "Enter") {
    addTask();  // Call addTask function to add the task
  }
});



// Function to add a new task
function addTask() {
  // Get the value typed by user
  let input = document.getElementById("taskInput");
  let taskText = input.value;

  // If input is empty, do nothing
  if (taskText === "") return;

  // Create a task object with unique id and text
  let task = {
    id: Date.now(),  // Unique id based on current time
    text: taskText   // The task text from input
  };




  // Add the new task object to the tasks array
  tasks.push(task);

  // Clear the input field after adding the task
  input.value = "";

  // Update the list on screen
  displayTasks();
}





// Function to display all tasks on the screen
function displayTasks() {
  // Select the <ul> element where tasks will appear
  let list = document.getElementById("taskList");

  // Clear the current list (refresh)
  list.innerHTML = "";

  // Loop through each task in tasks array
  tasks.forEach(function(task) {
    // Create a new <li> element for each task
    let li = document.createElement("li");

    // Add task text and a Delete button inside <li>
    li.innerHTML = `
      ${task.text}
      <button onclick="deleteTask(${task.id})">Delete</button>
    `;

    // Add this <li> to the <ul> element
    list.appendChild(li);
  });
}






// Function to delete a task by its id
function deleteTask(id) {
  // Remove the task whose id matches the given id
  tasks = tasks.filter(task => task.id !== id);

  // Refresh the displayed list
  displayTasks();
}