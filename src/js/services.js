const BASE_URL = "http://localhost:3000/";

async function getData(endpoint) {
  const res = await fetch(BASE_URL + endpoint);
  const data = await res.json();
  return data;
}

async function getDataById(id) {
  const res = await fetch(BASE_URL + "books/" + id);
  const data = await res.json();
  return data;
}

export { getData, getDataById };
