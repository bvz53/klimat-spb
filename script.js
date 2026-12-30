const TOKEN = 'ВАШ_ТОКЕН_БОТА';
const CHAT_ID = 'ВАШ_CHAT_ID';

let basePrice = 12000;
let selectedService = 'Стандартный монтаж сплит-системы';

const optionButtons = document.querySelectorAll('.option-btn');
const trackSlider = document.getElementById('track-length');
const trackVal = document.getElementById('track-val');
const trackGroup = document.getElementById('track-group');
const totalPriceEl = document.getElementById('total-price');
const helpBuyCheckbox = document.getElementById('need-help-buy');

function updatePrice() {
    let total = basePrice;
    const length = parseInt(trackSlider.value, 10);
    trackVal.textContent = length;

    const isTrackRelevant = selectedService.includes('монтаж') || selectedService.includes('Закладка');
    if (isTrackRelevant) {
        trackGroup.style.display = 'block';
        if (length > 3) {
            total += (length - 3) * 1500;
        }
    } else {
        trackGroup.style.display = 'none';
    }

    totalPriceEl.textContent = total.toLocaleString('ru-RU') + ' ₽';
}

optionButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        optionButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        basePrice = parseInt(btn.dataset.price, 10);
        selectedService = btn.dataset.name;
        updatePrice();
    });
});

trackSlider.addEventListener('input', updatePrice);

document.getElementById('tg-form').addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const price = totalPriceEl.textContent;
    const length = trackSlider.value;
    const helpBuy = helpBuyCheckbox.checked ? 'Да, нужен подбор техники' : 'Своя техника';

    let details = `Услуга: ${selectedService}`;
    if (trackGroup.style.display !== 'none') {
        details += `\nДлина трассы: ~${length} м`;
    }

    const message = `Новая заявка с сайта:\nИмя: ${name}\nТелефон: ${phone}\n${details}\nОборудование: ${helpBuy}\nРасчет на сайте: ${price}`;

    if (TOKEN === 'ВАШ_ТОКЕН_БОТА') {
        alert(`Тестовая заявка:\n\n${message}`);
        this.reset();
        updatePrice();
        return;
    }

        fetch(`https://telegram.org{TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            chat_id: CHAT_ID,
            text: message
        })
    })
    .then(res => {
        if (res.ok) {
            alert('Заявка отправлена. Владимир Владимирович скоро перезвонит.');
            this.reset();
            updatePrice();
        } else {
            alert('Ошибка отправки. Позвоните по номеру +7 (921) 560-51-44.');
        }
    })
    .catch(() => {
        alert('Ошибка сети. Позвоните по номеру +7 (921) 560-51-44.');
    });
});
