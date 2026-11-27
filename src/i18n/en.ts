import type { SiteCopy } from "./types";

export const en: SiteCopy = {
  htmlLang: "en",
  localeLabel: "EN",
  brand: {
    name: "MiTone Cloud",
    englishName: "MiTone Cloud",
    tagline: "Tone gives life its warmth",
    logoAlt: "MiTone Cloud logo",
  },
  meta: {
    title: "MiTone Cloud | Xiaomi Pro-Mode Camera Preset Platform",
    description:
      "MiTone Cloud is a Pro-mode camera preset creation, sharing, and import platform for Xiaomi and Redmi mobile photographers. Explore 12 curated scenes, preview color grading live, check device compatibility, and export camera-ready preset ZIPs.",
    keywords:
      "MiTone Cloud,Xiaomi camera presets,Redmi Pro mode presets,mobile photography,Leica color preset,Android photography",
    ogImageAlt: "MiTone Cloud v0.1.4 app interface and Pro-mode preset parameter overview",
    appCategory: "PhotographyApplication",
    privacyTitle: "Privacy Policy | MiTone Cloud",
    privacyDescription:
      "Privacy Policy and personal data handling notice for the MiTone Cloud Android app.",
    termsTitle: "Terms of Service | MiTone Cloud",
    termsDescription: "Terms of Service for MiTone Cloud.",
  },
  nav: {
    ariaLabel: "Main navigation",
    features: "Capabilities",
    explorer: "Parameters",
    screens: "App Preview",
    workflow: "How It Works",
    downloadCta: "Download APK",
    backHome: "Back to Home",
  },
  hero: {
    eyebrow: "MiTone Cloud v0.1.4 · Xiaomi / Redmi Pro-Mode Presets",
    titleLine1: "Every great tone,",
    titleLine2: "traceable by design",
    lead: "Turn the craft hidden inside ISO, shutter speed, white balance, and color profiles into understandable, live-previewed presets ready to import into Xiaomi Camera.",
    primaryCta: "Download Android APK",
    secondaryCta: "Explore the App",
    note: "12 curated shooting scenes · Live split-screen grading & histogram · No root required",
    screenAlt: "MiTone Cloud v0.1.4 Android discovery screen capture",
    cardTitle: "Night Raindrops",
    cardScene: "mitone_official · Rain / Night",
    cardBadge: "Compatibility Verified",
    cardStyleValue: "Leica Vibrant",
    params: {
      wb: "White Balance",
      shutter: "Shutter",
      iso: "ISO",
      ev: "Exposure",
      style: "Leica Look",
    },
  },
  features: {
    kicker: "01 / CAPABILITIES",
    title: "From parameters to photographs",
    intro:
      "Xiaomi Camera stores Pro-mode presets in private app storage, forcing photographers to share screenshots and copy numbers by hand. MiTone Cloud unifies discovery, live grading preview, compatibility checks, and import.",
    painLine:
      "Skip manual parameter transcription and guesswork—capture, document, and reproduce looks reliably.",
    items: [
      {
        index: "01 · DISCOVER",
        title: "Discover Tones",
        body: "Browse 12 scenes including night, portrait, landscape, street, rain, snow, sunset, and macro flora alongside real sample shots.",
      },
      {
        index: "02 · UNDERSTAND",
        title: "Read Every Parameter",
        body: "Inspect white balance, shutter speed, ISO, EV, focal length, metering mode, and Leica color style together with creator notes.",
      },
      {
        index: "03 · LIVE PREVIEW",
        title: "Live Grading Preview",
        body: "Compare before/after splits with a real-time histogram across reference scenes while adjusting Leica looks, filters, and Pro settings.",
      },
      {
        index: "04 · EXPORT & IMPORT",
        title: "One-Tap Preset ZIP",
        body: "Verify Xiaomi Camera compatibility, export a device-matched preset ZIP to Downloads, and import via guided steps without root.",
      },
    ],
  },
  explorer: {
    kicker: "02 / PARAMETER BREAKDOWN",
    title: "Inspect the recipe behind the look",
    intro:
      "A preset is more than raw numbers. Switch across v0.1.4 reference scenes to inspect real sample photos and the Pro-mode settings behind them.",
    sampleBadge: "v0.1.4 Scene Samples",
    tablistLabel: "Switch sample preset by scene",
    authorLabel: "Creator",
    cameraLabel: "Target Camera",
    paramLabels: {
      wb: "White Balance",
      shutter: "Shutter",
      iso: "ISO",
      ev: "EV",
      lens: "Focal Length",
      metering: "Metering",
      style: "Leica Look",
    },
    presets: {
      night: {
        scene: "Night",
        name: "Blue Hour Bridge",
        author: "mitone_official",
        summary:
          "4200K cools the twilight sky while holding warm bridge starbursts and smooth long-exposure water reflections.",
        alt: "Blue hour illuminated suspension bridge night sample",
        style: "Leica Authentic",
        metering: "Spot",
      },
      portrait: {
        scene: "Portrait",
        name: "Golden Backlit Portrait",
        author: "mitone_official",
        summary:
          "Preserves warm rim light and natural skin rendition against golden-hour sun flare with gentle positive EV.",
        alt: "Warm backlit outdoor portrait sample",
        style: "Leica Vibrant",
        metering: "Center-Weighted",
      },
      landscape: {
        scene: "Landscape",
        name: "Alpine Lake Mirror",
        author: "mitone_official",
        summary:
          "Keeps ISO 100 clean across calm water reflections while balancing bright cloud highlights and autumn ridges.",
        alt: "Alpine lake reflection landscape sample",
        style: "Leica Authentic",
        metering: "Matrix",
      },
      street: {
        scene: "Street",
        name: "Crosswalk Candid",
        author: "mitone_official",
        summary:
          "Combines 1/500s shutter speed with 75mm compression to freeze street movement and preserve crisp facade contrast.",
        alt: "City crosswalk street photography sample",
        style: "Leica Authentic",
        metering: "Center-Weighted",
      },
      rain: {
        scene: "Rain",
        name: "Night Raindrops",
        author: "mitone_official",
        summary:
          "Locks 1/60s shutter and neutral-cool 4750K white balance to accentuate sharp glass raindrops over glowing bokeh.",
        alt: "Night raindrops on car window sample",
        style: "Leica Vibrant",
        metering: "Center-Weighted",
      },
      sunset: {
        scene: "Sunset",
        name: "Golden Lakeside Dusk",
        author: "mitone_official",
        summary:
          "Warm 5400K white balance brings out amber lake reflections and clean silhouetted foliage at dusk.",
        alt: "Golden lakeside sunset sample",
        style: "Leica Authentic",
        metering: "Matrix",
      },
      snow: {
        scene: "Snow",
        name: "Snowy Mountain Pines",
        author: "mitone_official",
        summary:
          "Uses +0.7 EV compensation so fresh snow stays bright without clipping pine textures in misty mountain air.",
        alt: "Snowy mountain pine forest sample",
        style: "Leica Authentic",
        metering: "Matrix",
      },
      flora: {
        scene: "Macro Flora",
        name: "Sakura Close-Up",
        author: "mitone_official",
        summary:
          "Telephoto macro compression melts the background into soft bokeh while keeping delicate cherry blossom tones crisp.",
        alt: "Cherry blossom macro photography sample",
        style: "Leica Vibrant",
        metering: "Spot",
      },
    },
  },
  screens: {
    kicker: "03 / APP PREVIEW",
    title: "Your tone library in your pocket",
    intro:
      "Real screenshots captured directly from MiTone Cloud v0.1.4 on Android—featuring 12 scene categories, multi-scene preset details, live split-screen grading, and quick preset selection.",
    items: [
      {
        label: "Discover",
        caption:
          "Browse 12 dynamic scene categories and real community presets with quick multi-select.",
        alt: "MiTone Cloud v0.1.4 Android discover screen showing 12 scenes and dual-column preset cards",
      },
      {
        label: "Preset Detail",
        caption:
          "Multi-scene tags, sample photos, and full Pro-mode grid (WB / S / ISO / EV / F) in one view.",
        alt: "MiTone Cloud v0.1.4 Android preset detail screen showing Night Raindrops parameters",
      },
      {
        label: "Live Grading Editor",
        caption:
          "Split-screen before/after preview with real-time histogram across reference scenes and Leica filters.",
        alt: "MiTone Cloud v0.1.4 Android live color grading editor with sunset peak split preview and histogram",
      },
      {
        label: "Quick Export",
        caption:
          "Select one or more presets from the feed and open the frosted drawer to check compatibility and import.",
        alt: "MiTone Cloud v0.1.4 Android preset selection drawer ready for camera import",
      },
    ],
  },
  workflow: {
    kicker: "04 / HOW IT WORKS",
    title: "Four steps to reproduce any look",
    intro:
      "Learn from real shots and carry the look straight into your own viewfinder—no root access and no manual slider copying.",
    steps: [
      {
        step: "STEP 01",
        title: "Browse Presets",
        body: "Filter across 12 scenes—night, portrait, landscape, rain, sunset, snow, and more—and compare sample shots.",
      },
      {
        step: "STEP 02",
        title: "Verify Compatibility",
        body: "Check compatibility against your Xiaomi or Redmi device model and installed camera version.",
      },
      {
        step: "STEP 03",
        title: "Download Preset ZIP",
        body: "Export a device-matched preset ZIP straight to your Downloads folder for offline use.",
      },
      {
        step: "STEP 04",
        title: "Import in Xiaomi Camera",
        body: "Open Xiaomi Camera Pro Mode -> Presets -> Manage -> Import and pick the ZIP under Recents.",
      },
    ],
  },
  download: {
    kicker: "05 / GET THE APP",
    title: "Ready for your Xiaomi phone",
    intro:
      "Release packages and SHA-256 checksums sync automatically from the official release channel at build time.",
    availableCtaPrefix: "Download Android APK",
    pendingCta: "Android APK Coming Soon",
    pendingStatus:
      "The public APK release is being prepared. Once published, the download link and SHA-256 checksum will appear here automatically.",
    requirementsLabel: "Requirements",
    requirementsValue: "Android · Xiaomi / Redmi devices · Xiaomi Camera Pro Mode",
    sizeLabel: "Package Size",
    shaLabel: "SHA-256 Checksum",
    notesLabel: "Release Notes",
    verifiedBadge: "Official Release Channel",
  },
  manifesto: {
    quoteLine1: "Share your tone,",
    quoteLine2: "make great shots traceable.",
    kicker: "MITONE CLOUD · TONE ARCHIVE",
    body: "Building a learnable, verifiable, and remixable Pro-mode photography archive for people who take mobile photography seriously.",
  },
  footer: {
    copyright: "© 2026 MiTone Cloud",
    privacy: "Privacy Policy (Chinese)",
    terms: "Terms of Service (Chinese)",
    contactLabel: "Contact",
    disclaimer:
      "MiTone Cloud is an independent product and is not affiliated with or endorsed by Xiaomi Corporation. Xiaomi, Redmi, and related trademarks belong to their respective owners.",
  },
  legal: {
    updatedSourceNote: "Synchronized from the official MiTone Cloud legal document endpoint.",
    backToHome: "Back to MiTone Cloud Home",
  },
};
