import tr from '../data/locales/tr.json';
import kbd from '../data/locales/kbd.json';

const DICTIONARIES = { tr, kbd };

function normalizeKey(str) {
  if (!str) return '';
  return str
    .toLowerCase()
    .replace(/^translation for\s+/i, '')
    .replace(/^text for (the\s+)?/i, '')
    .replace(/^title for\s+/i, '')
    .replace(/button( title)?$/i, '')
    .replace(/label$/i, '')
    .replace(/[^a-z0-9]/g, '');
}

export function getTranslation(keyOrLabel, lang = 'tr') {
  if (!keyOrLabel) return '';

  const dict = DICTIONARIES[lang] || DICTIONARIES.tr;
  const cleanKey = normalizeKey(keyOrLabel);

  if (dict[cleanKey]) {
    return dict[cleanKey];
  }

  if (cleanKey.includes('yourscore')) return dict['yourscore'];
  if (cleanKey.includes('maxscore')) return dict['maxscore'];
  if (cleanKey.includes('totalscore')) return dict['totalscore'];
  if (cleanKey.includes('score')) return dict['score'];
  if (cleanKey.includes('total')) return dict['total'];
  if (cleanKey.includes('retry') || cleanKey.includes('tryagain')) return dict['retry'];
  if (cleanKey.includes('close')) return dict['close'];
  if (cleanKey.includes('check')) return dict['check'];
  if (cleanKey.includes('submit')) return dict['submit'];
  if (cleanKey.includes('exporttext')) return dict['exporttext'];
  if (cleanKey.includes('hidesidebar')) return dict['hidesidebarnavigationmenu'];
  if (cleanKey.includes('showsidebar')) return dict['showsidebarnavigationmenu'];
  if (cleanKey.includes('fullscreen')) return dict['fullscreen'];

  return keyOrLabel;
}