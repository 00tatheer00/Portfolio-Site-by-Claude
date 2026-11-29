"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

// Simplex noise (Ashima Arts / Stefan Gustavson, MIT)
const noise = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0); const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.0-g; vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-D.yyy; i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857; vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z); vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0; vec4 s1=floor(b1)*2.0+1.0; vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x; p1*=norm.y; p2*=norm.z; p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0); m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`;

const vert = /* glsl */ `
${noise}
uniform float uTime; uniform float uAmp; uniform vec2 uMouse;
varying vec3 vN; varying vec3 vView; varying float vD;
float disp(vec3 p){ return snoise(p*1.3 + vec3(uTime*0.25, uTime*0.18, 0.0)) * uAmp + snoise(p*3.2 - uTime*0.3)*0.06; }
void main(){
  vec3 p = position;
  float d = disp(normalize(p));
  vec3 np = p + normal * d;
  // approximate new normal via neighbours
  vec3 t = normalize(cross(normal, vec3(0.0,1.0,0.0) + 0.001));
  vec3 b = normalize(cross(normal, t));
  float e = 0.01;
  vec3 pa = p + t*e; vec3 pb = p + b*e;
  vec3 na = pa + normalize(pa) * disp(normalize(pa));
  vec3 nb = pb + normalize(pb) * disp(normalize(pb));
  vec3 nn = normalize(cross(na - np, nb - np));
  if (dot(nn, normal) < 0.0) nn = -nn;
  vD = d;
  vec4 mv = modelViewMatrix * vec4(np, 1.0);
  vN = normalize(normalMatrix * nn);
  vView = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`;

// Iridescent ultramarine: fresnel rim, soft lilac/sun highlights
const frag = /* glsl */ `
uniform vec3 cA; uniform vec3 cB; uniform vec3 cC; uniform vec3 cD;
varying vec3 vN; varying vec3 vView; varying float vD;
void main(){
  float fres = pow(1.0 - max(dot(vN, vView), 0.0), 2.2);
  vec3 L = normalize(vec3(-0.6, 0.8, 0.7));
  float diff = max(dot(vN, L), 0.0);
  float spec = pow(max(dot(reflect(-L, vN), vView), 0.0), 40.0);
  vec3 col = mix(cA, cB, smoothstep(-0.2, 0.35, vD));
  col = mix(col * 0.55, col, diff);
  col = mix(col, cC, fres * 0.85);
  col += cD * smoothstep(0.25, 0.5, vD) * 0.35;
  col += spec * 0.9;
  gl_FragColor = vec4(col, 1.0);
}`;

function Sphere() {
  const mesh = useRef<THREE.Mesh>(null);
  const mat = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(() => ({
    uTime: { value: 0 }, uAmp: { value: 0.32 }, uMouse: { value: new THREE.Vector2() },
    cA: { value: new THREE.Color("#1F28C9") }, cB: { value: new THREE.Color("#4B55FF") },
    cC: { value: new THREE.Color("#C3BFFF") }, cD: { value: new THREE.Color("#FF6A3D") },
  }), []);
  const amp = useRef(0.32);
  const { viewport } = useThree();
  const scale = Math.min(1.25, viewport.width * 0.3, viewport.height * 0.3);
  useFrame((s, dt) => {
    const u = mat.current!.uniforms;
    u.uTime.value += dt;
    const target = 0.28 + Math.min(0.25, Math.hypot(s.pointer.x, s.pointer.y) * 0.08);
    amp.current += (target - amp.current) * 0.04;
    u.uAmp.value = amp.current;
    const m = mesh.current!;
    m.rotation.y += (s.pointer.x * 0.6 - m.rotation.y) * 0.04;
    m.rotation.x += (-s.pointer.y * 0.4 - m.rotation.x) * 0.04;
    m.position.y = Math.sin(u.uTime.value * 0.8) * 0.06;
  });
  return (
    <mesh ref={mesh} scale={scale}>
      <icosahedronGeometry args={[1, typeof window !== "undefined" && innerWidth < 768 ? 40 : 72]} />
      <shaderMaterial ref={mat} vertexShader={vert} fragmentShader={frag} uniforms={uniforms} />
    </mesh>
  );
}

export default function Blob() {
  const box = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(box.current!);
    return () => io.disconnect();
  }, []);
  return (
    <div className="blob" ref={box} aria-hidden>
      <Canvas frameloop={visible ? "always" : "never"} dpr={[1, 1.75]} camera={{ position: [0, 0, 5], fov: 40 }} gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
        eventSource={typeof document !== "undefined" ? document.body : undefined} eventPrefix="client">
        <Sphere />
      </Canvas>
    </div>
  );
}
