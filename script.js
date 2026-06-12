document.addEventListener("DOMContentLoaded", () => {
    
    // ================= ENVELOPE INTERATIVO =================
    const envelope = document.getElementById('envelope');
    
    envelope.addEventListener('click', function() {
        if (envelope.classList.contains('close')) {
            envelope.classList.remove('close');
            envelope.classList.add('open');
        } else {
            envelope.classList.remove('open');
            envelope.classList.add('close');
        }
    });

    // ================= CONTROLE DE MÚSICA =================
    const bgMusic = document.getElementById('bg-music');
    const musicBtn = document.getElementById('music-btn');
    const musicIcon = musicBtn.querySelector('i');
    let isPlaying = false;
    
    musicBtn.addEventListener('click', () => {
        if (isPlaying) {
            bgMusic.pause();
            musicIcon.classList.remove('fa-pause');
            musicIcon.classList.add('fa-play');
            musicBtn.classList.remove('playing');
        } else {
            bgMusic.play().then(() => {
                musicIcon.classList.remove('fa-play');
                musicIcon.classList.add('fa-pause');
                musicBtn.classList.add('playing');
            }).catch(error => {
                console.log("Erro ao tentar tocar a música: ", error);
            });
        }
        isPlaying = !isPlaying;
    });

    // ================= ANIMAÇÃO DOS CORAÇÕES CAINDO =================
    function createHeart() {
        const heart = document.createElement('i');
        const container = document.getElementById('hearts-container');
        
        // Define que será o ícone de coração do FontAwesome
        heart.classList.add('fas', 'fa-heart', 'falling-heart');
        
        // Tamanho aleatório entre 10px e 30px
        const size = Math.random() * 20 + 10;
        heart.style.fontSize = size + 'px';
        
        // Posição horizontal aleatória
        heart.style.left = Math.random() * 100 + 'vw';
        
        // Duração da animação aleatória (velocidade de queda) entre 5s e 15s
        const duration = Math.random() * 10 + 5;
        heart.style.animationDuration = duration + 's';
        
        // Opacidade aleatória para dar profundidade
        heart.style.opacity = Math.random() * 0.5 + 0.3;

        container.appendChild(heart);
        
        // Remove o coração do DOM depois que a animação termina para não pesar a memória
        setTimeout(() => {
            heart.remove();
        }, duration * 1000);
    }

    // Cria um novo coração a cada 500 milissegundos
    setInterval(createHeart, 500);

    // ================= BOTÃO SURPRESA =================
    const btnSurprise = document.getElementById('btn-surprise');
    const surpriseMessage = document.getElementById('surprise-message');

    if(btnSurprise) {
        btnSurprise.addEventListener('click', () => {
            surpriseMessage.classList.remove('hidden');
            btnSurprise.style.display = 'none'; // Esconde o botão após clicar
            
            // Cria uma explosão de corações
            for(let i = 0; i < 30; i++) {
                setTimeout(createHeart, i * 50);
            }
        });
    }

});
