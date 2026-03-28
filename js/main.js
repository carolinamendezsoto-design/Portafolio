// ==========================================
// DETECTAR ENTORNO
// ==========================================

// Detectamos si el proyecto está en localhost (tu PC)
const ES_LOCAL =
    window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1";


// ==========================================
// CONFIGURACIÓN API
// ==========================================

// URL de tu backend (solo funciona en tu PC)
const API_URL = "http://127.0.0.1:3000/api/mascotas";


// ==========================================
// DATA DEMO (LO QUE VERÁ EL RECLUTADOR)
// ==========================================

const mascotasDemo = [
    {
        nombre: "Luna",
        edad: "2 años",
        estado: "Disponible",
        imagen: "https://placedog.net/400/300"
    },
    {
        nombre: "Max",
        edad: "1 año",
        estado: "Adoptado",
        imagen: "https://placedog.net/401/300"
    },
    {
        nombre: "Rocky",
        edad: "3 años",
        estado: "Disponible",
        imagen: "https://placedog.net/402/300"
    }
];


// ==========================================
// FUNCIÓN PRINCIPAL
// ==========================================

async function cargarMascotas() {

    // Contenedor HTML
    const container = document.getElementById("mascotas-container");

    // Limpiamos contenido
    container.innerHTML = "";

    // ------------------------------------------
    // 🧠 CASO 1: RECLUTADOR / PRODUCCIÓN
    // ------------------------------------------
    if (!ES_LOCAL) {

        console.log("🌐 Modo producción → usando datos demo");

        renderMascotas(mascotasDemo);

        return; // 🔥 NO intenta API
    }

    // ------------------------------------------
    // 💻 CASO 2: TU PC (LOCAL)
    // ------------------------------------------
    try {

        console.log("💻 Modo local → conectando a API");

        const res = await fetch(API_URL);

        if (!res.ok) throw new Error("API caída");

        const data = await res.json();

        const lista = data.data || data.mascotas || data;

        renderMascotas(lista);

    } catch (error) {

        console.warn("⚠️ API no disponible → fallback demo");

        renderMascotas(mascotasDemo);

    }

}


// ==========================================
// RENDER DE MASCOTAS
// ==========================================

function renderMascotas(lista) {

    const container = document.getElementById("mascotas-container");

    container.innerHTML = "";

    lista.forEach(m => {

        const card = document.createElement("div");

        card.classList.add("project-card");

        card.innerHTML = `
            <img 
                src="${m.imagen || "https://placedog.net/400/300"}"
                style="
                    width:100%;
                    height:200px;
                    object-fit:cover;
                    border-radius:12px;
                    margin-bottom:10px;
                "
            />

            <h3>${m.nombre}</h3>
            <p>Edad: ${m.edad}</p>
            <p>Estado: ${m.estado}</p>
        `;

        container.appendChild(card);

    });

}


// Ejecutar
cargarMascotas();


// ==========================================
// GITHUB API (SIEMPRE FUNCIONA)
// ==========================================

const GITHUB_USER = "carolinamendezsoto-design";

async function cargarRepos() {

    try {

        const res = await fetch(`https://api.github.com/users/${GITHUB_USER}/repos`);

        const repos = await res.json();

        const container = document.getElementById("repos-container");

        container.innerHTML = "";

        repos.slice(0, 6).forEach(repo => {

            const card = document.createElement("div");

            card.classList.add("project-card");

            card.innerHTML = `
                <h3>${repo.name}</h3>
                <p>${repo.description || "Sin descripción"}</p>
                <a href="${repo.html_url}" target="_blank" class="btn">
                    Ver repositorio
                </a>
            `;

            container.appendChild(card);

        });

    } catch (error) {

        console.error("Error GitHub:", error);

    }

}

cargarRepos();