function plaindrome(str){
  str=str.toLowerCase();
  let res=str.split("").reverse().join("");
  return str===res;
}
console.log(plaindrome("sachin"));
console.log(plaindrome("nitin"));