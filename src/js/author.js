import { getData } from "./services.js";

const content = document.querySelector(".author");

async function useFetch() {
  getAuthor(await getData("books"));
}
useFetch();


function getAuthor(data) {
  const arr = [...new Set(data.map((item) => item.author))].sort();
  let letArr = [];

  arr.forEach((name) => {
    letArr.push(name.slice(0, 1));
  });
  letArr = [...new Set(letArr)]; 

  let newLetArr = [];

  letArr.forEach((item) => {
    newLetArr.push(new Array(item)); 
  });

  newLetArr.forEach((herfArr) => {
    arr.forEach((ad) => {
      if (ad.slice(0, 1) == herfArr[0]) {
        herfArr.push(ad);
      }
    });
  });


  newLetArr.forEach((item) => {
    content.innerHTML += `<div id ="${item[0]}"></div>`;
    item.forEach((e) => {

      document.querySelector(`#${item[0]}`).innerHTML +=   
       e != item[0] 

       ? `<a href="authorDetails.html?id=${data.find((element) => element.author === e).id}"
           class="block text-myred cursor-pointer hover:text-red-700">${e}</a>`

       : `<div>${e}</div>`

      });
    });
    
}


        