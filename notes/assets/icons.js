/* 教材網頁共用的圖示（24×24 線條圖示，跟著文字顏色走）。
 * 用法：CGEP_ICON("play") 回傳一段 <svg>。不用 emoji，手機上才會長得一樣。 */
window.CGEP_ICON = (function () {
  "use strict";
  var F = ' fill="currentColor" stroke="none"';
  var P = {
    play: '<path d="M8 6.2v11.6a1 1 0 0 0 1.5.86l9.2-5.8a1 1 0 0 0 0-1.72L9.5 5.34A1 1 0 0 0 8 6.2z"' + F + "/>",
    pause: '<rect x="6.5" y="5" width="4" height="14" rx="1.3"' + F + '/><rect x="13.5" y="5" width="4" height="14" rx="1.3"' + F + "/>",
    prev: '<path d="M14.5 6l-6 6 6 6"/>',
    next: '<path d="M9.5 6l6 6-6 6"/>',
    first: '<path d="M6.5 6v12"/><path d="M16.5 6l-6 6 6 6"/>',
    undo: '<path d="M9 14L4.5 9.5 9 5"/><path d="M4.5 9.5H15a4.5 4.5 0 0 1 0 9h-3"/>',
    redo: '<path d="M15 14l4.5-4.5L15 5"/><path d="M19.5 9.5H9a4.5 4.5 0 0 0 0 9h3"/>',
    pen: '<path d="M4.5 19.5l1-4.2L15.8 5a2 2 0 0 1 2.8 0l.4.4a2 2 0 0 1 0 2.8L8.7 18.5z"/><path d="M14 6.8l3.2 3.2"/>',
    eraser: '<path d="M9 19.5l-4.2-4.2a1.8 1.8 0 0 1 0-2.5l8-8a1.8 1.8 0 0 1 2.5 0l4.4 4.4a1.8 1.8 0 0 1 0 2.5L12 19.5z"/><path d="M8.5 9.5l6 6"/><path d="M12 19.5h8"/>',
    zoomIn: '<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/><path d="M10.5 8v5M8 10.5h5"/>',
    zoomOut: '<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/><path d="M8 10.5h5"/>',
    extend: '<path d="M5 4.5h14"/><path d="M12 8.5v11"/><path d="M8 15.5l4 4 4-4"/>',
    shrink: '<path d="M5 4.5h14"/><path d="M12 19.5v-11"/><path d="M8 12.5l4-4 4 4"/>',
    lasso: '<path d="M12 4.5c4.4 0 8 2.3 8 5.2s-3.6 5.2-8 5.2-8-2.3-8-5.2 3.6-5.2 8-5.2z" stroke-dasharray="3 2.6"/><path d="M7.6 13.8c-1.4 1.2-1.6 3.2-.4 4.4 1.3 1.3 3.6.9 4.2-.9"/>',
    copy: '<rect x="8.5" y="8.5" width="11" height="11" rx="2"/><path d="M15.5 8.5V6a1.5 1.5 0 0 0-1.5-1.5H6A1.5 1.5 0 0 0 4.5 6v8A1.5 1.5 0 0 0 6 15.5h2.5"/>',
    // 四種筆：直的畫好再整個斜 40 度，筆尖朝左下
    penFountain: '<g transform="rotate(40 12 12)"><path d="M9.5 2.5h5v5h-5z"/><path d="M8.5 7.5h7L12 21.5z"/><path d="M12 14.5v4"/><circle cx="12" cy="12.6" r="1"' + F + '/></g>',
    penBall: '<g transform="rotate(40 12 12)"><path d="M10 2.5h4v13h-4z"/><path d="M10 15.5l2 5 2-5"/><path d="M14 4.5h1.6v5.5"/></g>',
    pencil: '<g transform="rotate(40 12 12)"><path d="M10 4.5h4v11h-4z"/><path d="M10 2.5h4v2h-4z"/><path d="M10 15.5l2 5.5 2-5.5"/><path d="M11.2 18.6h1.6"/></g>',
    highlighter: '<g transform="rotate(40 12 12)"><path d="M9 2.5h6v8.5H9z"/><path d="M9.5 11h5l-1 5h-3z"/><path d="M10.5 16h3l-.8 3.5h-1.4z"' + F + '/></g>',
    trash: '<path d="M4.5 7h15"/><path d="M9.5 7V4.8h5V7"/><path d="M6.5 7l1 12.5h9l1-12.5"/><path d="M10 11v5M14 11v5"/>',
    image: '<rect x="3.5" y="5" width="17" height="14" rx="2"/><circle cx="15.5" cy="9.5" r="1.5"/><path d="M3.5 16.5l5-5 4 4 2.5-2.5 5.5 5.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    crop: '<path d="M6.5 2.5v13a2 2 0 0 0 2 2h13"/><path d="M2.5 6.5h13a2 2 0 0 1 2 2v13"/>',
    question: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.4a2.6 2.6 0 0 1 5 .9c0 1.8-2.5 2.3-2.5 4.1"/><circle cx="12" cy="17.4" r="1.15"' + F + "/>",
    qmark: '<path d="M8.4 8.6a3.7 3.7 0 0 1 7.2 1.2c0 2.6-3.6 3.2-3.6 5.8"/><circle cx="12" cy="19.4" r="1.5"' + F + "/>",
    move: '<path d="M12 3.5v17M3.5 12h17"/><path d="M9 6.5l3-3 3 3M9 17.5l3 3 3-3M6.5 9l-3 3 3 3M17.5 9l3 3-3 3"/>',
    edit: '<path d="M4.5 19.5l1-4.2L15.8 5a2 2 0 0 1 2.8 0l.4.4a2 2 0 0 1 0 2.8L8.7 18.5z"/><path d="M13.5 19.5h6"/>',
    more: '<circle cx="5.5" cy="12" r="1.7"' + F + '/><circle cx="12" cy="12" r="1.7"' + F + '/><circle cx="18.5" cy="12" r="1.7"' + F + "/>",
    paste: '<rect x="5.5" y="5" width="13" height="15.5" rx="2"/><path d="M9.5 5V3.5h5V5"/><path d="M9 11h6M9 14.5h6M9 18h3.5"/>',
    file: '<path d="M6.5 3.5h7.5l4 4v13h-11.5z"/><path d="M14 3.5v4h4"/><path d="M9 12.5h6M9 16h6"/>',
    top: '<path d="M5 4.5h14"/><path d="M12 20V9"/><path d="M7 13.5l5-5 5 5"/>',
    bottom: '<path d="M5 19.5h14"/><path d="M12 4v11"/><path d="M7 10.5l5 5 5-5"/>',
    toc: '<path d="M9.5 6.5h10M9.5 12h10M9.5 17.5h10"/><circle cx="5" cy="6.5" r="1.2"' + F + '/><circle cx="5" cy="12" r="1.2"' + F + '/><circle cx="5" cy="17.5" r="1.2"' + F + "/>",
    close: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    cross: '<path d="M7 7l10 10M17 7L7 17"/>',
    star: '<path d="M12 4l2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.6-4.8 2.6.9-5.4L4.2 9.7l5.4-.8z"' + F + "/>",
    back: '<path d="M14.5 6l-6 6 6 6"/>',
    download: '<path d="M12 4v11"/><path d="M7.5 10.5L12 15l4.5-4.5"/><path d="M5 19.5h14"/>',
    upload: '<path d="M12 15.5V4.5"/><path d="M7.5 9L12 4.5 16.5 9"/><path d="M5 19.5h14"/>',
    login: '<path d="M13.5 4.5h4a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-4"/><path d="M4.5 12h10"/><path d="M11 8.5l3.5 3.5-3.5 3.5"/>',
    logout: '<path d="M10.5 4.5h-4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h4"/><path d="M9.5 12h10"/><path d="M16 8.5l3.5 3.5-3.5 3.5"/>',
    user: '<circle cx="12" cy="8.5" r="3.6"/><path d="M5 19.5c.9-3.4 3.6-5.2 7-5.2s6.1 1.8 7 5.2"/>',
    chevron: '<path d="M6.5 9.5l5.5 5.5 5.5-5.5"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M8 14h2M12 14h2M16 14h.5M8 17h2M12 17h2"/>',
    book: '<path d="M12 6.5C10.5 5.2 8.3 4.5 4.5 4.5v13c3.8 0 6 .7 7.5 2 1.5-1.3 3.7-2 7.5-2v-13c-3.8 0-6 .7-7.5 2z"/><path d="M12 6.5v13"/>',
    cloud: '<path d="M7.5 18.5h9.5a4 4 0 0 0 .7-7.94A5.5 5.5 0 0 0 7.3 9.4 4.6 4.6 0 0 0 7.5 18.5z"/>',
    sync: '<path d="M19.5 12a7.5 7.5 0 0 1-13 5.1"/><path d="M4.5 12a7.5 7.5 0 0 1 13-5.1"/><path d="M17.5 3.5v3.4h-3.4"/><path d="M6.5 20.5v-3.4h3.4"/>'
  };
  return function (name, cls) {
    return '<svg class="ico' + (cls ? " " + cls : "") + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + (P[name] || "") + "</svg>";
  };
})();
