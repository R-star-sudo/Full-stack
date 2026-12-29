# JavaScript Arrays of Objects — Day 31

## 1. What is an array of objects?

An array of objects stores multiple objects inside one array. It is useful for representing collections such as products, students, users and orders.

```javascript
const products = [
    { name: "Laptop", price: 50000, stock: 5 },
    { name: "Mouse", price: 500, stock: 10 },
    { name: "Keyboard", price: 1500, stock: 0 }
];
```

Each array element is an object with its own properties.

## 2. Accessing objects and properties

First access the array element by index, then access its property.

```javascript
console.log(products[0]);
// { name: "Laptop", price: 50000, stock: 5 }

console.log(products[0].name);  // Laptop
console.log(products[1].price); // 500
console.log(products[2].stock); // 0
```

General syntax:

```javascript
array[index].property
```

## 3. Looping through an array of objects

### `for...of`

Use `for...of` to access each object directly.

```javascript
for (const product of products) {
    console.log(product.name, product.price);
}
```

### `forEach()`

```javascript
products.forEach(product => {
    console.log(product.name);
});
```

Both examples visit each product. `forEach()` is useful when you want to perform an action for every element; it does not return a new transformed array.

## 4. Searching with `find()`

`find()` returns the first element that satisfies the condition. If no element matches, it returns `undefined`.

```javascript
const result = products.find(
    product => product.name === "Mouse"
);

console.log(result);
// { name: "Mouse", price: 500, stock: 10 }
```

Use `find()` when you need one matching object.

## 5. Filtering with `filter()`

`filter()` returns a new array containing all elements that satisfy the condition.

```javascript
const expensiveProducts = products.filter(
    product => product.price > 1000
);

console.log(expensiveProducts);
// Laptop and Keyboard objects
```

Use `filter()` when you need all matching objects.

## 6. Updating an object inside an array

Objects are reference values. `find()` returns the matching object, so changing its property updates that object in the original array.

```javascript
const mouse = products.find(
    product => product.name === "Mouse"
);

if (mouse) {
    mouse.price = 600;
}
```

The `if (mouse)` check prevents an error if no matching product is found.

## 7. Adding and deleting objects

### Add an object with `push()`

```javascript
products.push({
    name: "Monitor",
    price: 12000,
    stock: 4
});
```

`push()` adds the new object to the end of the original array.

### Delete an object with `findIndex()` and `splice()`

```javascript
const index = products.findIndex(
    product => product.name === "Keyboard"
);

if (index !== -1) {
    products.splice(index, 1);
}
```

- `findIndex()` returns the index of the first matching element.
- If there is no match, it returns `-1`.
- `splice(index, 1)` removes one element at that index.
- Always check for `-1` before calling `splice()`, otherwise the last element could be removed accidentally.

## 8. Calculating inventory value with `reduce()`

To calculate the total value of all available stock, multiply each product's price by its stock quantity and add the results.

```javascript
const totalValue = products.reduce((sum, product) => {
    return sum + product.price * product.stock;
}, 0);

console.log(totalValue);
```

For the original three products:

- Laptop: 50,000 × 5 = 250,000
- Mouse: 500 × 10 = 5,000
- Keyboard: 1,500 × 0 = 0

Total inventory value = **255,000**.

The initial value `0` is the starting value of the accumulator.

## 9. Practice challenge: student records

Starting data:

```javascript
const students = [
    { name: "Amit", marks: 85, branch: "CSE" },
    { name: "Rahul", marks: 65, branch: "ECE" },
    { name: "Priya", marks: 92, branch: "CSE" },
    { name: "Saket", marks: 45, branch: "ISE" },
    { name: "Anjali", marks: 30, branch: "ECE" }
];
```

Tasks:

1. Display all student names using `forEach()`.
2. Find the student named `"Priya"` using `find()`.
3. Filter students who scored above 60.
4. Calculate average marks using `reduce()`.
5. Find all CSE students using `filter()`.
6. Update Saket's marks to 75.
7. Add `{ name: "Raunak", marks: 88, branch: "CSE" }`.
8. Remove Anjali using `findIndex()` and `splice()`.

One possible implementation pattern:

```javascript
const priya = students.find(student => student.name === "Priya");

const highScorers = students.filter(student => student.marks > 60);

const totalMarks = students.reduce((sum, student) => {
    return sum + student.marks;
}, 0);

const averageMarks = totalMarks / students.length;
```

## 10. Common mistakes to avoid

### Mistake 1: Accessing a property directly on the array

Incorrect:

```javascript
products.name;
```

Correct:

```javascript
products[0].name;
```

The array contains objects; select an object before accessing its property.

### Mistake 2: Confusing `find()` and `filter()`

- `find()` returns one first matching object (or `undefined`).
- `filter()` returns an array of all matching objects (possibly an empty array).

### Mistake 3: Forgetting the `-1` check

Unsafe:

```javascript
const index = products.findIndex(product => product.name === "Phone");
products.splice(index, 1);
```

If `"Phone"` is not found, `index` is `-1`, and `splice(-1, 1)` removes the last element.

Safe:

```javascript
if (index !== -1) {
    products.splice(index, 1);
}
```

### Mistake 4: Mixing up an object and its property

In a loop such as:

```javascript
for (const product of products) {
    console.log(product.name);
}
```

`product` is the current object, while `product.name` is its name property.

## 11. Quick revision

| Method / syntax | Purpose |
|---|---|
| `array[index].property` | Access a property of an object in an array |
| `for...of` | Loop through array values (objects here) |
| `forEach()` | Run a callback for each element |
| `find()` | Get the first matching object |
| `filter()` | Get all matching objects in a new array |
| `findIndex()` | Get the index of the first matching object |
| `push()` | Add an object to the end |
| `splice(index, 1)` | Remove one object at an index |
| `reduce()` | Accumulate a result, such as total or average |

## Practice checklist

- [ ] Access an object's property through an array index.
- [ ] Loop through an array of objects using `for...of`.
- [ ] Display values using `forEach()`.
- [ ] Search for one object using `find()`.
- [ ] Select multiple objects using `filter()`.
- [ ] Update a property on a matching object.
- [ ] Add an object using `push()`.
- [ ] Remove an object safely using `findIndex()` and `splice()`.
- [ ] Calculate a total and average using `reduce()`.
