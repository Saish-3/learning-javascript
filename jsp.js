// const sum = (a,b) =>  a+b;
// console.log(sum(5,5))
function countVowels() {
    let sumv = 0;
    let inp = prompt("Enter a word").toLowerCase();

    for (let i = 0; i < inp.length; i++) {
        if (
            inp[i] === "a" ||
            inp[i] === "e" ||
            inp[i] === "i" ||
            inp[i] === "o" ||
            inp[i] === "u"
        ) {
            sumv++;
        }
    }

    console.log(sumv);
}

// function call
countVowels();