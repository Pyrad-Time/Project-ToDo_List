const inputC = document.querySelector('input')
const buttons = document.querySelectorAll('button')
const ulTaskList = document.getElementById("task-list")

console.log(typeof(ulTaskList))
let state = []

function addMemory (){
    const inputData = inputC.value
    return state = inputData
}
function cleanInput () {
    return inputC.value = ''
}

function add () {
    const liTaskList = document.createElement('li')
    liTaskList.classList = "task__list"
    liTaskList.textContent = state
    return ulTaskList.appendChild(liTaskList)
}
function remove () {
    const liTaskList = document.getElementsByClassName('task__list')
     ulTaskList.removeChild('li')

    return console.log('remove')
}
function render(e) {
    e
    cleanInput()
    console.log('entrou no render')
}

buttons.forEach(button => {
    button.addEventListener('click', (btn) => {
    let btn1 = btn.currentTarget
    console.log(btn1, 'ct')

    if(button.dataset.action === 'add') {
        addMemory()
        render(add())
    }

    if(button.dataset.action === 'remove') {
        render(remove())
    }
    
})
});



