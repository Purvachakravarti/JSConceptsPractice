// Throttle (sibling question)
// What throttle should do

// 👉 First call → execute immediately
// 👉 Ignore calls during delay
// 👉 After delay → allow next execution
// Question ❓
// function throttle(fn, delay)
// 👉 Behavior:
// Executes at most once per delay
// Does NOT cancel like debounce
function throttle(fn, delay) {
  let lastCall = 0;
  return function (...args) {
    const now = Date.now();
    if (now - lastCall >= delay) {
      lastCall = now;
      fn.apply(this, args);
    }
  };
}
const throttled = throttle(() => console.log("🔥 called"), 1000);

throttled(); // runs immediately
throttled(); // ignored
throttled(); // ignored
