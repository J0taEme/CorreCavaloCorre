document.addEventListener('DOMContentLoaded', () => {

    function rnjesus(seed) {
        return function() {
            var t = seed += 0x6D2B79F5;
            t = Math.imul(t ^ t >>> 15, t | 1);
            t ^= t + Math.imul(t ^ t >>> 7, t | 61);
            return ((t ^ t >>> 14) >>> 0) / 4294967296;
        }
    }

    const raceSeed = 40028922; 
    const random = rnjesus(raceSeed);

    const spriteConfig = {
        frameAlt: 48,
        frameLarg: 64,
        frameQuant: 6,
        animationSpeed: 0.7,
        spriteEscala: 3
    };

    spriteConfig.totalLarg = spriteConfig.frameLarg * spriteConfig.frameQuant;

    const corridaConfig = {
        voltas: 2,
        metrosPorVolta: 1800,
        distTotal: 3600,
        pixelsPorMetro: 5,
        distCameraDir: 0.70,
        pistaInicioTop: 55,
        alturaPista: 45
    };

    const estrategias = {
        lider: 'lider',
        sentinela: 'Sentinela',
        stalker: 'Stalker'
    };

    const cavalos = [
        { id: 1, name: "Aston Machan", color: "#8c0204", pos: 0, speed: 0, raia: 0, strategy: estrategias.lider, stats: { max: 5.6 + random() * 0.8, stamina: 45 + random() * 15, acceleration: 0.012 + random() * 0.01, momentum: random() }, totalApostas: 0 },
        { id: 2, name: "Vodka", color: "#feed1b", pos: 0, speed: 0, raia: 1, strategy: estrategias.stalker, stats: { max: 5.6 + random() * 0.8, stamina: 45 + random() * 15, acceleration: 0.012 + random() * 0.01, momentum: random() }, totalApostas: 0 },
        { id: 3, name: "Daiwa Scarlet", color: "#1c66fc", pos: 0, speed: 0, raia: 2, strategy: estrategias.lider, stats: { max: 5.6 + random() * 0.8, stamina: 45 + random() * 15, acceleration: 0.012 + random() * 0.01, momentum: random() }, totalApostas: 0 },
        { id: 4, name: "Mejiro McQueen", color: "#5cabb0", pos: 0, speed: 0, raia: 3, strategy: estrategias.sentinela, stats: { max: 5.6 + random() * 0.8, stamina: 45 + random() * 15, acceleration: 0.012 + random() * 0.01, momentum: random() }, totalApostas: 0 },
        { id: 5, name: "Rice Shower", color: "#f2dfce", pos: 0, speed: 0, raia: 4, strategy: estrategias.stalker, stats: { max: 5.6 + random() * 0.8, stamina: 45 + random() * 15, acceleration: 0.012 + random() * 0.01, momentum: random() }, totalApostas: 0 },
        { id: 6, name: "Narita Taishin", color: "#8c4a9c", pos: 0, speed: 0, raia: 5, strategy: estrategias.stalker, stats: { max: 5.6 + random() * 0.8, stamina: 45 + random() * 15, acceleration: 0.012 + random() * 0.01, momentum: random() }, totalApostas: 0 },
        { id: 7, name: "Tokai Teio", color: "#635636", pos: 0, speed: 0, raia: 6, strategy: estrategias.sentinela, stats: { max: 5.6 + random() * 0.8, stamina: 45 + random() * 15, acceleration: 0.012 + random() * 0.01, momentum: random() }, totalApostas: 0 },
        { id: 8, name: "Kitasan Black", color: "#c46244", pos: 0, speed: 0, raia: 7, strategy: estrategias.stalker, stats: { max: 5.6 + random() * 0.8, stamina: 45 + random() * 15, acceleration: 0.012 + random() * 0.01, momentum: random() }, totalApostas: 0 },
        { id: 9, name: "Satono Diamond", color: "#87a36e", pos: 0, speed: 0, raia: 8, strategy: estrategias.stalker, stats: { max: 5.6 + random() * 0.8, stamina: 45 + random() * 15, acceleration: 0.012 + random() * 0.01, momentum: random() }, totalApostas: 0 },
        { id: 10, name: "Gold Ship", color: "#eeeeee", pos: 0, speed: 0, raia: 9, strategy: estrategias.stalker, stats: { max: 5.6 + random() * 0.8, stamina: 45 + random() * 15, acceleration: 0.012 + random() * 0.01, momentum: random() }, totalApostas: 0 },
        { id: 11, name: "Manhattan Café", color: "#2c2a2c", pos: 0, speed: 0, raia: 10, strategy: estrategias.stalker, stats: { max: 5.6 + random() * 0.8, stamina: 45 + random() * 15, acceleration: 0.012 + random() * 0.01, momentum: random() }, totalApostas: 0 },
        { id: 12, name: "Haru Urara", color: "#6be083", pos: 0, speed: 0, raia: 11, strategy: estrategias.stalker, stats: { max: 5.6 + random() * 0.8, stamina: 45 + random() * 15, acceleration: 0.012 + random() * 0.01, momentum: random() }, totalApostas: 0 }
    ];

    
    const elements = {
        container: document.getElementById('cavalosContainer'),
        minimapa: document.getElementById('minimapaContainer'),
        bgLayer: document.getElementById('bgFundo'),
        groundLayer: document.getElementById('turfeChao'),
        cerca: document.getElementById('cerca'),
        cercaFundo: document.getElementById('cercaFundo'),
        startLine: document.getElementById('largada'),
        middleLine: document.getElementById('meiada'),
        finishLine: document.getElementById('chegada'),
        lapCounter: document.getElementById('lap-counter'),
        distCounter: document.getElementById('dist-counter'),
        placar: document.getElementById('placar'),
        winnerOverlay: document.getElementById('ganhadorOverlay'),
        winnerName: document.getElementById('ganhadorNome'),
        betResult: document.getElementById('apostasResultado'),
        bettingPanel: document.getElementById('apostasPainel'),
        bettingOptions: document.getElementById('apostasOpcoes'),
        bettingTimer: document.getElementById('apostasTimer'),
        playerSaldo: document.getElementById('playerSaldo'),
        startButton: document.getElementById('botaoStart'), 
        gateButton: document.getElementById('botaoPortao')
    };

    let cameraX = -300;
    let ultimoHud = 0;
    let corridaAcabou = false;
    let corridaComecou = false;
    let cavalosEntraram = false;
    let vencedor = null;
    let playerSaldo = 1000;
    let apostaPlayer = {};
    const totalPixels = corridaConfig.distTotal * corridaConfig.pixelsPorMetro;
    const lapPixels = corridaConfig.metrosPorVolta * corridaConfig.pixelsPorMetro;

    const minimapa = {
        largura: 260,
        altura: 100,
        centroX: 150,
        centroY: 50,
        raio: 30,
        compriReta: 200,
        distMaxRaia: 24,
        phase1: 0.35, 
        phase2: 0.15
    };

    minimapa.pivotEsquerdo = minimapa.centroX - minimapa.compriReta / 2;
    minimapa.pivotDireito = minimapa.centroX + minimapa.compriReta / 2;

    const parallaxFactors = [1.0, 0.3, 0.1, 0.05];

    function constroiCavalos() {
        const alturaRaia = corridaConfig.alturaPista / (cavalos.length * 1.1);
        
        document.documentElement.style.setProperty('--sprite-width', `${spriteConfig.frameLarg}px`);
        document.documentElement.style.setProperty('--sprite-height', `${spriteConfig.frameAlt}px`);
        document.documentElement.style.setProperty('--sprite-total-width', `${spriteConfig.totalLarg}px`);
        document.documentElement.style.setProperty('--frame-count', spriteConfig.frameQuant);
        document.documentElement.style.setProperty('--animation-speed', `${spriteConfig.animationSpeed}s`);
        document.documentElement.style.setProperty('--display-scale', spriteConfig.spriteEscala);
        
        cavalos.forEach((c, index) => {
            const dummy = document.createElement('div');
            dummy.className = 'cavaloWrapper'; 
            dummy.id = `cavalo-${c.id}`;
            dummy.style.top = `calc(${corridaConfig.pistaInicioTop}% + ${alturaRaia * c.raia}%)`;
            dummy.style.zIndex = c.raia + 10;
            
            const arquivoNome = c.name.toLowerCase().replace(/\s+/g, '-');
            
            dummy.innerHTML = `
                <div class="cavaloInfo" cavaloDataId="${c.id}">
                    <div class="cavaloMostraCor" style="background-color: ${c.color}"></div>
                    ${c.name}
                </div>
                <div class="cavaloSprite" data-frames="${spriteConfig.frameQuant}" style="background-image: url('sprites/${arquivoNome}.png');">
                </div>
            `;
            elements.container.appendChild(dummy);

            c.element = dummy;
            c.targetX = 0;
        
            const info = dummy.querySelector('.cavaloInfo');
            info.addEventListener('mouseenter', () => dummy.classList.add('highlighted'));
            info.addEventListener('mouseleave', () => dummy.classList.remove('highlighted'));
        
            const ponto = document.createElement('div');
            ponto.className = 'pontinho'; 
            ponto.id = `ponto-${c.id}`;
            ponto.style.backgroundColor = c.color;
            ponto.style.zIndex = cavalos.length - c.raia;
            elements.minimapa.appendChild(ponto);
        
            c.pontinho = ponto;

            updateMinimap(c);
        });
    }

    function constroiLinhaDeChegada() {
            const startLinePos = 0 - cameraX + 20 + spriteConfig.frameLarg;
            const middleLinePos = (totalPixels/2) - cameraX;
            const finishLinePos = totalPixels - cameraX;

            elements.startLine.style.left = startLinePos + 'px'; 
            elements.startLine.style.display = 'block';

            elements.middleLine.style.left = middleLinePos + 'px'; 
            elements.middleLine.style.display = 'block';

            elements.finishLine.style.left = finishLinePos + 'px'; 
            elements.finishLine.style.display = 'block';
    }

    function constroiParallax(){
        const positionStringX = parallaxFactors.map(factor => `${-cameraX * factor}px`).join(', ');

        document.body.style.backgroundPositionX = positionStringX;
        elements.cerca.style.backgroundPositionX = `${-cameraX}px`;
        elements.cercaFundo.style.backgroundPositionX = `${-cameraX}px`;
    }

    function cavalosEntrada() {
        cavalosEntraram = true;
        
        cavalos.forEach((c, index) => {
            c.element.classList.add('visible');
            c.pos = -400 - (index * 150);
            c.targetX = 0;
            
            const sprite = c.element.querySelector('.cavaloSprite'); 
            sprite.classList.add('correndo');
        });
        
        const intervaloEntrada = setInterval(() => {
            let entraramTodos = true;
        
            cavalos.forEach(c => {
            if (c.pos < c.targetX) {
            c.pos += 4;
            entraramTodos = false;
            } 
            else {
            c.pos = c.targetX;
            }

            const screenX = c.pos - cameraX;
            c.element.style.transform = `translateX(${screenX}px)`;
            });

            if (entraramTodos) {
                clearInterval(intervaloEntrada);
                cavalos.forEach(c => {
                const sprite = c.element.querySelector('.cavaloSprite');
                sprite.classList.remove('correndo');
                });
                Apostas();
            }
        }, 16);
    }

    window.mudaAposta = function(cavaloId, quantia) { 
        if (!apostaPlayer[cavaloId]) apostaPlayer[cavaloId] = 0;
        
        const novaQuantia = apostaPlayer[cavaloId] + quantia;
        
        if (novaQuantia < 0) return;
        if (quantia > 0 && playerSaldo < quantia) return;
        
        apostaPlayer[cavaloId] = novaQuantia;
        playerSaldo -= quantia;
        
        const cavalo = cavalos.find(c => c.id === cavaloId);
        cavalo.totalApostas += quantia; 
        
        document.getElementById(`aposta-${cavaloId}`).textContent = `$${apostaPlayer[cavaloId]}`;
        elements.playerSaldo.textContent = `Saldo: $${playerSaldo}`; 
        updateplacar();
    }


    function Apostas() {
        elements.bettingPanel.style.display = 'flex';
        
        elements.bettingOptions.innerHTML = cavalos.map(c => ` 
        <div class="apostasOpcao">
            <div class="cavaloMostraCor" style="background-color: ${c.color};"></div>
            <span class="apostasNomeCavalo">${c.name}</span>
            <div class="apostasControles">
                <button class="apostasBotao" onclick="mudaAposta(${c.id}, -100)">-</button>
                <span class="apostasQuantia" id="aposta-${c.id}">$0</span>
                <button class="apostasBotao" onclick="mudaAposta(${c.id}, 100)">+</button>
            </div>
        </div>
        `).join('');
        
        let tempoRestante = 15;
        elements.bettingTimer.textContent = `Tempo: ${tempoRestante}s`; 
        
        const intervaloOutrasApostas = setInterval(() => {
            const cavaloAleatorio = cavalos[Math.floor(Math.random() * cavalos.length)];
            cavaloAleatorio.totalApostas += Math.floor(Math.random() * 300) + 100; 
            updateplacar();
        }, 500);
        
        const intervaloTimer = setInterval(() => {
            tempoRestante--;
            elements.bettingTimer.textContent = `Tempo: ${tempoRestante}s`; 
        
            if (tempoRestante <= 0) {
                clearInterval(intervaloTimer);
                clearInterval(intervaloOutrasApostas);
                elements.bettingPanel.style.display = 'none';
                
                elements.startButton.style.display = 'block'; 
                elements.startButton.style.zIndex = 400; 
                
                elements.startButton.addEventListener('click', () => {
                    corridaComecou = true;
                    elements.startButton.style.display = 'none';
                    
                    if (spriteConfig.frameQuant > 1) { 
                        cavalos.forEach(c => {
                        const sprite = c.element.querySelector('.cavaloSprite');
                        sprite.classList.add('correndo');
                        });
                    }
                }, { once: true });
            }
        }, 1000);
    }

    function atualizaFisica() {
        if (!corridaComecou) return;
        
        const maxPos = Math.max(...cavalos.map(c => c.pos));
        const corridaProgresso = maxPos / totalPixels;
        
        cavalos.forEach(c => {
            // Se já cruzou a linha de chegada, vai freando aos poucos
            if (c.pos >= totalPixels) {
                c.speed *= 0.95;
                if (c.speed < 0.1) c.speed = 0;
                c.pos += c.speed;
                return;
            }

            let target = c.stats.max;
            
            // Calcula a porcentagem de "Fôlego Extra" (escala de 0 a 1)
            // Se stamina >= 50, é 1 (100%). Se for 0, é 0.
            let folegoExtra = Math.min(Math.max(0, c.stats.stamina) / 50, 1); 

            // --- APLICAÇÃO DAS ESTRATÉGIAS SUAVIZADAS ---
            if (c.strategy === estrategias.lider) { 
                if (corridaProgresso < 0.60) {
                    target *= 1.08; // Dispara na frente
                } else {
                    // Escala suave de 0.85 (exausto) até 0.95 (com fôlego)
                    target *= (0.85 + (0.10 * folegoExtra)); 
                }
            }
            else if (c.strategy === estrategias.sentinela) { 
                if (corridaProgresso < 0.60) {
                    target *= 0.96; // Fica no meio poupando um pouco
                } else {
                    // Escala suave de 1.02 (exausto) até 1.12 (com fôlego)
                    target *= (1.02 + (0.10 * folegoExtra));
                }
            }
            else if (c.strategy === estrategias.stalker) { 
                if (corridaProgresso < 0.60) {
                    target *= 0.92; // Punição inicial um pouco menor
                } else {
                    // Arrancada final: de 1.05 (exausto) até 1.20 (com fôlego total)
                    target *= (1.05 + (0.15 * folegoExtra)); 
                }
            }
            
            // --- FÍSICA E MOMENTUM ALEATÓRIO DA SEED ---
            c.stats.momentum += (random() - 0.5) * 0.12;
            c.stats.momentum = Math.max(-0.6, Math.min(0.6, c.stats.momentum));
            target += c.stats.momentum;
            
            if (random() < 0.025) target += 0.7 + random() * 0.5;
            if (random() > 0.975) {
                target -= 0.6 + random() * 0.7;
                c.stats.momentum -= 0.25;
            }
            
            target += (random() - 0.5) * 0.5;
            
            // --- DRENO DE STAMINA BASEADO NO ESFORÇO ---
            const straminaDreno = (c.speed * 0.003) + (random() * 0.005);
            c.stats.stamina -= straminaDreno;
            
            // --- A RAMPA GERAL DE CANSAÇO ---
            let fatorCansaco = 1.0;
            if (c.stats.stamina < 40) {
                // Cai suavemente de 1.0 até 0.75 conforme a stamina chega perto de zero
                fatorCansaco = 0.75 + (0.25 * (Math.max(0, c.stats.stamina) / 40));
            }
            target *= fatorCansaco;
            
            // --- CÁLCULO FINAL DE VELOCIDADE (Aceleração) ---
            const accel = c.stats.acceleration + (random() - 0.5) * 0.01;
            const diff = target - c.speed;
            c.speed += diff * accel;
            c.speed *= 0.998; // Atrito da pista
            
            c.pos += c.speed;
        });
    }

    function updateMinimap(c) { 
        const metrosAtuais = c.pos / corridaConfig.pixelsPorMetro;
        const progresso = (metrosAtuais % corridaConfig.metrosPorVolta) / corridaConfig.metrosPorVolta;
        
        const normalizaRaia = c.raia / (cavalos.length - 1); 
        const offsetRaia = (normalizaRaia - 0.5) * minimapa.distMaxRaia;
        const rFinal = minimapa.raio - offsetRaia;
        
        let x, y;
        
        if (progresso < minimapa.phase1) { 
            const pct = progresso / minimapa.phase1;
            x = minimapa.pivotEsquerdo + pct * minimapa.compriReta;
            y = minimapa.centroY + rFinal;
        } 
        else if (progresso < minimapa.phase1 + minimapa.phase2) {
            const pct = (progresso - minimapa.phase1) / minimapa.phase2;
            const ang = Math.PI / 2 - pct * Math.PI;
            x = minimapa.pivotDireito + Math.cos(ang) * rFinal;
            y = minimapa.centroY + Math.sin(ang) * rFinal;
        } 
        else if (progresso < minimapa.phase1 * 2 + minimapa.phase2) {
            const pct = (progresso - minimapa.phase1 - minimapa.phase2) / minimapa.phase1;
            x = minimapa.pivotDireito - pct * minimapa.compriReta;
            y = minimapa.centroY - rFinal;
        } 
        else {
            const base = minimapa.phase1 * 2 + minimapa.phase2;
            const pct = (progresso - base) / (1 - base);
            const ang = Math.PI * 1.5 - pct * Math.PI;
            x = minimapa.pivotEsquerdo + Math.cos(ang) * rFinal;
            y = minimapa.centroY + Math.sin(ang) * rFinal;
        }
        
        c.pontinho.style.left = x + 'px';
        c.pontinho.style.top = y + 'px';
    }

    function updateplacar() {
        const ordenado = [...cavalos].sort((a, b) => b.pos - a.pos);
        
        elements.placar.innerHTML = ordenado.map((c, i) => {
            const betAmount = apostaPlayer[c.id] || 0;
            const betDisplay = betAmount > 0 ? `<span class="playerApostas">($${betAmount})</span>` : '';

            return `
                <div class="placarItem">
                <span class="placarPosicao">${i + 1}º</span>
                <div class="placarCor" style="background-color: ${c.color}"></div>
                <span class="placarNome">${c.name}</span>
                ${betDisplay}
                <span class="placarApostas">$${c.totalApostas}</span>
                </div>
            `;
        }).join('');
    }

    function calculaGanhos() {
        const poolApostasTotal = cavalos.reduce((sum, c) => sum + c.totalApostas, 0);
        let ganhosTotal = 0;
        
        const ordenado = [...cavalos].sort((a, b) => b.pos - a.pos);
        
        Object.keys(apostaPlayer).forEach(cavloId => {
            const quantiaAposta = apostaPlayer[cavloId];
            if (quantiaAposta === 0) return;
            
            const cavalo = cavalos.find(c => c.id === parseInt(cavloId));
            const posicao = ordenado.findIndex(c => c.id === cavalo.id) + 1;
            
            if (posicao === 1) {
                const odds = poolApostasTotal / Math.max(cavalo.totalApostas, 1);
                const ganhos = Math.floor(quantiaAposta * Math.max(odds, 1.5));
                ganhosTotal += ganhos;
            } else if (posicao === 2) {
                ganhosTotal += Math.floor(quantiaAposta * 0.5);
            } else if (posicao=== 3) {
                ganhosTotal += Math.floor(quantiaAposta * 0.2);
            }
        });
        
        return ganhosTotal;
    }

    function showWinnerScreen() { 
        const ganho = calculaGanhos();
        const apostaTotalPlayer = Object.values(apostaPlayer).reduce((a, b) => a + b, 0);
        const lucro = ganho - apostaTotalPlayer; 
        
        playerSaldo += ganho;
        
        let resultadoHTML = '<h3>Resultado das Apostas</h3>';
        
        if (ganho > 0) {
            resultadoHTML += `<p>Ganhos: <span class="lucro">$${ganho}</span></p>`;
            resultadoHTML += `<p>Lucro: <span class="${lucro >= 0 ? 'lucro' : 'perda'}">$${lucro}</span></p>`;
        } else {
            resultadoHTML += `<p class="perda">Sem ganhos nesta corrida</p>`;
        }
        
        elements.playerSaldo.textContent = `Saldo: $${playerSaldo}`; 

        resultadoHTML += `<p>Novo Saldo: <span class="lucro">$${playerSaldo}</span></p>`;
        
        elements.betResult.innerHTML = resultadoHTML;
        elements.winnerOverlay.style.display = 'flex';
        elements.winnerName.textContent = vencedor.name; 
    }

    function loop() {
        if (cavalosEntraram && !corridaComecou) {
            cavalos.forEach(c => {
            const screenX = c.pos - cameraX;
            c.element.style.transform = `translateX(${screenX}px)`;
            });
        }
        
        atualizaFisica();
        
        if (corridaComecou) {
            let lider = cavalos[0];
            for (let i = 1; i < cavalos.length; i++) {
                if (cavalos[i].pos > lider.pos) lider = cavalos[i];
            }
            
            const targetCamX = lider.pos - window.innerWidth * corridaConfig.distCameraDir;
            cameraX += (targetCamX - cameraX) * 0.08;
            if (cameraX < -300) cameraX = -300;
            
            elements.bgLayer.style.backgroundPositionX = `${-cameraX * 0.1}px`;
            elements.groundLayer.style.backgroundPositionX = `${-cameraX}px`;
            elements.cerca.style.backgroundPositionX = `${-cameraX}px`;
            elements.cercaFundo.style.backgroundPositionX = `${-cameraX}px`;
            
            constroiLinhaDeChegada();
            
            if (lider.pos >= totalPixels && !corridaAcabou) {
                corridaAcabou = true;
                vencedor = lider; 
                setTimeout(() => showWinnerScreen(), 1000); 
            }
            
            cavalos.forEach(c => {
                const screenX = c.pos - cameraX;
                c.element.style.transform = `translateX(${screenX}px)`;
            });

            const liderMetros = Math.floor(lider.pos /corridaConfig.pixelsPorMetro);
            const voltaAtual = Math.min(Math.floor(liderMetros / corridaConfig.metrosPorVolta) + 1, corridaConfig.voltas);

            constroiParallax();

            const agora = performance.now();
            if (agora - ultimoHud > 150) {
                ultimoHud = agora;
                cavalos.forEach(updateMinimap);
                elements.lapCounter.textContent = `VOLTA ${voltaAtual} / ${corridaConfig.voltas}`;
                elements.distCounter.textContent = `${Math.min(liderMetros, corridaConfig.distTotal)}m / ${corridaConfig.distTotal}m`;
                if (!corridaAcabou) updateplacar();
            }
        }
        
        requestAnimationFrame(loop);
    }

    function inicializaCoisas(){
        constroiCavalos();
        updateplacar();
        constroiLinhaDeChegada();
        constroiParallax();

        elements.lapCounter.textContent = `VOLTA 0 / ${corridaConfig.voltas}`;
        elements.distCounter.textContent = `${Math.min(0, corridaConfig.distTotal)}m / ${corridaConfig.distTotal}m`;

        cameraX += (-300 - cameraX) * 0.08;
        if (cameraX < -300) cameraX = -300;
                
        elements.bgLayer.style.backgroundPositionX = `${-cameraX * 0.1}px`;
        elements.groundLayer.style.backgroundPositionX = `${-cameraX}px`;
        elements.cerca.style.backgroundPositionX = `${-cameraX}px`;
        elements.cercaFundo.style.backgroundPositionX = `${-cameraX}px`;
    };

    inicializaCoisas();

    elements.gateButton.addEventListener('click', () => {
        elements.gateButton.style.display = 'none';
        cavalosEntrada();
    });

    loop();

});