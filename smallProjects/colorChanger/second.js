const parent=document.querySelector('#parent')

parent.addEventListener("click",(e)=>{
    const button=e.target;
    console.log(button.id)
    const body=document.querySelector('body')
    body.style.backgroundColor=button.id
})
