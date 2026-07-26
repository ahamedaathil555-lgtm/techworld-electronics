const products=[
{id:1,name:"iPhone 15 Pro",brand:"Apple",price:999.99,category:"phones",rating:4.9,icon:"📱",specs:"6.1-inch • A17 Pro • 256GB"},
{id:2,name:"Galaxy S24 Ultra",brand:"Samsung",price:1199.99,category:"phones",rating:4.8,icon:"📱",specs:"6.8-inch • 200MP • 256GB"},
{id:3,name:"Pixel 9",brand:"Google",price:799.99,category:"phones",rating:4.7,icon:"📱",specs:"6.3-inch • Tensor • 128GB"},
{id:4,name:"OnePlus 13",brand:"OnePlus",price:699.99,category:"phones",rating:4.6,icon:"📱",specs:"6.8-inch • Snapdragon • 256GB"},
{id:5,name:"MacBook Pro 16",brand:"Apple",price:2499.99,category:"laptops",rating:4.8,icon:"💻",specs:"M3 Max • 36GB • 1TB"},
{id:6,name:"Dell XPS 14",brand:"Dell",price:1799.99,category:"laptops",rating:4.7,icon:"💻",specs:"Core Ultra • 32GB • 1TB"},
{id:7,name:"HP Spectre x360",brand:"HP",price:1399.99,category:"laptops",rating:4.6,icon:"💻",specs:"Core Ultra • 16GB • 1TB"},
{id:8,name:"Sony WH-1000XM5",brand:"Sony",price:349.99,category:"audio",rating:4.8,icon:"🎧",specs:"ANC • 30hr • Wireless"},
{id:9,name:"AirPods Pro",brand:"Apple",price:249.99,category:"audio",rating:4.7,icon:"🎧",specs:"ANC • USB-C • Spatial Audio"},
{id:10,name:"Galaxy Buds3 Pro",brand:"Samsung",price:199.99,category:"audio",rating:4.5,icon:"🎧",specs:"ANC • Hi-Fi • Wireless"},
{id:11,name:"Garmin Venu 3",brand:"Garmin",price:449.99,category:"wearables",rating:4.6,icon:"⌚",specs:"AMOLED • GPS • Health"},
{id:12,name:"Apple Watch Series 10",brand:"Apple",price:429.99,category:"wearables",rating:4.8,icon:"⌚",specs:"GPS • Fitness • Smart"},
{id:13,name:"Anker PowerCore",brand:"Anker",price:59.99,category:"accessories",rating:4.5,icon:"🔋",specs:"20,000mAh • USB-C • Fast Charge"},
{id:14,name:"USB-C 100W Charger",brand:"Anker",price:49.99,category:"accessories",rating:4.4,icon:"🔌",specs:"100W • GaN • 3 Ports"},
{id:15,name:"MagSafe Case",brand:"Apple",price:49.99,category:"accessories",rating:4.3,icon:"📱",specs:"MagSafe • Protective • Slim"},
{id:16,name:"Surface Pro 11",brand:"Microsoft",price:1299.99,category:"laptops",rating:4.5,icon:"💻",specs:"Snapdragon X • 16GB • 512GB"}
];
let cart=JSON.parse(localStorage.getItem("techworldCart")||"[]");
let wishlist=JSON.parse(localStorage.getItem("techworldWishlist")||"[]");
const $=id=>document.getElementById(id);
const money=n=>"$"+n.toFixed(2);
function save(){localStorage.setItem("techworldCart",JSON.stringify(cart));localStorage.setItem("techworldWishlist",JSON.stringify(wishlist))}
function toast(msg){const t=$("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function renderProducts(){
 const q=$("searchInput").value.toLowerCase(), cat=$("categoryFilter").value, brand=$("brandFilter").value, price=$("priceFilter").value, rating=$("ratingFilter").value;
 const list=products.filter(p=>(!q||`${p.name} ${p.brand} ${p.specs}`.toLowerCase().includes(q))&&(cat==="all"||p.category===cat)&&(brand==="all"||p.brand===brand)&&(price==="all"||p.price<=Number(price))&&(rating==="all"||p.rating>=Number(rating)));
 $("productGrid").innerHTML=list.map(p=>`<article class="product-card"><button class="wishlist" data-wish="${p.id}" title="Wishlist">${wishlist.includes(p.id)?"❤️":"♡"}</button><div class="product-image">${p.icon}</div><div class="product-info"><small>${p.brand} • ${p.category}</small><h3>${p.name}</h3><div class="stars">★★★★★ <span>${p.rating}</span></div><p>${p.specs}</p><div class="price">${money(p.price)}</div><button class="btn primary add-cart" data-id="${p.id}">Add to Cart</button></div></article>`).join("");
 $("emptyProducts").classList.toggle("hidden",list.length>0);
 document.querySelectorAll(".add-cart").forEach(b=>b.onclick=()=>addToCart(+b.dataset.id));
 document.querySelectorAll(".wishlist").forEach(b=>b.onclick=()=>toggleWishlist(+b.dataset.wish));
}
function addToCart(id){const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});save();renderCart();toast("Added to cart ✓")}
function toggleWishlist(id){wishlist.includes(id)?wishlist=wishlist.filter(x=>x!==id):wishlist.push(id);save();renderProducts();toast(wishlist.includes(id)?"Added to wishlist ♥":"Removed from wishlist")}
function renderCart(){
 const items=cart.map(x=>({...products.find(p=>p.id===x.id),qty:x.qty}));let sub=items.reduce((a,p)=>a+p.price*p.qty,0), ship=sub? (sub>=1000?0:19.99):0, tax=sub*.08, total=sub+ship+tax;
 $("cartList").innerHTML=items.length?items.map(p=>`<div class="cart-item"><div class="cart-thumb">${p.icon}</div><div><small>${p.brand}</small><h3>${p.name}</h3><div class="qty"><button data-minus="${p.id}">−</button><b>${p.qty}</b><button data-plus="${p.id}">+</button></div></div><div class="cart-price"><b>${money(p.price*p.qty)}</b><br><button class="remove" data-remove="${p.id}">Remove</button></div></div>`).join(""):`<div class="empty"><h3>Your cart is empty</h3><p>Add a product to get started.</p></div>`;
 $("subtotal").textContent=money(sub);$("shipping").textContent=ship?money(ship):"FREE";$("tax").textContent=money(tax);$("grandTotal").textContent=money(total);
 $("checkoutSummary").innerHTML=`<div class="sum-line"><span>Items</span><b>${items.reduce((a,p)=>a+p.qty,0)}</b></div><div class="sum-line"><span>Total</span><b>${money(total)}</b></div>`;
 document.querySelectorAll("[data-plus]").forEach(b=>b.onclick=()=>changeQty(+b.dataset.plus,1));document.querySelectorAll("[data-minus]").forEach(b=>b.onclick=()=>changeQty(+b.dataset.minus,-1));document.querySelectorAll("[data-remove]").forEach(b=>b.onclick=()=>{cart=cart.filter(x=>x.id!==+b.dataset.remove);save();renderCart();});
 document.querySelector(".cart-count").textContent=cart.reduce((a,x)=>a+x.qty,0);
}
function changeQty(id,d){const x=cart.find(i=>i.id===id);if(x){x.qty+=d;if(x.qty<1)cart=cart.filter(i=>i.id!==id)}save();renderCart()}
document.querySelectorAll(".category-card").forEach(b=>b.onclick=()=>{$("categoryFilter").value=b.dataset.category;document.querySelector("#products").scrollIntoView();renderProducts()});
["searchInput","categoryFilter","brandFilter","priceFilter","ratingFilter"].forEach(id=>$(id).addEventListener("input",renderProducts));
$("clearFilters").onclick=()=>{["searchInput"].forEach(id=>$(id).value="");["categoryFilter","brandFilter","priceFilter","ratingFilter"].forEach(id=>$(id).value="all");renderProducts()};
$("checkoutBtn").onclick=()=>{if(!cart.length)return toast("Your cart is empty");$("checkout").scrollIntoView({behavior:"smooth"})};
$("checkoutForm").onsubmit=e=>{e.preventDefault();if(!cart.length)return toast("Add products before checkout");const order="TW"+Date.now().toString().slice(-7);localStorage.setItem("techworldLastOrder",order);cart=[];save();renderCart();e.target.reset();e.target.insertAdjacentHTML("beforebegin",`<div class="order-success"><h4>Order placed successfully! 🎉</h4><p>Demo order <b>${order}</b> has been created. No real payment was processed.</p></div>`);toast("Order placed ✓")};
$("loginForm").onsubmit=e=>{e.preventDefault();localStorage.setItem("techworldUser",$("loginEmail").value);$("loginMessage").textContent="Account saved locally. Welcome to TechWorld! ✓";toast("Login simulation successful")};
$("contactForm").onsubmit=e=>{e.preventDefault();$("contactMessage").textContent="Message submitted successfully (simulation). ✓";e.target.reset()};
$("menuBtn").onclick=()=>document.querySelector("#mainNav").classList.toggle("open");
document.querySelectorAll("#mainNav a").forEach(a=>a.onclick=()=>document.querySelector("#mainNav").classList.remove("open"));
document.querySelector(".add-featured").onclick=e=>addToCart(+e.target.dataset.id);
renderProducts();renderCart();