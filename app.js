async function loadplants() {
    try {
        const response = await fetch("/plants.json")
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`)

        }
        const data = await response.json()
        const plants = data.plants

        createCard(plants)
        tableauDeBord(plants)


        return plants



    } catch (error) {
        console.error("Erreur lors du chargement de plants.json :", error)
    }

}
loadplants()



// const url = "/plants.json"

// async function loadData () {
//     const response = await axios.get(url)
//     const data = response.data.plants
//     console.log(data)
// }

// loadData()

// ---------------- Tableau de bord & KPIs dynamiques -------------------

function tableauDeBord(data) {
    const reference = document.getElementById("nombre-reference")
    reference.innerText = data.length


    const unitesEnStock = document.getElementById("nombre-unites")
    const sommeUnites = data.reduce((acc, plant) => acc + plant.quantity, 0)
    unitesEnStock.innerText = sommeUnites


    const valeurTotal = document.getElementById("valeur-totale")
    const total = data.reduce((acc, plant) => acc + (plant.quantity * plant.price), 0)
    valeurTotal.innerText = `${total} DH`

}



// ------------------ Affichage -------------------------------

const cardContainer = document.getElementById("card-container")

function createCard(plants) {

    cardContainer.innerHTML = ""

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
        btn.addEventListener("click", remplissageModifForm)
    })

    const suppButtons = document.querySelectorAll(".supprimer")
    suppButtons.forEach(btn => {
        btn.addEventListener("click", suppression)
    })

}


// ---------------- L'ajout --------------------

const formAjouter = document.forms["formDAjout"]

formAjouter.addEventListener("submit", async (event) => {
    event.preventDefault()

    let nouveauPlant = recuperationData()
    let data = await loadplants()
    data.push(nouveauPlant)
    cardContainer.innerHTML = ""
    createCard(data)

})

function recuperationData() {
    let compteurId = 121;
    const plant = {
        id: compteurId,
        name: formAjouter.nom.value,
        scientificName: formAjouter.scname.value,
        category: formAjouter.categorie.value,
        exposition: formAjouter.exposition.value,
        watering: formAjouter.watering.value,
        quantity: formAjouter.quantite.value,
        price: formAjouter.prixunitaire.value,
        image: "https://images.unsplash.com/photo-1591989331039-f645c3d7888c?auto=format&fit=crop&w=600&q=80"
    }
    compteurId++
    formAjouter.reset()
    return plant
}

// ------------- modification --------------

const modifForm = document.forms["modificationform"]


async function remplissageModifForm(e) {
    e.preventDefault()
    let data = await loadplants()

    const plantAModifier = data.find(ele => ele.id == e.target.id)


    modifForm.categorie.value = plantAModifier.category;
    modifForm.quantite.value = plantAModifier.quantity;
    modifForm.prixunitaire.value = plantAModifier.price;


    modifForm.addEventListener("submit", event => {
        event.preventDefault()

        plantAModifier.category = modifForm.categorie.value
        plantAModifier.quantity = modifForm.quantite.value
        plantAModifier.price = modifForm.prixunitaire.value
        createCard(data)
        modifForm.reset()

    })
}



//----------------- suppression ---------------------------

async function suppression(e) {
    const data = await loadplants()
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
            const plantASupprimer = data.findIndex(ele => ele.id == e.target.id)
            data.splice(plantASupprimer, 1)
            createCard(data)
        }
    });


}


//--------------------- recherche & filtrage & tri -------------------------------


// Recherche
const searche = document.getElementById("recherchePlantes")

searche.addEventListener("keyup", () => {
    rechercher()
})


async function rechercher() {
    cardContainer.innerText = ""
    const data = await loadplants()
    const resultSearche = data.filter(ele => ele.scientificName.toLowerCase().includes(searche.value.toLowerCase()))
    createCard(resultSearche)
}


// filtrage par catégorie
const selectCategorie = document.getElementById("categorieSelect")

selectCategorie.addEventListener("change", () => {
    filtrer()
})

async function filtrer() {
    cardContainer.innerText = ""
    const data = await loadplants()
    const resultFilter = data.filter(ele => ele.category == selectCategorie.value)

    if (selectCategorie.value == "Tous les catégories") {
        createCard(plants)
    } else {
        createCard(resultFilter)
    }


}

// Tri
const typeSelect = document.getElementById("typeSelect")

typeSelect.addEventListener("change", () => {
    trier()
})

async function trier() {
    cardContainer.innerText = ""
    const data = await loadplants()

    if (typeSelect.value == "Séléctionner type de Tri") {
        createCard(plants)
    }

    if (typeSelect.value == "A-Z") {
        const triAZ = data.sort((a, b) => a.name.localeCompare(b.name))
        createCard(triAZ)
    }

    if (typeSelect.value == "Z-A") {
        const triZA = data.sort((a, b) => b.name.localeCompare(a.name))
        createCard(triZA)
    }

    if (typeSelect.value == "prixcroissant") {
        const prixCroissant = data.sort((a, b) => a.price - b.price)
        createCard(prixCroissant)
    }
    
    if (typeSelect.value == "prixdécroissant") {
        const prixDecroissant = data.sort((a, b) => b.price - a.price)
        createCard(prixDecroissant)
    }
    
    if (typeSelect.value == "quantité") {
        const quantité = data.sort((a, b) => a.quantity - b.quantity)
        createCard(quantité)
    }

}