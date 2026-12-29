# Day 33 — JavaScript Modules (import and export)

## 1. What are modules?

A JavaScript module is a file that contains code (variables, functions, classes, etc.) that can be exported and reused in another file.

Modules help:
- Split a large program into smaller files.
- Keep related code together.
- Reuse functions and data.
- Make code easier to maintain.

Example project structure:

```text
Day33/
├── products.js
├── cart.js
└── app.js
```

## 2. Named exports

Use `export` to make a declaration available to other modules. A module can have multiple named exports.

**math.js**

```javascript
export const PI = 3.14;

export function add(a, b) {
    return a + b;
}

export function subtract(a, b) {
    return a - b;
}
```

## 3. Named imports

Use curly braces to import named exports. The imported name must match the exported name unless you rename it.

**app.js**

```javascript
import { add, subtract, PI } from "./math.js";

console.log(add(10, 5));      // 15
console.log(subtract(10, 5)); // 5
console.log(PI);              // 3.14
```

### Rename an imported value

```javascript
import { add as calculateSum } from "./math.js";

console.log(calculateSum(10, 20)); // 30
```

`add` is the exported name; `calculateSum` is the local name in this file.

## 4. Default exports

A module can have one default export.

**calculator.js**

```javascript
export default function multiply(a, b) {
    return a * b;
}
```

**app.js**

```javascript
import multiply from "./calculator.js";

console.log(multiply(5, 4)); // 20
```

A default import does not use curly braces. You can choose its local name:

```javascript
import product from "./calculator.js";
```

## 5. Named vs default exports

| Named export | Default export |
|---|---|
| Multiple named exports are allowed | At most one default export per module |
| Imported using `{}` | Imported without `{}` |
| Import name normally matches (unless aliased) | Local import name can be chosen |
| `export const x = 10` | `export default value` |

A module can contain both named and default exports.

## 6. Practical example: shopping cart

### `products.js`

```javascript
export const products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Mouse", price: 500 },
    { id: 3, name: "Keyboard", price: 1500 }
];

export function findProduct(id) {
    return products.find(product => product.id === id);
}
```

### `cart.js`

```javascript
export function calculateTotal(cart) {
    return cart.reduce((total, product) => {
        return total + product.price;
    }, 0);
}
```

### `app.js`

```javascript
import { findProduct } from "./products.js";
import { calculateTotal } from "./cart.js";

const cart = [
    findProduct(1),
    findProduct(2)
];

console.log(cart);
console.log("Total:", calculateTotal(cart)); // 50500
```

## 7. Running JavaScript modules

### In a browser

Load the entry file using `type="module"`:

```html
<script type="module" src="./app.js"></script>
```

The browser loads the imported modules from the paths in your import statements.

### In Node.js

One common way to use ES modules in `.js` files is to add this to `package.json`:

```json
{
    "type": "module"
}
```

Then run:

```bash
node app.js
```

Node.js also supports ES modules with the `.mjs` file extension.

## 8. Common mistakes

- Forgetting curly braces when importing named exports.
- Using curly braces around a default import.
- Typing an incorrect relative path, such as `./math.js`.
- Importing a name that the other file does not export.
- Forgetting to configure Node.js to treat `.js` files as ES modules.
- Confusing a file's default export with its named exports.

## 9. Practice challenge

Create this folder:

```text
04-JavaScript/
└── Practice/
    └── 12-JavaScript-Modules/
        ├── students.js
        ├── result.js
        └── app.js
```

### `students.js`

Export this array:

```javascript
export const students = [
    { name: "Amit", marks: 85 },
    { name: "Rahul", marks: 65 },
    { name: "Priya", marks: 92 }
];
```

Also export a function that finds a student by name.

### `result.js`

Create and export:
- `calculateAverage(students)` — returns the average marks.
- `findTopper(students)` — returns the student with the highest marks.

### `app.js`

Import the required values and functions. Then:
1. Display all students.
2. Find Priya.
3. Calculate the average marks.
4. Display the topper.

## 10. Revision checklist

- [ ] I understand why JavaScript modules are useful.
- [ ] I can create named exports.
- [ ] I can import named exports.
- [ ] I can rename an imported value using `as`.
- [ ] I understand default exports and imports.
- [ ] I can use modules in a browser with `type="module"`.
- [ ] I can configure Node.js to use ES modules.
- [ ] I can split a small application across multiple files.
