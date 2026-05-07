let str="ABC123DEF654";
let res="";
for(let ch of str){
  if(ch>="0"&&ch<="9"){
    res+=ch
  }
}
console.log(res)
