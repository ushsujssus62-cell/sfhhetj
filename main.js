// 1. Vaqtni yangilash funksiyasi
function updateClock() {
    const hozir = new Date();

    // Ma'lumotlarni olish
    let h = hozir.getHours();
    let m = hozir.getMinutes();
    let s = hozir.getSeconds();

    // Raqamlar 10 dan kichik bo'lsa, oldiga "0" qo'shish (Ternary operator)
    h = h < 10 ? "0" + h : h;
    m = m < 10 ? "0" + m : m;
    s = s < 10 ? "0" + s : s;

    // DOM-ga chiqarish
    document.getElementById("hour").textContent = h;
    document.getElementById("minute").textContent = m;
    document.getElementById("second").textContent = s;

    // Sanani chiqarish
    const variantlar = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById("full-date").textContent = hozir.toLocaleDateString('uz-UZ', variantlar);
}

// 2. Har soniyada updateClock funksiyasini ishga tushirish
setInterval(updateClock, 1000);

// Sahifa yuklanganda darhol bir marta ishga tushsin
updateClock();

// 3. Dark Mode funksiyasi (onclick uchun)
function toggleTheme() {
    const html = document.documentElement;
    const icon = document.getElementById("theme-icon");
    
    if (html.getAttribute("data-theme") === "light") {
        html.setAttribute("data-theme", "dark");
        icon.textContent = "☀️";
    } else {
        html.setAttribute("data-theme", "light");
        icon.textContent = "🌙";
    }
}