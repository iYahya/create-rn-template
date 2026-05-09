export const hp = (height: number, percent: number): number => (height * percent) / 100;

export const wp = (width: number, percent: number): number => (width * percent) / 100;

export const rs = (width: number, size: number): number => {
  const baseWidth = 390;
  return Math.round((width / baseWidth) * size);
};
