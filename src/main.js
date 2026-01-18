import './style.css'
const API_KEY = "d5bbeb7e3320722975999cf94dba29b8" // weather-app-demo
const form = document.getElementById("form")
const cityInput = document.getElementById("cityInput") 
const statusEl = document.getElementById("status") // loading and error statements 
const result = document.getElementById("result")
const temp = document.getElementById("temp")
const cityName = document.getElementById("cityName")

async function fetchWeather(city){
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    const res = await fetch(url)
    if (!res.ok){
        if (res.status ===401) throw new Error("API key is invalid.")
        if (res.status ===404) throw new Error("City not found.")
        throw new Error("Failed to fetch weather.")
    }

    return await res.json()

}


form.addEventListener("submit", async (e) => {
    e.preventDefault()

    const city = cityInput.value.trim()
    if (!city) return 

    statusEl.textContent = "Loading...."
    result.hidden = true

    try{
        const data = await fetchWeather(city)


        cityName.textContent = data.name
        temp.textContent = Math.round(data.main.temp)

        result.hidden = false
        statusEl.textContent = ''
    } catch (err) {
        statusEl.textContent = err.message
    }
})

