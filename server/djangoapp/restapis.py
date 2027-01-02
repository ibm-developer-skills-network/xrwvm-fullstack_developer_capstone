import logging
import os
from urllib.parse import quote

import requests
from dotenv import load_dotenv

load_dotenv()

logger = logging.getLogger(__name__)

TIMEOUT = 10
backend_url = os.getenv('backend_url', default="http://localhost:3030")
sentiment_analyzer_url = os.getenv(
    'sentiment_analyzer_url', default="http://localhost:5000/")


def get_request(endpoint, **kwargs):
    """Return the JSON answer of the dealers API, or None if it fails."""
    try:
        response = requests.get(
            backend_url + endpoint, params=kwargs, timeout=TIMEOUT)
        response.raise_for_status()
        return response.json()
    except requests.RequestException as err:
        logger.error("Dealers API request failed: %s", err)
        return None


def analyze_review_sentiments(text):
    """Return the sentiment of a review, or neutral if the service fails."""
    request_url = (
        sentiment_analyzer_url.rstrip("/") + "/analyze/" + quote(text, safe="")
    )
    try:
        response = requests.get(request_url, timeout=TIMEOUT)
        response.raise_for_status()
        return response.json()
    except requests.RequestException as err:
        logger.error("Sentiment request failed: %s", err)
        return {"sentiment": "neutral"}


def post_review(data_dict):
    """Save a review. Raises requests.RequestException if it is not saved."""
    response = requests.post(
        backend_url + "/insert_review", json=data_dict, timeout=TIMEOUT)
    response.raise_for_status()
    return response.json()
