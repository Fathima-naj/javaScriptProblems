// Function to calculate simple interest

function interest(principal, time, rate){
    //calculate simple ineterst using the formula:
    let simpleInterest = (principal * time * rate)/100;

    // Print the result
    console.log("Simple Interest is: ", simpleInterest);
}

// Call the function with sample values
interest(1000, 2, 5); // Assuming rate is 5%


// Explanation:
// principal: The initial amount of money.
// rate: The annual interest rate (as a percentage).
// time: The time period for which the money is invested/borrowed (in years).
// The function returns the calculated simple interest based on the formula: 
//(principal * time * rate)/100;

///The Simple Interest for 2 years on a principal of 1000 Rupees 
// at an annual interest rate of 5% will be 100 Rupees.

//So, after 2 years, 
// you'll earn 100 Rupees as interest on the initial investment of 1000 Rupees.