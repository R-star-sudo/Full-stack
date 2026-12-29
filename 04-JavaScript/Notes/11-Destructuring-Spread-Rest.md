# Day 32 — JavaScript Destructuring, Spread and Rest Operators

## 1. Destructuring

Destructuring extracts values from arrays or properties from objects into variables.

### Array destructuring

```javascript
const student = ["Raunak", 20, "CSE"];

const [name, age, branch] = student;

console.log(name);   // Raunak
console.log(age);    // 20
console.log(branch); // CSE
```

Skip an element by leaving an empty position:

```javascript
const numbers = [10, 20, 30];
const [first, , third] = numbers;

console.log(first); // 10
console.log(third); // 30
```

Set a default value when the array value is `undefined`:

```javascript
const numbers = [10];
const [a, b = 50] = numbers;

console.log(b); // 50
```

### Object destructuring

```javascript
const student = {
    name: "Raunak",
    age: 20,
    branch: "CSE"
};

const { name, age } = student;
```

Rename a variable:

```javascript
const { name: studentName } = student;
console.log(studentName); // Raunak
```

Set a default value:

```javascript
const { city = "Bengaluru" } = student;
```

Nested destructuring:

```javascript
const student = {
    name: "Raunak",
    address: {
        city: "Bengaluru",
        state: "Karnataka"
    }
};

const {
    address: { city }
} = student;

console.log(city); // Bengaluru
```

## 2. Spread operator (`...`)

Spread expands the elements of an array or the properties of an object.

### Copy an array

```javascript
const original = [10, 20, 30];
const copy = [...original];

copy.push(40);

console.log(original); // [10, 20, 30]
console.log(copy);     // [10, 20, 30, 40]
```

### Merge arrays

```javascript
const frontend = ["HTML", "CSS"];
const backend = ["Node.js", "Express"];

const fullStack = [...frontend, ...backend];
```

### Copy and update an object

```javascript
const student = {
    name: "Raunak",
    branch: "CSE"
};

const updatedStudent = {
    ...student,
    college: "BIT",
    branch: "ISE"
};
```

When the same property is supplied more than once, the later value overwrites the earlier value.

## 3. Rest operator (`...`)

Rest collects remaining values into an array or object. It uses the same `...` syntax as spread, but its purpose depends on where it appears.

### Rest in array destructuring

```javascript
const numbers = [10, 20, 30, 40, 50];

const [first, second, ...remaining] = numbers;

console.log(first);     // 10
console.log(second);    // 20
console.log(remaining); // [30, 40, 50]
```

### Rest parameters in functions

```javascript
function calculateTotal(...prices) {
    let total = 0;

    for (const price of prices) {
        total += price;
    }

    return total;
}

console.log(calculateTotal(100, 200, 300)); // 600
```

A rest parameter must be the last parameter in the function definition.

### Rest in object destructuring

```javascript
const student = {
    name: "Raunak",
    age: 20,
    branch: "CSE",
    city: "Bengaluru"
};

const { name, ...otherDetails } = student;

console.log(name);         // Raunak
console.log(otherDetails); // { age: 20, branch: "CSE", city: "Bengaluru" }
```

## 4. Spread vs Rest

| Spread | Rest |
|---|---|
| Expands values | Collects remaining values |
| Used when passing or combining values | Used in destructuring and function parameters |
| Example: `[...arr]` | Example: `function fn(...args)` |

Example showing both together:

```javascript
const numbers = [10, 20, 30];

function test(first, ...remaining) {
    console.log(first);     // 10
    console.log(remaining); // [20, 30]
}

test(...numbers);
```

- `...numbers` spreads the array into individual arguments.
- `...remaining` collects the remaining arguments into an array.

## 5. Important distinction: `for...in` vs `for...of`

```javascript
const marks = [85, 90, 78];

for (const index in marks) {
    console.log(index); // "0", "1", "2"
}

for (const mark of marks) {
    console.log(mark); // 85, 90, 78
}
```

- `for...in` iterates over enumerable property keys (array indexes for an array).
- `for...of` iterates over values of an iterable such as an array.
- Use `for...of` when adding array values to a total.

## 6. Passing an array to a rest parameter

```javascript
function calculateTotal(...marks) {
    let sum = 0;

    for (const mark of marks) {
        sum += mark;
    }

    return sum;
}

const marks = [85, 90, 78];

console.log(calculateTotal(...marks)); // 253
```

Calling `calculateTotal(marks)` passes the whole array as one argument, so the rest parameter becomes `[[85, 90, 78]]`.

Calling `calculateTotal(...marks)` spreads the array into three arguments, so the rest parameter becomes `[85, 90, 78]`.

## 7. Practice challenge

Starting code:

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
```

Tasks:

1. Extract `name` and `usn` using object destructuring.
2. Extract `city` from the nested address.
3. Extract the first two marks using array destructuring.
4. Store the remaining marks using rest.
5. Create a copy of the marks array using spread.
6. Add `95` to the copied array without changing the original.
7. Create a new student object with all existing properties and `college: "BIT"`.
8. Write `calculateTotal(...marks)` to return the total.

### Correct total function

```javascript
function calculateTotal(...marks) {
    let sum = 0;

    for (const mark of marks) {
        sum += mark;
    }

    return sum;
}

const total = calculateTotal(...student.marks);
console.log(total); // 253
```

## 8. Common mistakes

- Using `const { name } = student` when the property does not exist: the variable becomes `undefined` unless a default is provided.
- Confusing object property renaming: `{ name: studentName }` creates a variable named `studentName`.
- Assuming spread creates a deep copy. Array and object spread make a **shallow copy**; nested objects are still shared references.
- Passing an array directly to a rest parameter when individual values are intended. Use `calculateTotal(...array)`.
- Using `for...in` to sum array values. Use `for...of`.
- Forgetting that later object properties overwrite earlier ones.

## 9. Revision checklist

- [ ] I can destructure arrays and objects.
- [ ] I can use default values and rename destructured variables.
- [ ] I can destructure nested objects.
- [ ] I can copy and merge arrays and objects with spread.
- [ ] I can collect remaining values with rest.
- [ ] I understand spread vs rest.
- [ ] I can pass an array to a rest parameter using spread.
- [ ] I can distinguish `for...in` from `for...of`.
