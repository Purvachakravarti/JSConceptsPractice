// Memoization (closure + caching)
// Question❓
// function memoize(fn)
// 👉 Cache results:
// const add = memoize((a, b) => a + b);
// add(1,2); // calculates
// add(1,2); // cached

function memoize(fn) {
  const cache = new Map();

  return async function (...args) {
    const key = JSON.stringify(args);

    if (cache.has(key)) {
      console.log("Taking from cache", cache.get(key));
      return cache.get(key);
    }
    try {
      const res = await fn.apply(this, args);
      cache.set(key, res);
      console.log("1st time added in cache", res);
      return res;
    } catch (err) {
      console.log("ERROR", err);
      cache.delete(key);
      throw err;
    }
  };
}
const add = memoize((a, b) => a + b);
(async () => {
  await add(1, 2); // fills cache
  await add(1, 2); // now uses cache
})();
