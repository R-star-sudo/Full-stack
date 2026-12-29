const student = {
    name: "Raunak",
    usn: "1BI25CS205",
    marks: [85, 90, 78],
    address: {
        city: "Bengaluru",
        state: "Karnataka"
    }
};
function displayStudent(){
  console.log(`Student name${student.name}`);
  console.log(`student usn:${student.usn}`);
}

function calculateAverage(){
  let sum=0;
  
  for(const mark in student.marks){
     sum=sum+mark;
  }
  const avg=sum/3;
  console.log(`the average of marks:${avg}`);
}
function updateCity(newCity){
  student.address.city=newCity;
}
function addSubjectMark(mark){
  student.marks.push(mark);
}

function showDetails(){
for(const detail in student){
  console.log(detail,student[detail]);
}
}
displayStudent();
console.log(calculateAverage());

updateCity("Mysuru");
addSubjectMark(95);

showDetails();