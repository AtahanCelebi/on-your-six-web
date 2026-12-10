/**
 * English UI strings shared by every page (navigation, footer, status labels, buttons).
 * Turkish later: add tr.ts with the same shape (the `UiStrings` type enforces it) and
 * route it with Astro's i18n config. No language switcher is shown until a second language exists.
 */
export const en = {
  skipToContent: 'Skip to content',
  nav: {
    label: 'Main',
    home: 'Home',
    gameplay: 'Gameplay',
    media: 'Media',
    development: 'Development',
    press: 'Press kit',
    menuOpen: 'Menu',
    menuClose: 'Close',
  },
  footer: {
    statement: 'A game in development. Not available to buy or download.',
    legal: 'Legal and help',
    privacy: 'Privacy policy',
    support: 'Support',
    credits: 'Credits and licences',
    fiction: 'All events and characters in the game are fictional.',
    notAffiliated:
      'Not affiliated with any police force or other game. Screenshots are captures from the game in development.',
  },
  status: {
    inDevelopment: 'In development',
    workingTitle: 'Working title',
    playable: 'Playable in the current build',
    inDevelopmentMission: 'In development',
    planned: 'Planned',
    buildOnly: 'Test builds only',
    notAnnounced: 'Not announced yet',
  },
  actions: {
    exploreGameplay: 'Explore gameplay',
    viewMedia: 'View media',
    seeAllMedia: 'See all screenshots',
    readGameplay: 'How a turn works',
    developmentLog: 'Development log',
  },
  lightbox: {
    label: 'Screenshot viewer',
    close: 'Close viewer',
    previous: 'Previous screenshot',
    next: 'Next screenshot',
    open: 'Open screenshot',
    openHint: 'opens full size',
    /** Filled in by the lightbox script: {n} = current image, {total} = images in the group. */
    count: '{n} of {total}',
  },
};

export type UiStrings = typeof en;
