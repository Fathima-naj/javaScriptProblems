//program to Find Missing Number in an array?
function findMissingNumber(arr) {
    // Calculate the sum of the array
    const sum = arr.reduce((a, b) => a + b, 0);
  
    // Calculate the expected sum using the formula
    const n = arr.length + 1; // +1 because one number is missing
    const a1 = arr[0];
    const an = arr[arr.length - 1];
    const expectedSum = n * (a1 + an) / 2;
  
    // Find the missing number
    const missingNumber = expectedSum - sum;
  
    return missingNumber;
  }
  
  // Test the function
  const arr = [1, 2, 3, 5, 6];
  console.log(findMissingNumber(arr));