document.getElementById('loginForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const error = document.getElementById('error');

    if (!email || !password) {
        error.textContent = 'Please fill in all fields.';
        return;
    }

    if (password.length < 6) {
        error.textContent = 'Password must be at least 6 characters.';
        return;
    }

    error.textContent = '';
    // TODO: replace with real auth logic
    window.location.href = 'home.html';
});
