/**
 * 1: simple logic: [ But not hundred percent correct]
 * If a year is divisible by 4 then it is leap year
 *
 */
function leapYear(year) {
  if (year % 4 === 0) {
    return true;
  } else {
    return false;
  }
}
const lipi = leapYear(2055);
// console.log(lipi);

/**
 * Main logic
 * 1: if year is not divisible by 100 & year is divisible by 4 then
 * it is Leap  Year.
 * 2: If year is divisible by 100 & 400 then it is leap year
 * 3: Else it is not a leap year
 *
 */
function leapYear2(year) {
  if (year % 100 !== 0 && year % 4 === 0) {
    return true;
  } else if (year % 100 === 0 && year % 400 === 0) {
    // ey ongsho k shudhu  (year % 400 ===0) etotuku logic dileu hobe
    return true;
  } else {
    return false;
  }
}
const isleap = leapYear2(2100);
const isleap2 = leapYear2(2400);
const isleap3 = leapYear2(1900);
const isleap4 = leapYear2(2052);
console.log(isleap, isleap2, isleap3, isleap4);
