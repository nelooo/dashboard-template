document.addEventListener('DOMContentLoaded', () => {
    const screens = {
        welcome: document.getElementById('welcome-screen'),
        quiz: document.getElementById('quiz-screen'),
        final: document.getElementById('final-screen')
    };

    const ui = {
        startBtn: document.getElementById('start-btn'),
        challengeTitle: document.getElementById('challenge-title'),
        questionText: document.getElementById('question-text'),
        inputContainer: document.getElementById('input-container'),
        answerInput: document.getElementById('answer-input'),
        optionsContainer: document.getElementById('options-container'),
        submitBtn: document.getElementById('submit-btn'),
        nextBtn: document.getElementById('next-btn'),
        feedback: document.getElementById('feedback'),
        progressBar: document.getElementById('progress')
    };

    // Challenge Configuration
    const challenges = [
        {
            type: 'input',
            title: 'Challenge 1: Vocabulary Scramble',
            question: 'Unscramble this word: YADILOH',
            answer: 'HOLIDAY',
            hint: 'It is a time of celebration.'
        },
        {
            type: 'input',
            title: 'Challenge 2: Fill in the Blank',
            question: 'Santa Claus lives in the North ____.',
            answer: 'POLE',
            hint: 'It sounds like a stick.'
        },
        {
            type: 'choice',
            title: 'Challenge 3: Grammar Check',
            question: 'Which sentence is correct?',
            options: ['He go to school.', 'He goes to school.', 'He going to school.'],
            answer: 'He goes to school.'
        },
        {
            type: 'input',
            title: 'Challenge 4: Synonyms',
            question: 'What is another word for "Gift" starting with P?',
            answer: 'PRESENT',
            hint: 'It is what you are looking for!'
        },
        {
            type: 'input',
            title: 'Challenge 5: Christmas Riddle',
            question: 'I am green, I have needles, and I get dressed up once a year. What am I?',
            answer: ['CHRISTMAS TREE', 'TREE', 'PINE TREE'],
            hint: 'You put lights on it.'
        }
    ];

    let currentChallengeIndex = 0;

    // Start Game
    ui.startBtn.addEventListener('click', () => {
        showScreen('quiz');
        loadChallenge(currentChallengeIndex);
    });

    // Submit Answer
    ui.submitBtn.addEventListener('click', checkAnswer);
    ui.answerInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') checkAnswer();
    });

    // Next Challenge
    ui.nextBtn.addEventListener('click', () => {
        currentChallengeIndex++;
        if (currentChallengeIndex < challenges.length) {
            loadChallenge(currentChallengeIndex);
        } else {
            showScreen('final');
        }
    });

    function showScreen(screenName) {
        Object.values(screens).forEach(screen => screen.classList.add('hidden'));
        screens[screenName].classList.remove('hidden');
    }

    function loadChallenge(index) {
        const challenge = challenges[index];
        ui.challengeTitle.textContent = challenge.title;
        ui.questionText.textContent = challenge.question;
        ui.feedback.classList.add('hidden');
        ui.feedback.textContent = '';
        ui.submitBtn.classList.remove('hidden');
        ui.nextBtn.classList.add('hidden');
        ui.submitBtn.disabled = false;
        ui.answerInput.disabled = false;

        // Update Progress Bar
        const progressPercentage = (index / challenges.length) * 100;
        ui.progressBar.style.width = `${progressPercentage}%`;

        // Handle Input Type
        if (challenge.type === 'input') {
            ui.answerInput.classList.remove('hidden');
            ui.optionsContainer.classList.add('hidden');
            ui.answerInput.value = '';
            ui.answerInput.focus();
        } else if (challenge.type === 'choice') {
            ui.answerInput.classList.add('hidden');
            ui.optionsContainer.classList.remove('hidden');
            ui.optionsContainer.innerHTML = '';

            challenge.options.forEach(option => {
                const btn = document.createElement('button');
                btn.textContent = option;
                btn.classList.add('btn', 'option-btn');
                btn.addEventListener('click', () => checkChoice(option, challenge.answer));
                ui.optionsContainer.appendChild(btn);
            });
            // Hide submit button for choice since clicking choice submits
            ui.submitBtn.classList.add('hidden');
        }
    }

    function checkAnswer() {
        const challenge = challenges[currentChallengeIndex];
        const userAnswer = ui.answerInput.value.trim().toUpperCase();

        let isCorrect = false;
        if (Array.isArray(challenge.answer)) {
            isCorrect = challenge.answer.includes(userAnswer);
        } else {
            isCorrect = userAnswer === challenge.answer.toUpperCase();
        }

        displayFeedback(isCorrect, challenge);
    }

    function checkChoice(selected, correct) {
        const isCorrect = selected === correct;
        displayFeedback(isCorrect, challenges[currentChallengeIndex]);
    }

    function displayFeedback(isCorrect, challenge) {
        ui.feedback.classList.remove('hidden');
        if (isCorrect) {
            ui.feedback.textContent = 'Correct! Great job!';
            ui.feedback.className = 'correct';
            ui.submitBtn.classList.add('hidden');
            ui.nextBtn.classList.remove('hidden');
            // Disable inputs
            ui.answerInput.disabled = true;
            const optionBtns = document.querySelectorAll('.option-btn');
            optionBtns.forEach(btn => btn.disabled = true);
        } else {
            ui.feedback.textContent = 'Incorrect. Try again!';
            ui.feedback.className = 'incorrect';
            if(challenge.hint) {
                 ui.feedback.textContent += ` Hint: ${challenge.hint}`;
            }
        }
    }
});
