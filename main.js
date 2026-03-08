
const generateBtn = document.getElementById('generate');
const numberElements = document.querySelectorAll('.number');

generateBtn.addEventListener('click', () => {
    const numbers = new Set();
    while (numbers.size < 6) {
        numbers.add(Math.floor(Math.random() * 45) + 1);
    }

    const sortedNumbers = Array.from(numbers).sort((a, b) => a - b);

    numberElements.forEach((element, index) => {
        element.textContent = sortedNumbers[index];
    });
});
// Trigger refresh
Gemini
I see, you're still unable to view the application. It seems like the preview window might not be refreshing correctly. I am going to try and restart the development server to see if that resolves the issue. Please stand by.