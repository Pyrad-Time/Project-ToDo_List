const inputC = document.querySelector('input')
const buttons = document.querySelectorAll('button')
const ulTaskList = document.getElementById("task-list")

let state = []

function addMemory (){
    const inputData = inputC.value
    return state.push(inputData)
}
function cleanInput () {
    inputC.value = ''
}

function remove () {
    console.log(state)
}
function render() {
    
    if (state.length == 0) {
        alert('Insira uma task')
    } else {
        let newState = state.pop()
        const li = document.createElement('li')
        li.textContent = newState
        ulTaskList.append(li)
    }
    

    cleanInput()
}


buttons.forEach(button => {
    button.addEventListener('click', (btn) => {
    let btn1 = btn.currentTarget

    if(button.dataset.action === 'add') {
        addMemory()
        render()
    }

    if(button.dataset.action === 'remove') {
        render(remove())
    }
    
    console.log(state)
})
});



