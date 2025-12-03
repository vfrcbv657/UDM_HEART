document.querySelectorAll(".tab").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelector(".tab.active").classList.remove("active");
        btn.classList.add("active");

        const tab = btn.dataset.tab;

        document.querySelectorAll(".tab-content").forEach(block => {
            block.classList.remove("active");
        });

        document.getElementById(tab).classList.add("active");
    });
});