function performExpertScan() {
    const hostname = window.location.hostname;
    
    // БАЗА ДОВЕРЕННЫХ БРЕНДОВ (Whitelist)
    const verifiedBrands = ['ozon.ru', 'wildberries.ru', 'mvideo.ru', 'dns-shop.ru', 'avito.ru', 'yandex.ru'];

    if (verifiedBrands.some(brand => hostname.includes(brand))) {
        chrome.runtime.sendMessage({ 
            action: "save_results", 
            isVerifiedBrand: true, 
            url: window.location.href 
        });
        return;
    }

    const text = document.body.innerText;
    const results = {
        hasLegal: /ИНН|ОГРН|ОГРНИП|Реквизиты/i.test(text),
        hasPhone: /(\+7|8)\s?\(?\d{3}\)?\s?\d{3}[- ]?\d{2}[- ]?\d{2}/.test(text),
        hasFreeEmail: /@gmail\.com|@mail\.ru|@yandex\.ru|@bk\.ru/i.test(text),
        isTemplate: /powered by|lorem ipsum/i.test(document.documentElement.innerHTML)
    };

    chrome.runtime.sendMessage({ action: "save_results", data: results, url: window.location.href, isVerifiedBrand: false });
}

performExpertScan();