function bankAccount(initialBal) {
  let balance = initialBal;
  return {
    deposit(amt) {
      if (amt > 0) balance += amt;
      console.log("deposit:", balance);
      return balance;
    },
    withdraw(amt) {
      if (amt <= balance) balance -= amt;
      console.log("Withdraw:", balance);
      return balance;
    },
    getBalance() {
      console.log("getbalance:", balance);
      return balance;
    },
  };
}
const acc = bankAccount(100);

acc.deposit(50); // 150
acc.withdraw(30); // 120
acc.getBalance(); // 120
