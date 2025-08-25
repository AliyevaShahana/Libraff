import { getData } from "./services.js";

const cards = document.querySelector(".cards");
const first = document.querySelector(".first");
const second = document.querySelector(".second");
const third = document.querySelector(".third");

let categoryData;
let booksData;
async function useFetch() {
  booksData = await getData("books");
  categoryData = await getData("catalog");
  getCards();
  show();
}
useFetch();

function getCards() {
  booksData.forEach((item) => {
   const check= favsArr.some(b=>b.id===item.id)

    cards.innerHTML += `   <div href="details.html?id=${
      item.id
    }" class=" rounded-2xl space-y-3 p-2 group hover:shadow-[0px_0px_10px_rgba(0,0,0,0.3)] transition-all  ">
                                    <div class="relative cursor-pointer">
                                        <img class="h-[250px] sm:h-[350px] shrink-0 w-full object-center rounded-2xl" 
                                              src="${item.image}" alt="">
                                        <div class=" flex absolute top-3 right-3 group-hover:flex gap-1">
                                            <div class="bg-white p-0.5 px-1 rounded-3xl text-myred ">
                                              <i onclick="addToFavs(${item.id},this)" class="${check? "fa-solid": "fa-regular"} fa-heart"></i>
                                            </div>
                                            <div class="bg-white p-0.5 px-1 rounded-3xl">
                                             <i onclick="addToBasket(${item.id})" class="text-gray-600 fa-solid fa-basket-shopping"></i>
                                            </div>
                                        </div>
                                    </div>
                                    <h1 class="cursor-pointer">${item.name}</h1>
                                    <div class="pb-13  ">
                                    <span class="font-semibold text-xl">${
                                      item.sale ? item.sale : item.price
                                    } ₼</span>
                                    <span class="line-through text-gray-500 ${
                                      !item.sale ? "hidden" : true
                                    } ">${item.price} ₼</span>
                                    </div>
                            </div>
      `;
  });
}

//WISHLIST--------------------------

const favsCount = document.getElementById("favsCount");
const favsIcon = document.getElementById("favsIcon");

let favsArr =JSON.parse(localStorage.getItem("favsArr")) || [];

function addToFavs(id,icon) {
    if(icon.classList.value==="fa-regular fa-heart"){
      icon.classList.value = "fa-solid  fa-heart";
    }else{
      icon.classList.value = "fa-regular fa-heart";
    }

  const elem = booksData.find((e) => e.id === id);

  if (favsArr.some((item) => item.id === id)) {
    favsArr = favsArr.filter((item) => item.id !== id);
  } else {
    favsArr.push(elem);
  }

  localStorage.setItem("favsArr", JSON.stringify(favsArr));
  countFavs();

}

function countFavs(){
  favsCount.innerHTML=favsArr.length
}
 countFavs();
window.countFavs = countFavs;

favsIcon.addEventListener("click",()=>{
  window.location = "wishlist.html"
})

//BASKET --------------------------

const basketProduct = document.getElementById("basketProduct");
const basketCount = document.getElementById("basketCount");
const totalPrice = document.getElementById("totalPrice");

let basketArr = JSON.parse(localStorage.getItem("basketArr")) || [];

function getBasket() {
  basketProduct.innerHTML = "";

  if (basketArr.length) {
    basketArr.forEach((item) => {
      basketProduct.innerHTML += `
                    <div class="py-4 flex justify-between border-b-1 border-gray-300">
                      <div class="flex gap-5">
                        <img class="w-[2rem] " src="${item.image}"  alt="">
                        <div class="">
                          <a class="text-sm text-myred cursor-pointer">${
                            item.name
                          }</a>
                          <p class="text-sm ">${item.count} x ${
        item.sale ? item.sale : item.price
      }  ₼ </p>
                        </div>
                      </div>
                     <svg onclick="deleteBasket(${
                       item.id
                     },this)" class="cursor-pointer" width="16px" height="16px" fill="#666666">
                      <use href="../public/icons.svg#icon-delete-basket"></use>
                     </svg>
                    </div>`;
    });
  } else {
    basketProduct.innerHTML = `<p class=" text-sm text-center text-red-950">Səbət boşdur</p>`;
  }
  countBasket();
}
getBasket();


function countBasket() {
  let count = 0;
  basketArr.forEach((item) => (count += item.count));

  let price = 0;
  basketArr.forEach(
    (item) => (price += item.count * (item.sale ? item.sale : item.price))
  );

  totalPrice.innerHTML = `${count} əd. qiymət <span class="font-semibold text-md"> 
  ${price.toFixed(2)}  ₼</span>`;
  basketCount.innerHTML = count;

  if (count < 2) {
    totalPrice.parentElement.classList.add("hidden");
  } else {
    totalPrice.parentElement.classList.remove("hidden");
  }
}
countBasket();

function addToBasket(id) {
  const elem = booksData.find((item) => item.id === id);

  const basketElem = basketArr.find((item) => item.id === id);

  if (basketArr.some((item) => item.id === id)) {
    basketElem.count = basketElem.count + 1;
  } else {
    elem.count = 1;
    basketArr.push(elem);
  }

  localStorage.setItem("basketArr", JSON.stringify(basketArr));
  getBasket();
}

function deleteBasket(id, el) {
  el.parentElement.remove();
  basketArr = basketArr.filter((item) => item.id !== id);
  localStorage.setItem("basketArr", JSON.stringify(basketArr));

  if (!basketArr.length) {
    basketProduct.innerHTML = `<p class="text-sm text-center text-red-950">Səbət boşdur</p>`;
  }
  getBasket();
}



// BASKET BOX open/close

const basketBox = document.querySelector("#basketBox");
const basketIcon = document.querySelector("#basketIcon");
const closeIconBasketBox = document.querySelector("#closeIconBasketBox");

basketIcon.addEventListener("click", (e) => {
  basketBox.classList.remove("hidden");
  e.stopPropagation();
});
closeIconBasketBox.addEventListener("click", () => {
  basketBox.classList.add("hidden");
});
document.addEventListener("click", () => {
  basketBox.classList.add("hidden");
});
basketBox.addEventListener("click", (e) => {
  e.stopPropagation();
});

//UNDERLINE--------------------------

const underlineLang = document.querySelectorAll(".underlineLang");
underlineLang.forEach((spanEl) => {
  spanEl.addEventListener("click", () => {
    underlineLang.forEach((e) => {
      e.classList.remove("border-b-3", "border-myred");
      e.classList.add(
        "text-gray-500",
        "hover:text-black",
        "hover:border-b-3",
        "hover:border-gray-300"
      );
    });
    spanEl.classList.remove(
      "text-gray-500",
      "hover:text-black",
      "hover:border-b-3",
      "hover:border-gray-300"
    );
    spanEl.classList.add("border-b-3", "border-myred");
  });
});

//KATALOQ---------------------------
const kataloq = document.querySelector(".kataloq");
const kataloqBox = document.querySelector(".kataloqBox");
const kataloqBtn = document.getElementById("kataloqBtn");

kataloqBtn.addEventListener("click", () => {
  kataloq.classList.toggle("hidden");
});
kataloq.addEventListener("click", () => {
  kataloq.classList.toggle("hidden");
});
kataloqBox.addEventListener("click", (e) => {
  e.stopPropagation();
});

function show() {
  categoryData.forEach((catalog) => {
    first.innerHTML += ` <div onmouseover="overMouseFirst(this)" onmouseout="outMouseFirst(this)"
                   class="flex justify-between items-center group cursor-pointer px-5 py-2 hover:bg-gray-100 text-gray-800 ">
                <p class="group-hover:text-myred">${catalog.name}</p>
                <i class="fa-solid fa-angle-right text-gray-400 group-hover:text-myred"></i>
              </div>`;
  });
}

function overMouseFirst(el) {
  second.innerHTML = "";
  el = el.children[0];

  const elem = categoryData.find((catalog) => catalog.name === el.textContent);

  elem.secondCat.forEach((secondCat) => {
    second.innerHTML += `  <div onmouseover="overMouseSecond(this,${elem.id})" onmouseout="outMouseSecond(this,${elem.id})"
                   class="flex justify-between items-center group cursor-pointer px-5 py-2 hover:bg-white text-gray-800">
                <p class="group-hover:text-myred">${secondCat.altName}</p>
                <i class="fa-solid fa-angle-right text-gray-400 group-hover:text-myred"></i>
              </div>`;
  });
}

function outMouseFirst(el) {
  //    second.innerHTML = "";
  //    el = el.children[0];
  //   //  const elem = categoryData.find((catalog) => catalog.name === el.textContent);
  //    categoryData[0].secondCat.forEach((secondCat) => {
  //      second.innerHTML += `  <div
  //                                  class="flex justify-between items-center group cursor-pointer px-5 py-2 hover:bg-white  text-gray-800">
  //                                 <p class="group-hover:text-myred">${secondCat.altName}</p>
  //                                 <i class="fa-solid fa-angle-right text-gray-400 group-hover:text-myred"></i>
  //                             </div>`;
  //    });
  //     // onmouseover="overMouseSecond(this,${elem.id})" onmouseout="outMouseSecond(this,${elem.id})"
}

function creatSecondTab(el, id) {
  el = el.children[0];
  third.innerHTML = "";
  const selectCat = categoryData.find((item) => item.id == id);

  const elem = selectCat.secondCat.find(
    (secondCat) => secondCat.altName === el.textContent
  );

  elem.thirdCat.forEach(
    (item) =>
      (third.innerHTML += `<div class="flex justify-between  group cursor-pointer text-gray-800 ">
                            <p class="group-hover:text-myred">${item}</p>
                          </div>`)
  );
}

function overMouseSecond(el, id) {
  creatSecondTab(el, id);
}
function outMouseSecond(el, id) {}

window.overMouseFirst = overMouseFirst;
window.outMouseFirst = outMouseFirst;
window.overMouseSecond = overMouseSecond;
window.outMouseSecond = outMouseSecond;
window.addToFavs = addToFavs;
window.addToBasket = addToBasket;
window.getBasket = getBasket;
window.deleteBasket = deleteBasket;
window.countBasket = countBasket;
