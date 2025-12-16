const input = document.querySelector('input')
const temp = document.querySelector('.current-temp')
const wimg = document.querySelector('#wimg')
const feels = document.querySelector('.feels-like')
const loca = document.querySelector('#location-name')

const weatherApi = async () => {
    try {
        const response = await fetch(`https://api.weatherapi.com/v1/current.json?key=0c80b2b56f1943ada19100744230103&q=${input.value}&aqi=no`)
        const data = await response.json()

        console.log(data)
        loca.innerHTML = data.location.name
        temp.innerHTML = data.current.temp_c
        feels.innerHTML = `feels like ${data.current.feelslike_c}`
        if (data.current.condition.text === 'Mist') {
            wimg.src = "./images/day.svg";
        }

        else if (data.current.condition.text === 'Patchy rain nearby') {
            wimg.src = "./images/rainy-2.svg";
        }

        else if (data.current.condition.text === 'Overcast') {
            wimg.src = "./images/snowy-6.svg";
        }

        else {
            wimg.src = "./images/cloudy.svg";
        }

        wimg.style.display = "flex"

    } catch (error) {
        loca.innerHTML = "Location not found!"
        wimg.innerHTML = "none"
        temp.innerHTML = ""
        feels.innerHTML = ""
        wimg.style.display = "none"
        
}}            

input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') weatherApi()
})
