from pathlib import Path
import json

import nltk
from flask import Flask
from nltk.sentiment import SentimentIntensityAnalyzer

# The word list is stored next to this file, in the sentiment folder
nltk.data.path.append(str(Path(__file__).resolve().parent))

app = Flask("Sentiment Analyzer")

sia = SentimentIntensityAnalyzer()


@app.get('/')
def home():
    return "Welcome to the Sentiment Analyzer. \
    Use /analyze/text to get the sentiment"


@app.get('/analyze/<path:input_txt>')
def analyze_sentiment(input_txt):
    # The compound score goes from -1 (negative) to 1 (positive)
    compound = sia.polarity_scores(input_txt)["compound"]
    if compound >= 0.05:
        sentiment = "positive"
    elif compound <= -0.05:
        sentiment = "negative"
    else:
        sentiment = "neutral"
    return json.dumps({"sentiment": sentiment})


if __name__ == "__main__":
    app.run()
