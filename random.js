const setup = document.getElementById("setup")
const punchline = document.getElementById("punchline")
const btn = document.getElementById("getjoke")

btn.addEventListener("click",()=>{
    fetch("https://official-joke-api.appspot.com/random_joke")
    .then(x=>x.json())
    .then(data=>{
        setup.innerHTML=data.setup
        setTimeout(()=>{
            punchline.innerHTML=data.punchline
        },2000)

    })
    .catch(err=>console.log(err))
})