//Check if an element exists in an array

var army=[10,14,7,3,5];

if(army.indexOf(7) !== -1)         // 2 ! == -1 
                                //If an element is not found in an array, 
                                // indexOf() will return -1.
{
    console.log("Yes, the value exists!")
}
else{
    console.log("No, the value is absent.")
}