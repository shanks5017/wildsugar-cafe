import urllib.request
import re
import json

queries = {
    "mousse-triple": "chocolate mousse cake slice layered",
    "mousse-opium": "dark chocolate cake glaze",
    "cake-ferrero": "chocolate hazelnut cake",
    "cake-blueberry": "chocolate cake blueberries",
    "cake-sinful": "fudge cake",
    "cheesecake-artisan": "cheesecake slice",
    "waffles-signature": "waffle",
    "chocolate-burger": "chocolate dessert",
    "tandoori-chicken": "chicken skewers",
    "cheese-balls": "fried cheese balls",
    "pasta-signature": "creamy pasta",
    "burger-classic-veg": "veggie burger",
    "burger-mexican": "jalapeno burger",
    "burger-paneer-makhani": "paneer burger",
    "burger-fish": "fish burger",
    "burger-jucy-lucy": "double beef burger",
    "tea-amalfi": "lemon tea cup",
    "tea-moroccan": "mint tea cup",
    "tea-chamomile": "chamomile tea",
    "tea-green": "matcha tea cup",
    "tea-breakfast": "black tea cup",
    "coffee-specialty": "latte art ceramic cup",
    "ambiance-interior": "cafe interior rustic",
    "ambiance-ceramic-tea": "teapot pouring tea",
    "ambiance-staff": "waitress serving cafe",
    "reservation-host": "cafe hostess",
    "hero-cake": "beautiful chocolate cake display",
    "hero-coffee": "artisan coffee cup top view"
}

results = {}

for key, query in queries.items():
    print(f"Searching: {query}")
    try:
        url = 'https://www.pexels.com/search/' + urllib.parse.quote(query) + '/'
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'})
        html = urllib.request.urlopen(req).read().decode('utf-8')
        
        # Pexels image URLs look like: https://images.pexels.com/photos/123456/pexels-photo-123456.jpeg
        matches = re.findall(r'images\.pexels\.com\/photos\/\d+\/pexels-photo-\d+\.jpeg', html)
        if matches:
            results[key] = "https://" + matches[0] + "?auto=compress&cs=tinysrgb&w=600&h=450&dpr=1"
            print(f" Found: {results[key]}")
        else:
            results[key] = ""
            print(" No matches found.")
    except Exception as e:
        print(f" Error: {e}")
        results[key] = ""

with open("pexels_map.json", "w") as f:
    json.dump(results, f, indent=2)
