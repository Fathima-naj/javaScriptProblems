//// Convert first letter of word to uppercase

//today is thursday
//Today Is Thursday

let a='today is thursday';

//Convert first letter of each word to uppercase
let a1 = a.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');

console.log(a1);  