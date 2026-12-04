let allPlants = []
async function loadplants() {
    try {
        const response = await fetch("/plants.json")
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`)

        }
        const data = await response.json()
        allPlants = data.plants

        affichage(allPlants)
        tableauDeBord(allPlants)

    } catch (error) {
        console.error("Erreur lors du chargement de plants.json :", error)
    }
}
loadplants()

// ---------------- Tableau de bord & KPIs dynamiques -------------------

function tableauDeBord(data) {
    const reference = document.getElementById("nombre-reference")
    const arr = []
    data.filter(ele => {
        if (!arr.includes(ele.id)) {
            arr.push(ele.id)
        }
    })
    reference.innerText = arr.length

    const unitesEnStock = document.getElementById("nombre-unites")
    const sommeUnites = data.reduce((acc, plant) => acc + plant.quantity, 0)
    unitesEnStock.innerText = sommeUnites

    const valeurTotal = document.getElementById("valeur-totale")
    const total = data.reduce((acc, plant) => acc + (plant.quantity * plant.price), 0)
    valeurTotal.innerText = `${total} DH`

}



// ------------------ Affichage -------------------------------

const cardContainer = document.getElementById("card-container")

function affichage(plants) {

    cardContainer.innerHTML = ""

    if (plants == "") {
        const msg = document.createElement("h3")
        msg.innerText = "Aucun Plante"
        cardContainer.appendChild(msg)
    }

    plants.forEach(element => {
        let col = document.createElement("div")
        col.setAttribute("class", "col-12 col-sm-6 col-lg-3 h-100")

        let card = document.createElement("div")
        card.setAttribute("class", "card h-100")

        let photo = document.createElement("img")
        photo.setAttribute("src", `${element.image}`)
        photo.setAttribute("class", "card-img w-100")
        photo.setAttribute("style", "height: 200px; object-fit: cover")

        let cardBody = document.createElement("div")
        cardBody.setAttribute("class", "card-body")

        let name = document.createElement("h5")
        name.setAttribute("class", "card-title")
        name.setAttribute("id", "name")
        name.innerText = element.name;

        cardBody.appendChild(name)


        let scName = document.createElement("p")
        scName.setAttribute("class", "card-subtitle")
        scName.setAttribute("id", "scientificName")
        scName.innerText = `Sc Name : ${element.scientificName}`;

        cardBody.appendChild(scName)


        let category = document.createElement("p")
        category.setAttribute("class", "card-subtitle")
        category.setAttribute("id", "category")
        category.innerText = `category : ${element.category}`;

        cardBody.appendChild(category)


        let exposition = document.createElement("p")
        exposition.setAttribute("class", "card-subtitle")
        exposition.setAttribute("id", "exposition")
        exposition.innerText = `exposition : ${element.exposition}`;

        cardBody.appendChild(exposition)


        let watering = document.createElement("p")
        watering.setAttribute("class", "card-subtitle")
        watering.setAttribute("id", "watering")
        watering.innerText = `watering : ${element.watering}`;

        cardBody.appendChild(watering)


        let div = document.createElement("div")
        div.setAttribute("class", "d-flex justify-content-between")


        let quantity = document.createElement("p")
        quantity.setAttribute("class", "card-subtitle")
        quantity.setAttribute("id", "quantity")
        quantity.innerText = `quantity : ${element.quantity}`;

        div.appendChild(quantity)

        if (Number(element.quantity) <= 5) {
            let span = document.createElement("span")
            span.setAttribute("class", "badge bg-danger text-light border border-light rounded ms-2")
            span.textContent = "Stock critique"
            div.appendChild(span)
        }

        cardBody.appendChild(div)


        let price = document.createElement("p")
        price.setAttribute("class", "card-subtitle")
        price.setAttribute("id", "price")
        price.innerText = `price : ${element.price} DH`;

        cardBody.appendChild(price)


        let cardAction = document.createElement("div")
        cardAction.setAttribute("class", "d-flex justify-content-between")

        let modifBtn = document.createElement("a")
        modifBtn.setAttribute("class", "modifier btn btn-primary")
        modifBtn.setAttribute("type", "button")
        modifBtn.setAttribute("id", `${element.id}`)
        modifBtn.setAttribute("data-bs-toggle", "modal")
        modifBtn.setAttribute("data-bs-target", "#modificationModal")
        modifBtn.innerText = "Modifier"

        cardAction.appendChild(modifBtn)


        let suppBtn = document.createElement("a")
        suppBtn.setAttribute("class", "supprimer btn btn-danger")
        suppBtn.setAttribute("type", "button")
        suppBtn.setAttribute("id", `${element.id}`)
        suppBtn.innerText = "Supprimer"

        cardAction.appendChild(suppBtn)


        card.appendChild(photo)
        card.appendChild(cardBody)
        card.appendChild(cardAction)

        col.appendChild(card)

        cardContainer.appendChild(col)
    })

    const modifButtons = document.querySelectorAll(".modifier")
    modifButtons.forEach(btn => {
        btn.addEventListener("click", modification)
    })

    const suppButtons = document.querySelectorAll(".supprimer")
    suppButtons.forEach(btn => {
        btn.addEventListener("click", suppression)
    })
}

// ---------------- L'ajout --------------------

const formAjouter = document.forms["formDAjout"]

formAjouter.addEventListener("submit", event => {
    event.preventDefault()
    let nouveauPlant = recuperationData()
    if (nouveauPlant != undefined) {
        allPlants.push(nouveauPlant)
        affichage(allPlants)
        tableauDeBord(allPlants)
    }

})

function recuperationData() {
    let compteurId = Date.now();

    const regexNom = /^(?:.*[a-zA-ZÀ-ÿ]){5,}.*$/
    const prixmodif = /^\d+$/
    const regexPrice = /^\d+$/

    if (!regexNom.test(formAjouter.nom.value)) {
        document.getElementById("err-nom").textContent = "Nom invalide (Au moins 5 lettres)"
        return
    }

    if (!regexNom.test(formAjouter.scname.value)) {
        document.getElementById("err-scname").textContent = "Nom scientifique invalide (Au moins 5 lettres)"
        return
    }

    if (!regexNom.test(formAjouter.categorie.value)) {
        document.getElementById("err-categorie").textContent = "Catégorie invalide (Au moins 5 lettres)"
        return
    }

    if (!regexNom.test(formAjouter.exposition.value)) {
        document.getElementById("err-exposition").textContent = "Exposition invalide (Au moins 5 lettres)"
        return
    }

    if (!regexNom.test(formAjouter.watering.value)) {
        document.getElementById("err-watering").textContent = "Type d'arrosage invalide (Au moins 5 lettres)"
        return
    }

    if (!prixmodif.test(formAjouter.quantite.value)) {
        document.getElementById("err-quantite").textContent = "Quantité invalide (Nombre positif)"
        return
    }

    if (!regexPrice.test(formAjouter.prixunitaire.value)) {
        document.getElementById("err-prix").textContent = "Prix invalide (Nombre positif)"
        return
    }

    const plant = {
        id: compteurId,
        name: formAjouter.nom.value,
        scientificName: formAjouter.scname.value,
        category: formAjouter.categorie.value,
        exposition: formAjouter.exposition.value,
        watering: formAjouter.watering.value,
        quantity: Number(formAjouter.quantite.value),
        price: Number(formAjouter.prixunitaire.value),
        image: "https://images.unsplash.com/photo-1591989331039-f645c3d7888c?auto=format&fit=crop&w=600&q=80"
    }
    formAjouter.reset()
    return plant
}

// ------------- modification --------------

const modifForm = document.forms["modificationform"]

function modification(e) {
    const plantAModifier = allPlants.find(ele => ele.id == e.target.id)
    
    modifForm.plantId.value = plantAModifier.id
    modifForm.categorie.value = plantAModifier.category;
    modifForm.quantite.value = plantAModifier.quantity;
    modifForm.prixunitaire.value = plantAModifier.price;

    modifForm.addEventListener("submit", event => {
        event.preventDefault()

        const regexCategorie = /^(?:.*[a-zA-ZÀ-ÿ]){5,}.*$/
        const prixmodif = /^\d+$/
        const regexPrice = /^\d+$/

        if (!regexCategorie.test(modifForm.categorie.value)) {
            document.getElementById("err-categoriemodif").textContent = "Catégorie invalide (Au moins 5 lettres)"
            return
        }

        if (!prixmodif.test(modifForm.quantite.value)) {
            document.getElementById("err-quantitemodif").textContent = "Quantité invalide (Nombre positif)"
            return
        }

        if (!regexPrice.test(modifForm.prixunitaire.value)) {
            document.getElementById("err-prixmodif").textContent = "Prix invalide (Nombre positif)"
            return
        }

        const plantModifier = allPlants.find(ele => ele.id == modifForm.plantId.value)

        plantModifier.category = modifForm.categorie.value
        plantModifier.quantity = modifForm.quantite.value
        plantModifier.price = modifForm.prixunitaire.value        

        affichage(allPlants)
        tableauDeBord(allPlants)
        modifForm.reset()
    })
}



//----------------- suppression ---------------------------

function suppression(e) {
    Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!"
    }).then((result) => {
        if (result.isConfirmed) {
            const plantASupprimer = allPlants.findIndex(ele => ele.id == e.target.id)
            allPlants.splice(plantASupprimer, 1)
            affichage(allPlants)
            tableauDeBord(allPlants)
        }
    })
}

//--------------------- recherche & filtrage & tri -------------------------------

// Recherche
const searche = document.getElementById("recherchePlantes")

searche.addEventListener("keyup", () => {
    rechercher()
})

function rechercher() {
    cardContainer.innerText = ""
    const resultSearche = allPlants.filter(ele => ele.scientificName.toLowerCase().includes(searche.value.toLowerCase()))
    affichage(resultSearche)
    if (resultSearche == "") {
        const msg = document.createElement("h3")
        msg.innerText = "Aucun résultat"
        cardContainer.appendChild(msg)
    }
}

// filtrage par catégorie
const selectCategorie = document.getElementById("categorieSelect")

selectCategorie.addEventListener("change", () => {
    filtrer()
})

function filtrer() {
    cardContainer.innerText = ""
    const resultFilter = allPlants.filter(ele => ele.category == selectCategorie.value)

    if (selectCategorie.value == "Tous les catégories") {
        affichage(allPlants)
    } else {
        affichage(resultFilter)
    }
}

// Tri
const typeSelect = document.getElementById("typeSelect")

typeSelect.addEventListener("change", () => {
    trier()
})

function trier() {
    cardContainer.innerText = ""

    if (typeSelect.value == "Séléctionner type de Tri") {
        affichage(allPlants)
    }

    if (typeSelect.value == "A-Z") {
        const triAZ = allPlants.sort((a, b) => a.name.localeCompare(b.name))
        affichage(triAZ)
    }

    if (typeSelect.value == "Z-A") {
        const triZA = allPlants.sort((a, b) => b.name.localeCompare(a.name))
        affichage(triZA)
    }

    if (typeSelect.value == "prixcroissant") {
        const prixCroissant = allPlants.sort((a, b) => a.price - b.price)
        affichage(prixCroissant)
    }

    if (typeSelect.value == "prixdécroissant") {
        const prixDecroissant = allPlants.sort((a, b) => b.price - a.price)
        affichage(prixDecroissant)
    }

    if (typeSelect.value == "quantité") {
        const quantité = allPlants.sort((a, b) => a.quantity - b.quantity)
        affichage(quantité)
    }
}
//############################## Widget Météo #############################################

const ville = document.getElementById("ville")
const temperature = document.getElementById("temperature")
const precipitation = document.getElementById("precipitation")
const wind = document.getElementById("wind")
const message = document.getElementById("message")

const rechercheMeteo = document.getElementById("btnMeteo")
const meteoVille = document.getElementById("rechercheMeteo")

rechercheMeteo.addEventListener("click", async () => {
    const city = meteoVille.value
    meteoF(city)
    const donn = await meteoF(city)
    meteo(donn[0].latitude, donn[0].longitude, donn[0].name)
    const code = await meteo(donn[0].latitude, donn[0].longitude, donn[0].name)
    conseils(code)
    console.log(code);

})




async function meteoF(city) {
    try {
        const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=10&language=en&format=json`)
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`)

        }

        const result = await response.json()
        const data = await result.results


        if (data == undefined) {
            message.innerText = "Ville introuvable"
        }
        return data

    } catch (error) {
        console.error("Erreur lors du chargement de plants.json :", error)
    }

}

async function meteo(lat, long, name) {
    try {
        const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${long}&current=temperature_2m,precipitation,wind_speed_10m,weather_code`)
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`)

        }
        const result = await response.json()


        ville.innerText = `Ville : ${name}`
        temperature.innerText = `Température : ${result.current.temperature_2m} ${result.current_units.temperature_2m}`
        precipitation.innerText = `Précipitations : ${result.current.precipitation} ${result.current_units.precipitation}`
        wind.innerText = `Vitesse du vent : ${result.current.wind_speed_10m} ${result.current_units.wind_speed_10m}`

        return result.current.weather_code

    } catch (error) {
        console.error("Erreur lors du chargement de plants.json :", error)
    }
}

async function conseils(code) {
    try {
        const response = await fetch("/conseils.json")
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`)

        }
        const result = await response.json()
        
        message.innerText = result[code]


    } catch (error) {
        console.error("Erreur lors du chargement de plants.json :", error)
    }
}