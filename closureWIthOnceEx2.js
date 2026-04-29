// Once (you already did—but twist)
// ❓ Question

// Modify once so that:

// It resets if function throws error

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

const init = once(() => {
  console.log("Initialized");
  return 42;
});

console.log(init());
console.log(init());
console.log(init());
