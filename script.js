const target = document.querySelector('.view')

fetch("https://rickandmortyapi.com/api/character")
.then((get) => get.json())
.then((data) => {
    const getURL = new URL(window.location.href)
    const pages = getURL.searchParams.get('page') || 1
    const totalPages = Math.ceil(data.results.length/6)
    const startPage = (pages-1)*6
    const endsPage = pages*6
    console.log(data)
    data.results.slice(startPage,endsPage).forEach((index) => {
        const div = document.createElement('div')
        const imgChar = document.createElement('img')
        const nameChar = document.createElement('p')
        const speciesChar = document.createElement('p')
        const genderChar = document.createElement('p')
        const statChar = document.createElement('p')
        imgChar.src = index.image
        nameChar.textContent = `Name : ${index.name}`
        speciesChar.textContent = `Species : ${index.species}`
        genderChar.textContent = `Gender : ${index.gender}`
        statChar.textContent = `Status : ${index.status}`


        div.classList.add('char')

        div.append(imgChar,nameChar,speciesChar,genderChar,statChar)
        target.append(div)
    })
})