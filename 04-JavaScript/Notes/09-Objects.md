# JavaScript Objects — Day 30

## 1. What is an object?

An object stores related information as **key-value pairs**. It is useful for representing real-world entities such as students, products, users and orders.

```javascript
const student = {
    name: "Raunak",
    age: 20,
    usn: "1BI25CS205",
    branch: "CSE"
};
```

- `student` is the object.
- `name`, `age`, `usn` and `branch` are properties (keys).
- Their corresponding values are `"Raunak"`, `20`, `"1BI25CS205"` and `"CSE"`.

## 2. Accessing properties

### Dot notation

```javascript
console.log(student.name); // Raunak
console.log(student.age);  // 20
```

### Bracket notation

```javascript
console.log(student["name"]); // Raunak

const key = "name";
console.log(student[key]); // Raunak
```

Difference:

```javascript
student.key  // Looks for a property literally named "key"
student[key] // Looks for the property whose name is stored in key
```

## 3. Adding, updating and deleting properties

```javascript
const student = {
    name: "Raunak",
    age: 20
};

student.branch = "CSE"; // Add
student.age = 21;       // Update
delete student.branch;  // Delete

console.log(student); // { name: "Raunak", age: 21 }
```

**Remember:** `const` prevents reassignment of the variable, but it does not prevent changing the object's properties.

## 4. Object methods and `this`

A function stored as an object property is called a **method**.

```javascript
const student = {
    name: "Raunak",
    marks: 85,

    introduce() {
        console.log(`I am ${this.name}`);
    },

    showMarks() {
        console.log(this.marks);
    }
};

student.introduce(); // I am Raunak
student.showMarks(); // 85
```

In these method calls, `this` refers to the object that calls the method. Therefore, `this.name` accesses `student.name`.

## 5. Nested objects

An object can contain another object as a property.

```javascript
const student = {
    name: "Raunak",
    address: {
        city: "Bengaluru",
        state: "Karnataka"
    }
};

console.log(student.address.city);  // Bengaluru
console.log(student.address.state); // Karnataka

student.address.city = "Mysuru"; // Update nested property
```

`student.city` would be incorrect here because `city` is inside the `address` object.

## 6. Useful built-in object methods

### `Object.keys()`

Returns an array of property names.

```javascript
const product = {
    name: "Laptop",
    price: 50000,
    stock: 5
};

console.log(Object.keys(product));
// ["name", "price", "stock"]
```

### `Object.values()`

Returns an array of property values.

```javascript
console.log(Object.values(product));
// ["Laptop", 50000, 5]
```

### `Object.entries()`

Returns an array of key-value pairs.

```javascript
console.log(Object.entries(product));
// [["name", "Laptop"], ["price", 50000], ["stock", 5]]
```

### Looping through an object

`for...in` iterates over enumerable property keys:

```javascript
for (const key in product) {
    console.log(key, product[key]);
}
```

## 7. Object references and copying

Assigning one object variable to another does not create a separate object. Both variables refer to the same object.

```javascript
const student1 = { name: "Raunak" };
const student2 = student1;

student2.name = "Saket";

console.log(student1.name); // Saket
```

### Shallow copy with spread syntax

```javascript
const student1 = { name: "Raunak", age: 20 };
const student2 = { ...student1 };

student2.name = "Saket";

console.log(student1.name); // Raunak
console.log(student2.name); // Saket
```

The spread syntax creates a shallow copy. Nested objects are still shared references unless copied separately.

## 8. Practical example: student object

```javascript
const student = {
    name: "Raunak",
    usn: "1BI25CS205",
    marks: [85, 90, 78],
    address: {
        city: "Bengaluru",
        state: "Karnataka"
    },

    calculateAverage() {
        const total = this.marks.reduce((sum, mark) => sum + mark, 0);
        return this.marks.length === 0 ? 0 : total / this.marks.length;
    },

    hasPassed() {
        return this.calculateAverage() >= 40;
    }
};

console.log(student.calculateAverage());
console.log(student.hasPassed());
```

This combines object properties, an array, a nested object and methods.

## 9. Mistakes from today's practice

### Mistake 1: Using `for...in` to add array values

My original code:

```javascript
let sum = 0;

for (const mark in student.marks) {
    sum = sum + mark;
}
```

**Why it was incorrect:** `for...in` gives array indexes (as strings), such as `"0"`, `"1"` and `"2"`. It does not give the mark values.

Use `for...of` when you need the actual values:

```javascript
let sum = 0;

for (const mark of student.marks) {
    sum += mark;
}
```

### Mistake 2: Hardcoding the array length

Original:

```javascript
const avg = sum / 3;
```

Better:

```javascript
return sum / student.marks.length;
```

This continues to work when marks are added or removed. Handle an empty array to avoid division by zero:

```javascript
if (student.marks.length === 0) {
    return 0;
}
```

### Mistake 3: Logging instead of returning a calculated value

If a function only uses `console.log()`, it does not return that displayed value. Its return value is `undefined` unless a `return` statement is provided.

Incorrect pattern:

```javascript
function calculateAverage() {
    console.log(avg);
}

console.log(calculateAverage()); // Prints the average, then undefined
```

Better:

```javascript
function calculateAverage() {
    return sum / student.marks.length;
}

console.log(calculateAverage());
```

- `console.log()` displays a value.
- `return` sends a value back to the caller.

### What I did correctly

Nested property update:

```javascript
function updateCity(newCity) {
    student.address.city = newCity;
}
```

Adding a mark:

```javascript
function addSubjectMark(mark) {
    student.marks.push(mark);
}
```

Both implementations were correct.

## 10. Complete corrected practice solution

```javascript
const student = {
    name: "Raunak",
    usn: "1BI25CS205",
    marks: [85, 90, 78],
    address: {
        city: "Bengaluru",
        state: "Karnataka"
    }
};

function displayStudent() {
    console.log(`Student name: ${student.name}`);
    console.log(`Student USN: ${student.usn}`);
}

function calculateAverage() {
    if (student.marks.length === 0) {
        return 0;
    }

    let sum = 0;

    for (const mark of student.marks) {
        sum += mark;
    }

    return sum / student.marks.length;
}

function updateCity(newCity) {
    student.address.city = newCity;
}

function addSubjectMark(mark) {
    student.marks.push(mark);
}

function showDetails() {
    for (const detail in student) {
        console.log(detail, student[detail]);
    }
}

displayStudent();
console.log("Average:", calculateAverage());

updateCity("Mysuru");
addSubjectMark(95);

showDetails();
```

Average before adding 95:

```text
84.33333333333333
```

After adding 95, the marks are `[85, 90, 78, 95]`, and the city is `"Mysuru"`.

## 11. Quick revision

- An object stores data as key-value pairs.
- Use dot notation or bracket notation to access properties.
- Objects can contain arrays, nested objects and methods.
- `this` refers to the calling object in the method examples in these notes.
- `Object.keys()` returns keys; `Object.values()` returns values; `Object.entries()` returns key-value pairs.
- `for...in` iterates over property keys.
- `for...of` iterates over iterable values, such as array elements.
- Assigning an object to another variable copies its reference, not the object itself.
- `{ ...object }` creates a shallow copy.
- Use `return` when the caller needs the function's result.

## Practice checklist

- [ ] Create an object with at least four properties.
- [ ] Read and update properties using dot notation.
- [ ] Access a property using bracket notation and a variable key.
- [ ] Create a nested object and update one of its properties.
- [ ] Create a method that uses `this`.
- [ ] Use `Object.keys()`, `Object.values()` and `Object.entries()`.
- [ ] Explain the difference between `for...in` and `for...of`.
- [ ] Demonstrate the difference between object reference assignment and a shallow copy.
