// В API цена без скидки хранится в price, цена со скидкой — в discont_price
export const finalPrice = (p) => p.discont_price ?? p.price;
export const discountPercent = (p) =>
  p.discont_price ? Math.round((1 - p.discont_price / p.price) * 100) : 0;
export const money = (n) => `$${Number(n).toLocaleString('en-US', { maximumFractionDigits: 2 })}`;
