const images = {
    red: { src: "red.png", alt: "الصورة الحمراء" },
    blue: { src: "blue.png", alt: "الصورة الزرقاء" },
    new: { src: "new.png", alt: "الصورة المحايدة" }
};

const mainImage = document.getElementById("mainImage");
const choices = document.getElementById("choices");
const resultImage = document.getElementById("resultImage");
const backButton = document.getElementById("backButton");

function showImage(choice) {
    const data = images[choice];
    if (!data) return;

    resultImage.src = data.src;
    resultImage.alt = data.alt;

    mainImage.classList.add("hidden");
    choices.classList.add("hidden");

    resultImage.classList.remove("hidden");
    backButton.classList.remove("hidden");
    backButton.focus();
}

function goBack() {
    mainImage.classList.remove("hidden");
    choices.classList.remove("hidden");

    resultImage.classList.add("hidden");
    resultImage.removeAttribute("src");
    backButton.classList.add("hidden");
}

document.querySelectorAll("[data-choice]").forEach(function (btn) {
    btn.addEventListener("click", function () {
        showImage(btn.dataset.choice);
    });
});

backButton.addEventListener("click", goBack);

document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !backButton.classList.contains("hidden")) {
        goBack();
    }
});

[mainImage, resultImage].forEach(function (img) {
    img.addEventListener("error", function () {
        img.alt = "الصورة ما تحملاتش";
    });
});