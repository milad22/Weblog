// ─────────────────────────────────────────────────────────────
//  Site settings. Most changes you'll ever need are in this file.
// ─────────────────────────────────────────────────────────────

export default {
  // Where the site lives.
  //  • Now (GitHub Pages):  url "https://milad22.github.io", base "/Weblog"
  //  • With your own domain: url "https://miladhaddadi.com", base "/"
  //    and also add a file public/CNAME containing just: miladhaddadi.com
  url: 'https://milad22.github.io',
  base: '/Weblog',

  author: 'Milad Haddadi',

  title: { en: 'Milad Haddadi', fa: 'میلاد حدادی' },
  tagline: {
    en: 'Notes on ideas, books, and the trails in between.',
    fa: 'یادداشت‌هایی درباره‌ی ایده‌ها، کتاب‌ها و راه‌هایی که رفته‌ام.',
  },

  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/miladhaddadi/' },
  ],

  // Comments (Giscus). Fill in the values from https://giscus.app
  // Leave repoId empty to turn comments off.
  giscus: {
    repo: 'milad22/Weblog',
    repoId: '',
    category: 'Comments',
    categoryId: '',
  },

  // Analytics (GoatCounter). Your site code, e.g. "miladhaddadi" for
  // https://miladhaddadi.goatcounter.com. Leave empty to turn it off.
  goatcounter: '',
};
