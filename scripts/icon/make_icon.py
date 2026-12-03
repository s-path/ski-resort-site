"""ファビコン・アプリアイコンをロゴ（青い角丸＋SNOW/LINE）から作る。
使い方: cd app && python3 ../scripts/icon/make_icon.py
出力: favicon.ico（16/32/48）・icon.png（512）・apple-icon.png（180）"""
from PIL import Image, ImageDraw, ImageFont
F="/usr/share/fonts/opentype/noto/NotoSansCJK-Black.ttc"
def mark(S, pad_ratio=0.0, radius=0.22):
    im=Image.new("RGBA",(S,S),(0,0,0,0)); d=ImageDraw.Draw(im)
    d.rounded_rectangle([0,0,S-1,S-1], radius=int(S*radius), fill=(10,116,218,255))
    fs=int(S*0.36); f=ImageFont.truetype(F,fs,index=0)
    lines=[("SNOW",(255,255,255)),("LINE",(255,229,0))]
    # fit width to 84% of square
    while max(d.textlength(t,font=f) for t,_ in lines) > S*0.84: fs-=2; f=ImageFont.truetype(F,fs,index=0)
    asc,desc=f.getmetrics(); lh=int(fs*0.92); total=lh*2
    y0=(S-total)//2 - int(fs*0.16)
    for i,(t,c) in enumerate(lines):
        w=d.textlength(t,font=f); d.text(((S-w)/2, y0+i*lh), t, font=f, fill=c)
    return im
big=mark(1024)
big.resize((512,512),Image.LANCZOS).save("icon.png")
# apple: no transparency, full bleed square (iOS rounds corners itself)
ap=Image.new("RGB",(1024,1024),(10,116,218)); m=mark(1024,radius=0); ap.paste(m,(0,0),m); ap.resize((180,180),Image.LANCZOS).save("apple-icon.png")
sizes=[(16,16),(32,32),(48,48)]
big.save("favicon.ico", sizes=sizes)
