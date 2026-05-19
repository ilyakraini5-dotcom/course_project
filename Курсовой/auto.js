const modal = document.getElementById("authModal");
const openBtn = document.getElementById("openModalBtn");
const closeBtn = document.getElementById("closeModalBtn");
const form = document.getElementById("authForm");

// Открытие модального окна
openBtn.addEventListener("click", () => {
  modal.style.display = "flex";
});

// Закрытие модального окна (кнопка Назад)
closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

// Закрытие при клике вне области контента
window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});

// Обработка отправки формы
form.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Данные отправлены! Переход к оплате...");
  modal.style.display = "none";
});
