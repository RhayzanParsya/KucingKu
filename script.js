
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
    const searchValue = searchInput.value.toLowerCase().trim();
    const selectedCategory = categoryFilter.value;

    let visibleCount = 0;

    catCards.forEach(function(card) {
        const catName = card.dataset.name;

        const matchesSearch = catName.includes(searchValue);
        const matchesCategory =
            selectedCategory === "all" ||
            catName === selectedCategory;

        if (matchesSearch && matchesCategory) {
            card.style.display = "block";
            visibleCount++;
        } else {
            card.style.display = "none";
        }
    });

    noResults.style.display = visibleCount === 0 ? "block" : "none";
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
// DATA DETAIL KUCING
// ==================================

const catDetails = {
    "persian": {
        origin: "Iran (Persia)",
        personality: "Tenang, lembut, penyayang",
        coat: "Panjang dan tebal",
        size: "Sedang",
        lifespan: "12–17 tahun",
        care: "Tinggi",
        activity: "Rendah",
        fact: "Kucing Persian dikenal dengan wajah bulat dan hidung pesek yang menjadi ciri khasnya."
    },

    "maine coon": {
        origin: "Amerika Serikat",
        personality: "Ramah, cerdas, aktif",
        coat: "Panjang dan tebal",
        size: "Besar",
        lifespan: "12–15 tahun",
        care: "Sedang",
        activity: "Tinggi",
        fact: "Maine Coon termasuk salah satu ras kucing domestik terbesar di dunia."
    },

    "siamese": {
        origin: "Thailand",
        personality: "Vokal, aktif, sosial",
        coat: "Pendek dan halus",
        size: "Sedang",
        lifespan: "15–20 tahun",
        care: "Rendah",
        activity: "Tinggi",
        fact: "Kucing Siamese terkenal dengan mata birunya dan pola warna gelap di bagian wajah, telinga, kaki, serta ekor."
    },

    "calico": {
        origin: "Tidak spesifik",
        personality: "Beragam, sering aktif",
        coat: "Pendek atau sedang",
        size: "Beragam",
        lifespan: "12–16 tahun",
        care: "Sedang",
        activity: "Beragam",
        fact: "Calico bukan ras khusus, melainkan pola warna bulu tiga warna. Kebanyakan kucing Calico berjenis kelamin betina."
    },

    "domestic": {
        origin: "Beragam",
        personality: "Beragam sesuai individu",
        coat: "Pendek atau panjang",
        size: "Beragam",
        lifespan: "12–18 tahun",
        care: "Beragam",
        activity: "Beragam",
        fact: "Domestic cat memiliki variasi bentuk tubuh, warna, dan karakter yang sangat beragam."
    },

    "tuxedo": {
        origin: "Tidak spesifik",
        personality: "Beragam sesuai individu",
        coat: "Umumnya pendek",
        size: "Beragam",
        lifespan: "12–18 tahun",
        care: "Sedang",
        activity: "Beragam",
        fact: "Tuxedo bukan ras khusus. Namanya berasal dari pola bulu hitam dan putih yang terlihat seperti memakai jas."
    },

    "british shorthair": {
        origin: "Inggris",
        personality: "Tenang, mandiri, ramah",
        coat: "Pendek dan padat",
        size: "Sedang hingga besar",
        lifespan: "12–20 tahun",
        care: "Sedang",
        activity: "Sedang",
        fact: "British Shorthair terkenal dengan pipi chubby, tubuh kokoh, dan wajahnya yang membulat."
    },

    "sphynx": {
        origin: "Kanada",
        personality: "Ramah, aktif, suka perhatian",
        coat: "Hampir tidak berbulu",
        size: "Sedang",
        lifespan: "8–14 tahun",
        care: "Tinggi",
        activity: "Tinggi",
        fact: "Walaupun terlihat tidak berbulu, kulit Sphynx sebenarnya memiliki lapisan bulu sangat halus seperti beludru."
    }
};


// ==================================
// FITUR CAT DETAIL POPUP
// ==================================

const catModal = document.getElementById("catModal");
const closeModal = document.getElementById("closeModal");

const modalImage = document.getElementById("modalImage");
const modalName = document.getElementById("modalName");
const modalDescription = document.getElementById("modalDescription");

const modalOrigin = document.getElementById("modalOrigin");
const modalPersonality = document.getElementById("modalPersonality");
const modalCoat = document.getElementById("modalCoat");
const modalSize = document.getElementById("modalSize");
const modalLifespan = document.getElementById("modalLifespan");
const modalCare = document.getElementById("modalCare");
const modalActivity = document.getElementById("modalActivity");
const modalFact = document.getElementById("modalFact");

catCards.forEach(function(card) {
    card.addEventListener("click", function(event) {
        event.preventDefault();

        const catName = card.dataset.name;
        const details = catDetails[catName];

        if (!details) return;

        const image = card.querySelector(".card-image img");
        const name = card.querySelector("h3").textContent;
        const description = card.querySelector(".card-content p").textContent;

        modalImage.src = image.src;
        modalImage.alt = name;

        modalName.textContent = name;
        modalDescription.textContent = description;

        modalOrigin.textContent = details.origin;
        modalPersonality.textContent = details.personality;
        modalCoat.textContent = details.coat;
        modalSize.textContent = details.size;
        modalLifespan.textContent = details.lifespan;
        modalCare.textContent = details.care;
        modalActivity.textContent = details.activity;
        modalFact.textContent = details.fact;

        catModal.classList.add("active");
        document.body.style.overflow = "hidden";
    });
});

function closeCatModal() {
    catModal.classList.remove("active");
    document.body.style.overflow = "";
}

closeModal.addEventListener("click", closeCatModal);

catModal.addEventListener("click", function(event) {
    if (event.target === catModal) {
        closeCatModal();
    }
});

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape" && catModal.classList.contains("active")) {
        closeCatModal();
    }
});


// ==================================
// SCROLL REVEAL ANIMATION
// ==================================

const revealElements = document.querySelectorAll(
    ".section-heading, .search-panel, .card, .about-visual, .about-content"
);

revealElements.forEach(function(element) {
    element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver(function(entries, observer) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("show-reveal");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

revealElements.forEach(function(element) {
    revealObserver.observe(element);
});


// ==================================
// NAVBAR ACTIVE SECTION
// ==================================

const sections = document.querySelectorAll("#home, #cats, #compare, #about");
const navLinks = document.querySelectorAll("nav ul a");

function updateActiveNav() {
    let currentSection = "";

    sections.forEach(function(section) {
        const sectionTop = section.offsetTop - 150;
        const sectionBottom = sectionTop + section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionBottom
        ) {
            currentSection = section.getAttribute("id");
        }
    });

    navLinks.forEach(function(link) {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }
    });
}

window.addEventListener("scroll", updateActiveNav);
updateActiveNav();


// ==================================
// CAT COMPARISON
// ==================================

const catSelect1 = document.getElementById("catSelect1");
const catSelect2 = document.getElementById("catSelect2");
const comparisonResult = document.getElementById("comparisonResult");

function getCatComparisonData(catName) {
    const card = document.querySelector(
        `.card[data-name="${catName}"]`
    );

    const details = catDetails[catName];

    if (!card || !details) return null;

    return {
        name: card.querySelector("h3").textContent,
        image: card.querySelector(".card-image img").src,
        description: card.querySelector(".card-content p").textContent,
        origin: details.origin,
        personality: details.personality,
        coat: details.coat,
        size: details.size,
        lifespan: details.lifespan,
        care: details.care,
        activity: details.activity,
        fact: details.fact
    };
}

function createComparisonCard(cat) {
    return `
        <div class="comparison-card">
            <img src="${cat.image}" alt="${cat.name}">

            <div class="comparison-card-content">
                <h3>${cat.name}</h3>

                <div class="comparison-fact">
                    <span>Asal</span>
                    <strong>${cat.origin}</strong>
                </div>

                <div class="comparison-fact">
                    <span>Karakter</span>
                    <strong>${cat.personality}</strong>
                </div>

                <div class="comparison-fact">
                    <span>Jenis Bulu</span>
                    <strong>${cat.coat}</strong>
                </div>

                <div class="comparison-fact">
                    <span>Ukuran Tubuh</span>
                    <strong>${cat.size}</strong>
                </div>

                <div class="comparison-fact">
                    <span>Rentang Usia Hidup</span>
                    <strong>${cat.lifespan}</strong>
                </div>

                <div class="comparison-fact">
                    <span>Tingkat Perawatan</span>
                    <strong>${cat.care}</strong>
                </div>

                <div class="comparison-fact">
                    <span>Tingkat Aktivitas</span>
                    <strong>${cat.activity}</strong>
                </div>

                <div class="comparison-fact">
                    <span>Fakta Menarik</span>
                    <strong>${cat.fact}</strong>
                </div>
            </div>
        </div>
    `;
}

function compareCats() {
    const firstCat = catSelect1.value;
    const secondCat = catSelect2.value;

    if (firstCat === secondCat) {
        comparisonResult.innerHTML = `
            <p>Pilih dua jenis kucing yang berbeda untuk membandingkan.</p>
        `;
        return;
    }

    const cat1 = getCatComparisonData(firstCat);
    const cat2 = getCatComparisonData(secondCat);

    if (!cat1 || !cat2) return;

    const differences = [
        { label: "Asal", first: cat1.origin, second: cat2.origin },
        { label: "Karakter", first: cat1.personality, second: cat2.personality },
        { label: "Jenis Bulu", first: cat1.coat, second: cat2.coat },
        { label: "Ukuran Tubuh", first: cat1.size, second: cat2.size },
        { label: "Usia Hidup", first: cat1.lifespan, second: cat2.lifespan },
        { label: "Perawatan", first: cat1.care, second: cat2.care },
        { label: "Aktivitas", first: cat1.activity, second: cat2.activity }
    ];

    const comparisonRows = differences.map(function(item) {
        const isSame = item.first === item.second;

        return `
            <div class="comparison-row">
                <span class="comparison-label">${item.label}</span>
                <strong>${item.first}</strong>
                <span class="comparison-status ${isSame ? "same" : "different"}">
                    ${isSame ? "Sama" : "Berbeda"}
                </span>
                <strong>${item.second}</strong>
            </div>
        `;
    }).join("");

    comparisonResult.innerHTML = `
        <div class="comparison-cards">
            ${createComparisonCard(cat1)}
            ${createComparisonCard(cat2)}
        </div>

        <div class="comparison-summary">
            <h3>Apa yang membedakan mereka?</h3>
            <p>Berikut perbandingan karakteristik kedua jenis kucing.</p>
            ${comparisonRows}
        </div>
    `;
}

catSelect1.addEventListener("change", compareCats);
catSelect2.addEventListener("change", compareCats);

compareCats();


// ==================================
// CAT FOOD PLAYGROUND
// ==================================

(() => {

    const playground = document.getElementById("foodPlayground");
    const foodItems = document.querySelectorAll(".food-item");

    const foodModal = document.getElementById("foodModal");
    const closeFoodModal = document.getElementById("closeFoodModal");

    const mascot = document.querySelector(".cat-Mascot");
    const bubble = document.getElementById("catBubble");

    if (!playground || !foodModal || !mascot || !bubble) return;


    // ==================================
    // DATA MAKANAN KUCING
    // ==================================

    const foodData = {

        salmon: {
            name: "Ikan Salmon",
            status: "Aman jika dimasak dengan benar",
            description: "Salmon mengandung protein dan omega-3. Berikan sesekali sebagai makanan tambahan.",
            preference: "Umumnya disukai",
            positive: "Protein dan omega-3",
            negative: "Mentah atau berbumbu berisiko",
            serving: "Matang, tanpa tulang dan bumbu",
            safe: true,
            reaction: "Miawww! Enak banget! Makasih ya! 🐟"
        },

        chicken: {
            name: "Daging Ayam",
            status: "Aman jika dimasak dengan benar",
            description: "Ayam merupakan sumber protein yang baik. Pastikan matang sempurna dan tanpa bumbu.",
            preference: "Umumnya disukai",
            positive: "Sumber protein",
            negative: "Tulang dan bumbu berbahaya",
            serving: "Rebus matang, tanpa tulang dan bumbu",
            safe: true,
            reaction: "MEONG! Ayam kesukaanku! 🍗"
        },

        tuna: {
            name: "Ikan Tuna",
            status: "Boleh sesekali",
            description: "Tuna biasanya disukai kucing, tetapi jangan dijadikan makanan utama karena risiko merkuri dan ketidakseimbangan nutrisi.",
            preference: "Banyak kucing menyukainya",
            positive: "Protein",
            negative: "Risiko merkuri jika berlebihan",
            serving: "Matang, tanpa garam dan bumbu",
            safe: true,
            reaction: "Wahhh tuna! Aku suka! Jangan kebanyakan ya! 🐟"
        },

        egg: {
            name: "Telur",
            status: "Aman jika matang",
            description: "Telur mengandung protein. Hindari telur mentah karena berisiko membawa bakteri.",
            preference: "Tergantung kucing",
            positive: "Protein dan nutrisi",
            negative: "Mentah berisiko membawa bakteri",
            serving: "Matang sempurna, tanpa bumbu",
            safe: true,
            reaction: "Miaw! Telur juga enak! 🥚"
        },

        milk: {
            name: "Susu Sapi",
            status: "Tidak disarankan",
            description: "Banyak kucing dewasa sulit mencerna laktosa dalam susu sapi sehingga dapat mengalami gangguan pencernaan.",
            preference: "Sebagian kucing menyukainya",
            positive: "Tidak diperlukan",
            negative: "Dapat menyebabkan diare dan sakit perut",
            serving: "Sebaiknya berikan air putih",
            safe: false,
            reaction: "Eits! Aku nggak butuh susu sapi. Bisa bikin perutku sakit! 🥛"
        },

        chocolate: {
            name: "Cokelat",
            status: "BERBAHAYA",
            description: "Cokelat mengandung theobromine dan kafein yang beracun bagi kucing. Jangan pernah memberikannya.",
            preference: "Jangan diberikan",
            positive: "Tidak ada manfaat",
            negative: "Dapat menyebabkan keracunan serius",
            serving: "JANGAN DIBERIKAN",
            safe: false,
            reaction: "MEONG! JANGAN! Cokelat beracun buat aku! 🚫"
        },

        strawberry: {
            name: "Stroberi",
            status: "Tidak beracun, tetapi tidak diperlukan",
            description: "Stroberi bukan makanan beracun bagi kucing, tetapi tidak dibutuhkan dalam makanan utama mereka.",
            preference: "Tidak semua kucing tertarik",
            positive: "Mengandung serat dan air",
            negative: "Terlalu banyak dapat mengganggu pencernaan",
            serving: "Sedikit saja, dicuci dan tanpa daun",
            safe: true,
            reaction: "Wah, buah? Boleh sedikit aja ya! 🍓"
        },

        onion: {
            name: "Bawang",
            status: "BERACUN",
            description: "Bawang dapat merusak sel darah merah kucing dan menyebabkan anemia. Semua bentuk bawang berbahaya.",
            preference: "Jangan diberikan",
            positive: "Tidak ada manfaat",
            negative: "Dapat menyebabkan anemia dan keracunan",
            serving: "JANGAN DIBERIKAN",
            safe: false,
            reaction: "MEONG! Jauhkan bawang dariku! Itu beracun! 🚫"
        },

        // MAKANAN BARU: UBI BAKAR
        sweetPotato: {
            name: "Ubi Bakar",
            status: "Aman dalam jumlah kecil",
            description: "Ubi jalar yang sudah matang dan polos umumnya tidak beracun bagi kucing. Namun, kucing tidak membutuhkan ubi sebagai makanan utama karena kebutuhan nutrisinya berasal dari protein hewani.",
            preference: "Tergantung kucing",
            positive: "Mengandung serat dan karbohidrat",
            negative: "Terlalu banyak dapat mengganggu pencernaan",
            serving: "Matang, tanpa kulit keras, gula, garam, mentega, atau topping. Berikan sedikit saja sesekali.",
            safe: true,
            reaction: "MEONG! Ubi bakar?! Aku mau coba sedikit! 🍠"
        }

    };


    // ==================================
    // POSISI MAKANAN RESPONSIVE
    // ==================================

    function randomizeFoodPositions() {

        const isMobile = window.innerWidth <= 768;

        const pageWidth = document.documentElement.clientWidth;

        const pageHeight = Math.max(
            document.body.scrollHeight,
            document.documentElement.scrollHeight
        );

        const itemSize = isMobile ? 32 : 85;
        const margin = isMobile ? 2 : 12;

        playground.style.height = pageHeight + "px";

        const shuffledItems = Array.from(foodItems);

        // Acak urutan makanan.
        for (let i = shuffledItems.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));

            [shuffledItems[i], shuffledItems[j]] =
                [shuffledItems[j], shuffledItems[i]];
        }

        const totalItems = shuffledItems.length;

        shuffledItems.forEach(function(item, index) {

            const sectionHeight = pageHeight / totalItems;

            const sectionStart = index * sectionHeight;
            const sectionEnd = (index + 1) * sectionHeight;

            const availableHeight = Math.max(
                0,
                sectionEnd - sectionStart - itemSize
            );

            let top = sectionStart +
                Math.random() * availableHeight;

            top = Math.max(110, top);

            let left;

            if (isMobile) {

                // HP: makanan hanya berada di pinggir layar.
                const side = index % 2 === 0 ? "left" : "right";

                if (side === "left") {
                    left = margin;
                } else {
                    left = pageWidth - itemSize - margin;
                }

            } else {

                // Desktop: posisi acak di sisi kiri dan kanan.
                const edgeWidth = Math.min(140, pageWidth * 0.16);

                const side = index % 2 === 0 ? "left" : "right";

                if (side === "left") {
                    left = margin +
                        Math.random() * Math.max(0, edgeWidth - itemSize);
                } else {
                    left = pageWidth - itemSize - margin -
                        Math.random() * Math.max(0, edgeWidth - itemSize);
                }

            }

            left = Math.max(
                margin,
                Math.min(left, pageWidth - itemSize - margin)
            );

            item.style.width = itemSize + "px";
            item.style.height = itemSize + "px";
            item.style.left = left + "px";
            item.style.top = top + "px";

            // Simpan posisi awal untuk kebutuhan drag.
            item.dataset.originalLeft = left;
            item.dataset.originalTop = top;

        });

    }


    // ==================================
    // POPUP DETAIL MAKANAN
    // ==================================

    function openFoodModal(foodKey) {

        const food = foodData[foodKey];

        if (!food) return;

        const item = document.querySelector(
            `.food-item[data-food="${foodKey}"]`
        );

        if (!item) return;

        const image = item.querySelector("img");

        document.getElementById("foodModalImage").src = image.src;
        document.getElementById("foodModalImage").alt = food.name;

        document.getElementById("foodModalName").textContent = food.name;

        const status = document.getElementById("foodModalStatus");

        status.textContent = food.status;

        status.style.background = food.safe ? "#e8f0df" : "#f8dfd9";
        status.style.color = food.safe ? "#557044" : "#a13e32";

        document.getElementById("foodModalDescription").textContent =
            food.description;

        document.getElementById("foodPreference").textContent =
            food.preference;

        document.getElementById("foodPositive").textContent =
            food.positive;

        document.getElementById("foodNegative").textContent =
            food.negative;

        document.getElementById("foodServing").textContent =
            food.serving;

        foodModal.classList.add("active");

    }


    foodItems.forEach(function(item) {

        item.addEventListener("click", function() {

            if (item.dataset.wasDragged === "true") {
                item.dataset.wasDragged = "false";
                return;
            }

            openFoodModal(item.dataset.food);

        });

    });


    function closeFoodPopup() {
        foodModal.classList.remove("active");
    }

    closeFoodModal.addEventListener("click", closeFoodPopup);

    foodModal.addEventListener("click", function(event) {
        if (event.target === foodModal) {
            closeFoodPopup();
        }
    });

    document.addEventListener("keydown", function(event) {
        if (event.key === "Escape") {
            closeFoodPopup();
        }
    });


    // ==================================
    // DRAG AND DROP KE MASCOT
    // ==================================

    let activeFood = null;

    let startX = 0;
    let startY = 0;

    let originalLeft = 0;
    let originalTop = 0;

    let isDragging = false;

    let reactionTimer;


    function resetFood(item) {

        item.style.left = originalLeft + "px";
        item.style.top = originalTop + "px";

        item.classList.remove("dragging");

    }


    function showMascotReaction(food) {

        clearTimeout(reactionTimer);

        mascot.classList.remove(
            "drag-over",
            "react-happy",
            "react-warning"
        );

        void mascot.offsetWidth;

        mascot.classList.add(
            food.safe ? "react-happy" : "react-warning"
        );

        bubble.textContent = food.reaction;
        bubble.classList.add("show");

        reactionTimer = setTimeout(function() {

            mascot.classList.remove(
                "react-happy",
                "react-warning",
                "drag-over"
            );

            bubble.classList.remove("show");

        }, 3500);

    }


    function isFoodOverMascot(item) {

        const foodRect = item.getBoundingClientRect();
        const mascotRect = mascot.getBoundingClientRect();

        return (
            foodRect.right > mascotRect.left &&
            foodRect.left < mascotRect.right &&
            foodRect.bottom > mascotRect.top &&
            foodRect.top < mascotRect.bottom
        );

    }


    foodItems.forEach(function(item) {

        // Mulai drag.
        item.addEventListener("pointerdown", function(event) {

            if (event.button !== 0 && event.pointerType === "mouse") {
                return;
            }

            foodModal.classList.remove("active");

            activeFood = item;

            startX = event.clientX;
            startY = event.clientY;

            originalLeft = item.offsetLeft;
            originalTop = item.offsetTop;

            isDragging = false;

            item.dataset.wasDragged = "false";

            item.setPointerCapture(event.pointerId);

        });


        // Gerakan drag.
        item.addEventListener("pointermove", function(event) {

            if (activeFood !== item) return;

            const dx = event.clientX - startX;
            const dy = event.clientY - startY;

            if (Math.abs(dx) > 5 || Math.abs(dy) > 5) {
                isDragging = true;
            }

            if (!isDragging) return;

            item.dataset.wasDragged = "true";

            item.classList.add("dragging");

            item.style.left = originalLeft + dx + "px";
            item.style.top = originalTop + dy + "px";

            const isOverMascot = isFoodOverMascot(item);

            mascot.classList.toggle("drag-over", isOverMascot);

        });


        // Selesai drag.
        item.addEventListener("pointerup", function() {

            if (activeFood !== item) return;

            const food = foodData[item.dataset.food];

            const droppedOnMascot = isFoodOverMascot(item);

            if (isDragging && droppedOnMascot && food) {
                showMascotReaction(food);
            }

            if (isDragging) {
                resetFood(item);
            }

            mascot.classList.remove("drag-over");

            activeFood = null;
            isDragging = false;

        });


        // Jika drag dibatalkan.
        item.addEventListener("pointercancel", function() {

            if (activeFood !== item) return;

            if (isDragging) {
                resetFood(item);
            }

            mascot.classList.remove("drag-over");

            activeFood = null;
            isDragging = false;

        });

    });


    // ==================================
    // INISIALISASI POSISI MAKANAN
    // ==================================

    function initializeFoodPositions() {
        randomizeFoodPositions();
    }

    if (document.readyState === "complete") {
        initializeFoodPositions();
    } else {
        window.addEventListener("load", initializeFoodPositions, {
            once: true
        });
    }


    // ==================================
    // RESPONSIVE ORIENTATION FIX
    // ==================================

    // Tidak menggunakan window resize.
    // Browser HP dapat mengubah ukuran viewport ketika scroll.
    // Posisi makanan hanya diacak ulang ketika orientasi berubah.

    window.addEventListener("orientationchange", function() {

        setTimeout(function() {

            if (!activeFood) {
                randomizeFoodPositions();
            }

        }, 300);

    });

})();
