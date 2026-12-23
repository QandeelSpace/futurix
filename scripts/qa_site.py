"""Browser QA for the local development site. Requires npm run dev on port 3000."""
import base64
import json
import subprocess
import tempfile
import time
from pathlib import Path

import requests
import websocket

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "deliverables" / "corporate" / "qa" / "site"
OUT.mkdir(parents=True, exist_ok=True)
chrome = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
profile = tempfile.mkdtemp(prefix="futurix-site-qa-")
proc = subprocess.Popen([chrome,"--headless","--disable-gpu","--no-first-run","--remote-allow-origins=*","--remote-debugging-port=9231",f"--user-data-dir={profile}","about:blank"],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
try:
    for _ in range(60):
        try:
            pages=requests.get("http://127.0.0.1:9231/json",timeout=1).json()
            if pages:break
        except Exception:time.sleep(.1)
    ws=websocket.create_connection(pages[0]["webSocketDebuggerUrl"],origin="http://localhost:9231",timeout=30)
    ident=0
    def call(method,params=None):
        global ident
        ident+=1;key=ident
        ws.send(json.dumps({"id":key,"method":method,"params":params or {}}))
        while True:
            response=json.loads(ws.recv())
            if response.get("id")==key:
                if "error" in response:raise RuntimeError(response["error"])
                return response.get("result",{})
    def value(expression):return call("Runtime.evaluate",{"expression":expression,"returnByValue":True})["result"].get("value")
    def navigate(route,width=1440,height=900):
        call("Emulation.setDeviceMetricsOverride",{"width":width,"height":height,"deviceScaleFactor":1,"mobile":False})
        call("Page.navigate",{"url":"http://localhost:3000"+route})
        time.sleep(1.4)
        return value("({path:location.pathname,width:innerWidth,scroll:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,title:document.title,h1:document.querySelector('h1')?.textContent,lang:document.documentElement.lang,dir:document.documentElement.dir})")
    def capture(name,full=True):
        data=call("Page.captureScreenshot",{"format":"png","captureBeyondViewport":full,"fromSurface":True})["data"]
        (OUT/f"{name}.png").write_bytes(base64.b64decode(data))
    results=[]
    for width,height in [(390,844),(768,1024),(1440,900),(1920,1080)]:
        m=navigate("/",width,height);capture(f"home-en-{width}");assert m["scroll"]<=m["width"],m;results.append(m)
    m=navigate("/",390,844)
    value("document.querySelector('.fx-lang').click()")
    time.sleep(1.5)
    ar=value("({lang:document.documentElement.lang,dir:document.documentElement.dir,h1:document.querySelector('h1').textContent,scroll:document.documentElement.scrollWidth,width:innerWidth})")
    assert ar["lang"]=="ar" and ar["dir"]=="rtl" and ar["scroll"]<=ar["width"],ar
    capture("home-ar-390");results.append(ar)
    m=navigate("/",1440,900);capture("home-ar-1440");assert m["scroll"]<=m["width"],m
    value("document.querySelector('.fx-menu-toggle').click()")
    assert value("document.querySelector('.fx-menu-toggle').getAttribute('aria-expanded')")=="true"
    capture("mega-ar-1440",False)
    value("document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}))")
    assert value("document.querySelector('.fx-menu-toggle').getAttribute('aria-expanded')")=="false"
    value("document.querySelector('.fx-lang').click()")
    time.sleep(.2)
    m=navigate("/capabilities",1440,900);assert m["scroll"]<=m["width"],m
    value("Array.from(document.querySelectorAll('.fx-matrix-nav button')).find(e=>e.textContent.includes('Cybersecurity')).click()")
    assert value("document.querySelector('.fx-matrix-content h2').textContent")=="Cybersecurity"
    capture("matrix-cybersecurity-1440")
    value("document.querySelector('.fx-matrix-nav button[aria-selected=true]').focus();document.activeElement.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowDown',bubbles:true}))")
    assert "Quality Engineering" in value("document.querySelector('.fx-matrix-content h2').textContent")
    results.append({"matrixKeyboardArrow":"passed"})
    m=navigate("/capabilities",390,844);assert m["scroll"]<=m["width"],m;capture("matrix-390")
    for route,name in [("/services/software-engineering","service"),("/teams","teams"),("/partnerships","partnerships"),("/contact","contact")]:
        m=navigate(route,390,844);assert m["scroll"]<=m["width"],m;capture(name+"-390");results.append(m)
    m=navigate("/contact",1440,900);capture("contact-1440")
    call("Emulation.setEmulatedMedia",{"features":[{"name":"prefers-reduced-motion","value":"reduce"}]})
    m=navigate("/",1440,900)
    duration=value("getComputedStyle(document.querySelector('.fx-hero-art img')).animationDuration")
    assert duration=="1e-05s" or duration=="0.00001s" or duration=="0.01ms",duration
    results.append({"reducedMotionDuration":duration})
    for filename in ["Futurix-Group-Corporate-Profile.pdf","Futurix-Group-Service-Catalog.pdf","Futurix-Group-Partnership-Deck.pdf"]:
        local=(ROOT/"deliverables"/"corporate"/filename).read_bytes()
        assert local[:4]==b"%PDF"
        response=requests.get("http://localhost:3000/corporate/"+filename,timeout=10)
        assert response.status_code==404,(filename,response.status_code)
        results.append({"publication":filename,"localBytes":len(local),"publicStatus":response.status_code})
    invalid=requests.post("http://localhost:3000/api/contact",json={"name":"A","email":"bad","message":"short"},timeout=10)
    assert invalid.status_code==400,invalid.status_code
    results.append({"invalidContactStatus":invalid.status_code})
    data=json.loads((ROOT/"deliverables"/"corporate"/"capabilities-source.json").read_text(encoding="utf-8"))
    for service in data["services"]:
        response=requests.get("http://localhost:3000/services/"+service["slug"],timeout=10)
        assert response.status_code==200,(service["slug"],response.status_code)
    results.append({"serviceDetailRoutes":len(data["services"]),"status":200})
    robots=requests.get("http://localhost:3000/robots.txt",timeout=10).text
    assert "Disallow: /" in robots
    results.append({"robots":"blocked pending approval"})
    (OUT/"results.json").write_text(json.dumps(results,indent=2),encoding="utf-8")
    print(json.dumps(results,indent=2))
    ws.close()
finally:proc.terminate()
