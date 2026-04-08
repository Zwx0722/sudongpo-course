/**
 * 测验模块
 */

let currentQuestion = 0;
let score = 0;
let answered = false;

function initQuiz() {
    currentQuestion = 0;
    score = 0;
    answered = false;
    document.getElementById('quiz-result').style.display = 'none';
    showQuestion();
}

function showQuestion() {
    const quiz = SU_DONGPO_DATA.quiz;
    const question = quiz[currentQuestion];

    document.getElementById('quiz-progress-text').textContent =
        `第 ${currentQuestion + 1} 题 / 共 ${quiz.length} 题`;
    document.getElementById('progress-fill').style.width =
        `${((currentQuestion + 1) / quiz.length) * 100}%`;

    document.getElementById('quiz-question').innerHTML = question.question;

    const optionsContainer = document.getElementById('quiz-options');
    optionsContainer.innerHTML = question.options.map((option, index) => `
        <div class="quiz-option" onclick="selectAnswer(${index})" data-index="${index}">
            ${String.fromCharCode(65 + index)}. ${option}
        </div>
    `).join('');

    answered = false;
}

function selectAnswer(index) {
    if (answered) return;
    answered = true;

    const quiz = SU_DONGPO_DATA.quiz;
    const question = quiz[currentQuestion];
    const options = document.querySelectorAll('.quiz-option');

    options.forEach((option, i) => {
        option.style.pointerEvents = 'none';
        if (i === question.answer) {
            option.classList.add('correct');
        } else if (i === index) {
            option.classList.add('wrong');
        }
    });

    if (index === question.answer) {
        score++;
    }

    // 显示解释
    const optionsContainer = document.getElementById('quiz-options');
    const explanation = document.createElement('div');
    explanation.className = 'quiz-explanation';
    explanation.style.cssText = 'margin-top: 15px; padding: 15px; background: rgba(139,35,35,0.05); border-radius: 8px; font-size: 0.95rem; color: #666;';
    explanation.textContent = question.explanation;
    optionsContainer.appendChild(explanation);

    // 延迟后进入下一题
    setTimeout(() => {
        currentQuestion++;
        if (currentQuestion < quiz.length) {
            showQuestion();
        } else {
            showResult();
        }
    }, 2000);
}

function showResult() {
    document.getElementById('quiz-question').style.display = 'none';
    document.getElementById('quiz-options').style.display = 'none';
    document.querySelector('.quiz-progress').style.display = 'none';

    const resultDiv = document.getElementById('quiz-result');
    resultDiv.style.display = 'block';

    const percentage = (score / SU_DONGPO_DATA.quiz.length) * 100;

    let title, message;
    if (percentage >= 90) {
        title = '🏆 苏东坡研究专家！';
        message = '你对苏东坡的了解非常深入，堪称专家！';
    } else if (percentage >= 70) {
        title = '🌟 苏东坡爱好者！';
        message = '你对苏东坡有不错的了解，继续加油！';
    } else if (percentage >= 50) {
        title = '📚 苏东坡学习者！';
        message = '你对苏东坡有初步了解，可以再看看前面的内容哦！';
    } else {
        title = '💪 苏东坡探索者！';
        message = '看来你需要再仔细学习一下苏东坡的故事！';
    }

    document.getElementById('result-title').textContent = title;
    document.getElementById('result-score').textContent = `得分: ${score} / ${SU_DONGPO_DATA.quiz.length}`;
    document.getElementById('result-message').textContent = message;
}

function restartQuiz() {
    document.getElementById('quiz-question').style.display = 'block';
    document.getElementById('quiz-options').style.display = 'flex';
    document.querySelector('.quiz-progress').style.display = 'block';
    initQuiz();
}
