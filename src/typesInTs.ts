let drink = "water";
console.log(drink);
let cups = Math.random() > 0.5 ? 10 : 5;
console.log(cups);
let glass = Math.random() > 50 ? "water" : "juice";
console.log(glass);
//type annotation
// dev defines the type of the variable
let teaFlavour: string = "green";
console.log(teaFlavour);
teaFlavour = "black";
console.log(teaFlavour);
//type inference
// compiler defines the type of the variable based on the assigned value
let coffeeFlavour = "black";
console.log(coffeeFlavour);
let isHot = true;
console.log(isHot);
let temperature = 80;
console.log(temperature);