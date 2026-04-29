//First non-repeating character
// Input:"aabbcdd"
// Output:"c"
const firstNonRepeatedChar = (input) => {
  let obj = {};
  for (let char of input) {
    obj[char] = (obj[char] || 0) + 1;
  }
  console.log(obj);
  const result = Object.keys(obj).find((key) => obj[key] === 1);

  return ("First non repeated char:", result);
};
console.log(firstNonRepeatedChar("aabbcdde"));

const allNonRepeatedChar = (input) => {
  let obj = {};
  for (let char of input) {
    obj[char] = (obj[char] || 0) + 1;
  }
  console.log(obj);
  const results = Object.keys(obj).filter((key) => obj[key] === 1);
  return ("All non repetaed char: ", results);
};
console.log(allNonRepeatedChar("aabbcdde"));
