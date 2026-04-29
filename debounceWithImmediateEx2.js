// Debounce with Immediate Execution (VERY IMPORTANT)
// ❓ Question
// Modify debounce to support:
// debounce(fn, delay, immediate)
// 👉 If immediate = true:
// Run immediately on first call
// Then ignore calls during delay

function debounce(fn, delay, immediate) {
  let timer;

  return function (...args) {
    const callNow = immediate && !timer;

    clearTimeout(timer);

    timer = setTimeout(() => {
      timer = null; // reset after delay

      if (!immediate) {
        fn.apply(this, args);
      }
    }, delay);

    if (callNow) {
      fn.apply(this, args);
    }
  };
}
