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


        const deleteButton = document.createElement('img');
        deleteButton.classList.add('delete');
        deleteButton.src = "../../assets/trash1.png";
        deleteButton.addEventListener('click', () => {console.log("test" + "")})

        actions.append(edit);
        actions.append(deleteButton);

        card.append(id);
        card.append(email);
        card.append(name);
        card.append(actions);

        usersDiv.append(card);
    })

}

async function loadUsers() {
    const apiUrl = 'https://task-crm.deep-oasis.ru';

    try {
        const response = await fetch(apiUrl + '/api/users');

        const data = await response.json();
        users = data.items;
        renderUsers();
    } catch (error) {
        console.error(error);
    }
}

loadUsers();