document.addEventListener('DOMContentLoaded', () => {
	const loading = document.getElementById('loadingScreen');
	const loginPage = document.getElementById('loginPage');
	const form = document.getElementById('loginForm');
	const errorMsg = document.getElementById('errorMsg');

	// Demo credentials (client-side check only). Replace with real auth on server.
	const DEMO_USER = '1';
	const DEMO_PASS = '2';

	// Simulate loading, then show login. Keep loading animation in CSS.
	setTimeout(() => {
		if (loading) loading.hidden = true;
		if (loginPage) loginPage.style.display = 'flex';
		const firstInput = document.getElementById('username');
		if (firstInput) firstInput.focus();
	}, 1000);

	// Handle login form submit
	if (form) {
		form.addEventListener('submit', (ev) => {
			ev.preventDefault();
			errorMsg.textContent = '';

			const user = (document.getElementById('username') || {}).value || '';
			const pass = (document.getElementById('password') || {}).value || '';

			if (!user || !pass) {
				errorMsg.textContent = 'Please enter both ID and password.';
				(document.getElementById('username') || document.getElementById('password')).focus();
				return;
			}

			// Simple demo validation
			if (user === DEMO_USER && pass === DEMO_PASS) {
				// Redirect to home page after successful login
				window.location.href = 'homepage.html';
			} else {
				errorMsg.textContent = 'Incorrect ID or password.';
				errorMsg.focus && errorMsg.focus();
			}
		});
	}
});
