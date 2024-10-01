//program to Remove Duplicates and Maintain Order in an array?
function removeDuplicates(arr) {
    return [...new Set(arr)];
  }
  
  // Example usage:
  const originalArray = [1, 2, 2, 3, 4, 4, 5, 6, 6];
  const uniqueArray = removeDuplicates(originalArray);
  console.log(uniqueArray); 