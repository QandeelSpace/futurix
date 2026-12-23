"""Build the editable Futurix PDF and PowerPoint publication set.

Source of service facts: src/lib/capabilities.ts -> capabilities-source.json.
All claims remain conditional until the business approval checklist is signed off.
"""
from __future__ import annotations

import json
from pathlib import Path
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A4, landscape
from reportlab.lib.utils import ImageReader
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "deliverables" / "corporate"
OUT.mkdir(parents=True, exist_ok=True)
DATA = json.loads((OUT / "capabilities-source.json").read_text(encoding="utf-8"))
SERVICES = DATA["services"]
TEAMS = DATA["teamGroups"]
MODELS = DATA["engagementModels"]
TECH = DATA["technologyGroups"]
MOTIF = ROOT / "public" / "futurix-core-d.png"
FONT_DIR = Path(r"C:\Windows\Fonts")
pdfmetrics.registerFont(TTFont("Futurix", str(FONT_DIR / "arial.ttf")))
pdfmetrics.registerFont(TTFont("FuturixBold", str(FONT_DIR / "arialbd.ttf")))

DARK = "#082b25"
DEEP = "#041d1b"
GREEN = "#116c57"
MINT = "#8ee7bf"
PAPER = "#edf2ec"
PALE = "#f8faf6"
INK = "#0c3027"
MUTED = "#526b5e"
WHITE = "#ffffff"

def en(item): return item["en"] if isinstance(item, dict) else str(item)
def rgb(code): return tuple(int(code[i:i+2], 16) for i in (1, 3, 5))
def color(c, value): c.setFillColor(value)

def text(c, value, x, y, width, size=11, leading=None, font="Futurix", fill=INK, max_lines=None):
    """Draw top-down wrapped text; return the next baseline."""
    leading = leading or size * 1.37
    c.setFont(font, size)
    c.setFillColor(fill)
    words = str(value).replace("\n", " \n ").split(" ")
    lines, current = [], ""
    for word in words:
        if word == "\n":
            lines.append(current)
            current = ""
            continue
        proposed = f"{current} {word}".strip()
        if current and pdfmetrics.stringWidth(proposed, font, size) > width:
            lines.append(current)
            current = word
        else:
            current = proposed
    if current: lines.append(current)
    if max_lines is not None: lines = lines[:max_lines]
    for line in lines:
        c.drawString(x, y, line)
        y -= leading
    return y

def rect(c, x, y, w, h, fill, stroke=None):
    c.setFillColor(fill)
    if stroke: c.setStrokeColor(stroke)
    c.rect(x, y, w, h, fill=1, stroke=bool(stroke))

def page(c, number, section, title, deck="CORPORATE PROFILE", dark=False):
    w, h = A4
    rect(c, 0, 0, w, h, DARK if dark else PAPER)
    rect(c, 0, h-9, w, 9, MINT)
    text(c, f"FUTURIX GROUP   /   {deck}", 42, h-45, w-84, 8, font="FuturixBold", fill=MINT if dark else GREEN)
    text(c, section.upper(), 42, h-74, w-84, 8, font="FuturixBold", fill=MINT if dark else GREEN)
    text(c, title, 42, h-116, w-84, 28, 32, "FuturixBold", WHITE if dark else INK, 2)
    c.setStrokeColor("#73a98e" if dark else "#bed1c3")
    c.line(42, 45, w-42, 45)
    text(c, "FOR WHAT COMES NEXT", 42, 30, 300, 7, font="FuturixBold", fill=MINT if dark else GREEN)
    text(c, f"{number:02d}", w-68, 30, 30, 7, font="FuturixBold", fill=MINT if dark else GREEN)

def card(c, x, top, w, h, title, body, n=None, dark=False):
    rect(c, x, top-h, w, h, "#0d4035" if dark else PALE, "#286b56" if dark else "#d0e0d2")
    if n: text(c, n, x+17, top-24, w-34, 8, font="FuturixBold", fill=MINT if dark else GREEN)
    title_y = top-48 if n else top-28
    next_y = text(c, title, x+17, title_y, w-34, 14, 17, "FuturixBold", WHITE if dark else INK, 3)
    text(c, body, x+17, next_y-13, w-34, 9, 13, fill="#cce6d7" if dark else MUTED, max_lines=max(3, int((h-(top-next_y)-30)/13)))

def note(c, value, y=68, dark=False):
    text(c, value, 42, y, A4[0]-84, 7.5, 10, fill="#a9cdb9" if dark else "#668273", max_lines=2)

PROFILE_NOTE = "Capabilities are proposed or existing site claims. Scope, technology expertise, specialist availability and delivery readiness require business approval before public use."

def build_profile():
    path = OUT / "Futurix-Group-Corporate-Profile.pdf"
    c = canvas.Canvas(str(path), pagesize=A4)
    w,h=A4
    # 01 cover
    rect(c,0,0,w,h,DEEP); rect(c,0,h-9,w,9,MINT)
    c.drawImage(ImageReader(str(MOTIF)), 145, 255, width=490, height=490, mask="auto", preserveAspectRatio=True)
    text(c,"FUTURIX GROUP / CORPORATE PROFILE",42,h-55,w-84,9,font="FuturixBold",fill=MINT)
    text(c,"One technology partner.",42,260,w-75,35,40,"FuturixBold",WHITE)
    text(c,"Multidisciplinary expertise. End-to-end delivery.",42,210,w-75,15,21,fill="#bfe1d0",max_lines=2)
    text(c,"FOR WHAT COMES NEXT",42,55,w-84,9,font="FuturixBold",fill=MINT); c.showPage()
    # 02 positioning
    page(c,2,"Positioning","The technology partner for complex needs",dark=False)
    text(c,"Futurix Group brings technical disciplines together around a defined organizational objective. The approach begins with the challenge, shapes the team, and sets a practical path from discovery to delivery and enablement.",42,650,w-84,13,20,max_lines=6)
    card(c,42,520,160,180,"13 service domains","A full, discoverable portfolio of proposed and existing-claim technology services.","01")
    card(c,217,520,160,180,"7 team disciplines","Specialist roles can be coordinated for approved engagements.","02")
    card(c,392,520,160,180,"8 engagement models","Project, team, advisory, managed and partnership structures.","03")
    note(c,PROFILE_NOTE); c.showPage()
    # 03 index
    page(c,3,"Capabilities","Thirteen technology service domains")
    for i,s in enumerate(SERVICES):
        col=i//7; row=i%7; x=42+col*260; y=645-row*70
        rect(c,x,y-56,245,58,PALE,"#d0e0d2")
        text(c,f"{i+1:02d}",x+12,y-17,24,8,font="FuturixBold",fill=GREEN)
        text(c,en(s["title"]),x+42,y-17,190,10,13,"FuturixBold",INK,2)
        text(c,en(s["group"]),x+42,y-45,185,7,fill=GREEN)
    note(c,PROFILE_NOTE); c.showPage()
    # 04 delivery
    page(c,4,"Delivery system","From first question to lasting capability",dark=True)
    steps=[("Discover","Frame outcomes, constraints and risks."),("Architect","Shape the solution, roles and controls."),("Build","Deliver in reviewable increments."),("Assure","Verify quality and security."),("Operate & evolve","Transfer knowledge and improve.")]
    for i,(head,body) in enumerate(steps):
        card(c,42,650-i*104,w-84,90,head,body,f"0{i+1}",True)
    note(c,PROFILE_NOTE,dark=True); c.showPage()
    # 05 teams
    page(c,5,"Technical teams","Multidisciplinary expertise, assembled to fit")
    for i,g in enumerate(TEAMS):
        col=i%2; row=i//2
        card(c,42+col*260,650-row*130,245,116,en(g["title"]),en(g["roles"]),f"0{i+1}")
    note(c,PROFILE_NOTE); c.showPage()
    # 06 technology
    page(c,6,"Technology expertise","Stacks follow the delivery need")
    for i,g in enumerate(TECH):
        col=i%3;row=i//3
        card(c,42+col*174,650-row*130,160,115,en(g["title"]),en(g["detail"])+"\n"+g["examples"],f"{i+1:02d}")
    note(c,"Named tools are examples pending approval; no vendor partnership is implied.");c.showPage()
    # 07-12 grouped capabilities
    groups=[
        ("Build","Engineering and digital product design",[0,6,7]),
        ("Protect & assure","Security and quality engineering",[1,2]),
        ("Intelligence","AI, automation and data",[3,5]),
        ("Operate","Cloud, infrastructure and operations",[4,8]),
        ("Advise","Consulting and transformation",[10,9]),
        ("Partner & enable","Outsourcing and technical learning",[11,12]),
    ]
    for n,(section,title,indices) in enumerate(groups,7):
        page(c,n,section,title,dark=n%2==0)
        dark=n%2==0
        for j,idx in enumerate(indices):
            s=SERVICES[idx]; top=650-j*(155 if len(indices)==3 else 225)
            card(c,42,top,w-84,140 if len(indices)==3 else 200,en(s["title"]),en(s["summary"])+"  Typical outputs: "+"; ".join(en(v) for v in s["deliverables"])+". Roles: "+"; ".join(en(v) for v in s["roles"]),f"{idx+1:02d}",dark)
        note(c,PROFILE_NOTE,dark=dark);c.showPage()
    # 13-14 models
    for n,subset in [(13,MODELS[:4]),(14,MODELS[4:])]:
        page(c,n,"Partnership models","Ways to work together" + (" / continued" if n==14 else ""),dark=n==14)
        for j,m in enumerate(subset):
            col=j%2;row=j//2
            card(c,42+col*260,650-row*245,245,225,en(m["title"]),"When: "+en(m["scenario"])+"  Team: "+en(m["structure"])+"  Governance: "+en(m["responsibility"]),f"{j+1+(0 if n==13 else 4):02d}",n==14)
        note(c,"Commercial terms, allocation, security and responsibilities are agreed for each opportunity.",dark=n==14);c.showPage()
    # 15 governance
    page(c,15,"Governance","Clear roles make flexible delivery work")
    for i,(a,b) in enumerate([("Scope","Objectives, deliverables and acceptance criteria are written before work begins."),("Team","The role mix, leadership and resource conditions are defined for the opportunity."),("Communication","Cadence, escalation and decision rights are agreed with the partner."),("Commercial flexibility","The model follows scope and agreement; no standard price or guarantee is implied.")]):
        card(c,42+(i%2)*260,650-(i//2)*245,245,225,a,b,f"0{i+1}")
    note(c,PROFILE_NOTE);c.showPage()
    # 16 quality
    page(c,16,"Quality engineering","Quality is a delivery control",dark=True)
    for i,(a,b) in enumerate([("Plan","Define acceptance criteria and risk-based coverage."),("Test","Combine functional, API, performance and accessibility checks as scoped."),("Review","Use evidence, peer review and defect prioritization."),("Release","Verify critical fixes and document the handover.")]):
        card(c,42+(i%2)*260,650-(i//2)*245,245,225,a,b,f"0{i+1}",True)
    note(c,PROFILE_NOTE,dark=True);c.showPage()
    # 17 security
    page(c,17,"Security","Security depends on authorization and context")
    text(c,"Futurix frames security work around approved scope, controlled access, agreed data handling and traceable remediation. Testing is performed only with explicit authorization.",42,650,w-84,13,20)
    for i,(a,b) in enumerate([("Assess","Identify relevant exposure and constraints."),("Protect","Define proportionate controls and hardening."),("Verify","Re-test approved findings and document status.")]):
        card(c,42+i*174,525,160,310,a,b,f"0{i+1}")
    note(c,PROFILE_NOTE);c.showPage()
    # 18 international partnership
    page(c,18,"International partnerships","A model for working across organizations",dark=True)
    text(c,"Technology companies, enterprises, consulting partners and delivery organizations can engage Futurix through project, team, white-label or strategic structures. Each structure requires agreed governance, security, communication and commercial terms.",42,650,w-84,13,20,fill=WHITE)
    for i,m in enumerate([MODELS[0],MODELS[1],MODELS[3],MODELS[6]]):
        card(c,42+(i%2)*260,500-(i//2)*180,245,160,en(m["title"]),en(m["scenario"]),f"0{i+1}",True)
    note(c,PROFILE_NOTE,dark=True);c.showPage()
    # 19 industry
    page(c,19,"Industry context","The business setting shapes the solution")
    for i,(a,b) in enumerate([("Enterprise technology","Integration, modernization, governance and complex workflows."),("Digital products","Product design, engineering and quality across a delivery lifecycle."),("Regulated environments","Risk-informed architecture and documented controls."),("Partner delivery","Capacity and governance for technology and consulting organizations.")]):
        card(c,42+(i%2)*260,650-(i//2)*245,245,225,a,b,f"0{i+1}")
    note(c,"Contexts are proposed solution lenses, not evidence of historical sector projects.");c.showPage()
    # 20 readiness
    page(c,20,"Readiness","What is confirmed before commitment")
    for i,(a,b) in enumerate([("Service scope","Exact offering, boundaries and acceptance criteria."),("Specialists","Role availability and sourcing model."),("Technology","Approved stack, platforms and proficiency."),("Delivery model","Governance, quality, security and commercial terms.")]):
        card(c,42+(i%2)*260,650-(i//2)*245,245,225,a,b,f"0{i+1}")
    note(c,PROFILE_NOTE);c.showPage()
    # 21 service index
    page(c,21,"Service index","A complete capability conversation",dark=True)
    for i,s in enumerate(SERVICES):
        col=i//7;row=i%7;x=42+col*260;y=650-row*72
        text(c,f"{i+1:02d}",x,y,28,8,font="FuturixBold",fill=MINT)
        text(c,en(s["title"]),x+36,y,205,10,13,"FuturixBold",WHITE,2)
    note(c,PROFILE_NOTE,dark=True);c.showPage()
    # 22 close
    rect(c,0,0,w,h,DEEP);rect(c,0,h-9,w,9,MINT)
    c.drawImage(ImageReader(str(MOTIF)),240,260,width=380,height=380,mask="auto",preserveAspectRatio=True)
    text(c,"FUTURIX GROUP / NEXT STEP",42,h-55,w-84,9,font="FuturixBold",fill=MINT)
    text(c,"Let's define what comes next.",42,250,w-84,35,42,"FuturixBold",WHITE,2)
    text(c,"Explore the capability matrix, discuss a scoped engagement, and confirm the team and delivery model together.",42,155,w-84,13,19,fill="#bfe0d0",max_lines=3)
    text(c,"futurixgroup.com",42,60,w-84,11,font="FuturixBold",fill=MINT)
    c.showPage();c.save();return path

def build_catalog():
    path=OUT/"Futurix-Group-Service-Catalog.pdf";c=canvas.Canvas(str(path),pagesize=A4);w,h=A4
    rect(c,0,0,w,h,DEEP);c.drawImage(ImageReader(str(MOTIF)),180,270,width=430,height=430,mask="auto")
    text(c,"FUTURIX GROUP / SERVICE CATALOG",42,h-55,w-84,9,font="FuturixBold",fill=MINT)
    text(c,"Technology capabilities.",42,250,w-84,36,42,"FuturixBold",WHITE)
    text(c,"Thirteen domains. One delivery conversation.",42,200,w-84,15,20,fill="#c7e7d6")
    text(c,"Scope and readiness require confirmation before commitment.",42,75,w-84,9,fill=MINT);c.showPage()
    page(c,2,"Catalog guide","How to use this catalog",deck="SERVICE CATALOG")
    text(c,"Each domain below outlines a potential service offer: technical disciplines, specialist roles, deliverables, applications, methodology, quality, security and engagement. This is a design and business-review publication, not a claim of guaranteed capacity.",42,645,w-84,13,20)
    card(c,42,505,245,250,"Explore","Use the index to identify a domain and compare its technical scope.","01")
    card(c,302,505,250,250,"Scope","Discuss availability, technology and delivery terms for the specific engagement.","02")
    note(c,PROFILE_NOTE);c.showPage()
    for i,s in enumerate(SERVICES,3):
        page(c,i,en(s["group"]),en(s["title"]),deck="SERVICE CATALOG",dark=i%2==0)
        dark=i%2==0;wcol=245
        text(c,en(s["summary"]),42,650,w-84,11,16,fill=WHITE if dark else INK,max_lines=3)
        sections=[("Technical capabilities",s["disciplines"]),("Specialist roles",s["roles"]),("Service offerings",s["offerings"]),("Relevant technologies",s["technologies"]),("Typical deliverables",s["deliverables"]),("Business applications",s["applications"])]
        for j,(head,vals) in enumerate(sections):
            col=j%2;row=j//2;x=42+col*260;top=570-row*126
            card(c,x,top,wcol,115,head,"; ".join(en(v) for v in vals),f"0{j+1}",dark)
        text(c,"METHOD",42,175,90,7,font="FuturixBold",fill=MINT if dark else GREEN)
        text(c,en(s["methodology"]),42,158,w-84,8.5,12,fill=WHITE if dark else MUTED,max_lines=2)
        text(c,"QUALITY  /  SECURITY  /  ENGAGEMENT",42,125,w-84,7,font="FuturixBold",fill=MINT if dark else GREEN)
        text(c,en(s["quality"])+" "+en(s["security"])+" Engagements: "+", ".join(en(v) for v in s["engagements"])+". "+en(s["availability"]),42,108,w-84,7.2,10,fill="#c8dfd1" if dark else MUTED,max_lines=4)
        note(c,PROFILE_NOTE,dark=dark);c.showPage()
    c.save();return path

SLIDES=[
    ("Futurix Group","One technology partner. Multidisciplinary expertise. End-to-end delivery.",["PARTNERSHIP PRESENTATION","For what comes next."]),
    ("Why partner with Futurix","A structured way to combine technical disciplines around a scoped business objective.",["13 discoverable service domains","7 team discipline groups","8 flexible engagement models"]),
    ("Technology service coverage","Breadth across build, protect, assure, intelligence, operate, design and enable.",[en(s["title"]) for s in SERVICES[:7]]),
    ("More capability domains","Additional services support enterprise, operations and partner delivery.",[en(s["title"]) for s in SERVICES[7:]]),
    ("Multidisciplinary teams","The role mix is shaped around the engagement and verified availability.",[en(g["title"])+": "+en(g["roles"]) for g in TEAMS[:4]]),
    ("Engineering & delivery disciplines","The operating team extends beyond software development.",[en(g["title"])+": "+en(g["roles"]) for g in TEAMS[4:]]),
    ("Technology expertise","Stack choices follow architecture, security, delivery and partner context.",[en(g["title"])+" — "+en(g["detail"]) for g in TECH[:6]]),
    ("From discovery to operations","Five reviewable stages align output, quality and handover.",["01 Discover outcomes and constraints","02 Architect solution and team","03 Build in increments","04 Assure quality and security","05 Operate, transfer and evolve"]),
    ("Quality and security","Control points are agreed before delivery begins.",["Acceptance criteria and review gates","Risk-based functional and non-functional checks","Authorized security work and controlled data handling","Documented findings, remediation and handover"]),
    ("Engagement models / 01","Choose the structure that fits the work.",[en(m["title"])+" — "+en(m["scenario"]) for m in MODELS[:4]]),
    ("Engagement models / 02","Partnership terms are shaped per opportunity.",[en(m["title"])+" — "+en(m["scenario"]) for m in MODELS[4:]]),
    ("Governance for international work","Define the working relationship before assigning resources.",["Team roles and delivery responsibilities","Communication cadence and escalation","Quality, security and access controls","Resource allocation and commercial terms"]),
    ("Let's define what comes next","A practical partnership conversation begins with the objective, scope and resource fit.",["Explore the capability matrix","Discuss the delivery model","Confirm availability and governance","futurixgroup.com"]),
]

def build_deck_pdf():
    path=OUT/"Futurix-Group-Partnership-Deck.pdf";w,h=landscape(A4);c=canvas.Canvas(str(path),pagesize=(w,h))
    for i,(title,subtitle,items) in enumerate(SLIDES,1):
        dark=i in (1,8,13);rect(c,0,0,w,h,DEEP if dark else PAPER);rect(c,0,h-8,w,8,MINT)
        if i in (1,13):c.drawImage(ImageReader(str(MOTIF)),w-450,60,width=500,height=500,mask="auto",preserveAspectRatio=True)
        text(c,"FUTURIX GROUP  /  PARTNERSHIP PRESENTATION",45,h-40,w-90,8,font="FuturixBold",fill=MINT if dark else GREEN)
        text(c,title,45,h-105,w-90,36 if i in (1,13) else 28,39,"FuturixBold",WHITE if dark else INK,2)
        text(c,subtitle,45,h-170,w-90,13,19,fill="#c9e7d8" if dark else MUTED,max_lines=2)
        if i not in (1,13):
            cols=2 if len(items)>4 else 1; cw=(w-105)/cols;rows=(len(items)+cols-1)//cols
            ch=min(75,(h-230)/rows-5)
            for j,item in enumerate(items):
                col=j//rows;row=j%rows;x=45+col*(cw+15);top=h-225-row*(ch+8)
                rect(c,x,top-ch,cw,ch,"#0c4034" if dark else PALE,"#2a6a55" if dark else "#c8daca")
                text(c,f"{j+1:02d}",x+14,top-22,30,8,font="FuturixBold",fill=MINT if dark else GREEN)
                text(c,item,x+48,top-23,cw-64,10,14,"FuturixBold",WHITE if dark else INK,3)
        text(c,f"{i:02d}  /  13",w-90,25,50,7,font="FuturixBold",fill=MINT if dark else GREEN)
        c.showPage()
    c.save();return path

def ppt_shape(slide,x,y,w,h,fill,line=None):
    sh=slide.shapes.add_shape(MSO_SHAPE.RECTANGLE,Inches(x),Inches(y),Inches(w),Inches(h))
    sh.fill.solid();sh.fill.fore_color.rgb=RGBColor(*rgb(fill));sh.line.fill.background() if not line else None
    if line:sh.line.color.rgb=RGBColor(*rgb(line))
    return sh
def ppt_text(slide,value,x,y,w,h,size=18,bold=False,fill=INK):
    box=slide.shapes.add_textbox(Inches(x),Inches(y),Inches(w),Inches(h))
    tf=box.text_frame;tf.word_wrap=True;tf.margin_left=0;tf.margin_right=0;tf.margin_top=0;tf.margin_bottom=0
    p=tf.paragraphs[0];p.text=value;p.font.name="Arial";p.font.size=Pt(size);p.font.bold=bold;p.font.color.rgb=RGBColor(*rgb(fill));return box
def build_pptx():
    path=OUT/"Futurix-Group-Partnership-Deck.pptx";prs=Presentation();prs.slide_width=Inches(13.333);prs.slide_height=Inches(7.5)
    for i,(title,subtitle,items) in enumerate(SLIDES,1):
        dark=i in (1,8,13);slide=prs.slides.add_slide(prs.slide_layouts[6]);bg=DEEP if dark else PAPER;fg=WHITE if dark else INK
        ppt_shape(slide,0,0,13.333,7.5,bg);ppt_shape(slide,0,0,13.333,.11,MINT)
        if i in (1,13):slide.shapes.add_picture(str(MOTIF),Inches(6.5),Inches(.8),width=Inches(6.5))
        ppt_text(slide,"FUTURIX GROUP / PARTNERSHIP PRESENTATION",.7,.35,11,.3,10,True,MINT if dark else GREEN)
        ppt_text(slide,title,.7,1.15,11.9,1.1,42 if i in (1,13) else 32,True,fg)
        ppt_text(slide,subtitle,.7,2.35,11.3,.7,18,False,"#c9e7d8" if dark else MUTED)
        if i not in (1,13):
            cols=2 if len(items)>4 else 1;rows=(len(items)+cols-1)//cols;cw=5.8 if cols==2 else 11.9;ch=min(.88,3.8/rows-.08)
            for j,item in enumerate(items):
                col=j//rows;row=j%rows;x=.7+col*6.0;y=3.02+row*(ch+.09)
                ppt_shape(slide,x,y,cw,ch,"#0c4034" if dark else PALE)
                ppt_text(slide,f"{j+1:02d}",x+.18,y+.13,.38,.25,10,True,MINT if dark else GREEN)
                ppt_text(slide,item,x+.65,y+.11,cw-.8,ch-.15,13 if len(item)<90 else 11,True,fg)
        ppt_text(slide,f"{i:02d} / 13",12.0,7.1,.8,.2,9,True,MINT if dark else GREEN)
        slide.notes_slide.notes_text_frame.text="Draft capability and resource statements require business approval before public distribution."
    prs.save(path);return path

if __name__=="__main__":
    profile = build_profile()
    catalog = build_catalog()
    pptx = build_pptx()
    try:
        import win32com.client
        app = win32com.client.DispatchEx("PowerPoint.Application")
        deck = app.Presentations.Open(str(pptx.resolve()), WithWindow=False)
        deck.SaveAs(str((OUT / "Futurix-Group-Partnership-Deck.pdf").resolve()), 32)
        deck.Close()
        app.Quit()
        deck_pdf = OUT / "Futurix-Group-Partnership-Deck.pdf"
    except Exception:
        deck_pdf = build_deck_pdf()
    for p in (profile, catalog, deck_pdf, pptx): print(p)
