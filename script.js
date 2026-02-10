document.addEventListener('DOMContentLoaded', () => {

    const controls = document.querySelectorAll('[data-var]');

    controls.forEach(control => {
        control.addEventListener('input', updateArt);
    });

    function updateArt(e) {
        const input = e.target;
        const value = input.value;
        const unit = input.dataset.unit || '';
        const variableName = input.dataset.var;

        const card = input.closest('.exhibit-card');

        card.style.setProperty(variableName, value + unit);

        const labelSpan = input.previousElementSibling;
        if (labelSpan) {
            labelSpan.textContent = value + unit;
        }
    }
});