let start = document.querySelector(".start")
let stop1 = document.querySelector(".stop")
let h1 = document.querySelector("h1")
let box = document.querySelector(".box")
let body = document.querySelector("bosy")

let speach = new webkitSpeechRecognition()

start.addEventListener("click", () => {
    speach.start()
})

stop1.addEventListener("click", () => {
    speach.stop()
})

speach.addEventListener("result", (e)=> {
    console.log(e.results[0][0]. transcript);
    h1.textContent = e.results[0][0].transcript
    box.style.background = e.results[0][0].transcript   
    body.style.background = e.results[0][0].transcript   
})
speach.addEventListener
