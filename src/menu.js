export const loadMenu = function loadMenu() {
    const content = document.getElementById('content');

    const menu = document.createElement("div");
    menu.classList.add('menu');

    const title = document.createElement("h1");
    title.textContent = "Menu";

    const apps = document.createElement("h2");
    apps.classList.add('appetizers');
    apps.textContent = "Appetizers";

    const entrees = document.createElement("h2");
    entrees.classList.add('entrees');
    entrees.textContent = "Entreés";

    const dessert = document.createElement("h2");
    dessert.classList.add('dessert');
    dessert.textContent = "Dessert";

    const foodItem1 = document.createElement("h2");
    foodItem1.classList.add('food-item');
    const foodItem2 = document.createElement("h2");
    foodItem2.classList.add('food-item');
    const foodItem3 = document.createElement("h2");
    foodItem3.classList.add('food-item');
    const foodItem4 = document.createElement("h2");
    foodItem4.classList.add('food-item');
    const foodItem5 = document.createElement("h2");
    foodItem5.classList.add('food-item');
    const foodItem6 = document.createElement("h2");
    foodItem6.classList.add('food-item');

    const app1Name = document.createElement("h3");
    app1Name.textContent = "Burrata aux Agrumes";

    const app1Description = document.createElement("p");
    app1Description.textContent = "Creamy burrata, citrus segments, basil oil, toasted pistachio";

    const app2Name = document.createElement("h3");
    app2Name.textContent = "Tuna Tartare";

    const app2Description = document.createElement("p");
    app2Description.textContent = "Hand-cut ahi tuna, shallot, caper, Dijon vinaigrette, crostini";

    const ent1Name = document.createElement("h3");
    ent1Name.textContent = "Duck Confit";

    const ent1Description = document.createElement("p");
    ent1Description.textContent = "Crispy duck leg, cherry gastrique, truffled lentils";

    const ent2Name = document.createElement("h3");
    ent2Name.textContent = "Wild Mushroom Risotto (V)";

    const ent2Description = document.createElement("p");
    ent2Description.textContent = "Porcini, thyme, aged parmesan, white truffle oil";

    const dessert1Name = document.createElement("h3");
    dessert1Name.textContent = "Crème Brûlée à la Vanille";

    const dessert1Description = document.createElement("p");
    dessert1Description.textContent = "Madagascar vanilla bean, caramelized sugar crust";

    const dessert2Name = document.createElement("h3");
    dessert2Name.textContent = "Tarte au Citron";

    const dessert2Description = document.createElement("p");
    dessert2Description.textContent = "Lemon curd, almond crust, torched meringue";


    foodItem1.append(app1Name, app1Description);
    foodItem2.append(app2Name, app2Description);
    foodItem3.append(ent1Name, ent1Description);
    foodItem4.append(ent2Name, ent2Description);
    foodItem5.append(dessert1Name, dessert1Description);
    foodItem6.append(dessert2Name, dessert2Description);

    apps.append(foodItem1, foodItem2);
    entrees.append(foodItem3, foodItem4);
    dessert.append(foodItem5, foodItem6);

    menu.append(title, apps, entrees, dessert);

    content.append(menu);
}