const products = document.querySelectorAll(".product");
const filterPrice = () => {
  const range = document.getElementById("range").value;
  document.getElementById("rangeVal").textContent = `Range : ${range}`;

  products.forEach((item) => {
    const priceString = item.querySelector("h3").textContent;
    const price = parseInt(priceString.replace("$", ""));

    if (price <= range) {
      item.style.display = "block";
    } else {
      item.style.display = "none";
    }
    console.log(price);
  });
  // console.log(typeof range);
};
const filterSearch = () => {
  let search = document.querySelector("#search");
  let searchVal = search.value.toLowerCase();
  console.log(search);

  products.forEach((item) => {
    console.log(item);
    const prodName = item.querySelector("h2").textContent.toLowerCase();
    console.log(prodName);
    console.log(search);

    if (prodName.includes(searchVal)) {
      console.log("includes");
      item.style.display = "block";
    } else {
      item.style.display = "none";
    }
  });
};
