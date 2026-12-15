async function registration() {
    const apiUrl = 'https://task-crm.deep-oasis.ru';
    const name = document.getElementById('name').value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const error = document.getElementById('error');
    error.classList.remove('error--show');

    try {
        const user = {
            name: name,
            email: email,
            password: password
        }

        const regUrl = apiUrl + '/api/auth/register';

        const response = await fetch(regUrl, {
            method: 'POST',
            body: JSON.stringify(user),
            headers: {
                'Content-Type': 'application/json',
            }
        });

        if (!response.ok) {

            error.classList.add('error--show');

            return;
        }

        const data = await response.json();
        console.log(data);

        window.location.href = "../login/login.html";
    } catch (error) {
        console.log(error);
    }
}