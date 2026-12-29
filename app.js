// Kayıt, Oturum Hatırlama, Cevap Kilitleme ve Puanlama Sistemi

let currentUser = null;
let userData = {};
let activeTestId = null;

const loginScreen = document.getElementById("login-screen");
const dashboardScreen = document.getElementById("dashboard-screen");
const quizScreen = document.getElementById("quiz-screen");
const userInfoDiv = document.getElementById("user-info");
const welcomeText = document.getElementById("welcome-text");

// Sayfa açıldığında kayıtlı kullanıcıyı hatırla
window.addEventListener("DOMContentLoaded", () => {
    const savedUser = localStorage.getItem("tokur_active_user");
    if (savedUser) {
        loginUser(savedUser);
    }
});

// Kayıt Ol / Giriş Yap Butonu
document.getElementById("login-btn").addEventListener("click", () => {
    const name = document.getElementById("username-input").value.trim();
    if (name.length < 2) {
        alert("Lütfen geçerli bir isim yazın.");
        return;
    }
    loginUser(name);
});

// Çıkış Yap Butonu
document.getElementById("logout-btn").addEventListener("click", () => {
    localStorage.removeItem("tokur_active_user");
    currentUser = null;
    loginScreen.classList.remove("hidden");
    dashboardScreen.classList.add("hidden");
    quizScreen.classList.add("hidden");
    userInfoDiv.classList.add("hidden");
    document.getElementById("username-input").value = "";
});

// Testlere Dön Butonu
document.getElementById("back-to-dashboard").addEventListener("click", () => {
    quizScreen.classList.add("hidden");
    dashboardScreen.classList.remove("hidden");
    renderDashboard();
});

function getStorageKey(name) {
    return "tokur_data_" + name.toLowerCase();
}

function loginUser(name) {
    currentUser = name;
    localStorage.setItem("tokur_active_user", name);

    const savedData = localStorage.getItem(getStorageKey(name));
    if (savedData) {
        userData = JSON.parse(savedData);
    } else {
        userData = { answers: {} }; // { "globalQuestionId": selectedOptionIndex }
        saveUserData();
    }

    welcomeText.textContent = "Öğrenci: " + currentUser;
    userInfoDiv.classList.remove("hidden");
    loginScreen.classList.add("hidden");
    quizScreen.classList.add("hidden");
    dashboardScreen.classList.remove("hidden");

    renderDashboard();
}

function saveUserData() {
    localStorage.setItem(getStorageKey(currentUser), JSON.stringify(userData));
}

function renderDashboard() {
    const testGrid = document.getElementById("test-grid");
    testGrid.innerHTML = "";

    let totalSolved = 0;
    let totalCorrect = 0;
    let totalWrong = 0;

    for (let t = 1; t <= 500; t++) {
        let solvedInTest = 0;
        const startId = (t - 1) * 20;

        for (let q = 0; q < 20; q++) {
            const gId = startId + q;
            if (userData.answers[gId] !== undefined) {
                solvedInTest++;
                totalSolved++;
            }
        }

        const card = document.createElement("div");
        card.className = "test-card" + (solvedInTest === 20 ? " completed" : "");
        card.innerHTML = `Test ${t}<br><small>${solvedInTest} / 20</small>`;
        card.addEventListener("click", () => openTest(t));
        testGrid.appendChild(card);
    }

    // Doğru/Yanlış sayısını hesapla
    for (const [gIdStr, chosenIndex] of Object.entries(userData.answers)) {
        const gId = parseInt(gIdStr);
        const testId = Math.floor(gId / 20) + 1;
        const qIndex = gId % 20;
        const qObj = getQuestionsForTest(testId)[qIndex];
        if (qObj && chosenIndex === qObj.correctIndex) {
            totalCorrect++;
        } else {
            totalWrong++;
        }
    }

    document.getElementById("solved-count").textContent = totalSolved;
    document.getElementById("correct-count").textContent = totalCorrect;
    document.getElementById("wrong-count").textContent = totalWrong;
}

function openTest(testId) {
    activeTestId = testId;
    dashboardScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");
    document.getElementById("current-test-title").textContent = `Test ${testId}`;

    const questions = getQuestionsForTest(testId);
    const container = document.getElementById("questions-container");
    container.innerHTML = "";

    let solvedCount = 0;

    questions.forEach((q) => {
        const savedChoice = userData.answers[q.id];
        const isAnswered = savedChoice !== undefined;
        if (isAnswered) solvedCount++;

        const qBox = document.createElement("div");
        qBox.className = "question-box";

        const title = document.createElement("div");
        title.className = "question-title";
        title.innerText = `${q.number}. ${q.text}`;
        qBox.appendChild(title);

        const optGrid = document.createElement("div");
        optGrid.className = "options-grid";

        const letters = ["A", "B", "C", "D"];

        q.options.forEach((optText, idx) => {
            const btn = document.createElement("button");
            btn.className = "option-btn";
            btn.innerText = `${letters[idx]}) ${optText}`;

            if (isAnswered) {
                btn.disabled = true; // Şık bir daha değiştirilemez
                if (idx === savedChoice) {
                    if (idx === q.correctIndex) {
                        btn.classList.add("correct");
                    } else {
                        btn.classList.add("wrong");
                    }
                } else if (idx === q.correctIndex && savedChoice !== q.correctIndex) {
                    btn.classList.add("correct");
                }
            } else {
                btn.addEventListener("click", () => {
                    selectAnswer(q, idx);
                });
            }

            optGrid.appendChild(btn);
        });

        qBox.appendChild(optGrid);

        // Yanlış cevap verildiyse altında cevabı ve çözümünü göster
        if (isAnswered && savedChoice !== q.correctIndex) {
            const expBox = document.createElement("div");
            expBox.className = "explanation-box";
            expBox.innerHTML = `<strong>Doğru Cevap:</strong> ${letters[q.correctIndex]}) ${q.correctAnswerText}<br><strong>Nasıl Yapılır:</strong> ${q.explanation}`;
            qBox.appendChild(expBox);
        }

        container.appendChild(qBox);
    });

    document.getElementById("test-progress").textContent = `${solvedCount} / 20`;
}

function selectAnswer(question, chosenIndex) {
    // Kaydedilmişse tekrar değiştirilemez
    if (userData.answers[question.id] !== undefined) return;

    userData.answers[question.id] = chosenIndex;
    saveUserData();
    openTest(activeTestId); // Ekranı güncelleyip şıkları kilitle ve gerekirse çözümü göster
}
