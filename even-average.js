function evenAverage(numbers) {
  let evens = [];
  for (const number of numbers) {
    if (number % 2 === 0) {
      evens.push(number);
    }
  }
  console.log(evens);

  let sum = 0;
  for (const number of evens) {
    sum = sum + number;
  }
  let count = evens.length;
  console.log(count);

  const avg = sum / count;
  return avg;
}

const numbers = [33, 22, 55, 44, 66, 77];
const average = evenAverage(numbers);
console.log(average);
