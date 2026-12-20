import sys,glob
from PIL import Image
w=int(sys.argv[1]); cols=int(sys.argv[2]); s=float(sys.argv[3]); start=int(sys.argv[4]); end=int(sys.argv[5])
fs=sorted(glob.glob(f'{w}-*.png'))[start:end]
ims=[Image.open(f).convert('RGB') for f in fs]
tw,th=int(ims[0].size[0]*s),int(ims[0].size[1]*s)
rows=(len(ims)+cols-1)//cols
sh=Image.new('RGB',(tw*cols+8*(cols-1),th*rows+8*(rows-1)),(220,0,0))
for i,im in enumerate(ims): sh.paste(im.resize((tw,th)),((i%cols)*(tw+8),(i//cols)*(th+8)))
sh.save(f'sheet-{w}-{start}.png'); print(sh.size)
