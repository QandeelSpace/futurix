const IMAGE_VERSION = "20260710";

const versionedImage = (src: string) => `${src}?v=${IMAGE_VERSION}`;

export const imageAssets = {
  about: versionedImage("/about.png"),
  ecosystem: versionedImage("/ecosystem.png"),
  hero: versionedImage("/hero.png"),
  logo: versionedImage("/futurix-logo.png"),
  technology: versionedImage("/technology.png"),
};
