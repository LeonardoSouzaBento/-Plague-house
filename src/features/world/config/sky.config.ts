import type { SkyPresetId } from '@/stores/gameStore';

export type SkyAssetId = 'clearDay' | 'cloudyDay' | 'sunset' | 'night';

export const SKY_ASSET_URLS: Record<SkyAssetId, string> = Object.freeze({
  clearDay: `${import.meta.env.BASE_URL}skies/clear_day_4k.hdr`,
  cloudyDay: `${import.meta.env.BASE_URL}skies/cloudy_day_4k.hdr`,
  sunset: `${import.meta.env.BASE_URL}skies/sunset_4k.hdr`,
  night: `${import.meta.env.BASE_URL}skies/night_4k.hdr`,
});

export interface SkyPresetConfig {
  readonly id: SkyPresetId;
  readonly label: string;
  readonly assetId: SkyAssetId;
  readonly skyExposure: number;
  readonly skyYawRad: number;
  readonly skyTint: string;
  readonly sunElevationDeg: number;
  readonly sunAzimuthDeg: number;
  readonly directionalColor: string;
  readonly directionalIntensity: number;
  readonly hemiSkyColor: string;
  readonly hemiGroundColor: string;
  readonly hemiIntensity: number;
  readonly ambientIntensity: number;
  readonly fogColor: string;
  readonly environmentIntensity: number;
}

export const SKY_SPHERE_RADIUS = 380;

export const SKY_PRESETS: Record<SkyPresetId, SkyPresetConfig> = Object.freeze({
  sunset: Object.freeze({
    id: 'sunset',
    label: 'Pôr do sol',
    assetId: 'sunset',
    skyExposure: 0.52,
    skyYawRad: 0,
    skyTint: '#ffffff',
    sunElevationDeg: 8,
    sunAzimuthDeg: 20,
    directionalColor: '#ff9c66',
    directionalIntensity: 1.25,
    hemiSkyColor: '#b57c74',
    hemiGroundColor: '#4a3a38',
    hemiIntensity: 0.62,
    ambientIntensity: 0.24,
    fogColor: '#7a5c5c',
    environmentIntensity: 0.58,
  }),
  dawn: Object.freeze({
    id: 'dawn',
    label: 'Amanhecer',
    assetId: 'sunset',
    skyExposure: 0.56,
    skyYawRad: Math.PI,
    skyTint: '#ffe1c9',
    sunElevationDeg: 10,
    sunAzimuthDeg: 200,
    directionalColor: '#ffbe8a',
    directionalIntensity: 1.12,
    hemiSkyColor: '#ad949d',
    hemiGroundColor: '#4e463f',
    hemiIntensity: 0.6,
    ambientIntensity: 0.23,
    fogColor: '#8e7a7c',
    environmentIntensity: 0.58,
  }),
  clearDay: Object.freeze({
    id: 'clearDay',
    label: 'Dia claro',
    assetId: 'clearDay',
    skyExposure: 0.26,
    skyYawRad: 0,
    skyTint: '#ffffff',
    sunElevationDeg: 52,
    sunAzimuthDeg: 35,
    directionalColor: '#fff5e6',
    directionalIntensity: 1.85,
    hemiSkyColor: '#b7d4f4',
    hemiGroundColor: '#6d7982',
    hemiIntensity: 0.78,
    ambientIntensity: 0.25,
    fogColor: '#bccede',
    environmentIntensity: 0.95,
  }),
  cloudyDay: Object.freeze({
    id: 'cloudyDay',
    label: 'Dia nublado',
    assetId: 'cloudyDay',
    skyExposure: 0.2,
    skyYawRad: 0,
    skyTint: '#ffffff',
    sunElevationDeg: 38,
    sunAzimuthDeg: -40,
    directionalColor: '#f5eee2',
    directionalIntensity: 1.55,
    hemiSkyColor: '#adc2d8',
    hemiGroundColor: '#697279',
    hemiIntensity: 0.76,
    ambientIntensity: 0.26,
    fogColor: '#b0becb',
    environmentIntensity: 0.85,
  }),
  night: Object.freeze({
    id: 'night',
    label: 'Noite',
    assetId: 'night',
    skyExposure: 3.1,
    skyYawRad: 0,
    skyTint: '#ffffff',
    sunElevationDeg: 34,
    sunAzimuthDeg: -25,
    directionalColor: '#8ba7d6',
    directionalIntensity: 0.44,
    hemiSkyColor: '#1e2c46',
    hemiGroundColor: '#10141c',
    hemiIntensity: 0.4,
    ambientIntensity: 0.2,
    fogColor: '#121926',
    environmentIntensity: 0.28,
  }),
});
