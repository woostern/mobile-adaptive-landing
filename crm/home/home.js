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
    actions.classList.add("user__actions");

    const edit = document.createElement('img');
    edit.classList.add('edit');
    edit.src = "../../assets/pencil 1.png";


    const deleteButton = document.createElement('img');
    deleteButton.classList.add('delete');
    deleteButton.src = "../../assets/trash1.png";
    deleteButton.addEventListener('click', () => {console.log("test" + "")})

    actions.append(edit);
    actions.append(deleteButton);

    task.append(label);
    task.append(actions);
    tasks.append(task);

    text.value = "";
}