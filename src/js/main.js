import { getData } from "./services.js";

const cards = document.querySelector(".cards");
const first = document.querySelector(".first");
const second = document.querySelector(".second");
const third = document.querySelector(".third");
const kataloq = document.querySelector(".kataloq");
const kataloqBox = document.querySelector(".kataloqBox");
const kataloqBtn = document.getElementById("kataloqBtn");

let data;
async function useFetch() {
  getCards(await getData("books"));
  data = await getData("catalog");
  show();
}
useFetch();

function getCards(data) {
  data.forEach((item) => {
    cards.innerHTML += `   <a href="details.html?id=${
      item.id
    }" class=" rounded-2xl space-y-3 p-2 group hover:shadow-[0px_0px_10px_rgba(0,0,0,0.3)] transition-all  ">
                                    <div class="relative cursor-pointer">
                                        <img class="h-[250px] sm:h-[350px] w-full object-center rounded-2xl" src="${
                                          item.image
                                        }" alt="">
                                        <div class=" hidden absolute top-3 right-3 group-hover:block">
                                            <i class="text-myred fa-solid fa-heart "></i></div>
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
                            </a>
      `;
  });
}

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
    console.log(spanEl);
  });
});

//KATALOQ---------------------------

kataloqBtn.addEventListener("click", () => {
  kataloq.classList.toggle("hidden");
  
});
kataloq.addEventListener("click", () => {
 kataloq.classList.toggle("hidden");
})
kataloqBox.addEventListener("click", (e) => {
  e.stopPropagation()
})


function show() {
  data.forEach((catalog) => {
    first.innerHTML +=
            ` <div onmouseover="overMouseFirst(this)" onmouseout="outMouseFirst(this)"
                   class="flex justify-between items-center group cursor-pointer px-5 py-2 hover:bg-gray-100 text-gray-800 ">
                <p class="group-hover:text-myred">${catalog.name}</p>
                <i class="fa-solid fa-angle-right text-gray-400 group-hover:text-myred"></i>
              </div>`;
  });
}

function overMouseFirst(el) {
  second.innerHTML = "";
  el = el.children[0];

  const elem = data.find((catalog) => catalog.name === el.textContent);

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
   
//   //  const elem = data.find((catalog) => catalog.name === el.textContent);

//    data[0].secondCat.forEach((secondCat) => {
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
  const selectCat = data.find((item) => item.id == id);

  const elem = selectCat.secondCat.find(
    (secondCat) => secondCat.altName === el.textContent
  );

  elem.thirdCat.forEach(
    (item) =>
      (third.innerHTML += `<div class="flex justify-between items-center group cursor-pointer text-gray-800">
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
