// Fruit Loops
// The following lists are parallel lists
// Use them to develop code mentioned in the comments below

var fruits = [
    "apple"
    ,"banana"
    ,"grapes"
    ,"orange"
    ,"dragonfruit"
    ,"kiwi"
    ,"starfruit"
];

var calories = [
    95
    ,105
    ,35
    ,69
    ,61
    ,42
    ,28
];

var carbohydrates = [
    25
    ,27
    ,9
    ,18
    ,15
    ,10
    ,6.1
];

var sugars = [
    19
    ,14
    ,7.6
    ,12
    ,9
    ,6.2
    ,3.6
];

var fat = [
    0.3
    ,0.4
    ,0.1
    ,0.2
    ,0.5
    ,0.4
    ,0.3
];

var protein = [
    0.5
    ,0.4
    ,0.4
    ,1.3
    ,1.1
    ,0.8
    ,1
];

function printAllLists() {
    console.log("fruits:");
    console.log(fruits);
    console.log("calories:");
    console.log(calories);
    console.log("sugars:");
    console.log(sugars);
    console.log("carbohydrates:");
    console.log(carbohydrates);
    console.log("fat:");
    console.log(fat);
    console.log("protein:");
    console.log(protein);
}

printAllLists();

console.log("All fruits with 50 or more calories")
//----------- Q1 -----------//
// Print a list of all fruits that have at least 50 calories
for (var i = 0; i < fruits.length; i++) {
if (calories[i] >= 50) {
    console.log(fruits[i])
}
}

console.log("Here are the fruits with 7 or more letters")
//----------- Q2 -----------//
// Print all fruits with a name greater than 7 letters
for (var w = 0; w<fruits.length; w++) {
if (fruits[w].length >= 7) {
    console.log(fruits[w])
}
}

//----------- Q3 -----------//
// Print all fruits with less than 12 g of sugar
console.log("Fruits with 12 or more grams of sugar")
for (var s = 0; s<fruits.length; s++) {
    if (sugars[s] >= 12) {
        console.log(fruits[s])
    }
}

//----------- Q4 -----------//
// Print all fruits with more than 1 g of protein
console.log("Fruits with 1 or more grams of protein")
for (var p = 0; p<fruits.length; p++) {
    if(protein[p] >= 1) {
        console.log(fruits[p])
    }
}


//----------- Q5 -----------//
console.log("Fruits with at least 80 calories and at least 20g of carbs")
// Print all fruits with 80 or more calories and 20 g or more of carbs
for (var i = 0; i<fruits.length; i++) {
    if(calories[i] >= 80 && carbohydrates[i] >= 20) {
        console.log(fruits[i])
    }
}


//----------- Q6 -----------//
// Write a function that can add new fruits to ALL lists
function addFruit(name, amountCalories, amountSugars, amountCarbohydrates, amountFat, amountProtein) {
fruits.push(name);
calories.push(amountCalories);
sugars.push(amountSugars);
carbohydrates.push(amountCarbohydrates);
fat.push(amountFat);
protein.push(amountProtein);
}

//----------- Q7 -----------//
// Write a function that can add new fruits to ALL lists
// Add some new fruits to the lists
// Use itionix.comhttps://www.nutr/ for data
addFruit("WaterMelon",86,18,22,0.4,1.7);
addFruit("Blueberry",39,6.8,9.9,0.2,0.5);
addFruit("Mango",202,46,50,1.3,2.8);

console.log("\nI added some fruits\nNow the lists are:");
printAllLists();

//----------- Q8 -----------//
// Write a function that can delete a fruit from ALL the lists by name

function deleteFruit(name) {
var x = fruits.indexOf(name);
fruits.splice(x, 1);
calories.splice(x, 1);
sugars.splice(x, 1);
carbohydrates.splice(x,1);
fat.splice(x,1);
protein.splice(x,1);
}

//----------- Q9 -----------//
// Delete some of the original fruits
deleteFruit("apple");
deleteFruit("starfruit");
deleteFruit("orange");

console.log("\nI deleted some fruits\nNow the lists are:");
printAllLists();

//----------- Q10 -----------//
// Write a function that prints out the stats
// of a fruit nicely
function fruitStats(name) {
console.log(name)
var x = fruits.indexOf(name);
console.log("Calories: " + calories[x])
console.log("Sugar: " + sugars[x] + "g")
console.log("Total Carbohydrates: " + carbohydrates[x] + "g")
console.log("Total Fat: " + fat[x] + "g")
console.log("Protein: " + protein[x] + "g")
}

console.log("\nHere are some fruit stats:");
fruitStats("dragonfruit");
fruitStats("kiwi");
fruitStats("grapes");