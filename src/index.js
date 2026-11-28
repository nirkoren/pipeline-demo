function greet(name) {
  return `Hello, ${name}!`;
}

const message = greet("World");
console.log(message);

module.exports = { greet };
