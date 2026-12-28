import zlib, struct, os
def png(path,size,pixels):
    raw=b''.join(b'\x00'+pixels[y] for y in range(size))
    def chunk(t,d): return struct.pack('>I',len(d))+t+d+struct.pack('>I',zlib.crc32(t+d)&0xffffffff)
    data=b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR',struct.pack('>IIBBBBB',size,size,8,2,0,0,0))+chunk(b'IDAT',zlib.compress(raw,9))+chunk(b'IEND',b'')
    open(path,'wb').write(data)
def inside(px,py,poly):
    inside=False; n=len(poly); j=n-1
    for i in range(n):
        xi,yi=poly[i]; xj,yj=poly[j]
        if ((yi>py)!=(yj>py)) and (px < (xj-xi)*(py-yi)/(yj-yi)+xi): inside=not inside
        j=i
    return inside
for size in (180,192,512):
    s=size/512; bolt=[(x*s,y*s) for x,y in [(292,120),(198,292),(258,292),(222,398),(330,238),(268,238),(318,120)]]
    rows=[]
    for y in range(size):
        row=bytearray()
        for x in range(size):
            # volt rounded square 70..442 r100
            cx=min(max(x,170*s),342*s); cy=min(max(y,170*s),342*s)
            in_sq=(70*s<=x<=442*s and 70*s<=y<=442*s and ((x-cx)**2+(y-cy)**2<=(100*s)**2 or (170*s<=x<=342*s or 170*s<=y<=342*s)))
            if inside(x,y,bolt): row+=bytes((22,38,10))
            elif in_sq: row+=bytes((184,230,46))
            else: row+=bytes((6,35,29))
        rows.append(bytes(row))
    png(os.path.join(os.path.dirname(__file__),f'icon-{size}.png'),size,rows)
print('icons generated')
