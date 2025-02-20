class Game {
    constructor(title, embedUrl, category) {
        this.title = title;
        this.embedUrl = embedUrl;
        this.category = category;
    }

    createCard() {
        const card = document.createElement('div');
        card.className = `game-card ${this.category}`;
        card.innerHTML = `
            <button class="fullscreen-btn" title="Toggle Fullscreen">⛶</button>
            <div class="game-title">${this.title}</div>
            <iframe 
                class="game-frame" 
                src="${this.embedUrl}" 
                frameborder="0" 
                allowfullscreen
            ></iframe>
        `;
        
        const fullscreenBtn = card.querySelector('.fullscreen-btn');
        fullscreenBtn.addEventListener('click', () => this.toggleFullscreen(card));
        
        return card;
    }

    toggleFullscreen(element) {
        const iframe = element.querySelector('.game-frame');
        
        if (!document.fullscreenElement) {
            if (iframe.requestFullscreen) iframe.requestFullscreen();
            else if (iframe.mozRequestFullScreen) iframe.mozRequestFullScreen();
            else if (iframe.webkitRequestFullscreen) iframe.webkitRequestFullscreen();
            else if (iframe.msRequestFullscreen) iframe.msRequestFullscreen();
        } else {
            if (document.exitFullscreen) document.exitFullscreen();
        }
    }
}

// Initialize games
const games = [
    new Game('Highway Cars', 'https://www.onlinegames.io/games/2023/construct/211/highway-cars/index.html', 'html'),
    new Game('Cut The Rope', 'https://play.famobi.com/cut-the-rope', 'html'),
    new Game('Bubble Tower 3D', 'https://play.famobi.com/bubble-tower-3d', 'html'),
    new Game('Cannon Balls 3D', 'https://play.famobi.com/cannon-balls-3d', 'html'), 
    new Game('Onet Connect Classic', 'https://play.famobi.com/onet-connect-classic', 'html'),
];

const gameContainer = document.getElementById('gameContainer');
const searchInput = document.getElementById('searchInput');

// Initialize game grid
function initGames() {
    games.forEach(game => {
        gameContainer.appendChild(game.createCard());
    });
}

// Filter games by category
function filterGames(category) {
    const gameCards = document.getElementsByClassName('game-card');
    Array.from(gameCards).forEach(card => {
        card.style.display = category === 'all' || card.classList.contains(category) ? 'block' : 'none';
    });
}

// Search functionality
searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const gameCards = document.getElementsByClassName('game-card');
    
    Array.from(gameCards).forEach(card => {
        const title = card.querySelector('.game-title').textContent.toLowerCase();
        card.style.display = title.includes(searchTerm) ? 'block' : 'none';
    });
});

// Fullscreen handlers
document.addEventListener('fullscreenchange', handleFullscreen);
document.addEventListener('webkitfullscreenchange', handleFullscreen);
document.addEventListener('mozfullscreenchange', handleFullscreen);
document.addEventListener('MSFullscreenChange', handleFullscreen);

function handleFullscreen() {
    document.querySelectorAll('.game-card').forEach(card => {
        const fullscreenBtn = card.querySelector('.fullscreen-btn');
        const iframe = card.querySelector('.game-frame');
        
        if (document.fullscreenElement === iframe) {
            fullscreenBtn.textContent = '❎'; // Exit fullscreen icon
        } else {
            fullscreenBtn.textContent = '⛶'; // Fullscreen icon
        }
    });
}

// Initialize on load
window.onload = initGames;
