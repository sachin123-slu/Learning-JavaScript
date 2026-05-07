let str="I Love Javascript Programming";
let words=str.split(" ");
let maxLen = Math.max(...str.split(" ").map(word => word.length));
let result = words.filter(word => word.length === maxLen);
console.log(result);
