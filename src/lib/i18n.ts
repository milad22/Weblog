import site from '../../site.config.mjs';

export type Lang = 'en' | 'fa';
export const LANGS: Lang[] = ['en', 'fa'];

/** Sections, in menu order. To add one later (e.g. "photos"), add it here
 *  and give it a name in both languages below. */
export const SECTIONS = ['ideas', 'books', 'places'] as const;
export type Section = (typeof SECTIONS)[number];

export const strings = {
  en: {
    dir: 'ltr',
    sections: { ideas: 'Ideas', books: 'Books', places: 'Places' },
    sectionIntro: {
      ideas: 'Essays, half-formed thoughts, and things I keep coming back to.',
      books: 'A shelf of what I have read, with a few honest words on each.',
      places: 'Trails, parks, and the views at the end of them.',
    },
    about: 'About',
    count: (n: number) => `${n} ${n === 1 ? 'entry' : 'entries'}`,
    latest: 'Latest writing',
    allPosts: 'All posts',
    tags: 'Tags',
    taggedWith: 'Tagged',
    noPosts: 'Nothing here yet.',
    minRead: (n: number) => `${n} min read`,
    otherLang: 'فارسی',
    toggleTheme: 'Toggle dark mode',
    by: 'by',
    rating: 'Rating',
    read: 'Read',
    pages: 'pages',
    sortRecent: 'Recent',
    sortRating: 'Highest rated',
    distance: 'Distance',
    elevation: 'Elevation gain',
    difficulty: 'Difficulty',
    duration: 'Time',
    rss: 'RSS',
    comments: 'Comments',
    back: 'Back to',
    notFound: 'This page wandered off the trail.',
    home: 'Home',
    updated: 'Updated',
  },
  fa: {
    dir: 'rtl',
    sections: { ideas: 'ایده‌ها', books: 'کتاب‌ها', places: 'مکان‌ها' },
    sectionIntro: {
      ideas: 'جستارها، فکرهای نیمه‌تمام و چیزهایی که مدام به آن‌ها برمی‌گردم.',
      books: 'قفسه‌ای از کتاب‌هایی که خوانده‌ام، با چند کلمه‌ی صادقانه درباره‌ی هرکدام.',
      places: 'مسیرها، پارک‌ها و منظره‌هایی که در انتهایشان است.',
    },
    about: 'درباره',
    count: (n: number) => `${toFaDigits(n)} نوشته`,
    latest: 'تازه‌ترین نوشته‌ها',
    allPosts: 'همه‌ی نوشته‌ها',
    tags: 'برچسب‌ها',
    taggedWith: 'برچسب',
    noPosts: 'هنوز چیزی اینجا نیست.',
    minRead: (n: number) => `${toFaDigits(n)} دقیقه مطالعه`,
    otherLang: 'English',
    toggleTheme: 'تغییر حالت تاریک',
    by: 'نوشته‌ی',
    rating: 'امتیاز',
    read: 'خوانده‌شده',
    pages: 'صفحه',
    sortRecent: 'تازه‌ترین',
    sortRating: 'بالاترین امتیاز',
    distance: 'مسافت',
    elevation: 'ارتفاع صعود',
    difficulty: 'سختی',
    duration: 'زمان',
    rss: 'خوراک',
    comments: 'نظرها',
    back: 'بازگشت به',
    notFound: 'این صفحه از مسیر خارج شده است.',
    home: 'خانه',
    updated: 'به‌روزرسانی',
  },
} as const;

export const t = (lang: Lang) => strings[lang];

export function toFaDigits(v: string | number): string {
  return String(v).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[+d]).replace(/\./g, '٫');
}

export const num = (v: string | number, lang: Lang) => (lang === 'fa' ? toFaDigits(v) : String(v));

export function formatDate(date: Date, lang: Lang, style: 'long' | 'short' = 'long'): string {
  const opts: Intl.DateTimeFormatOptions =
    style === 'long'
      ? { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }
      : { month: 'short', year: 'numeric', timeZone: 'UTC' };
  return new Intl.DateTimeFormat(lang === 'fa' ? 'fa-IR-u-ca-persian' : 'en-GB', opts).format(date);
}

/** Build an internal link that works under any base path. */
export function url(path = '', lang: Lang = 'en'): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const prefix = lang === 'fa' ? '/fa' : '';
  const clean = path.replace(/^\/+|\/+$/g, '');
  return `${base}${prefix}/${clean ? clean + '/' : ''}`;
}

export const asset = (p: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + p.replace(/^\//, '');

export { site };
