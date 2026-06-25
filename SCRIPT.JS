function checkAnswer(questionId, isCorrect) {
    const feedbackElement = document.getElementById(`feedback-${questionId}`);
    
    if (isCorrect) {
        feedbackElement.textContent = "✅ Correto! Excelente análise.";
        feedbackElement.className = "feedback correct";
    } else {
        feedbackElement.textContent = "❌ Incorreto. Pense um pouco mais sobre o papel e as limitações da IA.";
        feedbackElement.className = "feedback incorrect";
    }
}
