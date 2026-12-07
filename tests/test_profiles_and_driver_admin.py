"""Profile, address-book, driver onboarding and shift acceptance checks."""
from datetime import timedelta

from models.entities import now
from test_workflows import login, ok


def test_customer_can_edit_profile_and_manage_owned_default_addresses(api):
    user=login(api)
    updated=ok(api.patch('/api/auth/profile',json={'name':'Updated Customer','phone':'0900000000'}))['user']
    assert updated['name']=='Updated Customer'
    assert updated['phone']=='0900000000'

    first=ok(api.post('/api/addresses',json={'label':'Home','address':'10 Main Street, District 1','lat':10.77,'lng':106.7,'phone':'0900000000'}),201)['address']
    second=ok(api.post('/api/addresses',json={'label':'Work','address':'20 Office Road, District 3','lat':10.78,'lng':106.69,'phone':'0900000001'}),201)['address']
    assert first['is_default'] is True
    assert second['is_default'] is False
    ok(api.post(f"/api/addresses/{second['id']}/default"))
    addresses=ok(api.get('/api/addresses'))['addresses']
    assert next(a for a in addresses if a['id']==second['id'])['is_default'] is True
    assert next(a for a in addresses if a['id']==first['id'])['is_default'] is False

    api.post('/api/auth/logout')
    ok(api.post('/api/auth/register',json={'name':'Other Customer','email':'other-customer@example.com','password':'StrongPassword123'}),201)
    assert ok(api.get('/api/addresses'))['addresses']==[]
    assert api.delete(f"/api/addresses/{first['id']}").status_code==404
    assert user['role']=='customer'


def test_driver_application_requires_admin_review_before_driver_login(api):
    payload={'name':'New Driver','email':'new-driver@example.com','phone':'0901234567','password':'StrongPassword123'}
    result=ok(api.post('/api/driver-applications',json=payload),201)['application']
    assert result['status']=='pending'
    assert api.post('/api/driver-applications',json=payload).status_code==409
    assert api.post('/api/auth/login',json={'email':payload['email'],'password':payload['password']}).status_code==401

    login(api,'admin')
    reviewed=ok(api.post(f"/api/admin/driver-applications/{result['id']}/review",json={'status':'approved'}))['application']
    assert reviewed['status']=='approved'
    driver=ok(api.post('/api/auth/login',json={'email':payload['email'],'password':payload['password']}))['user']
    assert driver['role']=='driver'


def test_admin_schedules_non_overlapping_driver_shifts(api,db):
    login(api,'admin')
    drivers=ok(api.get('/api/admin/dashboard'))['drivers']
    driver=drivers[0]
    starts=now()+timedelta(days=2)
    ends=starts+timedelta(hours=4)
    first=ok(api.post('/api/admin/driver-shifts',json={'driver_id':driver['id'],'starts_at':starts.isoformat(),'ends_at':ends.isoformat(),'note':'Lunch shift'}),201)['shift']
    conflict=api.post('/api/admin/driver-shifts',json={'driver_id':driver['id'],'starts_at':(starts+timedelta(hours=1)).isoformat(),'ends_at':(ends+timedelta(hours=1)).isoformat()})
    assert conflict.status_code==409

    from models.entities import User
    login(api,'driver',email=db.get(User,driver['id']).email)
    shifts=ok(api.get('/api/driver/shifts'))['shifts']
    assert [s['id'] for s in shifts]==[first['id']]
    assert api.post('/api/admin/driver-shifts').status_code==403


