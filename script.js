
const searchInput = document.getElementById("searchInput");
const catCards = document.querySelectorAll(".card");
const clearButton = document.getElementById("clearButton");
const noResults = document.getElementById("noResults");
const categoryFilter = document.getElementById("categoryFilter");

function filterCats() {
    const searchValue = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;

    let found = false;

    catCards.forEach(function(card) {
        const catName = card.dataset.name;

        const matchesSearch = catName.includes(searchValue);

        const matchesCategory =
            selectedCategory === "all" ||
            catName === selectedCategory;

        if (matchesSearch && matchesCategory) {
            card.style.display = "block";
            found = true;
        } else {
            card.style.display = "none";
        }
    });

    noResults.style.display = found ? "none" : "block";
}

searchInput.addEventListener("input", filterCats);

categoryFilter.addEventListener("change", filterCats);

clearButton.addEventListener("click", function() {
    searchInput.value = "";
    categoryFilter.value = "all";
    filterCats();
});
