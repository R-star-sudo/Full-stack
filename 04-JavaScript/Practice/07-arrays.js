// const tasks = [
//     "Learn JavaScript",
//     "Practice DSA",
//     "Build Portfolio"
// ];

// function addTask(task) {
//     task = task.trim();

//     if (task === "" || tasks.includes(task)) {
//         console.log("Invalid or duplicate task");
//         return;
//     }

//     tasks.push(task);
// }

// function addPriorityTask(task) {
//     task = task.trim();

//     if (task === "" || tasks.includes(task)) {
//         console.log("Invalid or duplicate task");
//         return;
//     }

//     tasks.unshift(task);
// }

// function removeTask(task) {
//     const index = tasks.indexOf(task);

//     if (index === -1) {
//         console.log("Task not found");
//         return;
//     }

//     tasks.splice(index, 1);
// }

// function updateTask(oldTask, newTask) {
//     const index = tasks.indexOf(oldTask);

//     if (index === -1) {
//         console.log("Task not found");
//         return;
//     }

//     newTask = newTask.trim();

//     if (newTask === "" ||
//         (newTask !== oldTask && tasks.includes(newTask))) {
//         console.log("Invalid or duplicate task");
//         return;
//     }

//     tasks.splice(index, 1, newTask);
// }

// function showTasks() {
//     if (tasks.length === 0) {
//         console.log("No tasks available");
//         return;
//     }

//     console.log(`My Tasks: ${tasks.length}`);

//     for (let i = 0; i < tasks.length; i++) {
//         console.log(`${i + 1}. ${tasks[i]}`);
//     }
// }

// addTask("Learn React");
// addPriorityTask("Complete Assignment");
// removeTask("Practice DSA");
// updateTask("Build Portfolio", "Update Portfolio");

// showTasks();


const students = ["Amit", "Rahul", "Priya"];
function addStudent(name){
  name=name.trim();
  students.push(name);
}
function removeStudent(name){
let idx=students.indexOf(name)
students.splice(idx,1);
}
function updateStudent(oldName,newName){
const index=students.indexOf(oldName);
if(index==-1){
  console.log("not found");
  return;
}
newName=newName.trim();
if(newName===""||newName!==oldName&&students.includes(newName)){
  console.log("Invalid input");
  return;
}
students.splice(index,1,newName);
}
function displayStudent(){
  for(let i=0;i<students.length;i++){
    console.log(`student name ${i+1}:${students[i]}`);
  }
}
addStudent("Raunak");
removeStudent("Rahul");
updateStudent("Amit","Saket");
displayStudent();

