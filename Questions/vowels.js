let string="What is your name";
let vowel="AEIOUaeiou";
let count=0;
for(let v of vowel){
  for(let i=0;i<string.length;i++)
    count+=(v===string[i]);
  }
console.log(count); 