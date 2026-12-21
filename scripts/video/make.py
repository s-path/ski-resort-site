"""
スキー場まとめの縦型ショート動画（1080x1920・30fps・音なし）を作る。
使い方は scripts/video/README.md。
"""
import json, math, os, random, re, subprocess, sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter
W,H,FPS=1080,1920,30
# SNSの安全領域：下 約20%（キャプション等）と右 約150px（いいね等のボタン）に大事な文字を置かない
SAFE_BOTTOM=1500; SAFE_RIGHT=W-150
F="/usr/share/fonts/opentype/noto/NotoSansCJK-%s.ttc"
def font(w,s): return ImageFont.truetype(F%w, s, index=0)
INK=(30,41,59); SUB=(91,100,114); BLUE=(10,116,218); LEMON=(255,229,0); LINE=(229,231,235)
PREF={"群馬":((30,144,255),(255,255,255)),"新潟":((45,212,191),(5,59,53)),"長野":((139,92,246),(255,255,255)),
      "栃木":((255,138,31),(58,24,0)),"静岡":((240,71,155),(255,255,255)),"埼玉":((100,116,139),(255,255,255)),"山梨":((255,229,0),(61,46,0)),
      "福島":((229,72,77),(255,255,255))}
# content/videos/<id>.json から export.ts が作った JSON を読む
ID=sys.argv[1]
SPEC=json.load(open(f"/tmp/video-{ID}.json"))
V=SPEC["video"]
ITEMS=SPEC["sections"][0]["items"]
STAT=SPEC.get("stat")
_y,_m,_d=(SPEC.get("asOf") or SPEC["date"]).split("-")
AS_OF_TEXT=f"{int(_y)}/{int(_m)}/{int(_d)}時点の情報"
OUT_DIR=os.path.join(os.path.dirname(os.path.abspath(__file__)),"..","..","public","videos")
WORK=f"/tmp/video-work-{ID}"; os.makedirs(WORK,exist_ok=True)
def md(label):
    """ "12/1（火）" → ("12/1", "火")。曜日がなければ ("…", "") """
    m=re.match(r"^(.+?)（(.)）$", label or "")
    return (m.group(1), m.group(2)) if m else (label or "", "")
def ease(t): t=max(0,min(1,t)); return 1-(1-t)**3
def back(t):
    t=max(0,min(1,t)); c=1.5; return 1+(c+1)*(t-1)**3+c*(t-1)**2

# background with gradient + mountains, cached
def make_bg():
    bg=Image.new("RGB",(W,H))
    d=ImageDraw.Draw(bg)
    for y in range(H):
        k=y/H; c=tuple(int(a+(b-a)*k) for a,b in zip((214,234,255),(250,252,255)))
        d.line([(0,y),(W,y)],fill=c)
    m=Image.new("RGBA",(W,H),(0,0,0,0)); md_=ImageDraw.Draw(m)
    md_.polygon([(-100,H),(300,1380),(520,1560),(760,1300),(1200,H)],fill=(186,214,245,255))
    md_.polygon([(300,1380),(370,1440),(330,1460),(270,1420)],fill=(255,255,255,255))
    md_.polygon([(760,1300),(830,1370),(790,1390),(720,1350)],fill=(255,255,255,255))
    md_.polygon([(-100,H),(200,1600),(600,H)],fill=(160,196,238,255))
    bg.paste(m,(0,0),m)
    return bg
BG=make_bg()
random.seed(3)
FLAKES=[(random.uniform(0,W),random.uniform(0,H),random.uniform(3,9),random.uniform(40,110),random.uniform(0,6.28)) for _ in range(70)]
def snow(img,t):
    d=ImageDraw.Draw(img)
    for x,y,r,v,ph in FLAKES:
        yy=(y+v*t)%(H+40)-20; xx=x+18*math.sin(t*0.8+ph)
        d.ellipse([xx-r,yy-r,xx+r,yy+r],fill=(255,255,255))
def rrect(d,box,r,fill,outline=None,width=0): d.rounded_rectangle(box,r,fill=fill,outline=outline,width=width)
def text_c(d,cx,y,s,f,fill):
    w=d.textlength(s,font=f); d.text((cx-w/2,y),s,font=f,fill=fill)
def text_in(d,box,s,f,fill,ax="c"):
    """四角の中に文字を置く。上下は文字の見た目の高さで真ん中に、左右は ax（"c"＝中央・"l"＝左）"""
    l,t,r,b=d.textbbox((0,0),s,font=f); x0,y0,x1,y1=box
    x=x0+((x1-x0)-(r-l))/2-l if ax=="c" else x0-l
    d.text((x,y0+((y1-y0)-(b-t))/2-t),s,font=f,fill=fill)
def alpha_layer(base,layer,a):
    if a<=0: return
    if a<1:
        al=layer.getchannel("A").point(lambda v:int(v*a)); layer.putalpha(al)
    base.paste(layer,(0,0),layer)
def logo(d,x,y,s=1.0):
    rrect(d,[x,y,x+int(64*s),y+int(64*s)],int(16*s),BLUE)
    d.polygon([(x+12*s,y+48*s),(x+28*s,y+22*s),(x+36*s,y+34*s),(x+42*s,y+26*s),(x+54*s,y+48*s)],fill=(255,255,255))
    d.polygon([(x+28*s,y+22*s),(x+32*s,y+29*s),(x+28*s,y+31*s),(x+24*s,y+27*s)],fill=LEMON)
    d.text((x+84*s,y+6*s),"SNOWLINE",font=font("Black",int(42*s)),fill=INK)
    d.text((x+84*s+d.textlength("SNOWLINE",font=font("Black",int(42*s)))+14*s,y+18*s),"関東",font=font("Bold",int(26*s)),fill=SUB)

def wrap(d,text,f,maxw,maxlines):
    """日本語を幅で折り返す（maxlines を超えたら最後を…にする）"""
    lines=[]; cur=""
    for ch in text or "":
        if d.textlength(cur+ch,font=f)>maxw:
            lines.append(cur); cur=ch
        else: cur+=ch
    if cur: lines.append(cur)
    if len(lines)>maxlines:
        lines=lines[:maxlines]; l=lines[-1]
        while d.textlength(l+"…",font=f)>maxw: l=l[:-1]
        lines[-1]=l+"…"
    return lines
def name_lines(d,name,maxw):
    """名前は1行に収まる大きさを探し、無理なら2行に均等に分ける（1文字だけの行を作らない）"""
    for size in range(88,63,-4):
        if d.textlength(name,font=font("Black",size))<=maxw: return font("Black",size),[name]
    f=font("Black",80); best=None
    def kind(c):
        if "\u30a0"<=c<="\u30ff": return "kana"
        if "\u4e00"<=c<="\u9fff": return "kanji"
        return "other"
    for i in range(2,len(name)-1):
        a,b=name[:i],name[i:]
        if max(d.textlength(a,font=f),d.textlength(b,font=f))>maxw: continue
        # 文字の種類が変わるところ（カタカナ→漢字など）で切ると読みやすいので優先する
        # 「スキー場」「スノーリゾート」などの手前も切りやすい
        natural=b.startswith(("スキー","スノー","マウンテン","リゾート","高原"))
        score=(0 if natural else 1 if kind(a[-1])!=kind(b[0]) or a[-1] in "・＆ " else 2, abs(len(a)-len(b)))
        if best is None or score<best[0]: best=(score,[a,b])
    return f,(best[1] if best else wrap(d,name,f,maxw,2))
def fit(d,text,weight,size,maxw,minsize):
    while size>minsize and d.textlength(text,font=font(weight,size))>maxw: size-=4
    return font(weight,size)
def pref_chip(ld,x,y,pref,area,size=30):
    """県のチップ＋エリア名。戻り値は右端のx"""
    if pref:
        bgc,fgc=PREF[pref]; fp=font("Black",size); pw=ld.textlength(pref,font=fp)
        rrect(ld,[x,y,x+pw+size,y+int(size*1.5)],int(size*0.75),bgc); text_in(ld,[x,y,x+pw+size,y+int(size*1.5)],pref,fp,fgc)
        x+=pw+size+16
    if area:
        fa=font("Bold",size); text_in(ld,[x,y,x,y+int(size*1.5)],area,fa,SUB,"l"); x+=ld.textlength(area,font=fa)
    return x
def layer(): L=Image.new("RGBA",(W,H),(0,0,0,0)); return L,ImageDraw.Draw(L)
LIST_HEADING=V["listHeading"]; LIST_COUNT=V.get("listCount") or f"{len(ITEMS)}か所"
# 構成（video.layout）
#   省略時：タイトル → 一覧（中身まで全部）→ 1件ずつ（先頭から最大5件）→ 数字 → 締め
#   "teaser"：タイトル → 一覧（名前だけ。中身は「？」で伏せる）→ 1件ずつ（最大9件・説明とタグの両方）→ まとめの一覧（中身を出す）→ 数字 → 締め
#     最初の一覧で内容が全部分かってしまい、そこで見終わるのを防ぐための構成
TEASER=V.get("layout")=="teaser"
SPOT=ITEMS[:9 if TEASER else 5]

# ---- scene 1: title
def s1(t):
    img=BG.copy(); snow(img,t); d=ImageDraw.Draw(img)
    logo(d,80,140)
    L,ld=layer(); k=ease(t/0.6)
    y=430+int(40*(1-k)); fb=font("Black",56)
    bw=int(ld.textlength(V["badge"],font=fb))+100
    rrect(ld,[80,y,80+bw,y+104],52,LEMON); ld.text((130,y+16),V["badge"],font=fb,fill=(61,46,0))
    alpha_layer(img,L,k)
    for i,(line,col) in enumerate(zip(V["titleLines"],[BLUE,INK,INK])):
        L,ld=layer(); k=ease((t-0.15-0.12*i)/0.45)
        f=fit(ld,line,"Black",156,SAFE_RIGHT-90,84)
        ld.text((80-int(60*(1-k)),600+i*200),line,font=f,fill=col)
        alpha_layer(img,L,k)
    L,ld=layer(); k=ease((t-0.55)/0.45); yy=600+len(V["titleLines"])*200+30
    f=fit(ld,V["subtitle"],"Bold",64,SAFE_RIGHT-90,40)
    ld.text((86,yy),V["subtitle"],font=f,fill=SUB)
    ww=int(min(ld.textlength(V["subtitle"],font=f),SAFE_RIGHT-90)*ease((t-0.7)/0.5)); ld.rectangle([86,yy+96,86+ww,yy+110],fill=LEMON)
    # いつ時点の情報か（動画はあとから直せないので、タイトル画面に日付を入れる）
    ld.text((86,yy+150),AS_OF_TEXT,font=font("Bold",40),fill=SUB)
    alpha_layer(img,L,k)
    return img

# ---- scene 2: list (全体を一覧で)
LIST_TOP=360; LIST_BOTTOM=SAFE_BOTTOM-40
def s2(t,reveal=True,heading=None):
    img=BG.copy(); snow(img,t); d=ImageDraw.Draw(img)
    logo(d,80,110,0.8)
    LIST_HEADING=heading or V["listHeading"]
    fh=fit(d,LIST_HEADING,"Black",80,SAFE_RIGHT-90-d.textlength(LIST_COUNT,font=font("Black",52))-24,52)
    d.text((80,215),LIST_HEADING,font=fh,fill=INK)
    d.text((80+d.textlength(LIST_HEADING,font=fh)+24,215+fh.size-52),LIST_COUNT,font=font("Black",52),fill=BLUE)
    n=len(ITEMS); gap=16
    rh=min(190,int((LIST_BOTTOM-LIST_TOP-gap*(n-1))/n))
    big=rh>=150
    fl=font("Black",56 if big else 42); fn=font("Black",50 if big else 38); chip=30 if big else 24
    lw=max(int(d.textlength(it.get("label") or "",font=fl)) for it in ITEMS)+48
    if not reveal: lw=rh-40   # 伏せるときは、番号を入れる小さな四角にする
    for i,r in enumerate(ITEMS):
        k=back((t-0.1-0.1*i)/0.5); a=ease((t-0.1-0.1*i)/0.3)
        if a<=0: continue
        L,ld=layer(); y=LIST_TOP+i*(rh+gap); x=60+int(700*(1-k)); right=SAFE_RIGHT
        rrect(ld,[x,y,x+right-60,y+rh],28,(255,255,255),outline=LINE,width=2)
        lab=(r.get("label") or "") if reveal else str(i+1)
        rrect(ld,[x+20,y+20,x+20+lw,y+rh-20],22,LEMON)
        lf=fit(ld,lab,"Black",fl.size,lw-32,26)
        text_in(ld,[x+20,y+20,x+20+lw,y+rh-20],lab,lf,(61,46,0))
        nx=x+20+lw+28; maxw=x+right-60-nx-24
        name=r["name"]; fnn=fit(ld,name,"Black",fn.size,maxw,32)
        while ld.textlength(name,font=fnn)>maxw: name=name[:-2]+"…"
        # 名前＋県のチップを、行の上下の真ん中に置く（文字の見た目の高さで計る）
        _l,_t,_r,_b=ld.textbbox((0,0),name,font=fnn); nh=_b-_t; ch=int(chip*1.5); g=14
        ty=y+(rh-(nh+g+ch))/2
        ld.text((nx,ty-_t),name,font=fnn,fill=INK)
        pref_chip(ld,nx,int(ty+nh+g),r.get("pref"),r.get("area"),chip)
        alpha_layer(img,L,a)
    return img

# ---- scene 2b: 1件ずつ大きく（説明つき）
def spot(i):
    r=SPOT[i]
    def fn_(t):
        img=BG.copy(); snow(img,t); d=ImageDraw.Draw(img)
        logo(d,80,110,0.8)
        d.text((80,215),LIST_HEADING,font=fit(d,LIST_HEADING,"Black",56,SAFE_RIGHT-300,36),fill=SUB)
        cnt=f"{i+1}/{len(SPOT)}"; fc=font("Black",56)
        d.text((SAFE_RIGHT-d.textlength(cnt,font=fc),215),cnt,font=fc,fill=BLUE)
        k=ease(t/0.45); x=60+int(500*(1-k)); right=SAFE_RIGHT
        iw=right-60-112
        # 中身の高さを先に計って、カードを上下の真ん中に置く
        L,ld=layer()
        fname,nlines=name_lines(ld,r["name"],iw)
        lab=r.get("label") or ""
        fl=fit(ld,lab,"Black",120,iw-60,56) if lab else None
        fnote=font("Bold",52); notes=wrap(ld,r.get("note") or "",fnote,iw,4)
        # 説明がなければ特徴タグ（ナイター・ゴンドラなど）を並べる
        tags=(r.get("tags") or []) if (TEASER or not notes) else []
        ftag=font("Bold",40); tag_rows=[]; row=[]; rw=0
        for tg in tags:
            w=ld.textlength(tg,font=ftag)+56
            if row and rw+w>iw: tag_rows.append(row); row=[]; rw=0
            row.append(tg); rw+=w+16
        if row: tag_rows.append(row)
        gapnt=24 if (notes and tag_rows) else 0
        h=60+51+50+len(nlines)*(fname.size+26)+30+((fl.size+56+50) if fl else 0)+len(notes)*76+gapnt+len(tag_rows)*86+50
        top=max(330,int(330+(LIST_BOTTOM-330-h)/2)); y=top+60
        rrect(ld,[x,top,x+right-60,top+h],40,(255,255,255),outline=LINE,width=2)
        ix=x+56
        pref_chip(ld,ix,y,r.get("pref"),r.get("area"),34); y+=51+50
        for line in nlines:
            ld.text((ix,y),line,font=fname,fill=INK); y+=fname.size+26
        y+=30
        if fl:
            lw=ld.textlength(lab,font=fl)
            rrect(ld,[ix,y,ix+lw+64,y+fl.size+56],36,LEMON); text_in(ld,[ix,y,ix+lw+64,y+fl.size+56],lab,fl,(61,46,0))
            y+=fl.size+56+50
        alpha_layer(img,L,k)
        if tag_rows:
            L2,l2=layer(); ty0=y+len(notes)*76+gapnt
            for j,row in enumerate(tag_rows):
                tx=ix
                for tg in row:
                    w=l2.textlength(tg,font=ftag)+56
                    rrect(l2,[tx,ty0+j*86,tx+w,ty0+j*86+68],34,(230,242,255)); l2.text((tx+28,ty0+j*86+8),tg,font=ftag,fill=BLUE); tx+=w+16
            alpha_layer(img,L2,ease((t-(0.9 if notes else 0.35))/0.4)*k)
        if notes:
            L2,l2=layer()
            for j,line in enumerate(notes):
                l2.text((ix,y+j*76),line,font=fnote,fill=SUB)
            alpha_layer(img,L2,ease((t-0.35)/0.4)*k)
        return img
    return fn_
# ---- scene 3: already open (2.8s)
def s3(t):
    img=BG.copy(); snow(img,t); d=ImageDraw.Draw(img)
    logo(d,80,140)
    k=ease(t/0.5)
    L=Image.new("RGBA",(W,H),(0,0,0,0)); ld=ImageDraw.Draw(L)
    if V.get("statBadge"):
        sw=max(440,int(166+ld.textlength(V["statBadge"],font=font("Black",54))+40))
        rrect(ld,[80,560,sw,650],45,(46,224,111))
        ld.ellipse([118,592,146,620],fill=(5,48,26))
        ld.text((166,572),V["statBadge"],font=font("Black",54),fill=(5,48,26))
    ld.text((80,700),STAT["label"],font=fit(ld,STAT["label"],"Black",120,SAFE_RIGHT-90,48),fill=INK)
    alpha_layer(img,L,k)
    n=STAT["value"]; cur=int(round(n*ease((t-0.4)/1.0)))
    L=Image.new("RGBA",(W,H),(0,0,0,0)); ld=ImageDraw.Draw(L)
    s=f"{cur:,}"; fu=font("Black",96)
    # 数字＋単位が右の安全範囲に入らないよう、最終値の幅で文字サイズを決める
    sz=300
    while sz>160 and 90+ld.textlength(f"{n:,}",font=font("Black",sz))+ld.textlength(STAT["unit"],font=fu)>SAFE_RIGHT: sz-=10
    f=font("Black",sz); ld.text((70,840+(300-sz)),s,font=f,fill=BLUE)
    ld.text((90+ld.textlength(s,font=f),1060),STAT["unit"],font=fu,fill=INK)
    alpha_layer(img,L,ease((t-0.3)/0.4))
    L=Image.new("RGBA",(W,H),(0,0,0,0)); ld=ImageDraw.Draw(L)
    # 補足（スキー場名の例など）。" / " 区切りの単位で折り返し、名前の途中では改行しない
    toks=[x for x in (V.get("statNote") or "").split(" / ") if x]
    fn=font("Bold",46); lines=[]; cur_=""
    for tok in toks:
        piece=tok if not cur_ else " / "+tok
        if cur_ and ld.textlength(cur_+piece,font=fn)>SAFE_RIGHT-90:
            lines.append(cur_+" /"); cur_=tok
        else: cur_+=piece
    if cur_: lines.append(cur_)
    for i,l in enumerate(lines[:3]): ld.text((86,1260+i*66),l,font=fn,fill=SUB)
    alpha_layer(img,L,ease((t-1.0)/0.6))
    return img

# ---- scene 4: end (3.2s)
def s4(t):
    img=Image.new("RGB",(W,H),BLUE); d=ImageDraw.Draw(img)
    random.seed(5)
    for x,y,r,v,ph in FLAKES:
        yy=(y+v*t)%(H+40)-20; xx=x+18*math.sin(t*0.8+ph); d.ellipse([xx-r,yy-r,xx+r,yy+r],fill=(120,184,245))
    k=back(t/0.6)
    L=Image.new("RGBA",(W,H),(0,0,0,0)); ld=ImageDraw.Draw(L)
    s=1.0+0.6*k
    cx=W//2; size=int(140*k) if k>0 else 0
    if size>4:
        x0=cx-size//2; y0=560
        ld.rounded_rectangle([x0,y0,x0+size,y0+size],int(size*0.24),fill=(255,255,255))
        sc=size/64
        ld.polygon([(x0+12*sc,y0+48*sc),(x0+28*sc,y0+22*sc),(x0+36*sc,y0+34*sc),(x0+42*sc,y0+26*sc),(x0+54*sc,y0+48*sc)],fill=BLUE)
        ld.polygon([(x0+28*sc,y0+22*sc),(x0+32*sc,y0+29*sc),(x0+28*sc,y0+31*sc),(x0+24*sc,y0+27*sc)],fill=LEMON)
    img.paste(L,(0,0),L)
    L=Image.new("RGBA",(W,H),(0,0,0,0)); ld=ImageDraw.Draw(L)
    text_c(ld,cx,760,"SNOWLINE 関東",font("Black",96),(255,255,255))
    text_c(ld,cx,900,"関東から行けるスキー場の、",font("Bold",50),(230,242,255))
    text_c(ld,cx,970,"いまがわかる。",font("Bold",50),(230,242,255))
    alpha_layer(img,L,ease((t-0.35)/0.5))
    L=Image.new("RGBA",(W,H),(0,0,0,0)); ld=ImageDraw.Draw(L)
    rrect(ld,[170,1135,910,1235],50,LEMON)
    text_c(ld,cx,1160,"最新情報はプロフィールの",font("Black",46),(61,46,0))
    text_c(ld,cx,1270,"リンクからチェック",font("Bold",46),(255,255,255))
    yy=int(30*(1-ease((t-0.8)/0.5)))
    L2=Image.new("RGBA",(W,H),(0,0,0,0)); L2.paste(L,(0,yy))
    alpha_layer(img,L2,ease((t-0.8)/0.5))
    return img



SPOT_DUR=2.6
if TEASER:
    SPOT_DUR=3.4
    SCENES=([("s1",s1,2.5),("s2",lambda t: s2(t,reveal=False),3.0)]
            +[(f"spot{i}",spot(i),SPOT_DUR) for i in range(len(SPOT))]
            +[("s2b",lambda t: s2(t,heading=V.get("summaryHeading") or "まとめ"),4.5)]
            +([("s3",s3,3.0)] if STAT else [])+[("s4",s4,2.5)])
else:
    SCENES=([("s1",s1,2.5),("s2",s2,4.5)]
            +[(f"spot{i}",spot(i),SPOT_DUR) for i in range(len(SPOT))]
            +([("s3",s3,3.0)] if STAT else [])+[("s4",s4,2.5)])
DURATION=sum(d for _,_,d in SCENES)

def render(name,fn,dur):
    n=int(round(dur*FPS)); tmp=f"{WORK}/{name}.tmp.mp4"
    p=subprocess.Popen(["ffmpeg","-y","-loglevel","error","-f","rawvideo","-pix_fmt","rgb24","-s",f"{W}x{H}","-r",str(FPS),"-i","-",
        "-c:v","libx264","-crf","18","-preset","veryfast","-pix_fmt","yuv420p","-r",str(FPS),tmp],stdin=subprocess.PIPE)
    for i in range(n):
        t=i/FPS; im=fn(t)
        # 場面の頭は白からふわっと出す（最初の場面以外）
        if name!="s1" and t<0.2:
            im=Image.blend(Image.new("RGB",(W,H),(255,255,255)),im,t/0.2)
        p.stdin.write(im.tobytes())
    p.stdin.close(); assert p.wait()==0
    os.replace(tmp,f"{WORK}/{name}.mp4")

if __name__=="__main__":
    if "stills" in sys.argv:
        # 確認用：各場面の最後のコマを書き出す（guide で隠れる範囲を赤枠で表示）
        for name,fn,dur in SCENES:
            im=fn(dur-0.1); d=ImageDraw.Draw(im)
            if "guide" in sys.argv:
                d.rectangle([0,SAFE_BOTTOM,W,H],outline=(255,0,0),width=6); d.rectangle([SAFE_RIGHT,0,W,H],outline=(255,0,0),width=6)
            im.save(f"{WORK}/still-{name}.png")
        print(WORK)
    else:
        for name,fn,dur in SCENES: render(name,fn,dur)
        with open(f"{WORK}/list.txt","w") as f:
            for name,_,_ in SCENES: f.write(f"file '{WORK}/{name}.mp4'\n")
        os.makedirs(OUT_DIR,exist_ok=True)
        out=os.path.join(OUT_DIR,f"{ID}.mp4"); tmp=f"{WORK}/out.tmp.mp4"
        subprocess.run(["ffmpeg","-y","-loglevel","error","-f","concat","-safe","0","-i",f"{WORK}/list.txt","-c","copy",tmp],check=True)
        os.replace(tmp,out)
        # サムネイル（一覧の画面が出そろったところ）
        subprocess.run(["ffmpeg","-y","-loglevel","error","-ss","6.5","-i",out,"-frames:v","1","-vf","scale=540:960","-q:v","4",os.path.join(OUT_DIR,f"{ID}.jpg")],check=True)
        print(out, f"{DURATION:g}s")
