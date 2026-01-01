let users = JSON.parse(localStorage.getItem('users')) || [];

function showSignupMessage(msg, type) {
    const msgDiv = document.getElementById('signup-msg');
    if (!msgDiv) return;

    msgDiv.textContent = msg;
    msgDiv.style.display = 'block';
    msgDiv.style.color = type === 'success' ? 'green' : 'red';
}
const signupForm = document.getElementById('signupForm');

if (signupForm) {
    signupForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const name = document.getElementById('signup-name').value.trim();
        const email = document.getElementById('signup-email').value.trim();
        const password = document.getElementById('signup-password').value.trim();
        const gender = document.querySelector('input[name="gender"]:checked')?.value;

        if (!name || !email || !password || !gender) {
            showSignupMessage('⚠️ Please fill all fields.', 'error');
            return;
        }
        const existingUser = users.find(u => u.email === email);
        if (existingUser) {
            showSignupMessage('❌ Email is already registered.', 'error');
            return;
        }
        const newUser = { name, email, password, gender };
        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));

        showSignupMessage('✅ Signup successful! Redirecting to login...', 'success');

        setTimeout(() => {
            window.location.href = 'signin.html';
        }, 1500);
    });
}
