import { JADE_ULTRA, SKYLIGHT_ULTRA, STEADY_LIFETIME, STEADY_PREMIUM } from '../prices';
import { withSale } from '../sales';

export type AppData = {
  slug: string;
  name: string;
  category: string;
  headline: string;
  shortDescription: string;
  longDescription: string;
  iconSrc: string;
  iconAlt: string;
  releaseStage: 'app-store' | 'testflight' | 'coming-soon';
  availability: string;
  statusLabel: string;
  priceLabel: string;
  /** Paid unlock shown under live app cards on the homepage. */
  unlockPrice?: string;
  appStoreUrl?: string;
  primaryLink?: {
    label: string;
    href: string;
  };
  /** Optional override for AppStack details link (defaults to /apps/{slug}). */
  detailHref?: string;
  /** Latest App Store version and its release date (YYYY-MM-DD). The live
   *  App Store lookup (app/store-facts.ts) wins when it answers; these are
   *  the fallback and feed the JSON-LD, llms.txt and ai.json. */
  latestVersion?: string;
  latestReleaseDate?: string;
  /** Short release title for latestVersion, shown in the New this week strip
   *  only while the App Store still reports that same version. */
  latestHeadline?: string;
  /** A version that is not on the App Store yet. Renders nothing while
   *  released is false; set it to true when Apple lists the version. */
  upcoming?: {
    version: string;
    released: boolean;
    whatsNew: string[];
  };
  /** Optional "New in x.y" blocks on the app page, newest first. */
  whatsNew?: {
    title: string;
    items: string[];
  }[];
  screenshotPaths: string[];
  screenshotAlts?: string[];
  /** Optional shots that lead the app page gallery only, in order. Cards
   *  and the hero keep screenshotPaths[0] as their lead. */
  galleryLeadShots?: { src: string; alt: string }[];
  previewImageSrc?: string;
  previewImageAlt?: string;
  highlights: string[];
  featureSections: Array<{
    title: string;
    items: string[];
  }>;
  supportFaqs: Array<{
    question: string;
    answer: string;
  }>;
  privacySections: Array<{
    title: string;
    body: string;
  }>;
};


export const appList: AppData[] = [
  {
    slug: 'steady',
    name: 'Steady',
    category: 'GLP-1 tracking',
    headline: 'Today, doses, weight, and the journey — one GLP-1 home.',
    shortDescription:
      'Steady 5.0: every number tells the truth. Lose a pound and it says you lost a pound. Charts plot in kilograms if that’s what you track. Autopilot follows the dose you’re actually on, and stepping up always asks first, one step at a time.',
    longDescription:
      'Steady helps people using semaglutide, tirzepatide, retatrutide, and compounded GLP-1 medications stay organized with reminders, trends, exports, and day-to-day health context.',
    iconSrc: '/apps/steady-icon.png',
    iconAlt: 'Steady app icon',
    releaseStage: 'app-store',
    availability: 'Available now on the App Store for iPhone. Requires iOS 17.0 or later.',
    statusLabel: 'Live on the App Store',
    priceLabel:
      'Free download, no ads. Tracking is free and works without an account. Premium adds unlimited meal scans, cloud backup, multi-device sync, and the web app.',
    unlockPrice: `Premium ${STEADY_PREMIUM} · Lifetime ${STEADY_LIFETIME}`,
    appStoreUrl: 'https://apps.apple.com/us/app/steady-glp-1-tracker/id6761083351',
    primaryLink: {
      label: 'Download on the App Store',
      href: 'https://apps.apple.com/us/app/steady-glp-1-tracker/id6761083351',
    },
    latestVersion: '5.0',
    latestReleaseDate: '2026-10-26',
    whatsNew: [
      {
        title: 'New in 5.0',
        items: [
          'Your weight trend reads the right way round. Lose a pound and Steady says you lost a pound.',
          'Track in kilograms? Every chart, including Progress and Home, now plots in kilograms.',
          'Autopilot shows the step your recorded dose puts you on. Stepping up asks first and moves one step at a time.',
          'Today scales with your text size, up to the largest accessibility setting.',
        ],
      },
    ],
    screenshotPaths: [
      '/apps/steady/v5-today.webp',
      '/apps/steady/v5-today-large-text.webp',
      '/apps/steady/v5-weight.webp',
      '/apps/steady/v5-doses.webp',
      '/apps/steady/v5-journey.webp',
    ],
    screenshotAlts: [
      'Steady Today: next dose in 2 days, current weight 196.4 lbs, and daily essentials for water and protein',
      'Steady Today at the largest accessibility text size, with the dose and weight cards reflowed to fit',
      'Steady Weight: current weight 196.4 lbs, down 1.1 lbs in the latest window, with goal progress and a 3-month weight chart',
      'Steady Doses: next dose on Friday, a Log dose button, and the dose timeline with injection sites',
      'Steady Progress: weight journey at 196.4 lbs and 65% to goal, the current dose chapter, and a weight and dose chart',
    ],
    highlights: [
      'Today board for next dose, weight, water, protein, and check-ins',
      'SteadyShot Live Activity on Dynamic Island and Lock Screen',
      'Multi-therapy roles (Primary / Ramping / Weaning) plus taper plans',
      'Provider-ready PDF export + Apple Health sync',
      'No ads on any plan, and ten free AI meal scans a month (Steady 5.0).',
      'Titration plans for Ozempic, Wegovy, Mounjaro, Zepbound, Rybelsus, Wegovy Pill, compounded semaglutide and tirzepatide, and retatrutide.',
    ],
    featureSections: [
      {
        title: 'Track your injections',
        items: [
          'Log every dose with date, time, site, and notes',
          'See sites on a timeline and rotate through weekly windows',
          'Set reminders so the next shot is waiting on Today',
        ],
      },
      {
        title: 'See your progress clearly',
        items: [
          'Watch the scale next to starting weight and the goal you set',
          'Follow weight journey charts alongside dose chapters',
          'Keep water, protein, and daily check-ins on the same board',
        ],
      },
      {
        title: 'Stay organized between visits',
        items: [
          'SteadyShot Live Activity on Dynamic Island and Lock Screen',
          'Primary, Ramping, and Weaning roles with taper plans',
          'Sync from Apple Health and export clinician-ready PDFs',
        ],
      },
    ],
    supportFaqs: [
      {
        question: 'Who is Steady for?',
        answer:
          'Steady is for GLP-1 users who want one place for the next shot, the dose log, the scale, and a week-by-week story they can export for a visit.',
      },
      {
        question: 'Does Steady sync with Apple Health?',
        answer:
          'Yes. Steady integrates with Apple Health for supported data like weight and sleep so your progress can stay in sync.',
      },
      {
        question: 'Can I share data with my provider?',
        answer:
          'Yes. Steady supports PDF exports designed to make doctor visits and check-ins easier to prepare for.',
      },
    ],
    privacySections: [
      {
        title: 'Health and account data',
        body:
          'Steady may process health-related information you choose to log, such as injections, weight, labs, meals, reminders, and account-linked sync data needed to provide core app functionality.',
      },
      {
        title: 'Analytics and diagnostics',
        body:
          'Steady may use limited analytics, diagnostics, and app interaction data to improve reliability, understand feature usage, and troubleshoot issues.',
      },
      {
        title: 'Support and exports',
        body:
          'If you contact support or generate exports, the information you choose to send may be used only to respond to your request or provide the export feature.',
      },
      {
        title: 'Choices and questions',
        body:
          'For privacy questions, support, or requests related to information you shared through Steady, contact support@ohanalabs.app.',
      },
    ],
  },
  {
    slug: 'skylight',
    name: 'Skylight: Weather & Radar',
    category: 'Weather',
    headline: 'A focused weather app for people who want clarity instead of clutter.',
    shortDescription:
      'Skylight 6.0 lets you tap the forecast update on Home to compare earlier and current forecasts side by side. Hourly Trends follows temperature and precipitation for the next 24 hours. Home Screen and StandBy widgets have cleaner spacing and alignment, especially in the smallest sizes. Free to download.',
    longDescription:
      'Skylight is a privacy-first weather app built for people who want to understand what is happening outside without ads, noise, account walls, or subscription games. Skylight 6.0 lets you compare earlier and current forecasts side by side from Home, and Hourly Trends follows temperature and precipitation for the next 24 hours. Unfold iPhone Duo to use Forecast Desk. Home Screen and StandBy widgets have cleaner spacing and alignment. With Skylight Ultra, choose a place in Time Travel to explore its Year in Review.',
    iconSrc: '/apps/skylight-icon.png',
    iconAlt: 'Skylight: Weather & Radar app icon',
    releaseStage: 'app-store',
    availability:
      'Available now on the App Store for iPhone, iPad, and Apple Watch. Requires iOS 17.0, iPadOS 17.0, or watchOS 10.0 or later.',
    statusLabel: 'Live on the App Store',
    priceLabel: `${SKYLIGHT_ULTRA} one-time unlock for Skylight Ultra`,
    unlockPrice: `Ultra ${SKYLIGHT_ULTRA} once`,
    appStoreUrl: 'https://apps.apple.com/us/app/skylight-weather-radar/id6769922192',
    primaryLink: {
      label: 'Download on the App Store',
      href: 'https://apps.apple.com/us/app/skylight-weather-radar/id6769922192',
    },
    latestVersion: '6.0',
    latestReleaseDate: '2026-12-14',
    /* 6.0 went live on the App Store on Dec 14, 2026, so released is true and
       "New in 6.0" renders above 5.3. Bullets are from the App Store 6.0 notes. */
    upcoming: {
      version: '6.0',
      released: true,
      // Intro: Has the rain moved? Is there still time for a walk? Skylight 6.0 makes it easier to see what's changed since you last checked the forecast.
      whatsNew: [
        "See what changed: tap the forecast update on Home to compare earlier and current predictions side by side, including when rain or snow is expected, how much the high has shifted, and whether tomorrow's chance of rain has changed.",
        'Hourly Trends: follow temperature and precipitation together to spot a dry stretch between showers or see how quickly it cools down after sunset.',
        'Forecast Desk on iPhone Duo: unfold your phone to keep current conditions on the left while you browse the next eight hours, the week ahead and radar on the right.',
        'Year in Review: open Time Travel and choose a place to look back at its year in weather.',
        'Cleaner Home Screen and StandBy widgets, with extra care for the smallest sizes.',
      ],
    },
    whatsNew: [
      {
        title: 'New in 5.3',
        items: [
          'The next hour of rain shows as a bar chart on your Lock Screen and in the Dynamic Island.',
          'Alerts say how long rain will last: light rain in about 15 minutes, lasting about 30.',
          'Ultra: a weather icon next to every calendar event, plus a This week view.',
          'A new Lock Screen widget counts down to rain.',
        ],
      },
      {
        title: 'New in 5.2',
        items: [
          'Your calendar has a screen of its own.',
          'Settings is shorter and easier to find your way around.',
          'Quiet hours for rain alerts. Official weather warnings still get through.',
          'Radar layers and legends are easier to read.',
        ],
      },
      {
        title: 'New in 5.1',
        items: [
          'Your calendar on the Home screen, with the forecast for when each event actually happens. Soccer practice at 4, and whether it’ll be raining.',
          'Your calendar never leaves your phone. No event title or time is ever sent anywhere.',
        ],
      },
      {
        title: 'New in 5.0',
        items: [
          'Discussion: read your local forecaster’s own write-up right next to your forecast (US locations).',
          'On iPhone Duo and iPad, Skylight opens as a two-page spread.',
          'Folded, the Duo shows a Cover Brief. Half open, it stands up in Tabletop view.',
          'Next Hour is more reliable, and a number of layout issues are fixed.',
        ],
      },
    ],
    galleryLeadShots: [
      {
        src: '/apps/skylight/v5-discussion.webp',
        alt: "Skylight's Discussion screen showing the local forecaster's own write-up for Seattle",
      },
      {
        src: '/apps/skylight/v53-calendar.webp',
        alt: 'Skylight Calendar screen: Apple Calendar connected, a switch for each calendar Skylight reads, and the next appointment for Leave by',
      },
      {
        src: '/apps/skylight/v53-rain-alerts.webp',
        alt: 'Skylight Alert inbox with rain alerts, including light rain starting around 4:20 PM and lasting about 40 minutes',
      },
      {
        src: '/apps/skylight/v53-settings.webp',
        alt: 'Skylight Settings: Skylight Ultra, alert readiness, alert location, and weather alert switches with a 15, 30 or 60 minute heads-up for rain',
      },
    ],
    /* v5-settings.webp stays on disk; the 5.2 Settings shot replaced it in the gallery. */
    screenshotPaths: [
      '/apps/skylight/v5-home.webp',
      '/apps/skylight/v5-radar.webp',
      '/apps/skylight/v5-outlook.webp',
    ],
    screenshotAlts: [
      'Skylight: Weather & Radar Home — today’s conditions',
      'Skylight: Weather & Radar Radar — precipitation over a live map',
      'Skylight: Weather & Radar Outlook — the days ahead',
    ],
    highlights: [
      'No ads, no account required, and no tracking',
      'Radar, AQI, rain timing, golden hour, and smart outlook cards',
      'Widgets, saved places, and weather alerts',
      'One-time Ultra purchase instead of a recurring subscription',
      'Skylight 5.0 adds the forecaster Discussion, a two-page spread on iPhone Duo and iPad, Cover Brief, and Tabletop view',
      'Skylight 5.3 puts the next hour of rain on your Lock Screen and in the Dynamic Island, and alerts say how long it will last',
    ],
    featureSections: [
      {
        title: 'Useful free weather',
        items: [
          'Current conditions, feels-like temperature, humidity, UV, wind, and visibility',
          '24-hour forecast, 5-day outlook, moon phase, and saved locations',
          'National Weather Service alerts and home screen widgets',
        ],
      },
      {
        title: 'Skylight Ultra',
        items: [
          'Animated precipitation radar over a live map',
          'Real-time AQI with PM2.5 and health guidance',
          '10-day forecast, deeper detail, smart notifications, and richer planning tools',
        ],
      },
      {
        title: 'Built with care',
        items: [
          'Powered by Open-Meteo with ECMWF, GFS, and ICON model data',
          'Designed to stay fast, bright, and easy to read',
          'Location is used to fetch weather, not to build a profile',
        ],
      },
    ],
    supportFaqs: [
      {
        question: 'Do I need an account to use Skylight?',
        answer:
          'No. Skylight does not require an account to see your weather, saved places, widgets, alerts, or forecasts.',
      },
      {
        question: 'Is Skylight a subscription?',
        answer:
          `No. Skylight Ultra is a one-time ${SKYLIGHT_ULTRA} unlock, not a subscription.`,
      },
      {
        question: 'Does Skylight track me?',
        answer:
          'No tracking is part of the current product positioning. Skylight is designed to use location only to fetch weather and not to store or sell personal data.',
      },
    ],
    privacySections: [
      {
        title: 'Data collection',
        body:
          'Skylight is designed to avoid collecting personal data. The current App Store privacy disclosure states that the developer does not collect data from this app.',
      },
      {
        title: 'Location use',
        body:
          'If you allow location access, Skylight uses it to fetch local weather conditions and forecasts. That location context is used for the forecast itself, not for advertising or profiling.',
      },
      {
        title: 'No account required',
        body:
          'Skylight does not require you to create an account, which helps keep the product lightweight and privacy-first.',
      },
      {
        title: 'Questions',
        body:
          'For privacy questions or support related to Skylight, contact support@ohanalabs.app.',
      },
    ],
  },
  {
    slug: 'aloud',
    name: 'Aloud',
    category: 'Audiobooks',
    headline: 'A beautiful Audiobookshelf player with built-in discovery, requests, and offline listening.',
    shortDescription:
      'Browse your library, request new titles, download books for offline playback, and resume where you left off in a cleaner listening experience.',
    longDescription:
      'Aloud is an iPhone app for Audiobookshelf users that combines a polished player, a better library experience, and ReadMeABook-powered discovery so finding and requesting your next listen feels effortless.',
    iconSrc: '/apps/aloud/icon.png',
    iconAlt: 'Aloud app icon',
    releaseStage: 'testflight',
    availability: 'Currently in TestFlight for iPhone',
    statusLabel: 'In TestFlight',
    priceLabel: 'Pre-release preview',
    primaryLink: {
      label: 'Contact about TestFlight',
      href: 'mailto:support@ohanalabs.app?subject=Aloud%20TestFlight',
    },
    screenshotPaths: [],
    previewImageSrc: '/apps/aloud/library-preview.png',
    previewImageAlt: 'Aloud library screen showing continue listening',
    highlights: [
      'Audiobookshelf library with progress filters and a Continue Listening hero',
      'ReadMeABook discovery with search, trending titles, and one-tap requests',
      'Offline downloads, mini player controls, and full-player scrubbing',
      'Home screen widget, Siri shortcuts, and progress sync back to your server',
    ],
    featureSections: [
      {
        title: 'A better library view',
        items: [
          'Filter by all, in progress, finished, or not started',
          'Search by book, author, narrator, or series',
          'Pick up quickly with a Continue Listening hero and clear badges',
        ],
      },
      {
        title: 'Built for listening',
        items: [
          'Use the floating mini player for fast control from anywhere in the app',
          'Open the full player for scrubbing, skip controls, and lock-screen playback',
          'Download books on-device for offline listening with per-track progress',
        ],
      },
      {
        title: 'Discovery without friction',
        items: [
          'Browse featured and trending titles through ReadMeABook',
          'Request new books in a tap and let your server import them',
          'Use widgets and Siri shortcuts to jump back into your current listen',
        ],
      },
    ],
    supportFaqs: [
      {
        question: 'Who is Aloud for?',
        answer:
          'Aloud is built for Audiobookshelf users who want a more polished iPhone listening experience with better discovery and easier playback.',
      },
      {
        question: 'Is Aloud available on the App Store?',
        answer:
          'Not yet. Aloud is currently in TestFlight while Ohana Labs continues refining the app.',
      },
      {
        question: 'Does Aloud require a server?',
        answer:
          'Aloud is designed for Audiobookshelf libraries and can also demo sample content from the sign-in flow when available.',
      },
    ],
    privacySections: [
      {
        title: 'Library and account data',
        body:
          'Aloud uses the Audiobookshelf server details and account information you provide so it can sign in, load your library, sync playback progress, and support downloads.',
      },
      {
        title: 'Playback and downloads',
        body:
          'The app stores playback state, downloads, and app preferences needed to provide a smooth listening experience across sessions.',
      },
      {
        title: 'Support requests',
        body:
          'If you contact support or share screenshots, that information is used only to help troubleshoot issues, improve TestFlight builds, or respond to your question.',
      },
      {
        title: 'Questions',
        body:
          'For privacy questions or TestFlight support related to Aloud, contact support@ohanalabs.app.',
      },
    ],
  },
  {
    slug: 'ohana-kitchen',
    name: 'Ohana Kitchen',
    category: 'Recipes',
    headline: 'A warm, local-first recipe app for calmer cooking, better planning, and meals you will actually make.',
    shortDescription:
      'Save recipes from the web, organize your cookbook, plan the week, build shopping lists, and cook with a focused step-by-step mode.',
    longDescription:
      'Ohana Kitchen is a new recipe app from Ohana Labs that brings together Safari import, a clean cookbook, meal planning, shopping lists, and Live Activity timers in one thoughtful kitchen companion.',
    iconSrc: '/apps/ohana-kitchen/icon.png',
    iconAlt: 'Ohana Kitchen app icon',
    releaseStage: 'testflight',
    availability: 'Currently in TestFlight for iPhone',
    statusLabel: 'In TestFlight',
    priceLabel: 'Pre-release preview',
    primaryLink: {
      label: 'Contact about TestFlight',
      href: 'mailto:support@ohanalabs.app?subject=Ohana%20Kitchen%20TestFlight',
    },
    screenshotPaths: [],
    previewImageSrc: '/apps/ohana-kitchen/home-teaser.png',
    previewImageAlt: 'Ohana Kitchen cookbook preview',
    highlights: [
      'Cookbook browsing with search, filters, and a clean visual grid',
      'Import recipes from Safari links with ingredients, steps, and photos',
      'Cook mode with step-by-step guidance and Live Activity timers',
      'Meal planning and shopping lists built into the same flow',
    ],
    featureSections: [
      {
        title: 'A calmer cookbook',
        items: [
          'Browse recipes in a clean grid with search and category filters',
          'Open a recipe with hero imagery, scaled servings, ingredients, and steps',
          'Keep your collection local-first and easy to manage',
        ],
      },
      {
        title: 'Save recipes from anywhere',
        items: [
          'Paste a recipe URL to auto-fill title, ingredients, steps, and image',
          'Use the Safari share extension to save recipes straight into the app',
          'Turn scattered web inspiration into a cookbook you will actually use',
        ],
      },
      {
        title: 'Plan and cook with less chaos',
        items: [
          'Use cook mode for focused, step-by-step preparation',
          'Run timers in Live Activities while you stay on task',
          'Build a 14-day meal plan and shopping lists from your saved recipes',
        ],
      },
    ],
    supportFaqs: [
      {
        question: 'What is Ohana Kitchen?',
        answer:
          'Ohana Kitchen is a new Ohana Labs recipe app focused on recipe import, meal planning, shopping lists, and a calmer cooking flow.',
      },
      {
        question: 'Is Ohana Kitchen available yet?',
        answer:
          'Not yet. Ohana Kitchen is currently being refined in TestFlight before a wider release.',
      },
      {
        question: 'Can it save recipes from the web?',
        answer:
          'Yes. The current app direction includes URL import and a Safari share extension to bring recipes into your cookbook quickly.',
      },
    ],
    privacySections: [
      {
        title: 'Recipe and planning data',
        body:
          'Ohana Kitchen stores recipe, meal plan, timer, and shopping list information needed to provide the core product experience you choose to use.',
      },
      {
        title: 'Imported content',
        body:
          'If you import recipes from websites or use the share extension, the source content you choose to save is processed to populate recipe details inside the app.',
      },
      {
        title: 'Support requests',
        body:
          'If you email support during TestFlight, any information you share is used only to answer your request, investigate bugs, or improve the app before release.',
      },
      {
        title: 'Questions',
        body:
          'For privacy questions or TestFlight support related to Ohana Kitchen, contact support@ohanalabs.app.',
      },
    ],
  },
  {
    slug: 'sling',
    name: 'Sling',
    category: 'Links and clipboard',
    headline: 'Links move between your iPhone and Mac. So does everything you copy.',
    shortDescription:
      'Send a page from either device and it lands on the other. Everything you copy is kept as well, so your clipboard becomes a searchable history instead of a single slot you keep overwriting.',
    longDescription:
      'Sling does two jobs. It hands links between your iPhone and Mac: send one from the share sheet at night and the tab is waiting when you log in, or send one from the Mac and your phone gets a quiet notification. It is also a proper clipboard manager. Every copy is kept rather than replaced by the next one, building a history you can search, pin, and paste from a keyboard on your phone. Links and clips both sync through your own iCloud, images stay on the Mac they came from, and anything a password manager marks confidential is never recorded.',
    iconSrc: '/apps/sling/icon.png',
    iconAlt: 'Sling app icon',
    releaseStage: 'coming-soon',
    availability: 'Coming soon for iPhone and Mac',
    statusLabel: 'Coming soon',
    priceLabel: 'Pre-release preview',
    primaryLink: {
      label: 'Get notified',
      href: 'mailto:support@ohanalabs.app?subject=Sling%20%E2%80%94%20notify%20me',
    },
    screenshotPaths: [],
    previewImageSrc: '/apps/sling/archive-preview.png',
    previewImageAlt: 'Sling archive on iPhone showing sent links as cards',
    highlights: [
      'Share from Safari on iPhone and the page opens on your Mac',
      'Send from your Mac too, with a notification on your phone',
      'A clipboard that keeps every copy instead of overwriting the last one',
      'Search back through what you copied, and pin the things you reuse',
      'A paste keyboard on iPhone for dropping any clip into any app',
      'A searchable archive of every link, with pin, archive, and delete',
      'Syncs through your own iCloud account with no servers in between',
    ],
    featureSections: [
      {
        title: 'Send from either device',
        items: [
          'Share from Safari on iPhone, or from the Share menu on your Mac',
          'Use Shortcuts on both, or the Action button on your iPhone',
          'Links arrive in a second or two without you doing anything else',
        ],
      },
      {
        title: 'A clipboard that remembers',
        items: [
          'Every copy is kept, so the last one no longer replaces the one before',
          'Search the history by what you copied or the app you copied it from',
          'Pin the snippets you paste constantly and they stay at the top',
          'A keyboard on iPhone for pasting any clip into whatever you are typing',
          'Copy on the Mac and it is on your phone by the time you pick it up',
          'Images stay on the Mac, and password manager copies are never recorded',
        ],
      },
      {
        title: 'Mac to iPhone as well',
        items: [
          'Send the page you are reading on your Mac straight to your phone',
          'Your phone shows a quiet notification; tap it to open the link there',
          'Useful for reading later, or for anything easier to do on a phone',
        ],
      },
      {
        title: 'Waiting for you in the morning',
        items: [
          'Send links from bed and the tabs are open when you log in',
          'Anything sent while the Mac was asleep opens once you unlock it',
          'Links older than a week stay in the archive instead of opening',
        ],
      },
      {
        title: 'An archive, not just a pipe',
        items: [
          'Every link becomes a card with its title, site, and preview image',
          'Search by title, site, or the device that sent it',
          'Pin what matters, archive what you have finished, delete the rest',
        ],
      },
    ],
    supportFaqs: [
      {
        question: 'What do I need to use Sling?',
        answer:
          'An iPhone and a Mac signed into the same iCloud account. The Mac app needs to be running to open links, and it lives in the menu bar so it stays out of the way.',
      },
      {
        question: 'What happens to what I copy?',
        answer:
          'Text and links you copy on your Mac sync to your other devices through your own private iCloud database, so they are there when you open Sling on your phone. Images are never synced, and copies that password managers mark as confidential are never recorded at all. Clipboard history is deleted after a week unless you pin it, and a setting limits syncing to only the clips you pin if you would rather.',
      },
      {
        question: 'Does Sling wake my Mac?',
        answer:
          'No. Nothing in Sling wakes a sleeping Mac. Links sent while it is asleep are delivered when you wake it and log in, so the tabs are simply there when you sit down.',
      },
      {
        question: 'When is it available?',
        answer:
          'Sling is coming soon for iPhone and Mac. Email support@ohanalabs.app with subject “Sling — notify me” if you want a note when it’s ready.',
      },
    ],
    privacySections: [
      {
        title: 'Where your links are stored',
        body:
          'Links you send are stored in your own private iCloud database using CloudKit. Ohana Labs runs no server for Sling and cannot see the links you send.',
      },
      {
        title: 'What Sling keeps from your clipboard',
        body:
          'Text and links you copy are saved to your own private iCloud database so they are on both devices. Images are never synced and stay on the Mac they were copied from, and anything a password manager marks as confidential is never recorded at all. Clipboard history is deleted after a week unless you pin it, and a setting limits syncing to only the clips you pin if you would rather keep the rest local.',
      },
      {
        title: 'No account and no analytics',
        body:
          'Sling has no sign-up, no account, and no third-party analytics or advertising SDKs. It uses the iCloud account already on your devices.',
      },
      {
        title: 'Link previews',
        body:
          'To show a title and preview image on each card, the app requests the page you shared directly from that website. Those requests come from your device, not from Ohana Labs.',
      },
      {
        title: 'Questions',
        body:
          'For privacy questions related to Sling, contact support@ohanalabs.app.',
      },
    ],
  },
  {
    slug: 'jade-run',
    name: 'Jade Run',
    category: 'Tile matching',
    headline: 'Same board. Better bragging rights.',
    shortDescription:
      `Jade Run 1.2 — standings after each board, depth-signature sharing, six languages, accessibility text sizes. Shared daily board, Quick or Classic runs, JR2 friend challenges.`,
    longDescription:
      'Jade Run is a tile matching game from Ohana Labs. Match free tiles, keep a combo chain, and draft charms that bend scoring, tempo, and finish bonuses. Classic and Quick runs, a daily shared board, and friend challenges with JR2 codes.',
    iconSrc: '/apps/jade-run-icon.png',
    iconAlt: 'Jade Run app icon',
    releaseStage: 'app-store',
    availability: 'Available now on the App Store for iPhone and iPad. Requires iOS 17.0 or later.',
    statusLabel: 'Live on the App Store',
    priceLabel: `Free download. Ultra ${JADE_ULTRA} once.`,
    unlockPrice: `Ultra ${JADE_ULTRA} once`,
    appStoreUrl: 'https://apps.apple.com/us/app/jade-run/id6802475679',
    primaryLink: {
      label: 'Download on the App Store',
      href: 'https://apps.apple.com/us/app/jade-run/id6802475679',
    },
    detailHref: '/jaderun',
    latestVersion: '1.2',
    latestReleaseDate: '2026-09-26',
    screenshotPaths: [
      '/apps/jaderun/screenshot-1.webp',
      '/apps/jaderun/screenshot-2.webp',
      '/apps/jaderun/screenshot-3.webp',
      '/apps/jaderun/screenshot-4.webp',
      '/apps/jaderun/screenshot-5.webp',
    ],
    screenshotAlts: [
      'Jade Run board mid-chain with a score pop',
      'Jade Run draft screen — choose your first charm',
      'Jade Run banner near the board target',
      'Jade Run daily result card',
      'Jade Run tile sets — Ivory, Slate, Sakura, Lacquer',
    ],
    highlights: [
      'Free-tile matching with depth and combo scoring',
      'Charm shelf that bends tempo, score, and finish bonuses',
      'Quick Run and Classic Run board ladders',
      'Daily shared board and friend challenges with JR2 codes',
      'Standings, depth-signature sharing, six languages, and accessibility text sizes in Jade Run 1.2',
    ],
    featureSections: [
      {
        title: 'How a run works',
        items: [
          'Match free tiles before the board locks',
          'Keep a five-second combo rhythm for multiplier climbs',
          'Draft charms that change depth, tempo, suits, and clear bonus',
        ],
      },
      {
        title: 'Boards and challenges',
        items: [
          'Quick Run: three compact boards',
          'Classic Run: eight boards with rising targets',
          'Daily UTC board and JR2 friend challenges',
        ],
      },
    ],
    supportFaqs: [
      {
        question: 'When is Jade Run available?',
        answer:
          `Jade Run is live on the App Store for iPhone and iPad (iOS 17 or later). Free to download; Ultra is a one-time ${JADE_ULTRA} unlock.`,
      },
      {
        question: 'Where are the rules?',
        answer:
          'The full how-to-play guide lives at ohanalabs.app/jaderun — scoring, charms, layouts, and challenges.',
      },
    ],
    privacySections: [
      {
        title: 'Questions',
        body:
          'For privacy questions related to Jade Run, contact support@ohanalabs.app.',
      },
    ],
  },

];

export const releasedApps = appList.filter((app) => app.releaseStage === 'app-store');

export const previewApps = appList.filter((app) => app.releaseStage === 'testflight');

export const comingSoonApps = appList.filter((app) => app.releaseStage === 'coming-soon');

export function getAppBySlug(slug: string) {
  const app = appList.find((a) => a.slug === slug);
  return app ? withSale(app) : undefined;
}

/** The app without `upcoming`. Use it for anything handed to a client
 *  component, so draft notes for an unreleased version never reach the page
 *  payload. The app page reads `upcoming` on the server only. */
export function forClient(app: AppData): AppData {
  const rest = { ...app };
  delete rest.upcoming;
  return rest;
}

/** Live apps whose latest release is within the last 14 days, newest first. */
export function recentReleases(now: Date = new Date()): AppData[] {
  const maxAge = 14 * 24 * 60 * 60 * 1000;
  return appList
    .filter((a) => a.releaseStage === 'app-store' && a.latestReleaseDate && a.latestVersion)
    .filter((a) => now.getTime() - new Date(`${a.latestReleaseDate}T00:00:00Z`).getTime() <= maxAge)
    .sort((x, y) => y.latestReleaseDate!.localeCompare(x.latestReleaseDate!));
}

/** The most recently updated live app, if its release is within the last 14 days. */
export function newestRelease(now: Date = new Date()): AppData | undefined {
  return recentReleases(now)[0];
}
