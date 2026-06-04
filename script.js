
const punchline = document.querySelector('#punchline')
const setup = document.querySelector('#setup')
const button =document.querySelector('#getJoke')


button.addEventListener('click' , function(e){
    console.log('button clicked');
    setup.textContent = "Loading ..."
    punchline.textContent=" "
    fetch('https://official-joke-api.appspot.com/random_joke')
    .then((response)=>{
        return response.json()
    })
    .then((data)=>{
        console.log(data.setup);
        console.log(data.punchline);  

        setup.textContent = data.setup
        punchline.textContent = `${data.punchline}😂🤣`
    })
    .catch((error)=>{
        console.log(error);
        setup.textContent = "ERROR : 404"
        
    })
    
})