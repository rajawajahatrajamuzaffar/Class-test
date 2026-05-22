var getInp = document.querySelector("#user")
var getList = document.querySelector("#list")
var getBtn = document.querySelector("#btn")
getBtn.addEventListener('click', function () {

    getList.innerHTML += `<li> ${getInp.value} <button onclick='delBtn(this)'> Delete </button>
     <button onclick='editItem(this)'> Edit </button> </li>`

    getInp.value = " "

})

function delBtn(e) {
    e.parentNode.remove()
}

function delAll() {
    getList.innerHTML = ''
}


var currentitem;
// var getUpdateBtn = document.querySelector("#update")

function editItem(e) {
    currentitem = e.parentNode.firstChild
    getInp.value = e.parentNode.firstChild.textContent.trim()
    document.querySelector("#update").style.display = "inline-block"
}

function updateValue() {
    
    currentitem.textContent = getInp.value
     document.querySelector("#update").style.display = "none"
     getInp.value = ""
}






























