
const tBody = document.querySelector("tbody");
const table = document.querySelector("table");
const totalPrice = document.getElementById("totalPrice");
const totalPriceDiv = document.getElementById("totalPriceDiv");
const clearBasket = document.getElementById("clearBasket");
const confirmBasket = document.getElementById("confirmBasket");
const authorBold = document.getElementById("authorBold");
const basketIsEmpty = document.getElementById("basketIsEmpty");

let basketArr=JSON.parse(localStorage.getItem("basketArr")) || [];

function getBasket(){
    let price = 0;                     
    tBody.innerHTML=""

    basketArr.forEach(item=>{
        tBody.innerHTML += `<tr class="border-t-1 border-gray-200">
                                <td class="flex gap-10  py-5 px-10 ">
                                    <img class="w-[100px]" src="${item.image}" alt="">
                                    <div class="">
                                        <div class="flex items-center gap-3">
                                            <p class="text-myred">${item.name}</p>
                                            <svg onclick="delBasket(${item.id})" class="cursor-pointer"  xmlns="http://www.w3.org/2000/svg" height="16px" viewBox="0 -960 960 960" width="16px" fill="#EA3323"><path d="m336-280 144-144 144 144 56-56-144-144 144-144-56-56-144 144-144-144-56 56 144 144-144 144 56 56ZM480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z"/></svg>
                                        </div>
                                        <p class="py-2 text-[13px] text-gray-400">Kod: 9786052361832</p>
                                        <button class="${!item.sale?"hidden":true} cursor-pointer text-sm p-2 bg-gray-100 text-myred rounded">Endirim</button>
                                    </div>
                                </td>
                                <td class="align-top py-5  text-right">
                                    <span class="${!item.sale?"hidden":true} text-myred line-through">${item.price} ₼</span>
                                    <span>${   item.sale ? item.sale : item.price} ₼</span>
                                </td>
                                <td class="py-5 align-top  text-right">
                                    <input onchange="addCount(this,${item.id})" value="${item.count}" class="w-[100px] outline-0 focus:border-myred border-1 border-gray-200 py-2 px-10 rounded-lg "></input>
                                </td>
                                <td class="py-5 pl-7 pr-3 align-top  text-right">
                                    <div> ${(item.count * (item.sale ? item.sale : item.price)).toFixed(2)} ₼</div>
                                </td>
                            </tr>`;


    price += item.count * (item.sale ? item.sale : item.price);   
    totalPrice.innerHTML = `  ${price.toFixed(2)} ₼ `;                 
    })

    if (!basketArr.length) {
        table.classList.add("hidden");
        totalPriceDiv.classList.add("hidden");
        authorBold.classList.add("hidden");
        confirmBasket.classList.add("hidden");
        clearBasket.classList.add("hidden");
        basketIsEmpty.classList.remove("hidden")
        
    }else{
        basketIsEmpty.classList.add("hidden")
    }


}
getBasket()

function delBasket(id){
  basketArr = basketArr.filter((item) => item.id !== id);
  localStorage.setItem("basketArr", JSON.stringify(basketArr));
  getBasket();
}

function addCount(input,id){
const elem = basketArr.find(item=>item.id===id)
elem.count =+ input.value
localStorage.setItem("basketArr", JSON.stringify(basketArr));
getBasket()
}

clearBasket.addEventListener("click",()=>{
    basketArr.length=0
    localStorage.setItem("basketArr", JSON.stringify(basketArr));

    getBasket()
    
})

window.getBasket = getBasket
window.delBasket = delBasket;
window.addCount = addCount;