const accessKey = "Q_ro1eINmaidHXk0gckCEB_8gICtkE_Auik_5uQmKm4";

const searchForm = document.getElementById("search-form");
const searchBox = document.getElementById("search-box");
const searchResult = document.getElementById("search-result");
const showMoreBtn = document.getElementById("show-more-btn");

let keyword = "";
let page = 1;

async function searchImages() {
    keyword = searchBox.value.trim(); // Boşlukları temizle

    if (keyword === "") {
        alert("Lütfen bir kelime girin!"); // Boş arama engeli
        return;
    }

    const url = `https://api.unsplash.com/search/photos?page=${page}&query=${keyword}&client_id=${accessKey}&per_page=15`;

    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error("API isteği başarısız!");

        const data = await response.json();

        if (page === 1) {
            searchResult.innerHTML = ""; // Yeni aramada eski sonuçları temizle
        }

        const results = data.results;

        if (results.length === 0) {
            alert("Sonuç bulunamadı!");
            showMoreBtn.style.display = "none";
            return;
        }

        results.forEach((result) => {
            const image = document.createElement("img");
            image.src = result.urls.small;
            image.alt = result.alt_description || "Aranan görsel"; // Alternatif açıklama

            const imageLink = document.createElement("a");
            imageLink.href = result.links.html;
            imageLink.target = "_blank";
            imageLink.rel = "noopener noreferrer"; // Güvenlik için

            imageLink.appendChild(image);
            searchResult.appendChild(imageLink);
        });

        showMoreBtn.style.display = "block"; // Sonuç varsa butonu göster

    } catch (error) {
        console.error("Hata:", error);
        alert("Bir hata oluştu! Lütfen tekrar deneyin.");
    }
}

// **Form Gönderildiğinde Arama Yap**
searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    page = 1;
    searchImages();
});

// **Daha Fazla Sonuç Getir**
showMoreBtn.addEventListener("click", () => {
    page++;
    searchImages();
});
