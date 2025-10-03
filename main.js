import { data } from "./data.js";
let myForm = document.querySelector("#myForm");
let productName = document.querySelector("#productName");
let productDescription = document.querySelector("#productDescription");
let productPrice = document.querySelector("#productPrice");
let imageUrl = document.querySelector("#imageUrl");
let imageName = document.querySelector("#imageName");
let deleteProduct = document.querySelector("#deleteProduct");

let productWrapper = document.querySelector("#productWrapper");
let box = document.querySelector("#box");

let savedData = localStorage.getItem("wrapper");
if(myForm) {
    productWrapper.innerHTML = savedData;
}

myForm.addEventListener("submit", (e) => {
    e.preventDefault();

    if(productName.value === "" || productDescription.value === "" || productPrice.value === "" || imageUrl.value === "" || imageName.value === "") {
        alert("Bo'sh joyni men to'ldiramanmi🙂")
    }else{
        let box = document.createElement("div");
        box.innerHTML = `
    <p>${productName.value}</p>
    <p>${productDescription.value}</p>
    <p>${productPrice.value} so'm</p>
    <img src="${imageUrl.value}" alt="${imageName.value}">
  `;
        productWrapper.appendChild(box);
        localStorage.setItem("wrapper", productWrapper.innerHTML);
        myForm.reset();
    }
});

deleteProduct.addEventListener("click", (e) => {
    localStorage.removeItem("wrapper");
    location.reload();
})

data.forEach((item) => {
    let div = document.createElement("div");
    div.innerHTML = `
    <img src="${item.titleUrl}" alt="${item.titleName}">
    <div class="card__texts_box">
    <p class="card__text">${item.text}</p>
   <div class="card__wrap">
        <div class="card__text_ball">
             <img src="${item.svg}" alt="${item.alternative}">
             <p class="card__ball_txt">${item.ball}</p>
        </div>
        <p class="card__text_comment">${item.comments}</p>
   </div>
   <p class="card__credits">${item.credits}</p>
   <div class="card__cost_wrapper">
        <div>
              <p class="card__before_txt">${item.beforeCost}</p>
              <p class="card__after_txt">${item.afterCost}</p>
        </div>
        <div><img src="${item.buy}" alt="${item.name}"></div>   
   </div>
</div>
    `;
    box.appendChild(div);
})

