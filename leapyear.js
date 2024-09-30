//Check leap year?
function isLeapYear(year) {
    if (year % 100 === 0) {
        return year % 400 === 0;
    }
    return year % 4 === 0;
}
console.log(isLeapYear(2020)); // true
console.log(isLeapYear(2019)); // false