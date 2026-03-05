const categoryLinks = document.querySelectorAll(".category-link");

categoryLinks.forEach((link) => {
  const categoryName = link.querySelector("h2").textContent;
  link.href = `productlist.html?category=${categoryName}`;
});
