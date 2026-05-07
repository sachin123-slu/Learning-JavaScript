let str="javascript";
let vowels="AEIOU";
let count=0;
str=str.toUpperCase();
for(let ch of str){
  if(vowels.includes(ch)){
    count++;
  }
}
console.log(count);