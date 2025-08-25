const cards = document.querySelector(".cards");
const clearWishlist = document.getElementById("clearWishlist");
const favsCount = document.getElementById("favsCount");
const basketIsEmpty = document.getElementById("basketIsEmpty");

let favsArr = JSON.parse(localStorage.getItem("favsArr")) || [];

function getFavs() {
  cards.innerHTML = "";
  favsArr.forEach((item) => {
    cards.innerHTML += `
    <div href="details.html?id=${item.id}" 
            class=" rounded-2xl space-y-3 p-2 group 
                        hover:shadow-[0px_0px_10px_rgba(0,0,0,0.3)] transition-all  ">
            <div class="relative cursor-pointer">
                <img class="h-[250px] sm:h-[350px] shrink-0 w-full object-center rounded-2xl" 
                        src="${item.image}" alt="">
                <div class=" hidden absolute top-3 right-3 group-hover:flex gap-1">
                    <svg onclick="delWishList(${item.id})" class="cursor-pointer"  xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#EA3323"><path d="m336-280 144-144 144 144 56-56-144-144 144-144-56-56-144 144-144-144-56 56 144 144-144 144 56 56ZM480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z"/></svg>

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
    </div>`;
  });


  if(!favsArr.length){
    cards.classList.add("hidden")
    clearWishlist.classList.add("hidden");
    basketIsEmpty.classList.remove("hidden");
    
  }else{
    basketIsEmpty.classList.add("hidden")
  }
}
getFavs();

function delWishList(id){
     favsArr = favsArr.filter((item) => item.id !== id);
     localStorage.setItem("favsArr", JSON.stringify(favsArr));
     countFavs();
     getFavs();
}

clearWishlist.addEventListener("click",()=>{
     favsArr.length = 0;
     localStorage.setItem("favsArr", JSON.stringify(favsArr));

     getFavs();
})
function countFavs() {
  favsCount.innerHTML = favsArr.length;
}
countFavs();
window.countFavs = countFavs;
window.getFavs = getFavs;
window.delWishList= delWishList
