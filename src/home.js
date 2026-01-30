export const loadHome = function loadHome(){
    const content = document.getElementById("content");

    const contentContainer = document.createElement("div");
    contentContainer.classList.add('content-container');

    const restaurantDetails = document.createElement("div");
    restaurantDetails.classList.add('restaurant-details');

    const name = document.createElement("h1");
    const headline = document.createElement("h3");

    name.textContent = "L'Étoile";
    headline.textContent = "Experience the Art of Culinary Stardom";

    restaurantDetails.appendChild(name);
    restaurantDetails.appendChild(headline);

    contentContainer.appendChild(restaurantDetails);

    content.appendChild(contentContainer);
}