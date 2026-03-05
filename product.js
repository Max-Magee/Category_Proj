// Read the product id from the URL (e.g. ?id=1163)
const id = new URLSearchParams(window.location.search).get("id");

// Fetch the single product from the API
fetch(`https://kea-alt-del.dk/t7/api/products/${id}`)
  .then((response) => response.json())
  .then((product) => {
    // Fill in the basic info
    document.querySelector(".brand-navn").textContent = product.brandname;
    document.querySelector(".produkt-titel").textContent = product.productdisplayname;

    // ✅ Image + grayscale if sold out — all in one place, inside .then()
    const img = document.querySelector("img");
    img.src = `https://kea-alt-del.dk/t7/images/webp/640/${product.id}.webp`;
    if (product.soldout === 1) {
      img.classList.add("udsolgt_img");
    }
    // Conditional rendering: decide which badge and price to show
    let badgeHTML = "";
    let priceHTML = "";

    if (product.soldout === 1) {
      // Product is sold out
      badgeHTML = `<span class="badge udsolgt">Udsolgt</span>`;
      priceHTML = `<span class="pris-normal">${product.price} kr.</span>`;
    } else if (product.discount !== null) {
      // Product is on sale — calculate the discounted price
      const discountedPrice = Math.round(product.price * (1 - product.discount / 100));
      badgeHTML = `<span class="badge nedsat">-${product.discount}%</span>`;
      priceHTML = `
        <span class="pris-nedsat">${discountedPrice} kr.</span>
        <span class="pris-original">${product.price} kr.</span>
      `;
    } else {
      // Normal price, no badge
      priceHTML = `<span class="pris-normal">${product.price} kr.</span>`;
    }

    // Insert the badge and price into the page
    document.querySelector(".badge-container").innerHTML = badgeHTML;
    document.querySelector(".pris-boks").innerHTML = priceHTML;

    // Disable the buy button if sold out
    const button = document.querySelector(".kob-knap");
    if (product.soldout === 1) {
      button.textContent = "Udsolgt";
      button.disabled = true;
    }

    // Fill in the meta details
    document.querySelector(".produkt-meta").innerHTML = `
      <span class="meta-label">Kategori</span>
      <span>${product.category} – ${product.subcategory}</span>

      <span class="meta-label">Varenummer</span>
      <span>#${product.id}</span>

      <span class="meta-label">Køn</span>
      <span>${product.gender}</span>

      <span class="meta-label">Sæson</span>
      <span>${product.season}</span>

      <span class="meta-label">Brugstype</span>
      <span>${product.usagetype}</span>
    `;

    // Fill in the description (uses innerHTML because the API returns HTML tags)
    document.querySelector(".produkt-beskrivelse h3").textContent = "Beskrivelse";
    document.querySelector(".produkt-beskrivelse p").innerHTML = product.description;
  });
