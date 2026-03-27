// Включаем строгий режим: так браузер поймает ошибки (например, опечатки в переменных).
"use strict";

// Задаём ключ localStorage, чтобы корзина хранилась отдельно и не путалась с другими данными.
const CART_KEY = "techzone_cart";

// Берём сохранённую строку корзины (если она уже была ранее).
const raw = localStorage.getItem(CART_KEY);

// Если данные были сохранены — преобразуем JSON обратно в массив, иначе начинаем с пустого массива.
const cart = raw ? JSON.parse(raw) : [];

// Ищем элемент со счётчиком товаров в корзине в хедере (может отсутствовать на некоторых страницах).
const cartCountEl = document.getElementById("cart-count");

// Находим все кнопки, которые должны добавлять товары в корзину.
const addButtons = document.querySelectorAll("[data-add-to-cart]");

// Функция: сохраняет текущий массив товаров в localStorage.
function saveCart() {
  // Превращаем массив в JSON-строку и записываем её в localStorage.
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
} // Закрываем функцию сохранения.

// Функция: обновляет видимый счётчик (сколько товаров сейчас в корзине).
function renderCartCount() {
  // Если на странице нет элемента-счётчика — прекращаем, чтобы не падать с ошибкой.
  if (!cartCountEl) return;
  // Записываем количество товаров (длину массива) текстом в счётчик.
  cartCountEl.textContent = String(cart.length);
} // Закрываем функцию обновления счётчика.

// Функция: проверяет, лежит ли товар с productId уже в корзине.
function isInCart(productId) {
  // includes возвращает true/false: есть ли такой id в массиве корзины.
  return cart.includes(productId);
} // Закрываем функцию проверки.

// Функция: меняет надписи и состояние кнопок в зависимости от того, есть ли товар в корзине.
function renderButtons() {
  // Проходим по всем кнопкам добавления, которые есть на странице.
  addButtons.forEach((btn) => {
    // Достаём productId товара из data-атрибута кнопки.
    const productId = btn.getAttribute("data-product-id");
    // Если productId не задан — пропускаем эту кнопку, чтобы не ломать страницу.
    if (!productId) return;
    // Достаём базовую надпись кнопки из data-cart-label, а если её нет — используем "В корзину".
    const baseLabel = btn.getAttribute("data-cart-label") || "В корзину";
    // Определяем: товар уже в корзине или нет.
    const inCart = isInCart(productId);
    // Если товар уже добавлен — пишем "В корзине", иначе возвращаем базовую надпись.
    btn.textContent = inCart ? "В корзине" : baseLabel;
    // Если товар уже в корзине — блокируем кнопку, чтобы повторно не добавлять товар.
    btn.disabled = inCart;
  }); // Закрываем проход по кнопкам.
} // Закрываем функцию обновления кнопок.

// Сразу при загрузке страницы обновляем счётчик и надписи на кнопках.
renderCartCount();
renderButtons();

// Навешиваем обработчики клика на все кнопки добавления в корзину.
addButtons.forEach((btn) => {
  // Добавляем событие "click" — сработает, когда пользователь нажмёт на кнопку.
  btn.addEventListener("click", () => {
    // Берём productId из data-атрибута.
    const productId = btn.getAttribute("data-product-id");
    // Если productId пустой — ничего не делаем.
    if (!productId) return;
    // Если товар уже в корзине — прекращаем, чтобы не добавлять дубликаты.
    if (isInCart(productId)) return;
    // Добавляем товар в массив корзины (храним только id товара).
    cart.push(productId);
    // Сохраняем обновлённую корзину в localStorage, чтобы она не пропала при перезагрузке.
    saveCart();
    // Обновляем цифру счётчика на странице.
    renderCartCount();
    // Обновляем все кнопки: у добавленного товара появится состояние "В корзине".
    renderButtons();
  }); // Закрываем обработчик клика.
}); // Закрываем проход по кнопкам для навешивания обработчиков.

