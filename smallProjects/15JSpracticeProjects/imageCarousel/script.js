// imges = [];
const rightbtn = document.querySelector("#right-btn");
const leftbtn = document.querySelector("#left-btn");
const carouselImg = document.querySelector(".carousel img");

const dots = document.querySelectorAll(".dot");

let index = 0;
let data = [];
console.log("clicked");
async function fetchData() {
  try {
    const response = await fetch(
      "https://picsum.photos/v2/list?page=2&limit=10"
    );
    if (!response.ok) throw new Error("Network error");
    data = await response.json();
    // const random=Math.floor(Math.random()*(data.length))
    carouselImg.src = data[index].download_url;
  } catch (error) {
    console.log("Error : ", error);
  }
}
fetchData();
rightbtn.addEventListener("click", () => {
  if (index < data.length - 1) {
    index++;
  } else {
    index = 0;
  }
  //   console.log(data)
  carouselImg.src = data[index].download_url;
});
leftbtn.addEventListener("click", () => {
  if (index > 0) {
    index--;
  } else {
    index = data.length - 1;
  }
  //   console.log(data)
  carouselImg.src = data[index].download_url;
  updateDot();
});
dots.forEach((dot, i) => {
  dot.addEventListener("click", (e) => {
    index = i;
    carouselImg.src = data[index].download_url;
  });
  updateDot();
});
function updateDot() {
  dots.forEach((dot, i) => dot.classList.remove("active"));
  dots[index].classList.add("active");
}
