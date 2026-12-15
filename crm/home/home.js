async function loadCountTasks() {
    const apiUrl = 'https://task-crm.deep-oasis.ru';

    try {

        const token = localStorage.getItem("token");

        const countTasks = await fetch(apiUrl + '/api/dashboard/tasks', {
            headers: {
                'content-type': 'application/json',
                'Authorization': 'Bearer ' + token
            }
        });

        const data = await countTasks.json();
        console.log(data);
        const countDiv = document.getElementById('tasks-card-number');
        countDiv.textContent = data.count;

    } catch (error) {
        console.log(error);
    }
}

loadCountTasks();

async function loadTopUsers() {
    const apiUrl = 'https://task-crm.deep-oasis.ru';

    try {

        const token = localStorage.getItem('token');

        const topUsers = await fetch(apiUrl + '/api/dashboard/top-users', {
            headers: {
                'content-type': 'application/json',
                'Authorization': 'Bearer ' + token
            }
        });
        const data = await topUsers.json();
        console.log(data);

        const usersDiv = document.getElementById('users');
        data.items.forEach((item) => {

            const card = document.createElement('div');
            card.classList.add('users-card__item');

            const img = document.createElement('img');
            img.classList.add('user-card__avatar');
            img.src = "../../assets/pencil 1.png";

            const div = document.createElement('div');
            div.classList.add('user-card__name');
            div.textContent = item.name;

            card.append(img);
            card.append(div);
            usersDiv.append(card);

        })

    } catch (error) {
        console.log(error);
    }
}

loadTopUsers();