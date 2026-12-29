// Original pixel landscapes. The canvas is drawn once when a card is selected.
const skies = [
  // zenith, horizon, sun, clouds, haze, midtone, shadow, light, water
  ['#5ba8f2','#ffeab4','#fff8db','#fffdf8','#92b8d8','#5383ad','#263f6b','#fdab71','#5698c4'],
  ['#fb8d71','#ffdd92','#fff7cc','#ffe6b0','#e09182','#a56477','#452f57','#ffc753','#bd6970'],
  ['#8978da','#ffcdb4','#fff3e5','#f8d4ff','#be91cf','#79619f','#3a315f','#ffcf69','#8067aa'],
  ['#142967','#7b82ca','#fff2be','#8695e2','#46568c','#273c73','#131f4c','#ffe998','#243973'],
  ['#61bec9','#fff3bf','#fff9dc','#fffbd7','#87b89b','#438e83','#1b505b','#fed064','#57a699'],
];

function landscape(canvas, theme) {
  const ctx = canvas.getContext('2d');
  const [sky, mist, sun, white, far, mid, dark, lamp, water] = skies[theme];
  let seed = 4321 + theme;
  function random(n) {
    seed = (16807 * seed) % 2147483647;
    return Math.floor(seed / 2147483647 * n);
  }
  const box = (x,y,w,h,c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x),Math.round(y),w,h);
  };
  function disc(cx,cy,r,c) {
    for (let i=-r; i<=r; i++) {
      const d = Math.floor(Math.sqrt(r*r - i*i));
      box(cx-d,cy+i,2*d+1,1,c);
    }
  }
  function line(x,y,X,Y,c) {
    const n = Math.max(1,Math.abs(X-x),Math.abs(Y-y));
    for(let i=0;i<=n;i++) box(x+(X-x)*i/n,y+(Y-y)*i/n,1,1,c);
  }
  const gradient = ctx.createLinearGradient(0,0,0,90);
  gradient.addColorStop(0,sky);
  gradient.addColorStop(1,mist);
  box(0,0,360,126,gradient);
  const sunX = [134,237,115,252,105][theme];
  const sunY = theme===1 ? 52 : 35;
  for (const r of [25,20,15]) disc(sunX,sunY,r,sun+'20');
  disc(sunX,sunY,theme===1 ? 18 : 11,sun);
  if (theme===3) disc(sunX+5,sunY-4,10,'#354588');
  for(let i=0;i<48;i++) {
    const x=random(360), y=random(62);
    box(x,y,1,1,white+'b0');
    if(i%9===0) {box(x-2,y,5,1,white);box(x,y-2,1,5,white)}
  }
  for(let i=0;i<12;i++){
    const x=random(407)-50, y=10+random(52), w=8+random(35);
    box(x-10,y+2,w+14,1,white+'87');
    box(x,y,w,2,white);
    box(x+6,y-2,Math.floor(w*.47),2,white);
    if (w>28) box(x+12,y-5,8,3,white);
  }
  function tower(x,w,h,c) {
    const y=96-h;
    box(x,y,w,h,c);
    box(x,y,2,h,white+'45');
    box(x+w-3,y,3,h,dark+'35');
    box(x+2,y-2,Math.max(1,w-5),2,c);
    if(h>28)box(x+3,y-6,1,5,c);
    for(let i=x+2;i<x+w-2;i+=3)
      for(let j=y+2;j<94;j+=4)
        if(random(4))box(i,j,1,2,random(4)?white+'65':lamp);
  }
  for(let layer=0;layer<3;layer++){
    for(let x=-3;x<360;){
      const w=5+random(14), h=6+random(24-layer*5)+10-layer*4;
      if(theme===4) {
        const y=67+layer*9+10*Math.cos((x+layer*36)/37);
        for(let k=0;k<w;k++) box(x+k,y+random(3),1,40,[far,mid,dark][layer]);
      } else tower(x,w,h,[far,mid,dark][layer]);
      x+=w+random(3);
    }
  }
  if(theme===0 || theme===3) {
    // Pudong skyline
    const x=theme===0?231:94;
    for(const k of [-9,0,9])line(x+k,94,x,56,dark);
    box(x-2,29,5,49,dark);box(x-1,13,2,31,dark);box(x,7,1,8,dark);
    for(const [y,r] of [[63,10],[35,6],[23,2]]) {
      disc(x,y,r,dark);disc(x,y-1,r-1,'#e4605e');box(x-r+1,y,r*2-1,2,'#84385c');
      box(x-r+3,y-3,r,1,'#ffd398');
    }
    box(x,7,1,1,lamp);
    tower(x+17,14,50,dark);
    box(x+20,49,8,5,sky);
    for(let i=0;i<66;i++){
      const w=10+Math.floor(i/8), left=x+40-Math.floor(i/11);
      box(left,30+i,w,1,dark);box(left+1,30+i,3,1,mid);
      if(i%3===0)box(left+5,30+i,w-7,1,white+'82');
    }
    tower(x+62,12,39,mid);
    for(let k=0;k<4;k++)tower(x+64+k,9-k*2,41+k*3,dark);
  } else if(theme===1) {
    for(const x of [86,265]) {
      box(x-2,30,5,66,dark);box(x-1,30,1,65,lamp);
      for(let d=-9;d<=9;d++)line(x,32+Math.abs(d),x+d*10,86,dark);
    }
  } else if(theme===2) {
    box(171,63,144,33,dark);box(166,60,154,4,mid);
    for(let i=179;i<310;i+=9){box(i,69,4,15,lamp);box(i,74,4,2,dark)}
    box(228,32,29,59,dark);
    for(let i=0;i<16;i++)box(242-i,17+i,i*2+1,1,dark);
    box(242,11,1,9,dark);box(243,11,8,4,lamp);
    disc(242,46,10,mid);disc(242,46,8,sun);
    line(242,46,242,40,dark);line(242,46,247,48,dark);
    for(let i=235;i<255;i+=6)box(i,62,3,17,mid);
  } else {
    for(const [x,y] of [[172,47],[234,29],[279,56],[316,38]]) {
      box(x,y,2,88-y,white);box(x+2,y,1,88-y,mid);
      for(let blade=0;blade<3;blade++) {
        const a=2*Math.PI*blade/3+x/30;
        for(let i=0;i<23;i++)box(x+Math.cos(a)*i,y+Math.sin(a)*i,i<12?3:2,i<14?3:1,white);
      }
      disc(x+1,y+1,2,lamp);
    }
  }
  for(const [x,y] of [[82,44],[96,39],[105,47],[74,37]]) {
    line(x-3,y-2,x,y,dark);line(x,y,x+3,y-2,dark);
  }
  box(0,96,360,30,water);
  for(let i=0;i<320;i++){
    box(random(360),97+random(30),random(13)+1,1,random(3)?dark+'44':white+'72');
    if(i%5===0)box(sunX-15+random(30),96+random(26),2+random(12),1,sun+'ae');
  }
  // The viaduct runs across both banks.
  box(0,87,360,4,dark);box(0,89,360,1,mid);
  for(let i=0;i<360;i+=34){box(i,91,4,10,dark);box(i-2,91,8,2,dark)}
  for(let x=23+theme*14;x<167+theme*14;x+=37) {
    box(x-1,79,37,7,dark);box(x,77,35,9,white);box(x+2,76,31,1,mid);
    box(x,83,35,2,theme===1?dark:'#e96148');
    for(let w=2;w<34;w+=4)box(x+w,79,3,3,theme===3?lamp:mid);
  }
  for(const x of [2,351,13,337,348,21,317,4,354]){
    const y=99+random(23);
    for(let i=0;i<7;i++)disc(x+random(18)-9,y+random(16)-9,3+random(7),dark);
    box(x,y,4,126-y,dark);
  }
}
