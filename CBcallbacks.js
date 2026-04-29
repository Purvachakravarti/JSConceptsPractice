function greet(name, callback) {
  console.log(`Say Hi ${name}`);
  callback();
}
function sayBye() {
  console.log("I am a callback function. Goodbye! ");
}
greet("Prapti", sayBye);
