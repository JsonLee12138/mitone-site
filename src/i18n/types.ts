export type Locale = "zh" | "en";

export interface PresetSceneCopy {
  scene: string;
  name: string;
  author: string;
  summary: string;
  alt: string;
  style: string;
  metering: string;
}

export interface SiteCopy {
  htmlLang: string;
  localeLabel: string;
  brand: {
    name: string;
    englishName: string;
    tagline: string;
    logoAlt: string;
  };
  meta: {
    title: string;
    description: string;
    keywords: string;
    ogImageAlt: string;
    appCategory: string;
    privacyTitle: string;
    privacyDescription: string;
    termsTitle: string;
    termsDescription: string;
  };
  nav: {
    ariaLabel: string;
    features: string;
    explorer: string;
    screens: string;
    workflow: string;
    downloadCta: string;
    backHome: string;
  };
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    note: string;
    screenAlt: string;
    cardTitle: string;
    cardScene: string;
    cardBadge: string;
    cardStyleValue: string;
    params: {
      wb: string;
      shutter: string;
      iso: string;
      ev: string;
      style: string;
    };
  };
  features: {
    kicker: string;
    title: string;
    intro: string;
    painLine: string;
    items: [
      { index: string; title: string; body: string },
      { index: string; title: string; body: string },
      { index: string; title: string; body: string },
      { index: string; title: string; body: string },
    ];
  };
  explorer: {
    kicker: string;
    title: string;
    intro: string;
    sampleBadge: string;
    tablistLabel: string;
    authorLabel: string;
    cameraLabel: string;
    paramLabels: {
      wb: string;
      shutter: string;
      iso: string;
      ev: string;
      lens: string;
      metering: string;
      style: string;
    };
    presets: {
      night: PresetSceneCopy;
      portrait: PresetSceneCopy;
      landscape: PresetSceneCopy;
      street: PresetSceneCopy;
      rain: PresetSceneCopy;
      sunset: PresetSceneCopy;
      snow: PresetSceneCopy;
      flora: PresetSceneCopy;
    };
  };
  screens: {
    kicker: string;
    title: string;
    intro: string;
    items: [
      { label: string; caption: string; alt: string },
      { label: string; caption: string; alt: string },
      { label: string; caption: string; alt: string },
      { label: string; caption: string; alt: string },
    ];
  };
  workflow: {
    kicker: string;
    title: string;
    intro: string;
    steps: [
      { step: string; title: string; body: string },
      { step: string; title: string; body: string },
      { step: string; title: string; body: string },
      { step: string; title: string; body: string },
    ];
  };
  download: {
    kicker: string;
    title: string;
    intro: string;
    availableCtaPrefix: string;
    pendingCta: string;
    pendingStatus: string;
    requirementsLabel: string;
    requirementsValue: string;
    sizeLabel: string;
    shaLabel: string;
    notesLabel: string;
    verifiedBadge: string;
  };
  manifesto: {
    quoteLine1: string;
    quoteLine2: string;
    kicker: string;
    body: string;
  };
  footer: {
    copyright: string;
    privacy: string;
    terms: string;
    contactLabel: string;
    disclaimer: string;
  };
  legal: {
    updatedSourceNote: string;
    backToHome: string;
  };
}
