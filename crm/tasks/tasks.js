async function addTask() {
    debugger
    const text = document.getElementById("schedule-input-form");
    const textInput = text.value.trim();
    if (textInput === "") return;

    const apiUrl = 'https://task-crm.deep-oasis.ru';

    const token = localStorage.getItem("token");
    try {
        const response = await fetch(apiUrl + '/api/tasks', {
            method: 'POST',
            body: JSON.stringify({text: textInput}),
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + token
            }
        })
        await loadTasks();
    } catch (err) {
        console.log(err);
    }

}

let currentTask;

async function loadTasks() {

    const apiUrl = 'https://task-crm.deep-oasis.ru';

    try {

        const token = localStorage.getItem('token');

        const response = await fetch(apiUrl + '/api/tasks', {
            headers: {
                'content-type': 'application/json',
                'Authorization': 'Bearer ' + token
            }
        });
        const data = await response.json();

        const tasks = document.getElementById("schedule-tasks");
        tasks.innerHTML = '';
        data.items.forEach((item) => {

            const task = document.createElement("div");
            task.classList.add("schedule__task");


            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.classList.add("schedule__tasks--checkbox");
            checkbox.checked = item.checkbox;
            if (item.checkbox) {
                checkbox.classList.add("completed");
            }
            checkbox.addEventListener("change", () => {
                task.classList.toggle("completed", checkbox.checked);
            });

            const taskText = document.createElement("div");
            taskText.classList.add("schedule__task-text");
            taskText.textContent = item.text;

            const actions = document.createElement("div");
            actions.classList.add('user__actions');

            const edit = document.createElement('img');
            edit.classList.add('edit');
            edit.src = "../../assets/pencil 1.png";

            edit.addEventListener("click", () => {

                currentTask = item.id;
                console.log('rename');
                const renameInput = document.getElementById("dialog__input");
                renameInput.value = item.text;
                const dialog = document.getElementById('task-dialog');
                dialog.showModal();

            })


            const deleteButton = document.createElement('img');
            deleteButton.classList.add('delete');
            deleteButton.src = "../../assets/trash1.png";
            deleteButton.addEventListener('click', async () => {
                const token = localStorage.getItem('token');
                const response = await fetch(apiUrl + '/api/tasks/' + item.id, {
                    method: 'DELETE',
                    headers: {
                        'Authorization': 'Bearer ' + token
                    }

                })
                if (response.ok) {
                    task.remove()
                }
            })

            actions.append(edit);
            actions.append(deleteButton);

            task.append(checkbox);
            task.append(taskText);
            task.append(actions);
            tasks.append(task);
        })
    } catch (error) {
        console.log(error);
    }
}

loadTasks();

function filterTasks(filterType, clickedElement) {
    document.querySelectorAll('.filter__item').forEach((el) => {
        el.classList.remove('filter__item--active');
    });
    clickedElement.classList.add('filter__item--active');

    document.querySelectorAll('.schedule__task').forEach((task) => {
        const isCompleted = task.classList.contains('completed');

        if (filterType === 'active' && isCompleted) {
            task.style.display = 'none';
        } else if (filterType === 'completed' && !isCompleted) {
            task.style.display = 'none';
        } else {
            task.style.display = 'flex';
        }
    })
}

function closeDialog() {
    const dialog = document.getElementById('task-dialog');
    dialog.close();
}

async function saveNewTaskName() {

    debugger;
    const apiUrl = 'https://task-crm.deep-oasis.ru';
    const newTaskNameInput = document.getElementById("dialog__input");
    const newText = newTaskNameInput.value;
    try {
        const token = localStorage.getItem('token');
        const response = await fetch(apiUrl + '/api/tasks/' + currentTask, {
            method: 'PATCH',
            headers: {
                'content-type': 'application/json',
                'Authorization': 'Bearer ' + token
            },
            body: JSON.stringify({text: newText})
        });
        if (response.ok) {
            await loadTasks();
        }
        closeDialog();
    } catch (err) {
        console.log(err);
    }


}

