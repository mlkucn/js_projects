// Oturma düzeni , seçilecek koltukların bulunduğu kısım
const oturmaDuzeni = document.querySelector('.oturma_duzeni')

// Oturma düzeni içerisinde yer alan koltuklar
const koltuklar = document.querySelectorAll('.oturma_duzeni .koltuk:not(.dolu)')

// Yolcu tipi
const yolcuTipi = document.getElementById('YolcuTipi')

// Bilet Adedi
const biletAdedi = document.getElementById('adet')

// Bilet Fiyatı
let biletFiyati = +yolcuTipi.value || 0;


// Tutar
const tutar = document.getElementById('tutar')

oturmaDuzeni.addEventListener('click', (e) => {
    if (e.target.classList.contains('koltuk') && !e.target.classList.contains('dolu')) {
        e.target.classList.toggle('secilmis')
    }
    secimiGuncelle()
})

yolcuTipi.addEventListener('change', () => {
    biletFiyati = +yolcuTipi.value
    secimiGuncelle()
})

const secimiGuncelle = () => {
    const secilmisKoltuklar = document.querySelectorAll('.oturma_duzeni .koltuk.secilmis')

    biletAdedi.innerText = secilmisKoltuklar.length
    tutar.innerText = secilmisKoltuklar.length * biletFiyati
}
