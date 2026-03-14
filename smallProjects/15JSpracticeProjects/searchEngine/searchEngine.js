

const search=()=>{
    const search=document.querySelector('#search-item').value.toLowerCase()
    const product=document.querySelectorAll('.product')
    console.log(search)
    product.forEach((item)=>{
        const prodName=item.querySelector("h2").textContent.toLowerCase()

        if(prodName.includes(search)){
            item.style.display="block"
        }else{
            item.style.display="none"
        }
   } )
}

const filterPrice = () => {
  const products = document.querySelectorAll(".product");
  const price_range = document.querySelector("#price-range").value;
  document.getElementById("price-value").textContent = price_range;

  products.forEach((item) => {
    const priceText = item.querySelector("h3").textContent.toLowerCase();
    const price = parseInt(priceText.replace("$", ""));

    if (price <= price_range) {item.style.display = "block";}
    else {item.style.display = "none";}
  });
};