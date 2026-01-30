let currentFilter = 'all'
function setFilter(filter) {
  currentFilter = filter
  renderTasks()
}

const taskInput = document.getElementById('taskInput')
const addBtn = document.getElementById('addBtn')
const taskList = document.getElementById('taskList')

let tasks = JSON.parse(localStorage.getItem('tasks')) || []

function renderTasks() {
  taskList.innerHTML = ''

  let filteredTasks = tasks

  if (currentFilter === 'pending') {
    filteredTasks = tasks.filter(task => !task.done)
  }

  if (currentFilter === 'done') {
    filteredTasks = tasks.filter(task => task.done)
  }

  filteredTasks.forEach((task, index) => {
    const li = document.createElement('li')
    li.className = task.done ? 'done' : ''

    li.innerHTML = `
      <span onclick="toggleTask(${tasks.indexOf(task)})">${task.text}</span>
      <button onclick="removeTask(${tasks.indexOf(task)})">❌</button>
    `

    taskList.appendChild(li)
  })

  localStorage.setItem('tasks', JSON.stringify(tasks))
}


function addTask() {
  const text = taskInput.value.trim()
  if (!text) return

  tasks.push({ text, done: false })
  taskInput.value = ''
  renderTasks()
}

function toggleTask(index) {
  tasks[index].done = !tasks[index].done
  renderTasks()
}

function removeTask(index) {
  tasks.splice(index, 1)
  renderTasks()
}

addBtn.addEventListener('click', addTask)

renderTasks(document.getElementById('taskCounter').innerText =
  `Você tem ${tasks.filter(t => !t.done).length} tarefas pendentes`
)
  
taskInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    addTask()
  }
})
