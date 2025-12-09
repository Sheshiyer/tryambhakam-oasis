// Accretion Shader for Hero Background
export function initShader() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;

  const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
  if (!gl) {
    console.error('WebGL not supported');
    return;
  }

  // Resize canvas to fill window
  function resize() {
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

  // Fragment shader - Accretion effect
  const fragmentShaderSource = `
    precision highp float;
    uniform vec2 resolution;
    uniform float time;

    // Approximation of tanh function
    vec4 tanh_approx(vec4 x) {
      vec4 x2 = x * x;
      return x * (27.0 + x2) / (27.0 + 9.0 * x2);
    }

    void main() {
      vec2 FC = gl_FragCoord.xy;
      vec2 r = resolution;
      vec4 o = vec4(0.0);
      float t = time * 0.5;
      
      for(float i = 0.0; i < 20.0; i++) {
        float z = i * 0.5;
        vec3 p = z * normalize(vec3(FC.xy * 2.0 - r.xy, FC.x));
        p = vec3(atan(p.y / 0.2, p.x) * 2.0, p.z / 3.0, length(p.xy) - 5.0 - z * 0.2);
        
        float d = 1.0;
        for(float j = 1.0; j < 7.0; j++) {
          p += sin(p.yzx * j + t + 0.3 * i) / j;
        }
        
        d = length(vec4(0.4 * cos(p) - 0.4, p.z));
        z += d;
        o += (cos(p.x + i * 0.4 + z + vec4(6.0, 1.0, 2.0, 0.0)) + 1.0) / d;
      }
      
      o = tanh_approx(o * o / 400.0);
      gl_FragColor = o;
    }
  `;

  // Compile shader
  function compileShader(source, type) {
    const shader = gl.createShader(type);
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

  // Create program
  const program = gl.createProgram();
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

  // Animation loop
  let startTime = Date.now();
  function render() {
    const currentTime = (Date.now() - startTime) * 0.001;
    
    gl.uniform2f(resolutionLocation, canvas.width, canvas.height);
    gl.uniform1f(timeLocation, currentTime);
    
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    requestAnimationFrame(render);
  }
  render();
}
