import "./scss/styles.scss";

import { Api } from "./components/base/Api";
import { CatalogModel } from "./components/Models/CatalogModel";
import { BasketModel } from "./components/Models/BasketModel";
import { BuyerModel } from "./components/Models/BuyerModel";
import { ApiModel } from "./components/Models/ApiModel";

import { API_URL } from "./utils/constants";
import { apiProducts } from "./utils/data";

// Создаём модели данных
const catalog = new CatalogModel();
const basket = new BasketModel();
const buyer = new BuyerModel();

// Проверяем работу каталога
catalog.setItems(apiProducts.items);
console.log("Массив товаров из каталога:", catalog.getItems());

console.log("Товар по id:", catalog.getItem(apiProducts.items[0].id));

catalog.setPreview(apiProducts.items[0]);
console.log("Товар для подробного отображения:", catalog.getPreview());

catalog.setPreview(null);
console.log("Очищенный товар для отображения:", catalog.getPreview());

// Проверяем работу корзины
basket.addItem(apiProducts.items[0]);
basket.addItem(apiProducts.items[1]);

console.log("Товары в корзине:", basket.getItems());
console.log("Количество товаров:", basket.getCount());
console.log("Стоимость корзины:", basket.getTotal());
console.log(
  "Есть ли товар в корзине:",
  basket.hasItem(apiProducts.items[0].id),
);

basket.removeItem(apiProducts.items[0].id);
console.log("Корзина после удаления товара:", basket.getItems());

basket.clear();
console.log("Корзина после очистки:", basket.getItems());

// Проверяем работу данных покупателя
console.log("Ошибки при пустых данных:", buyer.validate());

buyer.setBuyer({
  payment: "card",
  address: "Москва, Тверская, 1",
});

console.log("Данные покупателя:", buyer.getBuyer());
console.log("Ошибки после заполнения части данных:", buyer.validate());

buyer.setBuyer({
  email: "test@test.ru",
  phone: "+79999999999",
});

console.log("Ошибки после заполнения всех данных:", buyer.validate());

buyer.clear();
console.log("Данные покупателя после очистки:", buyer.getBuyer());

// Подключаем API
const api = new Api(API_URL);
const apiModel = new ApiModel(api);

// Получаем товары с сервера и сохраняем их в каталог
apiModel
  .getProducts()
  .then((data) => {
    catalog.setItems(data.items);
    console.log("Каталог товаров с сервера:", catalog.getItems());
  })
  .catch((error) => {
    console.log("Ошибка при получении товаров:", error);
  });
