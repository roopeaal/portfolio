import {
  CanvasTexture, Mesh, OrthographicCamera, Scene, ShaderMaterial,
  SphereGeometry, Vector3, WebGLRenderer,
} from "three";
import { skills } from "./skills";
import type { Ball } from "./motion";

// An orthographic camera keeps the diameter and hit target identical. The
// lighting stays in view space while the mark follows the rotating surface.
const vertexShader = `
  varying vec3 local;
  varying vec3 facing;
  void main() {
    local = normal;
    facing = normalMatrix * normal;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }`;

const fragmentShader = `
  uniform vec3 enamel;
  uniform vec3 ink;
  uniform vec3 sphere;
  uniform vec3 neighbours[4];
  uniform sampler2D mark;
  varying vec3 local;
  varying vec3 facing;

  void main() {
    vec3 n = normalize(facing);
    vec3 p = normalize(local);
    vec2 uv = p.xy * .94 + .5;
    float logo = texture2D(mark, uv, -.65).a * step(.0, p.z);
    vec3 pigment = mix(enamel, ink, logo);

    // Satin finish beneath a clear coat. Two rectangular softboxes, a
    // floor bounce and a thin backlight give the sides a coloured edge.
    vec3 key = normalize(vec3(-.48, .78, .68));
    float diffuse = dot(n, key);
    float rim = pow(1. - max(n.z, .0), 2.);
    float bounce = smoothstep(.63, 1., -n.y);
    vec3 color = pigment * (.51 + .61 * smoothstep(-.55, .91, diffuse));
    // Approximate contact shadows from the four nearest spheres.
    for (int i = 0; i < 4; i++) {
      vec3 other = neighbours[i];
      vec3 delta = vec3(other.xy - sphere.xy, 0.) - n * sphere.z;
      float distanceToLight = max(length(delta), .001);
      float occlusion = min(other.z / distanceToLight, 1.);
      color *= 1. - .44 * occlusion * occlusion * max(0., dot(n,delta) / distanceToLight);
    }
    color += vec3(.12,.19,.23) * bounce;
    color += (.17 + .54 * max(n.x, .0)) * rim * vec3(.57,.84,1.);
    color += vec3(.13,.15,.18) * pow(max(0., diffuse), 7.);
    vec2 a = mat2(.87, -.49, .49, .87) * (n.xy - vec2(-.34,.66));
    float strip = length(a * vec2(2.45,7.3));
    color += vec3(.19,.20,.21) * (1. - smoothstep(.57,1.12,strip));
    color += vec3(.48) * exp(-48. * dot(a,a));
    vec2 b = mat2(.91, .42, -.42, .91) * (n.xy - vec2(.74,.37));
    color += vec3(.12,.15,.18) * (1. - smoothstep(.48,1.,length(b * vec2(11.,2.8))));
    gl_FragColor = vec4(color,1.);
  }`;

function pigment(hex: string) {
  const value = Number.parseInt(hex.slice(1), 16);
  return new Vector3(value >> 16, (value >> 8) & 255, value & 255).divideScalar(255);
}

function logoTexture(path: string) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext("2d")!;
  ctx.translate(8, 8);
  ctx.scale(10, 10);
  ctx.fill(new Path2D(path));
  return new CanvasTexture(canvas);
}

export function createRenderer(canvas: HTMLCanvasElement, context: WebGL2RenderingContext) {
  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  const scene = new Scene();
  const camera = new OrthographicCamera(0, 1, 0, -1, 1, 2000);
  camera.position.z = 1000;
  const geometry = new SphereGeometry(1, 48, 32);
  const centres = skills.map(() => new Vector3());
  const others = centres.map(centre => centres.filter(other => other !== centre));
  const meshes = skills.map((skill, i) => {
    const material = new ShaderMaterial({
      vertexShader, fragmentShader,
      uniforms: {
        sphere: { value: centres[i] },
        neighbours: { value: others[i].slice(0, 4) },
        enamel: { value: pigment(skill.body) },
        ink: { value: pigment(skill.ink) },
        mark: { value: logoTexture(skill.icon) },
      },
    });
    const mesh = new Mesh(geometry, material);
    scene.add(mesh);
    return mesh;
  });

  return {
    resize(width: number, height: number) {
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height, false);
      camera.right = width;
      camera.bottom = -height;
      camera.updateProjectionMatrix();
    },
    draw(balls: Ball[]) {
      balls.forEach((b, i) => centres[i].set(b.x, -b.y, b.radius));
      meshes.forEach((mesh, i) => {
        const neighbours: Vector3[] = mesh.material.uniforms.neighbours.value;
        others[i].sort((a, b) => a.distanceToSquared(centres[i]) - b.distanceToSquared(centres[i]));
        for (let j = 0; j < neighbours.length; j++) neighbours[j] = others[i][j];
        const { x, y, radius, rx, ry } = balls[i];
        mesh.position.set(x, -y, 0);
        mesh.scale.setScalar(radius);
        mesh.rotation.set(rx, ry, -ry * .45);
      });
      renderer.render(scene, camera);
    },
    dispose() {
      geometry.dispose();
      for (const mesh of meshes) {
        mesh.material.uniforms.mark.value.dispose();
        mesh.material.dispose();
      }
      renderer.dispose();
    },
  };
}
