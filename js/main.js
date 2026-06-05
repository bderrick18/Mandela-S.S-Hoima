document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Fee Calculator
    const classSelect = document.getElementById('class-select');
    const boardingSelect = document.getElementById('boarding-select');
    const totalElement = document.getElementById('total-fee');
    const breakdown = document.getElementById('breakdown');

    const rates = {
        'S1': {day:780000, boarding:1150000},
        'S2': {day:780000, boarding:1150000},
        'S3': {day:820000, boarding:1200000},
        'S4': {day:820000, boarding:1200000},
        'S5': {day:950000, boarding:1380000},
        'S6': {day:950000, boarding:1380000}
    };

    function calculate() {
        if (!classSelect || !boardingSelect) return;
        const cls = classSelect.value;
        const isBoarding = boardingSelect.value === 'boarding';
        let tuition = rates[cls] ? (isBoarding ? rates[cls].boarding : rates[cls].day) : 0;

        let extra = 0;
        document.querySelectorAll('.optional:checked').forEach(chk => extra += parseInt(chk.value));

        const total = tuition + extra;
        if (totalElement) totalElement.textContent = total.toLocaleString('en-UG');

        if (breakdown) {
            breakdown.innerHTML = `
                <p><strong>Tuition:</strong> UGX ${tuition.toLocaleString('en-UG')}</p>
                <p><strong>Extras:</strong> UGX ${extra.toLocaleString('en-UG')}</p>
            `;
        }
    }

    if (classSelect) classSelect.addEventListener('change', calculate);
    if (boardingSelect) boardingSelect.addEventListener('change', calculate);
    document.querySelectorAll('.optional').forEach(cb => cb.addEventListener('change', calculate));
});