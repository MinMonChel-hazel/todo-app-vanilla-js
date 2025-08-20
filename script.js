document.addEventListener("DOMContentLoaded", () => {
    const storedTasks = JSON.parse(localStorage.getItem('tasks'))

    if(storedTasks) {
        storedTasks.forEach((task) => tasks.push(task))
    }
    updateTaskList();
    updateStatus();
})

let tasks = [];

const saveTask = () => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

const addTask = () => {
    const taskInput = document.getElementById('taskInput');
    const text = taskInput.value.trim();

    if(text) {
        tasks.push({text:text, completed: false});
        taskInput.value = '';

        updateTaskList();
        updateStatus();
        saveTask();
    }
};

const toggleTaskComplete = (index) => {
    tasks[index].completed = !tasks[index].completed;
    updateTaskList();
    updateStatus();
    saveTask();
};

const deleteTask = (index) => {
    tasks.splice(index, 1);
    updateTaskList();
    updateStatus();
    saveTask();
}

const editTask = (index) => {
    const taskInput = document.getElementById('taskInput');
    taskInput.value = tasks[index].text;
    tasks.splice(index, 1);
    updateTaskList();
    updateStatus();
    saveTask();
}

const updateStatus = (index) => {
    const completeTasks = tasks.filter(task => task.completed).length;
    const totalTasks = tasks.length;

    const progress = completeTasks / totalTasks * 100;

    const progressBar = document.querySelector('#progress');
    progressBar.style.width = `${progress}%`;

    const number = document.getElementById('number');
    number.textContent = `${completeTasks} / ${totalTasks}`;

    if (tasks.length && completeTasks === totalTasks) {
        blaskConfetti();
    }
};

const updateTaskList = () => {
    const taskList = document.querySelector('.taskList');
    taskList.innerHTML = '';

    tasks.forEach((task, index) => {
        const listItem = document.createElement('li');
        listItem.classList.add('taskItem');

        listItem.innerHTML = `
            <div class="taskDetails ${task.completed ? 'completed' : ''}">
                <input type="checkbox" ${task.completed ? 'checked' : ''}>
                <span class="taskText">${task.text}</span>
            </div>
            <div class="taskActions">
                <button class="edit" data-index="${index}" onClick="editTask(${index})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="delete" data-index="${index}" onClick="deleteTask(${index})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;

        listItem.addEventListener('change', () => toggleTaskComplete(index));

        taskList.appendChild(listItem);
    });
};

document.getElementById('newTask').addEventListener('click', function(event) {
    event.preventDefault();

    addTask();
})

const blaskConfetti = () => {
    const count = 200,
  defaults = {
    origin: { y: 0.7 },
  };

function fire(particleRatio, opts) {
  confetti(
    Object.assign({}, defaults, opts, {
      particleCount: Math.floor(count * particleRatio),
    })
  );
}

fire(0.25, {
  spread: 26,
  startVelocity: 55,
});

fire(0.2, {
  spread: 60,
});

fire(0.35, {
  spread: 100,
  decay: 0.91,
  scalar: 0.8,
});

fire(0.1, {
  spread: 120,
  startVelocity: 25,
  decay: 0.92,
  scalar: 1.2,
});

fire(0.1, {
  spread: 120,
  startVelocity: 45,
});
}