// Game definitions (global to avoid CORS issues)
window.gameList = [
    // --- BATCH 1: Simple UI Games ---
    {
        id: 'tic-tac-toe',
        title: 'Tic Tac Toe',
        category: 'Strategy',
        icon: 'fas fa-times',
        image: '../assets/previews/tic_tac_toe_preview.png',
        instructions: 'Click cells to place X. Get 3 in a row!',
        init: (container, { onScore, onGameOver }) => {
            let board = Array(9).fill(null);
            let currentPlayer = 'X';
            let active = true;

            // UI
            container.innerHTML = `
                <div style="display: grid; grid-template-columns: repeat(3, 100px); gap: 10px;">
                    ${board.map((_, i) => `<div class="cell" data-index="${i}" style="width: 100px; height: 100px; background: rgba(255,255,255,0.1); display: flex; align-items: center; justify-content: center; font-size: 3rem; cursor: pointer; border-radius: 8px;"></div>`).join('')}
                </div>
            `;

            const cells = container.querySelectorAll('.cell');
            
            function checkWin() {
                const wins = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
                for(let w of wins) {
                    const [a,b,c] = w;
                    if(board[a] && board[a] === board[b] && board[a] === board[c]) return board[a];
                }
                return board.includes(null) ? null : 'Draw';
            }

            const handleClick = (e) => {
                if(!active) return;
                const idx = e.target.dataset.index;
                if(board[idx]) return;

                board[idx] = currentPlayer;
                e.target.innerText = currentPlayer;
                e.target.style.color = currentPlayer === 'X' ? '#00f2ff' : '#bd00ff';

                const winner = checkWin();
                if(winner) {
                    active = false;
                    setTimeout(() => onGameOver(winner === 'Draw' ? 'Draw' : `${winner} Wins!`), 100);
                } else {
                    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
                }
            };

            cells.forEach(c => c.addEventListener('click', handleClick));

            return {
                start: () => {},
                stop: () => {}
            };
        }
    },
    {
        id: 'rps',
        title: 'Rock Paper Scissors',
        category: 'Chance',
        icon: 'fas fa-hand-scissors',
        image: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?w=400&q=80',
        instructions: 'Choose your weapon!',
        init: (container, { onScore, onGameOver }) => {
            let score = 0;
            const choices = ['Rock', 'Paper', 'Scissors'];
            
            container.innerHTML = `
                <div style="text-align: center;">
                    <h2 id="rps-result" style="font-size: 2rem; margin-bottom: 2rem; min-height: 3rem;">VS</h2>
                    <div style="display: flex; gap: 2rem;">
                        ${choices.map(c => `<button class="rps-btn" data-choice="${c}" style="padding: 1rem 2rem; font-size: 1.5rem; background: var(--bg-panel); border: 1px solid var(--primary); color: white; border-radius: 12px; cursor: pointer;">${c}</button>`).join('')}
                    </div>
                </div>
            `;

            const resultDisplay = container.querySelector('#rps-result');
            
            const handleChoice = (e) => {
                const player = e.target.dataset.choice;
                const cpu = choices[Math.floor(Math.random() * 3)];
                
                let result = '';
                if(player === cpu) result = "Draw!";
                else if(
                    (player === 'Rock' && cpu === 'Scissors') ||
                    (player === 'Paper' && cpu === 'Rock') ||
                    (player === 'Scissors' && cpu === 'Paper')
                ) {
                    result = "You Win!";
                    score++;
                    onScore(score);
                } else {
                    result = "You Lose!";
                }
                
                resultDisplay.innerText = `${player} vs ${cpu} : ${result}`;
                resultDisplay.style.color = result === "You Win!" ? "#00f2ff" : (result === "Draw!" ? "white" : "#ff0099");
            };

            container.querySelectorAll('.rps-btn').forEach(b => b.addEventListener('click', handleChoice));

            return { start: () => {}, stop: () => {} };
        }
    },
    {
        id: 'guess-number',
        title: 'Guess Number',
        category: 'Puzzle',
        icon: 'fas fa-question',
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&q=80',
        instructions: 'Guess the number between 1 and 100.',
        init: (container, { onGameOver }) => {
            const target = Math.floor(Math.random() * 100) + 1;
            let attempts = 0;

            container.innerHTML = `
                <div style="display: flex; flex-direction: column; gap: 1rem; align-items: center;">
                    <div id="msg" style="font-size: 1.5rem; color: var(--primary);">Start guessing!</div>
                    <input type="number" id="guess-in" style="font-size: 2rem; padding: 0.5rem; width: 150px; text-align: center; border-radius: 12px;">
                    <button id="guess-btn" style="padding: 1rem 3rem; background: var(--secondary); color: white; border: none; border-radius: 8px; font-size: 1.2rem; cursor: pointer;">Guess</button>
                </div>
            `;

            const msg = container.querySelector('#msg');
            const input = container.querySelector('#guess-in');
            const btn = container.querySelector('#guess-btn');

            btn.onclick = () => {
                const val = parseInt(input.value);
                if(!val) return;
                attempts++;
                if(val === target) {
                    msg.innerText = "Correct!";
                    msg.style.color = "#00f2ff";
                    onGameOver(attempts + " attempts");
                } else if(val < target) {
                    msg.innerText = "Too Low!";
                    msg.style.color = "#bd00ff";
                } else {
                    msg.innerText = "Too High!";
                    msg.style.color = "#bd00ff";
                }
                input.value = '';
                input.focus();
            };

            return { start: () => {}, stop: () => {} };
        }
    },
    {
        id: 'math-quiz',
        title: 'Math Quiz',
        category: 'Educational',
        icon: 'fas fa-calculator',
        image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=400&q=80',
        instructions: 'Solve as many as you can!',
        init: (container, { onScore }) => {
            let score = 0;
            let currentAns = 0;

            container.innerHTML = `
                <div style="text-align: center;">
                    <div id="equation" style="font-size: 3rem; margin-bottom: 2rem;"></div>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                        <button class="ans-btn" style="padding: 1rem; font-size: 1.5rem; background: rgba(255,255,255,0.1); border: 1px solid white; color: white; border-radius: 8px; cursor: pointer;"></button>
                        <button class="ans-btn" style="padding: 1rem; font-size: 1.5rem; background: rgba(255,255,255,0.1); border: 1px solid white; color: white; border-radius: 8px; cursor: pointer;"></button>
                        <button class="ans-btn" style="padding: 1rem; font-size: 1.5rem; background: rgba(255,255,255,0.1); border: 1px solid white; color: white; border-radius: 8px; cursor: pointer;"></button>
                        <button class="ans-btn" style="padding: 1rem; font-size: 1.5rem; background: rgba(255,255,255,0.1); border: 1px solid white; color: white; border-radius: 8px; cursor: pointer;"></button>
                    </div>
                </div>
            `;

            const eqDiv = container.querySelector('#equation');
            const btns = container.querySelectorAll('.ans-btn');

            function nextQ() {
                const a = Math.floor(Math.random() * 20);
                const b = Math.floor(Math.random() * 20);
                const isPlus = Math.random() > 0.5;
                currentAns = isPlus ? a + b : a - b;
                eqDiv.innerText = `${a} ${isPlus ? '+' : '-'} ${b} = ?`;

                // Answers
                let options = [currentAns];
                while(options.length < 4) {
                    let r = currentAns + Math.floor(Math.random() * 10) - 5;
                    if(!options.includes(r) && r !== currentAns) options.push(r);
                }
                options.sort(() => Math.random() - 0.5);

                btns.forEach((btn, i) => {
                    btn.innerText = options[i];
                    btn.onclick = () => {
                        if(options[i] === currentAns) {
                            score += 10;
                            onScore(score);
                            nextQ();
                        } else {
                            score -= 5;
                            onScore(score);
                            btn.style.background = 'red';
                            setTimeout(nextQ, 500);
                        }
                    };
                    btn.style.background = 'rgba(255,255,255,0.1)';
                });
            }

            nextQ();
            return { start: () => {}, stop: () => {} };
        }
    },
    {
        id: 'color-match',
        title: 'Color Match',
        category: 'Reflex',
        icon: 'fas fa-palette',
        image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=400&q=80',
        instructions: 'Click MATCH if the text color matches the word!',
        init: (container, { onScore }) => {
            let score = 0;
            let timer;
            
            container.innerHTML = `
                <div style="text-align: center;">
                    <div id="word" style="font-size: 4rem; font-weight: bold; margin-bottom: 3rem;">WORD</div>
                    <div style="display: flex; gap: 2rem; justify-content: center;">
                        <button id="yes" style="padding: 1rem 3rem; background: var(--primary); border: none; border-radius: 8px; font-size: 1.5rem; cursor: pointer;">MATCH</button>
                        <button id="no" style="padding: 1rem 3rem; background: var(--secondary); border: none; border-radius: 8px; font-size: 1.5rem; cursor: pointer;">NO</button>
                    </div>
                </div>
            `;

            const wordDiv = container.querySelector('#word');
            const colors = ['RED', 'BLUE', 'GREEN', 'YELLOW'];
            const styles = ['red', '#00f2ff', '#00ff00', 'yellow'];
            
            let isMatch = false;

            function next() {
                const txtIdx = Math.floor(Math.random() * 4);
                const colIdx = Math.random() > 0.5 ? txtIdx : Math.floor(Math.random() * 4);
                
                wordDiv.innerText = colors[txtIdx];
                wordDiv.style.color = styles[colIdx];
                isMatch = txtIdx === colIdx;
            }

            const check = (choice) => {
                if(choice === isMatch) {
                    score += 10;
                    onScore(score);
                    next();
                } else {
                    score = Math.max(0, score - 10);
                    onScore(score);
                    // Flash red
                    container.style.backgroundColor = 'rgba(255,0,0,0.2)';
                    setTimeout(() => container.style.backgroundColor = 'transparent', 200);
                    next();
                }
            };

            container.querySelector('#yes').onclick = () => check(true);
            container.querySelector('#no').onclick = () => check(false);

            next();
            return { start: () => {}, stop: () => {} };
        }
    },
    // --- BATCH 2: Canvas Arcade Games ---
    {
        id: 'snake',
        title: 'Snake',
        category: 'Arcade',
        icon: 'fas fa-ghost',
        image: '../assets/previews/snake_preview.png',
        instructions: 'Arrows to move. Eat food.',
        init: (container, { onScore, onGameOver }) => {
            container.innerHTML = '<canvas width="600" height="400" style="background:#000; border-radius: 8px;"></canvas>';
            const canvas = container.querySelector('canvas');
            const ctx = canvas.getContext('2d');
            
            let snake = [{x: 10, y: 10}];
            let food = {x: 15, y: 15};
            let dx = 1, dy = 0;
            let score = 0;
            let loopId;
            let speed = 100;
            
            function draw() {
                // Clear
                ctx.fillStyle = '#0a0a12';
                ctx.fillRect(0,0, canvas.width, canvas.height);
                
                // Food
                ctx.fillStyle = '#00f2ff';
                ctx.fillRect(food.x*20, food.y*20, 18, 18);
                
                // Snake
                ctx.fillStyle = '#bd00ff';
                snake.forEach(s => ctx.fillRect(s.x*20, s.y*20, 18, 18));
            }
            
            function update() {
                const head = {x: snake[0].x + dx, y: snake[0].y + dy};
                
                // Collision
                if(head.x < 0 || head.x >= 30 || head.y < 0 || head.y >= 20 || snake.some(s => s.x === head.x && s.y === head.y)) {
                    clearInterval(loopId);
                    onGameOver(score);
                    return;
                }
                
                snake.unshift(head);
                
                if(head.x === food.x && head.y === food.y) {
                    score += 10;
                    onScore(score);
                    food = {x: Math.floor(Math.random()*30), y: Math.floor(Math.random()*20)};
                } else {
                    snake.pop();
                }
                
                draw();
            }
            
            const handleKey = (e) => {
                if(e.key === 'ArrowUp' && dy === 0) { dx=0; dy=-1; }
                if(e.key === 'ArrowDown' && dy === 0) { dx=0; dy=1; }
                if(e.key === 'ArrowLeft' && dx === 0) { dx=-1; dy=0; }
                if(e.key === 'ArrowRight' && dx === 0) { dx=1; dy=0; }
            };
            
            window.addEventListener('keydown', handleKey);
            
            return {
                start: () => { loopId = setInterval(update, speed); },
                stop: () => { clearInterval(loopId); window.removeEventListener('keydown', handleKey); }
            };
        }
    },
    {
        id: 'pong',
        title: 'Pong',
        category: 'Arcade',
        icon: 'fas fa-table-tennis',
        image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=400&q=80',
        instructions: 'Mouse to move paddle.',
        init: (container, { onScore, onGameOver }) => {
            container.innerHTML = '<canvas width="600" height="400" style="background:#000; border-radius: 8px;"></canvas>';
            const canvas = container.querySelector('canvas');
            const ctx = canvas.getContext('2d');
            
            let ball = {x: 300, y: 200, dx: 4, dy: 4};
            let p1 = {y: 150, h: 80};
            let p2 = {y: 150, h: 80}; // AI
            let score = 0;
            let animId;
            
            // Mouse Control
            const movePaddle = (e) => {
                const rect = canvas.getBoundingClientRect();
                p1.y = e.clientY - rect.top - 40;
            };
            canvas.addEventListener('mousemove', movePaddle);
            
            function loop() {
                // Clear
                ctx.fillStyle = 'rgba(0,0,0,0.3)';
                ctx.fillRect(0,0,600,400);
                
                // Net
                ctx.strokeStyle = '#333';
                ctx.setLineDash([10, 10]);
                ctx.beginPath();
                ctx.moveTo(300,0);
                ctx.lineTo(300,400);
                ctx.stroke();
                
                // Ball
                ball.x += ball.dx;
                ball.y += ball.dy;
                
                // Wall Bounce
                if(ball.y < 0 || ball.y > 400) ball.dy *= -1;
                
                // Paddle Bounce
                // Player
                if(ball.x < 20 && ball.y > p1.y && ball.y < p1.y + p1.h) {
                    ball.dx = Math.abs(ball.dx);
                    ball.dx += 0.5;
                    score++;
                    onScore(score);
                }
                
                // AI
                if(ball.x > 580 && ball.y > p2.y && ball.y < p2.y + p2.h) {
                    ball.dx = -Math.abs(ball.dx);
                }
                
                // AI Logic
                if(ball.dx > 0) p2.y += (ball.y - (p2.y + 40)) * 0.1;
                
                // Draw
                ctx.fillStyle = '#00f2ff';
                ctx.fillRect(0, p1.y, 10, p1.h); // Player
                ctx.fillStyle = '#bd00ff';
                ctx.fillRect(590, p2.y, 10, p2.h); // CPU
                ctx.fillStyle = '#fff';
                ctx.beginPath();
                ctx.arc(ball.x, ball.y, 8, 0, Math.PI*2);
                ctx.fill();
                
                // Game Over
                if(ball.x < 0) {
                    onGameOver(score); 
                    return; 
                }
                if(ball.x > 600) { // CPU miss (rare)
                    ball.x = 300; ball.dx = -4; 
                } 
                
                animId = requestAnimationFrame(loop);
            }
            
            return {
                start: () => { loop(); },
                stop: () => { cancelAnimationFrame(animId); canvas.removeEventListener('mousemove', movePaddle); }
            };
        }
    },
    {
        id: 'breakout',
        title: 'Breakout',
        category: 'Arcade',
        icon: 'fas fa-th',
        image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&q=80',
        instructions: 'Break all bricks!',
        init: (container, { onScore, onGameOver }) => {
            container.innerHTML = '<canvas width="600" height="400" style="cursor: none; background:#000; border-radius: 8px;"></canvas>';
            const canvas = container.querySelector('canvas');
            const ctx = canvas.getContext('2d');
            
            let ball = {x: 300, y: 300, dx: 4, dy: -4};
            let paddle = {x: 250, w: 100};
            let bricks = [];
            let score = 0;
            let animId;
            
            // Setup Bricks
            for(let c=0; c<8; c++) {
                for(let r=0; r<5; r++) {
                    bricks.push({x: c*70 + 20, y: r*30 + 30, status: 1});
                }
            }
            
            const mouseMove = (e) => {
                const rect = canvas.getBoundingClientRect();
                paddle.x = e.clientX - rect.left - paddle.w/2;
            };
            canvas.addEventListener('mousemove', mouseMove);
            
            function loop() {
                ctx.fillStyle = '#000';
                ctx.fillRect(0,0,600,400);
                
                // Ball Physics
                ball.x += ball.dx;
                ball.y += ball.dy;
                
                if(ball.x < 0 || ball.x > 600) ball.dx *= -1;
                if(ball.y < 0) ball.dy *= -1;
                
                // Paddle
                if(ball.y > 380 && ball.x > paddle.x && ball.x < paddle.x + paddle.w) {
                    ball.dy = -4;
                }
                
                if(ball.y > 400) { onGameOver(score); return; }
                
                // Bricks
                bricks.forEach(b => {
                    if(b.status === 1) {
                        if(ball.x > b.x && ball.x < b.x+60 && ball.y > b.y && ball.y < b.y+20) {
                            ball.dy *= -1;
                            b.status = 0;
                            score += 10;
                            onScore(score);
                        }
                        ctx.fillStyle = `hsl(${b.x}, 70%, 50%)`;
                        ctx.fillRect(b.x, b.y, 60, 20);
                    }
                });
                
                // Draw Paddle/Ball
                ctx.fillStyle = '#00f2ff';
                ctx.fillRect(paddle.x, 385, paddle.w, 15);
                ctx.beginPath(); ctx.arc(ball.x, ball.y, 8, 0, Math.PI*2); ctx.fill();
                
                animId = requestAnimationFrame(loop);
            }
            
            return {
                start: () => loop(),
                stop: () => { cancelAnimationFrame(animId); canvas.removeEventListener('mousemove', mouseMove); }
            };
        }
    },
    {
        id: 'dodge',
        title: 'Dodge',
        category: 'Action',
        icon: 'fas fa-bolt',
        image: 'https://images.unsplash.com/photo-1534423861386-85a16f5d13fd?w=400&q=80',
        instructions: 'Dodge the falling blocks!',
        init: (container, { onScore, onGameOver }) => {
            container.innerHTML = '<canvas width="600" height="400" style="background:#000; border-radius: 8px;"></canvas>';
            const canvas = container.querySelector('canvas');
            const ctx = canvas.getContext('2d');
            
            let player = {x: 280, w: 40, h: 40};
            let enemies = [];
            let score = 0;
            let animId;
            let frame = 0;
            
            const mouseMove = (e) => {
                const rect = canvas.getBoundingClientRect();
                player.x = e.clientX - rect.left - 20;
            };
            canvas.addEventListener('mousemove', mouseMove);
            
            function loop() {
                frame++;
                ctx.fillStyle = '#0a0a12';
                ctx.fillRect(0,0,600,400);
                
                // Spawn Enemy
                if(frame % 30 === 0) {
                    enemies.push({x: Math.random() * 560, y: -40, s: Math.random()*3 + 3});
                    score++;
                    onScore(score);
                }
                
                // Move/Draw Enemies
                enemies.forEach(e => {
                    e.y += e.s;
                    ctx.fillStyle = '#bd00ff';
                    ctx.fillRect(e.x, e.y, 40, 40);
                    
                    // Collision
                    if(player.x < e.x + 40 && player.x + 40 > e.x && 350 < e.y + 40 && 390 > e.y) {
                        onGameOver(score);
                        enemies = []; // clear to stop loop effectively from calling over
                        return; // This loop frame stops, but we need to ensure cancel happens
                    }
                });
                
                // Cleanup
                enemies = enemies.filter(e => e.y < 450);
                
                // Draw Player
                ctx.fillStyle = '#00f2ff';
                ctx.fillRect(player.x, 350, 40, 40);
                
                animId = requestAnimationFrame(loop);
            }
            
            return {
                start: () => loop(),
                stop: () => { cancelAnimationFrame(animId); canvas.removeEventListener('mousemove', mouseMove); }
            };
        }
    },
    {
        id: 'dino',
        title: 'T-Rex Runner',
        category: 'Arcade',
        icon: 'fas fa-dragon',
        image: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=400&q=80',
        instructions: 'Space to Jump!',
        init: (container, { onScore, onGameOver }) => {
            container.innerHTML = '<canvas width="600" height="400" style="background:#000; border-radius: 8px;"></canvas>';
            const canvas = container.querySelector('canvas');
            const ctx = canvas.getContext('2d');
            
            let dino = {y: 300, dy: 0, jump: false};
            let obstacle = {x: 600, w: 30, h: 50};
            let speed = 6;
            let score = 0;
            let animId;
            
            const jump = (e) => {
                if(e.code === 'Space' && !dino.jump) {
                    dino.dy = -15;
                    dino.jump = true;
                }
            };
            window.addEventListener('keydown', jump);
            
            function loop() {
                ctx.fillStyle = '#0a0a12';
                ctx.fillRect(0,0,600,400);
                
                // Dino Physics
                dino.y += dino.dy;
                if(dino.y < 300) dino.dy += 0.8; // Gravity
                else { 
                    dino.y = 300; 
                    dino.jump = false; 
                    dino.dy = 0; 
                }
                
                // Obstacle
                obstacle.x -= speed;
                if(obstacle.x < -30) {
                    obstacle.x = 600 + Math.random() * 200;
                    score++;
                    speed += 0.2;
                    onScore(score);
                }
                
                // Collision
                if(dino.y + 40 > 350 - obstacle.h && obstacle.x < 60 && obstacle.x + obstacle.w > 40) {
                    onGameOver(score);
                    return;
                }
                
                // Draw Ground
                ctx.fillStyle = '#fff';
                ctx.fillRect(0, 350, 600, 2);
                
                // Draw Dino
                ctx.fillStyle = '#00f2ff';
                ctx.fillRect(40, dino.y, 40, 50);
                
                // Draw Obstacle
                ctx.fillStyle = '#bd00ff';
                ctx.fillRect(obstacle.x, 350 - obstacle.h, obstacle.w, obstacle.h);
                
                animId = requestAnimationFrame(loop);
            }
            
            return {
                start: () => loop(),
                stop: () => { cancelAnimationFrame(animId); window.removeEventListener('keydown', jump); }
            };
        }
    },
    // --- BATCH 3: Click/Memory Games ---
    {
        id: 'memory',
        title: 'Memory Match',
        category: 'Puzzle',
        icon: 'fas fa-brain',
        image: 'https://images.unsplash.com/photo-1454165833767-027eeaf196ce?w=400&q=80',
        instructions: 'Match pairs of icons!',
        init: (container, { onScore, onGameOver }) => {
            const icons = ['🍎','🍎','🍌','🍌','🍇','🍇','🍊','🍊','🍓','🍓','🍉','🍉','🍒','🍒','🍍','🍍'];
            icons.sort(() => Math.random() - 0.5);
            container.innerHTML = `<div style="display: grid; grid-template-columns: repeat(4, 80px); gap: 10px;">${icons.map((icon, i) => `<div class="card" data-icon="${icon}" data-idx="${i}" style="width: 80px; height: 80px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 8px; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 2rem;">❓</div>`).join('')}</div>`;
            let flipped = [];
            let matched = [];
            let score = 0;
            const handleFlip = (e) => {
                const card = e.currentTarget;
                const idx = card.dataset.idx;
                if(flipped.length >= 2 || flipped.some(f => f.dataset.idx === idx) || matched.includes(idx)) return;
                card.innerText = card.dataset.icon;
                card.style.background = 'rgba(255,255,255,0.2)';
                flipped.push(card);
                if(flipped.length === 2) {
                    if(flipped[0].dataset.icon === flipped[1].dataset.icon) {
                        matched.push(flipped[0].dataset.idx, flipped[1].dataset.idx);
                        flipped = [];
                        score += 10;
                        onScore(score);
                        if(matched.length === icons.length) setTimeout(() => onGameOver(score), 500);
                    } else {
                        setTimeout(() => {
                            flipped.forEach(c => { c.innerText = '❓'; c.style.background = 'rgba(255,255,255,0.05)'; });
                            flipped = [];
                        }, 1000);
                    }
                }
            };
            container.querySelectorAll('.card').forEach(c => c.addEventListener('click', handleFlip));
            return { start: () => {}, stop: () => {} };
        }
    },
    {
        id: 'whack',
        title: 'Whack-a-Mole',
        category: 'Action',
        icon: 'fas fa-hammer',
        image: 'https://images.unsplash.com/photo-1551103782-8956973ee625?w=400&q=80',
        instructions: 'Click the Moles!',
        init: (container, { onScore, onGameOver }) => {
            container.innerHTML = `<div style="display: grid; grid-template-columns: repeat(3, 100px); gap: 20px;">${Array(9).fill(0).map((_, i) => `<div class="hole" style="width: 100px; height: 100px; background: #333; border-radius: 50%; overflow: hidden; position: relative;"></div>`).join('')}</div>`;
            let score = 0; let timeUp = false; let moleTimer;
            function showMole() {
                if(timeUp) return;
                const holes = container.querySelectorAll('.hole');
                holes.forEach(h => h.innerHTML = '');
                const idx = Math.floor(Math.random() * 9);
                const mole = document.createElement('div');
                mole.style.cssText = 'width:80px; height:80px; background:#bd00ff; border-radius:50%; margin:10px auto; cursor:pointer;';
                mole.onclick = () => { score++; onScore(score); mole.style.background = '#00f2ff'; setTimeout(showMole, 200); };
                holes[idx].appendChild(mole);
                moleTimer = setTimeout(showMole, Math.random() * 500 + 400);
            }
            return {
                start: () => { showMole(); setTimeout(() => { timeUp = true; onGameOver(score); }, 30000); },
                stop: () => { timeUp = true; clearTimeout(moleTimer); }
            };
        }
    },
    {
        id: 'clicker',
        title: 'Cookie Clicker',
        category: 'Idle',
        icon: 'fas fa-cookie',
        instructions: 'Click fast!',
        init: (container, { onScore }) => {
            let score = 0;
            container.innerHTML = `<div style="text-align: center;"><button id="cookie" style="font-size: 5rem; background: none; border: none; cursor: pointer; transition: transform 0.1s;">🍪</button><div style="margin-top: 2rem; color: #a0a0ba;">CPS: <span id="cps">0</span></div></div>`;
            const btn = container.querySelector('#cookie');
            const cpsDisplay = container.querySelector('#cps');
            let clicks = [];
            btn.onclick = () => { score++; onScore(score); clicks.push(Date.now()); };
            const interval = setInterval(() => {
                const now = Date.now();
                clicks = clicks.filter(t => now - t < 1000);
                cpsDisplay.innerText = clicks.length;
            }, 100);
            return { start: () => {}, stop: () => clearInterval(interval) };
        }
    },
    {
        id: 'reflex',
        title: 'Reflex Tester',
        category: 'Action',
        icon: 'fas fa-stopwatch',
        instructions: 'Wait for GREEN, then Click!',
        init: (container, { onGameOver }) => {
            container.innerHTML = `<div id="box" style="width: 300px; height: 300px; background: #bd00ff; display: flex; align-items: center; justify-content: center; font-size: 2rem; border-radius: 16px; cursor: pointer;">WAIT</div>`;
            const box = container.querySelector('#box');
            let startTime, waiting = true, timeout;
            const start = () => {
                timeout = setTimeout(() => { box.style.background = '#00ff00'; box.innerText = 'CLICK!'; startTime = Date.now(); waiting = false; }, Math.random() * 2000 + 1000);
            };
            box.onclick = () => {
                if(waiting) { box.innerText = 'Too Early!'; box.style.background = 'red'; clearTimeout(timeout); setTimeout(() => { box.style.background = '#bd00ff'; box.innerText = 'WAIT'; waiting = true; start(); }, 1000); }
                else { const time = Date.now() - startTime; onGameOver(`${time} ms`); }
            };
            return { start: () => start(), stop: () => clearTimeout(timeout) };
        }
    },
    {
        id: 'simon',
        title: 'Simon Says',
        category: 'Memory',
        icon: 'fas fa-volume-up',
        instructions: 'Repeat the pattern!',
        init: (container, { onScore, onGameOver }) => {
            const colors = ['red', 'green', 'blue', 'yellow'];
            let sequence = [], playerIdx = 0, score = 0, active = false;
            container.innerHTML = `<div style="display: grid; grid-template-columns: 100px 100px; gap: 10px;">${colors.map(c => `<div class="pad" data-col="${c}" style="height:100px; background:rgba(255,255,255,0.1); border-radius:8px; cursor:pointer;"></div>`).join('')}</div>`;
            const pads = container.querySelectorAll('.pad');
            function flash(color) {
                const pad = Array.from(pads).find(p => p.dataset.col === color);
                pad.style.background = color;
                setTimeout(() => pad.style.background = 'rgba(255,255,255,0.1)', 300);
            }
            function nextRound() {
                playerIdx = 0; sequence.push(colors[Math.floor(Math.random() * 4)]); active = false;
                let i = 0;
                const interval = setInterval(() => { flash(sequence[i]); i++; if(i >= sequence.length) { clearInterval(interval); active = true; } }, 600);
            }
            pads.forEach(p => p.onclick = () => {
                if(!active) return;
                const col = p.dataset.col; flash(col);
                if(col === sequence[playerIdx]) {
                    playerIdx++;
                    if(playerIdx >= sequence.length) { score++; onScore(score); setTimeout(nextRound, 1000); }
                } else { onGameOver(score); }
            });
            return { start: () => nextRound(), stop: () => {} };
        }
    },
    // --- BATCH 4: Puzzle/Misc Games ---
    {
        id: 'math-master',
        title: 'Math Master',
        category: 'Educational',
        icon: 'fas fa-brain',
        image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=400&q=80',
        instructions: 'Solve the equation!',
        init: (container, { onScore }) => {
            let score = 0;
            const next = () => {
                const a = Math.floor(Math.random()*15), b = Math.floor(Math.random()*15);
                const isAdd = Math.random() > 0.5;
                const ans = isAdd ? a+b : a*b;
                container.innerHTML = `<div style="text-align:center;"><div style="font-size:3rem; margin-bottom:2rem;">${a} ${isAdd?'+':'*'} ${b} = ?</div><input type="number" id="ans" style="font-size:2rem; width:100px; text-align:center;"><button id="chk" style="display:block; margin:1rem auto; padding:1rem 2rem;">SUBMIT</button></div>`;
                const input = container.querySelector('#ans');
                container.querySelector('#chk').onclick = () => {
                    if(parseInt(input.value) === ans) { score += 10; onScore(score); next(); }
                    else { next(); }
                };
            };
            return { start: () => next(), stop: () => {} };
        }
    },
    {
        id: 'balloon',
        title: 'Balloon Pop',
        category: 'Action',
        icon: 'fas fa-cloud',
        image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&q=80',
        instructions: 'Pop the balloons!',
        init: (container, { onScore }) => {
            let score = 0, timer;
            container.innerHTML = `<div id="sky" style="width:100%; height:100%; position:relative; overflow:hidden;"></div>`;
            const sky = container.querySelector('#sky');
            function spawn() {
                const b = document.createElement('div');
                b.style.cssText = `position:absolute; width:40px; height:50px; background:hsl(${Math.random()*360},70%,50%); border-radius:50%; bottom:-50px; left:${Math.random()*90}%; cursor:pointer;`;
                b.onclick = () => { score++; onScore(score); b.remove(); };
                sky.appendChild(b);
                let pos = -50;
                const move = setInterval(() => { pos += 2; b.style.bottom = pos+'px'; if(pos > 400) { clearInterval(move); b.remove(); } }, 20);
            }
            return { start: () => { timer = setInterval(spawn, 1000); }, stop: () => clearInterval(timer) };
        }
    },
    {
        id: 'typer',
        title: 'Typo Master',
        category: 'Educational',
        icon: 'fas fa-keyboard',
        image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&q=80',
        instructions: 'Type the words!',
        init: (container, { onScore }) => {
            const words = ['GAMES', 'TURBO', 'RETROCADE', 'LEVEL', 'POWER', 'ARCADE', 'SCORE'];
            let score = 0;
            const next = () => {
                const w = words[Math.floor(Math.random()*words.length)];
                container.innerHTML = `<div style="text-align:center;"><div style="font-size:3rem; color:cyan;">${w}</div><input type="text" id="tin" style="font-size:2rem; width:200px; text-align:center; margin-top:1rem;"></div>`;
                const input = container.querySelector('#tin'); input.focus();
                input.oninput = () => { if(input.value.toUpperCase() === w) { score += 10; onScore(score); next(); } };
            };
            return { start: () => next(), stop: () => {} };
        }
    },
    {
        id: 'coin',
        title: 'Coin Collector',
        category: 'Arcade',
        icon: 'fas fa-coins',
        image: 'https://images.unsplash.com/photo-1621504450181-5d356f63d3ee?w=400&q=80',
        instructions: 'Move mouse to collect!',
        init: (container, { onScore }) => {
            container.innerHTML = `<canvas width="600" height="400" style="background:#111; border-radius:8px;"></canvas>`;
            const canvas = container.querySelector('canvas'), ctx = canvas.getContext('2d');
            let p = {x:300, y:200}, c = {x:100, y:100}, score = 0, aid;
            canvas.onmousemove = (e) => { const r = canvas.getBoundingClientRect(); p.x = e.clientX-r.left; p.y = e.clientY-r.top; };
            function loop() {
                ctx.fillStyle = '#111'; ctx.fillRect(0,0,600,400);
                if(Math.hypot(p.x-c.x, p.y-c.y) < 30) { score++; onScore(score); c = {x:Math.random()*580+10, y:Math.random()*380+10}; }
                ctx.fillStyle = 'yellow'; ctx.beginPath(); ctx.arc(c.x, c.y, 10, 0, 7); ctx.fill();
                ctx.fillStyle = 'cyan'; ctx.beginPath(); ctx.arc(p.x, p.y, 15, 0, 7); ctx.fill();
                aid = requestAnimationFrame(loop);
            }
            return { start: () => loop(), stop: () => cancelAnimationFrame(aid) };
        }
    },
    {
        id: 'dodger-2',
        title: 'Gravity Fall',
        category: 'Action',
        icon: 'fas fa-arrow-down',
        image: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=400&q=80',
        instructions: 'Stay on the screen!',
        init: (container, { onScore, onGameOver }) => {
            container.innerHTML = `<canvas width="600" height="400" style="background:#000; border-radius:8px;"></canvas>`;
            const canvas = container.querySelector('canvas'), ctx = canvas.getContext('2d');
            let py = 200, score = 0, aid, dy = 0;
            window.onkeydown = (e) => { if(e.code==='Space') dy = -8; };
            function loop() {
                ctx.fillStyle = '#000'; ctx.fillRect(0,0,600,400);
                dy += 0.4; py += dy;
                if(py < 0 || py > 400) { onGameOver(score); return; }
                score++; onScore(Math.floor(score/10));
                ctx.fillStyle = '#00f2ff'; ctx.fillRect(280, py, 40, 40);
                aid = requestAnimationFrame(loop);
            }
            return { start: () => loop(), stop: () => { cancelAnimationFrame(aid); window.onkeydown=null; } };
        }
    },
    {
        id: 'neon-wave',
        title: 'Neon Wave',
        category: 'Arcade',
        icon: 'fas fa-wave-square',
        image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=400&q=80',
        instructions: 'Hold Space/Click to go up, Release to go down!',
        init: (container, { onScore, onGameOver }) => {
            container.innerHTML = `<canvas width="600" height="400" style="background:#050510; border-radius:8px;"></canvas>`;
            const canvas = container.querySelector('canvas'), ctx = canvas.getContext('2d');
            
            let py = 200, dy = 3, score = 0, aid, frame = 0;
            let obstacles = [];
            let clicking = false;
            
            const handleDown = () => clicking = true;
            const handleUp = () => clicking = false;
            const handleKey = (e) => { if(e.code === 'Space') clicking = true; };
            const handleKeyUp = (e) => { if(e.code === 'Space') clicking = false; };

            canvas.addEventListener('mousedown', handleDown);
            window.addEventListener('mouseup', handleUp);
            window.addEventListener('keydown', handleKey);
            window.addEventListener('keyup', handleKeyUp);

            function loop() {
                frame++;
                ctx.fillStyle = '#050510'; ctx.fillRect(0,0,600,400);
                
                // Player movement
                dy = clicking ? -4 : 4;
                py += dy;
                
                // Bounds
                if(py < 0 || py > 400) { gameStop(); onGameOver(Math.floor(score/10)); return; }
                
                // Spawn Obstacles (Spikes)
                if(frame % 40 === 0) {
                    const top = Math.random() < 0.5;
                    obstacles.push({x: 600, h: 50 + Math.random()*100, top: top});
                }
                
                // Draw/Update Obstacles
                ctx.fillStyle = '#ff00ff';
                obstacles.forEach((o, i) => {
                    o.x -= 5;
                    ctx.beginPath();
                    if(o.top) {
                        ctx.moveTo(o.x, 0); ctx.lineTo(o.x + 30, 0); ctx.lineTo(o.x + 15, o.h);
                    } else {
                        ctx.moveTo(o.x, 400); ctx.lineTo(o.x + 30, 400); ctx.lineTo(o.x + 15, 400 - o.h);
                    }
                    ctx.fill();

                    // Collision (Simplified)
                    const px = 50, pw = 20, ph = 20;
                    if(px + pw > o.x && px < o.x + 30) {
                        if(o.top && py < o.h) { gameStop(); onGameOver(Math.floor(score/10)); return; }
                        if(!o.top && py + ph > 400 - o.h) { gameStop(); onGameOver(Math.floor(score/10)); return; }
                    }
                });
                
                obstacles = obstacles.filter(o => o.x > -50);
                
                // Draw Player (Triangle)
                ctx.fillStyle = '#00f2ff';
                ctx.beginPath();
                ctx.moveTo(50, py); ctx.lineTo(70, py + 10); ctx.lineTo(50, py + 20);
                ctx.fill();
                
                score++;
                onScore(Math.floor(score/10));
                aid = requestAnimationFrame(loop);
            }

            function gameStop() {
                cancelAnimationFrame(aid);
                canvas.removeEventListener('mousedown', handleDown);
                window.removeEventListener('mouseup', handleUp);
                window.removeEventListener('keydown', handleKey);
                window.removeEventListener('keyup', handleKeyUp);
            }

            return { start: () => loop(), stop: () => gameStop() };
        }
    },
    {
        id: 'life-sim',
        title: 'Cellular Life',
        category: 'Simulation',
        icon: 'fas fa-microscope',
        image: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=400&q=80',
        instructions: 'Click to spawn life. Space to Toggle Run/Pause.',
        init: (container, { onScore }) => {
            container.innerHTML = '<canvas width="600" height="400" style="background:#000; cursor:crosshair;"></canvas>';
            const canvas = container.querySelector('canvas'), ctx = canvas.getContext('2d');
            const cols = 60, rows = 40, size = 10;
            let grid = Array(cols).fill(0).map(() => Array(rows).fill(0));
            let running = false;
            
            const draw = () => {
                ctx.fillStyle = '#0a0a12'; ctx.fillRect(0,0,600,400);
                ctx.fillStyle = '#00f2ff';
                for(let x=0; x<cols; x++) for(let y=0; y<rows; y++) if(grid[x][y]) ctx.fillRect(x*size, y*size, size-1, size-1);
            };

            const step = () => {
                if(!running) return;
                let next = grid.map(arr => [...arr]);
                for(let x=0; x<cols; x++) {
                    for(let y=0; y<rows; y++) {
                        let neighbors = 0;
                        for(let i=-1; i<2; i++) for(let j=-1; j<2; j++) {
                            if(i===0 && j===0) continue;
                            const nx = (x+i+cols)%cols, ny = (y+j+rows)%rows;
                            neighbors += grid[nx][ny];
                        }
                        if(grid[x][y] && (neighbors < 2 || neighbors > 3)) next[x][y] = 0;
                        else if(!grid[x][y] && neighbors === 3) next[x][y] = 1;
                    }
                }
                grid = next; draw();
            };

            const toggle = (e) => { if(e.code === 'Space') running = !running; };
            const click = (e) => {
                const r = canvas.getBoundingClientRect();
                const x = Math.floor((e.clientX-r.left)/size), y = Math.floor((e.clientY-r.top)/size);
                if(x>=0 && x<cols && y>=0 && y<rows) { grid[x][y] = grid[x][y] ? 0 : 1; draw(); }
            };

            canvas.addEventListener('mousedown', click);
            window.addEventListener('keydown', toggle);
            const interval = setInterval(step, 100);
            draw();

            return { start: () => {}, stop: () => { clearInterval(interval); window.removeEventListener('keydown', toggle); } };
        }
    },
    {
        id: 'traffic-sim',
        title: 'Traffic Control',
        category: 'Simulation',
        icon: 'fas fa-traffic-light',
        image: 'https://images.unsplash.com/photo-1545147980-c9d2c20842db?w=400&q=80',
        instructions: 'Click lanes to toggle lights. Prevent crashes!',
        init: (container, { onScore, onGameOver }) => {
            container.innerHTML = '<canvas width="600" height="400" style="background:#222;"></canvas>';
            const canvas = container.querySelector('canvas'), ctx = canvas.getContext('2d');
            let cars = [], lights = [true, true], score = 0, aid, frame = 0;

            const drawRoad = () => {
                ctx.fillStyle = '#333'; ctx.fillRect(250, 0, 100, 400); ctx.fillRect(0, 150, 600, 100);
                ctx.strokeStyle = '#fff'; ctx.setLineDash([10,10]);
                ctx.beginPath(); ctx.moveTo(300,0); ctx.lineTo(300,400); ctx.moveTo(0,200); ctx.lineTo(600,200); ctx.stroke();
                // Lights
                ctx.fillStyle = lights[0] ? '#00ff00' : '#ff0000'; ctx.fillRect(230, 130, 20, 20); // Vert
                ctx.fillStyle = lights[1] ? '#00ff00' : '#ff0000'; ctx.fillRect(350, 250, 20, 20); // Horiz
            };

            const loop = (now) => {
                frame++;
                ctx.fillStyle = '#222'; ctx.fillRect(0,0,600,400); drawRoad();
                if(frame % 60 === 0) {
                    const dir = Math.random() < 0.5;
                    cars.push({ x: dir ? -30 : 275, y: dir ? 175 : -30, vx: dir ? 3 : 0, vy: dir ? 0 : 3, w: 30, h: 20 });
                }
                cars.forEach((c, i) => {
                    const stopVert = !lights[0] && c.vy > 0 && c.y < 120 && c.y > 100;
                    const stopHoriz = !lights[1] && c.vx > 0 && c.x < 220 && c.x > 200;
                    if(!stopVert && !stopHoriz) { c.x += c.vx; c.y += c.vy; }
                    ctx.fillStyle = '#bd00ff'; ctx.fillRect(c.x, c.y, c.vx?30:20, c.vx?20:30);
                    // Collision
                    cars.forEach((c2, j) => {
                        if(i !== j && Math.abs(c.x-c2.x) < 25 && Math.abs(c.y-c2.y) < 25) { 
                            cancelAnimationFrame(aid); onGameOver(score); 
                        }
                    });
                });
                cars = cars.filter(c => c.x < 650 && c.y < 450);
                score++; onScore(Math.floor(score/10));
                aid = requestAnimationFrame(loop);
            };

            const toggle = (e) => {
                const r = canvas.getBoundingClientRect();
                const x = e.clientX-r.left, y = e.clientY-r.top;
                if(x > 200 && x < 400) lights[0] = !lights[0];
                else lights[1] = !lights[1];
            };
            canvas.addEventListener('mousedown', toggle);
            return { start: () => loop(), stop: () => { cancelAnimationFrame(aid); canvas.removeEventListener('mousedown', toggle); } };
        }
    },
    {
        id: 'neon-defender',
        title: 'Neon Defender',
        category: 'Strategy',
        icon: 'fas fa-shield-alt',
        image: 'https://images.unsplash.com/photo-1614850715649-0d175609ee33?w=400&q=80',
        instructions: 'Click to place Turrets ($50). Defend the base!',
        init: (container, { onScore, onGameOver }) => {
            container.innerHTML = '<canvas width="600" height="400" style="background:#050510;"></canvas>';
            const canvas = container.querySelector('canvas'), ctx = canvas.getContext('2d');
            let turrets = [], enemies = [], bullets = [], cash = 200, hp = 10, score = 0, aid, frame = 0;

            const loop = () => {
                frame++;
                ctx.fillStyle = '#050510'; ctx.fillRect(0,0,600,400);
                // Base
                ctx.fillStyle = '#00f2ff'; ctx.fillRect(580, 0, 20, 400);
                
                if(frame % 100 === 0) enemies.push({ x: -20, y: Math.random()*360+20, hp: 3, s: 1 + score/2000 });
                
                enemies.forEach((e, i) => {
                    e.x += e.s; ctx.fillStyle = '#ff00ff'; ctx.beginPath(); ctx.arc(e.x, e.y, 10, 0, 7); ctx.fill();
                    if(e.x > 580) { hp--; enemies.splice(i, 1); if(hp<=0) { cancelAnimationFrame(aid); onGameOver(score); } }
                });

                turrets.forEach(t => {
                    ctx.fillStyle = '#fff'; ctx.fillRect(t.x-10, t.y-10, 20, 20);
                    if(frame % 30 === 0) {
                        const target = enemies.find(e => Math.hypot(e.x-t.x, e.y-t.y) < 150);
                        if(target) bullets.push({ x: t.x, y: t.y, tx: target.x, ty: target.y, s: 5 });
                    }
                });

                bullets.forEach((b, i) => {
                    const angle = Math.atan2(b.ty-b.y, b.tx-b.x);
                    b.x += Math.cos(angle)*b.s; b.y += Math.sin(angle)*b.s;
                    ctx.fillStyle = '#00f2ff'; ctx.fillRect(b.x-2, b.y-2, 4, 4);
                    enemies.forEach((e, j) => {
                        if(Math.hypot(b.x-e.x, b.y-e.y) < 15) {
                            e.hp--; bullets.splice(i, 1);
                            if(e.hp<=0) { enemies.splice(j, 1); cash += 10; score += 50; onScore(score); }
                        }
                    });
                });

                ctx.fillStyle = '#fff'; ctx.fillText(`Cash: $${cash}  HP: ${hp}`, 10, 20);
                aid = requestAnimationFrame(loop);
            };

            canvas.onclick = (e) => {
                if(cash >= 50) {
                    const r = canvas.getBoundingClientRect();
                    turrets.push({ x: e.clientX-r.left, y: e.clientY-r.top });
                    cash -= 50;
                }
            };

            return { start: () => loop(), stop: () => cancelAnimationFrame(aid) };
        }
    },
    {
        id: 'star-dust',
        title: 'Star Dust',
        category: 'Arcade',
        icon: 'fas fa-rocket',
        image: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=400&q=80',
        instructions: 'Mouse to move and shoot blast!',
        init: (container, { onScore, onGameOver }) => {
            container.innerHTML = '<canvas width="600" height="400" style="background:#000;"></canvas>';
            const canvas = container.querySelector('canvas'), ctx = canvas.getContext('2d');
            let p = { x: 300, y: 350 }, bullets = [], enemies = [], score = 0, aid, frame = 0;

            canvas.onmousemove = (e) => { const r = canvas.getBoundingClientRect(); p.x = e.clientX-r.left; p.y = e.clientY-r.top; };

            const loop = () => {
                frame++;
                ctx.fillStyle = 'rgba(0,0,0,0.2)'; ctx.fillRect(0,0,600,400);
                // Player
                ctx.fillStyle = '#00f2ff'; ctx.beginPath(); ctx.moveTo(p.x, p.y-15); ctx.lineTo(p.x-10, p.y+10); ctx.lineTo(p.x+10, p.y+10); ctx.fill();
                
                if(frame % 5 === 0) bullets.push({ x: p.x, y: p.y-15 });
                if(frame % 20 === 0) enemies.push({ x: Math.random()*580+10, y: -20, s: 2 + score/1000 });

                bullets.forEach((b, i) => {
                    b.y -= 7; ctx.fillStyle = '#fff'; ctx.fillRect(b.x-1, b.y, 2, 10);
                    if(b.y < 0) bullets.splice(i, 1);
                });

                enemies.forEach((e, i) => {
                    e.y += e.s; ctx.fillStyle = '#ff00ff'; ctx.fillRect(e.x-10, e.y-10, 20, 20);
                    if(e.y > 420) enemies.splice(i, 1);
                    if(Math.hypot(e.x-p.x, e.y-p.y) < 20) { cancelAnimationFrame(aid); onGameOver(score); }
                    bullets.forEach((b, j) => {
                        if(Math.abs(e.x-b.x) < 15 && Math.abs(e.y-b.y) < 15) {
                            enemies.splice(i, 1); bullets.splice(j, 1); score += 10; onScore(score);
                        }
                    });
                });
                
                aid = requestAnimationFrame(loop);
            };

            return { start: () => loop(), stop: () => cancelAnimationFrame(aid) };
        }
    },
    {
        id: 'neon-flap',
        title: 'Neon Flap',
        category: 'Arcade',
        icon: 'fas fa-feather',
        image: 'https://images.unsplash.com/photo-1627163439134-7a8c47ee8020?w=400&q=80',
        instructions: 'Space to Flap. Avoid the neon pillars!',
        init: (container, { onScore, onGameOver }) => {
            container.innerHTML = '<canvas width="600" height="400" style="background:#050510;"></canvas>';
            const canvas = container.querySelector('canvas'), ctx = canvas.getContext('2d');
            let py = 200, vy = 0, pipes = [], score = 0, aid, frame = 0;
            const loop = () => {
                frame++; ctx.fillStyle = '#050510'; ctx.fillRect(0,0,600,400);
                if(frame % 90 === 0) pipes.push({ x: 600, y: Math.random()*200+50 });
                vy += 0.4; py += vy;
                if(py < 0 || py > 400) { cancelAnimationFrame(aid); onGameOver(score); return; }
                pipes.forEach((p, i) => {
                    p.x -= 3; ctx.fillStyle = '#00f2ff'; ctx.fillRect(p.x, 0, 50, p.y); ctx.fillRect(p.x, p.y+150, 50, 400);
                    if(p.x === 51) { score++; onScore(score); }
                    if(50 > p.x && 50 < p.x+50 && (py < p.y || py > p.y+150)) { cancelAnimationFrame(aid); onGameOver(score); }
                });
                pipes = pipes.filter(p => p.x > -50);
                ctx.fillStyle = '#bd00ff'; ctx.fillRect(50, py, 20, 20);
                aid = requestAnimationFrame(loop);
            };
            window.addEventListener('keydown', (e) => { if(e.code === 'Space') vy = -7; });
            return { start: () => loop(), stop: () => cancelAnimationFrame(aid) };
        }
    },
    {
        id: 'void-asteroids',
        title: 'Void Asteroids',
        category: 'Arcade',
        icon: 'fas fa-meteor',
        image: 'https://images.unsplash.com/photo-1614728263952-84ea256f9679?w=400&q=80',
        instructions: 'Arrows to move, Space to Fire.',
        init: (container, { onScore, onGameOver }) => {
            container.innerHTML = '<canvas width="600" height="400" style="background:#000;"></canvas>';
            const canvas = container.querySelector('canvas'), ctx = canvas.getContext('2d');
            let ship = { x: 300, y: 200, r: 0, vx: 0, vy: 0 }, asteroids = [], bullets = [], aid, score = 0;
            for(let i=0; i<5; i++) asteroids.push({ x: Math.random()*600, y: Math.random()*400, vx: Math.random()-0.5, vy: Math.random()-0.5, s: 30 });
            const keys = {}; window.onkeydown = e => keys[e.code] = true; window.onkeyup = e => keys[e.code] = false;
            const loop = () => {
                ctx.fillStyle = '#000'; ctx.fillRect(0,0,600,400);
                if(keys['ArrowLeft']) ship.r -= 0.1; if(keys['ArrowRight']) ship.r += 0.1;
                if(keys['Space'] && bullets.length < 10) bullets.push({ x: ship.x, y: ship.y, vx: Math.cos(ship.r)*5, vy: Math.sin(ship.r)*5 });
                ship.x = (ship.x + ship.vx + 600)%600; ship.y = (ship.y + ship.vy + 400)%400;
                asteroids.forEach((a, i) => {
                    a.x = (a.x + a.vx + 600)%600; a.y = (a.y + a.vy + 400)%400;
                    ctx.strokeStyle = '#fff'; ctx.strokeRect(a.x-a.s/2, a.y-a.s/2, a.s, a.s);
                    if(Math.hypot(ship.x-a.x, ship.y-a.y) < a.s) { cancelAnimationFrame(aid); onGameOver(score); }
                });
                bullets.forEach((b, i) => {
                    b.x += b.vx; b.y += b.vy; ctx.fillStyle = '#fff'; ctx.fillRect(b.x, b.y, 2, 2);
                    asteroids.forEach((a, j) => {
                        if(Math.hypot(b.x-a.x, b.y-a.y) < a.s) { asteroids.splice(j,1); bullets.splice(i,1); score += 100; onScore(score); }
                    });
                });
                ctx.save(); ctx.translate(ship.x, ship.y); ctx.rotate(ship.r); ctx.strokeStyle = '#00f2ff'; ctx.strokeRect(-10, -10, 20, 20); ctx.restore();
                aid = requestAnimationFrame(loop);
            };
            return { start: () => loop(), stop: () => { cancelAnimationFrame(aid); window.onkeydown=null; window.onkeyup=null; } };
        }
    },
    {
        id: 'mine-sweeper',
        title: 'Minesweeper',
        category: 'Puzzle',
        icon: 'fas fa-bomb',
        image: 'https://images.unsplash.com/photo-1605152276897-4f618f831968?w=400&q=80',
        instructions: 'Click to reveal, Alt+Click to Flag.',
        init: (container, { onGameOver }) => {
            const size = 10, mines = 15;
            let board = Array(size*size).fill(0).map((_, i) => ({ mine: Math.random() < 0.15, revealed: false, flagged: false }));
            container.innerHTML = `<div style="display:grid; grid-template-columns:repeat(${size}, 30px); gap:2px;">${board.map((_, i) => `<div class="m" data-idx="${i}" style="width:30px; height:30px; background:#444; display:flex; align-items:center; justify-content:center; cursor:pointer; font-size:0.8rem;"></div>`).join('')}</div>`;
            const ms = container.querySelectorAll('.m');
            const reveal = (idx) => {
                if(board[idx].revealed) return;
                board[idx].revealed = true;
                if(board[idx].mine) { ms[idx].innerText = '💣'; onGameOver('Exploded!'); return; }
                const neighbors = [idx-11, idx-10, idx-9, idx-1, idx+1, idx+9, idx+10, idx+11].filter(n => n>=0 && n<size*size && Math.abs(n%size - idx%size) <= 1);
                const count = neighbors.filter(n => board[n].mine).length;
                ms[idx].innerText = count || ''; ms[idx].style.background = '#888';
                if(count === 0) neighbors.forEach(reveal);
            };
            ms.forEach((m, i) => m.onclick = (e) => {
                if(e.altKey) { board[i].flagged = !board[i].flagged; m.innerText = board[i].flagged ? '🚩' : ''; }
                else reveal(i);
            });
            return { start: () => {}, stop: () => {} };
        }
    },
    {
        id: 'pattern-match',
        title: 'Pattern Repeat',
        category: 'Memory',
        icon: 'fas fa-th-large',
        image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&q=80',
        instructions: 'Watch the pattern and repeat it!',
        init: (container, { onScore, onGameOver }) => {
            let sequence = [], playerSeq = [], active = false;
            container.innerHTML = `<div style="display:grid; grid-template-columns:repeat(3, 80px); gap:10px;">${Array(9).fill(0).map((_, i) => `<div class="p" data-idx="${i}" style="width:80px; height:80px; background:rgba(255,255,255,0.1); border-radius:8px; cursor:pointer;"></div>`).join('')}</div>`;
            const ps = container.querySelectorAll('.p');
            const flash = (idx) => { ps[idx].style.background = '#00f2ff'; setTimeout(() => ps[idx].style.background = 'rgba(255,255,255,0.1)', 400); };
            const nextRound = () => {
                sequence.push(Math.floor(Math.random()*9)); active = false; playerSeq = [];
                let i = 0; const interval = setInterval(() => { flash(sequence[i]); i++; if(i>=sequence.length) { clearInterval(interval); active = true; } }, 600);
            };
            ps.forEach((p, i) => p.onclick = () => {
                if(!active) return; flash(i); playerSeq.push(i);
                if(playerSeq[playerSeq.length-1] !== sequence[playerSeq.length-1]) onGameOver(sequence.length-1);
                else if(playerSeq.length === sequence.length) { onScore(sequence.length*10); setTimeout(nextRound, 1000); }
            });
            return { start: () => nextRound(), stop: () => {} };
        }
    },
    {
        id: 'pixel-climber',
        title: 'Pixel Climber',
        category: 'Action',
        icon: 'fas fa-mountain',
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&q=80',
        instructions: 'Arrows to move, Space to Jump. Climb high!',
        init: (container, { onScore, onGameOver }) => {
            container.innerHTML = '<canvas width="600" height="400" style="background:#111;"></canvas>';
            const canvas = container.querySelector('canvas'), ctx = canvas.getContext('2d');
            let py = 350, px = 300, vy = 0, platforms = [], score = 0, aid;
            for(let i=0; i<8; i++) platforms.push({ x: Math.random()*500, y: 400 - i*60, w: 100 });
            const keys = {}; 
            const handleDown = e => keys[e.code] = true;
            const handleUp = e => keys[e.code] = false;
            window.addEventListener('keydown', handleDown); 
            window.addEventListener('keyup', handleUp);
            
            const loop = () => {
                ctx.fillStyle = '#0a0a15'; ctx.fillRect(0,0,600,400);
                if(keys['ArrowLeft']) px = (px - 5 + 600) % 600; 
                if(keys['ArrowRight']) px = (px + 5) % 600;
                
                vy += 0.5; py += vy;
                
                if(py < 150) { 
                    const diff = 150 - py;
                    py = 150;
                    platforms.forEach(p => {
                        p.y += diff;
                        if(p.y > 400) { p.y = 0; p.x = Math.random()*500; score += 10; onScore(score); }
                    });
                }
                
                if(py > 450) { cancelAnimationFrame(aid); onGameOver(score); return; }
                
                platforms.forEach(p => {
                    ctx.fillStyle = '#00f2ff'; ctx.shadowBlur = 10; ctx.shadowColor = '#00f2ff';
                    ctx.fillRect(p.x, p.y, p.w, 10); ctx.shadowBlur = 0;
                    if(vy > 0 && px+20 > p.x && px < p.x+p.w && py+20 >= p.y && py+10 <= p.y) { 
                        vy = -14; 
                    }
                });
                
                ctx.fillStyle = '#bd00ff'; ctx.shadowBlur = 15; ctx.shadowColor = '#bd00ff';
                ctx.fillRect(px, py, 20, 20); ctx.shadowBlur = 0;
                aid = requestAnimationFrame(loop);
            };
            return { start: () => loop(), stop: () => { 
                cancelAnimationFrame(aid); 
                window.removeEventListener('keydown', handleDown);
                window.removeEventListener('keyup', handleUp);
            } };
        }
    },
    {
        id: 'rain-catcher',
        title: 'Color Rain',
        category: 'Reflex',
        icon: 'fas fa-cloud-showers-heavy',
        image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=400&q=80',
        instructions: 'Move mouse to catch falling blocks!',
        init: (container, { onScore, onGameOver }) => {
            container.innerHTML = '<canvas width="600" height="400" style="background:#0a0a12;"></canvas>';
            const canvas = container.querySelector('canvas'), ctx = canvas.getContext('2d');
            let px = 300, drops = [], score = 0, aid;
            canvas.onmousemove = (e) => px = e.clientX - canvas.getBoundingClientRect().left;
            const loop = () => {
                ctx.fillStyle = '#0a0a12'; ctx.fillRect(0,0,600,400);
                if(Math.random() < 0.05) drops.push({ x: Math.random()*580, y: -20, c: `hsl(${Math.random()*360},70%,50%)` });
                drops.forEach((d, i) => {
                    d.y += 4; ctx.fillStyle = d.c; ctx.fillRect(d.x, d.y, 20, 20);
                    if(d.y > 360 && d.x > px-30 && d.x < px+30) { score += 10; onScore(score); drops.splice(i,1); }
                    else if(d.y > 400) { cancelAnimationFrame(aid); onGameOver(score); }
                });
                ctx.fillStyle = '#fff'; ctx.fillRect(px-30, 380, 60, 10);
                aid = requestAnimationFrame(loop);
            };
            return { start: () => loop(), stop: () => cancelAnimationFrame(aid) };
        }
    },
    {
        id: 'maze-runner',
        title: 'Maze Runner',
        category: 'Puzzle',
        icon: 'fas fa-route',
        image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&q=80',
        instructions: 'Arrows to navigate the maze.',
        init: (container, { onGameOver }) => {
            const size = 15;
            let maze = Array(size * size).fill(1); // 1 = wall, 0 = path
            
            // Proper Maze Generation (Recursive Backtracker)
            const stack = [0]; maze[0] = 0;
            while(stack.length > 0) {
                const current = stack[stack.length - 1];
                const x = current % size, y = Math.floor(current / size);
                const neighbors = [];
                if(x > 1 && maze[current-2] === 1) neighbors.push(current-2);
                if(x < size-2 && maze[current+2] === 1) neighbors.push(current+2);
                if(y > 1 && maze[current-size*2] === 1) neighbors.push(current-size*2);
                if(y < size-2 && maze[current+size*2] === 1) neighbors.push(current+size*2);
                
                if(neighbors.length > 0) {
                    const next = neighbors[Math.floor(Math.random() * neighbors.length)];
                    maze[(current + next) / 2] = 0; maze[next] = 0;
                    stack.push(next);
                } else stack.pop();
            }
            maze[size*size-1] = 0; // Ensure exit is clear
            if(maze[size*size-2] === 1 && maze[size*size-size-1] === 1) maze[size*size-2] = 0; // Backup path

            container.innerHTML = `<div id="maze" style="display:grid; grid-template-columns:repeat(${size}, 22px); gap:1px; background:#0a0a12; padding:10px; border:2px solid #555;">${maze.map((v,i) => `<div class="p" style="width:22px; height:22px; background:${v?'#333':'#111'}"></div>`).join('')}</div>`;
            const ps = container.querySelectorAll('.p');
            let pos = 0; ps[pos].style.background = '#00f2ff'; ps[size*size-1].style.background = '#00ff00';
            ps[pos].style.boxShadow = '0 0 10px #00f2ff';

            const move = (e) => {
                let next = pos;
                if(e.key === 'ArrowRight' && pos%size < size-1) next++;
                else if(e.key === 'ArrowLeft' && pos%size > 0) next--;
                else if(e.key === 'ArrowDown' && pos < size*(size-1)) next += size;
                else if(e.key === 'ArrowUp' && pos >= size) next -= size;
                
                if(maze[next] === 0) {
                    ps[pos].style.background = '#111'; ps[pos].style.boxShadow = 'none';
                    pos = next; 
                    ps[pos].style.background = '#00f2ff'; ps[pos].style.boxShadow = '0 0 10px #00f2ff';
                    if(pos === size*size-1) { window.removeEventListener('keydown', move); onGameOver('Victory!'); }
                }
            };
            window.addEventListener('keydown', move);
            return { start: () => {}, stop: () => window.removeEventListener('keydown', move) };
        }
    },
    {
        id: 'bubble-burster',
        title: 'Bubble Burster',
        category: 'Casual',
        icon: 'fas fa-circle',
        image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&q=80',
        instructions: 'Click bubbles to pop them!',
        init: (container, { onScore, onGameOver }) => {
            container.innerHTML = '<canvas width="600" height="400" style="background:#0a0a12;"></canvas>';
            const canvas = container.querySelector('canvas'), ctx = canvas.getContext('2d');
            let bubbles = [], score = 0, aid;
            const loop = () => {
                ctx.fillStyle = '#0a0a12'; ctx.fillRect(0,0,600,400);
                if(Math.random() < 0.03) bubbles.push({ x: Math.random()*560+20, y: 420, r: 20+Math.random()*10, s: 1+Math.random()*2 });
                bubbles.forEach((b, i) => {
                    b.y -= b.s; ctx.strokeStyle = '#00f2ff'; ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, 7); ctx.stroke();
                    if(b.y < -20) { cancelAnimationFrame(aid); onGameOver(score); }
                });
                aid = requestAnimationFrame(loop);
            };
            canvas.onclick = (e) => {
                const r = canvas.getBoundingClientRect(), mx = e.clientX-r.left, my = e.clientY-r.top;
                bubbles.forEach((b, i) => { if(Math.hypot(mx-b.x, my-b.y) < b.r) { bubbles.splice(i,1); score += 5; onScore(score); } });
            };
            return { start: () => loop(), stop: () => cancelAnimationFrame(aid) };
        }
    },
    {
        id: 'word-scramble',
        title: 'Word Scramble',
        category: 'Educational',
        icon: 'fas fa-font',
        image: 'https://images.unsplash.com/photo-1614853316476-de00d14cb1fc?w=400&q=80',
        instructions: 'Unscramble the word!',
        init: (container, { onScore }) => {
            const words = ['RETRO', 'GAMING', 'PIXEL', 'ARCADE', 'NEON', 'MASTER'];
            let score = 0;
            const next = () => {
                const w = words[Math.floor(Math.random()*words.length)];
                const s = w.split('').sort(() => Math.random()-0.5).join('');
                container.innerHTML = `<div style="text-align:center;"><h2 style="font-size:3rem; color:#00f2ff;">${s}</h2><input type="text" id="wi" style="font-size:1.5rem; text-align:center; margin:1rem; border-radius:8px;"><button id="wb" style="padding:0.5rem 1rem;">GO</button></div>`;
                const input = container.querySelector('#wi');
                container.querySelector('#wb').onclick = () => {
                    if(input.value.toUpperCase() === w) { score += 100; onScore(score); next(); }
                };
            };
            next(); return { start: () => {}, stop: () => {} };
        }
    },
    {
        id: 'tapper-pro',
        title: 'Tapper Pro',
        category: 'Reflex',
        icon: 'fas fa-hand-pointer',
        image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&q=80',
        instructions: 'Click the target as much as you can!',
        init: (container, { onScore, onGameOver }) => {
            let score = 0, time = 10;
            container.innerHTML = `<div style="text-align:center;"><div id="timer" style="font-size:2rem; margin-bottom:1rem;">10.0</div><div id="target" style="width:100px; height:100px; background:#bd00ff; border-radius:50%; margin:0 auto; cursor:pointer; display:flex; align-items:center; justify-content:center; font-size:2rem; font-weight:bold;">TAP</div></div>`;
            const timer = container.querySelector('#timer'), target = container.querySelector('#target');
            const interval = setInterval(() => {
                time -= 0.1; timer.innerText = time.toFixed(1);
                if(time <= 0) { clearInterval(interval); onGameOver(score); }
            }, 100);
            target.onclick = () => { score++; onScore(score); target.style.transform = 'scale(0.9)'; setTimeout(() => target.style.transform = 'scale(1)', 50); };
            return { start: () => {}, stop: () => clearInterval(interval) };
        }
    }
];
