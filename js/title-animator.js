// Title hover animation - glitch/decode effect
const lettersAndSymbols = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z', '!', '@', '#', '$', '%', '^', '&', '*', '-', '_', '+', '=', ';', ':', '<', '>', ','];

// OASIS brand colors for the glitch effect
const glitchColors = [
    '#e93f33',  // OASIS red
    '#ff6b5e',  // Lighter red
    '#c42e24',  // Darker red
    '#ffffff'   // White accent
];

export class TitleAnimator {
    constructor(titleElement) {
        if (!titleElement || !(titleElement instanceof HTMLElement)) {
            throw new Error('Invalid title element provided.');
        }
        
        this.titleElement = titleElement;
        this.originalText = titleElement.textContent;
        this.originalColor = getComputedStyle(titleElement).color;
        this.chars = [];
        this.isAnimating = false;
        
        this.splitText();
        this.attachHoverListeners();
    }
    
    splitText() {
        // Split text into individual character spans
        const text = this.titleElement.textContent;
        this.titleElement.innerHTML = '';
        
        for (let i = 0; i < text.length; i++) {
            const char = text[i];
            const span = document.createElement('span');
            span.style.display = 'inline-block';
            span.style.position = 'relative';
            span.textContent = char;
            
            // Preserve spaces
            if (char === ' ') {
                span.style.width = '0.5em';
            }
            
            this.chars.push({
                element: span,
                original: char,
                originalColor: this.originalColor
            });
            
            this.titleElement.appendChild(span);
        }
    }
    
    attachHoverListeners() {
        this.titleElement.addEventListener('mouseenter', () => {
            if (!this.isAnimating) {
                this.animate();
            }
        });
    }
    
    animate() {
        this.isAnimating = true;
        
        this.chars.forEach((charObj, index) => {
            // Skip spaces
            if (charObj.original === ' ') return;
            
            const { element, original, originalColor } = charObj;
            let iteration = 0;
            const maxIterations = 3;
            
            const interval = setInterval(() => {
                if (iteration < maxIterations) {
                    // Show random character with random color
                    const randomChar = lettersAndSymbols[Math.floor(Math.random() * lettersAndSymbols.length)];
                    const randomColor = glitchColors[Math.floor(Math.random() * glitchColors.length)];
                    
                    element.textContent = randomChar;
                    element.style.color = randomColor;
                    
                    iteration++;
                } else {
                    // Restore original character and color
                    element.textContent = original;
                    element.style.color = originalColor;
                    clearInterval(interval);
                    
                    // Mark animation as complete when last character finishes
                    if (index === this.chars.length - 1) {
                        this.isAnimating = false;
                    }
                }
            }, 100 + (index * 30)); // Staggered delay for wave effect
        });
    }
    
    reset() {
        this.chars.forEach(({ element, original, originalColor }) => {
            element.textContent = original;
            element.style.color = originalColor;
        });
        this.isAnimating = false;
    }
}

// Initialize all title animations
export function initTitleAnimations() {
    const titles = document.querySelectorAll('.title');
    
    titles.forEach(title => {
        new TitleAnimator(title);
    });
}
