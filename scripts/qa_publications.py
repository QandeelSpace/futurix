"""Validate every generated PDF page and editable PowerPoint slide."""
import json
import re
from pathlib import Path
import fitz
from pptx import Presentation

root=Path(__file__).resolve().parents[1]
out=root/"deliverables"/"corporate"
data=json.loads((out/"capabilities-source.json").read_text(encoding="utf-8"))
expected={"Futurix-Group-Corporate-Profile.pdf":22,"Futurix-Group-Service-Catalog.pdf":15,"Futurix-Group-Partnership-Deck.pdf":13}
report={"pdfs":{},"pptx":{}}
for filename,count in expected.items():
    document=fitz.open(out/filename)
    assert len(document)==count,(filename,len(document))
    issues=[]
    all_text=""
    for index,page in enumerate(document):
        text=page.get_text()
        all_text+=text
        if not text.strip():issues.append(f"Page {index+1} contains no selectable text")
        for block in page.get_text("dict")["blocks"]:
            for line in block.get("lines",[]):
                for span in line.get("spans",[]):
                    x0,y0,x1,y1=span["bbox"]
                    if x0 < -1 or y0 < -1 or x1 > page.rect.width+1 or y1 > page.rect.height+1:
                        issues.append(f"Page {index+1}: text outside page ({span['text'][:30]})")
    if "Service-Catalog" in filename:
        normalized=re.sub(r"\s+"," ",all_text)
        for service in data["services"]:
            if service["title"]["en"] not in normalized:issues.append("Missing domain: "+service["title"]["en"])
    report["pdfs"][filename]={"pages":len(document),"bytes":(out/filename).stat().st_size,"issues":issues}
    assert not issues,(filename,issues)

deck=Presentation(out/"Futurix-Group-Partnership-Deck.pptx")
assert len(deck.slides)==13
issues=[]
for i,slide in enumerate(deck.slides,1):
    if not any(shape.has_text_frame and shape.text.strip() for shape in slide.shapes):issues.append(f"Slide {i} has no editable text")
    for shape in slide.shapes:
        if shape.left < 0 or shape.top < 0 or shape.left+shape.width > deck.slide_width+10000 or shape.top+shape.height > deck.slide_height+10000:
            issues.append(f"Slide {i}: shape outside canvas")
report["pptx"]={"slides":len(deck.slides),"bytes":(out/"Futurix-Group-Partnership-Deck.pptx").stat().st_size,"issues":issues}
assert not issues,issues
(out/"qa"/"publication-checks.json").write_text(json.dumps(report,indent=2),encoding="utf-8")
print(json.dumps(report,indent=2))
