from io import BytesIO
import unicodedata

from openpyxl import Workbook
from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import A4, landscape
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle


def _pdf_text(value):
    return unicodedata.normalize('NFKD', str(value)).encode('ascii', 'ignore').decode('ascii')


def xlsx_report(report):
    workbook=Workbook()
    summary=workbook.active
    summary.title='Summary'
    summary.append(['Metric','Value'])
    for key,value in report['summary'].items():
        if isinstance(value,(dict,list)):continue
        summary.append([key,value])
    summary.freeze_panes='A2'
    summary.column_dimensions['A'].width=28
    summary.column_dimensions['B'].width=22

    orders=workbook.create_sheet('Orders')
    orders.append(['Order code','Created at','Status','Restaurants','Payment','Total VND','Refund VND'])
    for order in report['orders']:
        restaurants=', '.join(sub['restaurant_name'] for sub in order['suborders'])
        orders.append([order['code'],order['created_at'],order['status'],restaurants,order['payment_method'],order['total'],order['refund_amount']])
    orders.freeze_panes='A2'
    for column,width in {'A':18,'B':28,'C':18,'D':36,'E':16,'F':16,'G':16}.items():
        orders.column_dimensions[column].width=width

    dishes=workbook.create_sheet('Top dishes')
    dishes.append(['Dish','Quantity','Revenue VND'])
    for item in report.get('top_dishes',[]):
        dishes.append([item['name'],item['quantity'],item['revenue']])

    hours=workbook.create_sheet('Peak hours')
    hours.append(['Hour (Vietnam time)','Orders'])
    for item in report.get('peak_hours',[]):
        hours.append([item['hour'],item['orders']])

    output=BytesIO()
    workbook.save(output)
    return output.getvalue()


def pdf_report(report):
    output=BytesIO()
    document=SimpleDocTemplate(output,pagesize=landscape(A4),rightMargin=12*mm,leftMargin=12*mm,topMargin=12*mm,bottomMargin=12*mm,title='Gather operations report')
    styles=getSampleStyleSheet()
    styles.add(ParagraphStyle(name='ReportTitle',parent=styles['Title'],alignment=TA_CENTER,fontSize=18,leading=22))
    story=[Paragraph('Gather operations report',styles['ReportTitle']),Spacer(1,6*mm)]
    summary_rows=[['Metric','Value']]
    for key,value in report['summary'].items():
        if isinstance(value,(dict,list)):continue
        summary_rows.append([_pdf_text(key.replace('_',' ').title()),_pdf_text(value)])
    table=Table(summary_rows,colWidths=[75*mm,55*mm],repeatRows=1)
    table.setStyle(TableStyle([
        ('BACKGROUND',(0,0),(-1,0),colors.HexColor('#287b4b')),
        ('TEXTCOLOR',(0,0),(-1,0),colors.white),
        ('GRID',(0,0),(-1,-1),0.3,colors.HexColor('#cbd3cc')),
        ('PADDING',(0,0),(-1,-1),5),
        ('VALIGN',(0,0),(-1,-1),'TOP'),
    ]))
    story.extend([table,Spacer(1,7*mm),Paragraph('Order history',styles['Heading2'])])
    rows=[['Order','Created','Status','Restaurant','Payment','Total VND']]
    for order in report['orders']:
        restaurant=', '.join(sub['restaurant_name'] for sub in order['suborders'])
        rows.append([
            _pdf_text(order['code']),
            _pdf_text(order['created_at']),
            _pdf_text(order['status']),
            _pdf_text(restaurant),
            _pdf_text(order['payment_method']),
            _pdf_text(order['total']),
        ])
    if len(rows)==1:rows.append(['No orders','','','','',''])
    history=Table(rows,colWidths=[28*mm,38*mm,30*mm,70*mm,25*mm,28*mm],repeatRows=1)
    history.setStyle(TableStyle([
        ('BACKGROUND',(0,0),(-1,0),colors.HexColor('#e8efe9')),
        ('GRID',(0,0),(-1,-1),0.3,colors.HexColor('#cbd3cc')),
        ('VALIGN',(0,0),(-1,-1),'TOP'),
        ('FONTSIZE',(0,0),(-1,-1),8),
        ('PADDING',(0,0),(-1,-1),4),
    ]))
    story.append(history)
    document.build(story)
    return output.getvalue()


def export_report(report,format_):
    if format_=='xlsx':
        return xlsx_report(report),'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet','xlsx'
    return pdf_report(report),'application/pdf','pdf'
