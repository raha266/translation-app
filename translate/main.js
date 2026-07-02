const selectTag = document.querySelectorAll("select")
const fromText = document.querySelector("#fromtext")
const toText = document.querySelector("#totext")
const translateBtn = document.querySelector(".translate")
const icons = document.querySelectorAll("img")

selectTag.forEach((tag, id) => {

    for (country_code in languages) {
        let select;
        if (id == 0 && country_code == "en") {
            select = "selected"
        }
        else if (id == 1 && country_code == "ar") {
            select = "selected"
        }
        let option = `<option ${select} value="${country_code}">${languages[country_code]}</option>`
        tag.insertAdjacentHTML("beforeend", option) //inserting options tag inside select tag
    }

})

translateBtn.addEventListener("click", () => {
    let text = fromText.value
    let translateFrom = selectTag[0].value
    let translateTo = selectTag[1].value
    const apiURL = `https://api.mymemory.translated.net/get?q=${text}!&langpair=${translateFrom}|${translateTo}`
    fetch(apiURL).then(res => res.json()).then(data => {
        toText.value = data.responseData.translatedText
    })
})

icons.forEach(icon => {
    icon.addEventListener("click", (eo) => {
        if (eo.target.classList.contains("copy")) {
            if (eo.target.id == "from") {
                navigator.clipboard.writeText(fromText.value)
            }
            else {
                navigator.clipboard.writeText(toText.value)
            }
        }
        else {
            let utterance
            if (eo.target.id == "from") {
                utterance = new SpeechSynthesisUtterance(fromText.value)
                utterance.lang = selectTag[0].value
            }
            else {
                utterance = new SpeechSynthesisUtterance(toText.value)
                utterance.lang = selectTag[1].value
            }
            speechSynthesis.speak(utterance)
        }
    })
})





//the link:
//https://api.mymemory.translated.net/get?q=Hello World!&langpair=en|it







