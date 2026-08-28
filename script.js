const menunavbarbtn = document.querySelector("#menu-open-button");
const menuclosebutton = document.querySelector("#menu-close-button");
const navlinks = document.querySelector('.navlinks');
const loginform = document.getElementById('login');
const sign = document.getElementById('sign');
const crossbtn = document.getElementById('cross');

menunavbarbtn.addEventListener('click', () => {
      navlinks.classList.toggle('active');
});
menuclosebutton.addEventListener('click',()=>{
      navlinks.classList.remove('active');
});
navlinks.addEventListener('click',()=>{
      navlinks.classList.remove('active');
});

sign.addEventListener('click', ()=>{
      loginform.classList.toggle('active');
});
crossbtn.addEventListener('click', ()=>{
      loginform.classList.remove('active');
});

const carticon = document.querySelector('.carticon');
const cart = document.querySelector('.cart');
const closebtn = document.getElementById('close');
const cartitem = document.querySelector('.cartitem');
const cardlist = document.querySelector('.cardlist');
const tprice = document.querySelector('.tprice');
const count = document.querySelector('.count');


carticon.addEventListener('click', ()=>{
      cart.classList.add('cart-active');
})

closebtn.addEventListener('click', ()=>{
      cart.classList.remove('cart-active');
})


let productList = [];
let cartproduct = [];

const updateTotals = () =>{

      let totalprice = 0;
      let countItem = 0;

      document.querySelectorAll('.item').forEach(item=>{

            const quantityValue = parseInt(item.querySelector('.quantityValue').textContent);
            const price = parseFloat(item.querySelector('.price').textContent.replace('Rs.', ''));
            totalprice += price;
            countItem += quantityValue;
      });

      tprice.textContent = `Rs.${totalprice.toFixed(2)}`;
      count.textContent = countItem;
}

const showcards = () =>{
      productList.forEach(product=>{
            const card = document.createElement('div'); 
            card.classList.add('card');
            card.innerHTML = `
            <img src="${product.img}" alt="">
            <div class="food-title">
                <h1>${product.name}</h1>
            </div>
            <div class="desc">
                <p>${product.desc}</p>
            </div>
            <div class="price">
                <span>${product.price}</span><button class="btn">Add +</button>
            </div>`
            
            cardlist.appendChild(card);

            const btn = card.querySelector('.btn');
            btn.addEventListener('click', (e)=>{
                  e.preventDefault();
                  addToCart(product);
            })
      })
}

const addToCart = (product) => {

      const existingproduct = cartproduct.find(item=>item.id === product.id);
      if(existingproduct){
            alert('Item already in your cart!');
            return;
      }
      cartproduct.push(product);

      let quantity = 1;
      let price = parseFloat(product.price.replace('Rs.',''));

      const item = document.createElement('div');
      item.classList.add('item');
  
      item.innerHTML = `<div class="image">
                             <img src="${product.img}" alt="">
                       </div>
                       <div class="food-title">
                            <h5>${product.name}</h5>
                      </div>
                      <div class="price">${product.price}</div>
                      <div class="orderdetails">
                      <div class="minus"><i class="fa-solid fa-square-minus"></i></div>
                      <div class="quantityValue">${quantity}</div>
                      <div class="plus"><i class="fa-solid fa-square-plus"></i></div>
                       </div>`;
  
       cartitem.appendChild(item);

       updateTotals();

       const plusbtn = item.querySelector('.plus');
       const quantityvalue = item.querySelector('.quantityValue');
       const totalprice = item.querySelector('.price');
       const minusbtn = item.querySelector('.minus');

       plusbtn.addEventListener('click', (e)=>{
            e.preventDefault();
            quantity++;
            quantityvalue.textContent = quantity;
            totalprice.textContent = `Rs.${(price*quantity).toFixed(2)}`;
            updateTotals();
       })

       minusbtn.addEventListener('click', (e)=>{
            e.preventDefault();
            if(quantity > 1){
                  quantity--;
                  quantityvalue.textContent = quantity;
                  totalprice.textContent= `Rs. ${(price*quantity).toFixed(2)}`;   
            }
            else{
                  item.remove();
            }
            updateTotals();
       })
       
  }


const initApp = () =>{
      fetch('product.json').then
      (response=>response.json()).then
      (data =>{
            productList = data;
            showcards()
      })
}

initApp();

