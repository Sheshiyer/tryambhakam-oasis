// Tryambakam OASIS - WebGL Shader Implementation
export function initShader(): void {
  const canvas = document.getElementById('hero-canvas') as HTMLCanvasElement;
  if (!canvas) {
    console.error('initShader: Canvas not found');
    return;
  }
  
  console.log('initShader: Canvas found, initializing WebGL...');

  const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl') as WebGLRenderingContext;
  if (!gl) {
    console.warn('WebGL not supported, using fallback background');
    // Add a CSS gradient fallback
    canvas.style.background = 'radial-gradient(ellipse at center, rgba(34, 211, 238, 0.1) 0%, rgba(0, 0, 0, 1) 100%)';
    return;
  }

  // Resize canvas to fill window
  function resize(): void {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    gl.viewport(0, 0, canvas.width, canvas.height);
  }
  resize();
  window.addEventListener('resize', resize);

  // Vertex shader
  const vertexShaderSource = `
    attribute vec2 position;
    void main() {
      gl_Position = vec4(position, 0.0, 1.0);
    }
  `;

  // Fragment shader - Custom accretion effect
  const fragmentShaderSource = `
    precision highp float;
    uniform vec2 resolution;
    uniform float time;

    // HSV to RGB conversion - accepts 3 floats (h, s, v)
    vec3 hsv(float h, float s, float v) {
      vec4 K = vec4(1.0, 2.0 / 3.0, 1.0 / 3.0, 3.0);
      vec3 p = abs(fract(vec3(h) + K.xyz) * 6.0 - K.www);
      return v * mix(K.xxx, clamp(p - K.xxx, 0.0, 1.0), s);
    }

    void main() {
      vec2 FC = gl_FragCoord.xy;
      vec2 r = resolution;
      vec4 o = vec4(0.0);
      float t = time * 0.05; // Significantly slowed down rotation

      float i, e, R, s;
      vec3 q, p = vec3(0.0), d = vec3(FC.xy/r.x*.7+vec2(-.35,1.22),1.5);
      
      q.zy--;
      
      for(i = 0.0; i++<76.;) {
        e += i/5e6;
        o.rgb += hsv(.6, p.x+t, e/75.);
        s = 3.;
        R = length(p); // Use previous p's length
        p = q += d*e*R*.1;
        p = vec3(log2(R=length(p))-t, exp2(R-p.z/R), t-atan(p.xy,.02-p.yx)*2.);
        e = --p.y;
        for(s=3.0; s<1e2; s+=s) {
          e += dot(cos(p*s), sin(p.xyx*s))/s*.8;
        }
      }

      gl_FragColor = o;
    }
  `;

  // Compile shader
  function compileShader(source: string, type: number): WebGLShader | null {
    const shader = gl.createShader(type);
    if (!shader) return null;

    gl.shaderSource(shader, source);
    gl.compileShader(shader);

    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      console.error('Shader compile error:', gl.getShaderInfoLog(shader));
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  }

  const vertexShader = compileShader(vertexShaderSource, gl.VERTEX_SHADER);
  const fragmentShader = compileShader(fragmentShaderSource, gl.FRAGMENT_SHADER);

  if (!vertexShader || !fragmentShader) {
    console.error('Failed to compile shaders');
    return;
  }

  // Create program
  const program = gl.createProgram();
  if (!program) return;

  gl.attachShader(program, vertexShader);
  gl.attachShader(program, fragmentShader);
  gl.linkProgram(program);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error('Program link error:', gl.getProgramInfoLog(program));
    return;
  }

  gl.useProgram(program);

  // Create buffer for full-screen quad
  const positionBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
    -1, -1,
     1, -1,
    -1,  1,
     1,  1
  ]), gl.STATIC_DRAW);

  const positionLocation = gl.getAttribLocation(program, 'position');
  gl.enableVertexAttribArray(positionLocation);
  gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

  // Get uniform locations
  const resolutionLocation = gl.getUniformLocation(program, 'resolution');
  const timeLocation = gl.getUniformLocation(program, 'time');

  // Animation loop with cleanup
  const startTime = Date.now();
  let animationFrameId: number | null = null;
  let isActive = true;

  function render(): void {
    if (!isActive) return;

    const currentTime = (Date.now() - startTime) * 0.001;

    gl.uniform2f(resolutionLocation, canvas.width, canvas.height);
    gl.uniform1f(timeLocation, currentTime);

    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    animationFrameId = requestAnimationFrame(render);
  }

  render();

  // Cleanup on page unload
  window.addEventListener('beforeunload', () => {
    isActive = false;
    if (animationFrameId !== null) {
      cancelAnimationFrame(animationFrameId);
    }
    gl.deleteProgram(program);
    gl.deleteShader(vertexShader);
    gl.deleteShader(fragmentShader);
    gl.deleteBuffer(positionBuffer);
  });
}
