// There is no authentication yet. The form only opens the dashboard,
// and never puts the password into the page address.
document.querySelector('form').addEventListener('submit', (event) => {
    event.preventDefault();
    window.location.href = 'dashboard.html';
});
