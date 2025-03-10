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
    new Game('Moto X3M Winter', 'https://play.famobi.com/moto-x3m-winter', 'html'),
    new Game('Moto X3M Spooky Land', 'https://play.famobi.com/moto-x3m-spooky-land', 'html'),
    new Game('Moto X3M Bike Race Game', 'https://play.famobi.com/moto-x3m-bike-race-game', 'html'),
    new Game('Moto X3M 4 Winter', 'https://play.famobi.com/moto-x3m-4-winter', 'html'),
    new Game('Krunker.io', 'https://krunker.io', 'html'),
    new Game('2048', 'https://play2048.co', 'html'),
    new Game('Slither.io', 'https://slither.io', 'html'),
    new Game('Agar.io', 'https://agar.io', 'html'),
    new Game('Tetris', 'https://tetris.com/play-tetris', 'html'),
    new Game('Pac-Man', 'https://www.google.com/logos/2010/pacman10-i.html', 'html'),
    new Game('Flappy Bird', 'https://flappybird.io', 'html'),
    new Game('Super Mario Bros', 'https://supermarioemulator.com', 'html'),
    new Game('Snake', 'https://playsnake.org', 'html'),
    new Game('Chess', 'https://www.chess.com/play/online', 'html'),
    new Game('Checkers', 'https://www.247checkers.com', 'html'),
    new Game('Sudoku', 'https://sudoku.com', 'html'),
    new Game('Minesweeper', 'https://minesweeperonline.com', 'html'),
    new Game('Pong', 'https://pong-2.com', 'html'),
    new Game('Space Invaders', 'https://spaceinvaders.de', 'html'),
    new Game('Asteroids', 'https://www.freeasteroids.org', 'html'),
    new Game('Breakout', 'https://www.breakoutgame.org', 'html'),
    new Game('Frogger', 'https://froggerclassic.appspot.com', 'html')
];
