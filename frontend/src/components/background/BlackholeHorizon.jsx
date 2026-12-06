import { useEffect, useRef } from 'react'

const VERTEX_SHADER = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = a_position * 0.5 + 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`

const FRAGMENT_SHADER = `
  precision highp float;
  varying vec2 v_uv;
  uniform vec2 u_resolution;
  uniform float u_time;

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p = rot * p * 2.02;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 aspect = vec2(u_resolution.x / max(u_resolution.y, 1.0), 1.0);
    // Anchor blackhole center right along the top navbar so only the lower half-circle dips below
    vec2 center = vec2(0.5, 0.84);
    vec2 p = (v_uv - center) * aspect;

    float r = length(p);
    float bhRadius = 0.31;

    float angle = atan(p.y, p.x);

    // Swirling turbulent plasma along the lower half-circle photon ring
    float ringDist = abs(r - bhRadius * 1.12);
    float ringBand = exp(-ringDist * 14.0);
    float outerHalo = exp(-max(r - bhRadius, 0.0) * 4.5);

    float swirlNoise = fbm(vec2(angle * 2.8 - u_time * 0.45, r * 11.0 - u_time * 0.55));
    float fineStreaks = fbm(vec2(angle * 5.2 + u_time * 0.35, r * 18.0 - u_time * 0.8));

    // Wide horizontal accretion disk across the top edge
    float diskY = p.y - 0.01;
    float diskThickness = exp(-abs(diskY) * 22.0);
    float diskWideGlow = exp(-abs(diskY) * 8.0);
    float diskFadeX = exp(-abs(p.x) * 0.82);
    float diskNoise = fbm(vec2(p.x * 4.5 - u_time * 0.5, diskY * 14.0 + u_time * 0.2));

    float diskIntensity = (diskThickness * 0.98 + diskWideGlow * 0.42) * diskFadeX * (0.55 + 0.75 * diskNoise);

    // Strictly mask to the lower half-circle (p.y <= 0) for a true half-circle blackhole arc
    float lowerHalfMask = smoothstep(0.06, -0.05, p.y);
    float ringIntensity = (ringBand * (0.7 + 0.7 * swirlNoise) + outerHalo * 0.45 * fineStreaks) * lowerHalfMask;

    float intensity = ringIntensity * 1.32 + diskIntensity;

    // Dark semi-circular event horizon shadow void inside the half-circle
    float shadow = smoothstep(bhRadius * 0.88, bhRadius * 1.08, r);
    intensity *= mix(0.03, 1.0, shadow);

    // Keep upper center dark inside the pocket above the half-circle
    float innerPocket = smoothstep(bhRadius * 0.96, bhRadius * 0.76, r) * smoothstep(-0.04, 0.08, p.y);
    intensity *= (1.0 - innerPocket * 0.94);

    // Color ramp: deep space void -> electric violet -> bright lavender -> incandescent white
    vec3 voidCol = vec3(0.0118, 0.0, 0.0784); // #030014
    vec3 deepPurple = vec3(0.439, 0.259, 0.973); // #7042f8
    vec3 magentaViolet = vec3(0.753, 0.518, 0.988); // #c084fc
    vec3 hotCore = vec3(0.98, 0.91, 1.0);

    vec3 col = voidCol;
    col = mix(col, deepPurple, clamp(intensity * 1.25, 0.0, 1.0));
    col = mix(col, magentaViolet, clamp((intensity - 0.32) * 1.45, 0.0, 1.0));
    col = mix(col, hotCore, clamp((intensity - 0.68) * 1.9, 0.0, 1.0));

    // Smooth edge fade into #030014 at bottom and sides
    float edgeFadeY = smoothstep(0.0, 0.26, v_uv.y);
    float edgeFadeX = smoothstep(0.0, 0.12, v_uv.x) * smoothstep(1.0, 0.88, v_uv.x);
    float alpha = clamp(intensity * 1.35, 0.0, 1.0) * edgeFadeY * edgeFadeX;

    gl_FragColor = vec4(col, alpha);
  }
`

/**
 * GPU WebGL GLSL Gargantua-style gravitational-lensed blackhole shader
 * matching spaceportfolio.netlify.app with smooth FBM swirling plasma.
 */
const BlackholeHorizon = () => {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const gl = canvas.getContext('webgl', { alpha: true, antialias: true, powerPreference: 'high-performance' })
    if (!gl) return

    const compile = (type, source) => {
      const shader = gl.createShader(type)
      if (!shader) return null
      gl.shaderSource(shader, source)
      gl.compileShader(shader)
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader)
        return null
      }
      return shader
    }

    const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER)
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER)
    if (!vs || !fs) return

    const program = gl.createProgram()
    if (!program) return
    gl.attachShader(program, vs)
    gl.attachShader(program, fs)
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return

    gl.useProgram(program)

    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    )

    const posLoc = gl.getAttribLocation(program, 'a_position')
    gl.enableVertexAttribArray(posLoc)
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0)

    const resLoc = gl.getUniformLocation(program, 'u_resolution')
    const timeLoc = gl.getUniformLocation(program, 'u_time')

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frameId
    let inView = true
    const startTime = performance.now()

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75)
      canvas.width = Math.max(1, Math.floor(canvas.offsetWidth * dpr))
      canvas.height = Math.max(1, Math.floor(canvas.offsetHeight * dpr))
      gl.viewport(0, 0, canvas.width, canvas.height)
    }
    resize()
    window.addEventListener('resize', resize)

    const render = (now) => {
      const elapsed = prefersReducedMotion ? 1.5 : (now - startTime) * 0.001
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.uniform2f(resLoc, canvas.width, canvas.height)
      gl.uniform1f(timeLoc, elapsed)
      gl.drawArrays(gl.TRIANGLES, 0, 6)

      if (!prefersReducedMotion && inView && !document.hidden) {
        frameId = requestAnimationFrame(render)
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting
        if (inView && !prefersReducedMotion) {
          cancelAnimationFrame(frameId)
          frameId = requestAnimationFrame(render)
        }
      },
      { threshold: 0.01 },
    )
    observer.observe(canvas)

    frameId = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(frameId)
      observer.disconnect()
      window.removeEventListener('resize', resize)
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-0 w-full h-[290px] sm:h-[380px] z-[2] overflow-hidden select-none"
    >
      {/* Subtle CSS Nebula Fallback Backdrop */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[560px] h-[260px] rounded-full bg-[#7042f8]/25 blur-[95px]" />
      <canvas ref={canvasRef} className="relative w-full h-full" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#030014] to-transparent" />
    </div>
  )
}

export default BlackholeHorizon
