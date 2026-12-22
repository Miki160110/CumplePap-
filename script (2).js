const decorations = document.getElementById('decorations');

const colors = [
    '#f4a0c3',
    '#e879a8',
    '#ffe0e9',
    '#f5c96e',
    '#fff0d8'
];

// CORAZONES FLOTANTES

if (decorations) {

    for (let i = 0; i < 34; i++) {

        const el = document.createElement('span');

        el.className = 'particle';
        el.textContent = Math.random() > 0.18 ? '♥' : '✦';

        el.style.setProperty('--x', Math.random() * 100 + '%');
        el.style.setProperty('--s', (12 + Math.random() * 25) + 'px');

        el.style.setProperty(
            '--c',
            colors[Math.floor(Math.random() * colors.length)]
        );

        el.style.setProperty('--d', (8 + Math.random() * 10) + 's');
        el.style.setProperty('--delay', (-Math.random() * 18) + 's');
        el.style.setProperty('--drift', (-60 + Math.random() * 120) + 'px');

        decorations.appendChild(el);
    }

    // GLOBOS FLOTANTES

    for (let i = 0; i < 9; i++) {

        const el = document.createElement('span');

        el.className = 'balloon';

        el.style.setProperty('--x', Math.random() * 96 + '%');
        el.style.setProperty('--w', (23 + Math.random() * 27) + 'px');

        el.style.setProperty(
            '--c',
            colors[Math.floor(Math.random() * colors.length)]
        );

        el.style.setProperty('--d', (11 + Math.random() * 9) + 's');
        el.style.setProperty('--delay', (-Math.random() * 18) + 's');

        decorations.appendChild(el);
    }
}

// ABRIR LA CARTA

const envelope = document.querySelector('.pink-envelope');
const letterModal = document.querySelector('.letter-modal');
const closeLetter = document.querySelector('.letter-close');

if (envelope && letterModal) {

    envelope.addEventListener('click', function() {

        envelope.classList.add('open');

        setTimeout(function() {

            letterModal.classList.add('show');

        }, 450);

    });

}

// CERRAR LA CARTA

if (closeLetter && letterModal && envelope) {

    closeLetter.addEventListener('click', function() {

        letterModal.classList.remove('show');
        envelope.classList.remove('open');

    });

}

// CERRAR AL TOCAR FUERA DE LA CARTA

if (letterModal) {

    letterModal.addEventListener('click', function(event) {

        if (event.target === letterModal) {

            letterModal.classList.remove('show');

            if (envelope) {
                envelope.classList.remove('open');
            }

        }

    });

}

// CERRAR CON ESCAPE

document.addEventListener('keydown', function(event) {

    if (event.key === 'Escape' && letterModal) {

        letterModal.classList.remove('show');

        if (envelope) {
            envelope.classList.remove('open');
        }

    }

});

