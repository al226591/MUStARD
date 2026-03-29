let autoLoadTimer;

async function loadNewSpeaker() {
    const progressBar = document.getElementById('progress-bar');

    // Reset barra
    progressBar.style.transition = 'none';
    progressBar.style.width = '0%';

    clearTimeout(autoLoadTimer);

    try {
        const response = await fetch('/api/random-speaker');
        const data = await response.json();

        console.log("DATA:", data);

        // Mostrar texto
        document.getElementById('speaker-name').innerText =
            data.speaker || "Desconocido";

        document.getElementById('utterance-text').innerText =
            `"${data.utterance}"`;

        // Imágenes
        const images = {
            "SHELDON": "/images/sheldon.jpg",
            "LEONARD": "/images/leonard.jpg",
            "PENNY": "/images/penny.jpg",
            "HOWARD": "/images/howard.jpg",
            "RAJ": "/images/raj.jpg",
            "BERNADETTE": "/images/bernadette.jpg",
            "AMY": "/images/amy.jpg",
            "CHANDLER": "/images/chandler.jpg",
            "RACHEL": "images/rachel.jpg",
            "MONICA": "images/monica.jpg",
            "PHOEBE": "images/phoebe.jpg",
            "JOEY": "images/joey.jpg",
            "CHANDLER": "images/chandler.jpg",
            "ROSS": "images/ross.jpg",
            "PERSON": "images/person.png",
            "PERSON1": "images/person.png",
            "PERSON2": "images/person.png",
        };

        // Normalizar nombre
        const speaker = (data.speaker || "").trim().toUpperCase();

        console.log("Speaker limpio:", speaker);

        const imgElement = document.getElementById('speaker-img');

        // Asignar imagen
        imgElement.src = images[speaker] || "/images/default.png";

        // Fallback si falla la imagen
        imgElement.onerror = function () {
            this.src = "/images/default.png";
        };

        // Animación barra
        setTimeout(() => {
            progressBar.style.transition = 'width 30s linear';
            progressBar.style.width = '100%';
        }, 50);

        // Timer automático
        autoLoadTimer = setTimeout(loadNewSpeaker, 30000);

    } catch (error) {
        console.error("Error cargando el speaker:", error);
    }
}

window.onload = loadNewSpeaker;