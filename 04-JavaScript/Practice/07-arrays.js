const tasks = [
    "Learn JavaScript",
    "Practice DSA",
    "Build Portfolio"
];
function addTask(task){
return tasks.push(task);
}
function addPriorityTask(task){
  return tasks.unshift(task);
}
function removeTask(task){
 a=tasks.indexOf("Practice DSA");
 if(a==-1){
  return -1
 }else{
  return tasks.splice(0,a);
 }
}
addTask(tasks);
addPriorityTask(tasks);
removeTask(tasks);
function showTasks(){
  console.log(`My Tasks${tasks.length}`);
  console.log(tasks.length);
}
showTasks();