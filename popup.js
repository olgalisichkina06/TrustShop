document.addEventListener('DOMContentLoaded', function() {
    chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
        const url = tabs[0].url;
        chrome.storage.local.get([url], function(res) {
            const data = res[url];
            const riskValue = document.getElementById('risk-value');
            const badge = document.getElementById('badge');
            const list = document.getElementById('factors-list');

            if (data) {
                riskValue.innerText = data.score + '%';
                riskValue.style.color = data.color;
                badge.innerText = data.verdict;
                badge.style.backgroundColor = data.color;
                badge.style.display = "inline-block";

                list.innerHTML = "";

                if (data.verdict === "ПРОВЕРЕНО") {
                    list.innerHTML = `<li style="color:#1a73e8; border:none; justify-content:center; font-weight:bold;">
                        <span style="margin-right:10px; font-size:18px;">🛡️</span> Официальный бренд
                    </li>`;
                } 
                else if (data.factors.length > 0) {
                    let icon = data.score > 60 ? "⛔" : "⚠️";
                    data.factors.forEach(f => {
                        let li = document.createElement('li');
                        li.innerHTML = `<span style="margin-right:10px;">${icon}</span> ${f}`;
                        list.appendChild(li);
                    });
                } 
                else {
                    list.innerHTML = `<li style="color:#28a745; border:none; justify-content:center; font-weight:bold;">
                        <span style="margin-right:10px; font-size:18px;">✔️</span> Угроз не обнаружено
                    </li>`;
                }
            } else {
                riskValue.innerText = "0%";
                riskValue.style.color = "#28a745";
                badge.innerText = "БЕЗОПАСНО";
                badge.style.backgroundColor = "#28a745";
                badge.style.display = "inline-block";
                list.innerHTML = `<li style="color:#28a745; border:none; justify-content:center;">✔️ Угроз не обнаружено</li>`;
            }
        });
    });
});