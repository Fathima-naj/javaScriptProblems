array = [1,2,3,4,5,6,7,8,9,10]

//filter //map //reduce


// array of odd
var fil = array.filter(num => num %2 != 0)
console.log(fil)

// array of numbers divisible by 2 or 5
var fil = array.filter(num => num%2 == 0 || num % 5 == 0)
console.log(fil)


//array of numbers divisible by 3 and then squared those nuumbers
var fil = array.filter(num => num % 3 == 0)
console.log(fil)

var mapping = fil.map(num => num ** 2)
console.log(mapping)







//the sum of the following n square the numbers divisible by 5

//sum
let sum = array.reduce(function (a,b) {
    return a + b
}, 0)

console.log(sum)


//div by 5 and square
var ok = array.filter(num => num % 5 ==0)
console.log(ok)

var mapp = ok.map(num => num **2)
console.log(mapp)