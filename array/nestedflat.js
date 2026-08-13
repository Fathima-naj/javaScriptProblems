//Program to flatten nested array?

const nestedArray = [1, 2, [3, 4, [5, 6]], 7, 8, [9, 10]];

const flattenedArray = nestedArray.flat(Infinity);

console.log(flattenedArray); 