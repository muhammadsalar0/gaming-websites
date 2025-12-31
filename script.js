// Main Logic (no imports to avoid CORS)
const gameList = window.gameList || [];
if (gameList.length === 0) console.warn("No games found in window.gameList!");

// DOM Elements
const homeView = document.getElementById('home-view');
const gameView = document.getElementById('game-view');
const gamesGrid = document.getElementById('games-grid');
const searchInput = document.getElementById('search-input');
const btnBack = document.getElementById('btn-back');
const activeGameContainer = document.getElementById('active-game-container');
const activeGameTitle = document.getElementById('active-game-title');
const gameInstructions = document.getElementById('game-instructions');
const gameScore = document.getElementById('game-score');

let currentGameInstance = null;

// Initialize
function init() {
    renderGames(gameList);
    setupEventListeners();
}

// Render Game Grid
function renderGames(games) {
    gamesGrid.innerHTML = '';
    games.forEach(game => {
        const card = document.createElement('div');
        card.className = 'game-card';
        card.onclick = () => openGame(game);

        card.innerHTML = `
            <div class="game-thumbnail">
                ${game.image 
                    ? `<img src="${game.image}" alt="${game.title}" style="width:100%; height:100%; object-fit:cover; border-radius:12px;">` 
                    : `<i class="${game.icon || 'fas fa-gamepad'}"></i>`}
            </div>
            <div class="game-title">${game.title}</div>
            <div class="category-badge">${game.category}</div>
        `;
        gamesGrid.appendChild(card);
    });
}

// Navigation
function openGame(game) {
    // Switch View
    homeView.classList.add('hidden');
    gameView.classList.remove('hidden');

    // Setup Game UI
    activeGameTitle.innerText = game.title;
    gameInstructions.innerText = game.instructions || "Have fun!";
    gameScore.innerText = "Score: 0";
    
    // Clear Container
    activeGameContainer.innerHTML = '';

    // Initialize Game Logic
    if (game.init) {
        currentGameInstance = game.init(activeGameContainer, {
            onScore: (score) => { gameScore.innerText = `Score: ${score}`; },
            onGameOver: (finalScore) => { alert(`Game Over! Score: ${finalScore}`); }
        });
        if (currentGameInstance && currentGameInstance.start) {
            currentGameInstance.start();
        }
    }
}

function closeGame() {
    // Stop current game
    if (currentGameInstance && currentGameInstance.stop) {
        currentGameInstance.stop();
    }
    currentGameInstance = null;

    // Switch View
    gameView.classList.add('hidden');
    homeView.classList.remove('hidden');
}

// Event Listeners
function setupEventListeners() {
    btnBack.addEventListener('click', closeGame);

    searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();
        const filtered = gameList.filter(g => 
            g.title.toLowerCase().includes(term) || 
            g.category.toLowerCase().includes(term)
        );
        renderGames(filtered);
    });
}

// Start
init();
