export const SAMPLES = {
  js: `import { price } from './price.js';

// Adds the tax to the price
function withTax(amount) {
  const tax = amount * 0.21;
  return amount + tax;
}

document.querySelector('#total')
  .textContent = withTax(price);
`,
  css: `/* Links in the menu */
.menu a {
  color: navy;
  padding: 0.5rem 1rem;
  background: url("../img/link.svg");
}

.menu a:hover {
  color: crimson;
}
`,
  html: `<!doctype html>
<html lang="en">
  <head>
    <title>Shop</title>
    <style>
      body { color: navy; }
    </style>
  </head>
  <body>
    <!-- The total comes from app.js -->
    <p>Total: <b id="total"></b></p>
    <script src="js/app.js"></script>
  </body>
</html>
`,
};
