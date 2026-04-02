const PRICES = {
    gasoline: 6.69,
    ethanol: 5.80,
    diesel: 6.20
};

const fuelSelect   = document.getElementById('fuel-type');
const litersInput  = document.getElementById('liters');
const resultDisplay = document.getElementById('result');

const formatCurrency = (value) =>
    'R$ ' + value.toFixed(2).replace('.', ',');

const highlightCard = (fuel) => {
    Object.keys(PRICES).forEach((type) => {
        const card = document.getElementById('card-' + type);
        if (card) card.classList.toggle('active', type === fuel);
    });
};

const calculate = () => {
    const fuel   = fuelSelect.value;
    const liters = parseFloat(litersInput.value);

    if (!fuel || !litersInput.value || isNaN(liters) || liters <= 0) {
        resultDisplay.textContent = 'R$ 0,00';
        return;
    }

    const total = PRICES[fuel] * liters;
    resultDisplay.textContent = formatCurrency(total);

    resultDisplay.classList.remove('pop');
    void resultDisplay.offsetWidth;
    resultDisplay.classList.add('pop');
};

fuelSelect.addEventListener('change', () => {
    highlightCard(fuelSelect.value);
    calculate();
});

litersInput.addEventListener('input', () => {
    litersInput.value = litersInput.value.replace(/[^0-9.]/g, '');
    calculate();
});

document.getElementById('fuel-form').addEventListener('submit', (e) => e.preventDefault());