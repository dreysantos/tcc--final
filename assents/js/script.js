const ctx = document.getElementById('grafico');
const log = document.getElementById('log');

let dados = { indutivo: 0, capacitivo: 0, ir: 0 };

const chart = new Chart(ctx, {
    type: 'bar',
    data: {
        labels: ['Indutivo', 'Capacitivo', 'IR'],
        datasets: [{
            label: 'Ativações',
            data: [0, 0, 0]
        }]
    }
});

function ativarSensor(tipo) {
    const led = document.getElementById('led-' + tipo);
    if (!led) return;

    led.classList.add('ativo');
    setTimeout(() => led.classList.remove('ativo'), 500);

    dados[tipo]++;

    chart.data.datasets[0].data = [
        dados.indutivo,
        dados.capacitivo,
        dados.ir
    ];

    chart.update();

    adicionarLog(tipo);
    som();
}

function adicionarLog(tipo) {
    const item = document.createElement('li');
    item.textContent = "Sensor " + tipo + " ativado";
    log.prepend(item);
}

function som() {
    const audio = new Audio('https://www.soundjay.com/buttons/sounds/button-3.mp3');
    audio.play();
}

function modoAuto() {
    setInterval(() => {
        const tipos = ['indutivo', 'capacitivo', 'ir'];
        const random = tipos[Math.floor(Math.random() * 3)];
        ativarSensor(random);
    }, 1000);
}