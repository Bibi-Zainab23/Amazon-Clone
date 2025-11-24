document.addEventListener("DOMContentLoaded", () => {
  const productGrid = document.getElementById("productGrid");

  const products = [
    {
      id: "p1",
      title: "SAMSUNG Galaxy S25 Ultra",
      price: 1069,
      img: "media/Emobile.webp",
    },
    {
      id: "p2",
      title: "Beats Solo 4",
      price: 127.59,
      img: "media/Eheadphone.webp",
    },
    {
      id: "p3",
      title: "Samsung Galaxy Tab A9+ ",
      price: 149,
      img: "media/EIpad.webp",
    },
    {
      id: "p4",
      title: "Casio Vintage A-158WA-1Q Watch ",
      price: 18,
      img: "media/Ewatch.webp",
    },
    {
      id: "p5",
      title: "JBL Tune Buds",
      price: 39,
      img: "media/EJbl.webp",
    },
        {
      id: "p6",
      title: "Acer Laptop AG15-32P-39R2",
      price: 325,
      img: "media/EAcer.webp",
    },
        {
      id: "p7",
      title: "Vitamix Propel Series 750 Blender",
      price: 369,
      img: "media/Eblender.jpg",
    },
        {
      id: "p8",
      title: "A/C Heater Climate Control Module",
      price: 209.99,
      img: "media/Eheater.jpg",
    },
        {
      id: "p9",
      title: "Snap Circuits Exploration Kit",
      price: 22,
      img: "media/Ecircuit.webp",
    },
        {
      id: "p10",
      title: "Portronics Re-Writable Pad",
      price: 2,
      img: "media/EWpad.jpg",
    },
        {
      id: "p11",
      title: "Car Air Purifier Ionizer",
      price: 65,
      img: "media/Ecar.webp",
    },
            {
      id: "p12",
      title: "CEZO External USB 3.0",
      price: 19,
      img: "media/Eusb.webp",
    },
    
  ];

  productGrid.innerHTML = products
    .map(
      (p) => `
      <div class="card">
        <img src="${p.img}" alt="${p.title}" class="product-img" />
        <h4>${p.title}</h4>
        <p>$${p.price}</p>

        <button 
          class="add-btn"
          data-id="${p.id}"
          data-title="${p.title}"
          data-price="${p.price}"
          data-img="${p.img}"
        >
          Add to Cart
        </button>
      </div>
    `
    )
    .join("");
});



