// Tegn kun anløbsbroen i WebGL. Hvis 3D er slået fra, beholder vi udsigten over vandet.
function anloebsbro(data) {
  if (!data || data.byteLength < 4) return;
  const skel = 4 + new DataView(data).getUint32(0, true) * 12;
  if (skel >= data.byteLength || (data.byteLength - skel) % 6) return;
  const flade = document.createElement('canvas');
  flade.width = innerWidth < 900 ? 960 : 1600;
  flade.height = (flade.width * 9) / 16;
  const gl = flade.getContext('webgl', { alpha: true, antialias: true, powerPreference: 'low-power' });
  if (!gl) return;
  const program = gl.createProgram();
  function shader(type, tekst) {
    const s = gl.createShader(type);
    gl.shaderSource(s, tekst);
    gl.compileShader(s);
    gl.attachShader(program, s);
    gl.deleteShader(s);
  }
  shader(
    gl.VERTEX_SHADER,
    `
    attribute vec3 sted, normal, farve;
    varying vec3 p, n, tra;
    uniform vec3 kamera;
    uniform vec2 retning;
    void main() {
      p = sted * 0.001;
      n = normal;
      tra = farve;
      vec3 v = p - kamera;
      vec3 frem = normalize(vec3(retning.x, 1., retning.y));
      vec3 side = normalize(vec3(1., -retning.x, 0.));
      vec3 op = cross(side, frem);
      float dybde = dot(v, frem);
      gl_Position = vec4(dot(v, side) * (4./3.), dot(v, op) * (64./27.), dybde * 0.99 - 0.1, dybde);
    }`,
  );
  shader(
    gl.FRAGMENT_SHADER,
    `
    precision mediump float;
    varying vec3 p, n, tra;
    void main() {
      vec3 sol = normalize(vec3(3.3, 3.9, 2.4) - p);
      float lys = max(0., dot(normalize(n), sol));
      float aare = p.y * 162. + 1.7 * sin(p.x*3. + p.y*7.);
      float fibre = 0.94 + 0.04 * sin(aare) + 0.02 * sin(aare*3.);
      vec3 skygge = vec3(.034, .047, .067) + tra * .19;
      vec3 gloed = (tra * vec3(1.45, .99, .61) + vec3(.16,.075,.016)) * lys;
      gl_FragColor = vec4((skygge + gloed) * fibre, 1.);
    }`,
  );
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Uint8Array(data, 4, skel - 4), gl.STATIC_DRAW);
  for (const [navn, type, start] of [
    ['sted', gl.SHORT, 0],
    ['normal', gl.BYTE, 6],
    ['farve', gl.UNSIGNED_BYTE, 9],
  ]) {
    const felt = gl.getAttribLocation(program, navn);
    gl.enableVertexAttribArray(felt);
    gl.vertexAttribPointer(felt, 3, type, start !== 0, 12, start);
  }
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  const indeks = new Uint16Array(data, skel);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indeks, gl.STATIC_DRAW);
  gl.enable(gl.DEPTH_TEST);
  const kamera = gl.getUniformLocation(program, 'kamera');
  const retning = gl.getUniformLocation(program, 'retning');
  return (g, tid) => {
    if (gl.isContextLost()) return;
    // Samme kamerabane og 24 mm brændvidde som i den oprindelige film.
    const t = tid / 4;
    gl.uniform3f(kamera, 0.27 + t * 0.64, -2.35 + t * 1.72, 1.35 + 0.07 * t + 0.66 * t ** 4);
    gl.uniform2f(retning, 0.12 + t * 0.16, 0.037 + t * 0.02);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.drawElements(gl.TRIANGLES, indeks.length, gl.UNSIGNED_SHORT, 0);
    g.drawImage(flade, 0, 0, g.canvas.width, g.canvas.height);
  };
}
