let oBtn = document.querySelector('#openModalBtn');
let cBtn = document.querySelector('#closeModalBtn');
let overlay = document.querySelector('#modalOverlay');

let products = [];

let form = document.querySelector('#productForm');
form.addEventListener('submit', (event)=>{
    event.preventDefault();
   

   let newProduct = {
title: document.querySelector('#title').value,
description: document.querySelector('#desc').value,
price: document.querySelector('#price').value,   
discount: document.querySelector('#discount').value,
stock: document.querySelector('#stock').value,
brand: document.querySelector('#brand').value,
category: document.querySelector('#category').value,
picture: document.querySelector('#picture').value,

};

products.push(newProduct);

console.log(products);
overlay.style.display = 'none';
    form.reset();

});



oBtn.addEventListener('click', ()=>{
overlay.style.display = 'flex';


});
cBtn.addEventListener('click', ()=>{
    overlay.style.display = 'none';

});
overlay.addEventListener('click', (e) => {
    
    if (e.target === overlay) {
       overlay.style.display = 'none';
        
    }
});


