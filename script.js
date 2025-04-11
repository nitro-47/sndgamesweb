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
