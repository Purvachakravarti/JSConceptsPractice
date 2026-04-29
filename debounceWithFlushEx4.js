// Debounce with Flush Method
// Question❓
// const debounced = debounce(fn, 1000);
// debounced();
// debounced.flush(); // immediately execute pending function

// 👉 Flush = run immediately

function debounce(fn, delay) {
  let timer;

  function debounced(...args) {
    clearTimeout(timer);

    timer = setTimeout(() => {
      fn.apply(this, args);
      timer = null;
    }, delay);
  }

  debounced.flush = function (...args) {
    if (timer) {
      clearTimeout(timer);
      timer = null;
      console.log("Flushed: Immediate execution started");
      fn.apply(this, args);
    }
  };

  return debounced;
}
const debounced = debounce(() => {
  console.log("Execution started after delay");
}, 1000);
debounced();
debounced.flush();
