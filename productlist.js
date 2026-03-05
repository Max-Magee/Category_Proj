const params = new URLSearchParams(window.location.search);
const category = params.get("category");

fetch(`https://kea-alt-del.dk/t7/api/products?category=${category}`)
  .then((response) => response.json())
  .then((products) => {
    const container = document.getElementById("product-container");

    products.forEach((product) => {
      const card = document.createElement("div");
      card.className = "produkt-kort";

      const imageUrl = `https://kea-alt-del.dk/t7/images/webp/640/${product.id}.webp`;

      //badges

      let badgeHTML = "";
      let priceHTML = "";

      if (product.soldout === 1) {
        badgeHTML = `<span class="badge udsolgt">Udsolgt</span>`;
        priceHTML = `<span class="pris-normal">${product.price} kr.</span>`;
      } else if (product.discount !== null) {
        const discountedPrice = Math.round(product.price * (1 - product.discount / 100));
        badgeHTML = `<span class="badge nedsat">-${product.discount}%</span>`;
        priceHTML = `
      <span class="pris-nedsat">${discountedPrice} kr.</span>
      <span class="pris-original">${product.price} kr.</span>
    `;
      } else {
        priceHTML = `<span class="pris-normal">${product.price} kr.</span>`;
      }

      //card content

      card.innerHTML = `
    <img class="produkt-billede ${product.soldout === 1 ? "udsolgt_img" : ""}" src="${imageUrl}" ... />
    ${badgeHTML}
    <div class="produkt-info">
      <p class="produkt-brand">${product.brandname}</p>
      <p class="produkt-navn">${product.productdisplayname}</p>
      <a href="product.html?id=${product.id}">Læs mere</a>
    </div>
    <div class="produkt-pris">
      ${priceHTML}
    </div>
  `;
      container.appendChild(card);
    });
  });
