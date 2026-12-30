# sheet3.py <dir> <out.jpg> <cols> <width> [names...]: contact sheet of stills
import sys,glob,os
from PIL import Image,ImageDraw
d,o,c,w=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]);fs=[f"{d}/{n.replace(':','-')}.jpg" for n in sys.argv[5:]] or sorted(glob.glob(d+"/*.jpg"));h=w*9//16+16
S=Image.new("RGB",(c*(w+6),-(-len(fs)//c)*(h+4)),(255,0,160));D=ImageDraw.Draw(S)
for i,f in enumerate(fs):
    if os.path.exists(f):x,y=i%c*(w+6),i//c*(h+4);S.paste(Image.open(f).resize((w,h-16)),(x,y+16));D.text((x+4,y+2),os.path.basename(f),fill="white")
S.save(o,quality=86)
