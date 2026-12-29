
const students = [
    { name: "Amit", marks: 85, branch: "CSE" },
    { name: "Rahul", marks: 65, branch: "ECE" },
    { name: "Priya", marks: 92, branch: "CSE" },
    { name: "Saket", marks: 45, branch: "ISE" },
    { name: "Anjali", marks: 30, branch: "ECE" }
];

// Display names
students.forEach(student => {
    console.log(student.name);
});

// Find Priya
const findname = students.find(
    student => student.name === "Priya"
);

// Filter marks above 60
const studentfilter = students.filter(
    student => student.marks > 60
);

// Calculate average
const sum = students.reduce((s, student) => {
    return s + student.marks;
}, 0);

const avg = sum / students.length;

// Filter CSE students
const csefilter = students.filter(
    student => student.branch === "CSE"
);

// Update Saket's marks
const saketMarks = students.find(
    student => student.name === "Saket"
);

if (saketMarks) {
    saketMarks.marks = 75;
}

// Add Raunak
students.push({
    name: "Raunak",
    marks: 88,
    branch: "CSE"
});

// Remove Anjali
const index = students.findIndex(
    student => student.name === "Anjali"
);

if (index !== -1) {
    students.splice(index, 1);
}

console.log(findname);
console.log(studentfilter);
console.log("Average:", avg);
console.log(csefilter);
console.log(students);
