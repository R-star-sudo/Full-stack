# JavaScript Array Methods

## 1. `map()`

**Purpose:** Transforms every element in an array and returns a new array containing the transformed values. It does not modify the original array when used without side effects.

**Syntax:**

```javascript
const newArray = array.map((element, index, array) => {
    return transformedValue;
});
```

**Example:**

```javascript
const prices = [100, 200, 300];

const discountedPrices = prices.map(price => price * 0.9);

console.log(discountedPrices); // [90, 180, 270]
```

Use `map()` when you need to convert every item into another value or representation.

## 2. `filter()`

**Purpose:** Returns a new array containing only the elements that pass a condition. The callback should return a truthy or falsy value.

**Syntax:**

```javascript
const filteredArray = array.filter((element, index, array) => {
    return condition;
});
```

**Example:**

```javascript
const marks = [35, 72, 48, 90, 25];

const passedMarks = marks.filter(mark => mark >= 40);

console.log(passedMarks); // [72, 48, 90]
```

Use `filter()` when you need to select multiple items that satisfy a condition.

## 3. `reduce()`

**Purpose:** Processes array elements and combines them into one accumulated result. The result can be a number, string, object, array, or another value.

**Syntax:**

```javascript
const result = array.reduce((accumulator, currentValue, index, array) => {
    return updatedAccumulator;
}, initialValue);
```

- `accumulator`: The result being built during the iterations.
- `currentValue`: The current array element.
- `initialValue`: The starting value of the accumulator.

**Example:**

```javascript
const prices = [100, 200, 300];

const total = prices.reduce((sum, price) => {
    return sum + price;
}, 0);

console.log(total); // 600
```

Use `reduce()` when you need to calculate a total or combine array elements into one result. Providing an initial value is generally a good practice.

## 4. `find()`

**Purpose:** Returns the first element that satisfies a condition. If no element matches, it returns `undefined`.

**Syntax:**

```javascript
const item = array.find((element, index, array) => {
    return condition;
});
```

**Example:**

```javascript
const numbers = [10, 20, 30, 40];

const firstAbove25 = numbers.find(number => number > 25);

console.log(firstAbove25); // 30
```

Use `find()` when you need only the first matching item.

## 5. `some()`

**Purpose:** Checks whether at least one array element satisfies a condition. Returns `true` or `false`.

**Syntax:**

```javascript
const result = array.some((element, index, array) => {
    return condition;
});
```

**Example:**

```javascript
const stock = [0, 5, 8, 2];

const hasOutOfStockItem = stock.some(quantity => quantity === 0);

console.log(hasOutOfStockItem); // true
```

Use `some()` to check whether at least one item meets a condition.

## 6. `every()`

**Purpose:** Checks whether all array elements satisfy a condition. Returns `true` or `false`.

**Syntax:**

```javascript
const result = array.every((element, index, array) => {
    return condition;
});
```

**Example:**

```javascript
const marks = [55, 68, 72, 81];

const allPassed = marks.every(mark => mark >= 40);

console.log(allPassed); // true
```

Use `every()` when every item must meet a condition.

## 7. Difference between `map()`, `filter()` and `reduce()`

| Method | Main purpose | What it returns | Example use |
|---|---|---|---|
| `map()` | Transform every element | A new array, usually with the same length | Convert prices to discounted prices |
| `filter()` | Select matching elements | A new array with matching elements | Get products currently in stock |
| `reduce()` | Accumulate or combine values | One accumulated result | Calculate a cart total |

Example using the same array:

```javascript
const numbers = [1, 2, 3, 4];

// Transform each value
const doubled = numbers.map(number => number * 2);
// [2, 4, 6, 8]

// Keep only values greater than 2
const aboveTwo = numbers.filter(number => number > 2);
// [3, 4]

// Add all values
const total = numbers.reduce((sum, number) => sum + number, 0);
// 10
```

## 8. Method chaining

**Purpose:** Chaining lets you call multiple array methods one after another. Each method's returned value becomes the input to the next method.

**Example:**

```javascript
const numbers = [1, 2, 3, 4, 5];

const result = numbers
    .filter(number => number > 2)
    .map(number => number * 2)
    .reduce((sum, number) => sum + number, 0);

console.log(result); // 24
```

**Dry run:**

1. `filter()` keeps `[3, 4, 5]`.
2. `map()` transforms it into `[6, 8, 10]`.
3. `reduce()` adds the values: `6 + 8 + 10 = 24`.

Chaining makes data-processing code concise. For readability, use line breaks when a chain has several steps.

## 9. Mistakes from today's assessment

### Mistake 1: Incorrect condition in `find()`

My original code:

```javascript
const firstProduct = products.find(product => product.name);
```

**Why it was incorrect:** Every product has a non-empty `name`, so the condition is truthy for the first product. The method therefore returns the first product, regardless of its category.

**Correct code:**

```javascript
const firstProduct = products.find(
    product => product.category === "Electronics"
);
```

This returns the first product whose category is `"Electronics"`.

### Improvement 2: Clear variable names

I used:

```javascript
const productStock = products.filter(product => product.stock > 0);
const diplay = products.filter(product => product.stock > 0)
                       .map(product => product.name);
```

Better names:

```javascript
const availableProducts = products.filter(product => product.stock > 0);

const display = products
    .filter(product => product.stock > 0)
    .map(product => product.name);
```

`availableProducts` describes the product objects stored in the array, and `display` fixes the spelling of `diplay`.

## 10. Practice reminder

- Use `map()` to transform.
- Use `filter()` to select all matching elements.
- Use `reduce()` to accumulate.
- Use `find()` to get the first matching element.
- Use `some()` to check whether at least one element matches.
- Use `every()` to check whether all elements match.
- Use chaining to combine operations clearly.

**Important:** `map()`, `filter()` and `reduce()` do not automatically change the original array. Avoid modifying the original array inside their callbacks unless that side effect is intentional.
