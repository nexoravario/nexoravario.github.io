// WebGL 2 runtime. The page owns branding, layout, accessible controls and gestures.
window.saql = function(canvas, scene=window.SAQL_SCENE) {
  const gl=canvas.getContext("webgl2",{alpha:true,antialias:true});
  if(!gl||!scene?.parts?.length) throw Error("SAQL needs WebGL 2 and a built scene");
  const program=gl.createProgram();
  function shader(type,body) {
    const s=gl.createShader(type);
    gl.shaderSource(s,"#version 300 es\nprecision highp float;\n"+body);
    gl.compileShader(s);
    if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s));
    gl.attachShader(program,s);gl.deleteShader(s);
  }
  shader(gl.VERTEX_SHADER,[
    "layout(location=0) in vec3 position; layout(location=1) in vec3 normal;",
    "uniform vec3 pivot,travel,axis; uniform float angle,t,yaw,pitch,distanceZ,aspect;",
    "out vec3 N; out vec3 V;",
    "vec3 rot(vec3 v,vec3 a,float r){return v*cos(r)+cross(a,v)*sin(r)+a*dot(a,v)*(1.-cos(r));}",
    "vec3 orbit(vec3 v){return rot(rot(v,vec3(0,1,0),yaw),vec3(1,0,0),pitch);}",
    "void main(){",
    " vec3 p=orbit(rot(position-pivot,axis,angle*t)+pivot+travel*t);",
    " N=orbit(rot(normal,axis,angle*t)); V=vec3(0,0,distanceZ)-p;",
    " gl_Position=vec4(2.6*p.x/aspect,2.6*p.y,1.002*V.z-.2002,V.z);",
    "}"
  ].join("\n"));
  shader(gl.FRAGMENT_SHADER,[
    "in vec3 N; in vec3 V; out vec4 frag;",
    "uniform vec3 base; uniform float rough,metal;",
    "void main(){",
    " vec3 n=normalize(gl_FrontFacing?N:-N), v=normalize(V), r=reflect(-v,n);",
    " vec3 albedo=pow(base,vec3(2.2));",
    " float key=max(0.,dot(n,normalize(vec3(-.7,1.,.6))));",
    " float fill=.30+.16*n.y+.16*n.x;",
    " float band=pow(max(0.,dot(r,normalize(vec3(-.7,.85,.45)))),mix(95.,3.,rough));",
    " float rim=pow(max(0.,dot(r,normalize(vec3(.86,.3,-.4)))),mix(44.,2.,rough));",
    " vec3 f0=mix(vec3(.042),albedo,metal);",
    " vec3 F=f0+(1.-f0)*pow(1.-clamp(dot(n,v),0.,1.),5.);",
    " vec3 c=albedo*(1.-metal)*(fill+.85*key)+F*(.25+.18*r.y+(5.*band+2.*rim)*(1.-.78*rough));",
    " frag=vec4(pow(max(c,vec3(0.))/(1.+.32*max(c,vec3(0.))),vec3(1./2.2)),1.);",
    "}"
  ].join("\n"));
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
  const u={};
  for(const k of "pivot travel axis angle t yaw pitch distanceZ aspect base rough metal".split(" "))
    u[k]=gl.getUniformLocation(program,k);
  const meshes=scene.parts.map(p=>{
    const vao=gl.createVertexArray();gl.bindVertexArray(vao);
    function upload(target,data) {
      const buffer=gl.createBuffer();gl.bindBuffer(target,buffer);
      gl.bufferData(target,data,gl.STATIC_DRAW);return buffer;
    }
    const vb=upload(gl.ARRAY_BUFFER,new Float32Array(p.vertices));
    const ib=upload(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(p.indices));
    for(let i=0;i<2;i++){
      gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,3,gl.FLOAT,false,24,i*12);
    }
    return {p,vao,vb,ib};
  });
  let draws=0;
  function draw({yaw=0,pitch=0,distance=4,progress=0,parts={},colors={}}={}){
    const dpr=Math.min(2,window.devicePixelRatio||1);
    const w=Math.max(1,Math.round(canvas.clientWidth*dpr)),h=Math.max(1,Math.round(canvas.clientHeight*dpr));
    if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
    gl.viewport(0,0,w,h);gl.useProgram(program);gl.enable(gl.DEPTH_TEST);
    gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    gl.uniform1f(u.aspect,w/h);gl.uniform1f(u.distanceZ,distance);
    gl.uniform1f(u.yaw,yaw);gl.uniform1f(u.pitch,pitch);
    for(const {p,vao} of meshes){
      gl.bindVertexArray(vao);
      for(const k of ["axis","pivot","travel"]) gl.uniform3fv(u[k],p[k]);
      for(const k of ["angle","rough","metal"]) gl.uniform1f(u[k],p[k]);
      const c=colors[p.id]??p.color;
      gl.uniform3f(u.base,((c>>16)&255)/255,((c>>8)&255)/255,(c&255)/255);
      gl.uniform1f(u.t,parts[p.id]??progress);
      gl.drawElements(gl.TRIANGLES,p.indices.length,gl.UNSIGNED_INT,0);
    }
    if(!draws && gl.getError()!==gl.NO_ERROR)throw Error("SAQL draw failed");
    canvas.dataset.saqlBuild=scene.build; canvas.dataset.saqlFrames=String(++draws);
  }
  function dispose(){
    for(const m of meshes){gl.deleteBuffer(m.vb);gl.deleteBuffer(m.ib);gl.deleteVertexArray(m.vao);}
    gl.deleteProgram(program);
  }
  return {draw,dispose};
};
