if (!localStorage.getItem('users')) {
    const defaultUsers = [
        { name: "John Doe", email: "john@example.com", password: "12345", gender: "male" },
        { name: "Jane Smith", email: "jane@example.com", password: "abcde", gender: "female" }
    ];
    localStorage.setItem('users', JSON.stringify(defaultUsers));
    users = defaultUsers;
}

let users = JSON.parse(localStorage.getItem('users')) || [];
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;

function saveCurrentUser(user) {
    localStorage.setItem('currentUser', JSON.stringify(user));
    currentUser = user;
}

function clearCurrentUser() {
    localStorage.removeItem('currentUser');
    currentUser = null;
}

function showMessage(msg, type) {
    const errorMsg = document.getElementById('error-msg');
    if (!errorMsg) return;

    errorMsg.textContent = msg;
    errorMsg.style.display = 'block';
    errorMsg.style.color = type === 'success' ? 'green' : 'red';
}

const loginForm = document.getElementById('loginForm');

if (loginForm) {
    loginForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const email = document.getElementById('login-email').value.trim();
        const password = document.getElementById('login-password').value.trim();
        const gender = document.querySelector('input[name="gender"]:checked')?.value || '';
        if (!email || !password) {
            showMessage('⚠️ Please enter email and password.', 'error');
            return;
        }
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            if (gender) user.gender = gender;
            saveCurrentUser(user);
            showMessage(`✅ Welcome back, ${user.name || 'User'}!`, 'success');

            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);
        } else {
            showMessage('❌ Invalid email or password.', 'error');
        }
    });
}

