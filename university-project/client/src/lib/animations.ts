export const animationDelays = {
  none: 0,
  short: 100,
  medium: 200,
  long: 300,
  extraLong: 400,
};

export const fadeAnimations = {
  fadeUp: "fade-up",
  fadeDown: "fade-down",
  fadeLeft: "fade-left",
  fadeRight: "fade-right",
  zoomIn: "zoom-in",
};

export const createAnimationProps = (
  animation: string,
  delay: number = 0,
  duration: number = 1000
) => ({
  "data-aos": animation,
  "data-aos-delay": delay.toString(),
  "data-aos-duration": duration.toString(),
});
