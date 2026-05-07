// for(let num=1;num<=10;num++){
//   console.log(num);
// }

let num=[4,56,32,44,-45,-54];
for(let i=0;i<num.length;i++){
  console.log(num[i]);
}
//Accumulator Pattern
//A pattern to accumulate value through looping
//Common Scenarios; sum of all number in arrays,create modified copy of an array

let arr=[3,4,5,6];
let sum=0;
for(let i=0;i<arr.length;i++){
  sum+=arr[i];
}
console.log(`The sum of arr is ${sum}`);

let n=[2,3,4,5];
let square=[];
for(let i=0;i<n.length;i++){
  square.push(n[i]*n[i]);
}
console.log(square);