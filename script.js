const PRODUCTS = [
  {id:"tee",name:"Essential Oversized Tee",category:"T-SHIRTS",price:1299,image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=85",tag:"BESTSELLER"},
  {id:"hoodie",name:"The Form Hoodie",category:"LAYERING",price:2499,image:"https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=85",tag:"NEW"},
  {id:"shirt",name:"Relaxed Cotton Shirt",category:"SHIRTS",price:1899,image:"https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=800&q=85",tag:"ESSENTIAL"},
  {id:"jacket",name:"Everyday Layer Jacket",category:"OUTERWEAR",price:3299,image:"https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=800&q=85",tag:"LIMITED"}
];
const money = n => "₹" + n.toLocaleString("en-IN");
let cart = JSON.parse(localStorage.getItem("mono-cart") || "[]");
const grid = document.getElementById("productGrid");
const drawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");
const toast = document.getElementById("toast");

function renderProducts(){
  grid.innerHTML = PRODUCTS.map(p => `<article class="product-card">
    <div class="product-image-wrap"><img class="product-image" src="${p.image}" alt="${p.name}" loading="lazy"><span class="product-tag">${p.tag}</span><button class="add-button" data-add="${p.id}">Add to bag +</button></div>
    <div class="product-info"><div><div class="product-name">${p.name}</div><div class="product-category">${p.category}</div></div><div class="product-price">${money(p.price)}</div></div>
  </article>`).join("");
}
function save(){localStorage.setItem("mono-cart",JSON.stringify(cart));renderCart();}
function add(id){const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});save();showToast("Added to your bag");}
function change(id,delta){const item=cart.find(x=>x.id===id);if(!item)return;item.qty+=delta;if(item.qty<=0)cart=cart.filter(x=>x.id!==id);save();}
function removeItem(id){cart=cart.filter(x=>x.id!==id);save();}
function renderCart(){
  const count=cart.reduce((s,x)=>s+x.qty,0), total=cart.reduce((s,x)=>s+PRODUCTS.find(p=>p.id===x.id).price*x.qty,0);
  document.getElementById("cartCount").textContent=count;
  document.getElementById("drawerCount").textContent=`(${count})`;
  document.getElementById("cartSubtotal").textContent=money(total);
  document.getElementById("cartItems").innerHTML=cart.length?cart.map(x=>{const p=PRODUCTS.find(p=>p.id===x.id);return `<div class="cart-row"><img src="${p.image}" alt=""><div><strong>${p.name}</strong><small>${money(p.price)}</small><div class="quantity"><button data-change="${p.id}" data-delta="-1" aria-label="Decrease quantity">−</button><span>${x.qty}</span><button data-change="${p.id}" data-delta="1" aria-label="Increase quantity">+</button></div><button class="remove" data-remove="${p.id}">Remove</button></div><span class="line-price">${money(p.price*x.qty)}</span></div>`}).join(""):`<p class="muted">Your bag is currently empty. Find something you love.</p>`;
}
function openCart(){drawer.classList.add("open");overlay.classList.add("open");drawer.setAttribute("aria-hidden","false");}
function closeCart(){drawer.classList.remove("open");overlay.classList.remove("open");drawer.setAttribute("aria-hidden","true");}
let toastTimer;function showToast(msg){toast.textContent=msg;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2200);}

grid.addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(b)add(b.dataset.add);});
document.getElementById("cartItems").addEventListener("click",e=>{const c=e.target.closest("[data-change]"),r=e.target.closest("[data-remove]");if(c)change(c.dataset.change,Number(c.dataset.delta));if(r)removeItem(r.dataset.remove);});
document.getElementById("cartToggle").addEventListener("click",openCart);
document.getElementById("closeCart").addEventListener("click",closeCart);
overlay.addEventListener("click",closeCart);
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeCart();});
document.getElementById("checkoutButton").addEventListener("click",()=>showToast("Demo only — connect a payment provider to accept orders."));
document.getElementById("contactForm").addEventListener("submit",e=>{
  e.preventDefault();
  const name=document.getElementById("contactName").value.trim(),email=document.getElementById("contactEmail").value.trim(),message=document.getElementById("contactMessage").value.trim();
  const subject=encodeURIComponent("MONOCHROME website enquiry");
  const body=encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
  window.location.href=`mailto:hello@yourbrand.com?subject=${subject}&body=${body}`;
});
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();renderCart();
