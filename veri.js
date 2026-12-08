const menu = [
    {
        id: "kahveler",
        baslik: "Kahveler",
        gorsel: "images/latte.jpeg",
        urunler: [
            { ad: "Americano", aciklama: "Sıcak veya soğuk", fiyat: 210, gorsel: "images/americano.jpeg" },
            { ad: "Latte", aciklama: "Sıcak veya soğuk", fiyat: 250, gorsel: "images/latte.jpeg" },
            { ad: "Cappuccino", aciklama: "Sıcak veya soğuk", fiyat: 220, gorsel: "images/cappuccino.jpeg" },
            { ad: "Mocha", aciklama: "Sıcak veya soğuk", fiyat: 260, gorsel: "images/mocha.jpeg" },
            { ad: "Flat White", aciklama: "Sıcak veya soğuk", fiyat: 210, gorsel: "images/americano.jpeg" },
            { ad: "Espresso", aciklama: "Sıcak veya soğuk", fiyat: 250, gorsel: "images/latte.jpeg" },
            { ad: "Türk Kahvesi", aciklama: "Az/Çok ve şekersiz", fiyat: 220, gorsel: "images/cappuccino.jpeg" },
            { ad: "Geleneksel Kahve", aciklama: "Dibek ve Menengiç", fiyat: 260, gorsel: "images/mocha.jpeg" }
        ]
    },
    {
        id: "diger-icecekler",
        baslik: "Diğer İçecekler",
        gorsel: "images/icetea.jpeg",
        urunler: [
            { ad: "Ice Tea", aciklama: "Limon, şeftali veya bergamotlu", fiyat: 180, gorsel: "images/icetea.jpeg" },
            { ad: "Milkshake", aciklama: "Çilekli, çikolatalı veya muzlu", fiyat: 250, gorsel: "images/milkshake.jpeg" },
            { ad: "Çay", aciklama: "Demleme siyah çay, bitki çayları (ıhlamur, adaçayı, kış çayı)", fiyat: 100, gorsel: "images/tea.jpeg" },
            { ad: "Sıcak Çikolata", aciklama: "Sütlü, bitter veya beyaz çikolatalı", fiyat: 150, gorsel: "images/sicakcikolata.jpeg" },
            { ad: "Maden Suyu", aciklama: "Sade, elmalı ,limonlu", fiyat: 180, gorsel: "images/icetea.jpeg" },
            { ad: "Gazlı İçecekler", aciklama: "Kola, gazoz ve çeşitli meyve aromalı gazlı meşrubatlar.", fiyat: 250, gorsel: "images/milkshake.jpeg" },
            { ad: "Sütlü ve Yoğurtlu İçecekler", aciklama: "Ayran, kefir ve smoothie çeşitleri.", fiyat: 100, gorsel: "images/milkshake.jpeg" },
            { ad: "Geleneksel Soğuk İçecekler", aciklama: "• Şalgam suyu, Osmanlı şerbetleri ve kompostolar.", fiyat: 150, gorsel: "images/sicakcikolata.jpeg" }
        ]
    },
    {
        id: "tatlilar",
        baslik: "Tatlılar",
        gorsel: "images/cheeseecake.jpeg",
        urunler: [
            { ad: "Cheesecake", aciklama: "Çikolatalı, orman meyveli veya limonlu", fiyat: 350, gorsel: "images/cheeseecake.jpeg" },
            { ad: "Kurabiye", aciklama: "Sütlü, bitter veya beyaz çikolatalı", fiyat: 100, gorsel: "images/cookie.jpeg" },
            { ad: "Brownie", aciklama: "Sütlü veya beyaz çikolatalı", fiyat: 250, gorsel: "images/brownie.jpeg" },
            { ad: "Kruvasan", aciklama: "Sade veya çikolatalı kruvasan", fiyat: 350, gorsel: "images/kruvasan.jpeg" },
            { ad: "Sufle", aciklama: "Dondurmalı veya dondurmasız", fiyat: 250, gorsel: "images/cheeseecake.jpeg" },
            { ad: "Magnolia", aciklama: "Çilekli ya da muzlu", fiyat: 250, gorsel: "images/cookie.jpeg" },
            { ad: "Ekler", aciklama: "Çikolatalı, çilekli, karamelli", fiyat: 250, gorsel: "images/brownie.jpeg" },
            { ad: "Makaron", aciklama: "Elmalı, çilekli, orman meyveli, muzlu", fiyat: 80, gorsel: "images/kruvasan.jpeg" }
        ]
    },
    {
        id: "tuzlular",
        baslik: "Tuzlular",
        gorsel: "images/sandvic.jpeg",
        urunler: [
            { ad: "Sandviç", aciklama: "Kruvasan sandviç, pesto soslu mozzarella sandviç", fiyat: 250, gorsel: "images/sandvic.jpeg" },
            { ad: "Tostlar", aciklama: "Kaşarlı, sucuklu, bazlama veya üç peynirli tost", fiyat: 150, gorsel: "images/tost.jpeg" },
            { ad: "Ekşi Mayalı Ekmek", aciklama: "Cevizli, zeytinli, üzümlü veya fesleğenli", fiyat: 250, gorsel: "images/ekmek1.jpg" },
            { ad: "Mini Kahvaltı Tabağı", aciklama: "Peynir, zeytin, çeri domates, salatalık, tereyağı, bal veya reçel, haşlanmış yumurta", fiyat: 350, gorsel: "images/mini-breakfast.jpeg" },
            { ad: "Kiş (Quiche)", aciklama: "Ispanaklı, mantarlı veya sebzeli tuzlu turta.", fiyat: 250, gorsel: "images/sandvic.jpeg" },
            { ad: "Börek ve Poğaça Çeşitleri", aciklama: " Su böreği, kol böreği, peynirli veya zeytinli dereotlu poğaçalar.", fiyat: 150, gorsel: "images/tost.jpeg" },
            { ad: "Gözleme", aciklama: "peynirli, patatesli, kıymalı veya ıspanaklı", fiyat: 250, gorsel: "images/ekmek1.jpg" },
            { ad: "Salatalar", aciklama: "Sezar salata, ton balıklı, ızgara tavuklu veya kinoa/avokadolu yeşil salatalar.", fiyat: 350, gorsel: "images/mini-breakfast.jpeg" }
        ]
    },
    {
        id: "kutuphane",
        baslik: "Kütüphane",
        gorsel: "images/kutuphane.jpg",
        urunler: [
            { ad: "Hyunam-Dong Kitabevi", aciklama: "Hwang Bo-reum", fiyat: 250 },
            { ad: "Gece Yarısı Kütüphanesi", aciklama: "Matt Haig", fiyat: 280 },
            { ad: "Gizli Tarih", aciklama: "Donna Tartt", fiyat: 350 },
            { ad: "Dil Belası", aciklama: "İmam Gazali", fiyat: 150 },
            { ad: "Suç ve Ceza", aciklama: "Fyodor Mihayloviç Dostoyevski", fiyat: 80 },
            { ad: "İki Şehrin Hikâyesi", aciklama: "Charles Dickens", fiyat: 180 },
            { ad: "Saatleri Ayarlama Enstitüsü", aciklama: "Ahmet Hamdi Tanpınar", fiyat: 250 },
            { ad: "Harry Potter ve Felsefe Taşı", aciklama: "J.K. Rowling", fiyat: 250 },
            { ad: "Satranç", aciklama: "Stefan Zweig", fiyat: 250 },
            { ad: "Kürk Mantolu Madonna", aciklama: "Sabahattin Ali ", fiyat: 280 },
            { ad: "Küçük Prens", aciklama: "Antoine de Saint-Exupéry", fiyat: 350 },
            { ad: "Fareler ve İnsanlar", aciklama: "John Steinbeck", fiyat: 150 },
            { ad: "Denemeler", aciklama: "Montaigne", fiyat: 80 },
            { ad: "İnsan İnsana, Var Mısın?", aciklama: "Doğan Cüceloğlu", fiyat: 180 },
            { ad: "Simyacı", aciklama: "Paulo Coelho", fiyat: 250 },
            { ad: "Henüz Vakit Varken Gülüm", aciklama: "Nazım Hikmet", fiyat: 250 }
        ]
    }
];