// CSS screen dimensions and device pixel ratios used by iOS startup image matching.
const screens = [
  [320, 568, 2],
  [375, 667, 2],
  [414, 736, 3],
  [375, 812, 3],
  [414, 896, 2],
  [414, 896, 3],
  [360, 780, 3],
  [390, 844, 3],
  [393, 852, 3],
  [402, 874, 3],
  [420, 912, 3],
  [428, 926, 3],
  [430, 932, 3],
  [440, 956, 3],
  [744, 1133, 2],
  [768, 1024, 2],
  [810, 1080, 2],
  [820, 1180, 2],
  [834, 1112, 2],
  [834, 1194, 2],
  [834, 1210, 2],
  [1024, 1366, 2],
  [1032, 1376, 2],
] as const;

export const startupImages = screens.flatMap(([width, height, density]) =>
  (["portrait", "landscape"] as const).map((orientation) => {
    const [imageWidth, imageHeight] = orientation === "portrait"
      ? [width * density, height * density]
      : [height * density, width * density];

    return {
      size: `${imageWidth}x${imageHeight}`,
      width: imageWidth,
      height: imageHeight,
      url: `/app/startup-image/${imageWidth}x${imageHeight}`,
      media: `(device-width: ${width}px) and (device-height: ${height}px) and (-webkit-device-pixel-ratio: ${density}) and (orientation: ${orientation})`,
    };
  }),
);
