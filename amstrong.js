// Program to checck an Armstrong number of three digits

let sum =0;
const number = 153

//Create a temporary variable
let temp = number;
while(temp > 0){
    //finding the one's didgit
    let remainder =  temp % 10;

    sum += remainder * remainder * remainder;

    //removing last digit from the number
    temp = parseInt(temp / 10); // convert float into integer
}
// Check the condition

if(sum==number){
    console.log(`${number} is an Armstrong number`);
}
else{
    console.log(`${number} is not an Armstrong number.`);
}