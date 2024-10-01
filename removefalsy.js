//Remove falsy values in an array?
const originalArray = [0, 1, null, 2, undefined, 3, "", 4, NaN, 5];

const filteredArray = originalArray.filter(Boolean);

console.log(filteredArray);