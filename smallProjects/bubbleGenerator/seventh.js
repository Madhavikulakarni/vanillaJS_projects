const body = document.querySelector("body");

console.log("JS working");

body.addEventListener("click", function (e) {

    console.log(e.clientX, e.clientY);

    const circle = document.createElement("div");

    circle.classList.add("circle");

    const colors = ["green", "pink", "yellow", "tomato", "purple", "red"];

    circle.style.backgroundColor =
      colors[Math.floor(Math.random() * colors.length)];

    circle.style.top = e.clientY + "px";
    circle.style.left = e.clientX + "px";

    body.append(circle);

    setTimeout(()=>{
        circle.remove()
    },500)
});