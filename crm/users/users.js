let users = [
    // {
    //     id: 1,
    //     name: 'John',
    //     email: 'johnjohn@test.ru'
    // },
    // {
    //     id: 2,
    //     name: 'Anna',
    //     email: 'annaanna@test.ru'
    // },
    // {
    //     id: 3,
    //     name: 'Max',
    //     email: 'maxmax@test.ru'
    // },
    // {
    //     id: 4,
    //     name: 'Jan',
    //     email: 'janjan@test.ru'
    // },
    // {
    //     id: 5,
    //     name: 'Feb',
    //     email: 'febfeb@test.ru'
    // }

];

function renderUsers() {
    const usersDiv = document.getElementById('users');
    users.forEach((user) => {

        const card = document.createElement('div');
        card.classList.add('page-user');

        const id = document.createElement('div');
        id.classList.add('user__id');
        id.textContent = user.id;

        const avatar = document.createElement('img');
        avatar.classList.add('user__avatar');
        avatar.src = '../../assets/avatarPlaceholder.png';

        const name = document.createElement('div');
        name.classList.add('user__name');
        name.textContent = user.name;

        const email = document.createElement('div');
        email.classList.add('user__email');
        email.textContent = user.email;

        const actions = document.createElement('div');
        actions.classList.add('user__actions');

        const edit = document.createElement('img');
        edit.classList.add('edit');
        edit.src = "../../assets/pencil 1.png";

        edit.addEventListener("click", () => {

            const emailInput = document.createElement('input');
            emailInput.type = 'email';
            emailInput.value = email.textContent;
            emailInput.classList.add('user__edit-input');

            const nameInput = document.createElement('input');
            nameInput.type = 'text';
            nameInput.value = name.textContent;
            nameInput.classList.add('user__edit-input');

            email.replaceWith(emailInput);
            name.replaceWith(nameInput);

            const saveChange = async () => {
                const newEmail = emailInput.value.trim();
                const newName = nameInput.value.trim();
                const apiUrl = 'https://task-crm.deep-oasis.ru';

                try {
                    const token = localStorage.getItem('token');
                    const response = await fetch(apiUrl + '/api/users/' + item.id, {
                        method: 'PATCH',
                        headers: {
                            'Content-Type': 'application/json',
                            'Authorization': 'Bearer ' + token
                        },
                        body: JSON.stringify({
                            email: newEmail,
                            name: newName
                        })
                    });
                    if (response.ok) {
                        email.textContent = newEmail;
                        name.textContent = newName;

                        emailInput.replaceWith(email);
                        nameInput.replaceWith(name);
                    }
                } catch (error) {
                    console.error(error);
                }
            };
            emailInput.addEventListener("keypress", (e) => {
                if (e.key === "Enter") saveChange();
            });
            nameInput.addEventListener("keypress", (e) => {
                if (e.key === "Enter") saveChange();
            })
        })


        const deleteButton = document.createElement('img');
        deleteButton.classList.add('delete');
        deleteButton.src = "../../assets/trash1.png";
        deleteButton.addEventListener('click', () => {console.log("test" + "")})

        actions.append(edit);
        actions.append(deleteButton);

        card.append(id);
        card.append(avatar);
        card.append(email);
        card.append(name);
        card.append(actions);

        usersDiv.append(card);
    })

}

async function loadUsers() {
    const apiUrl = 'https://task-crm.deep-oasis.ru';

    try {
        const token = localStorage.getItem("token");

        const response = await fetch(apiUrl + '/api/users', {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + token
            }
        });

        const data = await response.json();
        users = data.items;
        console.log(users);
        renderUsers();
    } catch (error) {
        console.error(error);
    }
}

loadUsers();