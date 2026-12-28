"use strict"
const mobileMenuBtn = document.querySelector("#mobileMenuBtn");
const mobileMegaMenu = document.querySelector("#mobileMegaMenu");
const closeMobileMenu = document.querySelector("#closeMobileMenu");
mobileMenuBtn.addEventListener("click", () => {
    mobileMegaMenu.classList.add("active");
});
closeMobileMenu.addEventListener("click", () => {
    mobileMegaMenu.classList.remove("active");
});
const themeToggle = document.querySelector("#themeToggle");
const themeDarkIcon = document.querySelector("#themeDarkIcon");
const themeLightIcon = document.querySelector("#themeLightIcon");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)");
if (prefersDark.matches) {
    document.body.classList.add("dark");
    themeDarkIcon.classList.add("active");
    themeLightIcon.classList.remove("active");
} else {
    document.body.classList.remove("dark");
    themeDarkIcon.classList.remove("active");
    themeLightIcon.classList.add("active");
}
themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    themeDarkIcon.classList.toggle("active");
    themeLightIcon.classList.toggle("active");
});
const carpetMenu = document.querySelector(".carpetMenu");
const megaMenu = document.querySelector(".megaMenu");
const timer = document.querySelector("#seconds");
carpetMenu.addEventListener("click", () => {
    megaMenu.classList.toggle("active");
    let seconds = 0;
setInterval(() => {
    seconds++;
    timer.textContent = seconds;
}, 1000);
});
const currentDate = document.querySelector("#currentDate");
setInterval(() => {
    currentDate.textContent = new Date().toLocaleString();
}, 1000);
const productsTrack = document.querySelector("#productsTrack");
const productsNext = document.querySelector("#productsNext");
const productsPrev = document.querySelector("#productsPrev");
const productMain=async () => {
    try {
        const res = await fetch("https://fakestoreapi.com/products");
        if(!res.ok){
            throw new Error("failed to fetch")
        }
        const data = await res.json();
        productsTrack.innerHTML = data.slice(0, 12).map((c) => `
            <div class="product-card flex-none w-[calc((100%-10rem)/6)]">
                <img src="${c.image}"
                    class="w-full h-[250px] object-contain border-2 border-[#333] rounded-2xl p-3"
                    alt="">
                <span class="block text-center mt-5 text-base">فرش، تابلو، همه چیز</span>
                <p class="text-center text-[#58b9b3] font-bold text-xl mt-12">
                    ۰ ریال
                </p>
            </div>
        `).join("")
        const productCards = document.querySelectorAll("#productsTrack > div");
        let productIndex = 0;
        const moveProductsSlider = () => {
    productsTrack.style.transform = `translateX(${productIndex * (productCards[0].offsetWidth + 32)}px)`;
};
        productsNext.addEventListener("click", () => {
    if (productIndex > 0) {
        productIndex--;
        moveProductsSlider();
    }
});
productsPrev.addEventListener("click", () => {
    if (productIndex < productCards.length - Math.floor(productsTrack.parentElement.offsetWidth / (productCards[0].offsetWidth + 32)))
        {
        productIndex++;
        moveProductsSlider();
    }
});
    } catch (error) {
        console.log("خطا در دریافت محصولات:", error);
    }
};
productMain();
const contractTrack = document.querySelector("#contractTrack");
const contractNext = document.querySelector("#contractNext");
const contractPrev = document.querySelector("#contractPrev");
const contractCards = document.querySelectorAll("#contractTrack > div");
let contractIndex = 0;
const contractSlider = () => {
    // jomle transform zir az ai gerefte shode
    contractTrack.style.transform = `translateX(${contractIndex * (contractCards[0].offsetWidth + 32)}px)`;
};
contractNext.addEventListener("click", () => {
    if (contractIndex < 3) {
        contractIndex++;
        contractSlider();
    }
});
contractPrev.addEventListener("click", () => {
    if (contractIndex > 0) {
        contractIndex--;
        contractSlider();
    }
});
const newsTrack = document.querySelector("#newsTrack");
const nextBtn = document.querySelector("#newsNext");
const prevBtn = document.querySelector("#newsPrev");
let currentIndex = 0;
const newsCards = document.querySelectorAll("#newsTrack > div");
const moveSlider = () => {
    newsTrack.style.transform = `translateX(${currentIndex * (newsCards[0].offsetWidth + 32)}px)`;
};
nextBtn.addEventListener("click", () => {
    if (currentIndex < newsCards.length - 3) {
        currentIndex++;
        moveSlider();
    }
});
prevBtn.addEventListener("click", () => {
    if (currentIndex > 0) {
        currentIndex--;
        moveSlider();
    }
});
// این یکی رو با هوش مصنوعی زدم میخواست که یک دکمه ای باشه زدم روش برگرده بره اول صفحه
const backTopBtn = document.querySelector(".footer-back-top-btn");
backTopBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
const aboutText = document.querySelector(".footer-about-text");
const moreBtn = document.querySelector(".footer-more-btn");
const moreLabel = document.querySelector(".footer-more-label");
const moreIcon = document.querySelector(".footer-more-icon");
const originalText = aboutText.textContent;
const moreText = `
راحت ترین راه خرید فرش برای هموطنان عزیز فراهم شده است.
داستان شهر فرش:
داستان شهرفرش از تیرماه ۱۳۹۲ با این هدف آغاز شد: جمع‌آوری و عرضه تمامی برندهای معتبر و مطرح ایرانی در زمینه تولید فرش، و ارائه باکیفیت‌ترین انواع فرش‌های تماشایی، و حالا امروز با سه شعبه در تهران و یک شعبه در شمال کشور این داستان ادامه دادنی‌ست، داستان خرید آسان و راحتِ فرش برای مشتری.
اهداف و اولویت های شهر فرش
تضمین قیمت فرش و تضمین کیفیت فرش از ابتدای فعالیت شهرفرش دو اولویت اصلی ما بود اما تماشای استقبال شما هم وطنان عزیز ما رابه اولویت سوم رساند، یعنی فروش اقساطی فرش. پس شهرفرش را با تضمین قیمت، تضمین کیفیت و فروش اقساطی به خاطر بسپارید.
بسیاری از برندهای عرضه شده در شهر فرش در فروشگاه های دیگر هم به مشتریان ارائه می شوند .اما پایین‌ترین نرخ محصولاتشان در شهر فرش به شما عرضه می‌شود؛ حجم خرید شهرفرش از تولیدکنندگان و نبودِ واسطه از دلایل فروش فرش با قیمتی واقعی و تضمین شده به مشتری‌ست.
هم چنین ضمانت ۵ ساله کیفیت کالا و امکان تعویض فرش تا پنج روز بعد از خرید، امکان ویژه شهرفرش برای راحتی خیال شماست.
`;
moreBtn.addEventListener("click", () => {
    if (moreLabel.textContent === "مطالعه بیشتر") {
        aboutText.textContent = originalText + moreText;
        moreLabel.textContent = "مطالعه کمتر";
    } else {
        aboutText.textContent = originalText;
        moreLabel.textContent = "مطالعه بیشتر";
    }
    moreIcon.classList.toggle("bx-rotate-180");
});