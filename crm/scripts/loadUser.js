async function uploadAvatar(file) {
    const apiUrl = 'https://task-crm.deep-oasis.ru';
    try {
        const token = localStorage.getItem("token");
        const response = await fetch(apiUrl + '/api/users/me/avatar', {
            method: 'POST',
            headers: {
                'Content-Type': file.type,
                'Authorization': 'Bearer ' + token
            },
            body: file
        });
        const data = await response.json();
        console.log(data);
        return data;

    } catch (err) {
        console.log(err);
    }
}

async function loadUser() {

    const apiUrl = 'https://task-crm.deep-oasis.ru';

    try {

        const token = localStorage.getItem('token');

        const currentUser = await fetch(apiUrl + '/api/auth/me', {
            headers: {
                'content-type': 'application/json',
                'Authorization': 'Bearer ' + token
            }
        });
        const data = await currentUser.json();
        console.log(data);

        const user = document.getElementById('user');


        const img = document.createElement('img');
        img.classList.add('user__avatar');
        img.src = "../../assets/avatarPlaceholder.png";

        if (data.avatarUrl) {
            const avatarResponse = await fetch(apiUrl + data.avatarUrl, {
                headers: {
                    'Authorization': 'Bearer ' + token
                }
            });
            debugger;

            const blob = await avatarResponse.blob();
            img.src = URL.createObjectURL(blob);

        }

        const fileInput = document.createElement('input');
        fileInput.type = 'file';
        fileInput.accept = 'image/jpg, image/png, image/webp, image/jpeg';
        fileInput.hidden = true;
        fileInput.onchange = async () => {
            const file = fileInput.files[0];
            console.log(file);
            if (!file) {
                return;
            }
            img.src = URL.createObjectURL(file);

            const data = await uploadAvatar(file);
            if (data && data.avatarUrl) {
                console.log(data.avatarUrl);
                fileInput.value = "";
            }
        }

        const edit = document.createElement('button');
        edit.classList.add('change__avatar');
        edit.classList.add('button');
        edit.textContent = 'Change Avatar';
        edit.onclick = async () => {
            console.log("test");
            fileInput.click();
        }

        const name = document.createElement('div');
        name.classList.add('user__name');
        name.textContent = data.name;

        const email = document.createElement('div');
        email.classList.add('user__email');
        email.textContent = data.email;

        user.append(img);
        user.append(edit);
        user.append(fileInput);
        user.append(name);
        user.append(email);
    } catch (error) {
        console.log(error);
    }
}

loadUser();