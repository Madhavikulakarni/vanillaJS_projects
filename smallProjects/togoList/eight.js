const allTasks = document.querySelector(".allTasks");
const form = document.querySelector("form");
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const text = document.querySelector("input").value;
  if (text.trim() == "") return;
  console.log(text);

  const parent = document.createElement("div");
  parent.style.backgroundColor = "tomato";
     parent.style.padding = "1rem";
  

  const span = document.createElement("span");
  span.textContent = text;

 

  const doneButton = document.createElement("button");
  doneButton.textContent = "Done";
  doneButton.style.marginLeft = ".5rem";

  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Delete";
  doneButton.style.marginRight = ".5rem";

  parent.append(span, doneButton, deleteButton);

  allTasks.append(parent);

  deleteButton.addEventListener("click", (e) => {
    parent.remove();
  });

//   const doneParent = document.createElement(".doneParent");
  doneButton.addEventListener("click", (e) => {
    console.log(text)
    span.style.color='grey'
    span.style.textDecoration="line-through"
  });
  form.reset()
});
