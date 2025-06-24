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
    //shooter games from crazygames
    new Game('Chess Duels', 'https://html5.gamedistribution.com/15268ba792454d319e6c50d6fe0edcb0/?gd_sdk_referrer_url=https://gamedistribution.com/games/chess-duel/', 'arcade'),
new Game('Hazmob FPS: Online Shooter', 'https://www.crazygames.com/embed/hazmob-fps-online-shooter', 'first-person-shooter'),
new Game('Bullet Force', 'https://www.crazygames.com/embed/bullet-force-multiplayer', 'first-person-shooter'),
new Game('Shell Shockers', 'https://www.crazygames.com/embed/shellshockersio', 'first-person-shooter'),
new Game('SkillWarz', 'https://www.crazygames.com/embed/skillwarz', 'first-person-shooter'),
new Game('Prison Escape', 'https://www.crazygames.com/embed/prison-escape-lnj', 'first-person-shooter'),
new Game('Build and Crush', 'https://www.crazygames.com/embed/build-and-crush', 'first-person-shooter'),
new Game('BodyCamera Shooter', 'https://www.crazygames.com/embed/bodycamera-shooter', 'first-person-shooter'),
new Game('Poxel.io', 'https://www.crazygames.com/embed/poxel-io', 'first-person-shooter'),
new Game('Bank Heist', 'https://www.crazygames.com/embed/bank-heist', 'first-person-shooter'),
new Game('Forward Assault Remix', 'https://www.crazygames.com/embed/forward-assault', 'first-person-shooter'),
new Game('Voxiom.io', 'https://www.crazygames.com/embed/voxiom-io', 'first-person-shooter'),
new Game('Tanks 3D', 'https://www.crazygames.com/embed/tanks-3d', 'first-person-shooter'),
new Game('Pixel Warfare', 'https://www.crazygames.com/embed/pixel-warfare', 'first-person-shooter'),
new Game('Kour.io', 'https://www.crazygames.com/embed/kour-io', 'first-person-shooter'),
new Game('War V: Survivor', 'https://www.crazygames.com/embed/war-v-survivor', 'first-person-shooter'),
new Game('Sniper Shot: Bullet Time', 'https://www.crazygames.com/embed/sniper-shot-bullet-time', 'first-person-shooter'),
new Game('BLOCOPS', 'https://www.crazygames.com/embed/blocops', 'first-person-shooter'),
new Game('Grand Escape: Prison', 'https://www.crazygames.com/embed/grand-escape-prison', 'first-person-shooter'),
new Game('Overtide.io', 'https://www.crazygames.com/embed/overtide-io', 'first-person-shooter'),
new Game('Time Shooter 2', 'https://www.crazygames.com/embed/time-shooter-2', 'first-person-shooter'),
new Game('Pixel Combat: Zombies Strike', 'https://www.crazygames.com/embed/pixel-combat-zombies-strike', 'first-person-shooter'),
new Game('Doors Castle', 'https://www.crazygames.com/embed/doors-castle', 'first-person-shooter'),
new Game('Funny Shooter 2', 'https://www.crazygames.com/embed/funny-shooter-2', 'first-person-shooter'),
new Game('FNaF Shooter', 'https://www.crazygames.com/embed/fnaf-shooter', 'first-person-shooter'),
new Game('Murderer', 'https://www.crazygames.com/embed/murderer', 'first-person-shooter'),
new Game('Time Shooter 3: SWAT', 'https://www.crazygames.com/embed/time-shooter-3-swat', 'first-person-shooter'),
new Game('Mine Shooter: Save Your World', 'https://www.crazygames.com/embed/mine-shooter---save-your-world', 'first-person-shooter'),
new Game('Kirka.io', 'https://www.crazygames.com/embed/kirka-io', 'first-person-shooter'),
new Game('Sniper Challenge', 'https://www.crazygames.com/embed/k-sniper-challenge-3d', 'first-person-shooter'),
new Game('Mazean', 'https://www.crazygames.com/embed/mazean-com', 'first-person-shooter'),
new Game('Bit Gun.io', 'https://www.crazygames.com/embed/bit-gun-io', 'first-person-shooter'),
new Game('Fury Foot', 'https://www.crazygames.com/embed/anger-foot-3d', 'first-person-shooter'),
new Game('War Brokers', 'https://www.crazygames.com/embed/war-brokers-io', 'first-person-shooter'),
new Game('Bank Robbery 3', 'https://www.crazygames.com/embed/bank-robbery-3', 'first-person-shooter'),
new Game('Unique Flavors', 'https://www.crazygames.com/embed/unique-flavors', 'first-person-shooter'),
new Game('Muscle Gun.IO', 'https://www.crazygames.com/embed/muscle-gun-io', 'first-person-shooter'),
new Game('Warzone Armor', 'https://www.crazygames.com/embed/warzone-armor-gtb', 'first-person-shooter'),
new Game('Masked Forces', 'https://www.crazygames.com/embed/masked-forces', 'first-person-shooter'),
new Game('Zombies Shooter: Part 2', 'https://www.crazygames.com/embed/zombies-shooter-part-2', 'first-person-shooter'),
new Game('Wild Hunter 3D', 'https://www.crazygames.com/embed/wild-hunter-3d', 'first-person-shooter'),
new Game('Funny Blade & Magic', 'https://www.crazygames.com/embed/funny-blade-magic', 'first-person-shooter'),
new Game('Monster Shooter Apocalypse', 'https://www.crazygames.com/embed/monster-shooter-apocalypse', 'first-person-shooter'),
new Game('Paintball King', 'https://www.crazygames.com/embed/paintball-king', 'first-person-shooter'),
new Game('Attack of Duty', 'https://www.crazygames.com/embed/attack-of-duty', 'first-person-shooter'),
new Game('Ev.io', 'https://www.crazygames.com/embed/ev-io', 'first-person-shooter'),
new Game('Crazy Wars', 'https://www.crazygames.com/embed/crazy-wars', 'first-person-shooter'),
new Game('Command Strike FPS', 'https://www.crazygames.com/embed/command-strike-fps-iqh', 'first-person-shooter'),
new Game('Bank Robbery 2', 'https://www.crazygames.com/embed/bank-robbery-2', 'first-person-shooter'),
new Game('Skibidi Toilets: Infection', 'https://www.crazygames.com/embed/skibidi-toilets-infection', 'first-person-shooter'),
new Game('Zombies Shooter', 'https://www.crazygames.com/embed/zombies-shooter-part-1', 'first-person-shooter'),
new Game('Bank Robbery', 'https://www.crazygames.com/embed/bank-robbery', 'first-person-shooter'),
new Game('Professor Strange', 'https://www.crazygames.com/embed/professor-strange', 'first-person-shooter'),
new Game('Jungle Deer Hunting', 'https://www.crazygames.com/embed/jungle-deer-hunting', 'first-person-shooter'),
new Game('SuperHot', 'https://www.crazygames.com/embed/super-hot', 'first-person-shooter'),
new Game('Narrow One', 'https://www.crazygames.com/embed/narrow-one', 'first-person-shooter'),
new Game('Krunker', 'https://www.crazygames.com/embed/krunker-io', 'first-person-shooter'),
new Game('Mini Mine', 'https://www.crazygames.com/embed/minimine', 'first-person-shooter'),
new Game('SandStrike.io', 'https://www.crazygames.com/embed/sandstrike-io', 'first-person-shooter'),
new Game('Toilets Worms Shooter', 'https://www.crazygames.com/embed/toilets-worms-shooter', 'first-person-shooter'),
new Game('CS Strike: Cold Shooters', 'https://www.crazygames.com/embed/cs-strike-cold-shooters', 'first-person-shooter'),
new Game('Pixel Gun 3D', 'https://www.crazygames.com/embed/pixel-gun-3d', 'first-person-shooter'),
new Game('Hazmob FPS: Online Shooter', 'https://www.crazygames.com/embed/hazmob-fps-online-shooter', 'first-person-shooter'),
new Game('Shell Shockers', 'https://www.crazygames.com/embed/shellshockersio', 'first-person-shooter'),
new Game('SkillWarz', 'https://www.crazygames.com/embed/skillwarz', 'first-person-shooter'),
new Game('Bullet Force', 'https://www.crazygames.com/embed/bullet-force-multiplayer', 'first-person-shooter'),
new Game('Bank Heist', 'https://www.crazygames.com/embed/bank-heist', 'first-person-shooter'),
new Game('Squirrel With a Gun!', 'https://www.crazygames.com/embed/squirrel-with-a-gun', 'first-person-shooter'),
new Game('SCAR', 'https://www.crazygames.com/embed/scar', 'first-person-shooter'),
new Game('Voxiom.io', 'https://www.crazygames.com/embed/voxiom-io', 'first-person-shooter'),
new Game(',', 'https://www.crazygames.com/embed/crazy-pixel-apocalypse', 'first-person-shooter'),
new Game('Pixel Warfare', 'https://www.crazygames.com/embed/pixel-warfare', 'first-person-shooter'),
new Game('SUPERHOT', 'https://www.crazygames.com/embed/super-hot', 'first-person-shooter'),
new Game('Time Shooter 2', 'https://www.crazygames.com/embed/time-shooter-2', 'first-person-shooter'),
new Game('Bullet Force', 'https://www.crazygames.com/embed/bullet-force-multiplayer', 'first-person-shooter'),
new Game('Krunker', 'https://www.crazygames.com/embed/krunker-io', 'first-person-shooter'),
new Game('Hazmob FPS: Online Shooter', 'https://www.crazygames.com/embed/hazmob-fps-online-shooter', 'first-person-shooter'),
new Game('SkillWarz', 'https://www.crazygames.com/embed/skillwarz', 'first-person-shooter'),
new Game('Shell Shockers', 'https://www.crazygames.com/embed/shellshockersio', 'first-person-shooter'),
new Game('DEADSHOT.io', 'https://www.crazygames.com/embed/deadshot-io', 'first-person-shooter'),
new Game('Prison Escape', 'https://www.crazygames.com/embed/prison-escape-lnj', 'first-person-shooter'),
new Game('BodyCamera Shooter', 'https://www.crazygames.com/embed/bodycamera-shooter', 'first-person-shooter'),
new Game('Bank Heist', 'https://www.crazygames.com/embed/bank-heist', 'first-person-shooter'),
new Game('War V: Survivor', 'https://www.crazygames.com/embed/war-v-survivor', 'first-person-shooter'),
new Game('Kour.io', 'https://www.crazygames.com/embed/kour-io', 'first-person-shooter'),
new Game('Bullet Force', 'https://www.crazygames.com/embed/bullet-force-multiplayer', 'first-person-shooter'),
new Game('Poxel.io', 'https://www.crazygames.com/embed/poxel-io', 'first-person-shooter'),
new Game('Tanks 3D', 'https://www.crazygames.com/embed/tanks-3d', 'first-person-shooter'),
new Game('DEADSHOT.io', 'https://www.crazygames.com/embed/deadshot-io', 'first-person-shooter'),
new Game('Overtide.io', 'https://www.crazygames.com/embed/overtide-io', 'first-person-shooter'),
new Game('SkillWarz', 'https://www.crazygames.com/embed/skillwarz', 'first-person-shooter'),
new Game('Shell Shockers', 'https://www.crazygames.com/embed/shellshockersio', 'first-person-shooter'),
new Game('DEADSHOT.io', 'https://www.crazygames.com/embed/deadshot-io', 'first-person-shooter'),
new Game('Krunker', 'https://www.crazygames.com/embed/krunker-io', 'first-person-shooter'),
      //racing games
      new Game('Racing Limits', 'https://www.crazygames.com/embed/racing-limits', 'racing'),
new Game('MX Offroad Master', 'https://www.crazygames.com/embed/mx-offroad-master', 'racing'),
new Game('Night City Racing', 'https://www.crazygames.com/embed/night-city-racing', 'racing'),
new Game('Rally Racer Dirt', 'https://www.crazygames.com/embed/rally-racer-dirt', 'racing'),
new Game('Rolling Balls Sea Race', 'https://www.crazygames.com/embed/roling-balls-sea-race', 'racing'),
new Game('Demolition Derby 3', 'https://www.crazygames.com/embed/demolition-derby-3', 'racing'),
new Game('Super Star Car', 'https://www.crazygames.com/embed/super-star-car', 'racing'),
new Game('Escape From Prison Multiplayer', 'https://www.crazygames.com/embed/escape-from-prison-multiplayer', 'racing'),
new Game('Mr. Racer - Car Racing', 'https://www.crazygames.com/embed/mr-racer---car-racing', 'racing'),
new Game('Super Bike The Champion', 'https://www.crazygames.com/embed/super-bike-the-champion', 'racing'),
new Game('Boom Karts', 'https://www.crazygames.com/embed/boom-karts', 'racing'),
new Game('Crazy Motorcycle', 'https://www.crazygames.com/embed/crazy-motorcycle', 'racing'),
new Game('Race Clicker: Tap Tap Game', 'https://www.crazygames.com/embed/race-clicker-tap-tap-game', 'racing'),
new Game('GT Cars Mega Ramps', 'https://www.crazygames.com/embed/gt-cars-mega-ramps', 'racing'),
new Game('Monster Cars: Ultimate Simulator', 'https://www.crazygames.com/embed/monster-cars-ultimate-simulator', 'racing'),
new Game('Crazy Grand Prix', 'https://www.crazygames.com/embed/crazy-grand-prix', 'racing'),
new Game('Grand Cyber City', 'https://www.crazygames.com/embed/grand-cyber-city', 'racing'),
new Game('ATV Ultimate Offroad', 'https://www.crazygames.com/embed/atv-ultimate-offroad', 'racing'),
new Game('Russian Car Driver ZIL 130', 'https://www.crazygames.com/embed/russian-car-driver-zil-130', 'racing'),
new Game('Jet Boat Racing', 'https://www.crazygames.com/embed/jet-boat-racing', 'racing'),
new Game('Riders Downhill Racing', 'https://www.crazygames.com/embed/riders-downhill-racing', 'racing'),
new Game('Ultimate Flying Car 2', 'https://www.crazygames.com/embed/ultimate-flying-car-2', 'racing'),
new Game('Rolling Balls Space Race', 'https://www.crazygames.com/embed/rolling-balls-space-race', 'racing'),
new Game('Super MX - Last Season', 'https://www.crazygames.com/embed/super-mx-last-season', 'racing'),
new Game('Team Order: Racing Manager', 'https://www.crazygames.com/embed/team-order-racing-manager', 'racing'),
new Game('Hyper Cars Ramp Crash', 'https://www.crazygames.com/embed/hyper-cars-ramp-crash', 'racing'),
new Game('Marble Race Creator', 'https://www.crazygames.com/embed/marble-race-creator', 'racing'),
new Game('Epic Racing - Descent on Cars', 'https://www.crazygames.com/embed/epic-racing---descent-on-cars', 'racing'),
new Game('Top ratedDerby Crash 5', 'https://www.crazygames.com/embed/derby-crash-5', 'racing'),
new Game('City Classic Car Driving: 131', 'https://www.crazygames.com/embed/city-classic-car-driving-131', 'racing'),
new Game('Dirt Rally Driver HD', 'https://www.crazygames.com/embed/dirt-rally-driver', 'racing'),
new Game('DuckPark.io', 'https://www.crazygames.com/embed/duckpark-io', 'racing'),
new Game('Crazy Drift', 'https://www.crazygames.com/embed/crazy-drift', 'racing'),
new Game('Highway Racer 2', 'https://www.crazygames.com/embed/highway-racer-2', 'racing'),
new Game('Stickman Zombie Annihilation', 'https://www.crazygames.com/embed/stickman-zombie-annihilation', 'racing'),
new Game('Death Chase', 'https://www.crazygames.com/embed/death-chase', 'racing'),
new Game('Turbo Stars - Rival Racing', 'https://www.crazygames.com/embed/turbo-stars---rival-racing', 'racing'),
new Game('What a Leg', 'https://www.crazygames.com/embed/what-a-leg', 'racing'),
new Game('RCC City Racing', 'https://www.crazygames.com/embed/rcc-city-racing', 'racing'),
new Game('100 Meters Race', 'https://www.crazygames.com/embed/100-meters-race', 'racing'),
new Game('Real Cars Extreme Racing', 'https://www.crazygames.com/embed/real-cars-extreme-racing', 'racing'),
new Game('Drag Racer V2', 'https://www.crazygames.com/embed/drag-racer-v2', 'racing'),
new Game('MotoCross Riders', 'https://www.crazygames.com/embed/motocross-riders', 'racing'),
new Game('Super MX - The Champion', 'https://www.crazygames.com/embed/super-mx-motocross-simulator', 'racing'),
new Game('Crazy for Speed', 'https://www.crazygames.com/embed/crazy-for-speed', 'racing'),
new Game('Racing in City', 'https://www.crazygames.com/embed/racing-in-city', 'racing'),
new Game('Duck Life: Space', 'https://www.crazygames.com/embed/duck-life-space', 'racing'),
new Game('DashCraft.io', 'https://www.crazygames.com/embed/dashcraft-io', 'racing'),
new Game('Real Cars in City', 'https://www.crazygames.com/embed/real-cars-in-city', 'racing'),
new Game('Telekinesis Race 3D', 'https://www.crazygames.com/embed/telekinesis-race-3d', 'racing'),
new Game('Auto Drive', 'https://www.crazygames.com/embed/auto-drive', 'racing'),
new Game('Street Racer 2', 'https://www.crazygames.com/embed/street-racer-2', 'racing'),
new Game('Wheelie Up', 'https://www.crazygames.com/embed/wheelie-up', 'racing'),
new Game('Cyber Cars Punk Racing', 'https://www.crazygames.com/embed/cyber-cars-punk-racing', 'racing'),
new Game('Blocky Traffic Racing', 'https://www.crazygames.com/embed/blocky-highway-racer', 'racing'),
new Game('Super Thief Auto', 'https://www.crazygames.com/embed/super-thief-auto', 'racing'),
new Game('Racing Empire', 'https://www.crazygames.com/embed/racing-empire', 'racing'),
new Game('AstroDud.io', 'https://www.crazygames.com/embed/astrodud-io', 'racing'),
new Game('No Limits: Drag Racing', 'https://www.crazygames.com/embed/no-limits-drag-racing', 'racing'),
new Game('Turbo Crash', 'https://www.crazygames.com/embed/turbo-crash', 'racing'),
new Game('Racing Limits', 'https://www.crazygames.com/embed/racing-limits', 'racing'),
new Game('Rally Racer Dirt', 'https://www.crazygames.com/embed/rally-racer-dirt', 'racing'),
new Game('Super Star Car', 'https://www.crazygames.com/embed/super-star-car', 'racing'),
new Game('Demolition Derby 3', 'https://www.crazygames.com/embed/demolition-derby-3', 'racing'),
new Game('MX Offroad Master', 'https://www.crazygames.com/embed/mx-offroad-master', 'racing'),
new Game('Race Clicker: Tap Tap Game', 'https://www.crazygames.com/embed/race-clicker-tap-tap-game', 'racing'),
new Game('Mr. Racer', 'https://www.crazygames.com/embed/mr-racer---car-racing', 'racing'),
new Game('Death Chase', 'https://www.crazygames.com/embed/death-chase', 'racing'),
new Game('Fall Beans', 'https://www.crazygames.com/embed/fall-beans', 'racing'),
new Game('Super Bike the Champion', 'https://www.crazygames.com/embed/super-bike-the-champion', 'racing'),
new Game('Night City Racing', 'https://www.crazygames.com/embed/night-city-racing', 'racing'),
new Game('Racing Limits', 'https://www.crazygames.com/embed/racing-limits', 'racing'),
new Game('Rally Racer Dirt', 'https://www.crazygames.com/embed/rally-racer-dirt', 'racing'),
new Game('MX Offroad Master', 'https://www.crazygames.com/embed/mx-offroad-master', 'racing'),
new Game('Night City Racing', 'https://www.crazygames.com/embed/night-city-racing', 'racing'),
new Game('Super Star Car', 'https://www.crazygames.com/embed/super-star-car', 'racing'),
new Game('Rolling Balls Sea Race', 'https://www.crazygames.com/embed/roling-balls-sea-race', 'racing'),
new Game('Escape From Prison Multiplayer', 'https://www.crazygames.com/embed/escape-from-prison-multiplayer', 'racing'),
new Game('Super Bike The Champion', 'https://www.crazygames.com/embed/super-bike-the-champion', 'racing'),
new Game('Demolition Derby 3', 'https://www.crazygames.com/embed/demolition-derby-3', 'racing'),
new Game('Crazy Motorcycle', 'https://www.crazygames.com/embed/crazy-motorcycle', 'racing'),
new Game('Racing Limits', 'https://www.crazygames.com/embed/racing-limits', 'racing'),
new Game('Crazy Motorcycle', 'https://www.crazygames.com/embed/crazy-motorcycle', 'racing'),
new Game('Escape From Prison Multiplayer', 'https://www.crazygames.com/embed/escape-from-prison-multiplayer', 'racing'),
new Game('Gun Racing', 'https://www.crazygames.com/embed/gun-racing', 'racing'),
new Game('Mr. Racer - Car Racing', 'https://www.crazygames.com/embed/mr-racer---car-racing', 'racing'),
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
