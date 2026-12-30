import { useEffect, useRef } from 'react'

const VERTEX = `#version 300 es
in vec2 pos;
void main() { gl_Position = vec4(pos, 0.0, 1.0); }`

const FRAGMENT = `#version 300 es
precision highp float;
uniform vec2 size;
uniform float time;
uniform float dark;
out vec4 color;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
// ارتفاع "الأرض" عند كل نقطة، وبيتغير مع الوقت
float land(vec2 p) {
  vec2 drift = vec2(noise(p * 0.8 + time * 0.07), noise(p * 0.8 - time * 0.06 + 5.0));
  return noise(p + drift * 1.2) * 5.0;
}

void main() {
  vec2 p = gl_FragCoord.xy / 320.0;
  float h = land(p);
  float level = floor(h);
  float edge = fract(h) / max(fwidth(h), 0.0001); // المسافة من الحافة بالبكسل
  // ظل الطبقة الأعلى على الطبقة اللي تحتها
  float above = land(p + vec2(-0.035, 0.045));
  float shadow = smoothstep(0.0, 0.25, above - (level + 1.0));

  vec3 base = vec3(0.945, 0.941, 0.965) + (mod(level, 2.0) - 0.5) * 0.018;
  base -= shadow * vec3(0.075, 0.075, 0.06);
  base -= (1.0 - smoothstep(0.0, 1.6, edge)) * 0.09;
  // الوضع الغامق: بنفسجي أفتح في النص وأغمق على الأطراف
  float glow = 1.0 - smoothstep(0.0, 0.75, distance(gl_FragCoord.xy / size, vec2(0.5, 0.55)));
  vec3 purple = mix(vec3(0.15, 0.10, 0.28), vec3(0.34, 0.23, 0.58), glow);
  purple *= 1.0 + (base.r - 0.94) * 2.2; // نفس الطبقات والظلال
  color = vec4(mix(base, purple, dark), 1.0);
}`

export default function TopoBackground({ dark }) {
  const ref = useRef(null)
  const darkRef = useRef(dark)

  useEffect(() => {
    darkRef.current = dark
  }, [dark])

  useEffect(() => {
    const canvas = ref.current
    const gl = canvas.getContext('webgl2')
    if (!gl) return

    const program = gl.createProgram()
    for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]]) {
      const shader = gl.createShader(type)
      gl.shaderSource(shader, source)
      gl.compileShader(shader)
      gl.attachShader(program, shader)
    }
    gl.linkProgram(program)
    gl.useProgram(program)

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const pos = gl.getAttribLocation(program, 'pos')
    gl.enableVertexAttribArray(pos)
    gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0)

    const size = gl.getUniformLocation(program, 'size')
    const time = gl.getUniformLocation(program, 'time')
    const darkness = gl.getUniformLocation(program, 'dark')
    let frame

    const draw = (now) => {
      if (canvas.width !== canvas.clientWidth || canvas.height !== canvas.clientHeight) {
        canvas.width = canvas.clientWidth
        canvas.height = canvas.clientHeight
        gl.viewport(0, 0, canvas.width, canvas.height)
      }
      gl.uniform2f(size, canvas.width, canvas.height)
      gl.uniform1f(time, now / 1000)
      gl.uniform1f(darkness, darkRef.current ? 1 : 0)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      frame = requestAnimationFrame(draw)
    }
    frame = requestAnimationFrame(draw)

    return () => cancelAnimationFrame(frame)
  }, [])

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 w-full h-full" />
}


