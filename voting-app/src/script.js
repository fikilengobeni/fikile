// This file contains the JavaScript code for the voting application. 
// It handles user interactions, such as voting and updating the UI with real-time results.

document.addEventListener('DOMContentLoaded', () => {
    const tabs = document.querySelectorAll('.tab');
    const cards = document.querySelectorAll('.card');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const isActive = tab.classList.contains('active');
            if (!isActive) {
                tabs.forEach(t => t.classList.toggle('active'));
                cards.forEach(card => card.classList.toggle('hidden'));
            }
        });
    });

    const voteButtons = document.querySelectorAll('.option-header');
    voteButtons.forEach(button => {
        button.addEventListener('click', () => {
            const parentOption = button.parentElement;
            const totalVotesElement = parentOption.parentElement.querySelector('.total');
            const votedElement = parentOption.parentElement.parentElement.querySelector('.voted');

            // Update votes
            const currentVotes = parseInt(totalVotesElement.textContent.match(/\d+/)[0]);
            const newVotes = currentVotes + 1;
            totalVotesElement.textContent = `Total votes: ${newVotes}`;

            // Update percentage
            const barFill = parentOption.querySelector('.bar-fill');
            const percentage = Math.round((newVotes / (newVotes + 1)) * 100);
            barFill.style.width = `${percentage}%`;
            button.nextElementSibling.textContent = `${percentage}% (${newVotes} vote${newVotes > 1 ? 's' : ''})`;

            // Mark as voted
            votedElement.style.display = 'inline';
        });
    });
});