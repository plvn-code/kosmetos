import type { Metadata } from "next";
import { CheckoutForm } from "./CheckoutForm";

export const metadata: Metadata = { title: "Оформлення замовлення", robots: { index: false } };

export default function Checkout() {
  return (
    <div className="wrap">
      <div className="page-head">
        <h1 className="h1">Оформлення</h1>
      </div>
      <CheckoutForm />
    </div>
  );
}
