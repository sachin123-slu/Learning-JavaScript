let printGreet=()=>console.log("hello");
let runTwice=inputFunction=>{
  inputFunction();
  inputFunction();
};
runTwice(printGreet);