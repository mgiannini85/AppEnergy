// 🔚 Logout


document.getElementById('logoutForm').addEventListener('click', async function (e) {
    e.preventDefault();

    try {
        const response = await fetch('php/logout.php', {
            method: 'POST',
            credentials: 'include'
        });

        const resultText = await response.text();

        if (resultText.trim() === "logout") {
            window.location.href = 'login.html';
        }
    } catch (error) {
        console.error("Errore logout:", error);
    }
});