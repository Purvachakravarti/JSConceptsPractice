// i)Flatten deeply nested array (with flat)
const arr = [1, [2, [3, [4]]]];
const flattenWithFlat = (arr) => arr.flat(Infinity);
console.log(flattenWithFlat(arr));

// ii) Flatten deeply nested array (no .flat())
// 🔥 recursion
// [1, [2, [3, [4]]]]
const flatten = (arr) => {
  return arr.reduce((acc, val) => {
    if (Array.isArray(val)) {
      return acc.concat(flatten(val)); // 🔥 recursion
    }
    return acc.concat(val);
  }, []);
};
console.log(flatten(arr));

//iii)Flatten deeply nested array (without flat and without recursion)
// 🔥 stack
const flattenWithoutRecursion = (arr) => {
  const stack = [...arr];
  const result = [];

  while (stack.length) {
    const val = stack.pop();

    if (Array.isArray(val)) {
      stack.push(...val);
    } else {
      result.push(val);
    }
  }
  return result.reverse();
};
console.log(flattenWithoutRecursion(arr));
