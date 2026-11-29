import { useEffect, useRef } from "react";

const VERTEX_SHADER = `
  attribute vec2 aPosition;
  varying vec2 vUv;

  void main() {
    vUv = aPosition * 0.5 + 0.5;
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;

  uniform float uTime;
  uniform float uLight;
  uniform float uHover;
  uniform vec2 uMouse;
  varying vec2 vUv;

  void main() {
    vec2 p = vUv - 0.5;
    p.x *= 1.25;

    vec2 lightPosition = (uMouse - 0.5) * vec2(1.25, 1.0);
    float flashlight = exp(-length(p - lightPosition) * 5.5) * 0.13;
    float ambient = exp(-length(p) * 3.1) * 0.045;
    float drift = sin(uTime * 0.35 + p.x * 4.0) * 0.008;
    float strength = (flashlight + ambient + drift) * (1.0 + uHover * 0.18) * (1.0 - uLight);

    gl_FragColor = vec4(0.929, 0.929, 0.949, max(strength, 0.0));
  }
`;

interface WebGLHeroProps {
  theme: "dark" | "light";
}

function compileShader(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;

  gl.shaderSource(shader, source);
  gl.compileShader(shader);

  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }

  return shader;
}

export function WebGLHero({ theme }: WebGLHeroProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const themeRef = useRef(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "low-power",
      preserveDrawingBuffer: false,
    });
    if (!gl) return;

    const vertexShader = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fragmentShader = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    const program = gl.createProgram();
    if (!vertexShader || !fragmentShader || !program) {
      if (vertexShader) gl.deleteShader(vertexShader);
      if (fragmentShader) gl.deleteShader(fragmentShader);
      if (program) gl.deleteProgram(program);
      return;
    }

    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);
    gl.deleteShader(vertexShader);
    gl.deleteShader(fragmentShader);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }

    gl.useProgram(program);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.clearColor(0, 0, 0, 0);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    );

    const position = gl.getAttribLocation(program, "aPosition");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const uniforms = {
      time: gl.getUniformLocation(program, "uTime"),
      light: gl.getUniformLocation(program, "uLight"),
      hover: gl.getUniformLocation(program, "uHover"),
      mouse: gl.getUniformLocation(program, "uMouse"),
    };

    const targetMouse = { x: 0.76, y: 0.56 };
    const currentMouse = { ...targetMouse };
    let pointerActive = false;
    let visible = true;
    let frame = 0;
    let lastRender = 0;
    let elapsed = 0;

    const render = (time: number) => {
      const delta = Math.min((time - lastRender) / 1000, 0.05);
      lastRender = time;
      elapsed += delta;
      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.12;
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.12;

      gl.uniform1f(uniforms.time, elapsed);
      gl.uniform1f(uniforms.light, themeRef.current === "light" ? 1 : 0);
      gl.uniform1f(uniforms.hover, pointerActive ? 1 : 0);
      gl.uniform2f(uniforms.mouse, currentMouse.x, currentMouse.y);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    const resize = () => {
      const width = Math.max(canvas.clientWidth, 1);
      const height = Math.max(canvas.clientHeight, 1);
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.25, Math.sqrt(720000 / (width * height)));
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      gl.viewport(0, 0, canvas.width, canvas.height);
      render(performance.now());
    };

    const loop = (time: number) => {
      frame = requestAnimationFrame(loop);
      if (!visible || document.hidden) return;

      const interval = pointerActive ? 1000 / 30 : 1000 / 12;
      if (time - lastRender < interval) return;
      render(time);
    };

    const surface = canvas.parentElement ?? canvas;
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const rect = surface.getBoundingClientRect();
      targetMouse.x = (event.clientX - rect.left) / rect.width;
      targetMouse.y = 1 - (event.clientY - rect.top) / rect.height;
      pointerActive = true;
    };
    const onPointerLeave = () => {
      pointerActive = false;
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.02 },
    );
    intersectionObserver.observe(canvas);

    surface.addEventListener("pointermove", onPointerMove, { passive: true });
    surface.addEventListener("pointerleave", onPointerLeave);
    resize();
    frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      surface.removeEventListener("pointermove", onPointerMove);
      surface.removeEventListener("pointerleave", onPointerLeave);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" />;
}
