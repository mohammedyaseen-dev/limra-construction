
// =====================================
// LIMRA CONSTRUCTION - WEBSITE SCRIPT
// =====================================


// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {
    navigation.classList.toggle("active");

    menuToggle.textContent =
        navigation.classList.contains("active") ? "✕" : "☰";
});


// CLOSE MOBILE MENU AFTER CLICKING A LINK

const navigationLinks = navigation.querySelectorAll("a");

navigationLinks.forEach(link => {
    link.addEventListener("click", () => {
        navigation.classList.remove("active");
        menuToggle.textContent = "☰";
    });
});


// ENGLISH / KANNADA LANGUAGE SWITCH

const languageToggle = document.getElementById("languageToggle");

let currentLanguage = "en";

languageToggle.addEventListener("click", () => {

    currentLanguage = currentLanguage === "en" ? "kn" : "en";

    const elements = document.querySelectorAll("[data-en][data-kn]");

    elements.forEach(element => {

        element.textContent =
            element.getAttribute(`data-${currentLanguage}`);

    });

    languageToggle.textContent =
        currentLanguage === "en" ? "ಕನ್ನಡ" : "English";

    document.documentElement.lang =
        currentLanguage === "en" ? "en" : "kn";

});


// AUTOMATIC FOOTER YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();


// WEBSITE READY

console.log("Limra Construction website loaded successfully.");
