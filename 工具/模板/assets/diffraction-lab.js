"use strict";

const diffractionWave = ['lambda', '光波长 λ', 'nm', 400, 700, 1, 532];
const diffractionFocus = ['f', '透镜焦距 f', 'mm', 80, 240, 1, 150];
const apertureDiameter = ['D', '圆孔直径 D', 'μm', 60, 240, 1, 120];
const gratingPeriod = ['d', '光栅常数 d', 'μm', 3, 12, .1, 5, 1];
const slitCount = ['N', '受照缝数 N', '', 2, 24, 1, 8];
const slitRatio = ['ratio', '光栅常数与缝宽之比 d/a', '', 2, 6, 1, 3];
const firstAiryZero = 3.8317059702;
const microns = nm => nm / 1000;
const sinc = x => x === 0 ? 1 : Math.sin(x) / x;
const directionSine = (x, f) => x / Math.hypot(f, x);
const screenPosition = (sine, f) => f * sine / Math.sqrt(1 - sine ** 2);
const airyRadius = p => screenPosition(firstAiryZero * microns(p.lambda) / (Math.PI * p.D), p.f);
const rayleighLimit = p => Math.asin(firstAiryZero * microns(p.lambda) / (Math.PI * p.D));
const airyArgument = (p, r) => Math.PI * p.D * directionSine(r, p.f) / microns(p.lambda);
const plane = '透镜后焦平面';
const degree = Math.PI / 180;
const airFormula = '<math><msub><mi>r</mi><mn>0</mn></msub><mo>≈</mo><mn>1.22</mn><mfrac><mrow><mi>f</mi><mi>λ</mi></mrow><mi>D</mi></mfrac></math>';

// Integrate the normalized Fourier transform of a circular pupil using Simpson’s rule.
const radialStep = .035;
const radialAmplitude = [];
function airyAmplitude(u) {
  if (u === 0) return 1;
  const segments = 32 + 2 * Math.ceil(u);
  const step = Math.PI / (2 * segments);
  let sum = 1;
  for (let i = 1; i < segments; i++) {
    const theta = i * step;
    sum += (i % 2 ? 4 : 2) * Math.cos(u * Math.sin(theta)) * Math.cos(theta) ** 2;
  }
  return 4 * step * sum / (3 * Math.PI);
}
function airy(u) {
  const sample = u / radialStep;
  const i = Math.floor(sample);
  while (radialAmplitude.length <= i + 1) {
    radialAmplitude.push(airyAmplitude(radialAmplitude.length * radialStep));
  }
  return (radialAmplitude[i] + (sample - i) * (radialAmplitude[i + 1] - radialAmplitude[i])) ** 2;
}

function gratingPower(p, wave, sine) {
  const order = p.d * sine / microns(wave);
  const phase = Math.PI * (order - Math.round(order));
  const array = sinc(p.N * phase) / sinc(phase);
  return (sinc(Math.PI * order / p.ratio) * array) ** 2;
}

const diffractionModes = {
  slit: {
    title: '单缝衍射', short: '半波带与暗纹', plane, half: 5, scale: 2,
    params: [diffractionWave, ['a', '狭缝宽度 a', 'μm', 40, 200, 1, 90], diffractionFocus],
    reason: '平行光垂直照射狭缝。中央方向的子波同相叠加。缝两端的光程差达到整数倍波长时，各半波带成对抵消，形成暗纹。',
    formula: '<math><mi>a</mi><mi>sin</mi><mo>⁡</mo><mi>φ</mi><mo>=</mo><mo>±</mo><mi>k</mi><mi>λ</mi><mo>,</mo><mspace width=".4em"/><mi>k</mi><mo>=</mo><mn>1</mn><mo>,</mo><mn>2</mn><mo>,</mo><mo>…</mo></math><math><mi>Δ</mi><msub><mi>x</mi><mn>0</mn></msub><mo>≈</mo><mfrac><mrow><mn>2</mn><mi>f</mi><mi>λ</mi></mrow><mi>a</mi></mfrac></math>',
    intensity: (p, x) => sinc(Math.PI * p.a * directionSine(x, p.f) / microns(p.lambda)) ** 2,
    metric: p => ['中央明纹线宽', (2 * screenPosition(microns(p.lambda) / p.a, p.f)).toFixed(3), 'mm']
  },
  aperture: {
    title: '圆孔衍射', short: '艾里斑与暗环', plane, half: 4, scale: 1,
    params: [diffractionWave, apertureDiameter, diffractionFocus],
    reason: '平行光通过圆孔，在焦平面形成中央艾里斑和同心明暗环。第一暗环围住艾里斑，斑内约含总衍射能量的 84%。',
    formula: '<math><msub><mi>φ</mi><mn>0</mn></msub><mo>≈</mo><mn>1.22</mn><mfrac><mi>λ</mi><mi>D</mi></mfrac></math>' + airFormula,
    intensity: (p, x, y) => airy(airyArgument(p, Math.hypot(x, y))),
    metric: p => ['第一暗环半径', airyRadius(p).toFixed(3), 'mm']
  },
  rayleigh: {
    title: '瑞利判据', short: '两个等亮物点', plane, half: 5, scale: 1,
    params: [diffractionWave, apertureDiameter, diffractionFocus,
      ['separation', '物点角距 / 最小分辨角', '倍', 0, 2.5, .05, 1, 2]],
    reason: '两个等强非相干物点的像在焦平面上按光强相加。一个艾里斑的中心落在另一个的第一暗环上时，两像刚好分辨。',
    formula: '<math><msub><mi>δ</mi><mi>φ</mi></msub><mo>≈</mo><mn>1.22</mn><mfrac><mi>λ</mi><mi>D</mi></mfrac></math>' + airFormula,
    sample: p => {
      const center = screenPosition(Math.sin(p.separation * rayleighLimit(p) / 2), p.f);
      return (x, y) => (airy(airyArgument(p, Math.hypot(x - center, y))) +
        airy(airyArgument(p, Math.hypot(x + center, y)))) / 2;
    },
    reference: '双像重合时的峰值',
    metric: p => {
      const state = p.separation < 1 ? '低于瑞利限' : p.separation === 1 ? '刚好分辨' : '超过瑞利限';
      return ['最小分辨角', (rayleighLimit(p) * 1000).toFixed(3), ' mrad · ' + state];
    }
  },
  grating: {
    title: '光栅衍射', short: '主极大与缺级', plane, scale: 10,
    half: p => p.f * .34,
    params: [diffractionWave, gratingPeriod, slitCount, slitRatio,
      ['angle', '入射角 θ', '°', -8, 8, .25, 0, 2], diffractionFocus],
    reason: '多缝干涉产生主极大，单缝衍射决定外包络。主极大若落在单缝暗纹上，就发生缺级。斜入射使零级移到 φ = −θ。',
    formula: '<math><mi>d</mi><mo>(</mo><mi>sin</mi><mo>⁡</mo><mi>θ</mi><mo>+</mo><mi>sin</mi><mo>⁡</mo><mi>φ</mi><mo>)</mo><mo>=</mo><mi>k</mi><mi>λ</mi></math><math><mi>k</mi><mo>=</mo><mfrac><mi>d</mi><mi>a</mi></mfrac><msup><mi>k</mi><mo>′</mo></msup></math><math><mi>R</mi><mo>=</mo><mo>|</mo><mi>k</mi><mo>|</mo><mi>N</mi></math>',
    sample: p => {
      const incidence = Math.sin(p.angle * degree);
      return x => gratingPower(p, p.lambda, incidence + directionSine(x, p.f));
    },
    metric: p => [`每隔 ${p.ratio} 级缺级（零级除外） · 一级色分辨率`, String(p.N), '']
  },
  white: {
    title: '白光光谱', short: '光栅色散', plane, scale: 10,
    half: p => p.f * .34,
    params: [gratingPeriod, slitCount, slitRatio, diffractionFocus],
    reason: '白光中的各波长按光强叠加。零级仍为白光，同一级中红光比紫光离中央更远。调大光栅常数，可把更多级次移入屏幕，观察光谱重叠。',
    formula: '<math><mi>d</mi><mi>sin</mi><mo>⁡</mo><mi>φ</mi><mo>=</mo><mi>k</mi><mi>λ</mi></math><math><mi>x</mi><mo>=</mo><mi>f</mi><mi>tan</mi><mo>⁡</mo><mi>φ</mi></math>',
    spectral: true,
    metric: p => ['一级光谱到中央的距离',
      [400, 700].map(wave => screenPosition(microns(wave) / p.d, p.f).toFixed(1)).join('–'), 'mm']
  }
};

function whiteSampler(p, colorAt) {
  const waves = Array.from({length: 151}, (_, i) => 400 + 2 * i);
  const totals = [0, 0, 0];
  const spectrumWeights = waves.map(wave => colorAt(wave).map((channel, i) => {
    const weight = (channel / 255) ** 3;
    totals[i] += weight;
    return weight;
  }));
  return x => {
    const sine = directionSine(x, p.f);
    const rgb = [0, 0, 0];
    let intensity = 0;
    for (let i = 0; i < waves.length; i++) {
      const power = gratingPower(p, waves[i], sine);
      intensity += power;
      for (let channel = 0; channel < 3; channel++) rgb[channel] += spectrumWeights[i][channel] * power;
    }
    return {light: intensity / waves.length, rgb: rgb.map((v, i) => v / totals[i])};
  };
}

function diffractionGeometry(key, p, aspect) {
  const geo = {faces: [], rays: [], marks: [], labels: [], screens: [], details: [], sampleMarks: []};
  const center = 1.42;
  const apertureX = -1.53;
  const lensX = .53;
  const detectorX = lensX + 1.45 + p.f / 130;
  const circular = key === 'aperture' || key === 'rayleigh';
  const single = key === 'slit';
  const apertureName = single ? '单缝板' : circular ? '圆孔光阑' : '透射光栅';
  const rect = (x, left, right, halfHeight) => [
    [x, left, center + halfHeight], [x, right, center + halfHeight],
    [x, right, center - halfHeight], [x, left, center - halfHeight]
  ];
  const face = (vertices, fill, stroke = '#a1b1dfb5') => geo.faces.push({vertices, fill, stroke});
  const label = (name, x, y, z, dy) => geo.labels.push({name, at: [x, y, z], dx: 0, dy});
  const path = (vertices, kind, main = true) => geo.rays.push({vertices, kind, main});
  const disk = (x, radius) => Array.from({length: 48}, (_, i) => {
    const angle = i * Math.PI / 24;
    return [x, radius * Math.cos(angle), center + radius * Math.sin(angle)];
  });
  const width = single ? .10 + p.a / 520 : circular ? .17 + p.D / 440 : .13;
  if (single) {
    face(rect(apertureX, -1.23, -width / 2, 1.08), '#4b5d7a95');
    face(rect(apertureX, width / 2, 1.23, 1.08), '#4b5d7a95');
  } else {
    face(rect(apertureX, -1.23, 1.23, 1.08), '#4b5d7a95');
    if (circular) {
      face(disk(apertureX, width), '#74dbea56', '#a6ecf7');
    } else {
      for (let i = 0; i < p.N; i++) {
        const y = 1.94 * (i / (p.N - 1) - .5);
        geo.details.push({vertices: [[apertureX, y, center - .82], [apertureX, y, center + .82]], color: '#a6ecf7'});
      }
    }
  }
  face(disk(lensX, 1.29), '#509db94f', '#9bd4edcc');
  const screen = rect(detectorX, -1.38, 1.38, 1.38 * aspect);
  face(screen, '#101a2e');
  geo.screens.push({corners: [screen[0], screen[1], screen[3]], opacity: .86});
  const incidence = key === 'grating' ? Math.sin(p.angle * degree) : 0;
  const focusOffset = key === 'rayleigh' ? p.separation * airyRadius(p) / (2 * diffractionModes.rayleigh.half) * 1.38 : 0;
  const zeroOrder = key === 'grating' ? 1.38 * screenPosition(-incidence, p.f) / diffractionModes.grating.half(p) : 0;
  for (const [i, offset] of (key === 'rayleigh' ? [-focusOffset, focusOffset] : [zeroOrder]).entries()) {
    const kind = i ? 'second' : 'first';
    const spread = single ? width * .4 : circular ? width * .7 : .82;
    const targets = key === 'rayleigh' ? [offset] : [offset, offset - .59, offset + .59];
    for (const [j, y] of [-spread, 0, spread].entries()) {
      path([[-4.07, y - offset, center], [apertureX, y, center]], 'in');
      for (const [index, target] of targets.entries()) {
        path([[apertureX, y, center], [lensX, y + target * .37, center], [detectorX, target, center]], kind, index === 0 && j === 1);
      }
    }
  }
  label(key === 'rayleigh' ? '两束平行光' : '入射平行光', -3.85, 0, center, -18);
  label(apertureName, apertureX, 0, center + 1.08, -12);
  label('会聚透镜', lensX, 0, center + 1.29, -12);
  label('后焦平面', detectorX, 0, center + 1.38 * aspect, -12);
  return geo;
}
