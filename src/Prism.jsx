import { useEffect, useRef } from 'react'
import { Mesh, Program, Renderer, Triangle } from 'ogl'
import './Prism.css'

export default function Prism({
  animationType = 'rotate',
  glow = 1,
  noise = 0.35,
  transparent = true,
  scale = 3.2,
  hueShift = -0.45,
  colorFrequency = 0.75,
  timeScale = 0.45
}) {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return undefined

    const dpr = Math.min(2, window.devicePixelRatio || 1)
    const renderer = new Renderer({ dpr, alpha: transparent, antialias: false })
    const gl = renderer.gl
    gl.disable(gl.DEPTH_TEST)
    gl.disable(gl.CULL_FACE)

    Object.assign(gl.canvas.style, {
      position: 'absolute',
      inset: '0',
      width: '100%',
      height: '100%',
      display: 'block'
    })
    container.appendChild(gl.canvas)

    const vertex = `
      attribute vec2 position;
      void main() {
        gl_Position = vec4(position, 0.0, 1.0);
      }
    `

    const fragment = `
      precision highp float;
      uniform vec2 iResolution;
      uniform float iTime;
      uniform float uGlow;
      uniform float uNoise;
      uniform float uScale;
      uniform float uHueShift;
      uniform float uColorFreq;
      uniform float uTimeScale;
      uniform float uTransparent;

      float rand(vec2 co) {
        return fract(sin(dot(co, vec2(12.9898, 78.233))) * 43758.5453);
      }

      mat3 hueRotation(float a) {
        float c = cos(a), s = sin(a);
        mat3 W = mat3(0.299,0.587,0.114,0.299,0.587,0.114,0.299,0.587,0.114);
        mat3 U = mat3(0.701,-0.587,-0.114,-0.299,0.413,-0.114,-0.300,-0.588,0.886);
        mat3 V = mat3(0.168,-0.331,0.500,0.328,0.035,-0.500,-0.497,0.296,0.201);
        return W + U * c + V * s;
      }

      float prism(vec3 p) {
        p.xz *= mat2(cos(iTime * .18), -sin(iTime * .18), sin(iTime * .18), cos(iTime * .18));
        vec3 q = abs(p);
        return max(q.y * .65 + q.x * .55 + q.z * .55 - 1.15, -p.y - .55);
      }

      void main() {
        vec2 uv = (gl_FragCoord.xy - .5 * iResolution.xy) / min(iResolution.x, iResolution.y);
        uv *= uScale;
        float t = iTime * uTimeScale;
        vec3 ray = normalize(vec3(uv, 1.65));
        vec3 pos = vec3(0.0, 0.0, -2.9);
        vec4 acc = vec4(0.0);

        for (int i = 0; i < 82; i++) {
          float d = abs(prism(pos)) + 0.018;
          pos += ray * d;
          float band = sin((pos.y + pos.z + t * 1.7) * uColorFreq * 5.0);
          vec3 color = 0.5 + 0.5 * cos(vec3(0.0, 2.1, 4.2) + band * 2.8 + t);
          acc.rgb += color * (0.018 / d) * uGlow;
          acc.a += 0.012 / d;
        }

        vec3 col = clamp(acc.rgb * 0.055, 0.0, 1.0);
        col = clamp(hueRotation(uHueShift) * col, 0.0, 1.0);
        col += (rand(gl_FragCoord.xy + t) - 0.5) * uNoise;
        float alpha = mix(1.0, clamp(acc.a * 0.025, 0.0, 0.72), uTransparent);
        gl_FragColor = vec4(clamp(col, 0.0, 1.0), alpha);
      }
    `

    const resolution = new Float32Array(2)
    const program = new Program(gl, {
      vertex,
      fragment,
      uniforms: {
        iResolution: { value: resolution },
        iTime: { value: 0 },
        uGlow: { value: glow },
        uNoise: { value: noise },
        uScale: { value: scale },
        uHueShift: { value: hueShift },
        uColorFreq: { value: colorFrequency },
        uTimeScale: { value: animationType === 'rotate' ? timeScale : timeScale * 0.5 },
        uTransparent: { value: transparent ? 1 : 0 }
      }
    })
    const mesh = new Mesh(gl, { geometry: new Triangle(gl), program })

    const resize = () => {
      renderer.setSize(container.clientWidth || 1, container.clientHeight || 1)
      resolution[0] = gl.drawingBufferWidth
      resolution[1] = gl.drawingBufferHeight
    }
    const ro = new ResizeObserver(resize)
    ro.observe(container)
    resize()

    let raf = 0
    const start = performance.now()
    const render = (now) => {
      program.uniforms.iTime.value = (now - start) * 0.001
      renderer.render({ scene: mesh })
      raf = requestAnimationFrame(render)
    }
    raf = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      if (gl.canvas.parentElement === container) container.removeChild(gl.canvas)
    }
  }, [animationType, colorFrequency, glow, hueShift, noise, scale, timeScale, transparent])

  return <div className="prism-container" ref={containerRef} />
}
