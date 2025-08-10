/***
 * function takes an array as parameter
 * Give me the odd numbers average
 *
 */

/*
 * Put Odd numbers in an array
 */

function oddAverage(numbers) {
  let odds = [];
  for (const number of numbers) {
    if (number % 2 === 1) {
      odds.push(number);
    }
  }
  let sum = 0;
  for (const number of odds) {
    sum = sum + number;
  }
  let count = odds.length;
  console.log(count);

  const avg = sum / count;
  return avg;
}

const numbers = [33, 22, 55, 44, 66, 77];
const average = oddAverage(numbers);
console.log(average);
