function rubles(name, fallback) {
  const value = Number.parseInt(process.env[name] || "", 10);
  if (!Number.isFinite(value) || value < 1) return fallback;
  return value;
}

function formatPrice(amount) {
  return String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

function publishedPrice(name, previous, next) {
  const value = Number.parseInt(process.env[name] || "", 10);
  if (!Number.isFinite(value) || value < 1 || value === previous) return next;
  return value;
}

function catalog() {
  const checkPrice = publishedPrice("CHECK_PRICE", 30, 50);
  const dkpPrice = publishedPrice("DKP_PRICE", 1000, 200);
  const dkPrice = rubles("DK_PRICE", 800);
  const eptsPrice = rubles("EPTS_PRICE", 150);
  const rnisPrice = rubles("RNIS_PRICE", 100);
  const mkadPrice = rubles("MKAD_PRICE", 100);

  return {
    checkPrice,
    dkpPrice,
    dkPrice,
    eptsPrice,
    rnisPrice,
    mkadPrice,
    services: [
      {
        id: "tehosmotr",
        title: "Запись на техосмотр",
        text: "Онлайн-запись в пункт и заявка",
        priceLabel: "виджет",
        pay: false,
      },
      {
        id: "osago",
        title: "ОСАГО",
        text: "Калькулятор Росстрах и заявка",
        priceLabel: "виджет",
        pay: false,
      },
      {
        id: "dkp",
        title: "ДКП",
        text: "Договор купли-продажи в PDF",
        priceLabel: `${formatPrice(dkpPrice)} ₽`,
        pay: true,
        amount: dkpPrice,
      },
      {
        id: "kasko",
        title: "КАСКО",
        text: "Заявка на расчёт полиса",
        priceLabel: "заявка",
        pay: false,
      },
      {
        id: "dublikat",
        title: "Дубликат ДК",
        text: "PDF диагностической карты на email",
        priceLabel: `${formatPrice(dkPrice)} ₽`,
        pay: true,
        amount: dkPrice,
      },
      {
        id: "check",
        title: "Проверка техосмотра",
        text: "По VIN или госномеру. Оплата, если данные найдены",
        priceLabel: `${formatPrice(checkPrice)} ₽`,
        pay: true,
        amount: checkPrice,
      },
      {
        id: "epts",
        title: "Проверка ЭПТС",
        text: "Электронный ПТС по VIN или номеру ЭПТС",
        priceLabel: `${formatPrice(eptsPrice)} ₽`,
        pay: true,
        amount: eptsPrice,
      },
      {
        id: "rnis",
        title: "Проверка РНИС",
        text: "Регистрация ТС в системе РНИС по госномеру",
        priceLabel: `${formatPrice(rnisPrice)} ₽`,
        pay: true,
        amount: rnisPrice,
      },
      {
        id: "mkad",
        title: "Пропуск МКАД",
        text: "Действующие пропуска грузового транспорта по госномеру",
        priceLabel: `${formatPrice(mkadPrice)} ₽`,
        pay: true,
        amount: mkadPrice,
      },
    ],
  };
}

module.exports = { catalog, formatPrice };
