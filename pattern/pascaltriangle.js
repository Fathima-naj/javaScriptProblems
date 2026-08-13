///PascalTriangle

let pascalTriangle = (rows) => {

    for (let i = 0; i < rows; i++) {
        let str = '';
        let number = 1;

        //Add the white space to the left
        for (let k = 1; k <= (rows - i); k++) {
            str += '';
        }
        //add the numbers sequence for each row
        for (let j = 0; j <= i; j++) {
            str += number + ' ';

            //Formula to calculate the pascal triangle
            number = number * (i - j) / (j + 1);
        }
        //Add the white space to the right
        for (let k = i + 1; k <= rows; k++) {
            str += '';
        }
        //Print the pattern for each row
        console.log(str);

    }
}
console.log(pascalTriangle(10))








//or 


function pascalTriangleSimplePrint(numRows) {
    const triangle = pascalTriangleSimple(numRows); // Use the simple function from before
  
    for (let row of triangle) {
      console.log(row.join(" ")); // Print each row with spaces between elements
    }
  }
  
  function pascalTriangleSimple(numRows) {
    const triangle = [];
    for (let i = 0; i < numRows; i++) {
      const row = [];
      for (let j = 0; j <= i; j++) {
        if (j === 0 || j === i) {
          row.push(1);
        } else {
          row.push(triangle[i - 1][j - 1] + triangle[i - 1][j]);
        }
      }
      triangle.push(row);
    }
    return triangle;
  }
  
  pascalTriangleSimplePrint(5);




 
