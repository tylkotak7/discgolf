import cv2,numpy as np,json
H=json.load(open('lbH.json'))
res={}
for k,h in enumerate(H,1):
    im=cv2.resize(cv2.imread('/home/claude/discgolf/gpt/lb%d.webp'%k),(1024,1536))
    g=cv2.cvtColor(im,cv2.COLOR_BGR2GRAY).astype(np.float32)
    m=cv2.blur(g,(15,15));s=np.sqrt(np.maximum(cv2.blur(g*g,(15,15))-m*m,0))
    tex=(s>15).astype(np.uint8)
    tex=cv2.morphologyEx(tex,cv2.MORPH_CLOSE,np.ones((15,15),np.uint8))
    tex=cv2.morphologyEx(tex,cv2.MORPH_OPEN,np.ones((9,9),np.uint8))
    poly=np.zeros_like(tex)
    for P in h['woods']:cv2.fillPoly(poly,[np.array(P,np.int32)],1)
    poly=cv2.dilate(poly,np.ones((41,41),np.uint8))
    M=(tex&poly).astype(np.uint8)
    # keep tee/basket/solo clear
    for (x,y,r) in [(h['tee'][0],h['tee'][1],60),(h['cup'][0],h['cup'][1],55)]:cv2.circle(M,(x,y),r,0,-1)
    d=cv2.distanceTransform(M,cv2.DIST_L2,5);out=[]
    while True:
        y,x=np.unravel_index(np.argmax(d),d.shape);r=float(d[y,x])
        if r<15:break
        r=min(r,52);out.append([int(x),int(y),int(r)]);cv2.circle(d,(int(x),int(y)),int(r*1.25),0,-1)
    res[k]=out
    v=im.copy();v[M>0]=(v[M>0]*0.65+np.array([255,0,255])*0.35).astype(np.uint8)
    for x,y,r in out:cv2.circle(v,(x,y),r,(0,255,255),2)
    for t in h['solo']:cv2.circle(v,(t[2],t[3]),t[4],(0,0,255),3)
    cv2.imwrite('d2_%d.jpg'%k,cv2.resize(v,(512,768)));print(k,len(out))
json.dump(res,open('det2.json','w'))
