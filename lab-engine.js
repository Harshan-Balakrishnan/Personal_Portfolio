// Pure functions shared by browser and tests.
export function sample(noise, outlier) {
  if (!Number.isFinite(noise) || noise < 0 || noise > 100) throw new RangeError('Noise must be 0–100');
  const points = Array.from({length: 24}, (_, i) => {
    const x = i + 1;
    return [x, 8 + 1.4*x + noise/100 * 12 * Math.sin(i*2.39)];
  });
  if (outlier) points.push([27, 0]);
  return points;
}
export function jsSlope(n, sx, sy, sxx, sxy) {
  const denominator = n*sxx - sx*sx;
  return denominator > 0 ? (n*sxy - sx*sy)/denominator : NaN;
}
export function fit(points, calculate = jsSlope) {
  if (points.length < 2 || points.some(p => !Array.isArray(p) || p.length !== 2 || !p.every(Number.isFinite))) throw new RangeError('At least two finite points required');
  let sx=0,sy=0,sxx=0,sxy=0;
  for (const [x,y] of points) {sx+=x;sy+=y;sxx+=x*x;sxy+=x*y}
  const n=points.length, slope=calculate(n,sx,sy,sxx,sxy);
  if (!Number.isFinite(slope)) throw new RangeError('Regression requires variation in x');
  const intercept=(sy-slope*sx)/n;
  const residual=points.reduce((s,[x,y])=>s+(y-intercept-slope*x)**2,0);
  const total=points.reduce((s,[,y])=>s+(y-sy/n)**2,0);
  return {slope,intercept,r2:total>0?Math.max(0,Math.min(1,1-residual/total)):null};
}
export async function loadEngine() {
  try {
    const response=await fetch(new URL('./lab/engine.wasm',import.meta.url));
    if(!response.ok) throw new Error('WASM unavailable');
    const {instance}=await WebAssembly.instantiate(await response.arrayBuffer());
    const slope=instance.exports.regression_slope;
    if(typeof slope!=='function'||Math.abs(slope(3,6,12,14,28)-2)>1e-10) throw new Error('Invalid engine');
    return {slope,name:'Rust / WebAssembly'};
  } catch { return {slope:jsSlope,name:'JavaScript fallback'} }
}
