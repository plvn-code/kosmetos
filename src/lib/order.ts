export const DELIVERY = [
  { id: "np", label: "Нова пошта — відділення або поштомат", hint: "Відправляємо щодня по всій Україні", needsBranch: true, pickup: false },
  { id: "np-courier", label: "Нова пошта — кур'єр", hint: "Доставка до дверей", needsBranch: false, pickup: false },
  { id: "pickup", label: "Самовивіз з магазину", hint: "Хмельницький · щодня 10:00–20:00", needsBranch: false, pickup: true },
] as const;

export const PAYMENT = [
  { id: "cod", label: "Оплата при отриманні", hint: "Накладений платіж на Новій пошті або в магазині" },
  { id: "card", label: "Переказ на картку", hint: "Реквізити надішлемо після підтвердження замовлення" },
] as const;
