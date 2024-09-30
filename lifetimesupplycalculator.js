///The Lifetime Supply Calculator

// Ever wonder how much a "lifetime supply" of your favorite snack is? Wonder no more!

// Write a function named calculateSupply that:
// takes 2 arguments: age, amount per day.
// calculates the amount consumed for rest of the life (based on a constant max age).
//  outputs the result to the screen like so: 
//"You will need NN to last you until the ripe old age of X"
// Call that function three times, passing in different values each time.
// Bonus: Accept floating point values for amount per day,
// and round the result to a round number.

function calculatesupply(age, lays){
    maxage = 100;
    totalneeded = (lays * 365) * (maxage - age);
    totalamount = totalneeded * 10;
    console.log(`you will need ${totalneeded} lays
        to last until ${maxage} years and total amount ${totalamount}`)
}
console.log(calculatesupply(24, 10))

// tou will need 277400 lays
//to last until 100 years and total amount 277400
