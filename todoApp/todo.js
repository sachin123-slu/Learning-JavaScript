let toDoList = [{item:""
  ,dueDate:""}];
displayItems();

function addToDo(){
  let inputElement = document.querySelector("#toDoInput");
  let dateElement = document.querySelector("#toDoDate");
  let todoItem = inputElement.value;
  let toDoDate=dateElement.value;
  toDoList.push({item:todoItem,dueDate:toDoDate});
  inputElement.value = '';
  dateElement.value='';
  displayItems();
}

function displayItems(){
  let containerElement = document.querySelector(".todoContainer");
  let newHtml = "";
  for(let i=0; i<toDoList.length; i++){
    let{item ,dueDate}=toDoList[i];
    newHtml += `
      <span>${item}</span>
      <span>${dueDate}</span>
      <button class="buttonDelete" onclick="toDoList.splice(${i},1);displayItems();">Delete</button>
    `;
  }
  containerElement.innerHTML = newHtml;
}

