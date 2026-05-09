// All image requires go through this map - never use require() directly in components.
export const Images = {
  logo: require('@assets/images/logo.png'),
  onboardingStep1: require('@assets/images/onboarding/step1.png'),
  placeholder: require('@assets/images/placeholders/default.png'),
} as const;

export type ImageKey = keyof typeof Images;
