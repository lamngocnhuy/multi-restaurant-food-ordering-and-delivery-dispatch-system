from io import BytesIO
from time import perf_counter
from openpyxl import load_workbook

from test_workflows import login, ok


def test_admin_reports_filter_metrics_and_export_pdf_xlsx_within_five_seconds(api,db):
    login(api,'admin')
    dashboard=ok(api.get('/api/admin/dashboard'))
    order=dashboard['orders'][0]
    partner_id=order['suborders'][0]['restaurant_id']
    started=perf_counter()
    report=ok(api.get('/api/reports',params={'restaurant_id':partner_id,'status':order['status']}))
    assert perf_counter()-started<5
    assert {'gmv','new_users','new_partners','cancellation_rate','success_rate'}<=report['summary'].keys()
    assert report['top_dishes'] and report['peak_hours']

    for extension,content_type,signature in (
        ('pdf','application/pdf',b'%PDF'),
        ('xlsx','application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',b'PK'),
    ):
        started=perf_counter()
        response=api.get('/api/reports/export',params={'format':extension,'restaurant_id':partner_id})
        assert response.status_code==200
        assert response.headers['content-type'].startswith(content_type)
        assert response.content.startswith(signature)
        assert perf_counter()-started<5
        if extension=='xlsx':
            workbook=load_workbook(BytesIO(response.content),read_only=True)
            assert {'Summary','Orders','Top dishes','Peak hours'}<=set(workbook.sheetnames)
    assert api.get('/api/reports/export',params={'format':'csv'}).status_code==400


def test_driver_report_is_scoped_and_includes_earnings_and_reviews(api):
    driver=login(api,'driver')
    report=ok(api.get('/api/reports'))
    assert {'successful_deliveries','failed_deliveries','earnings','total_cod','average_rating','review_count'}<=report['summary'].keys()
    assert all(order.get('trip') and order['trip']['driver']['id']==driver['id'] for order in report['orders'])
    assert api.get('/api/reports',params={'restaurant_id':'not-owned'}).status_code==403


def test_customers_cannot_read_or_export_reports(api):
    login(api,'customer')
    assert api.get('/api/reports').status_code==403
    assert api.get('/api/reports/export?format=pdf').status_code==403
