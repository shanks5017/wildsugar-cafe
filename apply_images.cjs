const fs = require('fs');

const pexels = JSON.parse(fs.readFileSync('pexels_map.json', 'utf8'));

// Fill in the 403s with our known good Unsplash images
const fallbacks = {
  "burger-mexican": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&h=450&fit=crop&q=80",
  "coffee-specialty": "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=600&h=450&fit=crop&q=80",
  "ambiance-staff": "https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?w=600&h=450&fit=crop&q=80",
  "reservation-host": "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&h=450&fit=crop&q=80"
};

for (const key of Object.keys(pexels)) {
  if (!pexels[key]) {
    pexels[key] = fallbacks[key];
  }
}

function replaceDataTS() {
  let data = fs.readFileSync('src/data.ts', 'utf8');
  
  // Mapping ids to keys in pexels
  const mappings = {
    "mousse-triple": "mousse-triple",
    "mousse-opium": "mousse-opium",
    "cake-ferrero": "cake-ferrero",
    "cake-blueberry": "cake-blueberry",
    "cake-sinful": "cake-sinful",
    "cheesecake-artisan": "cheesecake-artisan",
    "waffles-signature": "waffles-signature",
    "chocolate-burger": "chocolate-burger",
    "tandoori-chicken": "tandoori-chicken",
    "cheese-balls": "cheese-balls",
    "pasta-signature": "pasta-signature",
    "burger-classic-veg": "burger-classic-veg",
    "burger-mexican": "burger-mexican",
    "burger-paneer-makhani": "burger-paneer-makhani",
    "burger-fish": "burger-fish",
    "burger-jucy-lucy": "burger-jucy-lucy",
    "tea-amalfi": "tea-amalfi",
    "tea-moroccan": "tea-moroccan",
    "tea-chamomile": "tea-chamomile",
    "tea-green": "tea-green",
    "tea-breakfast": "tea-breakfast",
    "coffee-specialty": "coffee-specialty"
  };

  for (const [id, key] of Object.entries(mappings)) {
    // We are replacing the image line inside the block of the specific item id
    // This regex looks for the id block and replaces the image URL inside it.
    const regex = new RegExp(`(id:\\s*"${id}"[\\s\\S]*?image:\\s*")[^"]+(")`, 'g');
    data = data.replace(regex, `$1${pexels[key]}$2`);
  }
  
  fs.writeFileSync('src/data.ts', data);
}

function replaceComponents() {
  // Hero
  let hero = fs.readFileSync('src/components/Hero.tsx', 'utf8');
  hero = hero.replace(/(src=")[^"]+(" \/\* DEMO STOCK IMAGE — swap for real owner photography before launch \*\/)/, `$1${pexels["hero-cake"]}$2`);
  hero = hero.replace(/(src=")[^"]+(" \/\* DEMO STOCK IMAGE \*\/)/, `$1${pexels["hero-coffee"]}$2`);
  fs.writeFileSync('src/components/Hero.tsx', hero);

  // Ambiance
  let ambiance = fs.readFileSync('src/components/Ambiance.tsx', 'utf8');
  ambiance = ambiance.replace(/(filename="ambiance-interior\.webp"[\s\S]*?src=")[^"]+(")/, `$1${pexels["ambiance-interior"]}$2`);
  ambiance = ambiance.replace(/(filename="ambiance-ceramic-tea\.webp"[\s\S]*?src=")[^"]+(")/, `$1${pexels["ambiance-ceramic-tea"]}$2`);
  ambiance = ambiance.replace(/(filename="ambiance-staff-hospitality\.webp"[\s\S]*?src=")[^"]+(")/, `$1${pexels["ambiance-staff"]}$2`);
  // Note: the regex above is slightly flawed because src is BEFORE filename. 
  // Let's just do a simpler replace since they are in order:
  let parts = fs.readFileSync('src/components/Ambiance.tsx', 'utf8');
  const urls = [pexels["ambiance-interior"], pexels["ambiance-ceramic-tea"], pexels["ambiance-staff"]];
  let i = 0;
  parts = parts.replace(/src="https:\/\/images\.unsplash\.com[^"]+"/g, () => {
    return `src="${urls[i++]}"`;
  });
  fs.writeFileSync('src/components/Ambiance.tsx', parts);

  // Reservation Form
  let resForm = fs.readFileSync('src/components/ReservationForm.tsx', 'utf8');
  resForm = resForm.replace(/src="https:\/\/images\.unsplash\.com[^"]+"/g, `src="${pexels["reservation-host"]}"`);
  fs.writeFileSync('src/components/ReservationForm.tsx', resForm);
  
  // index.html
  let index = fs.readFileSync('index.html', 'utf8');
  index = index.replace(/"image": "https:\/\/images\.unsplash\.com[^"]+"/, `"image": "${pexels["hero-cake"]}"`);
  fs.writeFileSync('index.html', index);
}

replaceDataTS();
replaceComponents();
console.log("Images applied successfully.");
