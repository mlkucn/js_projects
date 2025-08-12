// HTML elementlerini seç
const screenshotBtn = document.querySelector("#src-btn");
const screenshotPreview = document.querySelector(".src-preview");
const closeBtn = screenshotPreview.querySelector("#close-btn");

const captureScreen = async () => {
    try {
        // Tarayıcıdan mevcut sekmenin görüntüsünü almak için izin isteme
        const stream = await navigator.mediaDevices.getDisplayMedia({ preferCurrentTab: true });
        const video = document.createElement("video");

        video.srcObject = stream; // Yakalanan stream verisini video kaynağına aktarma
        video.play(); // Video oynatılmaya başlanmalı

        // Video meta verileri yüklendiğinde ekran görüntüsü al
        video.addEventListener("loadedmetadata", () => {
            // Yeni bir canvas oluştur
            const canvas = document.createElement("canvas");
            const ctx = canvas.getContext("2d");

            // Video genişliği ve yüksekliğini canvas genişliği ve yüksekliği olarak ayarla
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;

            // Video görüntüsünü canvas'a çiz
            ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

            // Video akışını durdur
            stream.getVideoTracks()[0].stop();

            // Canvas'taki görüntüyü önizleme alanına yerleştir
            const imageDataURL = canvas.toDataURL("image/png");
            screenshotPreview.querySelector("img").src = imageDataURL;
            screenshotPreview.classList.add("show");

            // Görüntüyü otomatik olarak indir
            const link = document.createElement("a");
            link.href = imageDataURL;
            link.download = "screenshot.png";
            link.click();
        });
    } catch (error) {
        alert("Ekran görüntüsü alınırken bir hata oluştu: " + error.message);
    }
};

// Önizleme kapatma düğmesine tıklama olayı
closeBtn.addEventListener("click", () => {
    screenshotPreview.classList.remove("show");
});

// Ekran görüntüsü düğmesine tıklama olayı
screenshotBtn.addEventListener("click", captureScreen);
