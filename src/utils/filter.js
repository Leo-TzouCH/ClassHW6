//轉換數值(千分位逗點)/幣別 - toLocalString
export const currency = (num) => {
  const n = Number(num) || 0;
  return n.toLocaleString();
};
