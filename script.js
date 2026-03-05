// ================= IMAGE CAROUSEL =================

const images = [
    "https://picsum.photos/id/1015/800/400",
    "https://picsum.photos/id/1016/800/400",
    "https://picsum.photos/id/1018/800/400"
];

let currentIndex = 0;

function showImage() {
    document.getElementById("carouselImage").src = images[currentIndex];
}

function nextImage() {
    currentIndex = (currentIndex + 1) % images.length;
    showImage();
}

function prevImage() {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    showImage();
}

// ================= QUIZ =================

const quizData = [
    {
        question: "Which language is used for styling web pages?",
        options: ["HTML", "CSS", "Python", "Java"],
        answer: "CSS"
    },
    {
        question: "Which is used for interactivity?",
        options: ["HTML", "JavaScript", "CSS", "SQL"],
        answer: "JavaScript"
    },
    {
        question: "Which tag is used for paragraphs?",
        options: ["<div>", "<p>", "<span>", "<h1>"],
        answer: "<p>"
    }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const selectEl = document.getElementById("answerSelect");
const feedbackEl = document.getElementById("feedback");
const scoreEl = document.getElementById("score");

function loadQuestion() {
    const q = quizData[currentQuestion];
    questionEl.textContent = q.question;

    selectEl.innerHTML = '<option value="">-- Select Answer --</option>';

    q.options.forEach(option => {
        const opt = document.createElement("option");
        opt.value = option;
        opt.textContent = option;
        selectEl.appendChild(opt);
    });

    feedbackEl.textContent = "";
}

function checkAnswer() {
    const selected = selectEl.value;

    if (selected === "") {
        feedbackEl.textContent = "Please select an answer!";
        feedbackEl.className = "wrong";
        return;
    }

    if (selected === quizData[currentQuestion].answer) {
        feedbackEl.textContent = "Correct Answer!";
        feedbackEl.className = "correct";
        score++;
    } else {
        feedbackEl.textContent = "Wrong Answer!";
        feedbackEl.className = "wrong";
    }

    scoreEl.textContent = "Score: " + score;
}

function nextQuestion() {
    currentQuestion++;
    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        questionEl.textContent = "Quiz Completed!";
        selectEl.style.display = "none";
        feedbackEl.textContent = "";
    }
}

// ================= API FETCH =================

function getJoke() {
    fetch("https://official-joke-api.appspot.com/random_joke")
        .then(res => res.json())
        .then(data => {
            document.getElementById("joke").innerText =
                data.setup + " 😂 " + data.punchline;
        })
        .catch(() => {
            document.getElementById("joke").innerText =
                "Failed to fetch joke.";
        });
}

loadQuestion();