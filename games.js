// games.js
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
                style="display: none;"
            ></iframe>
            <div class="tap-to-load">Tap to Load</div>
        `;

        const iframe = card.querySelector('.game-frame');
        const tapToLoad = card.querySelector('.tap-to-load');

        // Load iframe on click
        card.addEventListener('click', () => {
            if (!iframe.src) {
                iframe.src = iframe.getAttribute('data-src');
                iframe.style.display = 'block';
                tapToLoad.style.display = 'none';
            }
        });

        // Add event listener for fullscreen button
        const fullscreenBtn = card.querySelector('.fullscreen-btn');
        fullscreenBtn.addEventListener('click', (e) => {
            e.stopPropagation();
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

// Games data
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

      //car games
      new Game('Sky Riders', 'https://www.crazygames.com/embed/sky-riders-buk', 'car'),
new Game('Smash Karts', 'https://www.crazygames.com/embed/smash-karts', 'car'),
new Game('Racing Limits', 'https://www.crazygames.com/embed/racing-limits', 'car'),
new Game('Sandbox City', 'https://www.crazygames.com/embed/sandbox-city---cars-zombies-ragdolls', 'car'),
new Game('Night City Racing', 'https://www.crazygames.com/embed/night-city-racing', 'car'),
new Game('Rally Racer Dirt', 'https://www.crazygames.com/embed/rally-racer-dirt', 'car'),
new Game('HotStunt Paradise', 'https://www.crazygames.com/embed/stunt-paradise', 'car'),
new Game('Doodle Road', 'https://www.crazygames.com/embed/doodle-road', 'car'),
new Game('Parking Jam', 'https://www.crazygames.com/embed/parking-jam-dqq', 'car'),
new Game('Traffic Cop 3D', 'https://www.crazygames.com/embed/traffic-cop-3d', 'car'),
new Game('Demolition Derby 3', 'https://www.crazygames.com/embed/demolition-derby-3', 'car'),
new Game('Super Star Car', 'https://www.crazygames.com/embed/super-star-car', 'car'),
new Game('PolyTrack', 'https://www.crazygames.com/embed/polytrack', 'car'),
new Game('Top ratedEvolution Factor', 'https://www.crazygames.com/embed/evolution-factor-1', 'car'),
new Game('Draw Crash Race', 'https://www.crazygames.com/embed/draw-crash-race', 'car'),
new Game('Assault Bots', 'https://www.crazygames.com/embed/bot-machines', 'car'),
new Game('Top ratedDrift Hunters', 'https://www.crazygames.com/embed/drift-hunters', 'car'),
new Game('Offroad Island', 'https://www.crazygames.com/embed/offroad-island', 'car'),
new Game('Mr. Racer - Car Racing', 'https://www.crazygames.com/embed/mr-racer---car-racing', 'car'),
new Game('Boom Karts', 'https://www.crazygames.com/embed/boom-karts', 'car'),
new Game('Super Crime Steel War Hero', 'https://www.crazygames.com/embed/super-crime-steel-war-hero', 'car'),
new Game('Crazy Motorcycle', 'https://www.crazygames.com/embed/crazy-motorcycle', 'car'),
new Game('Downtown 1930s Mafia', 'https://www.crazygames.com/embed/downtown-1930s-mafia', 'car'),
new Game('Merge & Construct', 'https://www.crazygames.com/embed/merge-construct', 'car'),
new Game('Ultimate Flying Car', 'https://www.crazygames.com/embed/ultimate-flying-car', 'car'),
new Game('Gearshift One', 'https://www.crazygames.com/embed/gearshift-one', 'car'),
new Game('GT Cars Mega Ramps', 'https://www.crazygames.com/embed/gt-cars-mega-ramps', 'car'),
new Game('Xtreme City Drifting', 'https://www.crazygames.com/embed/xtreme-city-drifting', 'car'),
new Game('Madness Cars Destroy', 'https://www.crazygames.com/embed/madness-car-destroy', 'car'),
new Game('Demolition Derby 2', 'https://www.crazygames.com/embed/demolition-derby-2', 'car'),
new Game('Monster Cars: Ultimate Simulator', 'https://www.crazygames.com/embed/monster-cars-ultimate-simulator', 'car'),
new Game('Grand Cyber City', 'https://www.crazygames.com/embed/grand-cyber-city', 'car'),
new Game('Crazy Grand Prix', 'https://www.crazygames.com/embed/crazy-grand-prix', 'car'),
new Game('City Car Driving Simulator: Online', 'https://www.crazygames.com/embed/city-car-driving-simulator-online', 'car'),
new Game('ATV Ultimate Offroad', 'https://www.crazygames.com/embed/atv-ultimate-offroad', 'car'),
new Game('Truck Driving Simulator Game', 'https://www.crazygames.com/embed/truck-driving-simulator-game', 'car'),
new Game('Mad Town Andreas: Mafia Storie', 'https://www.crazygames.com/embed/mad-town-andreas-mafia-storie', 'car'),
new Game('Amazing Crime Strange Stickman', 'https://www.crazygames.com/embed/amazing-crime-strange-stickman', 'car'),
new Game('Russian Car Driver ZIL 130', 'https://www.crazygames.com/embed/russian-car-driver-zil-130', 'car'),
new Game('Racing Builder', 'https://www.crazygames.com/embed/racing-builder', 'car'),
new Game('Drift Boss', 'https://www.crazygames.com/embed/drift-boss', 'car'),
new Game('Parking Fury 3D: Side Hustle', 'https://www.crazygames.com/embed/parking-fury-3d-side-hustle', 'car'),
new Game('Derby Crash 4', 'https://www.crazygames.com/embed/derby-crash-4', 'car'),
new Game('Grand Action Simulator: New York', 'https://www.crazygames.com/embed/grand-action-simulator-new-york-car-gang', 'car'),
new Game('Ultimate Flying Car 2', 'https://www.crazygames.com/embed/ultimate-flying-car-2', 'car'),
new Game('Vehicle Masters', 'https://www.crazygames.com/embed/vehicle-masters', 'car'),
new Game('Crazy Stunt Cars Multiplayer', 'https://www.crazygames.com/embed/crazy-stunt-cars-multiplayer', 'car'),
new Game('4x4 Offroader', 'https://www.crazygames.com/embed/4x4-offroader', 'car'),
new Game('Highway Racer', 'https://www.crazygames.com/embed/highway-racer', 'car'),
new Game('Madalin Cars Multiplayer', 'https://www.crazygames.com/embed/madalin-cars-multiplayer', 'car'),
new Game('Truck Simulator: Russia', 'https://www.crazygames.com/embed/truck-simulator-russia', 'car'),
new Game('City Car Driving Simulator: Stunt Master', 'https://www.crazygames.com/embed/city-car-driving-simulator-ultimate', 'car'),
new Game('Bouncy Motors', 'https://www.crazygames.com/embed/bouncy-motors', 'car'),
new Game('Free Rally: Vice', 'https://www.crazygames.com/embed/free-rally-vice', 'car'),
new Game('Mini-Caps: Arena', 'https://www.crazygames.com/embed/mini-caps-arena', 'car'),
new Game('Hyper Cars Ramp Crash', 'https://www.crazygames.com/embed/hyper-cars-ramp-crash', 'car'),
new Game('Rovercraft', 'https://www.crazygames.com/embed/rovercraft', 'car'),
new Game('Derby Crash', 'https://www.crazygames.com/embed/derbycrash', 'car'),
new Game('Madalin Stunt Cars 2', 'https://www.crazygames.com/embed/madalin-stunt-cars-2', 'car'),
new Game('Wrong Way', 'https://www.crazygames.com/embed/wrongway', 'car'),
new Game('Rush Hour', 'https://www.crazygames.com/embed/rush-hour-owq', 'car'),
new Game('Drift Boss', 'https://www.crazygames.com/embed/drift-boss', 'car'),
new Game('Mr. Racer', 'https://www.crazygames.com/embed/mr-racer---car-racing', 'car'),
new Game('Racing Limits', 'https://www.crazygames.com/embed/racing-limits', 'car'),
new Game('Rally Racer Dirt', 'https://www.crazygames.com/embed/rally-racer-dirt', 'car'),
new Game('Sky Riders', 'https://www.crazygames.com/embed/sky-riders-buk', 'car'),
new Game('Moto X3M', 'https://www.crazygames.com/embed/moto-x3m', 'car'),
new Game('MX Offroad Master', 'https://www.crazygames.com/embed/mx-offroad-master', 'car'),
new Game('Mr. Racer', 'https://www.crazygames.com/embed/mr-racer---car-racing', 'car'),
new Game('Sandbox City', 'https://www.crazygames.com/embed/sandbox-city---cars-zombies-ragdolls', 'car'),
new Game('Racing Limits', 'https://www.crazygames.com/embed/racing-limits', 'car'),
new Game('Sky Riders', 'https://www.crazygames.com/embed/sky-riders-buk', 'car'),
new Game('Smash Karts', 'https://www.crazygames.com/embed/smash-karts', 'car'),
new Game('Rally Racer Dirt', 'https://www.crazygames.com/embed/rally-racer-dirt', 'car'),
new Game('Night City Racing', 'https://www.crazygames.com/embed/night-city-racing', 'car'),
new Game('Super Star Car', 'https://www.crazygames.com/embed/super-star-car', 'car'),
new Game('Stunt Paradise', 'https://www.crazygames.com/embed/stunt-paradise', 'car'),
new Game('Sandbox City', 'https://www.crazygames.com/embed/sandbox-city---cars-zombies-ragdolls', 'car'),
new Game('PolyTrack', 'https://www.crazygames.com/embed/polytrack', 'car'),
new Game('Doodle Road', 'https://www.crazygames.com/embed/doodle-road', 'car'),
new Game('Vehicle Masters', 'https://www.crazygames.com/embed/vehicle-masters', 'car'),
new Game('Merge & Construct', 'https://www.crazygames.com/embed/merge-construct', 'car'),
new Game('Parking Jam', 'https://www.crazygames.com/embed/parking-jam-dqq', 'car'),
new Game('Racing Limits', 'https://www.crazygames.com/embed/racing-limits', 'car'),
new Game('Rovercraft', 'https://www.crazygames.com/embed/rovercraft', 'car'),
new Game('Smash Karts', 'https://www.crazygames.com/embed/smash-karts', 'car'),
new Game('PolyTrack', 'https://www.crazygames.com/embed/polytrack', 'car'),
new Game('Drift Hunters', 'https://www.crazygames.com/embed/drift-hunters', 'car'),
new Game('Drift Boss', 'https://www.crazygames.com/embed/drift-boss', 'car'),
new Game('Eggy Car', 'https://www.crazygames.com/embed/eggy-car', 'car'),
   //bike games 
   new Game('Sky Riders', 'https://www.crazygames.com/embed/sky-riders-buk', 'bike'),
new Game('Traffic Rider', 'https://www.crazygames.com/embed/traffic-rider-vvq', 'bike'),
new Game('MX Offroad Master', 'https://www.crazygames.com/embed/mx-offroad-master', 'bike'),
new Game('Offroad Island', 'https://www.crazygames.com/embed/offroad-island', 'bike'),
new Game('Super Bike The Champion', 'https://www.crazygames.com/embed/super-bike-the-champion', 'bike'),
new Game('Super Crime Steel War Hero', 'https://www.crazygames.com/embed/super-crime-steel-war-hero', 'bike'),
new Game('Crazy Motorcycle', 'https://www.crazygames.com/embed/crazy-motorcycle', 'bike'),
new Game('Moto X3M', 'https://www.crazygames.com/embed/moto-x3m', 'bike'),
new Game('Paper Boy Race: Running Game', 'https://www.crazygames.com/embed/paper-boy-race-running-game', 'bike'),
new Game('Grand Cyber City', 'https://www.crazygames.com/embed/grand-cyber-city', 'bike'),
new Game('Amazing Crime Strange Stickman', 'https://www.crazygames.com/embed/amazing-crime-strange-stickman', 'bike'),
new Game('Riders Downhill Racing', 'https://www.crazygames.com/embed/riders-downhill-racing', 'bike'),
new Game('Super MX - Last Season', 'https://www.crazygames.com/embed/super-mx-last-season', 'bike'),
new Game('Paper Delivery Boy', 'https://www.crazygames.com/embed/paper-delivery-boy', 'bike'),
new Game('Moto X3M 5: Pool Party', 'https://www.crazygames.com/embed/moto-x3m-pool-party', 'bike'),
new Game('Dragon Vice City', 'https://www.crazygames.com/embed/dragon-vice-city', 'bike'),
new Game('Moto X3M 4 Winter', 'https://www.crazygames.com/embed/moto-x3m-4', 'bike'),
new Game('Sunset Bike Racing', 'https://www.crazygames.com/embed/sunset-bike-racing', 'bike'),
new Game('Trial Mania', 'https://www.crazygames.com/embed/trial-mania', 'bike'),
new Game('Xtreme Moto Mayhem', 'https://www.crazygames.com/embed/xtreme-moto-mayhem', 'bike'),
new Game('Moto X3M 6: Spooky Land', 'https://www.crazygames.com/embed/moto-x3m-spooky-land', 'bike'),
new Game('GoKarts.io', 'https://www.crazygames.com/embed/gokarts-io', 'bike'),
new Game('3D Moto Simulator 2', 'https://www.crazygames.com/embed/3d-moto-simulator-2', 'bike'),
new Game('SCAR', 'https://www.crazygames.com/embed/scar', 'bike'),
new Game('MotoCross Riders', 'https://www.crazygames.com/embed/motocross-riders', 'bike'),
new Game('Super MX - The Champion', 'https://www.crazygames.com/embed/super-mx-motocross-simulator', 'bike'),
new Game('Bike Jump', 'https://www.crazygames.com/embed/bike-jump', 'bike'),
new Game('Airborne Motocross', 'https://www.crazygames.com/embed/airborne-motocross', 'bike'),
new Game('Trial Bike Epic Stunts', 'https://www.crazygames.com/embed/trial-bike-epic-stunts', 'bike'),
new Game('Ramp Bike Jumping', 'https://www.crazygames.com/embed/ramp-bike-jumping', 'bike'),
new Game('Wheelie Up', 'https://www.crazygames.com/embed/wheelie-up', 'bike'),
new Game('Dirt Bike Mad Skills', 'https://www.crazygames.com/embed/dirt-bike-mad-skills', 'bike'),
new Game('Crazy Moto Stunts', 'https://www.crazygames.com/embed/crazy-moto-stunts', 'bike'),
new Game('Ghetto Fighter', 'https://www.crazygames.com/embed/ghetto-fighter', 'bike'),
new Game('Moto Rider 3D', 'https://www.crazygames.com/embed/moto-rider-3d', 'bike'),
new Game('Moto Racing Club', 'https://www.crazygames.com/embed/moto-racing-club', 'bike'),
new Game('Hill Climb on Moto Bike', 'https://www.crazygames.com/embed/hill-climb-on-moto-bike', 'bike'),
new Game('Where\'s My Pizza?', 'https://www.crazygames.com/embed/where-s-my-pizza', 'bike'),
new Game('Bike Stunts Race Bike Games 3D', 'https://www.crazygames.com/embed/bike-stunts-race-bike-games-3d', 'bike'),
new Game('Trials Ice Ride', 'https://www.crazygames.com/embed/trail-ice-ride', 'bike'),
new Game('Blocky Trials', 'https://www.crazygames.com/embed/blocky-trials', 'bike'),
new Game('Stunt Dirt Bike', 'https://www.crazygames.com/embed/stunt-dirt-bike', 'bike'),
new Game('Cycle Extreme', 'https://www.crazygames.com/embed/cycle-extreme', 'bike'),
new Game('Motocross Dirt Bike Race Games', 'https://www.crazygames.com/embed/motocross-dirt-bike-race-games', 'bike'),
new Game('Trials Ride', 'https://www.crazygames.com/embed/trials-ride', 'bike'),
new Game('Crazy MotoX Multiplayer', 'https://www.crazygames.com/embed/crazy-motox-multiplayer', 'bike'),
new Game('Fury Bike Rider', 'https://www.crazygames.com/embed/fury-bike-rider', 'bike'),
new Game('Super Fast Driver', 'https://www.crazygames.com/embed/super-fast-driver', 'bike'),
new Game('Stunt Mania 3D', 'https://www.crazygames.com/embed/stunt-mania-3d', 'bike'),
new Game('Free Rider', 'https://www.crazygames.com/embed/free-rider', 'bike'),
new Game('Stickman Moto Race Extreme', 'https://www.crazygames.com/embed/stickman-moto-race-extreme', 'bike'),
new Game('MotoGP: Motocross Race', 'https://www.crazygames.com/embed/motogp-motocross-race', 'bike'),
new Game('Crazy MX', 'https://www.crazygames.com/embed/crazy-mx', 'bike'),
new Game('Moto Maniac 3', 'https://www.crazygames.com/embed/moto-maniac-3', 'bike'),
new Game('Cartoon Moto Stunt', 'https://www.crazygames.com/embed/cartoon-moto-stunt', 'bike'),
new Game('Night Rider', 'https://www.crazygames.com/embed/night-rider', 'bike'),
new Game('Bike Trial Xtreme Forest', 'https://www.crazygames.com/embed/bike-trial-xtreme-forest', 'bike'),
new Game('Free Rider 2', 'https://www.crazygames.com/embed/free-rider-2', 'bike'),
new Game('Stickman Zombie: Motorcycle', 'https://www.crazygames.com/embed/stickman-zombie-motorcycle', 'bike'),
new Game('Switch Wheel: Race Master', 'https://www.crazygames.com/embed/switch-wheel-race-master', 'bike'),
new Game('Super Bike The Champion', 'https://www.crazygames.com/embed/super-bike-the-champion', 'bike'),
new Game('Sky Rider', 'https://www.crazygames.com/embed/sky-riders-buk', 'bike'),
new Game('Moto X3M', 'https://www.crazygames.com/embed/moto-x3m', 'bike'),
new Game('Moto X3M 6', 'https://www.crazygames.com/embed/moto-x3m-spooky-land', 'bike'),
new Game('Super MX - Last Season', 'https://www.crazygames.com/embed/super-mx-last-season', 'bike'),
new Game('Super MX - The Champion', 'https://www.crazygames.com/embed/super-mx-motocross-simulator', 'bike'),
new Game('MX Offroad Master', 'https://www.crazygames.com/embed/mx-offroad-master', 'bike'),
new Game('Offroad Island', 'https://www.crazygames.com/embed/offroad-island', 'bike'),
new Game('Super MX - Last Season', 'https://www.crazygames.com/embed/super-mx-last-season', 'bike'),
new Game('Traffic Rider', 'https://www.crazygames.com/embed/traffic-rider-vvq', 'bike'),
new Game('Sky Riders', 'https://www.crazygames.com/embed/sky-riders-buk', 'bike'),
new Game('MX Offroad Master', 'https://www.crazygames.com/embed/mx-offroad-master', 'bike'),
new Game('Super Bike The Champion', 'https://www.crazygames.com/embed/super-bike-the-champion', 'bike'),
new Game('Paper Boy Race: Running Game', 'https://www.crazygames.com/embed/paper-boy-race-running-game', 'bike'),
new Game('Moto X3M', 'https://www.crazygames.com/embed/moto-x3m', 'bike'),
new Game('Crazy Motorcycle', 'https://www.crazygames.com/embed/crazy-motorcycle', 'bike'),
new Game('Offroad Island', 'https://www.crazygames.com/embed/offroad-island', 'bike'),
new Game('Moto X3M 5: Pool Party', 'https://www.crazygames.com/embed/moto-x3m-pool-party', 'bike'),
new Game('Paper Delivery Boy', 'https://www.crazygames.com/embed/paper-delivery-boy', 'bike'),
new Game('Crazy Motorcycle', 'https://www.crazygames.com/embed/crazy-motorcycle', 'bike'),
new Game('Paper Delivery Boy', 'https://www.crazygames.com/embed/paper-delivery-boy', 'bike'),
new Game('Traffic Rider', 'https://www.crazygames.com/embed/traffic-rider-vvq', 'bike'),
new Game('Moto X3M', 'https://www.crazygames.com/embed/moto-x3m', 'bike'),
new Game('Paper Boy Race: Running Game', 'https://www.crazygames.com/embed/paper-boy-race-running-game', 'bike'),
new Game('Moto X3M', 'https://www.crazygames.com/embed/moto-x3m', 'bike'),
//multiplayer games
new Game('Bloxd.io', 'https://www.crazygames.com/embed/bloxdhop-io', 'multiplayer'),
new Game('Four Colors', 'https://www.crazygames.com/embed/uno-online', 'multiplayer'),
new Game('Fortzone Battle Royale', 'https://www.crazygames.com/embed/fortzone-battle-royale-xkd', 'multiplayer'),
new Game('Miniblox', 'https://www.crazygames.com/embed/miniblox', 'multiplayer'),
new Game('BuildNow GG', 'https://www.crazygames.com/embed/buildnow-gg', 'multiplayer'),
new Game('Shell Shockers', 'https://www.crazygames.com/embed/shellshockersio', 'multiplayer'),
new Game('Smash Karts', 'https://www.crazygames.com/embed/smash-karts', 'multiplayer'),
new Game('Racing Limits', 'https://www.crazygames.com/embed/racing-limits', 'multiplayer'),
new Game('SkillWarz', 'https://www.crazygames.com/embed/skillwarz', 'multiplayer'),
new Game('EvoWars.io', 'https://www.crazygames.com/embed/evowarsio', 'multiplayer'),
new Game('Squid Game Online', 'https://www.crazygames.com/embed/squid-game-online', 'multiplayer'),
new Game('CubeRealm.io', 'https://www.crazygames.com/embed/cuberealm-io', 'multiplayer'),
new Game('8 Ball Pool Billiards Multiplayer', 'https://www.crazygames.com/embed/8-ball-pool-billiards-multiplayer', 'multiplayer'),
new Game('Rally Racer Dirt', 'https://www.crazygames.com/embed/rally-racer-dirt', 'multiplayer'),
new Game('Escape From Pizzeria', 'https://www.crazygames.com/embed/escape-from-pizzeria', 'multiplayer'),
new Game('Newcowz.io', 'https://www.crazygames.com/embed/cowz-io', 'multiplayer'),
new Game('Bank Heist', 'https://www.crazygames.com/embed/bank-heist', 'multiplayer'),
new Game('Golf Mania', 'https://www.crazygames.com/embed/golf-mania', 'multiplayer'),
new Game('Demolition Derby 3', 'https://www.crazygames.com/embed/demolition-derby-3', 'multiplayer'),
new Game('Poxel.io', 'https://www.crazygames.com/embed/poxel-io', 'multiplayer'),
new Game('Survev.io', 'https://www.crazygames.com/embed/survev', 'multiplayer'),
new Game('Ships 3D', 'https://www.crazygames.com/embed/ships-3d', 'multiplayer'),
new Game('Tanks 3D', 'https://www.crazygames.com/embed/tanks-3d', 'multiplayer'),
new Game('Mini Golf Club', 'https://www.crazygames.com/embed/mini-golf-club', 'multiplayer'),
new Game('Pixel Warfare', 'https://www.crazygames.com/embed/pixel-warfare', 'multiplayer'),
new Game('Kour.io', 'https://www.crazygames.com/embed/kour-io', 'multiplayer'),
new Game('Match Masters', 'https://www.crazygames.com/embed/match-masters-jiy', 'multiplayer'),
new Game('Overtide.io', 'https://www.crazygames.com/embed/overtide-io', 'multiplayer'),
new Game('BLOCOPS', 'https://www.crazygames.com/embed/blocops', 'multiplayer'),
new Game('Crazy Dummy Swing Multiplayer', 'https://www.crazygames.com/embed/crazy-dummy-swing-multiplayer', 'multiplayer'),
new Game('Escape From Prison Multiplayer', 'https://www.crazygames.com/embed/escape-from-prison-multiplayer', 'multiplayer'),
new Game('TileMan.io', 'https://www.crazygames.com/embed/tileman-io', 'multiplayer'),
new Game('WorldGuessr Free GeoGuessr', 'https://www.crazygames.com/embed/worldguessr', 'multiplayer'),
new Game('Crazy Guys', 'https://www.crazygames.com/embed/crazy-guys', 'multiplayer'),
new Game('Mk48.io', 'https://www.crazygames.com/embed/mk48-io', 'multiplayer'),
new Game('Chess Free', 'https://www.crazygames.com/embed/chess-free', 'multiplayer'),
new Game('Kiomet', 'https://www.crazygames.com/embed/kiomet-com', 'multiplayer'),
new Game('Brainrots.io', 'https://www.crazygames.com/embed/italianbrainrotquiz-io', 'multiplayer'),
new Game('Doors Castle', 'https://www.crazygames.com/embed/doors-castle', 'multiplayer'),
new Game('Mancala Classic', 'https://www.crazygames.com/embed/mancala-classic', 'multiplayer'),
new Game('Gridpunk - 3v3 Battle Royale', 'https://www.crazygames.com/embed/gridpunk---3v3-battle-royale', 'multiplayer'),
new Game('Kirka.io', 'https://www.crazygames.com/embed/kirka-io', 'multiplayer'),
new Game('Race Clicker: Tap Tap Game', 'https://www.crazygames.com/embed/race-clicker-tap-tap-game', 'multiplayer'),
new Game('Connect 4 Online Multiplayer', 'https://www.crazygames.com/embed/4-in-a-row-connected-multiplayer-online', 'multiplayer'),
new Game('English Checkers Free', 'https://www.crazygames.com/embed/checkers-free', 'multiplayer'),
new Game('Mazean', 'https://www.crazygames.com/embed/mazean-com', 'multiplayer'),
new Game('Struckd - 3D Game Creator', 'https://www.crazygames.com/embed/struckd---3d-game-creator', 'multiplayer'),
new Game('War Brokers', 'https://www.crazygames.com/embed/war-brokers-io', 'multiplayer'),
new Game('Goober Dash', 'https://www.crazygames.com/embed/goober-dash', 'multiplayer'),
new Game('Bit Gun.io', 'https://www.crazygames.com/embed/bit-gun-io', 'multiplayer'),
new Game('Vortex 9', 'https://www.crazygames.com/embed/vortex-9-ubs', 'multiplayer'),
new Game('Eternal Siege', 'https://www.crazygames.com/embed/eternal-siege', 'multiplayer'),
new Game('Duo', 'https://www.crazygames.com/embed/duo-kjn', 'multiplayer'),
new Game('Lurkers.io', 'https://www.crazygames.com/embed/lurkers-io', 'multiplayer'),
new Game('Turnfight', 'https://www.crazygames.com/embed/turnfight-com-uap', 'multiplayer'),
new Game('Warzone Armor', 'https://www.crazygames.com/embed/warzone-armor-gtb', 'multiplayer'),
new Game('Ninja Parkour Multiplayer', 'https://www.crazygames.com/embed/ninja-parkour-multiplayer', 'multiplayer'),
new Game('Street Fighter Simulator', 'https://www.crazygames.com/embed/street-fighter-simulator', 'multiplayer'),
new Game('Jump Guys', 'https://www.crazygames.com/embed/jump-guys', 'multiplayer'),
new Game('Chess Online Multiplayer', 'https://www.crazygames.com/embed/chess-online-multiplayer-game', 'multiplayer'),
new Game('Krunker', 'https://www.crazygames.com/embed/krunker-io', 'multiplayer'),
new Game('Hazmob FPS: Online Shooter', 'https://www.crazygames.com/embed/hazmob-fps-online-shooter', 'multiplayer'),
new Game('Uno Online', 'https://www.crazygames.com/embed/uno-online', 'multiplayer'),
new Game('Bloxd.io', 'https://www.crazygames.com/embed/bloxdhop-io', 'io'),
new Game('Miniblox', 'https://www.crazygames.com/embed/miniblox', 'io'),
new Game('Top ratedShell Shockers', 'https://www.crazygames.com/embed/shellshockersio', 'io'),
new Game('EvoWars.io', 'https://www.crazygames.com/embed/evowarsio', 'io'),
new Game('Holey.io Battle Royale', 'https://www.crazygames.com/embed/holey-io-battle-royale', 'io'),
new Game('Cubes 2048.io', 'https://www.crazygames.com/embed/cubes-2048-io', 'io'),
new Game('Smash Karts', 'https://www.crazygames.com/embed/smash-karts', 'io'),
new Game('Taming.io', 'https://www.crazygames.com/embed/taming-io', 'io'),
new Game('Poxel.io', 'https://www.crazygames.com/embed/poxel-io', 'io'),
new Game('StarBlast', 'https://www.crazygames.com/embed/starblastio', 'io'),
new Game('Pixel Warfare', 'https://www.crazygames.com/embed/pixel-warfare', 'io'),
new Game('CubeRealm.io', 'https://www.crazygames.com/embed/cuberealm-io', 'io'),
new Game('Escape From Pizzeria', 'https://www.crazygames.com/embed/escape-from-pizzeria', 'io'),
new Game('EvoWorld.io (FlyOrDie.io)', 'https://www.crazygames.com/embed/flyordieio', 'io'),
new Game('Kirka.io', 'https://www.crazygames.com/embed/kirka-io', 'io'),
new Game('SimplyUp.io', 'https://www.crazygames.com/embed/simplyup-io', 'io'),
new Game('Paper.io 2', 'https://www.crazygames.com/embed/paper-io-2', 'io'),
new Game('Voxiom.io', 'https://www.crazygames.com/embed/voxiom-io', 'io'),
new Game('Kiomet', 'https://www.crazygames.com/embed/kiomet-com', 'io'),
new Game('Kour.io', 'https://www.crazygames.com/embed/kour-io', 'io'),
new Game('Gulper.io', 'https://www.crazygames.com/embed/gulper-io', 'io'),
new Game('Survev.io', 'https://www.crazygames.com/embed/survev', 'io'),
new Game('HotShips 3D', 'https://www.crazygames.com/embed/ships-3d', 'io'),
new Game('Mk48.io', 'https://www.crazygames.com/embed/mk48-io', 'io'),
new Game('Worms.Zone', 'https://www.crazygames.com/embed/worms-zone', 'io'),
new Game('Diep.io', 'https://www.crazygames.com/embed/diepio', 'io'),
new Game('Snake.io', 'https://www.crazygames.com/embed/snake-io', 'io'),
new Game('Tanks 3D', 'https://www.crazygames.com/embed/tanks-3d', 'io'),
new Game('Top ratedGridpunk - 3v3 Battle Royale', 'https://www.crazygames.com/embed/gridpunk---3v3-battle-royale', 'io'),
new Game('Overtide.io', 'https://www.crazygames.com/embed/overtide-io', 'io'),
new Game('Lurkers.io', 'https://www.crazygames.com/embed/lurkers-io', 'io'),
new Game('TileMan.io', 'https://www.crazygames.com/embed/tileman-io', 'io'),
new Game('Mope.io', 'https://www.crazygames.com/embed/mopeio', 'io'),
new Game('BattleDudes.io', 'https://www.crazygames.com/embed/battledudes-io', 'io'),
new Game('Stabfish 2', 'https://www.crazygames.com/embed/stabfish2-io-multiplayer', 'io'),
new Game('Worm Hunt', 'https://www.crazygames.com/embed/worm-hunt', 'io'),
new Game('Little Big Snake (.io)', 'https://www.crazygames.com/embed/little-big-snake-io', 'io'),
new Game('Agar.io', 'https://www.crazygames.com/embed/agario', 'io'),
new Game('Lordz.io', 'https://www.crazygames.com/embed/lordzio', 'io'),
new Game('MiniGiants.io', 'https://www.crazygames.com/embed/minigiants-io', 'io'),
new Game('Hotcowz.io', 'https://www.crazygames.com/embed/cowz-io', 'io'),
new Game('BLOCOPS', 'https://www.crazygames.com/embed/blocops', 'io'),
new Game('digdig.io', 'https://www.crazygames.com/embed/digdig-io', 'io'),
new Game('Brainrots.io', 'https://www.crazygames.com/embed/italianbrainrotquiz-io', 'io'),
new Game('Sploop.io', 'https://www.crazygames.com/embed/sploop-io', 'io'),
new Game('WarCall.io', 'https://www.crazygames.com/embed/warcall-io', 'io'),
new Game('Top ratedArcher Clash', 'https://www.crazygames.com/embed/archer-clash-ftj', 'io'),
new Game('BrutalMania.io (Brutal Mania)', 'https://www.crazygames.com/embed/brutalmania-io', 'io'),
new Game('HotEpicBallz.io', 'https://www.crazygames.com/embed/epicballz-io', 'io'),
new Game('Skribbl.io', 'https://www.crazygames.com/embed/skribblio', 'io'),
new Game('Turnfight', 'https://www.crazygames.com/embed/turnfight-com-uap', 'io'),
new Game('Krunker', 'https://www.crazygames.com/embed/krunker-io', 'io'),
new Game('Stabfish.io', 'https://www.crazygames.com/embed/stabfish-io', 'io'),
new Game('Goober Dash', 'https://www.crazygames.com/embed/goober-dash', 'io'),
new Game('Tzared', 'https://www.crazygames.com/embed/tzared', 'io'),
new Game('Mine-Craft.io', 'https://www.crazygames.com/embed/mine-craft-io', 'io'),
new Game('War Brokers', 'https://www.crazygames.com/embed/war-brokers-io', 'io'),
new Game('HotGold Rush Arena', 'https://www.crazygames.com/embed/gold-rush-arena', 'io'),
new Game('Rocket Bot Royale', 'https://www.crazygames.com/embed/rocket-bot-royale', 'io'),
new Game('STUG (.io)', 'https://www.crazygames.com/embed/stug', 'io'),
new Game('Agar.io.', 'https://www.crazygames.com/embed/agario', 'io'),
new Game('Holey.io', 'https://www.crazygames.com/embed/holey-io-battle-royale', 'io'),
new Game('Snake.io', 'https://www.crazygames.com/embed/snake-io', 'io'),
new Game('Worm Hunt', 'https://www.crazygames.com/embed/worm-hunt', 'io'),
new Game('Paper.io', 'https://www.crazygames.com/embed/paper-io-2', 'io'),
new Game('Shell Shockers', 'https://www.crazygames.com/embed/shellshockersio', 'io'),
new Game('Krunker', 'https://www.crazygames.com/embed/krunker-io', 'io'),
new Game('Deadshot.io', 'https://www.crazygames.com/embed/deadshot-io', 'io'),
new Game('1v1.lol', 'https://www.crazygames.com/embed/1v1-lol', 'io'),
new Game('Diep.io', 'https://www.crazygames.com/embed/diepio', 'io'),
new Game('Build Royale', 'https://www.crazygames.com/embed/buildroyale-io', 'io'),
new Game('Fly or Die', 'https://www.crazygames.com/embed/flyordieio', 'io'),
new Game('Ducklings', 'https://www.crazygames.com/embed/ducklings', 'io'),
new Game('Shell Shockers', 'https://www.crazygames.com/embed/shellshockersio', 'io'),
new Game('Krunker.io', 'https://www.crazygames.com/embed/krunker-io', 'io'),
new Game('Voxiom', 'https://www.crazygames.com/embed/voxiom-io', 'io'),
new Game('Zombs Royale', 'https://www.crazygames.com/embed/zombsroyaleio', 'io'),
new Game('Smash Karts,', 'https://www.crazygames.com/embed/smash-karts', 'io'),
new Game('Bloxd,', 'https://www.crazygames.com/embed/bloxdhop-io', 'io'),
new Game('Skribbl.io', 'https://www.crazygames.com/embed/skribblio', 'io'),
new Game('Taming.io', 'https://www.crazygames.com/embed/taming-io', 'io'),
new Game('LOL Beans', 'https://www.crazygames.com/embed/lolbeans-io', 'io'),
new Game('Narrow One', 'https://www.crazygames.com/embed/narrow-one', 'io'),
new Game('Bonk.io', 'https://www.crazygames.com/embed/bonkio', 'io'),
new Game('Bloxd.io', 'https://www.crazygames.com/embed/bloxdhop-io', 'io'),
new Game('EvoWars.io', 'https://www.crazygames.com/embed/evowarsio', 'io'),
new Game('Smash Karts', 'https://www.crazygames.com/embed/smash-karts', 'io'),
new Game('SimplyUp.io', 'https://www.crazygames.com/embed/simplyup-io', 'io'),
new Game('Holey.io Battle Royale', 'https://www.crazygames.com/embed/holey-io-battle-royale', 'io'),
new Game('Shell Shockers', 'https://www.crazygames.com/embed/shellshockersio', 'io'),
new Game('Paper.io 2', 'https://www.crazygames.com/embed/paper-io-2', 'io'),
new Game('Cubes 2048.io', 'https://www.crazygames.com/embed/cubes-2048-io', 'io'),
new Game('Escape From Pizzeria', 'https://www.crazygames.com/embed/escape-from-pizzeria', 'io'),
new Game('Miniblox', 'https://www.crazygames.com/embed/miniblox', 'io'),
new Game('Bloxd.io', 'https://www.crazygames.com/embed/bloxdhop-io', 'io'),
new Game('Taming.io', 'https://www.crazygames.com/embed/taming-io', 'io'),
new Game('Ships 3D', 'https://www.crazygames.com/embed/ships-3d', 'io'),
new Game('EvoWorld.io (FlyOrDie.io)', 'https://www.crazygames.com/embed/flyordieio', 'io'),
new Game('EvoWars.io', 'https://www.crazygames.com/embed/evowarsio', 'io'),
new Game('Agar.io', 'https://www.crazygames.com/embed/agario', 'io'),
];

// Filter games function
function filterGames(category) {
    const featuredContainer = document.getElementById('featuredGameContainer');
    const gridBg = document.getElementById('gameGridBg');
    const bottomBar = document.getElementById('bottomBar');

    featuredContainer.innerHTML = '';
    gridBg.innerHTML = '';

    const filteredGames = games.filter(game => category === 'all' || game.category === category);

    if (filteredGames.length === 0) {
        featuredContainer.innerHTML = '<p>No games found for this category.</p>';
        bottomBar.style.display = 'none';
        return;
    }

    // Featured game (first in list)
    const featuredGame = filteredGames[0];
    const featuredCard = featuredGame.createCard();
    featuredCard.classList.add('featured-game-card');
    // Remove tap-to-load and fullscreen for featured
    featuredCard.querySelector('.tap-to-load').style.display = 'none';
    featuredCard.querySelector('.fullscreen-btn').style.display = 'none';
    const iframe = featuredCard.querySelector('.game-frame');
    iframe.src = featuredGame.embedUrl;
    iframe.style.display = 'block';
    featuredContainer.appendChild(featuredCard);
    bottomBar.style.display = 'flex';

    // Background grid (rest of games)
    filteredGames.slice(1, 13).forEach(game => {
        const card = game.createCard();
        card.style.width = '180px';
        card.style.minHeight = '180px';
        card.querySelector('.game-title').style.fontSize = '1em';
        gridBg.appendChild(card);
    });
}

// Fullscreen for featured game
function fullscreenFeatured() {
    const iframe = document.querySelector('.featured-game-card .game-frame');
    if (iframe && iframe.requestFullscreen) iframe.requestFullscreen();
}

document.getElementById('searchInput').addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const filteredGames = games.filter(game => game.title.toLowerCase().includes(searchTerm));
    filterGames(filteredGames.length ? filteredGames[0].category : 'all');
});

// Initial display
document.addEventListener('DOMContentLoaded', () => {
    filterGames('all');
});

// Get container
const gameContainer = document.getElementById('gameContainer');

// Function to display all games initially
function loadGames() {
    gameContainer.innerHTML = ''; // clear container

    games.forEach(game => {
        const card = game.createCard(); // generate card
        gameContainer.appendChild(card); // append to DOM
    });
}

// Filter function (called by buttons)
function filterGames(category) {
    gameContainer.innerHTML = '';

    games.forEach(game => {
        if (category === 'all' || game.category === category) {
            const card = game.createCard();
            gameContainer.appendChild(card);
        }
    });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    loadGames();
});
