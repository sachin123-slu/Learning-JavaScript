// A method for array iteraton,often preferred for redability
//using return is similar to  continue in traditional loops
//when you need to perform an action on each array element and don't need to break early than use foreach loop
let arr=[1,2,3,5];
for(let i=0;i<arr.length;i++){
  console.log(arr[i]);
}

arr.forEach((num)=>console.log(num));

function search(arr,num){
  for(let i=0;i<arr.length;i++){
    if(arr[i]===num){
      console.log(`element found at:${i}`);
      return;
    }
  }
  console.log('element was not found')
}
search(arr,8);