const student = {
    name: "Raunak",
    usn: "1BI25CS205",
    marks: [85, 90, 78],
    address: {
        city: "Bengaluru",
        state: "Karnataka"
    }
};
const{name,usn}=student;
console.log(name);console.log(usn);
const{address:{city}}=student;
console.log(city);
const{marks:[first,second,...remaining]}=student;
console.log(first);console.log(second);console.log(remaining);
const copy=[...student.marks];

copy.push(95);
const updateStudent={
  ...student,
  college:"BIT"
};

function calculateTotal(...marks){
  let sum=0;
  for(const mark in marks){
    sum=sum+mark;
  }
  return sum;
}
const total=calculateTotal(student.marks);
console.log(total);