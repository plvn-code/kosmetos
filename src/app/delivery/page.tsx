import type { Metadata } from "next";
import { directUrl, site, telUrl } from "@/lib/site";

export const metadata: Metadata = { title: "Доставка та оплата", description: "Відправляємо щодня Новою поштою по Україні. Самовивіз з двох магазинів у Хмельницькому." };

export default function Delivery() {
  return (
    <div className="wrap">
      <div className="page-head">
        <h1 className="h1">Доставка та оплата</h1>
      </div>
      <div className="prose">
        <h2>Нова пошта</h2>
        <p>Відправляємо щодня — у відділення, поштомат або кур&apos;єром до дверей. Вартість доставки — за тарифами перевізника.</p>
        <h2>Самовивіз</h2>
        <ul>
          {site.shops.map((s) => (
            <li key={s.street}>{site.city}, {s.street}{s.note ? ` (${s.note})` : ""}</li>
          ))}
          <li>Працюємо {site.hours}.</li>
        </ul>
        <h2>Оплата</h2>
        <ul>
          <li>При отриманні — накладеним платежем на Новій пошті або в магазині.</li>
          <li>Переказом на картку — реквізити надішлемо після підтвердження замовлення.</li>
        </ul>
        <h2>Питання</h2>
        <p>
          Пишіть в{" "}
          <a href={directUrl} target="_blank" rel="noopener" className="tlink">Instagram Direct</a>{" "}
          або телефонуйте{" "}
          <a href={telUrl} className="tlink">{site.phoneText}</a>.
        </p>
      </div>
    </div>
  );
}
