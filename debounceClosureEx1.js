// Used for:
// Search input
// Resize events
// Logging systems
// Task: When the returned function is called multiple times:
// It should wait for delay ms
// If another call happens before that → reset the timer
// Only the last call should execute
// 🧠 Example
// const debounced = debounce(() => console.log("API call"), 1000);

// debounced();
// debounced();
// debounced();

// 👉 Output:

// API call   // only once, after 1 second

//Solution:
function debounce(fn, delay) {
  let timer;

  return function (...args) {
    console.log("👉 Function called");

    if (timer) {
      console.log("❌ Clearing previous timer");
    }

    clearTimeout(timer);

    timer = setTimeout(() => {
      console.log("✅ Executing function now");
      fn(...args);
    }, delay);

    console.log("⏳ New timer set\n");
  };
}

const debounced = debounce(() => console.log("API call"), 1000);
debounced();
debounced();
debounced();
