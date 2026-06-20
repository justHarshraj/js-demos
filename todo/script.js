// DOM Elements
const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const taskDate = document.getElementById('task-date');
const taskPriority = document.getElementById('task-priority');
const taskList = document.getElementById('task-list');
const taskCounter = document.getElementById('task-counter');
const filterBtns = document.querySelectorAll('.filter-btn');

// State
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let currentFilter = 'all';

// Initialize
function init() {
    renderTasks();
    updateCounter();
}

// Event Listeners
taskForm.addEventListener('submit', addTask);
taskList.addEventListener('click', handleTaskAction);
filterBtns.forEach(btn => btn.addEventListener('click', setFilter));

// Functions
function addTask(e) {
    e.preventDefault();
    
    const text = taskInput.value.trim();
    if (!text) return; // Validation for empty tasks

    const newTask = {
        id: Date.now().toString(),
        text: text,
        date: taskDate.value,
        priority: taskPriority.value,
        completed: false
    };

    tasks.push(newTask);
    saveAndRender();
    
    // Reset form
    taskInput.value = '';
    taskDate.value = '';
    taskPriority.value = 'none';
}

function handleTaskAction(e) {
    const target = e.target;
    const taskItem = target.closest('.task-item');
    if (!taskItem) return;

    const id = taskItem.dataset.id;

    // Toggle Complete
    if (target.classList.contains('task-checkbox')) {
        toggleTask(id);
    }
    
    // Delete Task
    if (target.closest('.btn-delete')) {
        deleteTask(id);
    }

    // Edit Task
    if (target.closest('.btn-edit')) {
        enableEditMode(taskItem, id);
    }
}

function toggleTask(id) {
    tasks = tasks.map(task => 
        task.id === id ? { ...task, completed: !task.completed } : task
    );
    saveAndRender();
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveAndRender();
}

function enableEditMode(taskItem, id) {
    const task = tasks.find(t => t.id === id);
    if (!task) return;

    taskItem.classList.add('editing');
    
    const textContainer = taskItem.querySelector('.task-text');
    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'edit-input';
    input.value = task.text;
    
    textContainer.parentNode.insertBefore(input, textContainer);
    input.focus();

    const saveEdit = () => {
        const newText = input.value.trim();
        if (newText) {
            tasks = tasks.map(t => 
                t.id === id ? { ...t, text: newText } : t
            );
            saveAndRender();
        } else {
            // Revert if empty
            renderTasks();
        }
    };

    input.addEventListener('blur', saveEdit);
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            input.blur();
        }
    });
}

function setFilter(e) {
    filterBtns.forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');
    currentFilter = e.target.dataset.filter;
    renderTasks();
}

function saveAndRender() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
    renderTasks();
    updateCounter();
}

function getFilteredTasks() {
    switch (currentFilter) {
        case 'active':
            return tasks.filter(task => !task.completed);
        case 'completed':
            return tasks.filter(task => task.completed);
        default:
            return tasks;
    }
}

function renderTasks() {
    const filteredTasks = getFilteredTasks();
    
    taskList.innerHTML = '';
    
    if (filteredTasks.length === 0) {
        taskList.innerHTML = `<li style="text-align: center; color: var(--text-muted); padding: 20px;">No tasks found.</li>`;
        return;
    }

    filteredTasks.forEach(task => {
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''}`;
        li.dataset.id = task.id;

        // Formatting date
        let dateStr = '';
        if (task.date) {
            const d = new Date(task.date);
            dateStr = `<span class="date"><i class="fa-regular fa-calendar" style="margin-right: 4px;"></i>${d.toLocaleDateString()}</span>`;
        }

        li.innerHTML = `
            <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''}>
            <div class="task-content">
                <span class="task-text">${escapeHTML(task.text)}</span>
                <div class="task-meta">
                    <span class="priority-indicator priority-${task.priority}">${task.priority !== 'none' ? task.priority : ''}</span>
                    ${dateStr}
                </div>
            </div>
            <div class="task-actions">
                <button class="btn-icon btn-edit" title="Edit"><i class="fa-solid fa-pen"></i></button>
                <button class="btn-icon btn-delete" title="Delete"><i class="fa-solid fa-trash"></i></button>
            </div>
        `;
        taskList.appendChild(li);
    });
}

function updateCounter() {
    const activeTasksCount = tasks.filter(task => !task.completed).length;
    taskCounter.textContent = `${activeTasksCount} task${activeTasksCount !== 1 ? 's' : ''} remaining`;
}

// Utility to prevent XSS
function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
        tag => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            "'": '&#39;',
            '"': '&quot;'
        }[tag] || tag)
    );
}

// Run on load
init();
