import { getDataById } from "./services.js";

const card = document.querySelector("#card");
const author = document.querySelector("#author");
const image = document.querySelector("#image");

const query = location.search;
const id = new URLSearchParams(query).get("id");

async function useFetch() {
  const data = await getDataById(id)
    getCard(data)  
}
useFetch(); 

function getCard(data){
    author.innerHTML=data.name
    image.innerHTML=`<img  src="${data.image}"/>`
    card.innerHTML = `  
             <div>
                <p class="text-3xl">${data.name}</p>
                <a class="underline text-gray-400 hover:text-myred transition-all" href="">
               ${data.author}
                </a>
            </div>

            <div>
                <h1 class="font-semibold text-3xl">${data.sale ? data.sale:data.price}₼</h1>
                <div>
                <span class="text-gray-500 line-through text-lg font-thin ${!data.sale? "hidden":true}">${data.price} ₼</span>
                <span class="px-1.5 rounded text-sm bg-myred text-white 
                 ${!data.sale? "hidden":true}">
                 -${Math.floor((data.sale/data.price)*100)}%</span>
                </div>
            </div>`;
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