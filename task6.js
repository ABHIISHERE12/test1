//it prints undefined as there is a reference error at 2nd line hence the lines after that do not run
//b throws an error as there is no value of b to be referenced and then shown hence throws and reference error, let shows a refernce error but var doesnt as it is hoisted
//2nd line

var a = 10;
var b = 20;
console.log(a);
console.log(b);
function test() {
  var c = 30;
  console.log(c);
}
test();
