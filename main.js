// Karta qo‘shish tugmasi
let btn = document.querySelector(".button");
if (btn) {
  btn.addEventListener("click", () => {
    window.location.href = "./add.html";
  });
}

// Karta saqlangan bo‘lsa, ko‘rsatish
const savedCard = localStorage.getItem("userCard");
if (savedCard) {
  const formatted = savedCard.replace(/^(\d{4})\d{8}(\d{4})$/, "$1 **** **** $2");
  document.querySelector(".card-number").textContent = formatted;
  document.querySelector(".button").style.display = "none";
}

// Balansni yangilash
let savemoney = localStorage.getItem("narh");
if (savemoney) {
  document.querySelector(".balance").innerHTML = `${savemoney} <small>UZS</small>`;
}

// Vaqtni chiqarish
function updateTime() {
  const now = new Date();
  document.querySelector(".time").textContent =
    now.getHours().toString().padStart(2, "0") + ":" +
    now.getMinutes().toString().padStart(2, "0");
}
updateTime();
setInterval(updateTime, 30000);

// To‘ldirish sahifasiga o‘tish
let btn2 = document.querySelector("#btn");
if (btn2) {
  btn2.addEventListener("click", () => {
    window.location.href = "./tel.html";
  });
}
