// Function to calculate simple interest

function interest(principal, time, rate){
    //calculate simple ineterst using the formula:
    let simpleInterest = (principal * time * rate)/100;

    // Print the result
    console.log("Simple Interest is: ", simpleInterest);
}

// Call the function with sample values
interest(1000, 2000, 5); // Assuming rate is 5%