export type DotType =
  | 'rounded'
  | 'dots'
  | 'classy'
  | 'classy-rounded'
  | 'square'
  | 'extra-rounded';

export type CornerSquareType = 'dot' | 'square' | 'extra-rounded';
export type CornerDotType = 'dot' | 'square';
export type ErrorCorrectionLevel = 'L' | 'M' | 'Q' | 'H';
export type GradientType = 'linear' | 'radial';

export interface GradientColorStop {
  offset: number;
  color: string;
}

export interface GradientConfig {
  type: GradientType;
  rotation?: number;
  colorStops: [GradientColorStop, GradientColorStop];
}

export interface QRDotsOptions {
  type: DotType;
  color: string;
  gradient?: GradientConfig;
}

export interface QRCornersSquareOptions {
  type: CornerSquareType;
  color: string;
}

export interface QRCornersDotOptions {
  type: CornerDotType;
  color: string;
}

export interface QRBackgroundOptions {
  color: string;
}

export interface QRConfig {
  data: string;
  width: number;
  height: number;
  margin: number;
  qrOptions: {
    errorCorrectionLevel: ErrorCorrectionLevel;
  };
  dotsOptions: QRDotsOptions;
  cornersSquareOptions: QRCornersSquareOptions;
  cornersDotOptions: QRCornersDotOptions;
  backgroundOptions: QRBackgroundOptions;
  useGradient: boolean;
}

export const DEFAULT_QR_CONFIG: QRConfig = {
  data: 'https://ultraqr.vercel.app',
  width: 280,
  height: 280,
  margin: 2,
  qrOptions: {
    errorCorrectionLevel: 'M',
  },
  dotsOptions: {
    type: 'rounded',
    color: '#2d1b69',
    gradient: {
      type: 'linear',
      rotation: 45,
      colorStops: [
        { offset: 0, color: '#3b2abf' },
        { offset: 1, color: '#6d28d9' },
      ],
    },
  },
  cornersSquareOptions: {
    type: 'extra-rounded',
    color: '#2d1b69',
  },
  cornersDotOptions: {
    type: 'dot',
    color: '#3b2abf',
  },
  backgroundOptions: {
    color: '#ffffff',
  },
  useGradient: false,
};
