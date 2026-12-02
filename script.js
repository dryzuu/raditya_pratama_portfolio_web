
const menuIcon = document.querySelector("#menu-icon");
const navbar = document.querySelector("#navbar");
const navLinks = document.querySelectorAll(".navbar a");

menuIcon.onclick = () => {
    navbar.classList.toggle("active");

    menuIcon.classList.toggle("bx-menu");
    menuIcon.classList.toggle("bx-x");
};

// Tutup menu setelah memilih navigasi
navLinks.forEach(link => {
    link.addEventListener("click", () => {
        navbar.classList.remove("active");
        menuIcon.classList.add("bx-menu");
        menuIcon.classList.remove("bx-x");
    });
});

// Navigasi aktif saat diklik
navLinks.forEach(link => {
    link.addEventListener("click", () => {
        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        link.classList.add("active");
    });
});

// MODAL DETAIL PROJECT
const portfolioBoxes = document.querySelectorAll(".portfolio-box");
const modal = document.getElementById("projectModal");
const closeModal = document.getElementById("closeModal");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");

portfolioBoxes.forEach(box => {
    box.addEventListener("click", (e) => {
        e.preventDefault();
        const title = box.getAttribute("data-title");
        const desc = box.getAttribute("data-description");

        modalTitle.textContent = title;
        modalDesc.textContent = desc;
        modal.style.display = "flex";
    });
});

closeModal.addEventListener("click", () => {
    modal.style.display = "none";
});

window.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});
