const toggleBtn = document.getElementById('darkModeToggle');
const body = document.body;

toggleBtn.addEventListener('click', () => {
    // Alternar clase dark-mode
    body.classList.toggle('dark-mode');

    // Cambiar texto del botón según el estado
    if (body.classList.contains('dark-mode')) {
        toggleBtn.textContent = "☀️ Modo Claro";
    } else {
        toggleBtn.textContent = "🌙 Modo Oscuro";
    }
});