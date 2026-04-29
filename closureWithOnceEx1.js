// once() — Run a function only once - use Closure here
function once(fn) {
  let called = false;
  let result;
  return function (...args) {
    if (!called) {
      called = true;
      result = fn(...args);
    }
    return result;
  };
}

const init = once(() => {
  console.log("Initialized");
  return 42;
});

console.log(init());
console.log(init());
console.log(init());
console.log(init());

console.log(init());
//with async
function once(fn) {
  let called = false;
  let result;

  return async function (...args) {
    if (!called) {
      called = true;
      try {
        result = await fn.apply(this, args);
      } catch (err) {
        called = false; // allow retry
        throw err;
      }
    }
    return result;
  };
}
