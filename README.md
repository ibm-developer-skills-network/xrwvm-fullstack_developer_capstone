# Best Cars: car dealership reviews

A web app to browse car dealerships by state, read their reviews and post new ones. Each review is marked as positive, neutral or negative.

Capstone project of the IBM Full Stack Software Developer Professional Certificate, started from the course template.

## Parts

| Part | Folder | Tools |
| --- | --- | --- |
| Web pages | `server/frontend` | React |
| Accounts, cars and API | `server/djangoapp` | Django, SQLite |
| Dealers and reviews API | `server/database` | Node.js, Express, MongoDB |
| Review sentiment | `server/djangoapp/microservices` | Flask, NLTK |

## Run

You need Docker, Node.js and Python 3.12 or newer.

1. Start the dealers and sentiment services:

   ```bash
   cd server/database
   docker compose up -d --build
   ```

2. Build the web pages:

   ```bash
   cd ../frontend
   npm ci
   npm run build
   ```

3. Start Django:

   ```bash
   cd ..
   pip install -r requirements.txt
   python manage.py migrate
   python manage.py runserver
   ```

Then open http://localhost:8000.

To use other service addresses, copy `server/djangoapp/.env.example` to `server/djangoapp/.env` and edit it.

## Test

```bash
cd server
python manage.py test
```
