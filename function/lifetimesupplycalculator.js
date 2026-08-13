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

// You will need 2,77400 lays
//to last until 100 years and total amount 27,74000


// //For calculatesupply(24, 10):

// lays per day = 10
// years left to live = 100 - 24 = 76
// lays per year = 10 * 365 = 3650
// total lays needed = 3650 * 76 = 2,77400
// total amount needed = 277400 * 10 = 27,74000


















