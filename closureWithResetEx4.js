// Closure with Reset (VERY common)
// Question❓
// function createCounter() {
//   // return { increment, reset }
// }

// 👉 Usage:
// const c = createCounter();
// c.increment(); // 1
// c.increment(); // 2
// c.reset();
// c.increment(); // 1

function createCounter() {
  let count = 0;

  return {
    increment: () => {
      ++count;
      console.log(count);
      return count;
    },
    reset: () => {
      console.log("before: ", count);
      count = 0;
      console.log("after: ", count);
    },
  };
}

const c = createCounter();
c.increment(); // 1
c.increment(); // 2
c.reset();
c.increment(); // 1
