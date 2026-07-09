const fs = require('fs');

function replaceInFile(file, replacements) {
  let content = fs.readFileSync(file, 'utf8');
  for (const [regex, replacement] of replacements) {
    content = content.replace(regex, replacement);
  }
  fs.writeFileSync(file, content);
}

replaceInFile('src/components/Hero.tsx', [
  [/"\/assets\/images\/hero-signature-cake\.webp"/g, '"https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&h=1000&q=80" /* DEMO STOCK IMAGE — swap for real owner photography before launch */'],
  [/"\/assets\/images\/hero-ceramic-coffee\.webp"/g, '"https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=400&h=400&q=80" /* DEMO STOCK IMAGE */']
]);

replaceInFile('src/components/Ambiance.tsx', [
  [/"\/assets\/images\/ambiance-interior\.webp"/g, '"https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=600&h=750&q=80" /* DEMO STOCK IMAGE */'],
  [/"\/assets\/images\/ambiance-ceramic-tea\.webp"/g, '"https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&h=750&q=80" /* DEMO STOCK IMAGE */'],
  [/"\/assets\/images\/ambiance-staff-hospitality\.webp"/g, '"https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?auto=format&fit=crop&w=600&h=750&q=80" /* DEMO STOCK IMAGE */']
]);

replaceInFile('src/components/ReservationForm.tsx', [
  [/"\/assets\/images\/reservation-host\.webp"/g, '"https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&h=150&q=80" /* DEMO STOCK IMAGE */']
]);

const CAKE_URL = 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&h=450&q=80';
const BURGER_URL = 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&h=450&q=80';
const PASTA_URL = 'https://images.unsplash.com/photo-1572449043416-55f4685c9bb7?auto=format&fit=crop&w=600&h=450&q=80';
const TEA_URL = 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&h=450&q=80';
const COFFEE_URL = 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=600&h=450&q=80';

replaceInFile('src/data.ts', [
  [/"\/assets\/images\/menu-(mousse|cake|cheesecake|waffles).*?\.webp"/g, `"${CAKE_URL}" // DEMO STOCK IMAGE — swap for real owner photography before launch`],
  [/"\/assets\/images\/menu-chocolate-burger\.webp"/g, `"${BURGER_URL}" // DEMO STOCK IMAGE`],
  [/"\/assets\/images\/menu-(tandoori|cheese-balls|pasta).*?\.webp"/g, `"${PASTA_URL}" // DEMO STOCK IMAGE`],
  [/"\/assets\/images\/menu-burger.*?\.webp"/g, `"${BURGER_URL}" // DEMO STOCK IMAGE`],
  [/"\/assets\/images\/menu-tea.*?\.webp"/g, `"${TEA_URL}" // DEMO STOCK IMAGE`],
  [/"\/assets\/images\/menu-coffee.*?\.webp"/g, `"${COFFEE_URL}" // DEMO STOCK IMAGE`],
  
  // Add a note about SAMPLE CONTENT to the testimonials
  [/export const TESTIMONIALS: Testimonial\[\] = \[/g, `// DEMO NOTE: SAMPLE CONTENT — replace before public launch\nexport const TESTIMONIALS: Testimonial[] = [`],
  
  // Add a note about SAMPLE CONTENT to the prices (actually it's already "Price on request", but we can add a comment)
  [/export const MENU_ITEMS: MenuItem\[\] = \[/g, `// DEMO NOTE: SAMPLE CONTENT — replace prices and details before public launch\nexport const MENU_ITEMS: MenuItem[] = [`]
]);

console.log('Replacement complete.');
