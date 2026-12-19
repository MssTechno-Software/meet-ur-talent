import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';

/*
 * The Meet Ur Talent mark as refractive glass, over a drifting field of resumes.
 * A 2D shader: the mark is a distance field, each pixel inside it gets a surface
 * normal, and the normal bends (and slightly splits) the light from the field behind.
 * Geometry is in the logo's own 1080-unit space.
 */
const VERT = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const FRAG = `
precision highp float;
uniform vec2 uRes; uniform vec2 uCenter; uniform float uScale; uniform float uTime;
uniform vec2 uPtr; uniform float uDpr; uniform float uFade; uniform float uLight;

float hash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float box(vec2 p, vec2 b, float r){ vec2 q=abs(p)-b+r; return length(max(q,0.))+min(max(q.x,q.y),0.)-r; }

// Resumes drifting right. clear = 0 outside the glass, 1 inside.
vec3 sheets(vec2 p, float clear){
  vec2 cell=vec2(104.,132.);
  float row=floor(p.y/cell.y);
  float x=p.x-uTime*(9.+7.*hash(vec2(row,3.)))+hash(vec2(row,7.))*300.;
  vec2 id=vec2(floor(x/cell.x),row);
  vec2 q=vec2(mod(x,cell.x),mod(p.y,cell.y))-cell*.5;
  float h=hash(id);
  float soft=mix(5.,1.,clear);
  float page=smoothstep(soft,-soft,box(q,vec2(33.,44.),6.));
  float ink=smoothstep(soft,-soft,length(q-vec2(-20.,-30.))-6.);
  for(int i=0;i<5;i++){
    float fi=float(i);
    float w=11.+15.*hash(id+fi*1.7);
    ink=max(ink,smoothstep(soft,-soft,box(q-vec2(-26.+w,-12.+fi*11.),vec2(w,1.7),1.7)));
  }
  float pick=step(.74,h);
  vec3 paper=mix(vec3(.42,.52,.85),vec3(.45,.68,1.),pick);
  float a=page*mix(.055,mix(.20,.62,pick),clear);
  vec3 c=paper*a;
  c+=mix(vec3(.5,.6,.9)*.05,mix(vec3(.5,.62,1.)*.22,vec3(.95),pick),clear)*ink*page;
  return c;
}
// Daylight version: white paper in a pale blue and lilac sky.
vec3 fieldLight(vec2 p, float clear){
  vec2 uv=p/uRes*uDpr;
  vec3 c=mix(vec3(.90,.945,1.),vec3(.965,.98,1.),uv.y);
  vec2 m=(p-uCenter)/uScale;
  c=mix(c,vec3(.50,.73,1.),.80*exp(-dot(m-vec2(-330.,40.),m-vec2(-330.,40.))/230000.));
  c=mix(c,vec3(.74,.67,1.),.78*exp(-dot(m-vec2(400.,-30.),m-vec2(400.,-30.))/230000.));
  c=mix(c,vec3(.60,.90,1.),.60*exp(-dot(m-vec2(60.,520.),m-vec2(60.,520.))/200000.));
  vec3 s=sheets(p,clear);
  float a=clamp(dot(s,vec3(.9)),0.,1.);
  float near=smoothstep(1500.,250.,length(m));
  c=mix(c,vec3(1.),a*mix(1.9*near*uFade,.62,clear));
  return c;
}
vec3 field(vec2 p, float clear){
  if(uLight>.5) return fieldLight(p,clear);
  vec2 uv=p/uRes*uDpr;
  vec3 c=mix(vec3(.031,.049,.150),vec3(.020,.030,.094),uv.y);
  vec2 m=(p-uCenter)/uScale;
  float g1=exp(-dot(m-vec2(-260.,60.),m-vec2(-260.,60.))/210000.);
  float g2=exp(-dot(m-vec2(330.,-60.),m-vec2(330.,-60.))/190000.);
  float g3=exp(-dot(m-vec2(40.,430.),m-vec2(40.,430.))/120000.);
  c+=vec3(.06,.26,.95)*g1*.62+vec3(.30,.20,.82)*g2*.48+vec3(.25,.55,1.)*g3*.35;
  float near=smoothstep(1250.,200.,length(m));
  c+=sheets(p,clear)*mix(uFade*near+.12,1.,clear);
  return c;
}
// xy: outward direction, z: distance to centreline
vec3 arch(vec2 q){
  const float R=153.5; const float L=216.;
  if(q.y<0.){ float l=length(q); float d=l-R; return vec3(q/max(l,.001)*sign(d),abs(d)); }
  vec2 v=vec2(abs(q.x)-R,max(q.y-L,0.)); float d=length(v);
  return vec3(v.x*sign(q.x)/max(d,.001),v.y/max(d,.001),d);
}
vec4 glass(vec2 p, vec3 a, float r, vec3 tint){
  float t=clamp(a.z/r,0.,1.);
  float s=pow(t,2.3);
  vec3 n=vec3(a.xy*s*.985,0.); n.z=sqrt(max(1.-dot(n.xy,n.xy),0.));
  float k=r*uScale*1.25;
  vec3 c;
  c.r=field(p-n.xy*k*.86,1.).r;
  c.g=field(p-n.xy*k*.96,1.).g;
  c.b=field(p-n.xy*k*1.08,1.).b;
  if(uLight>.5){
    vec3 T=mix(vec3(.30,.56,1.),vec3(.52,.40,1.),step(.45,tint.r));
    c*=mix(vec3(1.),T,.34+.50*s);
  } else c=c*1.12+tint*(.11+.20*s);
  float fres=pow(1.-n.z,2.2);
  vec2 lp=(uPtr-.5)*vec2(1.1,.8);
  vec3 l1=normalize(vec3(-.55+lp.x,-.80+lp.y,.55));
  vec3 l2=normalize(vec3(.70+lp.x*.6,.62,.42));
  vec3 v=vec3(0.,0.,1.);
  float s1=pow(max(dot(n,normalize(l1+v)),0.),46.);
  float s2=pow(max(dot(n,normalize(l2+v)),0.),30.);
  c+=vec3(.92,.96,1.)*s1*.95+vec3(.45,.62,1.)*s2*.55;
  c+=mix(vec3(.55,.72,1.),vec3(1.),.35)*fres*(.28+.5*max(dot(a.xy,vec2(-.5,-.85)),0.));
  if(uLight>.5) c=mix(c,vec3(1.),clamp(fres*(.25+.9*max(dot(a.xy,vec2(.45,.85)),0.)),0.,.8));
  float aa=1.4/(uScale);
  return vec4(c,smoothstep(r+aa,r-aa,a.z));
}
void main(){
  vec2 p=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y)/uDpr;
  vec3 c=field(p,0.);
  vec2 m=(p-uCenter)/uScale+vec2(540.5,475.);
  vec3 blue=vec3(.22,.56,1.), vio=vec3(.50,.36,1.);
  vec3 R=arch(m-vec2(694.,564.)), L=arch(m-vec2(387.,564.));
  float ds=min(R.z,L.z)-66.5;
  c*=mix(vec3(1.),uLight>.5?vec3(.62,.74,.97):vec3(.0),(uLight>.5?.50:.30)*exp(-max(ds,0.)/(uLight>.5?52.:34.)));
  vec2 h1=m-vec2(387.,192.+6.*sin(uTime*.7)), h2=m-vec2(694.,192.+6.*sin(uTime*.7+1.6));
  vec4 g=glass(p,R,66.5,vio); 
  g.rgb*=mix(uLight>.5?vec3(.66,.70,.96):vec3(.45),vec3(1.),smoothstep(0.,46.,L.z-66.5));
  c=mix(c,g.rgb,g.a);
  g=glass(p,L,66.5,blue); c=mix(c,g.rgb,g.a);
  float l1=length(h1), l2=length(h2);
  g=glass(p,vec3(h1/max(l1,.001),l1),87.,blue); c=mix(c,g.rgb,g.a);
  g=glass(p,vec3(h2/max(l2,.001),l2),87.,vio); c=mix(c,g.rgb,g.a);
  c+=(hash(gl_FragCoord.xy)-.5)/255.;
  gl_FragColor=vec4(c,1.);
}`;

/** place(width, height) returns { x, y, scale } for the centre of the mark, in CSS pixels. */
export default function GlassMark({ place, sheetOpacity = 1, light = false, className = '' }) {
  const ref = useRef(null);
  const placeRef = useRef(place);
  placeRef.current = place;
  const reduced = useReducedMotion();

  // Starting WebGL can hold the page for a moment, so wait for the opening logo animation
  // to finish, and for the canvas to be on screen or one screen away.
  const [awake, setAwake] = useState(false);
  useEffect(() => {
    let io;
    const watch = () => {
      io = new IntersectionObserver(([e]) => e.isIntersecting && (io.disconnect(), setAwake(true)), { rootMargin: '100% 0px' });
      io.observe(ref.current);
    };
    if (document.getElementById('intro')) window.addEventListener('intro:done', watch, { once: true });
    else watch();
    return () => {
      window.removeEventListener('intro:done', watch);
      io?.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!awake) return undefined;
    const canvas = ref.current;
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
    if (!gl) {
      canvas.dataset.fallback = 'true';
      return;
    }
    const compile = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram();
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    // Let the driver compile in the background. Asking for the result early would freeze the page for seconds.
    const parallel = gl.getExtension('KHR_parallel_shader_compile');
    let stop;
    let wait = 0;
    canvas.style.opacity = 0;
    const begin = () => {
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        if (!gl.isContextLost()) canvas.dataset.fallback = 'true';
        canvas.style.opacity = '';
        return undefined;
      }
      gl.useProgram(prog);
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(gl.getAttribLocation(prog, 'a'), 2, gl.FLOAT, false, 0, 0);
      const u = Object.fromEntries(
        ['uRes', 'uCenter', 'uScale', 'uTime', 'uPtr', 'uDpr', 'uFade', 'uLight'].map((n) => [n, gl.getUniformLocation(prog, n)]),
      );

      const ptr = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
      let raf = 0;
      let visible = true;
      let time = 40;
      let prev = 0;
      let dpr = 1;

      const draw = () => {
        const w = canvas.clientWidth;
        const h = canvas.clientHeight;
        const { x, y, scale } = placeRef.current(w, h);
        gl.uniform2f(u.uRes, canvas.width, canvas.height);
        gl.uniform2f(u.uCenter, x, y);
        gl.uniform1f(u.uScale, scale);
        gl.uniform1f(u.uTime, time);
        gl.uniform2f(u.uPtr, ptr.x, ptr.y);
        gl.uniform1f(u.uDpr, dpr);
        gl.uniform1f(u.uFade, sheetOpacity);
        gl.uniform1f(u.uLight, light ? 1 : 0);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      };
      const frame = (now) => {
        time += Math.min((now - prev) / 1000, 0.05);
        prev = now;
        ptr.x += (ptr.tx - ptr.x) * 0.05;
        ptr.y += (ptr.ty - ptr.y) * 0.05;
        draw();
        raf = requestAnimationFrame(frame);
      };
      const sync = () => {
        cancelAnimationFrame(raf);
        if (visible && !document.hidden && !reduced) {
          prev = performance.now();
          raf = requestAnimationFrame(frame);
        }
      };
      const resize = () => {
        dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        canvas.width = Math.max(1, Math.round(canvas.clientWidth * dpr));
        canvas.height = Math.max(1, Math.round(canvas.clientHeight * dpr));
        gl.viewport(0, 0, canvas.width, canvas.height);
        draw();
      };
      const onMove = (e) => {
        ptr.tx = e.clientX / window.innerWidth;
        ptr.ty = e.clientY / window.innerHeight;
      };
      const ro = new ResizeObserver(resize);
      ro.observe(canvas);
      const io = new IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
        sync();
      });
      io.observe(canvas);
      document.addEventListener('visibilitychange', sync);
      window.addEventListener('pointermove', onMove, { passive: true });
      resize();
      sync();
      canvas.style.transition = 'opacity 0.6s';
      canvas.style.opacity = '';
      return () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        document.removeEventListener('visibilitychange', sync);
        window.removeEventListener('pointermove', onMove);
        gl.deleteProgram(prog);
        gl.deleteBuffer(buf);
      };
    };
    const poll = () => {
      if (parallel && !gl.isContextLost() && !gl.getProgramParameter(prog, parallel.COMPLETION_STATUS_KHR)) wait = setTimeout(poll, 50);
      else stop = begin();
    };
    poll();
    return () => {
      clearTimeout(wait);
      if (stop) stop();
      else gl.deleteProgram(prog);
    };
  }, [awake, reduced, sheetOpacity, light]);

  return <canvas ref={ref} className={`glass-mark ${className}`} aria-hidden="true" />;
}
