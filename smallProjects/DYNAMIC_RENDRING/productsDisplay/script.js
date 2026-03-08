const products = [
  {
    name: "Laptop",
    price: 55000,
    brand: "HP",
  },
  {
    name: "Phone",
    price: 25000,
    brand: "Samsung",
  },
  {
    name: "Headphones",
    price: 3000,
    brand: "Boat",
  },
  {
    name: "Keyboard",
    price: 1500,
    brand: "Logitech",
  },
];
const body = document.querySelector("body");
products.forEach((p,index)=>{
  const html = `<div>
   <p>${p.name}</p>
   <p>Brand: ${p.brand}</p>
   <p>Price: ${p.price}</p>
   </div><br>`;

   body.innerHTML += html


})