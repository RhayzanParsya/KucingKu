
// ==================================
// FITUR PENCARIAN KUCING
// ==================================

const searchInput = document.getElementById("searchInput");
const catCards = document.querySelectorAll(".card");
const clearButton = document.getElementById("clearButton");
const noResults = document.getElementById("noResults");
const categoryFilter = document.getElementById("categoryFilter");
const resultCount = document.getElementById("resultCount");

function filterCats() {
    const searchValue = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;

    let found = false;
    let visibleCount = 0;

    catCards.forEach(function(card) {
        const catName = card.dataset.name;

        const matchesSearch = catName.includes(searchValue);
        const matchesCategory =
            selectedCategory === "all" ||
            catName === selectedCategory;

        if (matchesSearch && matchesCategory) {
            card.style.display = "block";
            found = true;
            visibleCount++;
        } else {
            card.style.display = "none";
        }
    });

    noResults.style.display = found ? "none" : "block";
    resultCount.textContent = visibleCount + " Kucing Ditemukan";
}

searchInput.addEventListener("input", filterCats);
categoryFilter.addEventListener("change", filterCats);

clearButton.addEventListener("click", function() {
    searchInput.value = "";
    categoryFilter.value = "all";
    filterCats();
});

filterCats();


// ==================================
// TOMBOL KEMBALI KE ATAS
// ==================================

const backToTop = document.getElementById("backToTop");

backToTop.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

window.addEventListener("scroll", function() {
    backToTop.style.display =
        window.scrollY > 200 ? "block" : "none";
});


// ==================================
// INTERAKSI CAT MASCOT
// ==================================

const catMascotButton = document.getElementById("catMascotButton");
const catBubble = document.getElementById("catBubble");

const catMessages = [
    "Meong! Udah makan belum hooman?",
    "Aku tadi lihat cicak. Sayangnya dia terlalu cepat.",
    "Aku bukan gendut, aku fluffy.",
    "Hmm... mencurigakan. Kamu belum kasih aku ikan.",
    "Aku sedang sibuk. Sibuk tidak melakukan apa-apa.",
    "Meong! Pinjem 100 ribu dong.",
    "Aku mau tidur 5 menit. (3 jam kemudian)",
    "Jangan berisik, aku sedang mikirin kehidupan.",
    "Aku punya rahasia... tapi aku lupa.",
    "Kok diliatin? Ada yang salah sama mukaku?",
    "Hari ini cocok untuk makan dan tidur."
];

let lastMessageIndex = -1;
let clickCount = 0;
let bubbleTimer;

catMascotButton.addEventListener("click", function() {
    if (catBubble.classList.contains("show")) {
        catBubble.classList.remove("show");
        clearTimeout(bubbleTimer);
        return;
    }

    clickCount++;

    let message = "";

    if (clickCount === 3) {
        message = "YEAY! Kamu balik lagi! Aku jadi senang deh! ฅ^•ﻌ•^ฅ";
        catBubble.classList.add("happy");
        catBubble.classList.remove("annoyed");
    } else if (clickCount === 5) {
        message = "WOI WOI! Jangan diklik terus! Aku bukan tombol lift 😾";
        catBubble.classList.add("annoyed");
        catBubble.classList.remove("happy");
        clickCount = 0;
    } else {
        let randomIndex;

        do {
            randomIndex = Math.floor(Math.random() * catMessages.length);
        } while (randomIndex === lastMessageIndex);

        lastMessageIndex = randomIndex;
        message = catMessages[randomIndex];

        catBubble.classList.remove("happy", "annoyed");
    }

    catBubble.textContent = message;
    catBubble.classList.add("show");

    clearTimeout(bubbleTimer);

    bubbleTimer = setTimeout(function() {
        catBubble.classList.remove("show");
    }, 4000);
});


// ==================================
// FITUR KASIH MAKAN KUCING
// ==================================

const feedCatButton = document.getElementById("feedCatButton");

let canFeed = true;

feedCatButton.addEventListener("click", function() {
    if (!canFeed) {
        catBubble.textContent = "SABAR DONGG! Aku masih kenyang 😹";
        catBubble.classList.add("show");

        clearTimeout(bubbleTimer);
        bubbleTimer = setTimeout(function() {
            catBubble.classList.remove("show");
        }, 4000);

        return;
    }

    canFeed = false;

    const foodMessages = [
        "NYAMMM! ENAK BANGET! LAGI DONGG!",
        "Wahhh ikan favoritku! Makasih hooman! 🐟",
        "Kamu memang hooman terbaik!",
        "Kriuk kriuk... eh, kok udah habis?",
        "AKU SUKA KAMU! Terutama kalau bawa makanan."
    ];

    const randomFoodMessage =
        foodMessages[Math.floor(Math.random() * foodMessages.length)];

    catBubble.textContent = randomFoodMessage;
    catBubble.classList.remove("happy", "annoyed");
    catBubble.classList.add("show");

    clearTimeout(bubbleTimer);

    bubbleTimer = setTimeout(function() {
        catBubble.classList.remove("show");
    }, 4000);

    setTimeout(function() {
        canFeed = true;
    }, 5000);
});


// ==================================
// IKAN RANDOM YANG BERENANG
// ==================================

const MAX_FISH = 3;
const fishEmojis = ["🐟", "🐠", "🐡"];

function createRandomFish() {

    // Batasi jumlah ikan maksimal 3
    if (document.querySelectorAll(".floating-fish").length >= MAX_FISH) {
        return;
    }

    const fish = document.createElement("span");

    fish.textContent =
        fishEmojis[Math.floor(Math.random() * fishEmojis.length)];

    fish.classList.add("floating-fish");

    let x = Math.random() * (window.innerWidth - 60);
    let y = 100 + Math.random() * Math.max(50, window.innerHeight - 250);

    fish.style.left = x + "px";
    fish.style.top = y + "px";

    document.body.appendChild(fish);

    let swimming = true;
    let swimTimer;

    // Ikan berenang ke posisi random berikutnya
    function swim() {
        if (!swimming) return;

        const newX = Math.random() * (window.innerWidth - 60);
        const newY = 100 + Math.random() *
            Math.max(50, window.innerHeight - 250);

        // Menghadap arah gerakan
        fish.style.transform =
            newX > x ? "scaleX(1)" : "scaleX(-1)";

        x = newX;
        y = newY;

        fish.style.left = x + "px";
        fish.style.top = y + "px";

        swimTimer = setTimeout(swim, 1600 + Math.random() * 1800);
    }

    // Mulai berenang
    swimTimer = setTimeout(swim, 700);

    // Klik ikan untuk memberi makan kucing
    fish.addEventListener("click", function() {

        if (!swimming) return;

        swimming = false;
        clearTimeout(swimTimer);

        fish.classList.add("caught");

        const cat = document.querySelector(".cat-Mascot");
        const catPosition = cat.getBoundingClientRect();

        const startX = parseFloat(fish.style.left);
        const startY = parseFloat(fish.style.top);

        const targetX = catPosition.left + 45;
        const targetY = catPosition.top + 30;

        // Jalur ikan mendekati kucing secara bertahap
        const destinations = [
            {
                x: startX + (targetX - startX) * 0.35,
                y: startY + (targetY - startY) * 0.35 - 50
            },
            {
                x: startX + (targetX - startX) * 0.70,
                y: startY + (targetY - startY) * 0.70 + 20
            },
            {
                x: targetX,
                y: targetY
            }
        ];

        let step = 0;

        function approachCat() {
            if (step >= destinations.length) {

                setTimeout(function() {
                    fish.remove();
                    feedCatButton.click();
                }, 250);

                return;
            }

            const destination = destinations[step];

            fish.style.transform =
                destination.x > parseFloat(fish.style.left)
                    ? "scaleX(1)"
                    : "scaleX(-1)";

            fish.style.left = destination.x + "px";
            fish.style.top = destination.y + "px";

            step++;

            setTimeout(approachCat, 750);
        }

        approachCat();
    });
}

// Munculkan ikan pertama
createRandomFish();

// Cek setiap 4 detik, ikan baru muncul jika slot masih tersedia
setInterval(function() {
    createRandomFish();
}, 4000);
