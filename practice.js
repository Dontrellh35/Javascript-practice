function changeHeading() {
    document.getElementById("main-heading").innerHTML = "You clicked the button!"
}
    function resetHeading() {
    document.getElementById("main-heading").innerHTML = "Hello World"
}
let person = {
    name: "Deuce",
    age: 21,
    job: "Car Technician",
    greet: function() {
        console.log("My name is " + person.name)
    },
    introduce: function() {
        console.log("My name is " + person.name + " and I'm a " + person.job)
    }
}

person.age = 22
person.city = "Pennsylvania"

console.log(person.age)
console.log(person.city)

person.greet()
person.introduce()

let interest = ["Coding", "Piano", "Anime", "Manga"]
console.log(interest[0])
console.log(interest[1])
console.log(interest[2])
console.log(interest[3])
console.log(interest.length)

for (let i = 0; i < interest.length; i++) {
    console.log(interest[i])
}

interest.push ("Boxing")
interest.unshift("Volleyball")
interest.push("Soccer")
interest.unshift("Tennis")
interest.pop()
interest.shift()
console.log(interest)

for (let i = 0; i < interest.length; i++) {
    console.log(interest[i]) 
}

console.log(interest.includes("Anime"))
console.log(interest.includes("Football"))


const greet = (name) => {
    return "What's good " + name
}

console.log(greet("Deuce"))
console.log(greet("Jordan"))

const multiply = (a, b) => a * b 
console.log(multiply(5, 3))
console.log(multiply(10, 2))

interest.forEach(item => console.log(item)) // does the same thing( its shorter!!)

let numbers = [1, 2, 3, 4, 5]

let doubled = numbers.map(num => num * 2)

console.log(doubled)

let number = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

let evenNumber = number.filter(num => num % 2 === 0)

console.log(evenNumber)

let animeList = [
    { title: "Naruto", genre: "Action", rating: 9},
    { title: "Death Note", genre: "Thriller", rating: 10 },
    { title: "One Piece", genre: "Thriller", rating: 10},
    { title: "Bleach", genre: "Action", rating: 8}
]

console.log(animeList[0].title)
console.log(animeList[1].rating)

animeList.forEach(anime => console.log(anime.title))

let topRatedAnime = animeList.filter(anime => anime.rating >= 9)
console.log(topRatedAnime)

let titles = animeList.map(anime=>anime.title)
console.log(titles)
