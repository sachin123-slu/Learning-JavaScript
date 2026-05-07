let str="javffffscript";
let freq=[];
let max="";
let c=0;
for(let ch of str) {
  freq[ch]=(freq[ch]||0)+1;
}
for(let ch in freq) {
  if(freq[ch]>c){
    c=freq[ch]; max=ch;
  }
}
console.log(max)