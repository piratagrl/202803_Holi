// Google Apps Script Web App Entry Point
// Schedule:
//   - Through Saturday, March 11, 2028 11:58:59 PM -> Index.html
//   - Saturday, March 11, 2028 11:59 PM through March 15, 2028 -> construction.html
//   - Thursday, March 16, 2028 12:00 AM through March 31, 2028 11:58:59 PM -> shamrock.html
//   - Starting Friday, March 31, 2028 11:59 PM -> moreConstruction.html

var CONSTRUCTION_DATE = new Date(2028, 2, 11, 23, 59, 0);
var SHAMROCK_DATE = new Date(2028, 2, 16, 0, 0, 0);
var MORE_CONSTRUCTION_DATE = new Date(2028, 2, 31, 23, 59, 0);
var STICKER_KEY = 'holi_courtyard_stickers_v1';

function doGet() {
  var now = new Date();
  var fileName = 'Index';
  var title = 'Holi Festival Courtyard — Bura Na Mano, Holi Hai!';

  if (now >= MORE_CONSTRUCTION_DATE) {
    fileName = 'moreConstruction';
    title = 'Goodbye St. Patrick’s Day, Hello Spring!';
  } else if (now >= SHAMROCK_DATE) {
    fileName = 'shamrock';
    title = 'Happy St. Patrick’s Day!';
  } else if (now >= CONSTRUCTION_DATE) {
    fileName = 'construction';
    title = 'Farewell, Holi Courtyard — Next Season Ahead';
  }

  return HtmlService.createHtmlOutputFromFile(fileName)
    .setTitle(title)
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function getStickers() {
  try {
    var raw = PropertiesService.getScriptProperties().getProperty(STICKER_KEY);
    if (!raw) return [];
    var parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    return [];
  }
}

function addSticker(sticker) {
  var lock = LockService.getScriptLock();
  lock.waitLock(5000);
  try {
    var list = getStickers();
    list.push(sticker);
    if (list.length > 50) {
      list = list.slice(list.length - 50);
    }
    PropertiesService.getScriptProperties().setProperty(STICKER_KEY, JSON.stringify(list));
    return list;
  } finally {
    lock.releaseLock();
  }
}

function clearStickers() {
  var lock = LockService.getScriptLock();
  lock.waitLock(5000);
  try {
    PropertiesService.getScriptProperties().deleteProperty(STICKER_KEY);
    return [];
  } finally {
    lock.releaseLock();
  }
}
