"""Customer address lookup translates their chosen location into a street address."""
import json
from urllib.error import URLError

import api.routes as routes
from test_workflows import login


def test_reverse_geocoding_returns_address_and_uses_identifying_agent(api,monkeypatch):
    login(api)
    requests=[]

    class Response:
        def __enter__(self):return self
        def __exit__(self,*args):return None
        def read(self):return json.dumps({'display_name':'1 Nguyễn Huệ, District 1, Ho Chi Minh City'}).encode()

    def fake_urlopen(request,timeout):
        requests.append((request,timeout))
        return Response()

    monkeypatch.setattr(routes,'urlopen',fake_urlopen)
    response=api.post('/api/delivery/reverse-geocode',json={'lat':10.7769,'lng':106.7009})
    assert response.status_code==200
    assert response.json()['address']=='1 Nguyễn Huệ, District 1, Ho Chi Minh City'
    assert requests[0][1]==5
    assert requests[0][0].get_header('User-agent').startswith('GatherFoodDelivery/')


def test_reverse_geocoding_reports_provider_failure(api,monkeypatch):
    login(api)
    def fail_lookup(request,timeout):
        raise URLError('offline')

    monkeypatch.setattr(routes,'urlopen',fail_lookup)
    response=api.post('/api/delivery/reverse-geocode',json={'lat':10.7769,'lng':106.7009})
    assert response.status_code==503
    assert 'Enter it manually' in response.json()['detail']
