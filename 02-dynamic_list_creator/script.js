// const input = document.getElementById("itemInput");
// const addBtn = document.getElementById("addBtn");
// const list = document.getElementById("list");

// addBtn.addEventListener("click" , ()=>{
//    if(input.value === "") {
//     alert("Mat kr lala!")
//     return;
//    }

//    const li = document.createElement("li");
//    const delBtn = document.createElement("button");
//    delBtn.textContent = "Delete";
//    delBtn.classList.add("delete");

//    li.textContent = input.value;

//    delBtn.addEventListener("click" , ()=>{
//         li.remove();
//    })

//    li.appendChild(delBtn)
//    list.appendChild(li);

//    input.value = ""

// })


const input = document.getElementById('itemInput')
const addBtn= document.getElementById('addBtn')
const list = document.getElementById('list')

let currentEditItem=null


addBtn.addEventListener('click',()=>{
    const textValue=input.value.trim()
    // console.log(textValue)

    if(textValue===''){
        alert('Maat Kar LALA')
        return
    }
    const duplicate= document.querySelectorAll('#list span')

    for(let i of duplicate){
      if (i.textContent.toLowerCase() === textValue.toLowerCase() && i !== currentEditItem) {
            alert('LALA, this item is already on the list!');
        return;
        }  
    }
    if(currentEditItem!=null) {
        currentEditItem.textContent= textValue
        currentEditItem=null
        addBtn.textContent='Add'
        input.value=''

        return
    }

    const li =document.createElement('li')
    const itemText=document.createElement('span')
    itemText.textContent=textValue

    const btnContainer=document.createElement('div')
    btnContainer.classList.add('btn-container')

    const editBtn= document.createElement('button')
    editBtn.textContent='Edit'
    editBtn.classList.add('edit')

    editBtn.addEventListener('dblclick',()=> {
        input.value=itemText.textContent
        currentEditItem=itemText

        addBtn.textContent='Update'

        input.focus() // this puts the cursor on the input field
    })


    const delbtn= document.createElement('button')
    delbtn.textContent='Delete'
    delbtn.classList.add('delete')

    delbtn.addEventListener('click',()=>{
        li.remove()

        if(currentEditItem===itemText){
            input.value=''
            addBtn.textContent='Add'
            currentEditItem=null
        }
    })

    btnContainer.appendChild(editBtn)
    btnContainer.append(delbtn)

    li.appendChild(itemText)
    li.appendChild(btnContainer)

    list.appendChild(li)

    input.value=''


})