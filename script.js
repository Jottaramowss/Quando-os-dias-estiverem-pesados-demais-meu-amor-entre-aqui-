const dataInicio = new Date("2025-12-03"); // Ajuste sua data aqui

function entrar() {
    const intro = document.getElementById("intro");
    intro.style.opacity = "0";
    intro.style.transform = "translateY(-100%)";
    
    // Se quiser música, descomente a linha abaixo:
    // document.getElementById("musica").play();

    setTimeout(() => {
        intro.style.display = "none";
    }, 1800);
}

function addFlor(url) {
    const render = document.getElementById("flores-render");
    const img = document.createElement("img");
    
    img.src = url;
    img.classList.add("flor-no-vaso");

    // Lógica de buquê orgânico
    const randomX = Math.random() * 200 - 100; // Espalha em 200px
    const baseRotation = (randomX / 100) * 45; // Inclina mais conforme se afasta do centro
    const escala = 0.9 + Math.random() * 0.3; 
    const profundidade = Math.random() * 40; // Algumas mais altas, outras mais baixas

    img.style.left = `calc(50% - 80px + ${randomX}px)`;
    img.style.bottom = `${110 + profundidade}px`;
    img.style.transform = `rotate(${baseRotation}deg) scale(${escala})`;
    img.style.zIndex = Math.floor(Math.random() * 5); // Sobreposição aleatória

    render.appendChild(img);
}

function limparVaso() {
    const render = document.getElementById("flores-render");
    render.style.opacity = "0";
    setTimeout(() => {
        render.innerHTML = "";
        render.style.opacity = "1";
    }, 500);
}

function abrirCarta(el) {
    el.classList.toggle("aberto");
    const legenda = document.querySelector(".legenda-carta");
    legenda.innerText = el.classList.contains("aberto") ? "Role para ler tudo ♥" : "Toque no envelope para ler";
}

function atualizarContador() {
    const hoje = new Date();
    const diff = hoje - dataInicio;
    const dias = Math.floor(diff / (1000 * 60 * 60 * 24));
    document.getElementById("dias").innerText = dias;
}

atualizarContador();