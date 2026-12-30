const TOKEN = '8642417739:AAG2wYw4nrtMwoVW2QjHl0w-aLqQWZB63do';
const CHAT_ID = '1152101502';

let basePrice = 12000;
let selectedService = 'Монтаж сплит-системы (под ключ)';
let wallType = 'Газобетон / пеноблок';
let wallHoleExtra = 0;
let strobeRate = 1000;

const serviceBtns = document.querySelectorAll('#service-options .option-btn');
const wallBtns = document.querySelectorAll('#wall-options .option-btn');
const mountDetails = document.getElementById('mount-details');
const trackSlider = document.getElementById('track-length');
const trackVal = document.getElementById('track-val');
const strobeSlider = document.getElementById('strobe-length');
const strobeVal = document.getElementById('strobe-val');
const totalPriceEl = document.getElementById('total-price');
const breakdownEl = document.getElementById('calc-breakdown');
const helpBuyCheckbox = document.getElementById('need-help-buy');

function updatePrice() {
    let total = basePrice;
    const trackLen = parseInt(trackSlider.value, 10);
    const strobeLen = parseInt(strobeSlider.value, 10);

    trackVal.textContent = trackLen;
    strobeVal.textContent = strobeLen;

    const isMount = selectedService.includes('Монтаж сплит') || selectedService.includes('Закладка');

    if (isMount) {
        mountDetails.style.display = 'block';
        total += wallHoleExtra;

        if (trackLen > 3) {
            total += (trackLen - 3) * 1500;
        }
        if (strobeLen > 0) {
            total += strobeLen * strobeRate;
        }

        const strobeText = strobeLen > 0 ? `штроба ${strobeLen} м` : 'без штробления';
        breakdownEl.textContent = `${wallType.toLowerCase()}, трасса ${trackLen} м, ${strobeText}.`;
    } else {
        mountDetails.style.display = 'none';
        breakdownEl.textContent = `Базовая стоимость услуги: ${selectedService.toLowerCase()}.`;
    }

    totalPriceEl.textContent = total.toLocaleString('ru-RU') + ' ₽';
}

serviceBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        serviceBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        basePrice = parseInt(btn.dataset.price, 10);
        selectedService = btn.dataset.name;
        updatePrice();
    });
});

wallBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        wallBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        wallType = btn.dataset.wall;
        wallHoleExtra = parseInt(btn.dataset.hole, 10);
        strobeRate = parseInt(btn.dataset.strobeRate, 10);
        updatePrice();
    });
});

trackSlider.addEventListener('input', updatePrice);
strobeSlider.addEventListener('input', updatePrice);

document.getElementById('tg-form').addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const price = totalPriceEl.textContent;
    const helpBuy = helpBuyCheckbox.checked ? 'Да, нужен подбор техники' : 'Своя техника';

    let details = `Услуга: ${selectedService}`;
    if (mountDetails.style.display !== 'none') {
        details += `\nСтена: ${wallType}`;
        details += `\nДлина трассы: ${trackSlider.value} м`;
        details += `\nДлина штробы: ${strobeSlider.value} м`;
    }

    const message = `Новая заявка с сайта:\nИмя: ${name}\nТелефон: ${phone}\n${details}\nОборудование: ${helpBuy}\nРасчет: ${price}`;

        if (TOKEN === 'ВАШ_ТОКЕН_БОТА') {
        alert(`Тестовая заявка (бот еще не подключен):\n\n${message}`);
        return;
    }
const url = 'https://api.' + 'telegram.org/bot' + TOKEN + '/sendMessage';

    fetch(url, {

        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            chat_id: CHAT_ID,
            text: message
        })
    })
    .then(res => {
        if (res.ok) {
            alert('Заявка отправлена! Владимир Владимирович скоро перезвонит.');
            this.reset();
            updatePrice();
        } else {
            alert('Не удалось отправить. Позвоните по номеру +7 (921) 560-51-44.');
        }
    })
    .catch(() => {
        alert('Ошибка сети. Позвоните по номеру +7 (921) 560-51-44.');
    });
});
// Интерактивный пульт кондиционера
const acUnit = document.getElementById('ac-unit');
const acTemp = document.getElementById('ac-temp');
const airBg = document.getElementById('air-bg');
const acBtns = document.querySelectorAll('.ac-btn');

if (acUnit && acBtns.length) {
    acBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            acBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const mode = btn.dataset.mode;
            acUnit.classList.remove('heat', 'off');
            airBg.classList.remove('heat', 'off');

            if (mode === 'cool') {
                acTemp.textContent = '21°';
            } else if (mode === 'heat') {
                acUnit.classList.add('heat');
                airBg.classList.add('heat');
                acTemp.textContent = '26°';
            } else {
                acUnit.classList.add('off');
                airBg.classList.add('off');
                acTemp.textContent = '--°';
            }
        });
    });
}
