//Calculates the average value of the square number in an array

let nums = [25,45, 55,77,88,99];

//squaring nums arrays values
const square = nums.map(num => num*num);
console.log(square);


//finding average of square numbers

let average = square.reduce((acc,cur) => acc + cur, 0)/nums.length;
console.log(average);

