#Live link: https://aesthetic-pudding-0d6a7c.netlify.app/#


1) What is the difference between var, let, and const?
> 'var' is the kind of loose and unpredictable.
> 'let' is flexible, usefull for things thats changes.
> 'const' changes is not possible.

2) What is the difference between map(), forEach(), and filter()?

> 'forEach()' just does something for each item (like logging).

> 'map()' transforms each item and gives you a new array.

> 'filter()" picks only the items that match a condition.

3) What are arrow functions in ES6?
> Instead of writing:
 
 function greet(name) {
  return "Hi " + name;
}

we can write : const greet = name => `Hi ${name}`;

4) How does destructuring assignment work in ES6?
> const person = { name: "Fuad", age: 25 };
const { name, age } = person;

5) Explain template literals in ES6. How are they different from string concatenation?
> Template literals let us write strings using backticks and drop in variables with ${}

Ex: 'Hello, ${name}!'

