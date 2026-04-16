const inputC = document.querySelector('input')
const buttons = document.querySelectorAll('button')
const ulTaskList = document.getElementById("task-list")

let state = []
let i
function addMemory (){
    const inputData = inputC.value
    return state.push(inputData)
}
function cleanInput () {
    inputC.value = ''
}
function cleanRender() {
    ulTaskList.textContent = ''
}

function remove () {
    state.pop()
}


function render() {
    cleanRender()

    for(i = 0; i < state.length; i++) {
        const li = document.createElement('li')
        li.textContent = state[i]
        ulTaskList.append(li)
    }
    
    cleanInput()
}


buttons.forEach(button => {
    button.addEventListener('click', (btn) => {
    let btn1 = btn.currentTarget
    
    //if(state == '') {
//alert('Write a valid task')
    //}

    if(btn1.dataset.action === 'add') {
        addMemory()
        render()
    }

    if(btn1.dataset.action === 'remove') {
        render(remove())
    }
    
    console.log(state)
})
});



