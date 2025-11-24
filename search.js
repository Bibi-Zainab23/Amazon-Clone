// Wait until header is loaded, then select elements
function initSearch() {
    const searchInput = document.querySelector(".search-input");
    const searchBtn = document.querySelector(".search-icon");
    const boxes = document.querySelectorAll(".box");

    if (!searchInput || !searchBtn) {
        console.log("Search elements not ready yet...");
        return;
    }

    function performSearch() {
        const query = searchInput.value.toLowerCase().trim();

        boxes.forEach(box => {
            const title = box.querySelector("h3").innerText.toLowerCase();
            if (title.includes(query) || query === "") {
                box.style.display = "block";
            } else {
                box.style.display = "none";
            }
        });
    }

    searchBtn.addEventListener("click", performSearch);
    searchInput.addEventListener("keyup", e => {
        if (e.key === "Enter") performSearch();
    });

    console.log("Search bar is now active!");
}

// call directly (because header.js loads this file after injecting HTML)
initSearch();
