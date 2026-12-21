// The ink is painted once on a latitude/longitude map. At each frame the
// camera samples only the visible hemisphere, including the curved horizon.
function makeSphereRenderer(canvas,concepts,closeup=[]) {
  const paintMap=makeConceptMap(concepts,closeup);
  const gl=canvas.getContext('webgl2',{alpha:false,antialias:false});
  if(!gl) {
    canvas.dataset.renderer='canvas';
    return makeCanvasSphere(canvas,paintMap,closeup.length>0);
  }
  const program=gl.createProgram();
  function shader(type,source) {
    const part=gl.createShader(type);
    gl.shaderSource(part,source);
    gl.compileShader(part);
    if(!gl.getShaderParameter(part,gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(part));
    gl.attachShader(program,part);
    gl.deleteShader(part);
  }
  shader(gl.VERTEX_SHADER,`#version 300 es
    void main() {
      vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);
      gl_Position=vec4(p,0.,1.);
    }`);
  shader(gl.FRAGMENT_SHADER,`#version 300 es
    precision highp float;
    uniform sampler2D globe,detail;
    uniform float radius,angle,longitude,unit;
    uniform vec2 viewport;
    out vec4 color;
    const float pi=3.14159265;
    void main() {
      vec2 p=(gl_FragCoord.xy-.5*viewport)*vec2(1.,-1.)/unit;
      float edge=radius-length(p);
      vec3 white=vec3(1.);
      vec3 blue=vec3(0.,0.,238./255.);
      vec2 floorPos=(p-vec2(0.,radius+28.))/vec2(280.,22.);
      vec3 background=white;
      ${closeup.length ? 'background-=vec3(.105,.09,.01)*exp(-dot(floorPos,floorPos));' : ''}
      if(edge < -1.) { color=vec4(background,1.); return; }

      // Orthographic ray/sphere intersection. Invert the x-axis rotation
      // to recover the original location of this point on the printed globe.
      vec2 xy=p/radius;
      float z=sqrt(max(0.,1.-dot(xy,xy)));
      float c=cos(angle),s=sin(angle);
      vec2 uv=vec2((atan(xy.x,z*c-xy.y*s)-longitude)/(2.*pi),
                   asin(clamp(xy.y*c+z*s,-1.,1.))/pi);
      vec2 local=uv*6.;
      float blend=1.-smoothstep(.40,.49,max(abs(local.x),abs(local.y)));
      float ink=texture(globe,.5+uv).r;
      ${closeup.length ? 'ink=mix(ink,texture(detail,.5+local).r,blend);' : ''}

      float rim=1.-z;
      float shade=rim*(.17+.075*xy.y+.05*xy.x)+.045*max(xy.y,0.);
      vec3 paper=white-vec3(1.,.92,.14)*shade;
      vec3 surface=mix(paper,blue,ink*(1.-.18*rim));
      surface=mix(blue,surface,smoothstep(1.,2.,edge));
      color=vec4(mix(background,surface,smoothstep(-.5,.5,edge)),1.);
    }`);
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const uniform=name=>gl.getUniformLocation(program,name);

  const anisotropy=gl.getExtension('EXT_texture_filter_anisotropic');
  function texture(unit,name,width,magnification) {
    const sheet=paintMap(width,magnification);
    gl.activeTexture(gl.TEXTURE0+unit);
    gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,gl.RED,gl.UNSIGNED_BYTE,sheet);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
    if(anisotropy) gl.texParameterf(gl.TEXTURE_2D,anisotropy.TEXTURE_MAX_ANISOTROPY_EXT,
      Math.min(8,gl.getParameter(anisotropy.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.uniform1i(uniform(name),unit);
    sheet.width=sheet.height=1;
  }
  const limit=gl.getParameter(gl.MAX_TEXTURE_SIZE);
  // Keep the video close-up sharp without allocating its extra map on the site.
  texture(0,'globe',Math.min(limit,closeup.length || canvas.clientWidth>550?8192:4096),1);
  if(closeup.length) texture(1,'detail',Math.min(4096,limit),6);
  const radius=uniform('radius'),angle=uniform('angle'),longitude=uniform('longitude');
  const viewport=uniform('viewport'),unit=uniform('unit');
  return (r,pitch,yaw=0)=>{
    gl.viewport(0,0,canvas.width,canvas.height);
    gl.uniform2f(viewport,canvas.width,canvas.height);
    gl.uniform1f(unit,closeup.length?1:canvas.width/1000);
    gl.uniform1f(radius,r);
    gl.uniform1f(angle,pitch);
    gl.uniform1f(longitude,yaw);
    gl.drawArrays(gl.TRIANGLES,0,3);
  };
}

function makeConceptMap(concepts,closeup) {
  const sheet=document.createElement('canvas');
  const ctx=sheet.getContext('2d',{alpha:false});
  const rows=51, step=27.6, gap=4;
  const mid=(rows-1)/2;
  const font='400 10px Arial, sans-serif';
  ctx.font=font;
  const pool=concepts.map(({label})=>({label,w:ctx.measureText(label).width+16.4}));
  const centers=closeup.map(labels=>labels.map(label=>{
    const index=pool.findIndex(tag=>tag.label===label);
    if(index<0) throw new Error('Missing opening concept '+label);
    return pool.splice(index,1)[0];
  }));
  const length=items=>items.reduce((sum,item)=>sum+item.w+gap,0);
  const bands=Array.from({length:rows},(_,i)=>{
    const width=2*rows*step*Math.cos((i-mid)*Math.PI/rows);
    const center=centers[i-mid+2]||[];
    return {i,width,center,space:width-length(center),items:[]};
  });
  // Pack from the small polar circles toward the equator. Reserve space for
  // the same fifteen labels as the oval close-up, in the same order.
  let free=bands.reduce((sum,b)=>sum+b.space,0);
  for(const band of [...bands].sort((a,b)=>a.width-b.width)) {
    let remaining=length(pool)*band.space/free;
    free-=band.space;
    while(pool.length) {
      let index=0;
      if(remaining<360) {
        const error=item=>Math.abs(item.w+gap-remaining);
        for(let j=1;j<pool.length;j++) if(error(pool[j])<error(pool[index])) index=j;
      }
      const size=pool[index].w+gap;
      if(band.items.length && size>2*remaining && free>1) break;
      band.items.push(pool.splice(index,1)[0]);
      remaining-=size;
    }
  }
  return function paintMap(width,magnification=1) {
    sheet.width=width;
    sheet.height=width/2;
    ctx.fillStyle='black';
    ctx.fillRect(0,0,width,width/2);
    ctx.fillStyle=ctx.strokeStyle='white';
    ctx.lineWidth=1;
    ctx.font=font;
    ctx.textBaseline='middle';
    ctx.textAlign='center';
    const scale=sheet.height*magnification/(rows*step);
    for(const {i,width:circ,center,items,space} of bands) {
      const y=sheet.height/2+(i-mid)*step*scale;
      if(y<-step*scale || y>sheet.height+step*scale) continue;
      const sx=width*magnification/circ;
      const start=center.length?-length(center)/2:(i%2?-.47:-.53)*circ;
      for(const wrap of [-1,0,1]) {
        let x=start+wrap*circ;
        function paint({label,w},stretch) {
          const cx=width/2+(x+(w+gap)*stretch/2)*sx;
          x+=(w+gap)*stretch;
          if(cx+w*sx*stretch/2<0 || cx-w*sx*stretch/2>width) return;
          ctx.setTransform(sx*stretch,0,0,scale,cx,y);
          ctx.beginPath();
          ctx.roundRect(.5-w/2,-10,w-1,20,4.3);
          ctx.stroke();
          ctx.fillText(label,0,.4);
        }
        for(const tag of center) paint(tag,1);
        const stretch=space/length(items);
        for(const tag of items) paint(tag,stretch);
      }
    }
    return sheet;
  };
}

// Software projection for browsers with WebGL disabled.
function makeCanvasSphere(canvas,paintMap,video) {
  const ctx=canvas.getContext('2d',{alpha:false});
  const sheet=paintMap(4096);
  function pixels(source) {
    const {width,height}=source;
    const rgba=source.getContext('2d').getImageData(0,0,width,height).data;
    const red=new Uint8Array(width*height);
    for(let i=0;i<red.length;i++) red[i]=rgba[i*4];
    return red;
  }
  const small=document.createElement('canvas');
  small.width=2048;
  small.height=1024;
  small.getContext('2d').drawImage(sheet,0,0,2048,1024);
  const base=pixels(small);
  sheet.width=small.width=1;
  let image;
  function smooth(t) {
    t=Math.max(0,Math.min(1,t));
    return t*t*(3-2*t);
  }
  function sample(map,width,u,v) {
    const x=(u-Math.floor(u))*width;
    const y=Math.min(width/2-1.001,Math.max(0,v*width/2));
    const i=Math.floor(y)*width+Math.floor(x);
    const j=(i+1)%width ? i+1 : i+1-width;
    const fx=x-Math.floor(x),fy=y-Math.floor(y);
    return ((map[i]*(1-fx)+map[j]*fx)*(1-fy)+(map[i+width]*(1-fx)+map[j+width]*fx)*fy)/255;
  }
  return (r,pitch,yaw=0)=>{
    const {width,height}=canvas;
    if(!image || image.width!==width || image.height!==height) image=ctx.createImageData(width,height);
    const data=image.data;
    data.fill(255);
    const unit=video?1:width/1000;
    const size=r*unit, c=Math.cos(pitch),s=Math.sin(pitch);
    for(let row=0;row<height;row++) {
      const py=(row+.5-height/2)/size;
      if(Math.abs(py)>1) continue;
      const half=Math.sqrt(1-py*py)*size;
      const end=Math.min(width,Math.floor(width/2+half));
      for(let col=Math.max(0,Math.ceil(width/2-half));col<end;col++) {
        const x=(col+.5-width/2)/size,y=py;
        const rim=1-Math.sqrt(x*x+y*y);
        const z=Math.sqrt(Math.max(0,1-x*x-y*y));
        const u=.5+(Math.atan2(x,z*c-y*s)-yaw)/(2*Math.PI);
        const v=.5+Math.asin(Math.max(-1,Math.min(1,y*c+z*s)))/Math.PI;
        let ink=sample(base,2048,u,v);
        ink=1-(1-ink*(.82+.18*z))*smooth(rim*r-1);
        const shade=(1-z)*(.17+.075*y+.05*x)+.045*Math.max(0,y);
        const i=(row*width+col)*4;
        data[i]=255*(1-shade)*(1-ink);
        data[i+1]=255*(1-.92*shade)*(1-ink);
        data[i+2]=255*(1-.14*shade)*(1-ink)+238*ink;
      }
    }
    ctx.putImageData(image,0,0);
  };
}
