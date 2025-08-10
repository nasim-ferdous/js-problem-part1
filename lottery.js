const participants = ["Alice", "Bob", "Charles", "Diana", "Eve"];
const randomIndex = Math.floor(Math.random() * participants.length);
const winner = participants[randomIndex];
console.log(`The winner is: ${winner}`);
