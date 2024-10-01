//Gmail validation

function gmail(gmail){
    return gmail.endsWith("@gmail.com")? "valid gmail" : "try again"
}

console.log(gmail("apple"))



////Another method
function isGmail(email){
    const re = /^[^\s@]+@gmail\.com$/;
    return re.test(email);
}

console.log(isGmail("apple")); //false
console.log(isGmail("john.doe@gmail.com")); //true