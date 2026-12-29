import { useEffect, useRef } from 'react'
import * as THREE from 'three'

// حدود الحروف: M ونصين حرف A
const HALF_A = [[3, -7], [7.4, 7], [9, 7], [9, 2.6], [7.9, -0.8], [9, -0.8], [9, -3.4], [7.1, -3.4], [6.1, -7]]
const SHAPES = [
  [[-15, -7], [-15, 7], [-12.3, 7], [-9, 2.6], [-5.7, 7], [-3, 7], [-3, -7], [-6, -7], [-6, 2], [-9, -2], [-12, 2], [-12, -7]],
  HALF_A,
  HALF_A.map(([x, y]) => [18 - x, y]).reverse(),
]

// بيقص الحرف على مربع واحد من الشبكة
function clip(points, axis, limit, keepGreater) {
  const out = []
  points.forEach((a, i) => {
    const b = points[(i + 1) % points.length]
    const inA = keepGreater ? a[axis] >= limit : a[axis] <= limit
    const inB = keepGreater ? b[axis] >= limit : b[axis] <= limit
    if (inA) out.push(a)
    if (inA !== inB) {
      const t = (limit - a[axis]) / (b[axis] - a[axis])
      out.push([a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])])
    }
  })
  return out
}

function buildPieces() {
  const pieces = []
  for (const shape of SHAPES)
    for (let x = -15; x < 15; x++)
      for (let y = -7; y < 7; y++) {
        let p = clip(shape, 0, x, true)
        p = clip(p, 0, x + 1, false)
        p = clip(p, 1, y, true)
        p = clip(p, 1, y + 1, false)
        const area = p.reduce((sum, [ax, ay], i) => {
          const [bx, by] = p[(i + 1) % p.length]
          return sum + ax * by - bx * ay
        }, 0)
        if (Math.abs(area) > 0.1) pieces.push({ x: x + 0.5, y: y + 0.5, p })
      }
  return pieces
}

export default function Intro({ onDone }) {
  const ref = useRef(null)
  const flash = useRef(null)

  useEffect(() => {
    const box = ref.current
    const scene = new THREE.Scene()
    scene.background = new THREE.Color('#0f0f14')
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 500)
    const renderer = new THREE.WebGLRenderer({ antialias: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    box.appendChild(renderer.domElement)

    renderer.useLegacyLights = false // علشان الإضاءة متطلعش فاتحة مع النسخ القديمة
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFShadowMap

    scene.add(new THREE.AmbientLight('#8d89a8', 0.9))
    const light = new THREE.DirectionalLight('#ffffff', 1.9)
    light.position.set(-18, 22, 24)
    light.castShadow = true
    light.shadow.mapSize.set(2048, 2048)
    Object.assign(light.shadow.camera, { left: -30, right: 30, top: 22, bottom: -22 })
    light.shadow.bias = -0.001
    scene.add(light)

    // الحيطة
    const boxGeo = new THREE.BoxGeometry(0.93, 0.93, 1)
    const wallMat = new THREE.MeshStandardMaterial({ color: '#2c2b36', roughness: 0.65 })
    const wall = new THREE.InstancedMesh(boxGeo, wallMat, 121 * 81)
    wall.receiveShadow = true
    const dummy = new THREE.Object3D()
    const cubes = []
    let n = 0
    for (let x = -60; x <= 60; x++)
      for (let y = -40; y <= 40; y++) {
        const z = -0.5 + Math.random() * 0.18
        cubes.push({ x: x + 0.5, y: y + 0.5, z, speed: Math.random() })
        dummy.position.set(x + 0.5, y + 0.5, z)
        dummy.updateMatrix()
        wall.setMatrixAt(n++, dummy.matrix)
      }
    scene.add(wall)

    // الحروف
    const frontMat = new THREE.MeshStandardMaterial({ color: '#d6d5df', roughness: 0.55 })
    const glowMat = new THREE.MeshBasicMaterial({ color: '#3d14c4' })
    const geometries = [boxGeo]
    const pieces = buildPieces().map(({ x, y, p }) => {
      const shape = new THREE.Shape(
        p.map(([px, py]) => new THREE.Vector2((px - x) * 0.95, (py - y) * 0.95)),
      )
      const geo = new THREE.ExtrudeGeometry(shape, { depth: 1, bevelEnabled: false })
      geometries.push(geo)
      const front = new THREE.Mesh(geo, frontMat.clone())
      front.castShadow = front.receiveShadow = true
      const glow = new THREE.Mesh(geo, glowMat)
      front.position.set(x, y, 0)
      glow.position.set(x - 0.35, y - 0.35, 0)
      scene.add(front, glow)
      // الحروف بتتجمع من الشمال لليمين
      return { front, glow, x, jitter: Math.random() }
    })

    const resize = () => {
      const w = box.clientWidth, h = box.clientHeight
      renderer.setSize(w, h)
      camera.aspect = w / h
      // يبعّد الكاميرا على الشاشات الضيقة
      camera.userData.dist = Math.max(36, 58 / camera.aspect)
      camera.updateProjectionMatrix()
    }
    resize()
    window.addEventListener('resize', resize)

    const mouse = { x: 0, y: 0 }
    const move = (e) => {
      mouse.x = e.clientX / window.innerWidth - 0.5
      mouse.y = e.clientY / window.innerHeight - 0.5
    }
    window.addEventListener('pointermove', move)

    const start = performance.now()
    renderer.setAnimationLoop(() => {
      const time = (performance.now() - start) / 1000
      // موجة بتمشي من الشمال لليمين وتبني الحروف
      const sweep = -18 + time * 14
      pieces.forEach(({ front, glow, x, jitter }) => {
        const d = sweep - x - jitter * 2
        const settle = Math.max(0, Math.min(1, d / 7)) // 0 مكعب طالع، 1 مستقر
        front.visible = d > 0
        glow.visible = settle > 0.6
        front.scale.z = Math.min(1, d / 1.5) * 2.4 + jitter * (1 - settle) * 1.8
        front.material.color.lerpColors(wallMat.color, frontMat.color, Math.min(1, settle * 1.6))
        glow.scale.z = 0.6
      })

      // الحيطة نفسها بتتموج مع الموجة
      if (time < 3.5) {
        cubes.forEach(({ x, y, z, speed }, i) => {
          const near = Math.max(0, 1 - Math.abs(x - sweep) / 4) * Math.max(0, 1 - Math.abs(y) / 14)
          dummy.position.set(x, y, z + near * speed * 1.1)
          dummy.scale.set(1, 1, 1)
          dummy.updateMatrix()
          wall.setMatrixAt(i, dummy.matrix)
        })
        wall.instanceMatrix.needsUpdate = true
      }

      // الخروج: المكعبات بتندفع ناحية الشاشة مع وميض أبيض
      const out = Math.max(0, Math.min(1, (time - 4.2) / 1.3))
      if (out > 0) {
        cubes.forEach(({ x, y, z, speed }, i) => {
          const wave = Math.max(0, out * 1.6 - Math.hypot(x, y) / 60)
          const length = 1 + wave * wave * speed * 9
          dummy.position.set(x, y, z + (length - 1) / 2)
          dummy.scale.set(1, 1, length)
          dummy.updateMatrix()
          wall.setMatrixAt(i, dummy.matrix)
        })
        wall.instanceMatrix.needsUpdate = true
        wallMat.emissive.setScalar(out * out * 0.8) // المكعبات بتنور
        pieces.forEach(({ front, glow }) => {
          front.scale.z = 2.5 + out * out * 8
          glow.visible = false
        })
      }
      flash.current.style.opacity = Math.max(0, (out - 0.35) / 0.65)

      const d = camera.userData.dist
      camera.position.set(-d * 0.14 + mouse.x * 6, -d * 0.16 - mouse.y * 5, d)
      camera.lookAt(0, 0, 0)
      renderer.render(scene, camera)
    })

    const timer = setTimeout(onDone, 5600)

    return () => {
      clearTimeout(timer)
      renderer.setAnimationLoop(null)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', move)
      pieces.forEach(({ front }) => front.material.dispose())
      geometries.forEach((g) => g.dispose())
      wallMat.dispose()
      frontMat.dispose()
      glowMat.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [onDone])

  return (
    <div className="fixed inset-0 z-[100]">
      <div ref={ref} className="w-full h-full" />
      <div ref={flash} className="absolute inset-0 bg-[#f1f0f6] opacity-0 pointer-events-none" />
      <button
        onClick={onDone}
        className="absolute bottom-8 right-8 px-5 py-2 rounded-lg bg-white/10 text-white hover:bg-[#7F77DD] transition"
      >
        Skip intro
      </button>
    </div>
  )
}

