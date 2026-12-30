import { useEffect, useRef, useState } from 'react';

export default function BridgeArt() {
  const canvasRef = useRef(null);
  const pausedRef = useRef(false);
  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => { pausedRef.current = paused; }, [paused]);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let frame = 0, targetX = 0, targetY = 0, mouseX = 0, mouseY = 0, time = 0;
    let last = performance.now(), visible = true;
    let size = { width: 0, height: 0 };
    const resize = () => {
      const width = canvas.clientWidth, height = canvas.clientHeight;
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      size = { width, height, pixelRatio };
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
    };
    const onMove = event => {
      const rect = canvas.getBoundingClientRect();
      targetX = ((event.clientX - rect.left) / rect.width - .5) * .7;
      targetY = ((event.clientY - rect.top) / rect.height - .5) * .32;
    };
    const onLeave = () => { targetX = 0; targetY = 0; };
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    const intersection = new IntersectionObserver(entries => { visible = entries[0].isIntersecting; });
    intersection.observe(canvas);
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerleave', onLeave);
    resize();
    const top = (x,z,phase) => .18 + 1.04 * Math.exp(-x*x*.43) + .17 * Math.cos(z*2 + x*.55 + phase);
    const draw = now => {
      const dt = Math.min((now-last)/16.67, 2); last = now;
      if (visible && size.width && size.height) {
        if (!pausedRef.current) {
          time += .011 * dt;
          mouseX += (targetX-mouseX)*.055*dt;
          mouseY += (targetY-mouseY)*.055*dt;
        }
        const { width:w,height:h,pixelRatio:d } = size;
        ctx.setTransform(d,0,0,d,0,0); ctx.clearRect(0,0,w,h);
        const ay=.58+mouseX+Math.sin(time*.65)*.13, ax=.34+mouseY, scale=Math.min(w/6.4,h/4.5)*1.02;
        function project(p) {
          const x=p[0]*Math.cos(ay)-p[2]*Math.sin(ay);
          const z=p[0]*Math.sin(ay)+p[2]*Math.cos(ay);
          const y=p[1]*Math.cos(ax)-z*Math.sin(ax);
          const depth=p[1]*Math.sin(ax)+z*Math.cos(ax);
          const k=8/(8+depth);
          return [w*.5+x*scale*k,h*.49-y*scale*k,depth];
        }
        function line(points,color,width=1) {
          ctx.beginPath();
          points.forEach((p,i) => { const q=project(p); if(i)ctx.lineTo(q[0],q[1]); else ctx.moveTo(q[0],q[1]); });
          ctx.strokeStyle=color; ctx.lineWidth=width; ctx.stroke();
        }
        ctx.save();
        ctx.translate(w*.49,h*.72); ctx.scale(1,.34);
        const shadow=ctx.createRadialGradient(0,0,0,0,0,w*.39);
        shadow.addColorStop(0,'rgba(0,68,55,.12)'); shadow.addColorStop(1,'rgba(0,68,55,0)');
        ctx.fillStyle=shadow; ctx.beginPath(); ctx.arc(0,0,w*.39,0,Math.PI*2); ctx.fill(); ctx.restore();
        for(let i=-6;i<=6;i++){
          line([[-3.25,-1.06,i*.35],[3.25,-1.06,i*.35]],'rgba(73,118,106,.14)');
          line([[i*.53,-1.06,-2.3],[i*.53,-1.06,2.3]],'rgba(73,118,106,.14)');
        }
        const panels=[];
        for(let i=0;i<19;i++){
          const x=-2.42+i*4.84/18,poly=[];
          for(let j=0;j<=18;j++){const z=-.98+j*1.96/18;poly.push([x,top(x,z,time*.13),z]);}
          for(let j=18;j>=0;j--){const z=-.98+j*1.96/18;poly.push([x,top(x,z,time*.13)-.82-.15*Math.cos(z*2),z]);}
          panels.push({poly,z:project([x,.4,0])[2],i});
        }
        panels.sort((a,b)=>b.z-a.z);
        const fill=ctx.createLinearGradient(w*.26,h*.19,w*.8,h*.77);
        fill.addColorStop(0,'rgba(0,143,121,.065)');fill.addColorStop(.48,'rgba(0,143,121,.19)');fill.addColorStop(1,'rgba(23,33,38,.035)');
        for(const panel of panels){
          ctx.beginPath();panel.poly.forEach((p,i)=>{const q=project(p);if(i)ctx.lineTo(q[0],q[1]);else ctx.moveTo(q[0],q[1]);});ctx.closePath();
          ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=panel.i%4===0?'rgba(0,105,88,.80)':'rgba(0,117,97,.40)';ctx.lineWidth=panel.i%4===0?1.5:.85;ctx.stroke();
        }
        for(const z of [-.98,-.49,0,.49,.98]){
          const rail=[];for(let j=0;j<=76;j++){const x=-2.42+j*4.84/76;rail.push([x,top(x,z,time*.13),z]);}
          line(rail,z===0?'#008f79':'rgba(23,81,69,.55)',z===0?2.2:1);
        }
        for(let j=0;j<19;j+=2){const x=-2.42+j*4.84/18,q=project([x,top(x,0,time*.13),0]);ctx.fillStyle='#008f79';ctx.beginPath();ctx.arc(q[0],q[1],2.4,0,Math.PI*2);ctx.fill();}
        const x=-2.42+((time*.85)%4.84),dot=project([x,top(x,0,time*.13),0]);
        ctx.fillStyle='#008f79';ctx.beginPath();ctx.arc(dot[0],dot[1],4.6,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#f5f7f6';ctx.lineWidth=1.7;ctx.stroke();
      }
      frame=requestAnimationFrame(draw);
    };
    frame=requestAnimationFrame(draw);
    return ()=>{cancelAnimationFrame(frame);observer.disconnect();intersection.disconnect();canvas.removeEventListener('pointermove',onMove);canvas.removeEventListener('pointerleave',onLeave);};
  },[]);
  return <div className="bridge-art">
    <canvas ref={canvasRef} role="img" aria-label="Original animated architectural sculpture: interconnected translucent teal fins forming a digital bridge."/>
    <div className="art-toolbar"><span>Move your cursor to explore</span><button type="button" className="motion-control" onClick={() => setPaused(p=>!p)} aria-pressed={paused}>{paused?'Play motion':'Pause motion'}</button></div>
  </div>;
}
