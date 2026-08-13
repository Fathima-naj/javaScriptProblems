// LCM (Least Common Multiple)
// Definition:
// The LCM of two or more numbers is the smallest number that is a multiple of all of them.

// Example:
// LCM of 12 and 18 is 36, because:

// Multiples of 12: 12, 24, 36, 48, …

// Multiples of 18: 18, 36, 54, 72, …
// Common multiples: 36, 72, …
// LCM = 36


// Find Least Common Multiple (LCM)
//The goal of the code is to find the Least Common Multiple (LCM) of two numbers
//  using the Greatest Common Divisor (GCD).

const gcd = (a, b) => {
    if (!b) {
        return a;
    }
    return gcd(b, a % b);
};

const lcm = (a, b) => {
    return (a * b) / gcd(a, b);
};

console.log(lcm(4, 5));  // Output: 20   
console.log(lcm(8, 15)); // Output: 120




// ///1. Finding the Greatest Common Divisor (GCD)
// The function gcd(a, b) 
// calculates the greatest common divisor of two numbers 
// using recursion and the Euclidean algorithm.
//The Euclidean algorithm is a method for finding the greatest common divisor (GCD) of two integers

// gcd(8, 12)
// gcd(12, 8) → gcd(8, 4) → gcd(4, 0) → returns 4
// gcd(15, 20)
// gcd(20, 15) → gcd(15, 5) → gcd(5, 0) → returns 5



// 2. Finding the Least Common Multiple (LCM)
// The function lcm(a, b) uses the formula:

// LCM(a, b) = (a * b) / GCD(a, b)




// Example 1: LCM of 4 and 5


// console.log(lcm(4, 5));
// gcd(4,5) = 1
// lcm(4,5) = (4 × 5) / 1 = 20
// ✅ Output → 20



// Example 2: LCM of 8 and 15

// console.log(lcm(8, 15));
// gcd(8, 15) = 1
// lcm(8, 15) = (8 × 15) / 1 = 120
// ✅ Output → 120



// Key Concepts Used
// Euclidean Algorithm → Used to compute gcd(a, b).
// Recursion → The gcd function calls itself until b becomes 0.
// Mathematical Formula for LCM → (a * b) / gcd(a, b)