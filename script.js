// --- Lógica do Efeito de Digitação (Typing Effect) ---
const textArray = ["Desenvolvedor Front-end", "Estudante de TI", "Criador de Soluções"];
let typingElement = document.getElementById("typing-text");
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

function type() {
    const currentText = textArray[textIndex];
    
    if (isDeleting) {
        typingElement.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingElement.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentText.length) {
        // Pausa no final da palavra
        typeSpeed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % textArray.length;
        // Pausa antes de começar a nova palavra
        typeSpeed = 500;
    }

    setTimeout(type, typeSpeed);
}

// Inicia o efeito de digitação após o carregamento
document.addEventListener("DOMContentLoaded", () => {
    if(typingElement) {
        setTimeout(type, 1000);
    }
});

// --- Lógica do Acordeão ---
const accordionItems = document.querySelectorAll('.accordion-item');

function updateAccordionHeights() {
    accordionItems.forEach(item => {
        const content = item.querySelector('.accordion-content');
        if (item.classList.contains('active')) {
            content.style.maxHeight = content.scrollHeight + "px";
        } else {
            content.style.maxHeight = "0px";
        }
    });
}

// Configura os eventos de clique
accordionItems.forEach(item => {
    const header = item.querySelector('.accordion-header');
    
    header.addEventListener('click', () => {
        // Alterna a classe ativa do item clicado
        item.classList.toggle('active');
        // Atualiza as alturas
        updateAccordionHeights();
    });
});

// Inicializa a altura correta ao carregar a página
document.addEventListener("DOMContentLoaded", () => {
    updateAccordionHeights();
});

// Recalcula alturas se a janela for redimensionada (para manter o layout fluido)
window.addEventListener('resize', updateAccordionHeights);


