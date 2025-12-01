// PRODUCT DATA – Jessica’s catalogue
const wigs = [
    {
        name: "HD Lace Frontal Wig",
        texture: "Body Wave",
        price: "From R1 600",
        lengths: ['12"', '14"', '16"', '18"', '20"', '22"', '24"', '26"', '28"', '30"'],
        densities: ["130%", "180%", "200%"],
        image: "images/hd-bodywave.jpg"
    },
    {
        name: "Straight Lace Wig",
        texture: "Straight",
        price: "From R1 400",
        lengths: ['10"', '12"', '14"', '16"', '18"', '20"', '22"', '24"', '26"'],
        densities: ["130%", "180%"],
        image: "images/straight-wig.jpg"
    },
    {
        name: "Curly Lace Wig",
        texture: "Curly",
        price: "From R1 500",
        lengths: ['12"', '14"', '16"', '18"', '20"', '22"'],
        densities: ["150%", "180%"],
        image: "images/curly-wig.jpg"
    },
    {
        name: "Deep Wave Frontal Wig",
        texture: "Deep Wave",
        price: "From R1 550",
        lengths: ['14"', '16"', '18"', '20"', '22"', '24"'],
        densities: ["150%", "180%", "200%"],
        image: "images/deepwave-wig.jpg"
    },
    {
        name: "Water Wave Wig",
        texture: "Water Wave",
        price: "From R1 550",
        lengths: ['12"', '14"', '16"', '18"', '20"', '22"', '24"'],
        densities: ["150%", "180%"],
        image: "images/waterwave-wig.jpg"
    },
    {
        name: "3 Bundle Deal + Frontal",
        texture: "Body Wave",
        price: "From R1 999",
        lengths: ['12" / 14" / 16"', '14" / 16" / 18"', '16" / 18" / 20"', '18" / 20" / 22"'],
        densities: ["Standard"],
        image: "images/bundle-deal.jpg"
    }
];

// Render wigs to the grid
function renderWigs(filterTexture = "all") {
    const grid = document.getElementById("wig-grid");
    if (!grid) return;

    grid.innerHTML = "";

    wigs
        .filter(w => filterTexture === "all" || w.texture === filterTexture)
        .forEach((wig, index) => {
            const lengthOptions = wig.lengths
                .map(len => `<option value="${len}">${len}</option>`)
                .join("");

            const densityOptions = wig.densities
                .map(d => `<option value="${d}">${d}</option>`)
                .join("");

            const card = document.createElement("div");
            card.className = "card";

            card.innerHTML = `
        ${wig.image ? `<img src="${wig.image}" alt="${wig.name}" class="product-image" onerror="this.style.display='none'">` : ""}
        <div class="card-title">${wig.name}</div>
        <div class="texture">${wig.texture}</div>
        <div class="price">${wig.price}</div>

        <div class="options">
          <div>
            <label for="length-${index}">Inches</label>
            <select id="length-${index}">
              ${lengthOptions}
            </select>
          </div>
          <div>
            <label for="density-${index}">Density</label>
            <select id="density-${index}">
              ${densityOptions}
            </select>
          </div>
        </div>

        <div class="stock">Stock changes daily – please confirm inches &amp; price on WhatsApp.</div>

        <div class="card-actions">
          <button class="btn primary" onclick="orderWhatsApp(${index})">💬 Order on WhatsApp</button>
          <button class="btn outline" onclick="callJessica()">📞 Call Jessica</button>
        </div>
      `;

            grid.appendChild(card);
        });
}

// WhatsApp order
function orderWhatsApp(index) {
    const wig = wigs[index];
    const lengthSelect = document.getElementById(`length-${index}`);
    const densitySelect = document.getElementById(`density-${index}`);

    const length = lengthSelect ? lengthSelect.value : "";
    const density = densitySelect ? densitySelect.value : "";

    const message =
        `Hi Jessica, I'd like to order:\n` +
        `• Product: ${wig.name}\n` +
        `• Texture: ${wig.texture}\n` +
        `• Inches: ${length}\n` +
        `• Density: ${density}\n\n` +
        `Please confirm price, available colours and delivery options.`;

    const url = `https://wa.me/27812097662?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
}

// Call Jessica
function callJessica() {
    window.location.href = "tel:+27812097662";
}

// Init on shop page
document.addEventListener("DOMContentLoaded", () => {
    const grid = document.getElementById("wig-grid");
    if (!grid) return;

    const textureFilter = document.getElementById("texture-filter");
    renderWigs("all");

    textureFilter.addEventListener("change", () => {
        renderWigs(textureFilter.value);
    });
});
