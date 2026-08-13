// print all vowels in a sentence using includes

str ="hai HELLO"

vowels = ['a','e','i','o','u','A','E','I','O','U']

console.log(Array.from(str).filter(e=>vowels.includes(e)).forEach((e)=>{
    console.log("vowels are",e)
}))






/// Array.from(str) = ['h', 'a', 'i', ' ', 'H', 'E', 'L', 'L', 'O']

// string to array conversion is done using Array.from() method.



