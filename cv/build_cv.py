"""Builds assets/Diego-Orellana-CV.pdf (one page, Letter, selectable text,
standard Helvetica so the file stays tiny). Run: python3 cv/build_cv.py"""
from reportlab.lib.pagesizes import letter
from reportlab.lib.units import inch
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_RIGHT
from reportlab.platypus import SimpleDocTemplate, Paragraph, Table, TableStyle, Spacer, HRFlowable
import os

INK, SOFT, FAINT, EM, LINE = (colors.HexColor(x) for x in ("#142019", "#4a554e", "#7d867f", "#137A52", "#d9dfda"))
H, HB = "Helvetica", "Helvetica-Bold"
def S(name, **kw):
    base = dict(fontName=H, fontSize=9.2, leading=13, textColor=INK)
    base.update(kw); return ParagraphStyle(name, **base)

name = S("name", fontName=HB, fontSize=27, leading=29)
role = S("role", fontSize=11.5, leading=15, textColor=EM)
contact = S("contact", fontSize=8.6, leading=12.6, textColor=SOFT, alignment=TA_RIGHT)
summary = S("summary", fontSize=9.8, leading=14)
h2 = S("h2", fontName=HB, fontSize=8, leading=10, textColor=EM)
item = S("item", fontSize=9.2, leading=12.2)
small = S("small", fontSize=8, leading=11, textColor=FAINT)
jt = S("jt", fontName=HB, fontSize=9.8, leading=13)
jd = S("jd", fontSize=8.3, leading=13, textColor=FAINT, alignment=TA_RIGHT)
bul = S("bul", fontSize=9.2, leading=12.6, textColor=SOFT, leftIndent=11, bulletIndent=1)
proj = S("proj", fontSize=9.2, leading=12.8, textColor=SOFT)

def head(t): return [Paragraph(t.upper(), h2), Spacer(1, 2), HRFlowable(width="100%", thickness=.6, color=LINE, spaceAfter=5)]
def lst(items): return [Paragraph(i, item) for i in items]
def job(title, org, date, bullets):
    t = Table([[Paragraph(f'{title} <font name="Helvetica" color="#4a554e">· {org}</font>', jt), Paragraph(date, jd)]],
              colWidths=[3.85*inch, 1.3*inch], style=[("VALIGN", (0,0), (-1,-1), "BOTTOM"), ("LEFTPADDING",(0,0),(-1,-1),0), ("RIGHTPADDING",(0,0),(-1,-1),0), ("TOPPADDING",(0,0),(-1,-1),0), ("BOTTOMPADDING",(0,0),(-1,-1),0)])
    return [t, Spacer(1, 2)] + [Paragraph(b, bul, bulletText="•") for b in bullets] + [Spacer(1, 8)]

left = (head("Skills") + lst(["Product Design", "UX Strategy", "UI Design", "Design Systems", "Prototyping", "User Research", "Usability Testing", "User Flows", "UX Writing", "Product Strategy", "Problem Solving", "Stakeholder Management", "Team Leadership"]) + [Spacer(1, 9)]
      + head("Tools") + lst(["Figma", "Miro", "Claude", "Project management tools"]) + [Spacer(1, 9)]
      + head("Education") + [Paragraph("<b>B.A. Communication &amp; Design</b>", item), Paragraph("Universidad Galileo · 2019 – 2022", small), Paragraph("Cum Laude", small), Spacer(1, 9)]
      + head("Courses") + [Paragraph("UX-PM, Levels 1, 2 and 3", item), Paragraph("Usuaria · March – July 2025", small), Spacer(1, 9)]
      + head("Languages") + [Paragraph('Spanish <font size=8 color="#7d867f">· Native</font>', item), Paragraph('English <font size=8 color="#7d867f">· Advanced</font>', item)])

right = (head("Experience")
  + job("Product Designer (UX/UI)", "Banco G&amp;T Continental", "Aug 2024 – Present", [
      "Design and evolve digital platforms for financial products, creating and optimizing key user-centered flows.",
      "Lead functional and visual redesigns and help define the design system, improving interface consistency across products.",
      "Partner with product and development teams to reduce friction and deliver clear, scalable experiences aligned with business objectives."])
  + job("UX/UI Designer", "Golán", "Feb 2024 – Aug 2024", [
      "Redesigned digital interfaces based on user research and analysis of existing flows.",
      "Identified usability and experience improvement opportunities and proposed design solutions, working with development teams for effective implementation."])
  + job("Graphic Designer", "Graphic-Art", "2015 – 2023", [
      "Designed products and physical packaging, developing visual solutions aligned with brand identity and printing and production requirements.",
      "Ensured visual coherence and commercial viability from concept to production."])
  + job("UX/UI Designer, Thesis", "Blue Medical", "2022", [
      "Analyzed and evaluated existing mobile applications, proposing usability and user-experience improvements grounded in UX principles and collaborative work."])
  + head("Selected work")
  + [Paragraph('<font name="Helvetica-Bold" color="#142019">Vivienda GTC</font> <font size=8 color="#7d867f">2025</font> — Real estate landing that centralizes 280+ housing projects in Guatemala, with 100% digital mortgage prequalification.', proj), Spacer(1, 4),
     Paragraph('<font name="Helvetica-Bold" color="#142019">Vehicle Marketplace</font> <font size=8 color="#7d867f">2025</font> — End-to-end journey from browsing to quote and immediate prequalification, plus dealership onboarding and advisor scheduling flows.', proj), Spacer(1, 4),
     Paragraph('<font name="Helvetica-Bold" color="#142019">Tipo de Cambio</font> <font size=8 color="#7d867f">2025</font> — Real-time USD to GTQ exchange rate section built for clarity and trust.', proj), Spacer(1, 4),
     Paragraph('<font name="Helvetica-Bold" color="#142019">Portal Archivo</font> <font size=8 color="#7d867f">2026</font> — Role-based document management platform that replaces manual archival processes with traceable digital workflows.', proj)])

W = 8.5*inch - 1.1*inch
header = Table([[[Paragraph("Diego Orellana", name), Spacer(1, 4), Paragraph("Product Designer · UX/UI", role)],
                 [Paragraph("<b>daorellanamgt@gmail.com</b>", contact), Paragraph("diegorellana-navy.vercel.app", contact), Paragraph("linkedin.com/in/daorellanamgt", contact), Paragraph("Guatemala City, Guatemala", contact)]]],
               colWidths=[W - 2.6*inch, 2.6*inch],
               style=[("VALIGN", (0,0), (-1,-1), "BOTTOM"), ("LEFTPADDING",(0,0),(-1,-1),0), ("RIGHTPADDING",(0,0),(-1,-1),0), ("BOTTOMPADDING",(0,0),(-1,-1),9), ("LINEBELOW", (0,0), (-1,0), 1.8, INK)])
body = Table([[left, "", right]], colWidths=[1.95*inch, .3*inch, W - 2.25*inch],
             style=[("VALIGN", (0,0), (-1,-1), "TOP"), ("LEFTPADDING",(0,0),(-1,-1),0), ("RIGHTPADDING",(0,0),(-1,-1),0), ("TOPPADDING",(0,0),(-1,-1),0)])

out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets", "Diego-Orellana-CV.pdf")
doc = SimpleDocTemplate(out, pagesize=letter, leftMargin=.55*inch, rightMargin=.55*inch, topMargin=.5*inch, bottomMargin=.45*inch,
                        title="Diego Orellana — Product Designer CV", author="Diego Orellana")
doc.build([header, Spacer(1, 11), Paragraph("Product and UX/UI designer focused on creating and evolving digital platforms for fintech, real estate and digital marketplaces. Experienced in user-centered design, design systems and flow optimization, working closely with product and engineering teams to reduce friction and improve conversion.", summary), Spacer(1, 13), body])
print(out)
