from typing import List, Dict

MOCK_PROFILES: List[Dict] = [
    {
        "id": 1,
        "name": "Alex Kumar",
        "username": "alexkumar99",
        "platform": "tiktok",
        "bio": "Tech enthusiast | Creator | Based in NY 🗽",
        "image_url": "https://i.pravatar.cc/150?u=alexkumar99",
        "links": ["linktr.ee/alexkumar"]
    },
    {
        "id": 2,
        "name": "Alex Kumar",
        "username": "alex_k_01",
        "platform": "snapchat",
        "bio": "👻 alex_k_01",
        "image_url": "https://i.pravatar.cc/150?u=alex_k_01",
        "links": []
    },
    {
        "id": 3,
        "name": "Alexandra Kumar",
        "username": "alexkumar_official",
        "platform": "facebook",
        "bio": "Living my best life. Work hard, play hard.",
        "image_url": "https://i.pravatar.cc/150?u=alexkumar_official",
        "links": ["twitter.com/alexkumar"]
    },
    {
        "id": 4,
        "name": "John Smith",
        "username": "jsmith_codes",
        "platform": "instagram",
        "bio": "Software Engineer @ TechCorp | Runner 🏃‍♂️",
        "image_url": "https://i.pravatar.cc/150?u=jsmith_codes",
        "links": ["github.com/jsmith"]
    },
    {
        "id": 5,
        "name": "Johnny Smith",
        "username": "johnny.smith",
        "platform": "tiktok",
        "bio": "Just here for the memes",
        "image_url": "https://i.pravatar.cc/150?u=johnny.smith",
        "links": []
    },
    {
        "id": 6,
        "name": "Sarah Jenkins",
        "username": "sjenkins_art",
        "platform": "instagram",
        "bio": "Digital Artist | Commissions Open 🎨",
        "image_url": "https://i.pravatar.cc/150?u=sjenkins_art",
        "links": ["sjenkins.art"]
    },
    # Add more diverse profiles...
]

# Adding more profiles programmatically to reach ~50
first_names = ["James", "Mary", "Robert", "Patricia", "John", "Jennifer", "Michael", "Linda", "William", "Elizabeth"]
last_names = ["Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez"]
platforms = ["instagram", "tiktok", "facebook", "snapchat", "twitter"]

import random

for i in range(7, 60):
    fn = random.choice(first_names)
    ln = random.choice(last_names)
    name = f"{fn} {ln}"
    username = f"{fn.lower()}{ln.lower()}{random.randint(1, 99)}"
    platform = random.choice(platforms)
    MOCK_PROFILES.append({
        "id": i,
        "name": name,
        "username": username,
        "platform": platform,
        "bio": f"Hi, I'm {fn}! Loving {platform}.",
        "image_url": f"https://i.pravatar.cc/150?u={username}",
        "links": []
    })
