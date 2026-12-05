async function login() {
    const apiUrl = 'https://task-crm.deep-oasis.ru';
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    // if (email === "test@mail.ru" && password === "12345") {
    //     console.log("Вы вошли");
    //     localStorage.setItem("userEmail", email);
    //     window.location.href = "../home/home.html";
    // } else {
    //     console.log("Вы не вошли");
    // }

    try {

        const login = {
            email: email,
            password: password
        }

        const loginUrl = apiUrl + '/api/auth/login';

        const response = await fetch(loginUrl, {
            method: 'POST',
            body: JSON.stringify(login),
            headers: {
                'Content-Type': 'application/json',
            }
        });

        const data = await response.json();
        console.log(data);
        localStorage.setItem('token', data.token);
        localStorage.setItem('tokenType', data.tokenType);
        localStorage.setItem('expiresIn', data.expiresIn);
        localStorage.setItem('userEmail', email);
        window.location.href = "../home/home.html";
    } catch (error) {
        console.log(error);
    }
}