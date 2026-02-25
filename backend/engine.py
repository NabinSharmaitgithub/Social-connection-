from thefuzz import fuzz
from typing import List, Dict
try:
    from .mock_data import MOCK_PROFILES
except ImportError:
    from mock_data import MOCK_PROFILES

def calculate_score(query_name: str, query_platform: str, profile: Dict) -> float:
    # Skip if it's the same platform and same username (optional, but usually we want to find OTHER platforms)

    # Name similarity
    name_score = fuzz.token_sort_ratio(query_name.lower(), profile["name"].lower())

    # Username similarity (often people use similar usernames across platforms)
    # If we had a query username, we'd compare it.
    # For now, let's assume if they search "John Smith", we also check "johnsmith"
    query_username_guess = query_name.lower().replace(" ", "")
    username_score = fuzz.ratio(query_username_guess, profile["username"].lower())

    # Bio similarity
    # In Phase 1, we might not have a query bio, but we can check if the name is in the bio
    bio_score = 0
    if query_name.lower() in profile["bio"].lower():
        bio_score = 100
    else:
        bio_score = fuzz.partial_ratio(query_name.lower(), profile["bio"].lower())

    # Weighted score
    # 30% Name, 40% Username, 30% Bio
    total_score = (name_score * 0.3) + (username_score * 0.4) + (bio_score * 0.3)

    return round(total_score, 2)

def search_profiles(name: str, platform: str) -> List[Dict]:
    results = []
    for profile in MOCK_PROFILES:
        # We want to find the person on OTHER platforms
        if profile["platform"].lower() == platform.lower():
            # If it's the same platform, it might be the "source" profile,
            # but usually we want to find them elsewhere.
            # For the demo, we'll include everything but the exact match if we knew it.
            pass

        score = calculate_score(name, platform, profile)

        if score > 50: # Threshold for showing in results
            results.append({
                **profile,
                "confidence_score": score
            })

    # Sort by confidence score
    results.sort(key=lambda x: x["confidence_score"], reverse=True)
    return results
