

const input = document.getElementById('input')
const button = document.getElementById('btn')
const list = document.getElementById('list')


function createToDo(){
    if(input.value.trim() === '') return


    const li = document.createElement('li')
    li.textContent = input.value

    const deleteBtn = document.createElement('button')
    deleteBtn.textContent = 'delete'
    li.appendChild(deleteBtn)

    deleteBtn.addEventListener('click' , () =>{
        li.remove()
    })

    const completeBtn = document.createElement('button')
    completeBtn.textContent = "complete"
    li.appendChild(completeBtn)



    let complete = false
    completeBtn.addEventListener('click' , () => {
        complete = !complete
        if(complete){
            li.style.textDecoration = 'line-through'
            completeBtn.textContent = 'unComplete'

        }else{
            li.style.textDecoration = 'none'
            completeBtn.textContent = 'complete'
        }
        
    })

    


    list.appendChild(li)
    input.value = ''
    

}

button.addEventListener('click', createToDo);

input.addEventListener('keydown', (event) => {
    if(event.key === "Enter"){
        createToDo()
        
    }
})
