import json
from unittest.mock import patch

import requests
from django.contrib.auth.models import User
from django.test import TestCase

from .models import CarModel

REVIEW = {"name": "Sara", "dealership": 1, "review": "Great service"}


class CarsTests(TestCase):
    def test_first_request_loads_sample_cars(self):
        response = self.client.get('/djangoapp/get_cars')
        self.assertEqual(response.status_code, 200)
        self.assertEqual(len(response.json()['CarModels']), 15)
        for car in CarModel.objects.all():
            car.full_clean()


class AccountTests(TestCase):
    def test_login_checks_the_password(self):
        User.objects.create_user('sara', password='right-pass')
        for password, status in (('wrong', None),
                                 ('right-pass', 'Authenticated')):
            response = self.client.post(
                '/djangoapp/login',
                json.dumps({'userName': 'sara', 'password': password}),
                content_type='application/json')
            self.assertEqual(response.json().get('status'), status)


class ReviewTests(TestCase):
    def add_review(self):
        return self.client.post(
            '/djangoapp/add_review', json.dumps(REVIEW),
            content_type='application/json').json()['status']

    def test_visitors_cannot_post(self):
        self.assertEqual(self.add_review(), 403)

    @patch('djangoapp.restapis.requests.post')
    def test_failed_save_is_reported(self, post):
        self.client.force_login(User.objects.create_user('sara'))
        self.assertEqual(self.add_review(), 200)
        post.side_effect = requests.ConnectionError
        self.assertEqual(self.add_review(), 502)

    @patch('djangoapp.restapis.requests.get',
           side_effect=requests.ConnectionError)
    def test_page_answers_when_services_are_down(self, get):
        for path in ('get_dealers', 'dealer/1', 'reviews/dealer/1'):
            response = self.client.get('/djangoapp/' + path)
            self.assertEqual(response.json()['status'], 502)
