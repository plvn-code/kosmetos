export const money = (n: number) => `${Math.round(n).toLocaleString("uk-UA").replace(/,/g, " ")} грн`;
