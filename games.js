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
                data-src="${this.embedUrl}" 
                frameborder="0" 
                allowfullscreen
                style="display: none;" /* Hide iframe initially */
            ></iframe>
            <div class="tap-to-load">Tap to Load</div>
        `;

        const iframe = card.querySelector('.game-frame');
        const tapToLoad = card.querySelector('.tap-to-load');

        // Load iframe on click
        card.addEventListener('click', () => {
            if (!iframe.src) {
                iframe.src = iframe.getAttribute('data-src');
                iframe.style.display = 'block'; // Show the iframe
                tapToLoad.style.display = 'none'; // Hide the "Tap to Load" message
            }
        });

        // Add event listener for fullscreen button
        const fullscreenBtn = card.querySelector('.fullscreen-btn');
        fullscreenBtn.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent triggering the iframe load
            this.toggleFullscreen(card);
        });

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

const games = [
    new Game('Highway Cars', 'https://www.onlinegames.io/games/2023/construct/211/highway-cars/index.html', 'html'),
    new Game('Cut The Rope', 'https://play.famobi.com/cut-the-rope', 'html'),
    new Game('Bubble Tower 3D', 'https://play.famobi.com/bubble-tower-3d', 'html'),
    new Game('Cannon Balls 3D', 'https://play.famobi.com/cannon-balls-3d', 'html'),
    new Game('Onet Connect Classic', 'https://play.famobi.com/onet-connect-classic', 'html'),
    new Game('Solitaire Classic', 'https://play.famobi.com/solitaire-classic', 'html'),
    new Game('Mahjong Classic', 'https://play.famobi.com/mahjong-classic', 'html'),
    new Game('Jewelish', 'https://play.famobi.com/jewelish', 'html'),
    new Game('Smarty Bubbles', 'https://play.famobi.com/smarty-bubbles', 'html'),
    new Game('Candy Bubble', 'https://play.famobi.com/candy-bubble', 'html'),
    new Game('Football Tricks', 'https://play.famobi.com/football-tricks', 'html'),
    new Game('Basketball Master', 'https://play.famobi.com/basketball-master', 'html'),
    new Game('Tina - Detective', 'https://play.famobi.com/tina-detective', 'html'),
    new Game('My Dolphin Show', 'https://play.famobi.com/my-dolphin-show', 'html'),
    new Game('Moto X3M', 'https://play.famobi.com/moto-x3m', 'html'),
    new Game('Moto X3M Pool Party', 'https://play.famobi.com/moto-x3m-pool-party', 'html'),
    new Game('Moto X3M Winter', 'https://unblocked-games.s3.amazonaws.com/moto-x3m-winter.html', 'html'),
    new Game('Moto X3M Spooky Land', 'https://play.famobi.com/moto-x3m-spooky-land', 'html'),
    new Game('Moto X3M Bike Race Game', 'https://play.famobi.com/moto-x3m-bike-race-game', 'html'),
    new Game('Moto X3M Winter', 'https://html5.gamedistribution.com/bcacf81441bd4c7799a622171116ea9d/?gd_sdk_referrer_url=https://gamedistribution.com/games/moto-x3m-4-winter/', 'html'),
    new Game('Krunker.io', 'https://krunker.io', 'html'),
    //older games
    new Game('2048', 'https://play2048.co', 'od'),
        new Game('2048', 'https://play2048.co', 'od'),
        new Game('Little Alchemy', 'https://littlealchemy.com', 'od'),
        new Game('World’s Biggest Pac-Man', 'https://worldsbiggestpacman.com', 'od'),
        new Game('T-Rex Runner', 'chrome://dino', 'od'),
        new Game('Slither.io', 'https://slither.io', 'od'),
        new Game('Paper.io', 'https://paper-io.com', 'od'),
        new Game('HexGL', 'http://hexgl.bkcore.com/play/', 'od'),
        new Game('Line Rider', 'https://www.linerider.com', 'od'),
        new Game('Cookie Clicker', 'https://orteil.dashnet.org/cookieclicker/', 'od'),
        new Game('City Clicker', 'https://kronbits.itch.io/city-clicker', 'od'),
        new Game('WebSNES', 'https://websnes.org', 'od'),
        new Game('NesBox', 'https://nesbox.com', 'od'),
        new Game('Entanglement', 'https://chrome.google.com/webstore/detail/entanglement/aknpkdffaafgjchaibgeefbgmgeghloj', 'od'),
        new Game('Cut the Rope', 'https://cuttherope.net', 'od'),
        new Game('Asteroids', 'https://www.freeasteroids.org', 'arcade'),
    new Game('Space Invaders', 'https://spaceinvaders.de', 'arcade'),
    new Game('Pong', 'https://pong-2.com', 'arcade'),
    new Game('Breakout', 'https://www.breakoutgame.org', 'arcade'),
    new Game('Frogger', 'https://froggerclassic.appspot.com', 'arcade'),
    new Game('Doodle Jump', 'https://www.doodlejump.com', 'arcade'),
    new Game('Angry Birds', 'https://www.angrybirds.com', 'arcade'),
    new Game('Fruit Ninja', 'https://fruitninja.com', 'arcade'),
    new Game('Temple Run', 'https://templerun.com', 'arcade'),
    new Game('Subway Surfers', 'https://subwaysurfers.com', 'arcade'),
    new Game('Crossy Road', 'https://crossyroad.com', 'arcade'),
    new Game('Jetpack Joyride', 'https://jetpackjoyride.com', 'arcade'),

    // Atari Games
    new Game('Pong', 'https://pong-2.com', 'atari'),
    new Game('Space Invaders', 'https://spaceinvaders.de', 'atari'),
    new Game('Asteroids', 'https://www.freeasteroids.org', 'atari'),
    new Game('Breakout', 'https://www.breakoutgame.org', 'atari'),
    new Game('Frogger', 'https://froggerclassic.appspot.com', 'atari'),
    new Game('Chess Duels', 'https://html5.gamedistribution.com/15268ba792454d319e6c50d6fe0edcb0/?gd_sdk_referrer_url=https://gamedistribution.com/games/chess-duel/', 'arcade'),

      
   
];

function filterGames(category) {
    const gameContainer = document.getElementById('gameContainer');
    gameContainer.innerHTML = ''; // Clear the current games

    // Filter games based on the category
    const filteredGames = games.filter(game => category === 'all' || game.category === category);

    // Check if there are any games to display
    if (filteredGames.length === 0) {
        gameContainer.innerHTML = '<p>No games found for this category.</p>';
    } else {
        filteredGames.forEach(game => {
            const gameCard = game.createCard();
            gameContainer.appendChild(gameCard);
        });
    }
}
function safeRedirect(url) {
    window.location.href = url;
}
iframe.addEventListener('error', () => {
    console.error(`Redirect blocked for ${this.title}`);
    alert(`The game "${this.title}" attempted an unauthorized redirect and was blocked.`);
});
window.onclick = function(event) {
    const modal = document.getElementById('privacyModal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
};

function toggleThemeMenu() {
    const themeMenu = document.getElementById('themeMenu');
    themeMenu.style.display = themeMenu.style.display === 'block' ? 'none' : 'block';
}

function switchTheme() {
    const themeSelect = document.getElementById('themeSelect');
    const selectedTheme = themeSelect.value;

    // Update the theme stylesheet
    document.getElementById('themeStylesheet').setAttribute('href', selectedTheme);

    // Save the selected theme in localStorage
    localStorage.setItem('selectedTheme', selectedTheme);
}

// Load the saved theme on page load
document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('selectedTheme') || 'style.css';
    document.getElementById('themeStylesheet').setAttribute('href', savedTheme);
    document.getElementById('themeSelect').value = savedTheme;
});
