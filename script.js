const kutu = document.getElementById("arama-kutusu");
const icerik = document.getElementById("icerik");

function sadelestir(yazi) {
    return yazi
        .toLocaleLowerCase("tr")
        .replace(/ı/g, "i")
        .replace(/ç/g, "c")
        .replace(/ğ/g, "g")
        .replace(/ö/g, "o")
        .replace(/ş/g, "s")
        .replace(/ü/g, "u");
}

function urunKarti(urun) {
    let resim = "";
    if (urun.gorsel) {
        resim = `<img src="${urun.gorsel}" alt="${urun.ad}" loading="lazy">`;
    }

    return `
        <article>
            ${resim}
            <h3>${urun.ad}</h3>
            <p>${urun.aciklama}</p>
            <span>${urun.fiyat} TL</span>
        </article>`;
}

function kategorileriGoster() {
    let html = '<div class="kategori-listesi">';

    menu.forEach(function (kategori) {
        html += `
            <button class="kategori-karti" data-id="${kategori.id}"
                style="background-image: linear-gradient(rgba(62, 39, 35, 0.35), rgba(62, 39, 35, 0.35)), url('${kategori.gorsel}')">
                <span>${kategori.baslik}</span>
            </button>`;
    });

    html += "</div>";
    icerik.innerHTML = html;

    document.querySelectorAll(".kategori-karti").forEach(function (kart) {
        kart.addEventListener("click", function () {
            urunleriGoster(kart.dataset.id);
        });
    });
}

function urunleriGoster(kategoriId) {
    const kategori = menu.find(function (k) {
        return k.id === kategoriId;
    });

    let html = `
        <button class="geri-butonu" id="geri">← Menü</button>
        <h2 class="kategori-basligi">${kategori.baslik}</h2>
        <div class="urun-listesi">`;

    kategori.urunler.forEach(function (urun) {
        html += urunKarti(urun);
    });

    html += "</div>";
    icerik.innerHTML = html;

    document.getElementById("geri").addEventListener("click", function () {
        kutu.value = "";
        kategorileriGoster();
    });
    window.scrollTo(0, 0);
}

function aramaSonuclariniGoster(liste) {
    if (liste.length === 0) {
        icerik.innerHTML = '<p class="sonuc-yok">Sonuç bulunamadı. Başka bir kelime dene.</p>';
        return;
    }

    let html = '<div class="urun-listesi">';
    liste.forEach(function (urun) {
        html += urunKarti(urun);
    });
    html += "</div>";
    icerik.innerHTML = html;
}

kutu.addEventListener("input", function () {
    const aranan = sadelestir(kutu.value.trim());

    if (aranan === "") {
        kategorileriGoster();
        return;
    }

    const bulunanlar = [];

    menu.forEach(function (kategori) {
        kategori.urunler.forEach(function (urun) {
            const metin = sadelestir(urun.ad + " " + urun.aciklama);
            if (metin.includes(aranan)) {
                bulunanlar.push(urun);
            }
        });
    });

    aramaSonuclariniGoster(bulunanlar);
});

kategorileriGoster();