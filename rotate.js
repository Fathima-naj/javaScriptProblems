//Rotate an array?
function rotateArray(arr) {
    arr.push(arr.shift());
    return arr;
  }
  
  const originalArray = [1, 2, 3, 4, 5];
  const rotatedArray = rotateArray(originalArray);
  console.log(rotatedArray);