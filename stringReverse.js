// Reverse words in a sentence (not characters)
// Input:"hello world from js"
// Output:"js from world hello"

let str = "hello world from js";
let reversedStr = () => str.split(" ").reverse().join(" ");
console.log(reversedStr());
