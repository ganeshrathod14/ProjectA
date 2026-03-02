
search = () =>{
    let input = document.getElementById("search").value

    let value = input;

    console.log(value)

    input.value = ""
}

const hamberger = document.getElementById("Hamberger");
const sidebar = document.getElementById("sidebar")

hamberger.addEventListener("click",() =>{
    sidebar.classList.toggle("active")
})
