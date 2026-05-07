let str="sachin";//Initialize string
console.log(str.length);//To check length of string
console.log(str.toUpperCase());//for uppercase
console.log(str.toLowerCase());//for lowerCase
let word="sachin sluriya ";//Intialize another string
console.log(word.trimEnd());//it removes spacing from  end
console.log(word.trimStart());//it removes spacing from starting
console.log(word.trim());//removes extra spaces from start and end
console.log(word.indexOf("s"));//provide index of word
console.log(word.lastIndexOf("s"));//it checks the last index of character
console.log(word.includes('s'));//it checks character present in the word if yes return true
console.log(word.slice(2,5));//take part of the string
console.log(word.substring(2,6));//same as the slice but don't allow negative value
console.log(word.replace("sachin sluriya","kumar sachin"));//replae the first occurence
console.log(word.replaceAll("sachin sluriya","Javascript"));//replaces all the matches
console.log(word.split(""));//converts string into array
console.log(word.split("").join(""));//used to join the array
console.log(word.charAt("3"));//provides specific character at index
console.log(word.startsWith("sa"));//return true if string starts with sa
console.log(word.endsWith("hi"));//return true if string ends with hi
console.log(word.repeat("3"));//repeat the string as we pass value 


