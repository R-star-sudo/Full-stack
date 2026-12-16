const name = "Raunak Mishra";
const clg = "BIT";
const marks = [55, 66, 88];

let total = 0;

for (let i = 0; i < marks.length; i++) {
    total += marks[i];
}

const average = total / marks.length;
const passed = average >= 40;

console.log(`Name: ${name}`);
console.log(`College: ${clg}`);
console.log(`Total Marks: ${total}`);
console.log(`Average Marks: ${average.toFixed(2)}`);
console.log(`Passed: ${passed}`);