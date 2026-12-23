// Original procedural light field. All dimensions come from the rendered app window.
const vertexSource = `
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`;

const fragmentSource = `
precision highp float;
uniform vec2 resolution;
uniform vec4 surface;
uniform vec4 intro; // falling front, seconds since impact, edge reach, impact amount
uniform vec3 tint;
uniform float beamX;
uniform float radius;
uniform float scale;
uniform float time;
uniform float compact;

float sq(float x) { return x * x; }
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x),
             mix(hash(i + vec2(0., 1.)), hash(i + 1.), f.x), f.y);
}
float boxDistance(vec2 p, vec2 halfSize, float r) {
  vec2 q = abs(p) - halfSize + r;
  return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r;
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, resolution.y - gl_FragCoord.y);
  vec2 center = (surface.xy + surface.zw) * .5;
  float sd = boxDistance(p - center, (surface.zw - surface.xy) * .5, radius);
  if (sd < -.6 * scale) { gl_FragColor = vec4(0.); return; }

  float x = (p.x - beamX) / scale;
  float ax = abs(x);
  float h = (surface.y - p.y) / scale;
  float outside = max(sd / scale, 0.);
  float above = smoothstep(-1., 1., h);
  float reveal = 1. - smoothstep(intro.x - 65. * scale, intro.x + 8. * scale, p.y);
  float impact = intro.w;
  // On phones the copy fills the width. Keep the bright shaft below the copy.
  float shaftMask = mix(1., 1. - smoothstep(28., 135., h), compact);
  float pulse = 1. + .035 * sin(time * 1.8) + .02 * sin(time * 3.1);
  float below = exp(-sq(min(h, 0.) / 42.));
  vec3 mint = min(tint * vec3(1.2, 1.25, 1.22), vec3(1.));
  vec3 white = vec3(.94, 1., .96);
  vec3 shade = mix(tint, mint, .4 + .25 * sin(x * .006));
  vec3 light = vec3(0.);

  // An exponential cross-section gives a white-hot thread with a coloured corona.
  light += (white * 13. * exp(-ax / 2.8)
         + mint * 2.5 * exp(-ax / 10.)
         + tint * .43 * exp(-ax / 45.)
         + tint * .11 * exp(-ax / 115.)) * reveal * below * pulse * shaftMask;
  float head = exp(-sq((p.y - intro.x) / (18. * scale)));
  light += white * head * 5. * exp(-ax / 5.) * (1. - impact) * shaftMask;

  // The impact skirt follows x * height = constant, bending smoothly into the rim.
  float reach = intro.z;
  float run = 1. - smoothstep(reach - 65., reach + 24., ax + outside * .7);
  float withinTop = smoothstep(surface.x - 4. * scale, surface.x + 45. * scale, p.x)
                  * (1. - smoothstep(surface.z - 45. * scale, surface.z + 4. * scale, p.x));
  float skirt = exp(-ax * (max(h, 0.) + 5.) / 1400.)
              * exp(-ax / 270.) * exp(-max(h - 32., 0.) / 115.);
  light += shade * skirt * 6.8 * above * withinTop * run * impact;
  light += mint * 4.5 * exp(-ax / 190.) * exp(-outside / 10.)
         * exp(-sq(min(h, 0.) / 18.)) * withinTop * run * impact;
  light += shade * .9 * exp(-ax / 230.) * exp(-outside / 38.)
         * exp(-sq(min(h, 0.) / 25.)) * withinTop * run * impact;

  // Fine contours shimmer along the same curved field instead of radiating as straight rays.
  float field = log(max((ax + 2.) * (max(h, 0.) + 2.), 1.));
  float lineId = floor(field * 7.);
  float flow = .17 * sin(time * .7 + lineId * 2.3 + log(max(h, 1.)));
  float thread = pow(max(0., cos(field * 44. + flow)), 32.);
  float filaments = smoothstep(1200., 2300., (ax + 2.) * (h + 2.))
                  * exp(-ax / 160.) * exp(-max(h, 0.) / 135.);
  light += white * thread * filaments * .45 * above * withinTop * run * impact
         * (.65 + .35 * sin(time * .9 + lineId * 1.7)) * mix(1., shaftMask, compact);

  // Light runs horizontally first, rounds the nearest corner, then pours down its outside.
  float edge = exp(-outside / 2.3) * 8. + exp(-outside / 9.) * 1.7;
  light += white * edge * exp(-sq(ax / 580.)) * exp(-sq(min(h, 0.) / 22.)) * run * impact;
  float edgeRight = surface.z - beamX;
  float fall = max(p.y - surface.y - radius * .5, 0.) / scale;
  float cornerReached = smoothstep(edgeRight / scale - 40., edgeRight / scale + 45., reach);
  float sideFront = max(intro.y - .28, 0.) * 285.;
  float sideReveal = 1. - smoothstep(sideFront - 45., sideFront + 15., fall + outside * .45);
  float sideWidth = 7. + fall * .15;
  float sideFade = exp(-sq(fall / 210.));
  float rightSide = smoothstep(surface.z - radius, surface.z + scale, p.x);
  float stream = .8 + .2 * noise(vec2(outside * .12, fall * .045 - time * 1.1));
  light += (white * 4. * exp(-outside / 3.) + mint * 1.7 * exp(-outside / sideWidth)
         + tint * .28 * exp(-outside / (sideWidth * 3.)))
         * sideFade * rightSide * cornerReached * sideReveal * impact * stream;

  // Slowly advecting haze and small falling motes give the shaft depth.
  vec2 cloudP = vec2(x / 145., h / 200. + time * .018);
  float cloud = noise(cloudP + noise(cloudP * 1.8 + time * .025));
  float haze = (.1 + cloud * .2) * exp(-ax / 145.)
             * (.45 + .55 * exp(-max(h, 0.) / 130.));
  light += tint * haze * below * reveal * mix(1., shaftMask, compact);
  vec2 dustP = vec2(x, p.y / scale - time * 22.);
  vec2 cell = floor(dustP / vec2(6., 13.));
  vec2 spot = (cell + .2 + .6 * vec2(hash(cell), hash(cell + 9.))) * vec2(6., 13.);
  float mote = exp(-sq(length(dustP - spot)) / .38) * step(.68, hash(cell + 3.));
  light += white * mote * .8 * exp(-ax / 46.) * above * reveal * shaftMask
         * (.55 + .45 * sin(time * 3. + hash(cell) * 6.28));
  float grid = 1. - smoothstep(.12, .35, length(fract(p / (3. * scale)) - .5));
  light += tint * grid * .035 * exp(-ax / 160.) * reveal * below * shaftMask;

  vec3 colour = 1. - exp(-light * pulse);
  float alpha = max(colour.r, max(colour.g, colour.b));
  colour += (hash(gl_FragCoord.xy) - .5) / 255. * min(alpha * 255., 1.);
  float mask = smoothstep(-.6 * scale, .5 * scale, sd);
  gl_FragColor = vec4(colour * mask, alpha * mask);
}
`;

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
  gl.deleteShader(shader);
  return null;
}

export function createHeroBeam(
  canvas: HTMLCanvasElement,
  surface: HTMLElement,
  reducedMotion: boolean,
  tint?: string
): (() => void) | undefined {
  const gl = canvas.getContext("webgl", {
    alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false,
  });
  if (!gl) return;
  const vertex = compile(gl, gl.VERTEX_SHADER, vertexSource);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, fragmentSource);
  const program = gl.createProgram();
  if (!vertex || !fragment || !program) {
    if (vertex) gl.deleteShader(vertex);
    if (fragment) gl.deleteShader(fragment);
    if (program) gl.deleteProgram(program);
    return;
  }
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { gl.deleteProgram(program); return; }
  const buffer = gl.createBuffer();
  if (!buffer) { gl.deleteProgram(program); return; }
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.useProgram(program);
  const position = gl.getAttribLocation(program, "position");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  const uniform = Object.fromEntries(
    ["resolution", "surface", "intro", "tint", "beamX", "radius", "scale", "time", "compact"]
      .map((name) => [name, gl.getUniformLocation(program, name)]),
  );
  const fallback =
    getComputedStyle(canvas).getPropertyValue("--beam-tint").trim() ||
    getComputedStyle(canvas).getPropertyValue("--color-accent").trim() ||
    "#f1f1f3";
  const colour = /^#[\da-f]{6}$/i.test(tint ?? "") ? (tint as string) : /^#[\da-f]{6}$/i.test(fallback) ? fallback : "#f1f1f3";
  const rgb = [1, 3, 5].map((i) => parseInt(colour.slice(i, i + 2), 16) / 255);
  gl.uniform3f(uniform.tint, rgb[0], rgb[1], rgb[2]);

  let frame = 0, elapsed = 0, previous = 0;
  let visible = true, disposed = false, dirty = true;
  let bounds = { left: 0, top: 0, right: 1, bottom: 1, radius: 16 };
  let ratio = 1, width = 1, height = 1;

  const measure = () => {
    const area = canvas.getBoundingClientRect();
    const windowBounds = surface.getBoundingClientRect();
    width = Math.max(1, area.width);
    height = Math.max(1, area.height);
    ratio = Math.min(window.devicePixelRatio || 1, 1.25, 1600 / Math.max(width, height));
    const pixelWidth = Math.round(width * ratio), pixelHeight = Math.round(height * ratio);
    if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
      canvas.width = pixelWidth;
      canvas.height = pixelHeight;
    }
    bounds = {
      left: windowBounds.left - area.left, top: windowBounds.top - area.top,
      right: windowBounds.right - area.left, bottom: windowBounds.bottom - area.top,
      radius: parseFloat(getComputedStyle(surface).borderTopRightRadius) || 16,
    };
    dirty = false;
  };

  const draw = (now: number) => {
    frame = 0;
    if (disposed || !visible || document.hidden) { previous = 0; return; }
    if (previous) elapsed += Math.min((now - previous) / 1000, .05);
    previous = now;
    // Track the app's entrance transform until it settles, then rely on ResizeObserver.
    if (dirty || elapsed < 1.8) measure();
    const s = Math.max(.6, Math.min(width / 1280, 1.25));
    const { left, top, right, bottom, radius } = bounds;
    const compact = width < 768;
    // Keep the shaft near the preview's right edge so it clears the hero copy.
    const anchor = left + (right - left) * .94;
    const fallProgress = Math.max(0, Math.min((elapsed - .2) / 1.15, 1));
    const front = -100 + (top + 180) * Math.pow(fallProgress, 1.35);
    const impactAt = .2 + 1.15 * Math.pow((top + 100) / (top + 180), 1 / 1.35);
    const age = reducedMotion ? 12 : Math.max(0, elapsed - impactAt);
    const impact = 1 - Math.exp(-age * 5);
    const reach = 850 * (1 - Math.exp(-age * 1.5));
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(uniform.resolution, canvas.width, canvas.height);
    gl.uniform4f(uniform.surface, left * ratio, top * ratio, right * ratio, bottom * ratio);
    gl.uniform4f(uniform.intro, (reducedMotion ? top + 180 : front) * ratio, age, reach, impact);
    gl.uniform1f(uniform.beamX, anchor * ratio);
    gl.uniform1f(uniform.radius, radius * ratio);
    gl.uniform1f(uniform.scale, s * ratio);
    gl.uniform1f(uniform.time, reducedMotion ? 0 : elapsed);
    gl.uniform1f(uniform.compact, compact ? 1 : 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    const phase = age > 2 ? "settled" : age > 0 ? "impact" : "falling";
    if (canvas.dataset.beamPhase !== phase) canvas.dataset.beamPhase = phase;
    if (!reducedMotion) frame = requestAnimationFrame(draw);
  };
  const wake = () => {
    if (!disposed && visible && !document.hidden && !frame) frame = requestAnimationFrame(draw);
  };
  const resize = new ResizeObserver(() => { dirty = true; wake(); });
  resize.observe(canvas);
  resize.observe(surface);
  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (!visible) { cancelAnimationFrame(frame); frame = 0; previous = 0; }
    else wake();
  });
  intersection.observe(canvas);
  const visibilityChanged = () => { previous = 0; wake(); };
  document.addEventListener("visibilitychange", visibilityChanged);
  wake();

  return () => {
    disposed = true;
    cancelAnimationFrame(frame);
    resize.disconnect();
    intersection.disconnect();
    document.removeEventListener("visibilitychange", visibilityChanged);
    gl.deleteBuffer(buffer);
    gl.deleteProgram(program);
  };
}
