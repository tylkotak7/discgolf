import cv2,numpy as np,json,sys
def detect(path,thr=17,dbg=None,extra_mask=None):
    im=cv2.resize(cv2.imread(path),(1024,1536))
    g=cv2.cvtColor(im,cv2.COLOR_BGR2GRAY).astype(np.float32)
    m=cv2.blur(g,(15,15));s=np.sqrt(np.maximum(cv2.blur(g*g,(15,15))-m*m,0))
    big=cv2.blur(g,(121,121))
    hsv=cv2.cvtColor(im,cv2.COLOR_BGR2HSV)
    tex=((s>thr)).astype(np.uint8)
    water=((hsv[...,0]>80)&(hsv[...,0]<135)&(hsv[...,1]>40)).astype(np.uint8)
    water=cv2.morphologyEx(water,cv2.MORPH_OPEN,np.ones((9,9),np.uint8))
    tex[water>0]=0
    path=((hsv[...,0]<=23)&(hsv[...,1]<165)&(hsv[...,2]>115)).astype(np.uint8)
    path=cv2.morphologyEx(path,cv2.MORPH_OPEN,np.ones((3,3),np.uint8));path=cv2.dilate(path,np.ones((17,17),np.uint8))
    tex[path>0]=0
    tex=cv2.morphologyEx(tex,cv2.MORPH_CLOSE,np.ones((13,13),np.uint8))
    tex=cv2.morphologyEx(tex,cv2.MORPH_OPEN,np.ones((11,11),np.uint8))
    if extra_mask is not None: tex[extra_mask>0]=0
    d=cv2.distanceTransform(tex,cv2.DIST_L2,5);out=[]
    while True:
        y,x=np.unravel_index(np.argmax(d),d.shape);r=float(d[y,x])
        if r<16:break
        r=min(r,52);out.append([int(x),int(y),int(r)]);cv2.circle(d,(int(x),int(y)),int(r*1.25),0,-1)
    if dbg:
        v=im.copy();v[tex>0]=(v[tex>0]*0.6+np.array([255,0,255])*0.4).astype(np.uint8);v[water>0]=(v[water>0]*0.5+np.array([255,128,0])*0.5).astype(np.uint8)
        for x,y,r in out:cv2.circle(v,(x,y),r,(0,255,255),2)
        cv2.imwrite(dbg,cv2.resize(v,(400,600)))
    return out,water
if __name__=='__main__':
    for i in map(int,sys.argv[1:]):
        o,w=detect('lubon-dolek-%02d.png'%i,dbg='d%02d.jpg'%i);print(i,len(o))
