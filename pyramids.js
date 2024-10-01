//pyramid

const n = 5;
let str = '';

for (let i = 1; i <= n; i++) {
    let row = '';
    for (let j = 1; j <= n - i; j++) {
        row += ' ';
    }
    for (let j = 1; j <= 2 * i - 1; j++) {
        row += '*';
    }
    str += row + '\n';
}

console.log(str);


//Inverted Pyramid Pattern Program


const n1 = 5;
let str1 = '';

for (let i = n1; i >= 1; i--) {
    let row = '';
    for (let j = 1; j <= n1 - i; j++) {
        row += ' ';
    }
    for (let j = 1; j <= 2 * i - 1; j++) {
        row += '*';
    }
    str1 += row + '\n';
}

console.log(str1);

//Hollow Pyramid Pattern Program

const n2 = 5;
let str2 = '';

for (let i = 1; i <= n2; i++) {
    let row = '';
    for (let j = 1; j <= n2 - i; j++) {
        row += ' ';
    }
    for (let j = 1; j <= 2 * i - 1; j++) {
        if (j === 1 || j === 2 * i - 1 || i === n2) {
            row += '*';
        } else {
            row += ' ';
        }
    }
    str2 += row + '\n';
}

console.log(str2);


// Inverted Hollow Pyramid Pattern Program


const n3 = 5;
let str3 = '';

for (let i = n3; i >= 1; i--) {
    let row = '';
    for (let j = 1; j <= n3 - i; j++) {
        row += ' ';
    }
    for (let j = 1; j <= 2 * i - 1; j++) {
        if (j === 1 || j === 2 * i - 1 || i === n3) {
            row += '*';
        } else {
            row += ' ';
        }
    }
    str3 += row + '\n';
}

console.log(str3)