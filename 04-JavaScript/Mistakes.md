## Student Marks Calculator

### Mistake 1: Hardcoded divisor
Incorrect:
```javascript
let average = total / 3;
```

Better:
```javascript
let average = total / marks.length;
```

Reason: The code should work even if the number
of subjects changes.

### Improvement 2: Boolean expressions

Instead of unnecessary if-else statements:
```javascript
const passed = average >= 40;
```