const body = document.body;
const viewButtons = document.querySelectorAll(".view-switch__button");
const menuButton = document.getElementById("menuButton");
const navigation = document.getElementById("navigation");
// Определяем режим отображения страницы
let currentView = "auto";
function updateView() {
    body.classList.remove("is-mobile", "is-desktop");
    if (currentView === "mobile") {
        body.classList.add("is-mobile");
    } else if (currentView === "desktop") {
        body.classList.add("is-desktop");
    } else {
        // Автоматическое переключение по ширине экрана
        if (window.innerWidth <= 768) {
            body.classList.add("is-mobile");
        } else {
            body.classList.add("is-desktop");
        }
    }
    viewButtons.forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.view === currentView
        );
    });
}
// Ручное переключение Desktop / Mobile / Авто
viewButtons.forEach(button => {
    button.addEventListener("click", () => {
        currentView = button.dataset.view;
        updateView();
    });
});
// Автоматическая адаптация при изменении ширины окна
window.addEventListener("resize", () => {
    if (currentView === "auto") {
        updateView();
    }
});
// Открытие и закрытие мобильного меню
menuButton.addEventListener("click", () => {
    navigation.classList.toggle("is-open");
});
// Закрытие меню после выбора раздела
navigation.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navigation.classList.remove("is-open");
    });
});
// Устанавливаем начальный режим
updateView();