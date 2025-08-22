import { getDataById } from "./services.js";

const card = document.querySelector(".card")
const author = document.querySelector("#author")
const authorBold = document.querySelector("#authorBold");

const query = location.search;
const id = new URLSearchParams(query).get("id");

async function useFetch() {
  const data = await getDataById(id);
  getCards(data);
}
useFetch(); 


async function getCards(data) {
  author.innerHTML=data.author
  authorBold.innerHTML = data.author;
    card.innerHTML = `     <a href="details.html?id=${id}" class="relative cursor-pointer ">
                            <img class="h-[350px]  object-center object-cover rounded-2xl" src="${
                              data.image
                            }" alt="">
                            <div class=" hidden absolute top-3 right-3 group-hover:block"><i class="text-white fa-solid fa-heart "></i></div>
                            </a>
                            <h1 class="cursor-pointer">${data.name}</h1>
                            <div class="pb-13  ">
                            <span class="font-semibold text-xl">${
                              data.sale ? data.sale : data.price
                            }  ₼</span>
                           <span class="line-through text-gray-500 ${
                             !data.sale ? "hidden" : true
                           } ">${data.price} ₼</span>
                        </div>`;
}