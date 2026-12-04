C'est quoi ce projet ?
C'est une petite application web pour gérer un stock de plantes.

On peut :

Voir des statistiques (combien de plantes, combien d'unités, combien ça vaut en argent)

Voir la liste des plantes sous forme de cartes avec photo

Ajouter une plante

Modifier une plante

Supprimer une plante

Chercher, filtrer et trier les plantes

Voir la météo d'une ville et avoir un conseil pour arroser ses plantes

Les fichiers du projet
Voici à quoi sert chaque fichier :

Fichier	À quoi ça sert
index.html	La page web (le squelette visible). Contient aussi les fenêtres pop-up (modals) pour ajouter/modifier.
app.js	Tout le code JavaScript : charger les données, afficher les cartes, gérer les clics, appeler la météo...
plants.json	La liste des plantes de départ (comme une base de données mais dans un fichier texte).
conseils.json	Les conseils d'arrosage selon la météo.
assets/	Le dossier avec les images (le logo par exemple).
Comment lancer le projet (IMPORTANT !)
Attention : tu ne peux PAS juste double-cliquer sur index.html. Ça ne marchera pas, parce que le code utilise fetch() pour lire plants.json et conseils.json, et les navigateurs bloquent ça quand on ouvre un fichier en local (file://).



Comment le code fonctionne (en gros)
1. Au démarrage
Quand la page s'ouvre, app.js fait ça :

js
loadplants()  // charge plants.json
Cette fonction :

Va chercher plants.json avec fetch

Met les plantes dans une variable globale appelée allPlants

Appelle affichage() pour créer les cartes

Appelle tableauDeBord() pour mettre à jour les chiffres en haut

2. Les 3 chiffres en haut (les KPIs)
C'est la fonction tableauDeBord() :

References : combien de plantes différentes

Unites en stock : la somme des quantités

Valeur totale : somme de (quantité x prix)

3. Les cartes de plantes
C'est la fonction affichage(plants). Elle :

Vide le conteneur #card-container

Pour chaque plante, crée une carte Bootstrap (image, nom, infos, boutons)

Ajoute les boutons "Modifier" et "Supprimer" avec leurs clics

Astuce débutant : c'est beaucoup de document.createElement(). C'est normal, c'est comme ça qu'on fait en JS pur. Avec React ce serait plus court, mais ici c'est pour apprendre.

4. Ajouter une plante
L'utilisateur remplit le formulaire (formDAjout)

recuperationData() vérifie que tout est correct (avec des regex)

Si tout va bien, on push() la nouvelle plante dans allPlants

On rappelle affichage() et tableauDeBord()

5. Rechercher, filtrer, trier
Chaque fonction (rechercher(), filtrer(), trier()) :

Filtre ou trie le tableau allPlants

Renvoie le résultat à affichage()

Exemple simple pour trier par prix :

js
const triés = allPlants.sort((a, b) => a.price - b.price)
affichage(triés)
6. La météo
L'utilisateur tape une ville

meteoF(city) appelle l'API Open-Meteo Geocoding pour trouver la ville

meteo(lat, long, name) appelle l'API Open-Meteo Forecast pour avoir la météo

conseils(code) lit conseils.json et affiche le conseil correspondant au code météo (0 = ciel dégagé, 61 = pluie, 95 = orage...)

Ces APIs sont gratuites et sans clé.


Le format des données
plants.json - une plante ressemble à ça :
json
{
  "id": "plt-001",
  "name": "Menthe Verte",
  "scientificName": "Mentha spicata",
  "category": "Aromatique",
  "exposition": "Mi-ombre",
  "watering": "Fréquent",
  "quantity": 46,
  "price": 15,
  "image": "https://images.unsplash.com/..."
}
Champ	Signification
id	Identifiant unique
name	Nom commun
scientificName	Nom scientifique
category	Catégorie (Aromatique, Plante d'intérieur...)
exposition	Soleil, ombre, mi-ombre...
watering	Fréquent, modéré, faible
quantity	Combien il en reste
price	Prix en DH (dirham)
image	Lien vers la photo
conseils.json - les conseils météo
C'est un objet avec des codes météo WMO comme clés :

json
{
  "0": "Ciel dégagé : Arrosage matinal recommandé...",
  "61": "Pluie faible : Suspendre l'arrosage...",
  "95": "Orage : Débrancher les équipements électriques..."
}
Le code météo vient de l'API Open-Meteo. Par exemple, 0 = ciel dégagé, 61 = pluie faible, 95 = orage.

Technologie	Rôle dans le projet
1. HTML5	Structure de la page (index.html) : dashboard, modals, formulaires, filtres.
2. CSS3	Mise en forme (souvent via les classes Bootstrap, mais aussi du style inline dans index.html).
3. JavaScript (ES6+)	Toute la logique applicative dans app.js : fetch, DOM, événements, async/await, regex, tableaux (filter, sort, reduce, find)...