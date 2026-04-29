// ❓ Question
// function createCounter() {
//   // ???
// }

// 👉 Should return:

// const counter = createCounter();
// counter(); // 1
// counter(); // 2
// counter(); // 3

function createCounter() {
  let counter = 0;

  return function () {
    counter++;
    console.log(counter);
    return counter;
  };
}
const counter = createCounter();
counter(); // 1
counter(); // 2
counter(); // 3
