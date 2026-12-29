# Adding and removing elements
```Method	Operation
push()	Add at the end
pop()	Remove from the end
unshift()	Add at the beginning
shift()	Remove from the beginning
```
# Searching elements
``` 
indexOf()
Returns the index of the first matching element.
const nums = [10, 20, 30, 20];

console.log(nums.indexOf(20)); // 1
console.log(nums.indexOf(50)); // -1

lastIndexOf()
Returns the index of the last matching element.
console.log(nums.lastIndexOf(20)); // 3

includes()
Checks whether an element exists.
console.log(nums.includes(30)); // true
console.log(nums.includes(90)); // false

Real-world example:
const permissions = ["read", "write", "delete"];

if (permissions.includes("write")) {
    console.log("Access granted");
}```

# JavaScript Arrays

## Basics
- Arrays are dynamic and zero-indexed.
- const arrays can be modified but not reassigned.

## Insertion and Deletion
- push(): Add at end.
- pop(): Remove from end.
- unshift(): Add at beginning.
- shift(): Remove from beginning.

## Searching
- indexOf(): First matching index or -1.
- includes(): Returns true or false.
- lastIndexOf(): Last matching index.

## slice vs splice
- slice(): Extracts without modifying original.
- splice(): Inserts, removes or replaces elements.

## Array References
const b = a;
Both variables refer to the same array.

## Copying
const b = [...a]; // Shallow copy
const c = structuredClone(a); // Deep copy
// For supported data types.

## Numerical Sorting
```javascript
arr.sort((a, b) => a - b);
```

## Important Rules
- Check indexOf() for -1 before deleting.
- Remember which methods mutate arrays.
- Default sort compares string representations.
- Shallow copies share nested object references.

## My Mistakes
(To be filled after assessment.)

## Practical Project
Task Management System