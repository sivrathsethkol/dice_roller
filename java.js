    const value = document.getElementById("input")
    const submit = document.getElementById("submit")
    const result = document.getElementById("result")
    const imgs = document.getElementById("img")
    submit.onclick = rolling


    function  rolling(){
        const amount = value.value;
        const arr = []
        const img = []

        for(let  i = 0; i < amount; i++ ){
        const  amounts = Math.floor(Math.random()* 6) + 1;
            arr.push(amounts)
            img.push(`<img src="../picture/dice${amounts}.webp">`)
        }
        result.textContent = `dice: ${arr.join(", ")}`
        imgs.innerHTML = img.join("")
        console.log(arr)
    }   
