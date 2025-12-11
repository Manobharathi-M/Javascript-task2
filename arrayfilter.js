const numbers = [1, 2, 3, 4, 5, 6];
const doubledNumbers = numbers.map(function(num) {
  return num * 2;   
});
const evenNumbers = numbers.filter(function(num) {
  return num % 2 === 0;  
});
console.log("Original numbers:", numbers);
console.log("Doubled numbers:", doubledNumbers);
console.log("Even numbers:", evenNumbers);
