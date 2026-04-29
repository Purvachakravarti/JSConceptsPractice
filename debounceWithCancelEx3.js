// Debounce with Cancel Method
// Question❓
// const debounced = debounce(fn, 1000);
// debounced();
// debounced.cancel(); // cancels pending execution

// 👉 You must:
// attach .cancel() method
function debounce(fn, delay) {
  let timer;
  function debounced(...args) {
    clearTimeout(timer);
    timer = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  }
  debounced.cancel = () => {
    clearTimeout(timer);
    timer = null;
    console.log("Timer cancelled");
  };
  return debounced;
}
const debounced = debounce(() => {
  console.log("🔥 API call executed");
}, 1000);

debounced(); // scheduled
setTimeout(() => {
  debounced.cancel(); // cancels before execution
}, 500);
