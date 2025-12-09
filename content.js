// Create the link element for the Vazirmatn font
const fontLink = document.createElement('link');
fontLink.href = 'https://fonts.googleapis.com/css2?family=Vazirmatn:wght@100..900&display=swap';
fontLink.rel = 'stylesheet';

// Inject it into the head
(document.head || document.documentElement).appendChild(fontLink);

console.log('Gemini Vazirmatn Font Fix: Font injected.');
