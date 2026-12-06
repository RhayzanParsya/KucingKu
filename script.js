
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
const backToTop = document.getElementById("backToTop");

backToTop.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
window.addEventListener("scroll", function() {
    if (window.scrollY > 200) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }
});