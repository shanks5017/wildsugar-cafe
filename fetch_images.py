import json
from duckduckgo_search import DDGS

queries = {
    "mousse-triple": "site:unsplash.com chocolate mousse cake slice layered",
    "mousse-opium": "site:unsplash.com dark chocolate mirror glaze cake",
    "cake-ferrero": "site:unsplash.com chocolate hazelnut cake rocher",
    "cake-blueberry": "site:unsplash.com chocolate cake blueberries",
    "cake-sinful": "site:unsplash.com fudge cake chocolate decadent",
    "cheesecake-artisan": "site:unsplash.com cheesecake slice",
    "waffles-signature": "site:unsplash.com liege waffle sugar",
    "chocolate-burger": "site:unsplash.com chocolate dessert creative",
    "tandoori-chicken": "site:unsplash.com chicken skewers grilled tandoori",
    "cheese-balls": "site:unsplash.com fried cheese balls croquettes",
    "pasta-signature": "site:unsplash.com creamy pasta dish",
    "burger-classic-veg": "site:unsplash.com veggie burger",
    "burger-mexican": "site:unsplash.com jalapeno avocado burger",
    "burger-paneer-makhani": "site:unsplash.com paneer burger grilled",
    "burger-fish": "site:unsplash.com fish burger fillet",
    "burger-jucy-lucy": "site:unsplash.com double cheese burger beef",
    "tea-amalfi": "site:unsplash.com lemon tea cup",
    "tea-moroccan": "site:unsplash.com mint tea cup leaves",
    "tea-chamomile": "site:unsplash.com chamomile tea cup yellow",
    "tea-green": "site:unsplash.com green tea cup matcha leaves",
    "tea-breakfast": "site:unsplash.com black tea english breakfast",
    "coffee-specialty": "site:unsplash.com specialty coffee ceramic cup latte art",
    "ambiance-interior": "site:unsplash.com cafe interior rustic warm wood",
    "ambiance-ceramic-tea": "site:unsplash.com ceramic teapot pouring tea cafe",
    "ambiance-staff": "site:unsplash.com waitress serving coffee cafe apron",
    "reservation-host": "site:unsplash.com cafe hostess portrait smiling",
    "hero-cake": "site:unsplash.com beautiful chocolate cake slice bakery display",
    "hero-coffee": "site:unsplash.com artisan coffee cup top view"
}

results = {}
ddgs = DDGS()

for key, query in queries.items():
    print(f"Searching: {query}")
    try:
        # Get image results
        images = list(ddgs.images(query, max_results=15))
        
        # Filter for unsplash URLs
        unsplash_urls = [img['image'] for img in images if 'images.unsplash.com/photo' in img['image']]
        
        if unsplash_urls:
            results[key] = unsplash_urls[0]
            print(f" Found: {unsplash_urls[0]}")
        else:
            # Fallback
            results[key] = images[0]['image'] if images else ""
            print(f" Found Fallback: {results[key]}")
    except Exception as e:
        print(f" Error: {e}")
        results[key] = ""

with open("image_map.json", "w") as f:
    json.dump(results, f, indent=2)
print("Done!")
