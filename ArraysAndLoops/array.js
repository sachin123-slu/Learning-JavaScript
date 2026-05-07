let fruits=["apple","banana","cherry"];
console.log(fruits);
console.log(fruits[0]);
console.log(fruits.length);
//Array methods
//push() add element in last
fruits.push("orange");
console.log(fruits);
//pop() last element remove
fruits.pop();
console.log(fruits);
//unshift() add element at starting
fruits.unshift("mango");
console.log(fruits);
//shift() remove  element at first
fruits.shift();
console.log(fruits);
//Array.isArray to check it is array or not
console.log(Array.isArray(fruits));
//map() evaluate each element of array
let num=[1,2,3,4];
let sqr=num.map(num=>num*2);
console.log(sqr);
//filter() check the condition
let items=[2,3,4,5,6,7];
let even=items.filter(n=>n%2===0);
console.log(even);
//splice() add or remove element
let arr=[3,5,7,6]
console.log(arr.splice(1,1));