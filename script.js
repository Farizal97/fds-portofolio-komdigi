function initPortofolioFilter() {
    const buttons = document.querySelectorAll("section div div button");
    const content = document.getElementById("portfolio-content");

    if (buttons.length > 0 && content) {
        buttons.forEach((button) => {
            button.addEventListener("click", function () {
                content.innerHTML = `<p>${this.textContent} Projects - Coming Soon!</p>`;
            });
        });
    }
}

document.addEventListener("DOMContentLoaded", initPortofolioFilter);