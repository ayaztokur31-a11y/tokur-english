// 5. Sınıf MEB Müfredatı (Ünite 1-10) Zor Seviye 10.000 Soru Üreticisi
// Her testte 20 soru x 500 test = 10.000 Deterministik (Sabit) Soru

const VOCAB_BANK = {
    names: ["Kerem", "Zeynep", "Efe", "Elif", "Mert", "Defne", "Can", "Ada", "Deniz", "Aras"],
    countries: [
        { c: "Spain", n: "Spanish", l: "Spanish" },
        { c: "Germany", n: "German", l: "German" },
        { c: "France", n: "French", l: "French" },
        { c: "Italy", n: "Italian", l: "Italian" },
        { c: "Japan", n: "Japanese", l: "Japanese" },
        { c: "England", n: "English", l: "English" },
        { c: "Russia", n: "Russian", l: "Russian" },
        { c: "Greece", n: "Greek", l: "Greek" }
    ],
    subjects: ["Maths", "Science", "Social Studies", "Physical Education", "Information Technology", "Geography"],
    places: [
        { p: "bakery", act: "buy fresh bread and muffins" },
        { p: "pharmacy", act: "get some medicine for my headache" },
        { p: "stationery", act: "buy notebooks, pencils and a ruler" },
        { p: "butcher's", act: "buy some meat for dinner" },
        { p: "library", act: "borrow some history books quietly" },
        { p: "greengrocer's", act: "buy fresh tomatoes and apples" }
    ],
    illnesses: [
        { ill: "toothache", advice: "should see a dentist and shouldn't eat candies" },
        { ill: "backache", advice: "shouldn't carry heavy things and should have a rest" },
        { ill: "sore throat", advice: "should drink warm tea with honey and shouldn't drink cold water" },
        { ill: "the flu", advice: "should stay in bed and take vitamin C" },
        { ill: "stomachache", advice: "should drink mint and lemon tea" }
    ],
    hobbies: [
        { h: "sculpting", desc: "making statues out of clay or stone" },
        { h: "origami", desc: "folding colorful paper into shapes like birds" },
        { h: "checkers", desc: "playing a board game with round black and white pieces" },
        { h: "hiking", desc: "walking long distances in nature and mountains" },
        { h: "dodgeball", desc: "avoiding being hit by a ball thrown by the other team" }
    ],
    movies: [
        { type: "sci-fi", adj: "exciting and about space and robots" },
        { type: "horror", adj: "frightening and full of scary monsters" },
        { type: "comedy", adj: "hilarious and makes everyone laugh" },
        { type: "documentary", adj: "informative and about real life and animals" },
        { type: "animation", adj: "full of drawn characters and fun adventures" }
    ],
    times: [
        { str: "07:15", eng: "quarter past seven" },
        { str: "08:45", eng: "quarter to nine" },
        { str: "10:30", eng: "half past ten" },
        { str: "14:20", eng: "twenty past two" },
        { str: "16:50", eng: "ten to five" }
    ],
    animals: [
        { name: "wolf", act: "hunting in the forest", can: "run very fast" },
        { name: "parrot", act: "repeating human words", can: "fly and imitate sounds" },
        { name: "turtle", act: "walking very slowly", can: "carry its house on its back" },
        { name: "dolphin", act: "jumping out of the sea", can: "swim intelligently" }
    ],
    months: [
        { m: "January", num: 1, season: "winter" },
        { m: "April", num: 4, season: "spring" },
        { m: "July", num: 7, season: "summer" },
        { m: "October", num: 10, season: "autumn" }
    ]
};

// Deterministik rastgelelik fonksiyonu (Herkeste aynı şıklar aynı sırada çıkar)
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

function getQuestionsForTest(testId) {
    const questions = [];
    for (let qIndex = 0; qIndex < 20; qIndex++) {
        const globalId = (testId - 1) * 20 + qIndex;
        const seed = (globalId + 1) * 7919;
        questions.push(generateHardQuestion(globalId, testId, qIndex, seed));
    }
    return questions;
}

function generateHardQuestion(globalId, testId, qIndex, seed) {
    const unit = qIndex % 10;
    const n1 = VOCAB_BANK.names[globalId % VOCAB_BANK.names.length];
    const n2 = VOCAB_BANK.names[(globalId + 3) % VOCAB_BANK.names.length];

    let text = "";
    let options = [];
    let answer = "";
    let explanation = "";

    if (unit === 0) {
        const item = VOCAB_BANK.countries[globalId % VOCAB_BANK.countries.length];
        const wrong = VOCAB_BANK.countries[(globalId + 1) % VOCAB_BANK.countries.length];
        const s1 = VOCAB_BANK.subjects[globalId % VOCAB_BANK.subjects.length];
        const s2 = VOCAB_BANK.subjects[(globalId + 2) % VOCAB_BANK.subjects.length];
        text = `Read the dialogue carefully:\n${n1}: Where are you from and how many languages do you speak?\n${n2}: I am from ${item.c}. I am ${item.n}, so I speak ${item.l} and English. My favorite class is ${s1}, not ${s2}.\n\nWhich of the following is CORRECT according to the text?`;
        answer = `${n2} is ${item.n} and enjoys solving/studying ${s1}.`;
        options = [
            answer,
            `${n2} comes from ${wrong.c} and speaks ${wrong.l}.`,
            `${n2}'s favorite lesson is ${s2}.`,
            `${n2} can only speak one language.`
        ];
        explanation = `Metinde ${n2}'nin ${item.c} (ülke) vatandaşı olduğu yani '${item.n}' (millet) olduğu ve en sevdiği dersin ${s1} olduğu açıkça belirtilmiştir. Diğer şıklar metinle çelişmektedir.`;
    } else if (unit === 1) {
        const item = VOCAB_BANK.places[globalId % VOCAB_BANK.places.length];
        const w1 = VOCAB_BANK.places[(globalId + 1) % VOCAB_BANK.places.length].p;
        const w2 = VOCAB_BANK.places[(globalId + 2) % VOCAB_BANK.places.length].p;
        const w3 = VOCAB_BANK.places[(globalId + 3) % VOCAB_BANK.places.length].p;
        text = `Imagine you need to ${item.act}. You ask a stranger for directions. Which place should the stranger direct you to?`;
        answer = `The ${item.p}`;
        options = [answer, `The ${w1}`, `The ${w2}`, `The ${w3}`];
        explanation = `Cümlede '${item.act}' eylemi verilmiştir. Bu işlemin yapılabileceği yer İngilizcede '${item.p}' olarak adlandırılır.`;
    } else if (unit === 2) {
        const item = VOCAB_BANK.hobbies[globalId % VOCAB_BANK.hobbies.length];
        const w1 = VOCAB_BANK.hobbies[(globalId + 1) % VOCAB_BANK.hobbies.length].h;
        const w2 = VOCAB_BANK.hobbies[(globalId + 2) % VOCAB_BANK.hobbies.length].h;
        const w3 = VOCAB_BANK.hobbies[(globalId + 3) % VOCAB_BANK.hobbies.length].h;
        text = `${n1}: What is your favorite free-time activity?\n${n2}: I really enjoy ${item.desc}. It requires patience and skill!\n\nWhich activity is ${n2} talking about?`;
        answer = item.h.charAt(0).toUpperCase() + item.h.slice(1);
        options = [
            answer,
            w1.charAt(0).toUpperCase() + w1.slice(1),
            w2.charAt(0).toUpperCase() + w2.slice(1),
            w3.charAt(0).toUpperCase() + w3.slice(1)
        ];
        explanation = `'${item.desc}' tanımı İngilizcede '${item.h}' etkinliğini ifade eder.`;
    } else if (unit === 3) {
        const item = VOCAB_BANK.times[globalId % VOCAB_BANK.times.length];
        const w1 = VOCAB_BANK.times[(globalId + 1) % VOCAB_BANK.times.length].eng;
        const w2 = VOCAB_BANK.times[(globalId + 2) % VOCAB_BANK.times.length].eng;
        const w3 = VOCAB_BANK.times[(globalId + 3) % VOCAB_BANK.times.length].eng;
        text = `${n1} wakes up and checks the digital clock. It shows ${item.str}. How do we express this time correctly in English?`;
        answer = `It is ${item.eng}.`;
        options = [answer, `It is ${w1}.`, `It is ${w2}.`, `It is ${w3}.`];
        explanation = `${item.str} saati İngilizcede '${item.eng}' şeklinde okunur.`;
    } else if (unit === 4) {
        const item = VOCAB_BANK.illnesses[globalId % VOCAB_BANK.illnesses.length];
        const w1 = VOCAB_BANK.illnesses[(globalId + 1) % VOCAB_BANK.illnesses.length].advice;
        const w2 = VOCAB_BANK.illnesses[(globalId + 2) % VOCAB_BANK.illnesses.length].advice;
        text = `Doctor's Note: "${n1} has a terrible ${item.ill}."\nWhat is the MOST logical advice for ${n1}?`;
        answer = `He/She ${item.advice}.`;
        options = [
            answer,
            `He/She ${w1}.`,
            `He/She ${w2}.`,
            `He/She should go out and play football in the rain.`
        ];
        explanation = `'${item.ill}' rahatsızlığı olan birine verilmesi gereken en doğru tavsiye: '${item.advice}' olmalıdır.`;
    } else if (unit === 5) {
        const item = VOCAB_BANK.movies[globalId % VOCAB_BANK.movies.length];
        const w1 = VOCAB_BANK.movies[(globalId + 1) % VOCAB_BANK.movies.length].type;
        const w2 = VOCAB_BANK.movies[(globalId + 2) % VOCAB_BANK.movies.length].type;
        const w3 = VOCAB_BANK.movies[(globalId + 3) % VOCAB_BANK.movies.length].type;
        text = `${n1} doesn't like boring films. ${n1} prefers movies that are ${item.adj}. Which movie type should ${n1} choose at the cinema?`;
        answer = `A ${item.type} movie`;
        options = [answer, `A ${w1} movie`, `A ${w2} movie`, `A ${w3} movie`];
        explanation = `'${item.adj}' özellikleri '${item.type}' film türünü tanımlamaktadır.`;
    } else if (unit === 6) {
        const item = VOCAB_BANK.months[globalId % VOCAB_BANK.months.length];
        const w1 = VOCAB_BANK.months[(globalId + 1) % VOCAB_BANK.months.length].m;
        const w2 = VOCAB_BANK.months[(globalId + 2) % VOCAB_BANK.months.length].m;
        text = `We are throwing a surprise birthday party for ${n2}. It is in the ${item.season}, specifically in month number ${item.num} of the year. When is the party?`;
        answer = `It is in ${item.m}.`;
        options = [answer, `It is in ${w1}.`, `It is in ${w2}.`, `It is in December.`];
        explanation = `Yılın ${item.num}. ayı ve '${item.season}' mevsimine denk gelen ay '${item.m}' ayıdır.`;
    } else if (unit === 7) {
        const item = VOCAB_BANK.hobbies[globalId % VOCAB_BANK.hobbies.length];
        text = `Choose the odd one out or find the matching refusal for the invitation:\n${n1}: Would you like to try ${item.h} this weekend?\n${n2}: I'd love to, _______ I have to finish my science project.`;
        answer = `but`;
        options = [`but`, `and`, `because`, `so`];
        explanation = `Önce olumlu bir istek ("I'd love to") ardından bir mazeret geldiği için zıtlık bağlacı olan 'but' (ama/fakat) kullanılır.`;
    } else if (unit === 8) {
        const item = VOCAB_BANK.animals[globalId % VOCAB_BANK.animals.length];
        const w1 = VOCAB_BANK.animals[(globalId + 1) % VOCAB_BANK.animals.length].name;
        const w2 = VOCAB_BANK.animals[(globalId + 2) % VOCAB_BANK.animals.length].name;
        text = `Look at the animal shelter report: "Right now, the _______ is ${item.act}. Remember, it can ${item.can}!"\nWhich animal completes the blank?`;
        answer = item.name;
        options = [answer, w1, w2, `goldfish`];
        explanation = `'${item.act}' eylemini yapan ve '${item.can}' yeteneğine sahip hayvan '${item.name}' (hayvan adı) olmalıdır.`;
    } else {
        const baseNum = 200 + (globalId % 500);
        const addNum = 100 + (testId % 100);
        const sum = baseNum + addNum;
        text = `Festival Math Challenge: During the Republic Day festival, there are ${baseNum} students from one school and ${addNum} students from another. How many students are there in total?`;
        answer = `${sum} students`;
        options = [
            answer,
            `${sum + 100} students`,
            `${sum - 50} students`,
            `${sum + 10} students`
        ];
        explanation = `${baseNum} + ${addNum} işlemi yapıldığında toplam ${sum} öğrenci bulunur.`;
    }

    const shuffledOptions = shuffleWithSeed(options, seed);
    const correctIndex = shuffledOptions.indexOf(answer);

    return {
        id: globalId,
        number: qIndex + 1,
        text: text,
        options: shuffledOptions,
        correctIndex: correctIndex,
        correctAnswerText: answer,
        explanation: explanation
    };
}
