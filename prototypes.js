function Person(name) {
  this.name = name;
}
Person.prototype.sayHi = function () {
  return `Hi ${this.name}`;
};

const p1 = new Person("Prapti");
console.log(p1.sayHi());
