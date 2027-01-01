const sites = [
  { client: "A", type: "shopify",   price: 1200 },
  { client: "B", type: "wordpress", price: 800 },
  { client: "C", type: "shopify",   price: 1500 },
];

const names = sites.filter(s => s.price > 1000).map(s => s.client);
const wordpressPrices = sites.filter(s => s.type === "wordpress").map(s => s.price);
const labels = sites.map(s => `${s.client}: $${s.price}`);
const total = sites.reduce((sum, s) => sum + s.price, 0);

console.log(names, wordpressPrices, labels, total);