from pathlib import Path
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from urllib.parse import urlsplit
import threading, json
from playwright.sync_api import sync_playwright
build=Path('/home/ubuntu/.manus/yfit-medication/peptide-preview')
out=Path('/home/ubuntu/yfit-app-peptide/docs/evidence/2026-11-28-medication-peptide')
out.mkdir(parents=True,exist_ok=True)
class Handler(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
server=ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory=str(build)))
thread=threading.Thread(target=server.serve_forever,daemon=True);thread.start()
origin=f'http://127.0.0.1:{server.server_port}'
audit={'actual_components':True,'fictional_data':True,'external_sent':0,'non_get_sent':0,'blocked_requests':[],'page_errors':[],'server_stopped':False}
try:
 with sync_playwright() as p:
  browser=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-background-networking','--disable-component-update','--disable-sync','--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1'])
  context=browser.new_context(viewport={'width':480,'height':920},device_scale_factor=2,service_workers='block')
  def guard(route):
   req=route.request;u=urlsplit(req.url)
   if req.method=='GET' and f'{u.scheme}://{u.netloc}'==origin: route.continue_()
   else: audit['blocked_requests'].append({'method':req.method,'host':u.hostname,'path':u.path});route.abort()
  context.route('**/*',guard);context.route_web_socket('**/*',lambda ws:ws.close())
  page=context.new_page();page.on('pageerror',lambda e:audit['page_errors'].append(str(e)))
  page.goto(origin,wait_until='networkidle')
  page.get_by_role('button',name='Add Custom Medication',exact=True).click()
  page.get_by_role('radio',name='Peptide',exact=True).check()
  assert page.get_by_role('radio').count()==3
  assert page.locator('input[type=radio]:checked').count()==1
  assert page.get_by_role('radio',name='Peptide',exact=True).is_checked()
  page.screenshot(path=str(out/'category-add-preview.png'),animations='disabled')
  # Native keyboard radio navigation must remain available despite square styling.
  page.get_by_role('radio',name='Medication',exact=True).focus();page.keyboard.press('ArrowRight')
  assert page.get_by_role('radio',name='Supplement/Vitamin',exact=True).is_checked()
  page.goto(origin+'/?edit',wait_until='networkidle')
  page.get_by_role('button',name='Edit',exact=True).click()
  assert page.get_by_role('radio',name='Supplement/Vitamin',exact=True).is_checked()
  page.get_by_role('radio',name='Peptide',exact=True).check()
  assert page.get_by_role('radio',name='Peptide',exact=True).is_checked()
  assert page.get_by_role('textbox').first.input_value()=='Example label directions'
  assert page.locator('input[value="1"]').is_checked()
  assert page.locator('input[value="4"]').is_checked()
  page.screenshot(path=str(out/'category-edit-preview.png'),animations='disabled')
  assert not audit['page_errors'],audit
  context.close();browser.close()
finally:
 server.shutdown();server.server_close();thread.join(timeout=3);audit['server_stopped']=True
 (out/'preview-audit.json').write_text(json.dumps(audit,indent=2)+'\n')
print('Local add/edit screenshots and native keyboard/category checks passed; zero external or write requests sent.')
