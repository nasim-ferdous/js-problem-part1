// 12 inch = 1 feet
function inchToFeet(inch) {
  const feet = inch / 12;
  return feet;
}
const shuvoFeet = 75;
// const result = inchtoFeet(shuvoFeet);
// console.log(result)

// koto feet koto inch evabe korle
function inchToFeet2(inch) {
  const feet = inch / 12;
  const intFeet = parseInt(feet);
  const inchRemaining = inch % 12;
  const result = intFeet + " feet " + inchRemaining + "inch";
  return result;
}
const shuvoFeet2 = 70;
const result = inchToFeet2(shuvoFeet2);
console.log(result);

function mileToKIlo(mile) {
  const kilo = mile * 1.609344;
  return kilo;
}
console.log(mileToKIlo(2));

function kiloToMile(kilo) {
  const mile = kilo * 0.6213711922;
  return mile;
}
console.log(kiloToMile(5));
