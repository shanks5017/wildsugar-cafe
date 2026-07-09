const https = require('https');

const queries = ['chocolate+mousse+cake', 'ferrero+cake', 'blueberry+cake', 'cheesecake', 'waffle', 'chocolate+burger', 'tandoori+chicken+skewer', 'fried+cheese+balls', 'pasta', 'beef+burger', 'mexican+burger', 'fish+burger', 'lemon+tea', 'mint+tea', 'chamomile+tea', 'green+tea', 'black+tea', 'ceramic+coffee+cup', 'rustic+cafe+interior', 'waitress+serving+cafe'];

async function searchDuckDuckGo(query) {
  return new Promise(resolve => {
    https.get('https://html.duckduckgo.com/html/?q=site:unsplash.com/photos/+' + query, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' } }, res => {
      let body = '';
      res.on('data', d => body += d);
      res.on('end', () => {
        // extract unsplash.com/photos/xxxxx-ID
        const regex = /unsplash\.com\/photos\/[^\/]+?-([a-zA-Z0-9]{11})/g;
        let ids = [];
        let match;
        while ((match = regex.exec(body)) !== null) {
          ids.push(match[1]);
        }
        resolve([...new Set(ids)]);
      });
    });
  });
}

async function run() {
  const results = {};
  for (const q of queries) {
    results[q] = await searchDuckDuckGo(q);
    console.log(q + ': ' + results[q].length + ' found');
  }
  const fs = require('fs');
  fs.writeFileSync('ids.json', JSON.stringify(results, null, 2));
}
run();
