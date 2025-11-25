const message = `
Today im learning JavaScript modern syntax.
What I will be learning from the  syntax:
- Template literals
- Arrow functions
- Array methods
`;
console.log(message);


function createCard(name, age) {
  return `
    <div class="card">
      <h2>${name}</h2>
      <p>Age: ${age}</p>
    </div>
  `;
}
console.log(createCard("Thina", 22));


const greet = (name) => `Hello, ${name}!`;
console.log(greet("Moolaman"));


const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(num => num * 2);
const even = numbers.filter(num => num % 2 === 0);
console.log("Doubled:", doubled);
console.log("Even numbers:", even);
