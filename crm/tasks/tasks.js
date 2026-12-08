function addTask() {
    const text = document.getElementById("schedule-input-form");
    const textInput = text.value.trim();
    if (textInput === "") return;

    const tasks = document.getElementById("schedule-tasks");

    const task = document.createElement("div");
    task.classList.add("schedule__task");

    const label = document.createElement("label");
    label.classList.add("schedule__task-component");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.classList.add("schedule__tasks--checkbox");

    checkbox.addEventListener("change", () => {
        task.classList.toggle("completed", checkbox.checked);
    });

    label.append(checkbox, textInput);

    const actions = document.createElement("div");
    actions.classList.add('user__actions');

    const edit = document.createElement('img');
    edit.classList.add('edit');
    edit.src = "../../assets/pencil 1.png";


    const deleteButton = document.createElement('img');
    deleteButton.classList.add('delete');
    deleteButton.src = "../../assets/trash1.png";
    deleteButton.addEventListener('click', () => task.remove())

    actions.append(edit);
    actions.append(deleteButton);

    task.append(label);
    task.append(actions);
    tasks.append(task);

    text.value = "";
}

async function loadTasks() {
    const apiUrl = 'https://task-crm.deep-oasis.ru';

    try {
        const response = await fetch(apiUrl + '/api/tasks');
        const data = await response.json();

        const tasks = document.getElementById("schedule-tasks");

        const task = document.createElement("div");
        task.classList.add("schedule__task");

        const label = document.createElement("label");
        label.classList.add("schedule__task-component");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.classList.add("schedule__tasks--checkbox");

        checkbox.addEventListener("change", () => {
            task.classList.toggle("completed", checkbox.checked);
        });

        label.append(checkbox, textInput);

        const actions = document.createElement("div");
        actions.classList.add('user__actions');

        const edit = document.createElement('img');
        edit.classList.add('edit');
        edit.src = "../../assets/pencil 1.png";


        const deleteButton = document.createElement('img');
        deleteButton.classList.add('delete');
        deleteButton.src = "../../assets/trash1.png";
        deleteButton.addEventListener('click', () => task.remove())

        actions.append(edit);
        actions.append(deleteButton);

        task.append(label);
        task.append(actions);
        tasks.append(task);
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
