// Check if two strings are anagrams
// ("listen", "silent") → true
// ("hello", "world") → false

function isAnagram(str1, str2) {
  if (str1.length !== str2.length) return false;

  const obj = {};
  for (let char of str1) {
    obj[char] = (obj[char] || 0) + 1;
  }

  for (let char of str2) {
    if (!obj[char]) return false;
    obj[char]--;
  }

  return true;
}
const res = isAnagram("listen", "silent");
const res2 = isAnagram("hello", "world");
console.log(res, res2);
