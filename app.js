async function loadplants() {
    try {
        const response = await fetch("/plants.json")
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`)

        }
        const data = await response.json()
        const plants = data.plants
        console.log(plants)
        createCard(plants)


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






function createCard(plants) {
    const cardContainer = document.getElementById("card-container")
    cardContainer.innerHTML = ""

    plants.forEach(element => {
        let col = document.createElement("div")
        col.setAttribute("class", "col")

        let card = document.createElement("div")
        card.setAttribute("class", "card h-100")

        let photo = document.createElement("img")
        photo.setAttribute("src", `${element.image}`)
        photo.setAttribute("class", "card-img")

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


        let quantity = document.createElement("p")
        quantity.setAttribute("class", "card-subtitle")
        quantity.setAttribute("id", "quantity")
        quantity.innerText = `quantity : ${element.quantity}`;

        cardBody.appendChild(quantity)


        let price = document.createElement("p")
        price.setAttribute("class", "card-subtitle")
        price.setAttribute("id", "price")
        price.innerText = `price : ${element.price}`;

        cardBody.appendChild(price)


        let cardAction = document.createElement("div")
        cardAction.setAttribute("class", "d-flex justify-content-between")

        let modifBtn = document.createElement("a")
        modifBtn.setAttribute("class", "btn btn-primary")
        modifBtn.setAttribute("type", "button")
        modifBtn.innerText = "Modifier"

        cardAction.appendChild(modifBtn)


        let suppBtn = document.createElement("a")
        suppBtn.setAttribute("class", "btn btn-danger")
        suppBtn.setAttribute("type", "button")
        suppBtn.innerText = "Supprimer"


        cardAction.appendChild(suppBtn)



        card.appendChild(photo)
        card.appendChild(cardBody)
        card.appendChild(cardAction)

        col.appendChild(card)

        cardContainer.appendChild(col)
    })


}


// < div class="col" >
//     <div class="card h-100">
//         <img src="https://images.unsplash.com/photo-1618164436241-4473940d1f5c?auto=format&fit=crop&w=600&q=80"
//             class="card-img-top" alt="...">
//             <div class="card-body">
//                 <h5 class="card-title" id="name">Card title</h5>
//                 <p class="card-subtitle" id="scientificName">scientificName : Salvia rosmarinus</p>
//                 <p class="card-subtitle" id="category">category : Aromatique</p>
//                 <p class="card-subtitle" id="exposition">exposition : Plein soleil</p>
//                 <p class="card-subtitle" id="watering">watering : Faible</p>
//                 <p class="card-subtitle" id="quantity">quantity : 53</p>
//                 <p class="card-subtitle" id="price">price : 15.5 DH</p>
//             </div>
//             <div class="d-flex justify-content-between">
//                 <a href="#" class="btn btn-primary" type="button">Modifier</a>
//                 <a href="#" class="btn btn-danger" type="button">Supprimer</a>
//             </div>
//     </div>
//             </div >