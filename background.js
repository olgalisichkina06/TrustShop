chrome.runtime.onMessage.addListener((request) => {   
    if (request.action === "save_results") {
        let result = {};

        if (request.isVerifiedBrand) {
            result = { 
                score: 0, 
                factors: [], 
                verdict: "ПРОВЕРЕНО", 
                color: "#1a73e8"
            };
        } else {
            let url = new URL(request.url);
            let d = request.data;
            let score = 0;
            let factors = [];

            if (url.protocol !== 'https:') { score += 20; factors.push("Отсутствует SSL-защита (+20)"); }
            const badZones = ['.xyz', '.top', '.shop', '.site'];
            if (badZones.some(z => url.hostname.endsWith(z))) { score += 25; factors.push("Недоверенная доменная зона (+25)"); }

            if (!d.hasLegal) { score += 15; factors.push("Юридические реквизиты не найдены (+15)"); }
            if (!d.hasPhone) { score += 15; factors.push("Нет контактного телефона (+15)"); }
            if (d.hasFreeEmail) { score += 10; factors.push("Почта на бесплатном домене (+10)"); }
            if (d.isTemplate) { score += 15; factors.push("Признаки типового шаблона (+15)"); }

            let verdict = "БЕЗОПАСНО";
            let color = "#28a745";
            if (score > 60) { verdict = "ОПАСНО"; color = "#dc3545"; }
            else if (score >= 30) { verdict = "ПОДОЗРИТЕЛЬНО"; color = "#f1a100"; }

            result = { score: Math.min(score, 100), factors: factors, verdict: verdict, color: color };
        }

        chrome.storage.local.set({ [request.url]: result });
    }
});