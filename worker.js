export function kontrol(sicaklik) {
    if (sicaklik > 8) {
        return "Riskli";
    }

    return "Normal";
}

export default {
    async fetch(request) {
        const url = new URL(request.url);
        const deger = url.searchParams.get("sicaklik");

        // Girilen sıcaklığı kontrol et
        if (
            deger === null ||
            deger.trim() === "" ||
            !Number.isFinite(Number(deger))
        ) {
            return new Response("Gecerli sicaklik giriniz", {
                status: 400
            });
        }

        // Sıcaklığı sayıya dönüştür ve sonucu hesapla
        const sicaklik = Number(deger);
        const sonuc = kontrol(sicaklik);

        console.log("Sicaklik:", sicaklik, "Sonuc:", sonuc);

        return new Response("Sonuc: " + sonuc);
    }
};
