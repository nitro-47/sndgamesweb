document.addEventListener('DOMContentLoaded', () => {
    const gameContainer = document.getElementById('gameContainer');
    const searchInput = document.getElementById('searchInput');

    // Function to display games
    function displayGames(games) {
        gameContainer.innerHTML = '';
        games.forEach(game => {
            gameContainer.appendChild(game.createCard());
        });
        lazyLoadGames();
    }

    // Function to filter games
    function filterGames(category) {
        const gameContainer = document.getElementById('gameContainer');
        gameContainer.innerHTML = ''; // Clear the current games

        games.forEach(game => {
            if (category === 'all' || game.category === category) {
                const gameCard = game.createCard();
                gameContainer.appendChild(gameCard);
            }
        });
    }

    // Event listener for search input
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const filteredGames = games.filter(game => game.title.toLowerCase().includes(searchTerm));
        
        const gameContainer = document.getElementById('gameContainer');
        gameContainer.innerHTML = ''; // Clear the current games

        filteredGames.forEach(game => {
            const gameCard = game.createCard();
            gameContainer.appendChild(gameCard);
        });
    });

    document.getElementById('searchInput').addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const filteredGames = games.filter(game => game.title.toLowerCase().includes(searchTerm));
        
        const gameContainer = document.getElementById('gameContainer');
        gameContainer.innerHTML = ''; // Clear the current games

        filteredGames.forEach(game => {
            const gameCard = game.createCard();
            gameContainer.appendChild(gameCard);
        });
    });

    // Fullscreen handlers
    document.addEventListener('fullscreenchange', handleFullscreen);
    document.addEventListener('webkitfullscreenchange', handleFullscreen);
    document.addEventListener('mozfullscreenchange', handleFullscreen);
    document.addEventListener('MSFullscreenChange', handleFullscreen);

    function handleFullscreen() {
        const fullscreenElement = document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement;

        document.querySelectorAll('.game-card').forEach(card => {
            const fullscreenBtn = card.querySelector('.fullscreen-btn');
            const iframe = card.querySelector('.game-frame');
            
            if (fullscreenElement === iframe) {
                fullscreenBtn.textContent = '❎'; // Exit fullscreen icon
            } else {
                fullscreenBtn.textContent = '⛶'; // Fullscreen icon
            }
        });
    }

    // Lazy load games
    function lazyLoadGames() {
        const gameFrames = document.querySelectorAll('.game-frame[data-src]');
        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const iframe = entry.target;
                    iframe.src = iframe.getAttribute('data-src');
                    iframe.removeAttribute('data-src');
                    observer.unobserve(iframe);

                    iframe.addEventListener('error', () => {
                        console.error(`Redirect blocked for ${this.title}`);
                        alert(`The game "${this.title}" attempted an unauthorized redirect and was blocked.`);
                    });
                }
            });
        });

        gameFrames.forEach(iframe => {
            observer.observe(iframe);
        });
    }

    // Initial display of all games
    filterGames('all');
});

document.addEventListener('DOMContentLoaded', () => {
    filterGames('all');
});
function openPrivacyModal() {
    document.getElementById('privacyModal').style.display = 'block';
}

function closePrivacyModal() {
    document.getElementById('privacyModal').style.display = 'none';
}

// Close the modal when clicking outside of it

document.addEventListener('DOMContentLoaded', () => {
    // Check if the user has already seen the privacy policy
    const hasSeenPrivacyPolicy = localStorage.getItem('hasSeenPrivacyPolicy');

    if (!hasSeenPrivacyPolicy) {
        // Show the privacy policy modal
        openPrivacyModal();

        // Set a flag in localStorage to remember the user
        localStorage.setItem('hasSeenPrivacyPolicy', 'true');
    }
});

function openPrivacyModal() {
    document.getElementById('privacyModal').style.display = 'block';
}

function closePrivacyModal() {
    document.getElementById('privacyModal').style.display = 'none';
}

// Close the modal when clicking outside of it
window.onclick = function(event) {
    const modal = document.getElementById('privacyModal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
};localStorage.removeItem('hasSeenPrivacyPolicy');const privacyPolicyVersion = '1.0'; // Update this version when the policy changes
const storedVersion = localStorage.getItem('privacyPolicyVersion');

if (storedVersion !== privacyPolicyVersion) {
    openPrivacyModal();
    localStorage.setItem('privacyPolicyVersion', privacyPolicyVersion);
}

function toggleThemeMenu() {
    const themeMenu = document.getElementById('themeMenu');
    themeMenu.style.display = themeMenu.style.display === 'block' ? 'none' : 'block';
}

function openThemeModal() {
    document.getElementById('themeModal').style.display = 'block';
}

function closeThemeModal() {
    document.getElementById('themeModal').style.display = 'none';
}

function switchTheme() {
    const themeSelect = document.getElementById('themeSelect');
    const selectedTheme = themeSelect.value;

    // Update the theme stylesheet
    document.getElementById('themeStylesheet').setAttribute('href', selectedTheme);

    // Save the selected theme in localStorage
    localStorage.setItem('selectedTheme', selectedTheme);

    // Close the modal after selecting a theme
    closeThemeModal();
}

// Close the modal when clicking outside of it
window.onclick = function(event) {
    const modal = document.getElementById('themeModal');
    if (event.target === modal) {
        closeThemeModal();
    }
};

// Load the saved theme on page load
document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('selectedTheme') || 'style.css';
    document.getElementById('themeStylesheet').setAttribute('href', savedTheme);
    document.getElementById('themeSelect').value = savedTheme;
    document.body.className = savedTheme === 'calmtheme.css' ? 'calm-theme' : '';
});
