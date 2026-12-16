

const add=(a,b)=>{
  return a+b;
}
const subtract=(a,b)=>{
  return a-b;
}
const multiply=(a,b)=>{
  return a*b;
}
const divide=(a,b)=> b==0 ? "cannot divide by zero" : a/b;

function calculate(a,b,operation){
  return operation(a,b);}
console.log(calculate(10, 5,add));       // 15
console.log(calculate(10, 5,subtract));  // 5
console.log(calculate(10, 5,multiply));  // 50
console.log(calculate(10, 5,divide));    // 2
console.log(calculate(10, 0, divide));    // Cannot divide by zero
