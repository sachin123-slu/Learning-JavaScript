function example(name,callback){
  callback();
  console.log(name);
}


function sayHello(){
  console.log("Are You Ok!")
}
example("Sahil",sayHello);