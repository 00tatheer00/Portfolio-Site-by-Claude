"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

const vert = /* glsl */ `
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position, 1.0); }`;

// Flowing domain-warped noise field with a mouse-following glow, tinted by the current mode.
const frag = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform float uTime;
uniform vec2 uMouse;
uniform vec2 uRes;
uniform vec3 uColor;

vec3 hash3(vec2 p){ vec3 q = vec3(dot(p,vec2(127.1,311.7)), dot(p,vec2(269.5,183.3)), dot(p,vec2(419.2,371.9))); return fract(sin(q)*43758.5453); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.0-2.0*f);
  float a=hash3(i).x, b=hash3(i+vec2(1,0)).x, c=hash3(i+vec2(0,1)).x, d=hash3(i+vec2(1,1)).x;
  return mix(mix(a,b,u.x), mix(c,d,u.x), u.y); }
float fbm(vec2 p){ float v=0.0, a=0.5; for(int i=0;i<5;i++){ v+=a*noise(p); p*=2.02; a*=0.5; } return v; }

void main(){
  vec2 uv = vUv; vec2 p = uv; p.x *= uRes.x/uRes.y;
  float t = uTime*0.06;
  vec2 q = vec2(fbm(p*1.6 + t), fbm(p*1.6 - t + 4.0));
  vec2 r = vec2(fbm(p*2.0 + q*2.2 + vec2(1.7,9.2) + t*1.3), fbm(p*2.0 + q*2.2 + vec2(8.3,2.8) - t));
  float f = fbm(p*1.4 + r*1.8);

  vec2 m = uMouse; m.x *= uRes.x/uRes.y;
  float d = distance(p, m);
  float glow = smoothstep(0.75, 0.0, d);

  vec3 base = vec3(0.027,0.027,0.039);
  vec3 col = mix(base, vec3(0.09,0.09,0.12), f);
  col += uColor * pow(f, 4.0) * 0.22;
  col += uColor * glow * 0.08 * (0.3 + f);
  // fine contour lines (topography)
  float lines = smoothstep(0.02, 0.0, abs(fract(f*9.0) - 0.5) - 0.47);
  col += lines * uColor * 0.09 * (0.3 + glow*2.5);
  // vignette + fade to page bg at bottom
  col *= smoothstep(1.25, 0.25, length(uv - vec2(0.5,0.55)));
  col = mix(base, col, smoothstep(0.0, 0.3, uv.y));
  gl_FragColor = vec4(col, 1.0);
}`;

function Plane({ color }: { color: string }) {
  const mat = useRef<THREE.ShaderMaterial>(null);
  const { size } = useThree();
  const target = useRef(new THREE.Vector2(0.7, 0.6));
  const col = useRef(new THREE.Color(color));
  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector2(0.7, 0.6) },
    uRes: { value: new THREE.Vector2(1, 1) },
    uColor: { value: new THREE.Color(color) },
  }), []); // eslint-disable-line react-hooks/exhaustive-deps

  col.current.set(color);
  useFrame((state, dt) => {
    const u = mat.current!.uniforms;
    u.uTime.value += dt;
    u.uRes.value.set(size.width, size.height);
    target.current.set(state.pointer.x * 0.5 + 0.5, state.pointer.y * 0.5 + 0.5);
    u.uMouse.value.lerp(target.current, 0.05);
    (u.uColor.value as THREE.Color).lerp(col.current, 0.05);
  });

  return (
    <mesh>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial ref={mat} vertexShader={vert} fragmentShader={frag} uniforms={uniforms} />
    </mesh>
  );
}

export default function HeroCanvas({ color }: { color: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(box.current!);
    return () => io.disconnect();
  }, []);
  return (
    <div className="hero-canvas" aria-hidden ref={box}>
    <Canvas frameloop={visible ? "always" : "never"} dpr={[1, 1.5]} gl={{ antialias: false, powerPreference: "high-performance" }} eventSource={typeof document !== "undefined" ? document.body : undefined} eventPrefix="client">
      <Plane color={color} />
    </Canvas>
    </div>
  );
}
