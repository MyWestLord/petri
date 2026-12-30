# Collects entry-level remote jobs from the public Himalayas API (https://himalayas.app/api).
# Their rules: name Himalayas as the source, keep applicationLink unchanged, drop expired jobs, cache.
import json,re,time,html,sys,urllib.request,urllib.parse,urllib.error,collections
B='https://himalayas.app/jobs/api/search?';UA={'User-Agent':'entry-level-jobs-site/1.0','Accept':'application/json'}
T0=time.time();LIMIT=int(sys.argv[1]) if len(sys.argv)>1 else 1500
jobs={};calls=0;slow=0
def get(**p):
    global calls,slow
    for k in range(6):
        if time.time()-T0>LIMIT:return None
        try:
            calls+=1;r=urllib.request.urlopen(urllib.request.Request(B+urllib.parse.urlencode(p),headers=UA),timeout=40);d=json.load(r);time.sleep(1);return d
        except urllib.error.HTTPError as e:
            if e.code in(429,503):slow+=1;w=int(e.headers.get('Retry-After') or 20*(k+1));print('wait',w,p,flush=True);time.sleep(min(w,120))
            else:
                print('http',e.code,p,flush=True)
                if e.code in(400,401,403,404):return None
                time.sleep(5)
        except Exception as e:print('err',e,flush=True);time.sleep(5)
    return None
strip=lambda s:re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>',' | ',s or '')))
NO=re.compile(r"(no (?:prior |previous |specific |direct |formal |professional |sales |work |industry |relevant |teaching )*(?:experience|background)(?: \w+){0,2} (?:is |are )?(?:required|needed|necessary)|(?:prior |previous )?experience (?:is )?not (?:required|needed|necessary)|don.t need (?:any |prior )*experience|without (?:any |prior |previous )experience|\b0 ?(?:-|–|to) ?[12] years?)",re.I)
TR=re.compile(r"(paid training|we(?:.ll| will) (?:train|teach) you|we train|training (?:is |will be )?(?:fully )?provided|(?:full|comprehensive|complete|extensive|on-the-job|hands-on|thorough|structured|initial) (?:\w+ )?training|you(?:.ll| will) be trained|provide (?:all |the |full )*training|willing to train)",re.I)
YR=re.compile(r"(\d{1,2}) ?(?:\+|plus)?(?: ?(?:-|–|to) ?\d{1,2}\+?)? ?(?:years?|yrs?)(?:[^|]{0,40}?)(?:experience|exp\b)",re.I)
DG=re.compile(r"(bachelor|master.s|degree|diploma|licensed|licensure|board[- ]certified|\bMD\b|\bRN\b)",re.I)
CM=re.compile(r"(commission[- ]only|commission[- ]based|100% commission|1099|insurance agent|life insurance)",re.I)
def quote(t,m):
    a=max(t.rfind(x,0,m.start())+len(x) if t.rfind(x,0,m.start())>=0 else 0 for x in(' | ','. ','! ','? '))
    b=min([x for x in(t.find(y,m.end()) for y in(' | ','. ','! ','? ')) if x>0] or [len(t)]);q=t[a:b].strip(' .|-•*:')
    if len(q)>120:
        s=max(a,m.start()-35);q=t[s:s+115]
        if s>a:q=q[q.find(' ')+1:]
        q=q[:q.rfind(' ')]
    return q
def add(d,src):
    n=0
    for j in d.get('jobs',[]):
        g=j['guid']
        if g in jobs:continue
        n+=1;t=strip(j.get('description'));no,tr=NO.search(t),TR.search(t);yr=[int(x) for x in YR.findall(t)]
        jobs[g]=dict(u=j['applicationLink'],t=j['title'],c=j['companyName'],s=j.get('companySlug'),l=j.get('companyLogo') or '',a=j.get('minSalary'),b=j.get('maxSalary'),p=j.get('salaryPeriod'),k=j.get('currency'),e=j.get('employmentType'),r=j.get('seniority'),o=j.get('locationRestrictions') or [],g=(j.get('categories') or [])[:3],pg=(j.get('parentCategories') or [])[:2],d=j.get('pubDate'),x=j.get('expiryDate'),no=quote(t,no) if no else '',tr=quote(t,tr) if tr else '',y=max(yr) if yr else None,dg=1 if DG.search(t) else 0,cm=1 if CM.search(t) else 0,q=src)
    return n
def walk(name,maxp,**p):
    dry=i=0
    for i in range(1,maxp+1):
        d=get(page=i,**p)
        if not d or not d.get('jobs'):break
        if i==1:print(name,'total',d.get('totalCount'),flush=True)
        n=add(d,name);dry=dry+1 if n==0 else 0
        if dry>8:break
    print(name,'pages',i,'have',len(jobs),'t',int(time.time()-T0),flush=True)
walk('pay',700,seniority='Entry-level',sort='salaryDesc')
for q in('no experience required','no experience needed','paid training','we will train you','training provided'):walk(q,20,q=q,sort='relevant')
walk('new',700,seniority='Entry-level',sort='recent')
now=time.time();L=[j for j in jobs.values() if not j['x'] or j['x']>now]
json.dump(L,open('raw.json','w'),separators=(',',':'),ensure_ascii=False)
C=collections.Counter
S=dict(calls=calls,slow=slow,jobs=len(L),pay=sum(1 for j in L if j['b'] or j['a']),no=sum(1 for j in L if j['no']),tr=sum(1 for j in L if j['tr']),both=sum(1 for j in L if j['no'] and j['tr']))
json.dump(S,open('stats.json','w'),indent=1);print(json.dumps(S))
