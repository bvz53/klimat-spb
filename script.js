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
const needKpCheckbox = document.getElementById('need-kp');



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
    const needKp = needKpCheckbox && needKpCheckbox.checked ? 'Да, подготовить КП / смету' : 'Нет';

    let details = `Услуга: ${selectedService}`;
    if (mountDetails.style.display !== 'none') {
        details += `\nСтена: ${wallType}`;
        details += `\nДлина трассы: ${trackSlider.value} м`;
        details += `\nДлина штробы: ${strobeSlider.value} м`;
    }

    const message = `Новая заявка с сайта:\nИмя: ${name}\nТелефон: ${phone}\n${details}\nОборудование: ${helpBuy}\nКП / смета: ${needKp}\nРасчет: ${price}`;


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
// Интерактивный пульт ДУ и настенный кондиционер
const wallAc = document.getElementById('wall-ac');
const wallAcTemp = document.getElementById('wall-ac-temp');
const remoteScreen = document.getElementById('remote-screen');
const screenTemp = document.getElementById('screen-temp');
const screenModeLabel = document.getElementById('screen-mode-label');
const btnPower = document.getElementById('btn-power');
const btnUp = document.getElementById('btn-temp-up');
const btnDown = document.getElementById('btn-temp-down');
const modeBtns = document.querySelectorAll('[data-ac-mode]');

if (wallAc && btnPower) {
    let isAcOn = true;
    let acMode = 'cool';
    let currentTemp = 21;

    function syncAc() {
        wallAc.classList.remove('heat', 'off');
        remoteScreen.classList.remove('off');

        if (!isAcOn) {
            wallAc.classList.add('off');
            remoteScreen.classList.add('off');
            wallAcTemp.textContent = '--°';
            screenTemp.textContent = '--';
            return;
        }

        if (acMode === 'heat') {
            wallAc.classList.add('heat');
            screenModeLabel.textContent = 'HEAT ☀';
        } else {
            screenModeLabel.textContent = 'COOL ❄';
        }

        wallAcTemp.textContent = currentTemp + '°';
        screenTemp.textContent = currentTemp;
    }

    btnPower.addEventListener('click', () => {
        isAcOn = !isAcOn;
        syncAc();
    });

    btnUp.addEventListener('click', () => {
        if (!isAcOn) isAcOn = true;
        if (currentTemp < 30) currentTemp++;
        syncAc();
    });

    btnDown.addEventListener('click', () => {
        if (!isAcOn) isAcOn = true;
        if (currentTemp > 16) currentTemp--;
        syncAc();
    });

    modeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (!isAcOn) isAcOn = true;
            modeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            acMode = btn.dataset.acMode;
            currentTemp = acMode === 'heat' ? 26 : 21;
            syncAc();
        });
    });
}
