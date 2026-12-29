// TOKUR ENGLISH - 5. Sınıf MEB Müfredatı (Ünite 1-10)
// 10.000 Benzersiz Soru Kökü ve Zor Seviye Soru Üreticisi (500 Test x 20 Soru)

const DATA = {
    names: [
        "Kerem", "Zeynep", "Efe", "Elif", "Mert", "Defne", "Can", "Ada", "Deniz", "Aras",
        "Bora", "Selin", "Yiğit", "Azra", "Kaan", "Ece", "Umut", "Lina", "Tuna", "Nehir",
        "Sarp", "Melis", "Emir", "Asya", "Rüzgar", "Doğa", "Berk", "Irmak", "Alper", "Derin"
    ],
    countries: [
        { c: "Spain", n: "Spanish", l: "Spanish", cap: "Madrid" },
        { c: "Germany", n: "German", l: "German", cap: "Berlin" },
        { c: "France", n: "French", l: "French", cap: "Paris" },
        { c: "Italy", n: "Italian", l: "Italian", cap: "Rome" },
        { c: "Japan", n: "Japanese", l: "Japanese", cap: "Tokyo" },
        { c: "England", n: "English", l: "English", cap: "London" },
        { c: "Russia", n: "Russian", l: "Russian", cap: "Moscow" },
        { c: "Greece", n: "Greek", l: "Greek", cap: "Athens" },
        { c: "China", n: "Chinese", l: "Chinese", cap: "Beijing" },
        { c: "Brazil", n: "Brazilian", l: "Portuguese", cap: "Brasilia" },
        { c: "Egypt", n: "Egyptian", l: "Arabic", cap: "Cairo" },
        { c: "Portugal", n: "Portuguese", l: "Portuguese", cap: "Lisbon" }
    ],
    subjects: [
        { s: "Maths", desc: "solving hard problems and equations" },
        { s: "Science", desc: "doing experiments in the lab" },
        { s: "Social Studies", desc: "learning about history and maps" },
        { s: "Physical Education", desc: "running, jumping and playing sports" },
        { s: "Information Technology", desc: "coding and using computers" },
        { s: "Geography", desc: "studying mountains, rivers and countries" },
        { s: "Art", desc: "painting and drawing pictures" },
        { s: "Music", desc: "singing songs and playing instruments" }
    ],
    places: [
        { p: "bakery", act: "buy fresh bread and warm muffins", item: "bread" },
        { p: "pharmacy", act: "get some medicine for a terrible headache", item: "medicine" },
        { p: "stationery", act: "buy notebooks, pencils and a ruler", item: "a notebook" },
        { p: "butcher's", act: "buy fresh meat for tonight's dinner", item: "meat" },
        { p: "library", act: "borrow history books quietly", item: "a book" },
        { p: "greengrocer's", act: "buy fresh tomatoes, oranges and apples", item: "vegetables" },
        { p: "toy shop", act: "buy a board game for my little brother", item: "a toy" },
        { p: "barber's", act: "get a haircut before the party", item: "a haircut" },
        { p: "hospital", act: "see a doctor immediately", item: "medical help" },
        { p: "post office", act: "send a letter and buy stamps", item: "stamps" }
    ],
    illnesses: [
        { ill: "toothache", advice: "see a dentist and avoid eating candies", symp: "hurting tooth" },
        { ill: "backache", advice: "have a rest and avoid carrying heavy boxes", symp: "pain in the back" },
        { ill: "sore throat", advice: "drink warm tea with honey and avoid cold water", symp: "difficulty swallowing" },
        { ill: "the flu", advice: "stay in bed and take vitamin C", symp: "sneezing and fever" },
        { ill: "stomachache", advice: "drink mint and lemon tea", symp: "pain in the belly" },
        { ill: "broken leg", advice: "stay calm and wait for an ambulance", symp: "cannot walk" },
        { ill: "earache", advice: "keep the ear warm and visit a doctor", symp: "pain inside the ear" },
        { ill: "cough", advice: "take cough syrup and rest", symp: "coughing all night" }
    ],
    hobbies: [
        { h: "sculpting", desc: "making statues out of clay or stone", place: "art room" },
        { h: "origami", desc: "folding colorful paper into shapes like birds", place: "desk" },
        { h: "checkers", desc: "playing a board game with round black and white pieces", place: "table" },
        { h: "hiking", desc: "walking long distances in nature and mountains", place: "forest" },
        { h: "dodgeball", desc: "avoiding being hit by a ball thrown by the other team", place: "schoolyard" },
        { h: "blind man's buff", desc: "covering one's eyes with a scarf to catch friends", place: "garden" },
        { h: "chess", desc: "moving kings, queens and pawns to checkmate the opponent", place: "club" },
        { h: "cycling", desc: "riding a bicycle along the park path", place: "park" }
    ],
    movies: [
        { type: "sci-fi", adj: "about space, aliens and futuristic robots", feel: "exciting" },
        { type: "horror", adj: "full of scary monsters and dark shadows", feel: "frightening" },
        { type: "comedy", adj: "hilarious and makes everyone laugh out loud", feel: "funny" },
        { type: "documentary", adj: "informative and about real life and wild animals", feel: "educational" },
        { type: "animation", adj: "full of colorful drawn characters", feel: "entertaining" },
        { type: "drama", adj: "very emotional and makes people cry", feel: "sad" },
        { type: "action", adj: "full of fast car chases and brave heroes", feel: "thrilling" }
    ],
    times: [
        { str: "07:15", eng: "quarter past seven" },
        { str: "08:45", eng: "quarter to nine" },
        { str: "10:30", eng: "half past ten" },
        { str: "14:20", eng: "twenty past two" },
        { str: "16:50", eng: "ten to five" },
        { str: "06:10", eng: "ten past six" },
        { str: "19:40", eng: "twenty to eight" },
        { str: "21:15", eng: "quarter past nine" },
        { str: "11:55", eng: "five to twelve" },
        { str: "13:30", eng: "half past one" }
    ],
    animals: [
        { name: "wolf", act: "hunting in the dark forest", can: "run very fast", habitat: "forest" },
        { name: "parrot", act: "repeating human words loudly", can: "fly and imitate sounds", habitat: "rainforest" },
        { name: "turtle", act: "walking very slowly on the grass", can: "carry its shell on its back", habitat: "garden" },
        { name: "dolphin", act: "jumping out of the blue sea", can: "swim intelligently", habitat: "ocean" },
        { name: "kitten", act: "playing with a ball of yarn", can: "climb curtains", habitat: "house" },
        { name: "puppy", act: "barking happily at the door", can: "fetch a stick", habitat: "yard" },
        { name: "eagle", act: "soaring high above the cliffs", can: "see tiny prey from miles away", habitat: "mountains" }
    ],
    months: [
        { m: "January", num: 1, season: "winter" },
        { m: "February", num: 2, season: "winter" },
        { m: "March", num: 3, season: "spring" },
        { m: "April", num: 4, season: "spring" },
        { m: "May", num: 5, season: "spring" },
        { m: "June", num: 6, season: "summer" },
        { m: "July", num: 7, season: "summer" },
        { m: "August", num: 8, season: "summer" },
        { m: "September", num: 9, season: "autumn" },
        { m: "October", num: 10, season: "autumn" },
        { m: "November", num: 11, season: "autumn" },
        { m: "December", num: 12, season: "winter" }
    ],
    festivals: [
        { name: "Republic Day", date: "October 29", act: "reading poems and decorating schools with flags" },
        { name: "Children's Day", date: "April 23", act: "performing folk dances with kids from all over the world" },
        { name: "Victory Day", date: "August 30", act: "watching military parades and concerts" },
        { name: "Youth and Sports Day", date: "May 19", act: "doing gymnastics shows in stadiums" }
    ]
};

// Deterministik rastgelelik (Her kullanıcıda aynı testte aynı şık sırası)
function seededRandom(seed) {
    let x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
}

function shuffleWithSeed(array, seed) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(seededRandom(seed + i) * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

function pick(arr, index) {
    return arr[Math.abs(index) % arr.length];
}

function getQuestionsForTest(testId) {
    const questions = [];
    for (let qIndex = 0; qIndex < 20; qIndex++) {
        const globalId = (testId - 1
