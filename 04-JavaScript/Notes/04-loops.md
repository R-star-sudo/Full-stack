Loop	Best use
for	When you need an index
while	When iterations depend on a condition
do-while	Execute at least once
for...of	Access array values directly
for...in	Access enumerable object keys,objects key me use krna
example const student = {
    name: "Raunak",
    college: "BIT",
    marks: 85
};

for (const key in student) {
    console.log(key, student[key]);
}

forEach()	Execute a callback for array elements
const nums = [10, 20, 30];

nums.forEach((num) => {
    console.log(num);
});

# JavaScript Loops and Iteration

## Types of Loops
- for: Access elements using indices.
- while: Repeat while a condition is true.
- for...of: Iterate over values.
- for...in: Iterate over enumerable property keys.
- forEach(): Execute a callback for array elements.

## Iterating over Objects in an Array

```javascript
for (const product of products) {
    console.log(product.name);
}
```

## Accumulator Pattern

```javascript
totalStock += product.stock;
```

## Finding Maximum

```javascript
if (maxProduct === null ||
    product.price > maxProduct.price) {
    maxProduct = product;
}
```

## My Mistakes
- Confused product price with array index.
- Did not store the maximum product object.
- Did not handle an empty array.
- Used == instead of ===.

## Important Rules
- An array index is different from its value.
- Store the entire object when multiple
  properties are needed later.
- Always consider empty arrays.

## Practical Project
Inventory Management System

Score: 8/10