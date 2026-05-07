str="banana"
let count=0;
for(i=0;i<str.length;i++){
  count+=(str[i]==='a');
}
console.log(count);