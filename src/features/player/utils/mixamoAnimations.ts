import * as THREE from 'three';

const MIXAMO_PREFIX_RE = /^mixamorig\d*_?/;

interface RigSnapshot {
  byName: Map<string, THREE.Object3D>;
  restWorldQ: Map<string, THREE.Quaternion>;
  restLocalQ: Map<string, THREE.Quaternion>;
  restPos: Map<string, THREE.Vector3>;
}

function normalizeMixamoBoneKey(name: string): string {
  return name.replace(MIXAMO_PREFIX_RE, '');
}

function findBoneByKey(
  root: THREE.Object3D,
  normalizedKey: string
): THREE.Object3D | null {
  let found: THREE.Object3D | null = null;
  root.traverse((obj) => {
    if (!found && obj.name && normalizeMixamoBoneKey(obj.name) === normalizedKey) {
      found = obj;
    }
  });
  return found;
}

function buildBoneNameLookup(root: THREE.Object3D): Map<string, string> {
  const map = new Map<string, string>();
  root.traverse((obj) => {
    if (!obj.name) return;
    map.set(obj.name, obj.name);
    const key = normalizeMixamoBoneKey(obj.name);
    if (!map.has(key)) {
      map.set(key, obj.name);
    }
  });
  return map;
}

function captureRigSnapshot(root: THREE.Object3D): RigSnapshot {
  root.updateMatrixWorld(true);
  const byName = new Map<string, THREE.Object3D>();
  const restWorldQ = new Map<string, THREE.Quaternion>();
  const restLocalQ = new Map<string, THREE.Quaternion>();
  const restPos = new Map<string, THREE.Vector3>();

  root.traverse((obj) => {
    if (!obj.name || !MIXAMO_PREFIX_RE.test(obj.name)) return;
    const key = normalizeMixamoBoneKey(obj.name);
    if (!byName.has(key)) {
      byName.set(key, obj);
      const wq = new THREE.Quaternion();
      obj.getWorldQuaternion(wq);
      restWorldQ.set(key, wq);
      restLocalQ.set(key, obj.quaternion.clone());
      restPos.set(key, obj.position.clone());
    }
  });

  return { byName, restWorldQ, restLocalQ, restPos };
}

function qWorld(
  ax: number,
  ay: number,
  az: number,
  angle: number,
  out = new THREE.Quaternion()
): THREE.Quaternion {
  return out.setFromAxisAngle(
    new THREE.Vector3(ax, ay, az).normalize(),
    angle
  );
}

function computeLocalWithWorldDelta(
  snapshot: RigSnapshot,
  key: string,
  worldDeltaQ: THREE.Quaternion,
  out: THREE.Quaternion
): THREE.Quaternion {
  const wq = snapshot.restWorldQ.get(key);
  const lq = snapshot.restLocalQ.get(key);
  if (!wq || !lq) return out.identity();
  const invW = wq.clone().invert();
  return out.copy(lq).multiply(invW).multiply(worldDeltaQ).multiply(wq);
}

export interface SpinePitchAdjust {
  spine?: number;
  spine1?: number;
  spine2?: number;
}

export interface RetargetMixamoOptions {
  stripRootXZ?: boolean;
  armAdductRad?: number;
  foreArmAbductRad?: number;
  spinePitchRad?: SpinePitchAdjust;
  closeFingerSpread?: boolean;
}

/**
 * Converte um AnimationClip do Mixamo (mesmo com prefixos diferentes como
 * mixamorig1_ -> mixamorig2_) para o esqueleto do personagem alvo e remove
 * deslocamento horizontal de root motion para manter o boneco na cápsula física.
 */
export function retargetMixamoClip(
  sourceClip: THREE.AnimationClip,
  clipName: string,
  targetRoot: THREE.Object3D,
  sourceScene?: THREE.Object3D,
  options: RetargetMixamoOptions = { stripRootXZ: true }
): THREE.AnimationClip {
  const boneLookup = buildBoneNameLookup(targetRoot);
  const targetHips = findBoneByKey(targetRoot, 'Hips');
  const sourceHips = sourceScene ? findBoneByKey(sourceScene, 'Hips') : null;

  const targetRestHips = targetHips
    ? targetHips.position.clone()
    : new THREE.Vector3(0, 100, 0);
  const sourceRestHipsY =
    sourceHips && sourceHips.position.y > 1 ? sourceHips.position.y : targetRestHips.y;
  const hipsYScale =
    sourceRestHipsY > 0.001 ? targetRestHips.y / sourceRestHipsY : 1;

  const adductRad = options.armAdductRad ?? 0;
  const adductQ =
    adductRad !== 0
      ? new THREE.Quaternion().setFromAxisAngle(
          new THREE.Vector3(1, 0, 0),
          adductRad
        )
      : null;
  const foreArmRad = options.foreArmAbductRad ?? 0;
  const foreArmQ =
    foreArmRad !== 0
      ? new THREE.Quaternion().setFromAxisAngle(
          new THREE.Vector3(1, 0, 0),
          foreArmRad
        )
      : null;
  const spineQ = options.spinePitchRad?.spine
    ? new THREE.Quaternion().setFromAxisAngle(
        new THREE.Vector3(1, 0, 0),
        options.spinePitchRad.spine
      )
    : null;
  const spine1Q = options.spinePitchRad?.spine1
    ? new THREE.Quaternion().setFromAxisAngle(
        new THREE.Vector3(1, 0, 0),
        options.spinePitchRad.spine1
      )
    : null;
  const spine2Q = options.spinePitchRad?.spine2
    ? new THREE.Quaternion().setFromAxisAngle(
        new THREE.Vector3(1, 0, 0),
        options.spinePitchRad.spine2
      )
    : null;
  const zAxis = new THREE.Vector3(0, 0, 1);
  const fingerSplayAdjust = options.closeFingerSpread
    ? new Map<string, THREE.Quaternion>([
        ['LeftHandIndex1', new THREE.Quaternion().setFromAxisAngle(zAxis, -0.2)],
        ['LeftHandMiddle1', new THREE.Quaternion().setFromAxisAngle(zAxis, -0.03)],
        ['LeftHandRing1', new THREE.Quaternion().setFromAxisAngle(zAxis, 0.09)],
        ['LeftHandPinky1', new THREE.Quaternion().setFromAxisAngle(zAxis, 0.22)],
        ['RightHandIndex1', new THREE.Quaternion().setFromAxisAngle(zAxis, 0.2)],
        ['RightHandMiddle1', new THREE.Quaternion().setFromAxisAngle(zAxis, 0.03)],
        ['RightHandRing1', new THREE.Quaternion().setFromAxisAngle(zAxis, -0.09)],
        ['RightHandPinky1', new THREE.Quaternion().setFromAxisAngle(zAxis, -0.22)],
      ])
    : null;
  const tmpQ = new THREE.Quaternion();

  const tracks: THREE.KeyframeTrack[] = [];

  for (const track of sourceClip.tracks) {
    const dotIdx = track.name.lastIndexOf('.');
    if (dotIdx === -1) continue;

    const rawNodeName = track.name.slice(0, dotIdx);
    const property = track.name.slice(dotIdx + 1);
    const normalizedKey = normalizeMixamoBoneKey(rawNodeName);
    const targetBoneName =
      boneLookup.get(rawNodeName) ?? boneLookup.get(normalizedKey);

    if (!targetBoneName) continue;

    if (property === 'quaternion') {
      const values = Float32Array.from(track.values);
      const fingerPreQ = fingerSplayAdjust?.get(normalizedKey) ?? null;
      const adjustQ =
        adductQ && (normalizedKey === 'LeftArm' || normalizedKey === 'RightArm')
          ? adductQ
          : foreArmQ &&
              (normalizedKey === 'LeftForeArm' ||
                normalizedKey === 'RightForeArm')
            ? foreArmQ
            : spineQ && normalizedKey === 'Spine'
              ? spineQ
              : spine1Q && normalizedKey === 'Spine1'
                ? spine1Q
                : spine2Q && normalizedKey === 'Spine2'
                  ? spine2Q
                  : null;
      if (fingerPreQ) {
        for (let i = 0; i < values.length; i += 4) {
          tmpQ.set(values[i], values[i + 1], values[i + 2], values[i + 3]);
          tmpQ.premultiply(fingerPreQ).normalize();
          values[i] = tmpQ.x;
          values[i + 1] = tmpQ.y;
          values[i + 2] = tmpQ.z;
          values[i + 3] = tmpQ.w;
        }
      } else if (adjustQ) {
        for (let i = 0; i < values.length; i += 4) {
          tmpQ.set(values[i], values[i + 1], values[i + 2], values[i + 3]);
          tmpQ.multiply(adjustQ).normalize();
          values[i] = tmpQ.x;
          values[i + 1] = tmpQ.y;
          values[i + 2] = tmpQ.z;
          values[i + 3] = tmpQ.w;
        }
      }
      tracks.push(
        new THREE.QuaternionKeyframeTrack(
          `${targetBoneName}.quaternion`,
          Float32Array.from(track.times),
          values
        )
      );
    } else if (property === 'position' && normalizedKey === 'Hips') {
      const values = Float32Array.from(track.values);
      if (options.stripRootXZ !== false) {
        for (let i = 0; i < values.length; i += 3) {
          values[i] = targetRestHips.x;
          values[i + 1] = values[i + 1] * hipsYScale;
          values[i + 2] = targetRestHips.z;
        }
      }
      tracks.push(
        new THREE.VectorKeyframeTrack(
          `${targetBoneName}.position`,
          Float32Array.from(track.times),
          values
        )
      );
    }
  }

  return new THREE.AnimationClip(clipName, sourceClip.duration, tracks);
}

/**
 * Gera uma postura de descanso (Idle) relaxada, assimétrica e natural:
 * peso suavemente apoiado em uma perna, joelhos destravados, ombros soltos,
 * braços relaxados ao lado do corpo, respiração orgânica e leve movimento de cabeça.
 */
export function createMixamoIdleClip(
  targetRoot: THREE.Object3D
): THREE.AnimationClip {
  const snapshot = captureRigSnapshot(targetRoot);
  const duration = 3.6;
  const frameCount = 25;
  const times = new Float32Array(frameCount);
  for (let i = 0; i < frameCount; i += 1) {
    times[i] = (i / (frameCount - 1)) * duration;
  }

  const boneBuffers = new Map<string, Float32Array>();
  for (const key of snapshot.byName.keys()) {
    boneBuffers.set(key, new Float32Array(frameCount * 4));
  }
  const hipsPosBuffer = new Float32Array(frameCount * 3);

  const lArmBaseDrop = qWorld(0, 0, 1, -1.31);
  const rArmBaseDrop = qWorld(0, 0, 1, 1.31);
  const localXAxis = new THREE.Vector3(1, 0, 0);
  const fingerLocalQ = new Map<string, THREE.Quaternion>();
  const fingerBaseCurl: ReadonlyArray<[string, number]> = [
    ['Index', 0.22],
    ['Middle', 0.34],
    ['Ring', 0.48],
    ['Pinky', 0.62],
  ];
  const phalanxWeights: ReadonlyArray<[number, number]> = [
    [1, 0.75],
    [2, 1.15],
    [3, 0.9],
  ];
  for (const side of ['Left', 'Right'] as const) {
    for (const [finger, baseRad] of fingerBaseCurl) {
      for (const [seg, mult] of phalanxWeights) {
        fingerLocalQ.set(
          `${side}Hand${finger}${seg}`,
          new THREE.Quaternion().setFromAxisAngle(localXAxis, baseRad * mult)
        );
      }
    }
    const thumbRollSign = side === 'Left' ? -1 : 1;
    fingerLocalQ.set(
      `${side}HandThumb1`,
      new THREE.Quaternion().setFromEuler(
        new THREE.Euler(-0.18, 0, thumbRollSign * 0.38)
      )
    );
    fingerLocalQ.set(
      `${side}HandThumb2`,
      new THREE.Quaternion().setFromAxisAngle(localXAxis, -0.02)
    );
    fingerLocalQ.set(
      `${side}HandThumb3`,
      new THREE.Quaternion().setFromAxisAngle(localXAxis, 0.02)
    );
  }

  const tmpDelta = new THREE.Quaternion();
  const tmpQ = new THREE.Quaternion();
  const tmpLocal = new THREE.Quaternion();
  const restHips = snapshot.restPos.get('Hips') ?? new THREE.Vector3(0, 100, 0);

  for (let i = 0; i < frameCount; i += 1) {
    const phase = (i / (frameCount - 1)) * Math.PI * 2;
    const breath = 0.5 - 0.5 * Math.cos(phase);
    const sway = Math.sin(phase);
    const slowLook = Math.sin(phase);

    // Leve deslocamento de peso sobre a perna direita com pernas mais juntas
    hipsPosBuffer[i * 3] = restHips.x - 0.7 + 0.25 * sway;
    hipsPosBuffer[i * 3 + 1] = restHips.y - 1.1 + 0.35 * breath;
    hipsPosBuffer[i * 3 + 2] = restHips.z;

    for (const [key, bone] of snapshot.byName.entries()) {
      const handLocalCurl = fingerLocalQ.get(key);
      if (handLocalCurl) {
        const restLocal = snapshot.restLocalQ.get(key);
        if (restLocal) {
          tmpLocal.copy(restLocal).multiply(handLocalCurl);
        } else {
          tmpLocal.copy(handLocalCurl);
        }
        const buf = boneBuffers.get(key)!;
        buf[i * 4] = tmpLocal.x;
        buf[i * 4 + 1] = tmpLocal.y;
        buf[i * 4 + 2] = tmpLocal.z;
        buf[i * 4 + 3] = tmpLocal.w;
        void bone;
        continue;
      }

      tmpDelta.identity();

      switch (key) {
        case 'Hips':
          tmpDelta
            .copy(qWorld(0, 1, 0, 0.035, tmpQ))
            .multiply(qWorld(0, 0, 1, -0.02));
          break;
        case 'Spine':
          tmpDelta
            .copy(qWorld(0, 0, 1, 0.014, tmpQ))
            .multiply(qWorld(1, 0, 0, 0.012));
          break;
        case 'Spine1':
          tmpDelta.copy(qWorld(1, 0, 0, -0.002 - 0.005 * breath));
          break;
        case 'Spine2':
          tmpDelta
            .copy(qWorld(0, 1, 0, -0.02, tmpQ))
            .multiply(qWorld(1, 0, 0, 0.006 - 0.01 * breath));
          break;
        case 'Neck':
          tmpDelta.copy(qWorld(1, 0, 0, 0.042 + 0.006 * breath));
          break;
        case 'Head':
          tmpDelta
            .copy(qWorld(0, 1, 0, -0.025 + 0.045 * slowLook, tmpQ))
            .multiply(qWorld(1, 0, 0, 0.125 + 0.01 * breath))
            .multiply(qWorld(0, 0, 1, 0.016 * sway));
          break;
        case 'LeftShoulder':
          tmpDelta.copy(qWorld(0, 0, 1, -0.04 + 0.015 * breath));
          break;
        case 'RightShoulder':
          tmpDelta.copy(qWorld(0, 0, 1, 0.04 - 0.015 * breath));
          break;
        case 'LeftArm':
          tmpDelta
            .copy(qWorld(1, 0, 0, -0.025 + 0.012 * breath, tmpQ))
            .multiply(qWorld(0, 0, 1, 0.012 * breath))
            .multiply(lArmBaseDrop);
          break;
        case 'RightArm':
          tmpDelta
            .copy(qWorld(1, 0, 0, -0.015 + 0.012 * breath, tmpQ))
            .multiply(qWorld(0, 0, 1, -0.012 * breath))
            .multiply(rArmBaseDrop);
          break;
        case 'LeftForeArm':
          tmpDelta
            .copy(qWorld(0, 1, 0, -0.065 - 0.015 * breath, tmpQ))
            .multiply(qWorld(1, 0, 0, 0.08));
          break;
        case 'RightForeArm':
          tmpDelta
            .copy(qWorld(0, 1, 0, 0.065 + 0.015 * breath, tmpQ))
            .multiply(qWorld(1, 0, 0, 0.08));
          break;
        case 'LeftHand':
          tmpDelta
            .copy(qWorld(0, 0, 1, -0.04, tmpQ))
            .multiply(qWorld(1, 0, 0, 0.05));
          break;
        case 'RightHand':
          tmpDelta
            .copy(qWorld(0, 0, 1, 0.04, tmpQ))
            .multiply(qWorld(1, 0, 0, 0.05));
          break;
        case 'RightUpLeg':
          tmpDelta
            .copy(qWorld(0, 1, 0, -0.03, tmpQ))
            .multiply(qWorld(0, 0, 1, 0.056))
            .multiply(qWorld(1, 0, 0, -0.02));
          break;
        case 'RightLeg':
          tmpDelta.copy(qWorld(1, 0, 0, 0.055));
          break;
        case 'RightFoot':
          tmpDelta
            .copy(qWorld(1, 0, 0, -0.035, tmpQ))
            .multiply(qWorld(0, 0, 1, -0.042));
          break;
        case 'LeftUpLeg':
          tmpDelta
            .copy(qWorld(0, 1, 0, 0.045, tmpQ))
            .multiply(qWorld(0, 0, 1, -0.06))
            .multiply(qWorld(1, 0, 0, -0.08));
          break;
        case 'LeftLeg':
          tmpDelta.copy(qWorld(1, 0, 0, 0.145));
          break;
        case 'LeftFoot':
          tmpDelta
            .copy(qWorld(1, 0, 0, -0.065, tmpQ))
            .multiply(qWorld(0, 0, 1, 0.042));
          break;
        default:
          break;
      }

      computeLocalWithWorldDelta(snapshot, key, tmpDelta, tmpLocal);
      const buf = boneBuffers.get(key)!;
      buf[i * 4] = tmpLocal.x;
      buf[i * 4 + 1] = tmpLocal.y;
      buf[i * 4 + 2] = tmpLocal.z;
      buf[i * 4 + 3] = tmpLocal.w;
      void bone;
    }
  }

  const tracks: THREE.KeyframeTrack[] = [];
  for (const [key, bone] of snapshot.byName.entries()) {
    const buf = boneBuffers.get(key)!;
    tracks.push(
      new THREE.QuaternionKeyframeTrack(`${bone.name}.quaternion`, times, buf)
    );
    if (key === 'Hips') {
      tracks.push(
        new THREE.VectorKeyframeTrack(
          `${bone.name}.position`,
          times,
          hipsPosBuffer
        )
      );
    }
  }

  return new THREE.AnimationClip('Idle', duration, tracks);
}

/**
 * Gera uma animação cíclica natural de caminhada (Walk) em ciclo completo de 2 passos,
 * calibrada aos eixos do esqueleto Mixamo sem deslocamento horizontal (in-place).
 */
export function createMixamoWalkClip(
  targetRoot: THREE.Object3D
): THREE.AnimationClip {
  const snapshot = captureRigSnapshot(targetRoot);
  const duration = 0.96;
  const frameCount = 25;
  const times = new Float32Array(frameCount);
  for (let i = 0; i < frameCount; i += 1) {
    times[i] = (i / (frameCount - 1)) * duration;
  }

  const boneBuffers = new Map<string, Float32Array>();
  for (const key of snapshot.byName.keys()) {
    boneBuffers.set(key, new Float32Array(frameCount * 4));
  }
  const hipsPosBuffer = new Float32Array(frameCount * 3);

  const lArmBaseDrop = qWorld(0, 0, 1, -1.30);
  const rArmBaseDrop = qWorld(0, 0, 1, 1.30);
  const tmpDelta = new THREE.Quaternion();
  const tmpQ = new THREE.Quaternion();
  const tmpLocal = new THREE.Quaternion();
  const restHips = snapshot.restPos.get('Hips') ?? new THREE.Vector3(0, 100, 0);

  for (let i = 0; i < frameCount; i += 1) {
    const theta = (i / (frameCount - 1)) * Math.PI * 2;
    const c = Math.cos(theta);
    const s = Math.sin(theta);

    // Pélvis: bounce vertical duplo (mais baixo no duplo apoio, mais alto no meio da passada)
    const hipsYOffset = -2.2 - 1.8 * Math.cos(2 * theta);
    hipsPosBuffer[i * 3] = restHips.x + 1.5 * s;
    hipsPosBuffer[i * 3 + 1] = restHips.y + hipsYOffset;
    hipsPosBuffer[i * 3 + 2] = restHips.z;

    const lPh = theta;
    const rPh = theta + Math.PI;
    const lc = Math.cos(lPh);
    const ls = Math.sin(lPh);
    const rc = Math.cos(rPh);
    const rs = Math.sin(rPh);

    const lSwing = Math.max(0, -ls);
    const rSwing = Math.max(0, -rs);
    const lCushion = Math.max(0, ls) * Math.max(0, lc);
    const rCushion = Math.max(0, rs) * Math.max(0, rc);

    const lHipPitch = -0.35 * lc - 0.02;
    const rHipPitch = -0.35 * rc - 0.02;
    const lKneeBend = 0.06 + 0.14 * lCushion + 0.72 * Math.pow(lSwing, 1.2);
    const rKneeBend = 0.06 + 0.14 * rCushion + 0.72 * Math.pow(rSwing, 1.2);

    const lFootPitch =
      -0.14 * lc + 0.15 * Math.max(0, -lc) * Math.max(0, ls) - 0.08 * lSwing;
    const rFootPitch =
      -0.14 * rc + 0.15 * Math.max(0, -rc) * Math.max(0, rs) - 0.08 * rSwing;

    const lToeBend = -0.32 * Math.max(0, -lc) * Math.max(0, ls);
    const rToeBend = -0.32 * Math.max(0, -rc) * Math.max(0, rs);

    // Braços em fase oposta às pernas (+X gira braço para trás, -X para frente)
    const lArmSwing = 0.28 * c;
    const rArmSwing = -0.28 * c;
    const lElbowBend = -0.28 - 0.14 * Math.max(0, -c);
    const rElbowBend = -0.28 - 0.14 * Math.max(0, c);

    for (const [key] of snapshot.byName.entries()) {
      tmpDelta.identity();

      switch (key) {
        case 'Hips':
          tmpDelta
            .copy(qWorld(0, 1, 0, 0.065 * c, tmpQ))
            .multiply(qWorld(0, 0, 1, 0.038 * s));
          break;
        case 'Spine':
          tmpDelta
            .copy(qWorld(1, 0, 0, 0.04, tmpQ))
            .multiply(qWorld(0, 1, 0, -0.028 * c))
            .multiply(qWorld(0, 0, 1, -0.015 * s));
          break;
        case 'Spine1':
          tmpDelta.copy(qWorld(0, 1, 0, -0.028 * c));
          break;
        case 'Spine2':
          tmpDelta
            .copy(qWorld(1, 0, 0, 0.02, tmpQ))
            .multiply(qWorld(0, 1, 0, -0.028 * c));
          break;
        case 'Neck':
          tmpDelta.copy(qWorld(1, 0, 0, -0.025));
          break;
        case 'Head':
          tmpDelta
            .copy(qWorld(0, 1, 0, 0.025 * c, tmpQ))
            .multiply(qWorld(1, 0, 0, -0.015));
          break;
        case 'LeftShoulder':
          tmpDelta
            .copy(qWorld(0, 0, 1, -0.05, tmpQ))
            .multiply(qWorld(0, 1, 0, -0.04 * c));
          break;
        case 'RightShoulder':
          tmpDelta
            .copy(qWorld(0, 0, 1, 0.05, tmpQ))
            .multiply(qWorld(0, 1, 0, -0.04 * c));
          break;
        case 'LeftArm':
          tmpDelta
            .copy(qWorld(1, 0, 0, lArmSwing, tmpQ))
            .multiply(lArmBaseDrop);
          break;
        case 'RightArm':
          tmpDelta
            .copy(qWorld(1, 0, 0, rArmSwing, tmpQ))
            .multiply(rArmBaseDrop);
          break;
        case 'LeftForeArm':
          tmpDelta
            .copy(qWorld(0, 1, 0, -0.1, tmpQ))
            .multiply(qWorld(1, 0, 0, lElbowBend));
          break;
        case 'RightForeArm':
          tmpDelta
            .copy(qWorld(0, 1, 0, 0.1, tmpQ))
            .multiply(qWorld(1, 0, 0, rElbowBend));
          break;
        case 'LeftUpLeg':
          tmpDelta
            .copy(qWorld(0, 1, 0, 0.03, tmpQ))
            .multiply(qWorld(1, 0, 0, lHipPitch));
          break;
        case 'LeftLeg':
          tmpDelta.copy(qWorld(1, 0, 0, lKneeBend));
          break;
        case 'LeftFoot':
          tmpDelta.copy(qWorld(1, 0, 0, lFootPitch));
          break;
        case 'LeftToeBase':
          tmpDelta.copy(qWorld(1, 0, 0, lToeBend));
          break;
        case 'RightUpLeg':
          tmpDelta
            .copy(qWorld(0, 1, 0, -0.03, tmpQ))
            .multiply(qWorld(1, 0, 0, rHipPitch));
          break;
        case 'RightLeg':
          tmpDelta.copy(qWorld(1, 0, 0, rKneeBend));
          break;
        case 'RightFoot':
          tmpDelta.copy(qWorld(1, 0, 0, rFootPitch));
          break;
        case 'RightToeBase':
          tmpDelta.copy(qWorld(1, 0, 0, rToeBend));
          break;
        default:
          break;
      }

      computeLocalWithWorldDelta(snapshot, key, tmpDelta, tmpLocal);
      const buf = boneBuffers.get(key)!;
      buf[i * 4] = tmpLocal.x;
      buf[i * 4 + 1] = tmpLocal.y;
      buf[i * 4 + 2] = tmpLocal.z;
      buf[i * 4 + 3] = tmpLocal.w;
    }
  }

  const tracks: THREE.KeyframeTrack[] = [];
  for (const [key, bone] of snapshot.byName.entries()) {
    const buf = boneBuffers.get(key)!;
    tracks.push(
      new THREE.QuaternionKeyframeTrack(`${bone.name}.quaternion`, times, buf)
    );
    if (key === 'Hips') {
      tracks.push(
        new THREE.VectorKeyframeTrack(
          `${bone.name}.position`,
          times,
          hipsPosBuffer
        )
      );
    }
  }

  return new THREE.AnimationClip('Walk', duration, tracks);
}

/**
 * Extrai um frame aéreo da animação de corrida para representar a pose de salto
 * enquanto não houver um arquivo dedicado de Jump.
 */
export function createJumpPoseClipFromRun(
  runClip: THREE.AnimationClip,
  sampleTimeRatio = 4 / 21
): THREE.AnimationClip {
  const times = new Float32Array([0, 0.4]);
  const tracks: THREE.KeyframeTrack[] = [];

  for (const track of runClip.tracks) {
    const frameCount = track.times.length;
    if (frameCount === 0) continue;

    const frameIdx = Math.min(
      Math.max(0, Math.round(sampleTimeRatio * (frameCount - 1))),
      frameCount - 1
    );
    const valueSize = track.getValueSize();
    const offset = frameIdx * valueSize;
    const values = new Float32Array(valueSize * 2);

    for (let i = 0; i < valueSize; i += 1) {
      const v = track.values[offset + i];
      values[i] = v;
      values[valueSize + i] = v;
    }

    if (track instanceof THREE.QuaternionKeyframeTrack) {
      tracks.push(new THREE.QuaternionKeyframeTrack(track.name, times, values));
    } else if (track instanceof THREE.VectorKeyframeTrack) {
      tracks.push(new THREE.VectorKeyframeTrack(track.name, times, values));
    }
  }

  return new THREE.AnimationClip('Jump', 0.4, tracks);
}
