const products = [
  {name:"Luxury Hoodie", price:25000, category:"men", image:"img/ts2.jpeg"},
  {name:"Street Jacket", price:40000, category:"men", image:"img/ts3.jpeg"},
  {name:"Slim Fit Jeans", price:30000, category:"men", image:"img/ts4.jpeg"},
  {name:"Women Dress", price:35000, category:"women", image:"img/ts5.jpeg"},
  {name:"Heels", price:28000, category:"women", image:"img/Ts1.jpeg"},
  {name:"Handbag", price:22000, category:"women", image:"img/ts2.jpeg"},
  {name:"Sneakers", price:45000, category:"men", image:"img/ts5.jpeg"},
  {name:"Cap", price:10000, category:"accessories", image:"img/3f8a340f78bf20ca2b6415a9160c5674.jpg"},
  {name:"Watch", price:35000, category:"accessories", image:"images/watch.jpg"},
  {name:"Sunglasses", price:15000, category:"accessories", image:"images/sunglasses.jpg"},
  {name:"Necklace", price:12000, category:"accessories", image:"images/necklace.jpg"},
  {name:"Women Jacket", price:42000, category:"women", image:"images/women-jacket.jpg"},
  {name:"Men Shirt", price:18000, category:"men", image:"images/men-shirt.jpg"},
  {name:"Backpack", price:26000, category:"accessories", image:"images/backpack.jpg"},
  {name:"Boots", price:50000, category:"men", image:"images/boots.jpg"},
  {name:"Scarf", price:8000, category:"accessories", image:"images/scarf.jpg"}
];
let cart=[];
function displayProducts(list){
  const shop = document.getElementById("shop");
  shop.innerHTML = "";
  list.forEach((p, i) => {
    shop.innerHTML += `
      <div class="product">
        <img src="${p.image}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>MWK ${p.price}</p>
        <button class="btn" onclick="addToCart(${i})">Add to Cart</button>
      </div>
    `;
  });
}
displayProducts(products);
function filterProducts(category){
  if(category==="all"){displayProducts(products);return;}
  displayProducts(products.filter(p=>p.category===category));
}
function searchProducts(){
  const value=document.getElementById("search").value.toLowerCase();
  displayProducts(products.filter(p=>p.name.toLowerCase().includes(value)));
}
function addToCart(index){
  cart.push(products[index]);
  document.getElementById("cart-count").innerText=cart.length;
  renderCart();
}
function renderCart(){
  const cartItems=document.getElementById("cart-items");
  cartItems.innerHTML="";
  cart.forEach(item=>{
    cartItems.innerHTML+=`
    <p>${item.name} - MWK ${item.price}</p>
    `;
  });
}
function toggleCart(){
  document.getElementById("cart").classList.toggle("active");
}
function sendToWhatsApp(){
  if(cart.length===0){alert("Cart is empty");return;}
  let message="Hello Elite Urban,%0A I want to order:%0A";
  cart.forEach(item=>{
    message+=`- ${item.name} (MWK ${item.price})%0A`;
  });
  const url=`https://wa.me/265994047333?text=${message}`;
  window.open(url,"_blank");
}