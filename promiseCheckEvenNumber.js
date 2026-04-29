let checkEven = new Promise((resolve, reject) => {
  let number = 5;
  if (number % 2 === 0) resolve("Operation success");
  else reject("Operation failed");
});

checkEven.then((msg) => console.log(msg)).catch((err) => console.log(err));
