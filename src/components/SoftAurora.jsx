import { Mesh, Program, Renderer, Triangle } from 'ogl'
import { useEffect, useRef } from 'react'
import './SoftAurora.css'

function hexToVec3(hex) {
  const h = hex.replace('#', '')
  return [parseInt(h.slice(0, 2), 16) / 255, parseInt(h.slice(2, 4), 16) / 255, parseInt(h.slice(4, 6), 16) / 255]
}

const vertexShader = `
attribute vec2 uv;
attribute vec2 position;
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 0, 1);
}
`

const fragmentShader = `
precision highp float;
uniform float uTime;
uniform vec3 uResolution;
uniform float uSpeed;
uniform float uScale;
uniform float uBrightness;
uniform vec3 uColor1;
uniform vec3 uColor2;
uniform float uMouseInfluence;
uniform vec2 uMouse;
uniform bool uEnableMouse;
varying vec2 vUv;

float wave(vec2 uv, float offset) {
  float y = sin((uv.x * uScale + offset) * 6.0 + uTime * uSpeed) * 0.12;
  y += sin((uv.x * uScale + offset) * 13.0 - uTime * uSpeed * 0.62) * 0.045;
  float band = smoothstep(0.34, 0.0, abs(uv.y - 0.48 - y));
  return band;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution.xy;
  vec2 mouseShift = uEnableMouse ? (uMouse - 0.5) * uMouseInfluence : vec2(0.0);
  vec2 shifted = uv + mouseShift;
  float a = wave(shifted, 0.0);
  float b = wave(shifted, 0.45);
  vec3 color = a * uColor1 + b * uColor2;
  color *= uBrightness;
  float alpha = clamp(length(color) * 0.95, 0.0, 0.85);
  gl_FragColor = vec4(color, alpha);
}
`

export default function SoftAurora({
  speed = 0.6,
  scale = 1.5,
  brightness = 1,
  color1 = '#f7f7f7',
  color2 = '#e100ff',
  enableMouseInteraction = true,
  mouseInfluence = 0.18,
}) {
  const containerRef = useRef(null)

  useEffect(() => {
    if (!containerRef.current) return undefined
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion || window.innerWidth < 720) return undefined
    const container = containerRef.current
    const renderer = new Renderer({ alpha: true, premultipliedAlpha: false })
    const gl = renderer.gl
    gl.clearColor(0, 0, 0, 0)

    let currentMouse = [0.5, 0.5]
    let targetMouse = [0.5, 0.5]

    const geometry = new Triangle(gl)
    const program = new Program(gl, {
      vertex: vertexShader,
      fragment: fragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uResolution: { value: [1, 1, 1] },
        uSpeed: { value: speed },
        uScale: { value: scale },
        uBrightness: { value: brightness },
        uColor1: { value: hexToVec3(color1) },
        uColor2: { value: hexToVec3(color2) },
        uMouse: { value: new Float32Array([0.5, 0.5]) },
        uMouseInfluence: { value: mouseInfluence },
        uEnableMouse: { value: enableMouseInteraction },
      },
    })
    const mesh = new Mesh(gl, { geometry, program })
    container.appendChild(gl.canvas)

    function resize() {
      renderer.setSize(container.offsetWidth, container.offsetHeight)
      program.uniforms.uResolution.value = [gl.canvas.width, gl.canvas.height, gl.canvas.width / gl.canvas.height]
    }

    function handleMouseMove(e) {
      const rect = gl.canvas.getBoundingClientRect()
      targetMouse = [(e.clientX - rect.left) / rect.width, 1 - (e.clientY - rect.top) / rect.height]
    }

    window.addEventListener('resize', resize)
    if (enableMouseInteraction) gl.canvas.addEventListener('mousemove', handleMouseMove)
    resize()

    let animationFrameId
    function update(time) {
      animationFrameId = requestAnimationFrame(update)
      program.uniforms.uTime.value = time * 0.001
      currentMouse[0] += 0.05 * (targetMouse[0] - currentMouse[0])
      currentMouse[1] += 0.05 * (targetMouse[1] - currentMouse[1])
      program.uniforms.uMouse.value[0] = currentMouse[0]
      program.uniforms.uMouse.value[1] = currentMouse[1]
      renderer.render({ scene: mesh })
    }
    animationFrameId = requestAnimationFrame(update)

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('resize', resize)
      gl.canvas.removeEventListener('mousemove', handleMouseMove)
      container.removeChild(gl.canvas)
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    }
  }, [speed, scale, brightness, color1, color2, enableMouseInteraction, mouseInfluence])

  return <div ref={containerRef} className="soft-aurora-container" />
}
