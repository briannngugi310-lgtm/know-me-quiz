const suggestedQuestions = [
    {
        question: "What is my perfect way to spend a free afternoon?",
        options: ["Reading somewhere quiet", "Hanging out with friends", "Trying a new place", "Watching a film at home"],
        correctAnswer: 0
    },
    {
        question: "Which meal would I choose if I could only have one?",
        options: ["Pizza", "Pasta", "Tacos", "Something homemade"],
        correctAnswer: 0
    },
    {
        question: "Which kind of holiday am I most likely to plan?",
        options: ["Beach escape", "City break", "Mountain trip", "Road trip"],
        correctAnswer: 0
    },
    {
        question: "What is my usual morning routine?",
        options: ["Up early and productive", "Coffee before conversation", "A little sleep in", "Planning the whole day"],
        correctAnswer: 0
    },
    {
        question: "Which gift would make me happiest?",
        options: ["Something thoughtful", "A shared experience", "A useful gadget", "A handwritten note"],
        correctAnswer: 0
    },
    {
        question: "How do I usually respond to unexpected plans?",
        options: ["I am immediately interested", "I need a moment to decide", "I usually stay flexible", "I prefer a clear plan"],
        correctAnswer: 0
    },
    {
        question: "What song am I most likely to play first?",
        options: ["An old favourite", "Something upbeat", "A new release", "A calming playlist"],
        correctAnswer: 0
    },
    {
        question: "Which quality do I value most in a friend?",
        options: ["Honesty", "Reliability", "A good sense of humour", "Generosity"],
        correctAnswer: 0
    },
    {
        question: "What would I spend an unexpected day off doing?",
        options: ["Starting a project", "Meeting a friend", "Resting at home", "Exploring outside"],
        correctAnswer: 0
    },
    {
        question: "Which subject could I talk about for hours?",
        options: ["Films or TV", "Music", "Sports", "Life and ideas"],
        correctAnswer: 0
    }
];

const questionsContainer = document.getElementById("questions");
let sharedQuiz = null;
let currentPlayQuestion = 0;
let playAnswers = [];
let questionId = 0;

function showCreator() {
    const home = document.getElementById("home");
    const creator = document.getElementById("creator");
    const playView = document.getElementById("playView");

    if (!home || !creator || !playView) {
        return;
    }

    if (!playView.hidden && questionsContainer && !questionsContainer.children.length) {
        resetSuggestedQuestions();
    }

    home.style.display = "none";
    playView.hidden = true;
    creator.style.display = "block";
    document.getElementById("pageMessage").hidden = true;
    window.history.replaceState(null, "", window.location.pathname + window.location.search);
    window.scrollTo({ top: 0, behavior: "smooth" });
    document.getElementById("creatorName").focus();
}

function showHome() {
    const home = document.getElementById("home");
    const creator = document.getElementById("creator");
    const playView = document.getElementById("playView");

    if (!home || !creator || !playView) {
        return;
    }

    creator.style.display = "none";
    playView.hidden = true;
    home.style.display = "grid";
    window.history.replaceState(null, "", window.location.pathname + window.location.search);
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function createOptionField(labelText, value, inputId) {
    const wrapper = document.createElement("div");
    wrapper.className = "option-field";

    const label = document.createElement("label");
    label.textContent = labelText;
    label.htmlFor = inputId;

    const input = document.createElement("input");
    input.type = "text";
    input.className = "option";
    input.id = inputId;
    input.value = value;

    wrapper.appendChild(label);
    wrapper.appendChild(input);
    return wrapper;
}

function addQuestion(questionData) {
    if (!questionsContainer) {
        return;
    }

    const data = questionData || {
        question: "",
        options: ["", "", "", ""],
        correctAnswer: 0
    };

    const questionBox = document.createElement("div");
    questionBox.className = "question-box";
    questionId++;
    const currentQuestionId = questionId;

    const header = document.createElement("div");
    header.className = "question-box-header";

    const heading = document.createElement("h3");
    heading.textContent = "Question";

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "remove-question";
    removeButton.textContent = "Remove";
    removeButton.addEventListener("click", function() {
        questionBox.remove();
        updateQuestionNumbers();
    });

    header.appendChild(heading);
    header.appendChild(removeButton);

    const questionInput = document.createElement("input");
    questionInput.type = "text";
    questionInput.className = "question-text";
    questionInput.setAttribute("aria-label", "Question text");
    questionInput.placeholder = "Enter your question";
    questionInput.value = data.question;

    const optionsGrid = document.createElement("div");
    optionsGrid.className = "options-grid";
    data.options.forEach(function(option, index) {
        optionsGrid.appendChild(createOptionField(
            "Option " + String.fromCharCode(65 + index),
            option,
            "question-" + currentQuestionId + "-option-" + index
        ));
    });

    const correctRow = document.createElement("div");
    correctRow.className = "correct-answer-row";

    const correctLabel = document.createElement("label");
    correctLabel.textContent = "Correct answer";

    const select = document.createElement("select");
    select.className = "correct-answer";
    select.id = "question-" + currentQuestionId + "-correct-answer";
    correctLabel.htmlFor = select.id;
    ["Option A", "Option B", "Option C", "Option D"].forEach(function(optionName, index) {
        const option = document.createElement("option");
        option.value = String(index);
        option.textContent = optionName;
        select.appendChild(option);
    });
    select.value = String(data.correctAnswer);

    correctRow.appendChild(correctLabel);
    correctRow.appendChild(select);

    questionBox.appendChild(header);
    questionBox.appendChild(questionInput);
    questionBox.appendChild(optionsGrid);
    questionBox.appendChild(correctRow);
    questionsContainer.appendChild(questionBox);
    updateQuestionNumbers();
}

function updateQuestionNumbers() {
    const allQuestions = document.querySelectorAll(".question-box");
    allQuestions.forEach(function(question, index) {
        question.querySelector(".question-box-header h3").textContent =
            "Question " + String(index + 1).padStart(2, "0");
    });
    document.getElementById("questionCount").textContent = String(allQuestions.length);
}

function resetSuggestedQuestions() {
    if (!questionsContainer) {
        return;
    }

    const shouldReset = questionsContainer.children.length === 0 ||
        window.confirm("Replace the current questions with the 10 starter suggestions?");

    if (!shouldReset) {
        return;
    }

    questionsContainer.innerHTML = "";
    suggestedQuestions.forEach(addQuestion);
}

function encodeQuiz(quiz) {
    const bytes = new TextEncoder().encode(JSON.stringify(quiz));
    let binary = "";
    bytes.forEach(function(byte) {
        binary += String.fromCharCode(byte);
    });

    return btoa(binary)
        .replace(/\+/g, "-")
        .replace(/\//g, "_")
        .replace(/=+$/g, "");
}

function decodeQuiz(encodedQuiz) {
    const base64 = encodedQuiz.replace(/-/g, "+").replace(/_/g, "/");
    const paddedBase64 = base64 + "=".repeat((4 - base64.length % 4) % 4);
    const binary = atob(paddedBase64);
    const bytes = Uint8Array.from(binary, function(character) {
        return character.charCodeAt(0);
    });
    const quiz = JSON.parse(new TextDecoder().decode(bytes));

    if (
        !quiz ||
        typeof quiz.title !== "string" ||
        typeof quiz.creator !== "string" ||
        !Array.isArray(quiz.questions) ||
        quiz.questions.length === 0 ||
        quiz.questions.some(function(question) {
            return !question ||
                typeof question.question !== "string" ||
                !question.question.trim() ||
                !Array.isArray(question.options) ||
                question.options.length !== 4 ||
                question.options.some(function(option) {
                    return typeof option !== "string" || !option.trim();
                }) ||
                !Number.isInteger(question.correctAnswer) ||
                question.correctAnswer < 0 ||
                question.correctAnswer >= question.options.length;
        })
    ) {
        throw new Error("The shared quiz data is incomplete or invalid.");
    }

    return quiz;
}

function createShareLink(quiz) {
    const shareUrl = new URL(window.location.href);
    shareUrl.hash = "quiz=" + encodeQuiz(quiz);
    return shareUrl.toString();
}

function showSharePanel(quiz, storageWarning) {
    const sharePanel = document.getElementById("sharePanel");
    const shareLink = document.getElementById("shareLink");
    const shareLinkRow = document.querySelector(".share-link-row");
    const localHosts = ["localhost", "127.0.0.1", "::1"];
    const localAddress = window.location.protocol === "file:" ||
        localHosts.includes(window.location.hostname) ||
        window.location.hostname.endsWith(".localhost");
    const pageMessage = document.getElementById("pageMessage");

    shareLink.value = createShareLink(quiz);
    sharePanel.hidden = false;
    shareLinkRow.hidden = localAddress;
    document.getElementById("hostingWarning").hidden = !localAddress;
    document.getElementById("shareStatus").textContent = localAddress ? "LOCAL PREVIEW" : "READY TO SEND";
    document.getElementById("shareTitle").textContent =
        localAddress ? "Publish the site to share" : "Your quiz link is ready";
    document.getElementById("nativeShareButton").hidden =
        localAddress || typeof navigator.share !== "function";

    if (storageWarning) {
        pageMessage.textContent = localAddress
            ? "This browser could not save a local copy. Publish the site online before creating a shareable link."
            : "Your share link is ready, but this browser could not save a local copy of the quiz.";
        pageMessage.hidden = false;
    } else {
        pageMessage.hidden = true;
    }

    sharePanel.scrollIntoView({ behavior: "smooth", block: "center" });
}

function showSharedQuiz(quiz) {
    sharedQuiz = quiz;
    currentPlayQuestion = 0;
    playAnswers = new Array(quiz.questions.length);

    document.getElementById("home").style.display = "none";
    document.getElementById("creator").style.display = "none";

    const playView = document.getElementById("playView");
    playView.hidden = false;
    document.getElementById("playTitle").textContent = quiz.title;
    document.getElementById("playCreator").textContent = "Created by " + quiz.creator;
    document.getElementById("playCard").hidden = false;
    document.getElementById("playResult").hidden = true;
    renderPlayQuestion();
}

function renderPlayQuestion() {
    const question = sharedQuiz.questions[currentPlayQuestion];
    const progress = ((currentPlayQuestion + 1) / sharedQuiz.questions.length) * 100;
    const optionsContainer = document.getElementById("playOptions");

    document.getElementById("playProgressLabel").textContent =
        "Question " + (currentPlayQuestion + 1) + " of " + sharedQuiz.questions.length;
    document.getElementById("playProgressBar").style.width = progress + "%";
    document.getElementById("playQuestion").textContent = question.question;
    document.getElementById("previousQuestionButton").hidden = currentPlayQuestion === 0;
    const nextButton = document.getElementById("nextQuestionButton");
    const isLastQuestion = currentPlayQuestion === sharedQuiz.questions.length - 1;
    nextButton.replaceChildren();
    const nextButtonLabel = document.createElement("span");
    nextButtonLabel.textContent = isLastQuestion ? "See my score" : "Next";
    nextButton.appendChild(nextButtonLabel);
    if (!isLastQuestion) {
        const arrow = document.createElement("span");
        arrow.setAttribute("aria-hidden", "true");
        arrow.textContent = "\u2192";
        nextButton.appendChild(arrow);
    }
    document.getElementById("playError").hidden = true;
    optionsContainer.replaceChildren();

    question.options.forEach(function(optionText, index) {
        const label = document.createElement("label");
        label.className = "play-option";

        const input = document.createElement("input");
        input.type = "radio";
        input.name = "quiz-answer";
        input.value = String(index);
        input.checked = playAnswers[currentPlayQuestion] === index;

        const text = document.createElement("span");
        text.textContent = optionText;

        input.addEventListener("change", function() {
            playAnswers[currentPlayQuestion] = index;
            document.getElementById("playError").hidden = true;
            optionsContainer.querySelectorAll(".play-option").forEach(function(option) {
                option.classList.remove("selected");
            });
            label.classList.add("selected");
        });

        if (input.checked) {
            label.classList.add("selected");
        }

        label.appendChild(input);
        label.appendChild(text);
        optionsContainer.appendChild(label);
    });
}

function advancePlayQuestion() {
    if (playAnswers[currentPlayQuestion] === undefined) {
        document.getElementById("playError").hidden = false;
        return;
    }

    if (currentPlayQuestion < sharedQuiz.questions.length - 1) {
        currentPlayQuestion++;
        renderPlayQuestion();
        return;
    }

    const correctCount = sharedQuiz.questions.reduce(function(total, question, index) {
        return total + (playAnswers[index] === question.correctAnswer ? 1 : 0);
    }, 0);
    const resultPercent = Math.round((correctCount / sharedQuiz.questions.length) * 100);

    document.getElementById("playCard").hidden = true;
    document.getElementById("playResult").hidden = false;
    document.getElementById("resultScore").textContent =
        correctCount + " out of " + sharedQuiz.questions.length;
    document.getElementById("resultMessage").textContent =
        resultPercent === 100
            ? "A perfect score. You know " + sharedQuiz.creator + " inside out."
            : resultPercent >= 70
                ? "You know " + sharedQuiz.creator + " pretty well."
                : "Looks like there is still more to learn about " + sharedQuiz.creator + ".";
}

function copyShareLink() {
    const shareLink = document.getElementById("shareLink");

    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(shareLink.value).then(function() {
            const button = document.getElementById("copyLinkButton");
            button.textContent = "Copied!";
            window.setTimeout(function() {
                button.textContent = "Copy link";
            }, 2000);
        }).catch(function() {
            shareLink.focus();
            shareLink.select();
            alert("The link is ready to copy. Use Ctrl+C (or Command+C) to copy it.");
        });
        return;
    }

    shareLink.focus();
    shareLink.select();
    const copied = document.execCommand("copy");
    if (!copied) {
        alert("The link is ready. Select it and copy it to share.");
        return;
    }

    const button = document.getElementById("copyLinkButton");
    button.textContent = "Copied!";
    window.setTimeout(function() {
        button.textContent = "Copy link";
    }, 2000);
}

function shareQuiz() {
    const shareLink = document.getElementById("shareLink").value;
    navigator.share({
        title: document.getElementById("shareTitle").textContent,
        text: "Take my friendship quiz!",
        url: shareLink
    }).catch(function(error) {
        if (error.name !== "AbortError") {
            alert("The quiz could not be shared from this browser. You can copy the link instead.");
        }
    });
}

function loadQuizFromLink() {
    const encodedQuiz = new URLSearchParams(window.location.hash.slice(1)).get("quiz");

    if (!encodedQuiz) {
        if (sharedQuiz) {
            sharedQuiz = null;
            showHome();
        } else {
            resetSuggestedQuestions();
        }
        return;
    }

    try {
        showSharedQuiz(decodeQuiz(encodedQuiz));
    } catch (error) {
        resetSuggestedQuestions();
        const pageMessage = document.getElementById("pageMessage");
        pageMessage.textContent = "This quiz link is invalid or incomplete. Ask the person who shared it for a new link.";
        pageMessage.hidden = false;
    }
}

function saveQuiz() {
    const creatorNameInput = document.getElementById("creatorName");
    const quizTitleInput = document.getElementById("quizTitle");
    const questionBoxes = document.querySelectorAll(".question-box");

    if (!creatorNameInput || !quizTitleInput) {
        alert("The quiz form could not be found.");
        return;
    }

    const creatorName = creatorNameInput.value.trim();
    const quizTitle = quizTitleInput.value.trim();

    if (!creatorName) {
        alert("Please enter your name.");
        creatorNameInput.focus();
        return;
    }

    if (!quizTitle) {
        alert("Please enter a quiz title.");
        quizTitleInput.focus();
        return;
    }

    if (!questionBoxes.length) {
        alert("Please add at least one question.");
        return;
    }

    const quizQuestions = [];

    for (const box of questionBoxes) {
        const questionText = box.querySelector(".question-text").value.trim();
        const options = Array.from(box.querySelectorAll(".option"), function(option) {
            return option.value.trim();
        });
        const correctAnswer = Number(box.querySelector(".correct-answer").value);

        if (!questionText) {
            alert("Please fill in every question.");
            box.querySelector(".question-text").focus();
            return;
        }

        if (options.some(function(option) {
            return !option;
        })) {
            alert("Please fill in all four answer options.");
            const emptyOption = Array.from(box.querySelectorAll(".option")).find(function(option) {
                return !option.value.trim();
            });
            if (emptyOption) {
                emptyOption.focus();
            }
            return;
        }

        const uniqueOptions = new Set(options.map(function(option) {
            return option.toLocaleLowerCase();
        }));

        if (uniqueOptions.size !== options.length) {
            alert("Each answer option must be different.");
            return;
        }

        if (!Number.isInteger(correctAnswer) || correctAnswer < 0 || correctAnswer >= options.length) {
            alert("Please choose a valid correct answer.");
            return;
        }

        quizQuestions.push({
            question: questionText,
            options: options,
            correctAnswer: correctAnswer
        });
    }

    const quiz = {
        id: "quiz-" + Date.now(),
        creator: creatorName,
        title: quizTitle,
        questions: quizQuestions,
        createdAt: new Date().toISOString()
    };

    let savedQuizzes = [];
    let storageWarning = false;
    try {
        const storedQuizzes = localStorage.getItem("myQuizzes");
        savedQuizzes = storedQuizzes ? JSON.parse(storedQuizzes) : [];
        if (!Array.isArray(savedQuizzes)) {
            savedQuizzes = [];
        }
    } catch (error) {
        savedQuizzes = [];
        storageWarning = true;
    }

    savedQuizzes.push(quiz);

    if (!storageWarning) {
        try {
            localStorage.setItem("myQuizzes", JSON.stringify(savedQuizzes));
        } catch (error) {
            storageWarning = true;
        }
    }

    showSharePanel(quiz, storageWarning);
}

document.getElementById("startButton").addEventListener("click", showCreator);
document.getElementById("headerCreateButton").addEventListener("click", showCreator);
document.getElementById("brandLink").addEventListener("click", function(event) {
    event.preventDefault();
    showHome();
});
document.getElementById("addQuestionButton").addEventListener("click", function() {
    addQuestion();
});
document.getElementById("resetQuestionsButton").addEventListener("click", resetSuggestedQuestions);
document.getElementById("saveQuizButton").addEventListener("click", saveQuiz);
document.getElementById("copyLinkButton").addEventListener("click", copyShareLink);
document.getElementById("nativeShareButton").addEventListener("click", shareQuiz);
document.getElementById("nextQuestionButton").addEventListener("click", advancePlayQuestion);
document.getElementById("previousQuestionButton").addEventListener("click", function() {
    if (currentPlayQuestion > 0) {
        currentPlayQuestion--;
        renderPlayQuestion();
    }
});
document.getElementById("tryAgainButton").addEventListener("click", function() {
    currentPlayQuestion = 0;
    playAnswers = new Array(sharedQuiz.questions.length);
    document.getElementById("playCard").hidden = false;
    document.getElementById("playResult").hidden = true;
    renderPlayQuestion();
});

window.addEventListener("hashchange", loadQuizFromLink);
loadQuizFromLink();
