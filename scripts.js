// Ask the user for the title and description of task 1
const task1Title = prompt("Enter task 1 title:");
const task1Description = prompt("Enter task 1 description:");

// Ask for the status of task 1 and convert it to lowercase
let task1Status = prompt(
  "Enter task 1 status (todo, doing, done):"
).toLowerCase();

// Keep asking until the user enters a valid status for task 1
while (
  task1Status !== "todo" &&
  task1Status !== "doing" &&
  task1Status !== "done"
) {
  alert("Invalid status. Please enter 'todo', 'doing', or 'done'.");
  task1Status = prompt(
    "Enter task 1 status (todo, doing, done):"
  ).toLowerCase();
}

// Repeat the same steps for task 2
const task2Title = prompt("Enter task 2 title:");
const task2Description = prompt("Enter task 2 description:");
let task2Status = prompt(
  "Enter task 2 status (todo, doing, done):"
).toLowerCase();

while (
  task2Status !== "todo" &&
  task2Status !== "doing" &&
  task2Status !== "done"
) {
  alert("Invalid status. Please enter 'todo', 'doing', or 'done'.");
  task2Status = prompt(
    "Enter task 2 status (todo, doing, done):"
  ).toLowerCase();
}

// Check if task1 is done, and log it if so
if (task1Status === "done") {
  console.log("Title: " + task1Title + ", status: " + task1Status);
}

// Check if task2 is done, and log it if so
if (task2Status === "done") {
  console.log("Title: " + task2Title + ", status: " + task2Status);
}

// If neither task1 nor task2 is done, show a motivational message
if (task1Status !== "done" && task2Status !== "done") {
  console.log("No tasks completed, let's get to work!");
}

// Seed data (array of objects) to mirror the expected console output
const taskBoard = [
  { id: 1, title: "Gym",   description: "Work those muscles", status: "todo"  },
  { id: 2, title: "Study", description: "Work those brains",  status: "doing" },
  { id: 3, title: "Sleep", description: "Rest that bod",      status: "done"  },
  {
    id: 4,
    title: "Correct JSL02",
    description: "I made corrections to JSL02 before attempting JSL03",
    status: "done"
  }
];

// Allowed statuses (simple array for validation)
const ALLOWED = ["todo", "doing", "done"];

// Compute next incremental id (arrays + destructuring + functions)
function nextId(arr) {
  const maxId = arr.reduce((max, { id }) => (id > max ? id : max), 0);
  return maxId + 1;
}

// Insert helper (combining arrays & objects)
function addTask(arr, title, description, status) {
  arr.push({ id: nextId(arr), title, description, status });
}

// Add your two prompted tasks
addTask(taskBoard, task1Title, task1Description, task1Status);
addTask(taskBoard, task2Title, task2Description, task2Status);

// Ask if the user wants to add ONE more task (cap = 3)
function askStatus(msg) {
  let s = (prompt(msg) || "").trim().toLowerCase();
  while (!ALLOWED.includes(s)) {
    alert("Invalid status. Please enter 'todo', 'doing', or 'done'.");
s = (prompt(msg) || "").trim().toLowerCase();
  }
  return s;
}

const addThird = (prompt("Add a 3rd task? Type 'yes' to continue:") || "")
  .trim()
  .toLowerCase();

if (addThird === "yes") {
  const t3Title  = prompt("Enter task 3 title:") || "";
  const t3Desc   = prompt("Enter task 3 description:") || "";
  const t3Status = askStatus("Enter task 3 status (todo, doing, done):");
  addTask(taskBoard, t3Title, t3Desc, t3Status);
}

// If they try to go beyond the limit, show the required notice
const wantsMore = (prompt("Add more tasks? (yes/no)") || "").trim().toLowerCase();
if (wantsMore === "yes") {
  alert("There are enough tasks on your board, please check them in the console.");
}

// Filter to completed tasks (advanced array method: filter + destructuring)
const completedOnly = taskBoard.filter(({ status }) => status === "done");

// Log arrays to the console
console.log("All tasks:", taskBoard);
console.log("Completed tasks:", completedOnly);
