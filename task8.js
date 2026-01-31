sayHello();
function sayHello() {
  console.log("Hello");
}
sayHi();
var sayHi = function () {
  console.log("Hi");
};
//hello will be printed as functions are hoisted fully
//sayhi() would not work as it is a function assigned to a var , even though it is hoisted before declaration but cannot be called
