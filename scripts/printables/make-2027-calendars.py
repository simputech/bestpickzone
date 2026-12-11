"""Build the free 2027 printable calendars served from /printables/2027/.

Run: python3 scripts/printables/make-2027-calendars.py
Needs reportlab. Output PDFs carry no affiliate links (Amazon rules).
"""
import calendar
import datetime as dt
from pathlib import Path
from reportlab.lib.pagesizes import letter, landscape
from reportlab.pdfgen import canvas
from reportlab.lib import colors

YEAR = 2027
OUT = Path(__file__).resolve().parents[2] / 'public' / 'printables' / str(YEAR)
TEAL = colors.HexColor('#115e59')
GRAY = colors.HexColor('#6b7280')
LIGHT = colors.HexColor('#e5e7eb')
FOOT = 'Free printable from bestpickzone.com'


def nth_weekday(month, weekday, n):
    days = [d for d in calendar.Calendar().itermonthdates(YEAR, month) if d.month == month and d.weekday() == weekday]
    return days[n] if n >= 0 else days[n]


def holidays():
    h = {
        dt.date(YEAR, 1, 1): "New Year's Day",
        nth_weekday(1, 0, 2): 'Martin Luther King Jr. Day',
        dt.date(YEAR, 2, 14): "Valentine's Day",
        nth_weekday(2, 0, 2): "Presidents' Day",
        dt.date(YEAR, 3, 17): "St. Patrick's Day",
        nth_weekday(5, 6, 1): "Mother's Day",
        nth_weekday(5, 0, -1): 'Memorial Day',
        nth_weekday(6, 6, 2): "Father's Day",
        dt.date(YEAR, 6, 19): 'Juneteenth',
        dt.date(YEAR, 7, 4): 'Independence Day',
        nth_weekday(9, 0, 0): 'Labor Day',
        nth_weekday(10, 0, 1): "Columbus / Indigenous Peoples' Day",
        dt.date(YEAR, 10, 31): 'Halloween',
        dt.date(YEAR, 11, 11): 'Veterans Day',
        nth_weekday(11, 3, 3): 'Thanksgiving',
        dt.date(YEAR, 12, 24): 'Christmas Eve',
        dt.date(YEAR, 12, 25): 'Christmas Day',
        dt.date(YEAR, 12, 31): "New Year's Eve",
    }
    return h


def footer(c, w):
    c.setFont('Helvetica', 8)
    c.setFillColor(GRAY)
    c.drawCentredString(w / 2, 18, FOOT)


def monthly(path, firstweekday):
    w, h = landscape(letter)
    c = canvas.Canvas(str(path), pagesize=(w, h))
    c.setTitle(f'{YEAR} monthly calendar')
    hol = holidays()
    cal = calendar.Calendar(firstweekday)
    names = [calendar.day_name[(firstweekday + i) % 7] for i in range(7)]
    for m in range(1, 13):
        c.setFillColor(TEAL)
        c.setFont('Helvetica-Bold', 28)
        c.drawString(36, h - 56, f'{calendar.month_name[m]} {YEAR}')
        weeks = cal.monthdatescalendar(YEAR, m)
        left, right, top, bottom = 36, w - 36, h - 76, 40
        cw = (right - left) / 7
        c.setFont('Helvetica-Bold', 10)
        for i, n in enumerate(names):
            c.drawCentredString(left + cw * i + cw / 2, top - 14, n)
        gtop = top - 22
        rh = (gtop - bottom) / len(weeks)
        c.setStrokeColor(LIGHT)
        c.setLineWidth(1)
        for r, week in enumerate(weeks):
            for i, d in enumerate(week):
                x, y = left + cw * i, gtop - rh * (r + 1)
                c.rect(x, y, cw, rh)
                if d.month != m:
                    continue
                c.setFillColor(colors.black)
                c.setFont('Helvetica-Bold', 12)
                c.drawString(x + 5, y + rh - 15, str(d.day))
                if d in hol:
                    c.setFillColor(TEAL)
                    c.setFont('Helvetica', 7)
                    c.drawString(x + 5, y + rh - 26, hol[d][:34])
        footer(c, w)
        c.showPage()
    c.save()


def yearly(path):
    w, h = landscape(letter)
    c = canvas.Canvas(str(path), pagesize=(w, h))
    c.setTitle(f'{YEAR} yearly calendar')
    c.setFillColor(TEAL)
    c.setFont('Helvetica-Bold', 30)
    c.drawCentredString(w / 2, h - 52, f'{YEAR} Calendar')
    cal = calendar.Calendar(6)
    cols, rows = 4, 3
    bw, bh = (w - 72) / cols, (h - 100) / rows
    for m in range(1, 13):
        col, row = (m - 1) % cols, (m - 1) // cols
        x0, y0 = 36 + col * bw, h - 76 - row * bh
        c.setFillColor(TEAL)
        c.setFont('Helvetica-Bold', 13)
        c.drawString(x0 + 8, y0 - 14, calendar.month_name[m])
        cw = (bw - 16) / 7
        c.setFont('Helvetica-Bold', 8)
        c.setFillColor(GRAY)
        for i, n in enumerate('SMTWTFS'):
            c.drawCentredString(x0 + 8 + cw * i + cw / 2, y0 - 30, n)
        c.setFillColor(colors.black)
        c.setFont('Helvetica', 9)
        for r, week in enumerate(cal.monthdatescalendar(YEAR, m)):
            for i, d in enumerate(week):
                if d.month == m:
                    c.drawCentredString(x0 + 8 + cw * i + cw / 2, y0 - 44 - r * 13, str(d.day))
    footer(c, w)
    c.showPage()
    c.save()


def weekly(path):
    w, h = letter
    c = canvas.Canvas(str(path), pagesize=(w, h))
    c.setTitle('Weekly planner page')
    c.setFillColor(TEAL)
    c.setFont('Helvetica-Bold', 22)
    c.drawString(40, h - 56, 'Week of ____________________')
    days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
    top, bottom = h - 80, 150
    rh = (top - bottom) / 7
    c.setStrokeColor(LIGHT)
    for i, d in enumerate(days):
        y = top - rh * (i + 1)
        c.rect(40, y, w - 80, rh)
        c.setFillColor(TEAL)
        c.setFont('Helvetica-Bold', 11)
        c.drawString(48, y + rh - 16, d)
    c.setFillColor(TEAL)
    c.setFont('Helvetica-Bold', 11)
    c.drawString(40, 130, 'Top priorities')
    c.drawString(w / 2 + 10, 130, 'Notes')
    c.setStrokeColor(LIGHT)
    for i in range(4):
        y = 110 - i * 20
        c.line(40, y, w / 2 - 20, y)
        c.line(w / 2 + 10, y, w - 40, y)
    footer(c, w)
    c.showPage()
    c.save()


if __name__ == '__main__':
    OUT.mkdir(parents=True, exist_ok=True)
    yearly(OUT / f'{YEAR}-yearly-calendar.pdf')
    monthly(OUT / f'{YEAR}-monthly-calendar-sunday-start.pdf', 6)
    monthly(OUT / f'{YEAR}-monthly-calendar-monday-start.pdf', 0)
    weekly(OUT / 'weekly-planner-page.pdf')
    for p in sorted(OUT.iterdir()):
        print(p.name, p.stat().st_size)
