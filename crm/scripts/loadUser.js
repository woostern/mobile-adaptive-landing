async function loadUser() {
    const apiUrl = 'https://task-crm.deep-oasis.ru';

    try {
        const currentUser = await fetch(apiUrl + '/api/auth/me');
        const data = await currentUser.json();
        console.log(data);

        const user = document.getElementById('user');
        data.items.forEach(item => {

            const img = document.createElement('img');
            img.classList.add('user__avatar');
            img.src = "../../assets/avatar.png";

            const name = document.createElement('div');
            name.classList.add('user__name');
            name.textContent = item.name;

            const email = document.createElement('div');
            email.classList.add('user__email');
            email.textContent = item.email;

            user.append(img);
            user.append(name);
            user.append(email);
        })
    } catch (error) {
        console.log(error);
    }
}

loadUser();