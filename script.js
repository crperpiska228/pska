document.addEventListener('DOMContentLoaded', () => {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const serviceCards = document.querySelectorAll('.service-card');
    const visibleCountEl = document.getElementById('visible-count');

    filterButtons.forEach((button) => {
        button.addEventListener('click', () => {
            filterButtons.forEach((btn) => btn.classList.remove('active'));
            button.classList.add('active');

            const selectedCategory = button.getAttribute('data-category');
            let visibleCount = 0;

            serviceCards.forEach((card) => {
                const cardCategory = card.getAttribute('data-category');
                if (selectedCategory === 'all' || selectedCategory === cardCategory) {
                    card.style.display = 'flex';
                    visibleCount++;
                } else {
                    card.style.display = 'none';
                }
            });

            if (visibleCountEl) visibleCountEl.textContent = visibleCount;
        });
    });

    const calcForm = document.getElementById('calc-form');
    const nameInput = document.getElementById('client-name');
    const serviceSelect = document.getElementById('service-select');
    const countInput = document.getElementById('device-count');
    const urgentCheckbox = document.getElementById('urgent-order');
    const commentTextarea = document.getElementById('order-comment');
    const charCountEl = document.getElementById('char-count');
    let resultBox = document.getElementById('calc-result');

    if (calcForm) {
        calcForm.addEventListener('submit', (e) => e.preventDefault());
        if (!resultBox) {
            resultBox = document.createElement('div');
            resultBox.id = 'calc-result';
            resultBox.className = 'calculator__result';
            calcForm.appendChild(resultBox);
        }
    }

    function updateCalculation() {
        if (!serviceSelect || !resultBox) return;

        const clientName = nameInput ? nameInput.value.trim() : '';
        const selectedOption = serviceSelect.options[serviceSelect.selectedIndex];
        const serviceName = selectedOption ? selectedOption.value : '';
        const basePrice = selectedOption ? Number(selectedOption.getAttribute('data-price')) : 0;
        const count = countInput ? Math.max(1, Number(countInput.value) || 1) : 1;
        const isUrgent = urgentCheckbox ? urgentCheckbox.checked : false;

        if (!serviceName || basePrice === 0) {
            resultBox.innerHTML = 'Итоговая стоимость: <strong style="color: #EF4444; font-size: 18px;">0 ₽</strong>';
            return;
        }

        let totalPrice = basePrice * count;
        if (isUrgent) totalPrice = Math.round(totalPrice * 1.3);

        resultBox.innerHTML = `
            ${clientName ? `<div style="margin-bottom: 4px;">Расчёт для: <b>${clientName}</b></div>` : ''}
            <div>Услуга: <b>${serviceName}</b> (${count} шт.)${isUrgent ? ' + срочно 30%' : ''}</div>
            <div style="margin-top: 8px; font-size: 16px;">
                Итоговая стоимость: <strong style="color: #EF4444; font-size: 20px;">${totalPrice.toLocaleString('ru-RU')} ₽</strong>
            </div>
        `;
    }

    if (nameInput) nameInput.addEventListener('input', updateCalculation);
    if (serviceSelect) serviceSelect.addEventListener('change', updateCalculation);
    if (countInput) {
        countInput.addEventListener('input', updateCalculation);
        countInput.addEventListener('change', updateCalculation);
    }
    if (urgentCheckbox) urgentCheckbox.addEventListener('change', updateCalculation);

    if (commentTextarea && charCountEl) {
        commentTextarea.addEventListener('input', () => {
            charCountEl.textContent = commentTextarea.value.length;
        });
    }

    document.querySelectorAll('.service-card__btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            const card = btn.closest('.service-card');
            const serviceTitle = card.querySelector('.service-card__title').textContent.trim();

            if (serviceSelect) {
                for (let i = 0; i < serviceSelect.options.length; i++) {
                    if (serviceSelect.options[i].value === serviceTitle) {
                        serviceSelect.selectedIndex = i;
                        break;
                    }
                }
                updateCalculation();
            }

            const calcSection = document.getElementById('calculator');
            if (calcSection) calcSection.scrollIntoView({ behavior: 'smooth' });
        });
    });

    updateCalculation();
});
