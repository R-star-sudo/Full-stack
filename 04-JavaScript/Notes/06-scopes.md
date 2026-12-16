# Scope, Hoisting and Execution Context

## Scope
Determines where variables can be accessed.

- Global scope: Accessible across enclosing script.
- Function scope: Local to a function.
- Block scope: Local to a block.
- Lexical scope: Determined by code nesting.

## Variable Shadowing
An inner variable hides an outer variable
with the same name.

## Hoisting
Declarations are prepared before execution.

- var: Initially undefined.
- let/const: Inaccessible before initialization.
- Function declaration: Available before its line.

## TDZ
Period before initialization when a let or
const binding cannot be accessed.

## Execution Context
Manages variables and execution of code.

## Call Stack
LIFO structure managing function calls.
Function call: Push.
Function completion: Pop.

## Best Practices
- Prefer const and let.
- Avoid unnecessary global variables.
- Initialize variables before using them.
- Avoid accidental variable shadowing.

## My Mistakes
(To be filled after assessment.)