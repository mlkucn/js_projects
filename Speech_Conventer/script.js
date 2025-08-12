//bu nesne konuşma için kullanılan metin ve ses için
let speech = new SpeechSynthesisUtterance();

// sesleri saklamak için boş bir dizi
let voices = [];
 
//ses seçeneklerini listelemek için select etiketi kullanılıyor
let voiceSelect = document.querySelector("select");


//tarayıcıda kullanılan sesler yüklendiğinde çalışan fonksiyon tanımlanır. onvoiceschanged= sesler yüklendiğinde çalışır
window.speechSynthesis.onvoiceschanged = () => {
    // sesler voices dizisine atanır getVoices çağrılarak
   voices = window.speechSynthesis.getVoices();
   //varsayılan ilk ses atanır
   speech.voice = voices[0];

    // voices dizisindeki her ses select içine bir option olarak eklenir
   voices.forEach((voice, i) => (voiceSelect.options[i] = new Option
    //sesi temsil eden isimdir. i değeri sesi seçmek için kullanılan indeks numarasıdır
    (voice.name, i)));

};

//kullanıcı farklı ses seçmesi için fonksiyon tanımlanır
voiceSelect.addEventListener("change", () =>{
    //kullanıcı ses değiştirince seçilen ses güncellenir
    speech.voice = voices[voiceSelect.value];
});

//kullanıcı butona tıkladığında metni okuma başlar
document.querySelector("button").addEventListener("click",() =>{
    //textarea içindeki metin alınır 
    speech.text = document.querySelector("textarea").value;
    //metni okuma fonksiyonu 
    window.speechSynthesis.speak(speech);
});