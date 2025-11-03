document.addEventListener("DOMContentLoaded", () => {
let currentPage = 1;
const totalPages = 3;

function showPage(page) {
    document.querySelectorAll('.page').forEach((p, i) => {
        p.classList.remove('active');
        if (i === page - 1) p.classList.add('active');
    });
}

// التنقل بين الصفحات

document.getElementById("next1").onclick = () => { currentPage = 2; showPage(currentPage); };
document.getElementById("next2").onclick = () => { currentPage = 3; showPage(currentPage); };
document.getElementById("back2").onclick = () => { currentPage = 1; showPage(currentPage); };
document.getElementById("back3").onclick = () => { currentPage = 2; showPage(currentPage); };

// كود كوب المياه

let waterLevel = 0;
const water = document.getElementById("water");

document.getElementById("drinkBtn").onclick = () => {
    if (waterLevel < 100) {
        waterLevel += 20;
        water.style.height = waterLevel + "%";
    }
    if (waterLevel >= 100) {
        alert("برافو! كده جسمك مبسوط بالمياه 💧");
    }
};

// زر إعادة التعيين

document.getElementById("resetBtn").onclick = () => {
    waterLevel = 0;
    water.style.height = "0%";
};
});