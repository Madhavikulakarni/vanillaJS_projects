
const data = [
  // Dresses
  {
    id: 1,
    name: "Floral Summer Dress",
    img: "https://images.unsplash.com/photo-1520975928316-8b456906c813",
    price: 1200,
    category: "dress",
  },
  {
    id: 2,
    name: "Red Party Dress",
    img: "https://images.unsplash.com/photo-1496747611176-843222e1e57c",
    price: 1500,
    category: "dress",
  },
  {
    id: 3,
    name: "Black Evening Dress",
    img: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446",
    price: 1800,
    category: "dress",
  },
  {
    id: 4,
    name: "Casual Cotton Dress",
    img: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b",
    price: 1000,
    category: "dress",
  },
  {
    id: 5,
    name: "Blue Maxi Dress",
    img: "https://images.unsplash.com/photo-1509631179647-0177331693ae",
    price: 1600,
    category: "dress",
  },

  // Watches
  {
    id: 6,
    name: "Classic Leather Watch",
    img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
    price: 2200,
    category: "watch",
  },
  {
    id: 7,
    name: "Silver Analog Watch",
    img: "https://images.unsplash.com/photo-1518546305927-5a555bb7020d",
    price: 2500,
    category: "watch",
  },
  {
    id: 8,
    name: "Smart Digital Watch",
    img: "https://images.unsplash.com/photo-1546868871-7041f2a55e12",
    price: 3200,
    category: "watch",
  },
  {
    id: 9,
    name: "Black Sports Watch",
    img: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1",
    price: 2000,
    category: "watch",
  },
  {
    id: 10,
    name: "Gold Luxury Watch",
    img: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3",
    price: 4000,
    category: "watch",
  },

  // Jeans
  {
    id: 11,
    name: "Blue Slim Fit Jeans",
    img: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246",
    price: 1400,
    category: "jeans",
  },
  {
    id: 12,
    name: "Black Skinny Jeans",
    img: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a",
    price: 1500,
    category: "jeans",
  },
  {
    id: 13,
    name: "Ripped Denim Jeans",
    img: "https://images.unsplash.com/photo-1542272604-787c3835535d",
    price: 1700,
    category: "jeans",
  },
  {
    id: 14,
    name: "Light Wash Jeans",
    img: "https://images.unsplash.com/photo-1582418702059-97ebafb35d09",
    price: 1300,
    category: "jeans",
  },
  {
    id: 15,
    name: "Straight Fit Jeans",
    img: "https://images.unsplash.com/photo-1604176354204-9268737828e4",
    price: 1600,
    category: "jeans",
  },
];
const productContainer=document.querySelector(".products")
const search = document.querySelector(".search");
const categories = document.querySelector(".categories");
const priceRange = document.querySelector(".priceRange");
const priceValue = document.querySelector(".priceValue");

const displayProducts=(filteredProducts)=>{

    productContainer.innerHTML=filteredProducts.map((product)=>
        `
        <div class="product">
                    <img src=${product.img}>
                    <span class="name">${product.name}</span>
                    <span class="priceText">${product.price}</span>
        </div>
        `
    ).join("")
}
displayProducts(data)

search.addEventListener("keyup",(e)=>{
    const value=e.target.value.toLowerCase();

    if(value){
        displayProducts(data.filter(item=>item.name.toLowerCase().indexOf(value) !== -1))
    }else{
        displayProducts(data);
    }
})