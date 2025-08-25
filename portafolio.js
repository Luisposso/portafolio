// ===== FUNCIONES =====

// Oculta todas las secciones
function hideAllSections() {
    const sections = document.querySelectorAll('section');
    sections.forEach(sec => {
        sec.style.display = 'none';
    });
}

// Muestra solo la sección indicada
function showSection(sectionId) {
    hideAllSections();
    const target = document.getElementById(sectionId);
    if(target) {
        target.style.display = 'block';
        target.scrollIntoView({ behavior: 'smooth' });
        // Animación suave
        target.style.opacity = 0;
        setTimeout(() => {
            target.style.transition = 'opacity 0.5s ease-in-out';
            target.style.opacity = 1;
        }, 50);
    }
}

// Muestra todas las secciones (modo normal)
function showAllSections() {
    const sections = document.querySelectorAll('section');
    sections.forEach(sec => {
        sec.style.display = 'block';
        sec.style.opacity = 1;
    });
}

// ===== EVENTOS =====
document.addEventListener('DOMContentLoaded', () => {
    const links = document.querySelectorAll('.navbar ul li a');

    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            showSection(targetId);
        });
    });

    // Opcional: hacer clic derecho para volver a ver todo
    document.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        showAllSections();
    });
});