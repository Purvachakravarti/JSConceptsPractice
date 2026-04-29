function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => {
      fn.apply(this, args);
      timer = null;
    }, delay);
  };
}

const searchAPI = (query) => {
  console.log("🔍 Fetching for:", query);
};

const debounceSearch = debounce(searchAPI, 500);

debounceSearch("a");
debounceSearch("ab");
debounceSearch("abc");
