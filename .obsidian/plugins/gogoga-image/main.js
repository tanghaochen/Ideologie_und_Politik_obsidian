"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/main.ts
var main_exports = {};
__export(main_exports, {
  default: () => GogogaImage
});
module.exports = __toCommonJS(main_exports);
var import_obsidian14 = require("obsidian");

// src/i18n.ts
var import_obsidian = require("obsidian");
var zh = {
  alignLeft: "\u5DE6\u5BF9\u9F50",
  alignCenter: "\u5C45\u4E2D",
  alignRight: "\u53F3\u5BF9\u9F50",
  wrapLeft: "\u6587\u5B57\u73AF\u7ED5\uFF1A\u56FE\u7247\u5728\u5DE6",
  wrapRight: "\u6587\u5B57\u73AF\u7ED5\uFF1A\u56FE\u7247\u5728\u53F3",
  caption: "\u9898\u6CE8",
  captionPlaceholder: "\u5199\u9898\u6CE8\uFF0C\u56DE\u8F66\u4FDD\u5B58",
  resetCols: "\u5217\u5BBD\u6062\u590D\u7B49\u9AD8",
  more: "\u66F4\u591A",
  copyImage: "\u590D\u5236\u56FE\u7247",
  copyMarkdown: "\u590D\u5236 Markdown",
  openTab: "\u5728\u65B0\u6807\u7B7E\u9875\u6253\u5F00",
  openDefault: "\u7528\u9ED8\u8BA4\u5E94\u7528\u6253\u5F00",
  showInFolder: "\u5728\u6587\u4EF6\u5939\u4E2D\u663E\u793A",
  view: "\u770B\u5927\u56FE",
  remove: "\u5220\u9664",
  splitOut: "\u4ECE\u5E76\u6392\u91CC\u62C6\u51FA\u6765",
  wrapParas: "\u73AF\u7ED5\u6BB5\u6570",
  wrapToHeading: "\u7ED5\u5230\u4E0B\u4E00\u4E2A\u6807\u9898",
  wrapN: (n) => `\u53EA\u7ED5 ${n} \u6BB5`,
  closeImage: "\u5173\u95ED",
  rowFull: "\u4E00\u884C\u6700\u591A 4 \u5F20",
  copied: "\u5DF2\u590D\u5236",
  copyFailed: "\u590D\u5236\u5931\u8D25",
  settingsLive: "\u5B9E\u65F6\u9884\u89C8\u91CC\u63A5\u7BA1\u56FE\u7247",
  settingsLiveDesc: "\u5173\u6389\u540E\u5B9E\u65F6\u9884\u89C8\u91CC\u7684\u56FE\u7247\u6062\u590D Obsidian \u539F\u6837\uFF08\u9605\u8BFB\u89C6\u56FE\u91CC\u7684\u6392\u7248\u8FD8\u5728\uFF09\u3002",
  settingsReading: "\u9605\u8BFB\u89C6\u56FE\u3001\u5BFC\u51FA PDF \u65F6\u663E\u793A\u6392\u7248",
  settingsReadingDesc: "\u5173\u6389\u540E\u9605\u8BFB\u89C6\u56FE\u91CC\u7684\u56FE\u7247\u6062\u590D Obsidian \u539F\u6837\u3002",
  settingsCaptionAlt: "\u628A\u66FF\u4EE3\u6587\u5B57\u5F53\u9898\u6CE8",
  settingsCaptionAltDesc: "\u517C\u5BB9 Image Captions\uFF1A![[\u56FE.png|\u8FD9\u662F\u9898\u6CE8]] \u91CC\u7684\u6587\u5B57\u663E\u793A\u6210\u9898\u6CE8\u3002",
  editImage: "\u7F16\u8F91\u56FE\u7247\uFF08\u88C1\u526A\u3001\u65CB\u8F6C\u3001\u7FFB\u8F6C\uFF09",
  annotate: "\u6807\u6CE8",
  ratioFree: "\u81EA\u7531",
  ratioOrig: "\u539F\u6BD4\u4F8B",
  rotateLeft: "\u5411\u5DE6\u8F6C 90\xB0",
  rotateRight: "\u5411\u53F3\u8F6C 90\xB0",
  flipH: "\u6C34\u5E73\u7FFB\u8F6C",
  flipV: "\u5782\u76F4\u7FFB\u8F6C",
  reset: "\u8FD8\u539F",
  cancel: "\u53D6\u6D88",
  save: "\u4FDD\u5B58",
  loadFailed: "\u8BFB\u4E0D\u51FA\u8FD9\u5F20\u56FE\u7247",
  saveFailed: "\u4FDD\u5B58\u5931\u8D25\uFF0C\u539F\u56FE\u6CA1\u6709\u6539\u52A8",
  notEditable: "\u8FD9\u79CD\u683C\u5F0F\u4E0D\u80FD\u7F16\u8F91\uFF0C\u53EA\u652F\u6301 PNG\u3001JPG\u3001WebP",
  toolSelect: "\u9009\u62E9\u3001\u632A\u52A8",
  toolRect: "\u77E9\u5F62",
  toolArrow: "\u7BAD\u5934",
  toolPen: "\u753B\u7B14",
  toolText: "\u6587\u5B57",
  toolMosaic: "\u9A6C\u8D5B\u514B",
  sizeS: "\u7EC6",
  sizeM: "\u4E2D",
  sizeL: "\u7C97",
  undo: "\u64A4\u9500",
  redo: "\u91CD\u505A",
  annotHint: "\u6807\u6CE8\u53E6\u5B58\u4E3A\u65B0\u56FE\u7247\uFF0C\u539F\u56FE\u4E0D\u52A8\uFF1B\u4EE5\u540E\u70B9\u8FD9\u5F20\u56FE\u7684\u300C\u6807\u6CE8\u300D\u8FD8\u80FD\u63A5\u7740\u6539\u3002",
  annotOrigMissing: "\u627E\u4E0D\u5230\u6807\u6CE8\u524D\u7684\u539F\u56FE\uFF0C\u53EA\u80FD\u5728\u8FD9\u5F20\u56FE\u4E0A\u63A5\u7740\u753B",
  annotSuffix: "\u6807\u6CE8",
  settingsPaste: "\u7C98\u8D34\u3001\u62D6\u5165\u56FE\u7247\u65F6\u6309\u6A21\u677F\u547D\u540D",
  settingsPasteDesc: "\u56FE\u7247\u5B58\u5230 Obsidian \u7684\u9644\u4EF6\u4F4D\u7F6E\uFF08\u8BBE\u7F6E \u2192 \u6587\u4EF6\u4E0E\u94FE\u63A5\uFF09\uFF0C\u5355\u72EC\u5360\u4E00\u884C\u3002",
  settingsTemplate: "\u6587\u4EF6\u540D\u6A21\u677F",
  settingsTemplateDesc: "\u53EF\u7528 {\u7B14\u8BB0\u540D} {\u65E5\u671F} {\u65F6\u95F4} {\u539F\u540D} {\u5E8F\u53F7} {md5:8}\u3002\u6709 {\u5E8F\u53F7} \u65F6\u4ECE 01 \u5F80\u4E0A\u627E\u7A7A\u4F4D\uFF0C\u6CA1\u6709\u65F6\u91CD\u540D\u52A0 -2\u3002",
  settingsConflict: "\u68C0\u6D4B\u4F1A\u51B2\u7A81\u7684\u56FE\u7247\u63D2\u4EF6",
  settingsConflictDesc: "\u542F\u52A8\u65F6\u53D1\u73B0\u4E5F\u5728\u5904\u7406\u7C98\u8D34\u56FE\u7247\u3001\u56FE\u7247\u6392\u7248\u7684\u63D2\u4EF6\uFF0C\u63D0\u793A\u4F60\u505C\u7528\u5B83\u4EEC\u3002",
  conflictTitle: "gogoga Image\uFF1A\u53D1\u73B0\u4F1A\u51B2\u7A81\u7684\u56FE\u7247\u63D2\u4EF6",
  conflictPaste: "\u4E5F\u4F1A\u5904\u7406\u7C98\u8D34\u3001\u62D6\u5165\u7684\u56FE\u7247\uFF08\u4E24\u8FB9\u90FD\u6539\u540D\u3001\u5B58\u6587\u4EF6\uFF0C\u53EF\u80FD\u5B58\u4E24\u4EFD\uFF09",
  conflictLayout: "\u4E5F\u4F1A\u6539\u56FE\u7247\u7684\u663E\u793A\u3001\u6392\u7248\u6216\u70B9\u51FB\uFF08\u548C\u56FE\u7247\u5757\u7684\u9009\u4E2D\u3001\u5DE5\u5177\u6761\u6253\u67B6\uFF09",
  conflictAdvice: "\u5EFA\u8BAE\u505C\u7528\u5B83\u4EEC\uFF0Cgogoga Image \u5DF2\u7ECF\u5305\u542B\u8FD9\u4E9B\u529F\u80FD\u3002",
  conflictOpen: "\u6253\u5F00\u7B2C\u4E09\u65B9\u63D2\u4EF6\u8BBE\u7F6E",
  conflictIgnore: "\u4E0D\u518D\u63D0\u793A",
  conflictNone: "\u6CA1\u53D1\u73B0\u4F1A\u51B2\u7A81\u7684\u63D2\u4EF6\u3002",
  pasteFailed: "\u56FE\u7247\u6CA1\u80FD\u5B58\u4E0B\u6765\uFF1A",
  localizeNone: "\u8FD9\u7BC7\u7B14\u8BB0\u91CC\u6CA1\u6709\u7F51\u7EDC\u56FE\u7247",
  localizing: (n) => `\u6B63\u5728\u4E0B\u8F7D ${n} \u5F20\u7F51\u7EDC\u56FE\u7247\u2026`,
  localizeDone: (n) => `\u5DF2\u8F6C\u5B58 ${n} \u5F20\u7F51\u7EDC\u56FE\u7247`,
  localizeFailed: (n) => `${n} \u5F20\u7F51\u7EDC\u56FE\u7247\u6CA1\u4E0B\u8F7D\u4E0B\u6765\uFF0C\u4FDD\u7559\u4E86\u539F\u94FE\u63A5\uFF1A`,
  cmdLocalize: "\u8F6C\u5B58\u5F53\u524D\u7B14\u8BB0\u91CC\u7684\u7F51\u7EDC\u56FE\u7247",
  cmdCleanup: "\u6E05\u7406\u672A\u5F15\u7528\u7684\u56FE\u7247",
  cleanupTitle: "\u6E05\u7406\u672A\u5F15\u7528\u7684\u56FE\u7247",
  cleanupScanning: "\u6B63\u5728\u67E5\u627E\u2026",
  cleanupNone: "\u6CA1\u6709\u672A\u5F15\u7528\u7684\u56FE\u7247\u3002",
  cleanupFound: (n, size) => `${n} \u5F20\u56FE\u7247\u6CA1\u6709\u88AB\u4EFB\u4F55\u7B14\u8BB0\u3001\u767D\u677F\u5F15\u7528\uFF0C\u5171 ${size}`,
  cleanupAll: "\u5168\u9009",
  cleanupTrashHint: "\u6309 Obsidian \u7684\u5220\u9664\u8BBE\u7F6E\u79FB\u5230\u56DE\u6536\u7AD9\uFF0C\u9700\u8981\u65F6\u80FD\u627E\u56DE\u6765\u3002",
  cleanupPermanentHint: "\u4F60\u5728\u300C\u6587\u4EF6\u4E0E\u94FE\u63A5\u300D\u91CC\u8BBE\u7F6E\u7684\u662F\u6C38\u4E45\u5220\u9664\uFF1A\u5220\u4E86\u5C31\u627E\u4E0D\u56DE\u6765\u3002",
  cleanupTrash: (n) => `\u79FB\u5230\u56DE\u6536\u7AD9\uFF08${n}\uFF09`,
  cleanupDelete: (n) => `\u6C38\u4E45\u5220\u9664\uFF08${n}\uFF09`,
  cleanupTrashed: (n) => `\u5DF2\u628A ${n} \u5F20\u56FE\u7247\u79FB\u5230\u56DE\u6536\u7AD9`,
  cleanupDeleted: (n) => `\u5DF2\u5220\u9664 ${n} \u5F20\u56FE\u7247`,
  close: "\u5173\u95ED",
  headLayout: "\u6392\u7248",
  headPaste: "\u7C98\u8D34\u3001\u62D6\u5165",
  headTidy: "\u6574\u7406",
  headOther: "\u5176\u4ED6",
  customColor: "\u81EA\u5B9A\u4E49\u989C\u8272",
  paletteRecent: "\u6700\u8FD1\u4F7F\u7528",
  paletteCustom: "\u81EA\u5B9A\u4E49\u2026",
  editSaved: "\u56FE\u7247\u5DF2\u4FDD\u5B58",
  restoreBefore: "\u6062\u590D\u7F16\u8F91\u524D\u7684\u7248\u672C",
  backToRemote: "\u6062\u590D\u6210\u7F51\u7EDC\u56FE\u7247",
  showSource: "\u663E\u793A\u6E90\u7801",
  restored: "\u5DF2\u6062\u590D\u7F16\u8F91\u524D\u7684\u7248\u672C\uFF08\u518D\u6062\u590D\u4E00\u6B21\u53EF\u4EE5\u6362\u56DE\u6765\uFF09",
  restoreFailed: "\u6CA1\u627E\u5230\u7F16\u8F91\u524D\u7684\u7248\u672C",
  settingsBackups: "\u7F16\u8F91\u524D\u7684\u7248\u672C",
  settingsBackupsDesc: "\u88C1\u526A\u3001\u65CB\u8F6C\u3001\u7FFB\u8F6C\u4FDD\u5B58\u524D\uFF0C\u539F\u56FE\u53E6\u5B58\u4E00\u4EFD\u5728\u63D2\u4EF6\u7F13\u5B58\u91CC\uFF0C\u53F3\u952E\u56FE\u7247\u300C\u6062\u590D\u7F16\u8F91\u524D\u7684\u7248\u672C\u300D\u4E00\u952E\u6362\u56DE\u3002\u6BCF\u5F20\u56FE\u53EA\u7559\u6700\u8FD1\u4E00\u4EFD\uFF0C30 \u5929\u540E\u3001\u603B\u91CF\u8D85\u8FC7 200 MB \u65F6\u6216\u56FE\u7247\u5220\u4E86\uFF0C\u81EA\u52A8\u6E05\u6389\u3002",
  backupsClear: (n, size) => `\u6E05\u7A7A\uFF08${n} \u4EFD\uFF0C${size}\uFF09`,
  backupsCleared: (n) => `\u5DF2\u6E05\u6389 ${n} \u4EFD\u7F16\u8F91\u524D\u7684\u7248\u672C`,
  settingsLocalize: "\u7C98\u8D34\u65F6\u8F6C\u5B58\u7F51\u7EDC\u56FE\u7247",
  settingsLocalizeDesc: "\u7C98\u8D34\u7F51\u9875\u3001Word \u5185\u5BB9\u65F6\uFF0C\u628A\u91CC\u9762\u7684\u7F51\u7EDC\u56FE\u7247\u4E0B\u8F7D\u5230\u9644\u4EF6\u4F4D\u7F6E\u3001\u6309\u6A21\u677F\u547D\u540D\u3001\u6362\u6210\u672C\u5730\u94FE\u63A5\u3002\u4E0B\u8F7D\u5931\u8D25\u7684\u4FDD\u7559\u539F\u94FE\u63A5\u3002\u5DF2\u6709\u7B14\u8BB0\u7528\u547D\u4EE4\u300C\u8F6C\u5B58\u5F53\u524D\u7B14\u8BB0\u91CC\u7684\u7F51\u7EDC\u56FE\u7247\u300D\u3002",
  settingsCompress: "\u7C98\u8D34\u65F6\u538B\u7F29",
  settingsCompressDesc: "PNG \u622A\u56FE\u8F6C\u6210 JPEG \u6216 WebP\uFF0C\u4F53\u79EF\u4E00\u822C\u5C0F\u5F88\u591A\uFF1B\u8F6C\u5B8C\u66F4\u5927\u5C31\u4FDD\u7559 PNG\u3002JPEG \u6CA1\u6709\u900F\u660E\uFF0C\u900F\u660E\u5904\u57AB\u767D\u5E95\u3002",
  compressOff: "\u4E0D\u538B\u7F29",
  compressJpeg: "\u8F6C JPEG",
  compressWebp: "\u8F6C WebP",
  settingsQuality: "\u538B\u7F29\u8D28\u91CF",
  qualityHigh: "\u9AD8\uFF08\u51E0\u4E4E\u770B\u4E0D\u51FA\uFF09",
  qualityMedium: "\u4E2D",
  qualityLow: "\u4F4E\uFF08\u6700\u5C0F\uFF09",
  settingsThumbs: "\u5927\u56FE\u5148\u663E\u793A\u7F29\u7565\u56FE",
  settingsThumbsDesc: "\u5B9E\u65F6\u9884\u89C8\u91CC\u79BB\u5C4F\u5E55\u8FDC\u7684\u5927\u56FE\u5148\u7528\u7F29\u7565\u56FE\uFF0C\u6EDA\u5230\u9644\u8FD1\u518D\u6362\u539F\u56FE\uFF0C\u957F\u6587\u6863\u4E0D\u5361\u3002\u7F29\u7565\u56FE\u5B58\u5728\u63D2\u4EF6\u81EA\u5DF1\u7684\u7F13\u5B58\u76EE\u5F55\uFF0C\u4E0D\u8FDB\u7B14\u8BB0\u548C\u9644\u4EF6\u5939\u3002",
  thumbsClear: (n) => `\u6E05\u7A7A\u7F13\u5B58\uFF08${n}\uFF09`,
  thumbsCleared: (n) => `\u5DF2\u6E05\u6389 ${n} \u5F20\u7F29\u7565\u56FE`,
  settingsCleanup: "\u6E05\u7406\u672A\u5F15\u7528\u7684\u56FE\u7247",
  settingsCleanupDesc: "\u5217\u51FA\u6CA1\u88AB\u4EFB\u4F55\u7B14\u8BB0\u3001\u767D\u677F\u5F15\u7528\u7684\u56FE\u7247\uFF0C\u52FE\u9009\u540E\u79FB\u5230\u56DE\u6536\u7AD9\u3002",
  cleanupOpen: "\u67E5\u627E"
};
var en = {
  alignLeft: "Align left",
  alignCenter: "Center",
  alignRight: "Align right",
  wrapLeft: "Wrap text: image on the left",
  wrapRight: "Wrap text: image on the right",
  caption: "Caption",
  captionPlaceholder: "Type a caption, Enter to save",
  resetCols: "Reset column widths",
  more: "More",
  copyImage: "Copy image",
  copyMarkdown: "Copy Markdown",
  openTab: "Open in new tab",
  openDefault: "Open in default app",
  showInFolder: "Show in folder",
  view: "View image",
  remove: "Delete",
  splitOut: "Take out of the row",
  wrapParas: "Wrap length",
  wrapToHeading: "Until next heading",
  wrapN: (n) => `Only ${n} paragraph${n > 1 ? "s" : ""}`,
  closeImage: "Close",
  rowFull: "Up to 4 images per row",
  copied: "Copied",
  copyFailed: "Copy failed",
  settingsLive: "Lay out images in Live Preview",
  settingsLiveDesc: "Turn off to show images the Obsidian way in Live Preview (layout still shows in Reading view).",
  settingsReading: "Show layout in Reading view and PDF export",
  settingsReadingDesc: "Turn off to show images the Obsidian way in Reading view.",
  settingsCaptionAlt: "Use alt text as caption",
  settingsCaptionAltDesc: "Image Captions compatible: the text in ![[img.png|a caption]] shows as a caption.",
  editImage: "Edit image (crop, rotate, flip)",
  annotate: "Annotate",
  ratioFree: "Free",
  ratioOrig: "Original",
  rotateLeft: "Rotate left 90\xB0",
  rotateRight: "Rotate right 90\xB0",
  flipH: "Flip horizontally",
  flipV: "Flip vertically",
  reset: "Reset",
  cancel: "Cancel",
  save: "Save",
  loadFailed: "Couldn't read this image",
  saveFailed: "Save failed; the original is unchanged",
  notEditable: "This format can't be edited; only PNG, JPG and WebP",
  toolSelect: "Select and move",
  toolRect: "Rectangle",
  toolArrow: "Arrow",
  toolPen: "Pen",
  toolText: "Text",
  toolMosaic: "Mosaic",
  sizeS: "Thin",
  sizeM: "Medium",
  sizeL: "Thick",
  undo: "Undo",
  redo: "Redo",
  annotHint: "Annotations are saved as a new image and the original stays as it is; click Annotate on that image later to keep editing.",
  annotOrigMissing: "The original before annotation is missing; you can only draw on top of this image",
  annotSuffix: "annotated",
  settingsPaste: "Name pasted and dropped images with a template",
  settingsPasteDesc: "Images go to Obsidian's attachment location (Settings \u2192 Files and links), each on its own line.",
  settingsTemplate: "File name template",
  settingsTemplateDesc: "Use {note} {date} {time} {name} {seq} {md5:8} (or the Chinese names). With {seq} the first free number from 01 is used; without it, -2 is added to duplicates.",
  settingsConflict: "Detect conflicting image plugins",
  settingsConflictDesc: "At startup, list plugins that also handle pasted images or image layout, and suggest turning them off.",
  conflictTitle: "gogoga Image: conflicting image plugins found",
  conflictPaste: "also handle pasted and dropped images (both rename and save, you may get two copies)",
  conflictLayout: "also change how images display, lay out or react to clicks (fighting with image selection and the toolbar)",
  conflictAdvice: "We suggest turning them off; gogoga Image already covers these features.",
  conflictOpen: "Open community plugins",
  conflictIgnore: "Don't show again",
  conflictNone: "No conflicting plugins found.",
  pasteFailed: "Couldn't save the image: ",
  localizeNone: "No web images in this note",
  localizing: (n) => `Downloading ${n} web images\u2026`,
  localizeDone: (n) => `Saved ${n} web images locally`,
  localizeFailed: (n) => `${n} web image${n > 1 ? "s" : ""} couldn't be downloaded; the original links are kept:`,
  cmdLocalize: "Download web images in this note",
  cmdCleanup: "Clean up unused images",
  cleanupTitle: "Clean up unused images",
  cleanupScanning: "Looking\u2026",
  cleanupNone: "No unused images.",
  cleanupFound: (n, size) => `${n} image${n > 1 ? "s are" : " is"} not used by any note or canvas, ${size} in total`,
  cleanupAll: "Select all",
  cleanupTrashHint: "Moved to the trash per Obsidian's deletion setting, so you can get them back.",
  cleanupPermanentHint: "Your Files and links setting deletes permanently: they can't be recovered.",
  cleanupTrash: (n) => `Move to trash (${n})`,
  cleanupDelete: (n) => `Delete permanently (${n})`,
  cleanupTrashed: (n) => `Moved ${n} image${n > 1 ? "s" : ""} to the trash`,
  cleanupDeleted: (n) => `Deleted ${n} image${n > 1 ? "s" : ""}`,
  close: "Close",
  headLayout: "Layout",
  headPaste: "Paste and drop",
  headTidy: "Tidy up",
  headOther: "Other",
  customColor: "Custom color",
  paletteRecent: "Recent",
  paletteCustom: "Custom\u2026",
  editSaved: "Image saved",
  restoreBefore: "Restore version before editing",
  backToRemote: "Restore web image",
  showSource: "Show source",
  restored: "Restored the version before editing (restore again to switch back)",
  restoreFailed: "No version before editing found",
  settingsBackups: "Versions before editing",
  settingsBackupsDesc: "Before crop, rotate or flip is saved, the original is kept in the plugin cache; right-click the image and choose \u201CRestore version before editing\u201D to switch back. One copy per image, removed automatically after 30 days, when the total passes 200 MB, or when the image is deleted.",
  backupsClear: (n, size) => `Clear (${n}, ${size})`,
  backupsCleared: (n) => `Cleared ${n} version${n > 1 ? "s" : ""} before editing`,
  settingsLocalize: "Download web images when pasting",
  settingsLocalizeDesc: "When you paste from a web page or Word, web images are downloaded to the attachment location, named with the template and linked locally. Failed ones keep their links. For existing notes, use the command \u201CDownload web images in this note\u201D.",
  settingsCompress: "Compress when pasting",
  settingsCompressDesc: "Convert PNG screenshots to JPEG or WebP, usually much smaller; if the result is larger, the PNG is kept. JPEG has no transparency, so transparent areas become white.",
  compressOff: "Don't compress",
  compressJpeg: "To JPEG",
  compressWebp: "To WebP",
  settingsQuality: "Compression quality",
  qualityHigh: "High (barely visible)",
  qualityMedium: "Medium",
  qualityLow: "Low (smallest)",
  settingsThumbs: "Show thumbnails for large images first",
  settingsThumbsDesc: "In Live Preview, large images far from the screen use a thumbnail and switch to the original as you scroll near, so long notes stay smooth. Thumbnails live in the plugin's own cache folder, never in your notes or attachments.",
  thumbsClear: (n) => `Clear cache (${n})`,
  thumbsCleared: (n) => `Cleared ${n} thumbnail${n > 1 ? "s" : ""}`,
  settingsCleanup: "Clean up unused images",
  settingsCleanupDesc: "List images not used by any note or canvas, then move the ones you pick to the trash.",
  cleanupOpen: "Find"
};
var t = (() => {
  try {
    return (0, import_obsidian.getLanguage)().toLowerCase().startsWith("zh") ? zh : en;
  } catch {
    return zh;
  }
})();

// src/obsidian/live-preview.ts
var import_state = require("@codemirror/state");
var import_commands = require("@codemirror/commands");
var import_view = require("@codemirror/view");
var import_obsidian4 = require("obsidian");

// src/core/blocks.ts
var META_PREFIX = "<!-- gogoga-image:";
var META_RE = /^<!-- gogoga-image:\s*(\{.*\})\s*-->\s*$/;
var IMG_EXT = /\.(png|jpe?g|gif|webp|svg|bmp|avif|tiff?)$/i;
var SIZE_RE = /^\s*(\d{1,5})(?:\s*x\s*(\d{1,5}))?\s*$/;
var ALIGNS = ["left", "center", "right"];
function readParams(parts) {
  const out = { alt: "" };
  const alt = [];
  for (const p of parts) {
    const s = SIZE_RE.exec(p);
    if (s && out.width === void 0) {
      out.width = Number(s[1]);
      if (s[2]) out.height = Number(s[2]);
      continue;
    }
    const a = p.trim().toLowerCase();
    if (ALIGNS.includes(a) && out.align === void 0) {
      out.align = a;
      continue;
    }
    alt.push(p);
  }
  out.alt = alt.join("|");
  return out;
}
var WIKI_RE = /^!\[\[([^\]|]+)((?:\|[^\]]*)?)\]\]$/;
var MD_RE = /^!\[([^\]]*)\]\((<[^>]+>|[^\s)]+)(\s+"[^"]*")?\)$/;
function parseImgLine(text, line = 0) {
  if (/^\s/.test(text)) return null;
  const t2 = text.trimEnd();
  const w = WIKI_RE.exec(t2);
  if (w) {
    const target = w[1].trim();
    const path = target.split("#")[0];
    if (!IMG_EXT.test(path)) return null;
    const parts = w[2] ? w[2].slice(1).split("|") : [];
    return { line, raw: text, kind: "wiki", target, ...readParams(parts) };
  }
  const m = MD_RE.exec(t2);
  if (m) {
    let url = m[2];
    if (url.startsWith("<")) url = url.slice(1, -1);
    const bare = url.split(/[?#]/)[0];
    if (!/^https?:\/\//i.test(url) && !IMG_EXT.test(decodeSafe(bare))) return null;
    const [first, ...rest] = m[1].split("|");
    const p = readParams(rest);
    return { line, raw: text, kind: "md", target: url, ...p, alt: [first, p.alt].filter((x) => x).join("|") };
  }
  return null;
}
function decodeSafe(s) {
  try {
    return decodeURIComponent(s);
  } catch {
    return s;
  }
}
function num(v, lo, hi) {
  return typeof v === "number" && Number.isFinite(v) && v >= lo && v <= hi ? v : void 0;
}
function parseMeta(text) {
  const m = META_RE.exec(text);
  if (!m) return null;
  let o;
  try {
    o = JSON.parse(m[1]);
  } catch {
    return null;
  }
  if (!o || typeof o !== "object" || Array.isArray(o)) return null;
  const r = o;
  const out = {};
  if (ALIGNS.includes(r.a)) out.a = r.a;
  if (r.wrap === "left" || r.wrap === "right") out.wrap = r.wrap;
  const n = num(r.n, 1, 99);
  if (n !== void 0) out.n = Math.round(n);
  const row = num(r.row, 2, 4);
  if (row !== void 0) out.row = Math.round(row);
  if (Array.isArray(r.cols) && r.cols.length >= 2 && r.cols.every((c) => num(c, 0.01, 1e3) !== void 0)) out.cols = r.cols;
  if (typeof r.cap === "string" && r.cap.trim()) out.cap = r.cap;
  return out;
}
function writeMeta(meta) {
  const o = {};
  if (meta.a && meta.a !== "left") o.a = meta.a;
  if (meta.wrap) o.wrap = meta.wrap;
  if (meta.wrap && meta.n) o.n = meta.n;
  if (meta.row && meta.row >= 2) {
    o.row = meta.row;
    if (meta.cols && meta.cols.length === meta.row) o.cols = meta.cols.map((c) => Math.round(c * 100) / 100);
  }
  if (meta.cap?.trim()) o.cap = meta.cap.trim();
  if (Object.keys(o).length === 0) return null;
  const json = JSON.stringify(o).replace(/--/g, "-\\u002d").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
  return `${META_PREFIX} ${json} -->`;
}
function skipMask(lines) {
  const skip = new Array(lines.length).fill(false);
  let i = 0;
  if (lines[0]?.trim() === "---") {
    for (let j = 1; j < lines.length; j++) {
      if (lines[j].trim() === "---" || lines[j].trim() === "...") {
        for (let k = 0; k <= j; k++) skip[k] = true;
        i = j + 1;
        break;
      }
    }
  }
  let fence = null;
  let math = false;
  for (; i < lines.length; i++) {
    const t2 = lines[i];
    if (fence) {
      skip[i] = true;
      if (new RegExp(`^\\s{0,3}${fence[0]}{${fence.length},}\\s*$`).test(t2)) fence = null;
      continue;
    }
    if (math) {
      skip[i] = true;
      if (t2.trim().endsWith("$$")) math = false;
      continue;
    }
    const f = /^\s{0,3}(`{3,}|~{3,})/.exec(t2);
    if (f) {
      fence = f[1];
      skip[i] = true;
      continue;
    }
    if (t2.trim().startsWith("$$")) {
      skip[i] = true;
      const rest = t2.trim().slice(2);
      if (!rest.trim().endsWith("$$")) math = true;
      continue;
    }
  }
  return skip;
}
function findBlocks(lines) {
  const skip = skipMask(lines);
  const imgs = lines.map((t2, i) => skip[i] ? null : parseImgLine(t2, i));
  const owned = new Array(lines.length).fill(false);
  const blocks = [];
  for (let i = 0; i < lines.length; i++) {
    if (skip[i] || !lines[i].startsWith(META_PREFIX)) continue;
    const meta = parseMeta(lines[i]);
    if (!meta) continue;
    const want = meta.row ?? 1;
    let s = i;
    while (s > 0 && i - s < want && imgs[s - 1] && !owned[s - 1]) s--;
    if (s === i) continue;
    const got = i - s;
    if (got < 2) {
      delete meta.row;
      delete meta.cols;
    } else {
      meta.row = got;
      if (meta.cols && meta.cols.length !== got) delete meta.cols;
    }
    if (meta.row) {
      delete meta.wrap;
      delete meta.n;
    }
    for (let k = s; k < i; k++) owned[k] = true;
    blocks.push({ start: s, end: i, metaLine: i, imgs: imgs.slice(s, i), meta });
  }
  for (let i = 0; i < lines.length; i++) {
    const img = imgs[i];
    if (!img || owned[i]) continue;
    blocks.push({ start: i, end: i + 1, metaLine: null, imgs: [img], meta: img.align ? { a: img.align } : {} });
  }
  return blocks.sort((a, b) => a.start - b.start);
}
function lastLine(b) {
  return b.metaLine ?? b.end - 1;
}
function renderImg(img) {
  const size = img.width !== void 0 ? String(img.width) + (img.height !== void 0 ? "x" + img.height : "") : "";
  if (img.kind === "wiki") {
    const parts = [img.alt, size].filter((x) => x);
    return `![[${img.target}${parts.map((p) => "|" + p).join("")}]]`;
  }
  const m = MD_RE.exec(img.raw.trimEnd());
  const url = m ? m[2] : /[\s()]/.test(img.target) ? `<${img.target}>` : img.target;
  const title = m?.[3] ?? "";
  return `![${[img.alt, size].filter((x) => x).join("|")}](${url}${title})`;
}
function setImgWidth(img, width) {
  return renderImg({ ...img, width: width === null ? void 0 : Math.max(16, Math.round(width)), height: void 0 });
}
function editMeta(b, patch) {
  const next2 = { ...b.meta };
  for (const [k, v] of Object.entries(patch)) {
    if (v === void 0 || v === null) delete next2[k];
    else next2[k] = v;
  }
  if (next2.row) {
    delete next2.wrap;
    delete next2.n;
  }
  if (next2.wrap) delete next2.a;
  if (!next2.wrap) delete next2.n;
  const text = writeMeta(next2);
  const relink = b.imgs.filter((i) => i.align).map((i) => ({ line: i.line, text: renderImg(i) }));
  if (b.metaLine === null) {
    if (text === null && relink.length === 0) return null;
    const lines2 = b.imgs.map((i) => relink.find((r) => r.line === i.line)?.text ?? i.raw);
    if (text !== null) lines2.push(text);
    return { from: b.start, to: b.end, lines: lines2 };
  }
  const lines = b.imgs.map((i) => relink.find((r) => r.line === i.line)?.text ?? i.raw);
  if (text !== null) lines.push(text);
  return { from: b.start, to: b.metaLine + 1, lines };
}
function applyEdits(lines, edits2) {
  const sorted = [...edits2].sort((a, b) => b.from - a.from);
  const out = [...lines];
  for (const e of sorted) out.splice(e.from, e.to - e.from, ...e.lines);
  return out;
}
function wrapEnd(lines, b) {
  let i = lastLine(b) + 1;
  let paras = 0;
  let inPara = false;
  for (; i < lines.length; i++) {
    const t2 = lines[i];
    if (/^\s{0,3}#{1,6}(\s|$)/.test(t2) || /^\s{0,3}([-*_])(\s*\1){2,}\s*$/.test(t2)) return i;
    if (t2.trim() === "") {
      inPara = false;
      continue;
    }
    if (!inPara) {
      if (b.meta.n && paras >= b.meta.n) return i;
      paras++;
      inPara = true;
    }
  }
  return -1;
}
function retargetImg(img, newName) {
  if (img.kind === "wiki") {
    const [path, sub] = img.target.split("#");
    const i2 = path.lastIndexOf("/");
    const target = (i2 < 0 ? "" : path.slice(0, i2 + 1)) + newName + (sub !== void 0 ? "#" + sub : "");
    return renderImg({ ...img, target });
  }
  const m = MD_RE.exec(img.raw.trimEnd());
  if (!m) return img.raw;
  const angle = m[2].startsWith("<");
  const url = angle ? m[2].slice(1, -1) : m[2];
  const cut = url.search(/[?#]/);
  const bare = cut < 0 ? url : url.slice(0, cut);
  const tail = cut < 0 ? "" : url.slice(cut);
  const i = bare.lastIndexOf("/");
  const encode = !angle && (/%[0-9a-f]{2}/i.test(bare) || /[\s()<>]/.test(newName));
  const seg = encode ? encodeURIComponent(newName).replace(/%2F/gi, "/") : newName;
  const nu = bare.slice(0, i + 1) + seg + tail;
  const start = img.raw.indexOf("(" + m[2]) + 1;
  return img.raw.slice(0, start) + (angle ? `<${nu}>` : nu) + img.raw.slice(start + m[2].length);
}

// src/core/ops.ts
var MAX_ROW = 4;
function blockLines(lines, b) {
  return lines.slice(b.start, lastLine(b) + 1);
}
function emit(imgLines, meta) {
  const m = { ...meta };
  if (imgLines.length >= 2) {
    m.row = imgLines.length;
    if (m.cols && m.cols.length !== imgLines.length) delete m.cols;
    delete m.wrap;
    delete m.n;
  } else {
    delete m.row;
    delete m.cols;
  }
  const text = writeMeta(m);
  return text === null ? imgLines : [...imgLines, text];
}
function find(lines, start) {
  const b = findBlocks(lines).find((x) => x.start === start);
  if (!b) throw new Error(`no image block at line ${start}`);
  return b;
}
function replace(lines, b, next2) {
  return [...lines.slice(0, b.start), ...next2, ...lines.slice(lastLine(b) + 1)];
}
function removeImg(lines, start, idx) {
  const b = find(lines, start);
  if (b.imgs.length <= 1) {
    let from = b.start;
    let to = lastLine(b) + 1;
    if (from > 0 && to < lines.length && lines[from - 1].trim() === "" && lines[to].trim() === "") to++;
    else if (to === lines.length && from > 0 && lines[from - 1].trim() === "") from--;
    return [...lines.slice(0, from), ...lines.slice(to)];
  }
  const imgLines = b.imgs.map((i) => i.raw);
  imgLines.splice(idx, 1);
  const meta = { ...b.meta };
  if (meta.cols) meta.cols = meta.cols.filter((_c, i) => i !== idx);
  return replace(lines, b, emit(imgLines, meta));
}
function joinRow(lines, srcStart, srcIdx, dstStart, dstIdx, side) {
  const src = find(lines, srcStart);
  const dst = find(lines, dstStart);
  const moving = src.imgs[srcIdx].raw;
  if (src === dst || src.start === dst.start) return moveInRow(lines, srcStart, srcIdx, dstIdx, side);
  if (dst.imgs.length >= MAX_ROW) return null;
  const imgLines = dst.imgs.map((i) => i.raw);
  imgLines.splice(side === "before" ? dstIdx : dstIdx + 1, 0, moving);
  const meta = { ...dst.meta };
  delete meta.cols;
  const dstNext = emit(imgLines, meta);
  if (src.start > dst.start) {
    const afterSrc = removeImg(lines, src.start, srcIdx);
    return replace(afterSrc, dst, dstNext);
  }
  const replaced = replace(lines, dst, dstNext);
  return removeImg(replaced, src.start, srcIdx);
}
function moveInRow(lines, start, from, to, side) {
  const b = find(lines, start);
  const order = b.imgs.map((_i, k) => k);
  const [moved] = order.splice(from, 1);
  let at = order.indexOf(to);
  if (at < 0) at = order.length;
  order.splice(side === "before" ? at : at + 1, 0, moved);
  if (order.every((v, k) => v === k)) return null;
  const meta = { ...b.meta };
  if (meta.cols) meta.cols = order.map((k) => b.meta.cols[k]);
  return replace(lines, b, emit(order.map((k) => b.imgs[k].raw), meta));
}
function splitOut(lines, start, idx) {
  const b = find(lines, start);
  if (b.imgs.length < 2) return null;
  const moving = b.imgs[idx].raw;
  const imgLines = b.imgs.map((i) => i.raw);
  imgLines.splice(idx, 1);
  const meta = { ...b.meta };
  if (meta.cols) meta.cols = meta.cols.filter((_c, i) => i !== idx);
  const next2 = emit(imgLines, meta);
  return replace(lines, b, [...next2, moving]);
}
function moveTo(lines, srcStart, srcIdx, line) {
  const src = find(lines, srcStart);
  const whole = src.imgs.length === 1;
  if (line >= src.start && line <= lastLine(src) + 1) return null;
  const moving = whole ? blockLines(lines, src) : [src.imgs[srcIdx].raw];
  const removed = removeImg(lines, src.start, srcIdx);
  const shift = line > src.start ? lines.length - removed.length : 0;
  const at = line - shift;
  return [...removed.slice(0, at), ...moving, ...removed.slice(at)];
}

// src/obsidian/render.ts
var import_obsidian3 = require("obsidian");

// src/obsidian/thumbs.ts
var import_obsidian2 = require("obsidian");

// src/core/naming.ts
var DEFAULT_TEMPLATE = "{\u7B14\u8BB0\u540D}-{\u65E5\u671F}-{\u5E8F\u53F7}";
var pad = (n, w = 2) => String(n).padStart(w, "0");
function sanitize(name) {
  return name.replace(/[\\/:*?"<>|#^[\]\n\r\t]/g, "-").replace(/-{2,}/g, "-").replace(/^[\s.]+|[\s.]+$/g, "");
}
function hasSeq(tpl) {
  return /\{(序号|seq)\}/i.test(tpl);
}
function renderName(tpl, v, seq) {
  const d = v.date;
  let hash = null;
  const out = (tpl.trim() || DEFAULT_TEMPLATE).replace(/\{([^{}:]+)(?::(\d+))?\}/g, (all, key, arg) => {
    switch (key.toLowerCase()) {
      case "\u7B14\u8BB0\u540D":
      case "note":
        return v.note;
      case "\u65E5\u671F":
      case "date":
        return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
      case "\u65F6\u95F4":
      case "time":
        return `${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}`;
      case "\u539F\u540D":
      case "name":
        return v.orig;
      case "\u5E8F\u53F7":
      case "seq":
        return pad(seq);
      case "md5": {
        hash ?? (hash = md5(v.bytes ?? new Uint8Array()));
        const n = arg ? Math.max(1, Math.min(32, Number(arg))) : 32;
        return hash.slice(0, n);
      }
      default:
        return all;
    }
  });
  return sanitize(out) || "image";
}
function pickName(tpl, v, exists) {
  if (hasSeq(tpl)) {
    for (let i = 1; i < 1e4; i++) {
      const n = renderName(tpl, v, i);
      if (!exists(n)) return n;
    }
  }
  const base = renderName(tpl, v, 1);
  if (!exists(base)) return base;
  for (let i = 2; i < 1e4; i++) if (!exists(`${base}-${i}`)) return `${base}-${i}`;
  return `${base}-${Date.now()}`;
}
function extOfMime(mime) {
  const m = {
    "image/png": "png",
    "image/jpeg": "jpg",
    "image/jpg": "jpg",
    "image/gif": "gif",
    "image/webp": "webp",
    "image/svg+xml": "svg",
    "image/bmp": "bmp",
    "image/avif": "avif"
  };
  return m[mime.toLowerCase()] ?? null;
}
var S = [7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21];
var K = Array.from({ length: 64 }, (_, i) => Math.floor(Math.abs(Math.sin(i + 1)) * 2 ** 32) >>> 0);
function md5(data) {
  const len = data.length;
  const total = (len + 8 >>> 6) + 1 << 6;
  const buf = new Uint8Array(total);
  buf.set(data);
  buf[len] = 128;
  const dv = new DataView(buf.buffer);
  dv.setUint32(total - 8, len << 3 >>> 0, true);
  dv.setUint32(total - 4, Math.floor(len / 536870912), true);
  let a0 = 1732584193;
  let b0 = 4023233417;
  let c0 = 2562383102;
  let d0 = 271733878;
  const M = new Uint32Array(16);
  for (let off = 0; off < total; off += 64) {
    for (let i = 0; i < 16; i++) M[i] = dv.getUint32(off + i * 4, true);
    let a = a0;
    let b = b0;
    let c = c0;
    let d = d0;
    for (let i = 0; i < 64; i++) {
      let f;
      let g;
      if (i < 16) {
        f = b & c | ~b & d;
        g = i;
      } else if (i < 32) {
        f = d & b | ~d & c;
        g = (5 * i + 1) % 16;
      } else if (i < 48) {
        f = b ^ c ^ d;
        g = (3 * i + 5) % 16;
      } else {
        f = c ^ (b | ~d);
        g = 7 * i % 16;
      }
      const tmp = d;
      d = c;
      c = b;
      const x = a + f + K[i] + M[g] >>> 0;
      b = b + (x << S[i] | x >>> 32 - S[i]) >>> 0;
      a = tmp;
    }
    a0 = a0 + a >>> 0;
    b0 = b0 + b >>> 0;
    c0 = c0 + c >>> 0;
    d0 = d0 + d >>> 0;
  }
  const out = new DataView(new ArrayBuffer(16));
  [a0, b0, c0, d0].forEach((v, i) => out.setUint32(i * 4, v, true));
  return Array.from(new Uint8Array(out.buffer), (b) => b.toString(16).padStart(2, "0")).join("");
}

// src/obsidian/thumbs.ts
var THUMB_SIDE = 1280;
var MIN_PIXELS = 1600 * 1200;
var MIN_BYTES = 1024 * 1024;
var NEAR = "600px 0px";
var S2 = null;
var observers = /* @__PURE__ */ new WeakMap();
var allObservers = /* @__PURE__ */ new Set();
function cacheKey(f) {
  return `${md5(new TextEncoder().encode(f.path)).slice(0, 16)}-${f.stat.mtime}-${f.stat.size}`;
}
async function initThumbs(app, pluginDir, enabled) {
  const dir = (0, import_obsidian2.normalizePath)(`${pluginDir}/cache`);
  S2 = { app, dir, enabled, have: /* @__PURE__ */ new Set(), dims: /* @__PURE__ */ new Map(), pending: /* @__PURE__ */ new Set() };
  const a = app.vault.adapter;
  try {
    if (!await a.exists(dir)) await a.mkdir(dir);
    const ls = await a.list(dir);
    for (const p of ls.files) {
      const name = p.slice(p.lastIndexOf("/") + 1);
      const m = /^(.+)-(\d+)x(\d+)\.webp$/.exec(name);
      if (!m) continue;
      S2.have.add(m[1]);
      S2.dims.set(m[1], [Number(m[2]), Number(m[3])]);
    }
  } catch (err) {
    console.warn("[gogoga-image] thumb cache unavailable", err);
  }
}
function stopThumbs() {
  for (const o of allObservers) o.disconnect();
  allObservers.clear();
  S2 = null;
}
function thumbPath(key, w, h) {
  return `${S2.dir}/${key}-${w}x${h}.webp`;
}
async function pruneThumbs(all = false) {
  if (!S2) return 0;
  const s = S2;
  const live = /* @__PURE__ */ new Set();
  if (!all) for (const f of s.app.vault.getFiles()) live.add(cacheKey(f));
  let n = 0;
  for (const key of [...s.have]) {
    if (live.has(key)) continue;
    const d = s.dims.get(key);
    if (!d) continue;
    try {
      await s.app.vault.adapter.remove(thumbPath(key, d[0], d[1]));
      n++;
    } catch {
    }
    s.have.delete(key);
    s.dims.delete(key);
  }
  return n;
}
function thumbCount() {
  return S2?.have.size ?? 0;
}
function observe(im, tries = 0) {
  if (!S2) return;
  const root = im.closest(".cm-scroller, .markdown-preview-view");
  if (!im.isConnected || !root) {
    if (tries < 20) window.requestAnimationFrame(() => observe(im, tries + 1));
    else im.setAttribute("src", im.dataset.full);
    return;
  }
  let o = observers.get(root);
  if (!o) {
    o = new IntersectionObserver(
      (entries, obs) => {
        for (const e of entries) {
          const el = e.target;
          if (!el.isConnected) {
            obs.unobserve(el);
            continue;
          }
          const want = e.isIntersecting ? el.dataset.full : el.dataset.thumb;
          if (want && el.getAttribute("src") !== want) el.setAttribute("src", want);
        }
      },
      { root, rootMargin: NEAR }
    );
    observers.set(root, o);
    allObservers.add(o);
  }
  o.observe(im);
}
function attachThumb(im, f, full) {
  if (!S2 || !S2.enabled()) return;
  const key = cacheKey(f);
  const d = S2.dims.get(key);
  if (S2.have.has(key) && d) {
    im.dataset.full = full;
    im.dataset.thumb = S2.app.vault.adapter.getResourcePath(thumbPath(key, d[0], d[1]));
    im.setAttribute("width", String(d[0]));
    im.setAttribute("height", String(d[1]));
    im.setAttribute("src", im.dataset.thumb);
    im.addEventListener("error", (e) => {
      if (im.getAttribute("src") !== im.dataset.thumb) return;
      e.stopImmediatePropagation();
      S2?.have.delete(key);
      delete im.dataset.thumb;
      im.setAttribute("src", full);
    });
    observe(im);
    return;
  }
  const make = () => {
    const W = im.naturalWidth;
    const H = im.naturalHeight;
    if (!W) return;
    const big = W * H >= MIN_PIXELS || f.stat.size >= MIN_BYTES;
    if (!big || Math.max(W, H) <= THUMB_SIDE) return;
    const run = () => void makeThumb(f, key, W, H);
    if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(run, { timeout: 3e3 });
    else window.setTimeout(run, 200);
  };
  if (im.complete && im.naturalWidth) make();
  else im.addEventListener("load", make, { once: true });
}
async function makeThumb(f, key, W, H) {
  const s = S2;
  if (!s || s.have.has(key) || s.pending.has(key)) return;
  s.pending.add(key);
  try {
    const k = THUMB_SIDE / Math.max(W, H);
    const w = Math.max(1, Math.round(W * k));
    const h = Math.max(1, Math.round(H * k));
    const bytes = await s.app.vault.readBinary(f);
    const bmp = await createImageBitmap(new Blob([bytes]), { resizeWidth: w, resizeHeight: h, resizeQuality: "high" });
    const c = createEl("canvas");
    c.width = w;
    c.height = h;
    c.getContext("2d")?.drawImage(bmp, 0, 0);
    bmp.close();
    const blob = await new Promise((r) => c.toBlob(r, "image/webp", 0.8));
    if (!blob || S2 !== s) return;
    await s.app.vault.adapter.writeBinary(thumbPath(key, W, H), await blob.arrayBuffer());
    s.have.add(key);
    s.dims.set(key, [W, H]);
  } catch (err) {
    console.warn("[gogoga-image] thumb failed", err);
  } finally {
    s.pending.delete(key);
  }
}

// src/obsidian/render.ts
var ratios = /* @__PURE__ */ new Map();
var epoch = 0;
function imageEpoch() {
  return epoch;
}
function bumpImageEpoch() {
  epoch++;
}
var versions = /* @__PURE__ */ new Map();
function markImageChanged(path) {
  versions.set(path, (versions.get(path) ?? 0) + 1);
}
function versioned(f, src) {
  const v = versions.get(f.path);
  return v ? `${src}${src.includes("?") ? "&" : "?"}ggi=${v}` : src;
}
var captionAlt = false;
function setCaptionAlt(on) {
  captionAlt = on;
}
function imgFile(app, img, sourcePath) {
  if (img.kind === "md" && /^[a-z][a-z0-9+.-]*:/i.test(img.target)) return null;
  let path = img.target.split("#")[0];
  if (img.kind === "md") {
    try {
      path = decodeURIComponent(path);
    } catch {
    }
  }
  const f = app.metadataCache.getFirstLinkpathDest(path, sourcePath);
  return f instanceof import_obsidian3.TFile ? f : null;
}
function imgSrc(app, img, sourcePath) {
  if (img.kind === "md" && /^(https?:|data:)/i.test(img.target)) return img.target;
  const f = imgFile(app, img, sourcePath);
  return f ? versioned(f, app.vault.getResourcePath(f)) : null;
}
function ratioKey(src) {
  return src.replace(/\?\d+$/, "");
}
function applyRow(row, block) {
  const cells = Array.from(row.querySelectorAll(":scope > .ggi-cell"));
  const r = cells.map((c) => Number(c.dataset.ratio) || 1.5);
  const sum = r.reduce((a, b) => a + b, 0);
  const cols = block.meta.cols && block.meta.cols.length === cells.length ? block.meta.cols : null;
  const cs = cols ? cols.reduce((a, b) => a + b, 0) : 0;
  cells.forEach((c, i) => {
    const grow = cols ? cols[i] / cs * sum : r[i];
    c.style.setProperty("--ggi-grow", String(grow));
    c.style.setProperty("--ggi-ar", String(grow));
  });
}
function renderBlock(root, block, opts) {
  root.empty();
  root.addClass("ggi-block");
  const { meta } = block;
  const row = block.imgs.length >= 2;
  root.toggleClass("ggi-row", row);
  for (const a of ["left", "center", "right"]) root.toggleClass(`ggi-a-${a}`, !meta.wrap && (meta.a ?? "left") === a);
  root.toggleClass("ggi-wrap-left", meta.wrap === "left");
  root.toggleClass("ggi-wrap-right", meta.wrap === "right");
  const fig = root.createDiv({ cls: "ggi-figure" });
  const imgs = fig.createDiv({ cls: "ggi-imgs" });
  block.imgs.forEach((img, i) => {
    const cell = imgs.createDiv({ cls: "ggi-cell", attr: { "data-i": String(i) } });
    if (!row && img.width) {
      cell.addClass("has-w");
      cell.style.setProperty("--ggi-w", `${img.width}px`);
      if (img.height) cell.style.setProperty("--ggi-h", `${img.height}px`);
    }
    const missing = () => {
      cell.addClass("is-missing");
      cell.empty();
      cell.createDiv({ cls: "ggi-missing", text: img.target });
    };
    const native = opts.reuse?.[i];
    let el = null;
    if (native) {
      cell.appendChild(native);
      el = native.instanceOf(HTMLImageElement) ? native : native.querySelector("img");
    } else {
      const src = imgSrc(opts.app, img, opts.sourcePath);
      if (!src) {
        missing();
        cell.dataset.ratio = "1.5";
        return;
      }
      el = cell.createEl("img", { attr: { src, alt: img.alt || "", draggable: "false" } });
      const file = imgFile(opts.app, img, opts.sourcePath);
      if (file && opts.thumbs) attachThumb(el, file, src);
    }
    const watch = (im) => {
      if (native) {
        const f = imgFile(opts.app, img, opts.sourcePath);
        if (f) {
          const want = versioned(f, opts.app.vault.getResourcePath(f));
          if (want !== im.getAttribute("src") && /[?&]ggi=/.test(want)) im.setAttribute("src", want);
        }
      }
      const key = ratioKey(im.src);
      const known = ratios.get(key);
      if (known) cell.dataset.ratio = String(known);
      const onLoad = () => {
        if (!im.naturalWidth || !im.naturalHeight) return;
        const ratio = im.naturalWidth / im.naturalHeight;
        ratios.set(key, ratio);
        if (cell.dataset.ratio !== String(ratio)) {
          cell.dataset.ratio = String(ratio);
          if (row) applyRow(imgs, block);
        }
        root.dispatchEvent(new CustomEvent("ggi-loaded", { bubbles: true }));
      };
      if (im.complete && im.naturalWidth) onLoad();
      else im.addEventListener("load", onLoad, { once: true });
      if (!native) im.addEventListener("error", missing, { once: true });
    };
    if (el) watch(el);
    else if (native) {
      const mo = new MutationObserver(() => {
        const im = native.querySelector("img");
        if (!im) return;
        mo.disconnect();
        watch(im);
      });
      mo.observe(native, { childList: true, subtree: true });
    }
  });
  if (row) applyRow(imgs, block);
  const cap = meta.cap ?? (captionAlt && !row && block.imgs[0].alt ? block.imgs[0].alt : "");
  if (cap) fig.createDiv({ cls: "ggi-cap", text: cap });
}

// src/obsidian/live-preview.ts
var selectEffect = import_state.StateEffect.define();
var keepSelected = import_state.StateEffect.define();
function docLines(doc) {
  const out = [];
  for (let i = 1; i <= doc.lines; i++) out.push(doc.line(i).text);
  return out;
}
function positions(doc) {
  return findBlocks(docLines(doc)).map((block) => ({ block, from: doc.line(block.start + 1).from, to: doc.line(lastLine(block) + 1).to }));
}
function makeBlocksField(enabled) {
  const compute = (state) => enabled() && state.field(import_obsidian4.editorLivePreviewField, false) ? positions(state.doc) : [];
  return import_state.StateField.define({
    create: compute,
    update(v, tr) {
      const lp = tr.startState.field(import_obsidian4.editorLivePreviewField, false) !== tr.state.field(import_obsidian4.editorLivePreviewField, false);
      if (tr.docChanged || lp || tr.effects.some((e) => e.is(refreshEffect))) return compute(tr.state);
      return v;
    }
  });
}
var refreshEffect = import_state.StateEffect.define();
function park(doc, p) {
  if (p.to < doc.length) return p.to + 1;
  if (p.from > 0) return p.from - 1;
  return p.to;
}
function blockAt(blocks, pos) {
  return blocks.find((b) => pos >= b.from && pos <= b.to);
}
var BlockWidget = class extends import_view.WidgetType {
  constructor(block, source, path, host, lastHeight, epoch2 = imageEpoch()) {
    super();
    this.block = block;
    this.source = source;
    this.path = path;
    this.host = host;
    this.lastHeight = lastHeight;
    this.epoch = epoch2;
  }
  eq(o) {
    return o.source === this.source && o.path === this.path && o.epoch === this.epoch;
  }
  toDOM(view) {
    const root = createDiv();
    root.className = "ggi-lp";
    renderBlock(root, this.block, { app: this.host.app, sourcePath: this.path, thumbs: true });
    this.host.attach(view, root, this);
    return root;
  }
  ignoreEvent() {
    return true;
  }
  get estimatedHeight() {
    return this.lastHeight > 0 ? this.lastHeight : this.block.meta.wrap ? 0 : 200;
  }
};
function buildDeco(state, blocks, host, pads, prev) {
  if (blocks.length === 0) return import_view.Decoration.none;
  const path = state.field(import_obsidian4.editorInfoField, false)?.file?.path ?? "";
  const doc = state.doc;
  const lines = docLines(doc);
  const items = [];
  for (const b of blocks) {
    let lastHeight = -1;
    prev?.between(b.from, b.to, (_f, _t, d) => {
      const w = d.spec.widget;
      if (w instanceof BlockWidget) {
        lastHeight = host.heightOf(w);
        return false;
      }
      return void 0;
    });
    items.push({ from: b.from, to: b.to, deco: import_view.Decoration.replace({ block: true, widget: new BlockWidget(b.block, state.sliceDoc(b.from, b.to), path, host, lastHeight) }) });
    if (b.block.meta.wrap) {
      const end = wrapEnd(lines, b.block);
      if (end >= 0) {
        const line = doc.line(end + 1);
        const pad2 = pads.get(line.from) ?? 0;
        items.push({ from: line.from, to: line.from, deco: import_view.Decoration.line({ class: "ggi-wrap-end", attributes: pad2 > 0 ? { style: `padding-top:${pad2}px` } : {} }) });
      }
    }
  }
  items.sort((a, b) => a.from - b.from || (a.deco.startSide ?? 0) - (b.deco.startSide ?? 0));
  const builder = new import_state.RangeSetBuilder();
  for (const it of items) builder.add(it.from, it.to, it.deco);
  return builder.finish();
}
var padEffect = import_state.StateEffect.define();
function livePreviewImages(host, blocksField) {
  const padsField = import_state.StateField.define({
    create: () => /* @__PURE__ */ new Map(),
    update(v, tr) {
      for (const e of tr.effects) if (e.is(padEffect)) return e.value;
      if (!tr.docChanged) return v;
      const m = /* @__PURE__ */ new Map();
      for (const [k, px] of v) m.set(tr.changes.mapPos(k), px);
      return m;
    }
  });
  const decoField = import_state.StateField.define({
    create: (state) => buildDeco(state, state.field(blocksField), host, state.field(padsField)),
    update(deco, tr) {
      const blocks = tr.state.field(blocksField);
      if (blocks !== tr.startState.field(blocksField, false) || tr.effects.some((e) => e.is(padEffect))) {
        return buildDeco(tr.state, blocks, host, tr.state.field(padsField), tr.docChanged ? deco.map(tr.changes) : deco);
      }
      return deco;
    },
    provide: (f) => import_state.Prec.highest(import_view.EditorView.decorations.from(f))
  });
  const selField = import_state.StateField.define({
    create: () => null,
    update(sel, tr) {
      for (const e of tr.effects) if (e.is(selectEffect)) return e.value;
      if (sel && tr.docChanged) {
        const from = tr.changes.mapPos(sel.from, 1);
        const b = tr.state.field(blocksField).find((x) => x.from === from);
        sel = b ? { from, idx: Math.min(sel.idx, b.block.imgs.length - 1) } : null;
      }
      if (sel && tr.selection && !tr.effects.some((e) => e.is(keepSelected))) {
        const p = tr.state.field(blocksField).find((x) => x.from === sel.from);
        const m = tr.state.selection;
        if (!(p && m.ranges.length === 1 && m.main.empty && m.main.head === park(tr.state.doc, p))) return null;
      }
      return sel;
    }
  });
  const keepCursorOut = import_state.Prec.highest(
    import_state.EditorState.transactionFilter.of((tr) => {
      if (!tr.selection && !tr.docChanged) return tr;
      const blocks = tr.state.field(blocksField, false);
      if (!blocks || blocks.length === 0) return tr;
      const doc = tr.state.doc;
      const prev = tr.startState.selection;
      let moved = false;
      let append = false;
      const pointer = tr.isUserEvent("select.pointer");
      const out = (pos, was) => {
        let res = pos;
        for (let guard = 0; guard < 8; guard++) {
          const b = blockAt(blocks, res);
          if (!b) break;
          moved = true;
          const up = was > b.to || was >= b.from && was <= b.to && pos < was;
          if (up && b.from > 0) res = b.from - 1;
          else if (b.to < doc.length) res = b.to + 1;
          else if (b.from > 0 && !pointer) res = b.from - 1;
          else {
            append = true;
            return doc.length + 1;
          }
        }
        return res;
      };
      const ranges = tr.state.selection.ranges.map((r, i) => {
        const p = prev.ranges[Math.min(i, prev.ranges.length - 1)];
        const wasHead = tr.docChanged ? tr.changes.mapPos(p.head) : p.head;
        const head = out(r.head, wasHead);
        const anchor = r.empty ? head : out(r.anchor, tr.docChanged ? tr.changes.mapPos(p.anchor) : p.anchor);
        return import_state.EditorSelection.range(anchor, head);
      });
      if (!moved) return tr;
      const selection = import_state.EditorSelection.create(ranges, tr.state.selection.mainIndex);
      if (append && !tr.docChanged) return [tr, { changes: { from: doc.length, insert: "\n" }, selection, sequential: true, userEvent: "input.image" }];
      if (append) return [tr, { selection: { anchor: Math.max(0, blocks[blocks.length - 1].from - 1) }, sequential: true }];
      return [tr, { selection, sequential: true }];
    })
  );
  const select = (view, p, idx) => {
    view.dispatch({ selection: { anchor: park(view.state.doc, p) }, effects: [selectEffect.of({ from: p.from, idx }), keepSelected.of(null)], scrollIntoView: false });
  };
  const deleteSelected = (view) => {
    const sel = view.state.field(selField);
    if (!sel) return false;
    const p = view.state.field(blocksField).find((b) => b.from === sel.from);
    if (!p) return false;
    const lines = docLines(view.state.doc);
    const next2 = removeImg(lines, p.block.start, sel.idx);
    writeLines(view, lines, next2, { anchor: Math.min(p.from, Math.max(0, next2.join("\n").length)) });
    return true;
  };
  const lineAfter = (view, text = "") => {
    const sel = view.state.field(selField);
    if (!sel) return false;
    const p = view.state.field(blocksField).find((b) => b.from === sel.from);
    if (!p) return false;
    view.dispatch({ changes: { from: p.to, insert: "\n" + text }, selection: { anchor: p.to + 1 + text.length }, effects: selectEffect.of(null), userEvent: "input.image", scrollIntoView: true });
    return true;
  };
  const keys = import_state.Prec.highest(
    import_view.keymap.of([
      { key: "Backspace", run: (v) => deleteSelected(v) || backspaceAfter(v, blocksField, select) },
      { key: "Delete", run: (v) => deleteSelected(v) || deleteBefore(v, blocksField, select) },
      { key: "Enter", run: (v) => lineAfter(v) },
      {
        key: "Escape",
        run: (v) => {
          if (!v.state.field(selField)) return false;
          v.dispatch({ effects: selectEffect.of(null) });
          return true;
        }
      },
      { key: "ArrowLeft", run: (v) => stepInRow(v, -1) },
      { key: "ArrowRight", run: (v) => stepInRow(v, 1) },
      { key: "ArrowUp", run: (v) => leaveSelected(v, "up") },
      { key: "ArrowDown", run: (v) => leaveSelected(v, "down") }
    ])
  );
  const stepInRow = (view, d) => {
    const sel = view.state.field(selField);
    if (!sel) return false;
    const p = view.state.field(blocksField).find((b) => b.from === sel.from);
    if (!p) return false;
    const idx = sel.idx + d;
    if (idx >= 0 && idx < p.block.imgs.length) {
      view.dispatch({ effects: [selectEffect.of({ from: p.from, idx }), keepSelected.of(null)] });
      return true;
    }
    return leaveSelected(view, d < 0 ? "up" : "down");
  };
  const leaveSelected = (view, dir) => {
    const sel = view.state.field(selField);
    if (!sel) return false;
    const p = view.state.field(blocksField).find((b) => b.from === sel.from);
    if (!p) return false;
    const doc = view.state.doc;
    const anchor = dir === "up" ? p.from > 0 ? p.from - 1 : park(doc, p) : park(doc, p);
    view.dispatch({ selection: { anchor }, effects: selectEffect.of(null), scrollIntoView: true });
    return true;
  };
  const input = import_view.EditorView.inputHandler.of((view, _from, _to, text) => {
    if (!view.state.field(selField)) return false;
    return lineAfter(view, text);
  });
  const clip = import_view.EditorView.domEventHandlers({
    copy: (e, view) => copySelected(e, view, false),
    cut: (e, view) => copySelected(e, view, true),
    paste: (e, view) => {
      const sel = view.state.field(selField);
      if (!sel) return false;
      const text = e.clipboardData?.getData("text/plain");
      if (!text || (e.clipboardData?.files.length ?? 0) > 0) {
        lineAfter(view);
        return false;
      }
      e.preventDefault();
      return lineAfter(view, text);
    }
  });
  const copySelected = (e, view, cut) => {
    const sel = view.state.field(selField);
    if (!sel || !e.clipboardData) return false;
    const p = view.state.field(blocksField).find((b) => b.from === sel.from);
    if (!p) return false;
    const text = p.block.imgs.length > 1 ? p.block.imgs[sel.idx].raw : view.state.sliceDoc(p.from, p.to);
    e.clipboardData.setData("text/plain", text);
    e.preventDefault();
    if (cut) deleteSelected(view);
    return true;
  };
  const viewPlugin = import_view.ViewPlugin.fromClass(
    class {
      constructor(view) {
        this.view = view;
        // 图片读完尺寸：环绕的图浮在外面、块高是 0，编辑器量不到几何变化，自己重量
        this.onLoad = () => this.schedule();
        view.contentDOM.addEventListener("ggi-loaded", this.onLoad);
        view.scrollDOM.addEventListener("scroll", this.onLoad, { passive: true });
        this.schedule();
      }
      destroy() {
        this.view.contentDOM.removeEventListener("ggi-loaded", this.onLoad);
        this.view.scrollDOM.removeEventListener("scroll", this.onLoad);
      }
      update(u) {
        if (u.docChanged || u.selectionSet || u.viewportChanged || u.geometryChanged || u.startState.field(selField, false) !== u.state.field(selField, false)) this.schedule();
      }
      schedule() {
        this.view.requestMeasure({
          key: this,
          read: (view) => measurePads(view),
          write: (pads, view) => {
            host.paint(view, view.state.field(selField), view.state.field(blocksField));
            const cur = view.state.field(padsField);
            let same = cur.size === pads.size;
            if (same) {
              for (const [k, px] of pads) if (Math.abs((cur.get(k) ?? -99) - px) > 1) same = false;
            }
            if (!same) view.dom.win.setTimeout(() => view.dispatch({ effects: padEffect.of(pads) }), 0);
          }
        });
      }
    }
  );
  const measurePads = (view) => {
    const pads = /* @__PURE__ */ new Map();
    const old = view.state.field(padsField);
    for (const b of view.state.field(blocksField)) {
      if (!b.block.meta.wrap) continue;
      const end = wrapEnd(docLines(view.state.doc), b.block);
      if (end < 0) continue;
      const line = view.state.doc.line(end + 1);
      const fig = host.figureOf(view, b.from);
      if (!fig) {
        const keep = old.get(line.from);
        if (keep) pads.set(line.from, keep);
        continue;
      }
      let lineTop = null;
      try {
        const node = view.domAtPos(line.from).node;
        const el = (node.instanceOf(HTMLElement) ? node : node.parentElement)?.closest(".cm-line");
        if (el) lineTop = el.getBoundingClientRect().top;
      } catch {
        lineTop = null;
      }
      if (lineTop === null) continue;
      const mb = parseFloat(getComputedStyle(fig).marginBottom) || 0;
      const need = Math.ceil(fig.getBoundingClientRect().bottom + mb + 4 - lineTop);
      if (need > 0) pads.set(line.from, need);
    }
    return pads;
  };
  host.bind({ select, selField, write: writeLines });
  return [blocksField, padsField, decoField, selField, keepCursorOut, keys, input, clip, viewPlugin, import_view.EditorView.editorAttributes.compute([selField], (s) => s.field(selField) ? { class: "ggi-has-selected" } : {})];
}
function backspaceAfter(view, field, select) {
  const s = view.state.selection.main;
  if (!s.empty || view.state.selection.ranges.length > 1) return false;
  const line = view.state.doc.lineAt(s.head);
  if (s.head !== line.from || line.number === 1) return false;
  const p = blockAt(view.state.field(field), line.from - 1);
  if (!p) return false;
  if (line.text === "") view.dispatch({ changes: { from: line.from - 1, to: line.to }, userEvent: "delete.image" });
  const again = view.state.field(field).find((b) => b.from === p.from);
  if (again) select(view, again, again.block.imgs.length - 1);
  return true;
}
function deleteBefore(view, field, select) {
  const s = view.state.selection.main;
  if (!s.empty || view.state.selection.ranges.length > 1) return false;
  const line = view.state.doc.lineAt(s.head);
  if (s.head !== line.to || line.number === view.state.doc.lines) return false;
  const p = blockAt(view.state.field(field), line.to + 1);
  if (!p) return false;
  let from = p.from;
  if (line.text === "") {
    view.dispatch({ changes: { from: line.from, to: line.to + 1 }, userEvent: "delete.image" });
    from -= line.length + 1;
  }
  const again = view.state.field(field).find((b) => b.from === from);
  if (again) select(view, again, 0);
  return true;
}
function writeLines(view, before, after, selection, select) {
  let a = 0;
  while (a < before.length && a < after.length && before[a] === after[a]) a++;
  let b = 0;
  while (b < before.length - a && b < after.length - a && before[before.length - 1 - b] === after[after.length - 1 - b]) b++;
  const doc = view.state.doc;
  const oldMid = before.slice(a, before.length - b);
  const newMid = after.slice(a, after.length - b);
  let from;
  let to;
  let insert;
  if (oldMid.length === 0) {
    if (a < before.length) {
      from = to = doc.line(a + 1).from;
      insert = newMid.join("\n") + "\n";
    } else {
      from = to = doc.length;
      insert = "\n" + newMid.join("\n");
    }
  } else if (newMid.length === 0) {
    if (a + oldMid.length < before.length) {
      from = doc.line(a + 1).from;
      to = doc.line(a + oldMid.length + 1).from;
    } else if (a > 0) {
      from = doc.line(a).to;
      to = doc.length;
    } else {
      from = 0;
      to = doc.length;
    }
    insert = "";
  } else {
    from = doc.line(a + 1).from;
    to = doc.line(a + oldMid.length).to;
    insert = newMid.join("\n");
  }
  const effects = [];
  if (select !== void 0) effects.push(selectEffect.of(select), keepSelected.of(null));
  const len = doc.length - (to - from) + insert.length;
  view.dispatch({
    changes: { from, to, insert },
    selection: selection ? { anchor: Math.max(0, Math.min(len, selection.anchor)) } : void 0,
    effects,
    userEvent: "input.image",
    annotations: [import_commands.isolateHistory.of("full"), import_state.Transaction.addToHistory.of(true)]
  });
}

// src/obsidian/reading.ts
function readingProcessor(host) {
  return (el, ctx) => {
    if (!host.enabled()) return;
    const info = ctx.getSectionInfo(el);
    if (!info) return;
    const lines = info.text.split("\n");
    const blocks = findBlocks(lines);
    if (blocks.length === 0) return;
    for (const b of blocks) {
      if (b.meta.wrap && wrapEnd(lines, b) === info.lineStart) el.addClass("ggi-clear");
    }
    const mine = blocks.filter((b) => b.metaLine !== null && b.start >= info.lineStart && b.end - 1 <= info.lineEnd);
    if (mine.length === 0) return;
    const p = el.querySelector(":scope > p");
    if (!p) return;
    const embeds = Array.from(p.querySelectorAll(":scope > .internal-embed, :scope > img"));
    const paraImgLines = lines.slice(info.lineStart, info.lineEnd + 1).map((t2, k) => ({ k: info.lineStart + k, t: t2 })).filter(({ k }) => blocks.some((b) => k >= b.start && k < b.end));
    if (embeds.length < paraImgLines.length) return;
    const offset = embeds.length - paraImgLines.length;
    for (const b of mine) {
      const nodes = [];
      for (let line = b.start; line < b.end; line++) {
        const idx = paraImgLines.findIndex((x) => x.k === line);
        if (idx >= 0) nodes.push(embeds[offset + idx]);
      }
      if (nodes.length !== b.imgs.length) continue;
      for (const n of nodes) {
        const prev = n.previousSibling;
        if (prev?.instanceOf(HTMLBRElement)) prev.remove();
        const next2 = n.nextSibling;
        if (next2?.instanceOf(HTMLBRElement) && nodes.includes(next2.nextSibling)) next2.remove();
        n.remove();
      }
      const box = createDiv();
      renderBlock(box, b, { app: host.app, sourcePath: ctx.sourcePath, reuse: nodes });
      p.after(box);
    }
    if (!p.textContent?.trim() && !p.querySelector("img, .internal-embed")) p.remove();
  };
}

// src/obsidian/paste.ts
var import_obsidian7 = require("obsidian");

// src/core/remote.ts
var MD_IMG = /!\[((?:\\.|[^\]\\\n])*)\]\(\s*(<[^>\n]+>|[^\s)]+)(?:\s+(?:"[^"\n]*"|'[^'\n]*'|\([^)\n]*\)))?\s*\)/g;
function codeRanges(text) {
  const out = [];
  const fence = /^( {0,3})(`{3,}|~{3,})[^\n]*\n[\s\S]*?(?:^\1?\2[ \t]*$|$(?![\s\S]))/gm;
  for (let m; m = fence.exec(text); ) out.push([m.index, m.index + m[0].length]);
  const inline = /(`+)[^`\n][\s\S]*?\1/g;
  for (let m; m = inline.exec(text); ) {
    const at = m.index;
    if (!out.some(([a, b]) => at >= a && at < b)) out.push([at, at + m[0].length]);
  }
  return out;
}
function isRemote(url) {
  return /^https?:\/\//i.test(url) || /^data:image\//i.test(url);
}
function findRemote(text, from = 0, to = text.length) {
  const code = codeRanges(text);
  const out = [];
  MD_IMG.lastIndex = 0;
  for (let m; m = MD_IMG.exec(text); ) {
    const a = m.index;
    const b = a + m[0].length;
    if (a < from || b > to) continue;
    if (code.some(([x, y]) => a >= x && a < y)) continue;
    let url = m[2];
    if (url.startsWith("<")) url = url.slice(1, -1);
    if (!isRemote(url)) continue;
    out.push({ from: a, to: b, alt: m[1].replace(/\\(.)/g, "$1"), url });
  }
  return out;
}
function sniffExt(b) {
  const at = (i, ...xs) => xs.every((x, k) => b[i + k] === x);
  if (b.length < 12) return null;
  if (at(0, 137, 80, 78, 71)) return "png";
  if (at(0, 255, 216, 255)) return "jpg";
  if (at(0, 71, 73, 70, 56)) return "gif";
  if (at(0, 82, 73, 70, 70) && at(8, 87, 69, 66, 80)) return "webp";
  if (at(0, 66, 77)) return "bmp";
  if (at(4, 102, 116, 121, 112) && (at(8, 97, 118, 105, 102) || at(8, 97, 118, 105, 115))) return "avif";
  const head = new TextDecoder().decode(b.subarray(0, Math.min(b.length, 1024))).trimStart().toLowerCase();
  if (head.startsWith("<svg") || head.startsWith("<?xml") && head.includes("<svg")) return "svg";
  return null;
}
function nameFromUrl(url) {
  if (/^data:/i.test(url)) return "image";
  let p = url.replace(/[?#].*$/, "");
  p = p.slice(p.lastIndexOf("/") + 1);
  try {
    p = decodeURIComponent(p);
  } catch {
  }
  p = p.replace(/\.[a-z0-9]{2,5}$/i, "");
  return p || "image";
}
function decodeDataUrl(url) {
  const m = /^data:image\/[a-z0-9.+-]+(;[^,]*)?,(.*)$/is.exec(url);
  if (!m) return null;
  try {
    if (m[1]?.includes("base64")) {
      const s = atob(m[2].replace(/\s+/g, ""));
      const out = new Uint8Array(s.length);
      for (let i = 0; i < s.length; i++) out[i] = s.charCodeAt(i);
      return out;
    }
    return new TextEncoder().encode(decodeURIComponent(m[2]));
  } catch {
    return null;
  }
}
function mentions(text, path) {
  const name = path.slice(path.lastIndexOf("/") + 1);
  const cands = /* @__PURE__ */ new Set([name, encodeURI(name), name.replace(/ /g, "%20"), path, encodeURI(path)]);
  for (const c of cands) if (c && text.includes(c)) return true;
  return false;
}
function localAlias(alt) {
  const m = /^(.*?)\|?\s*(\d+(?:x\d+)?)\s*$/.exec(alt);
  const width = m && (m[1] === "" || /\|\s*\d+(?:x\d+)?\s*$/.test(alt)) ? m[2] : null;
  const rest = (width ? m[1] : alt).replace(/[[\]|]/g, " ").replace(/\s+/g, " ").trim();
  if (rest && width) return `${rest}|${width}`;
  return width ?? (rest || void 0);
}
function findOrigin(origins, linkPath2, filePath) {
  if (filePath) return origins[filePath];
  const want = linkPath2.replace(/^\/+/, "");
  if (!want) return void 0;
  if (origins[want]) return origins[want];
  const hits = Object.keys(origins).filter((p) => p.endsWith("/" + want));
  return hits.length === 1 ? origins[hits[0]] : void 0;
}
function remoteLink(alt, size, url) {
  const text = [alt.replace(/[[\]]/g, " ").trim(), size].filter((x) => x).join("|");
  const u = /[\s()<>]/.test(url) ? `<${url}>` : url;
  return `![${text}](${u})`;
}

// src/obsidian/files.ts
var import_obsidian5 = require("obsidian");
var EDITABLE = /* @__PURE__ */ new Set(["png", "jpg", "jpeg", "webp"]);
function canEdit(f) {
  return !!f && EDITABLE.has(f.extension.toLowerCase());
}
function mimeOf(ext) {
  const e = ext.toLowerCase();
  return e === "jpg" || e === "jpeg" ? "image/jpeg" : e === "webp" ? "image/webp" : "image/png";
}
async function loadImage(app, f) {
  const bytes = await app.vault.readBinary(f);
  return loadBytes(bytes, mimeOf(f.extension));
}
function loadBytes(bytes, mime) {
  const url = URL.createObjectURL(new Blob([bytes], { type: mime }));
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("image decode failed"));
    };
    img.src = url;
  });
}
function canvasBytes(c, mime) {
  return new Promise((resolve, reject) => {
    c.toBlob(
      (b) => {
        if (!b) return reject(new Error("encode failed"));
        void b.arrayBuffer().then((a) => resolve(new Uint8Array(a)), reject);
      },
      mime,
      mime === "image/png" ? void 0 : 0.92
    );
  });
}
function folderOf(path) {
  const i = path.lastIndexOf("/");
  return i < 0 ? "" : path.slice(0, i);
}
async function ensureFolder(app, folder) {
  if (!folder || app.vault.getAbstractFileByPath(folder) instanceof import_obsidian5.TFolder) return;
  await app.vault.createFolder(folder).catch(() => void 0);
}
function freePath(app, folder, base, ext) {
  const at = (b) => (0, import_obsidian5.normalizePath)(folder ? `${folder}/${b}.${ext}` : `${b}.${ext}`);
  if (!app.vault.getAbstractFileByPath(at(base))) return at(base);
  for (let i = 2; ; i++) if (!app.vault.getAbstractFileByPath(at(`${base}-${i}`))) return at(`${base}-${i}`);
}
async function overwriteKeepingTrash(app, f, bytes, beforeWrite) {
  const old = await app.vault.readBinary(f);
  await beforeWrite?.(old);
  const copy = await app.vault.createBinary(freePath(app, folderOf(f.path), `${f.basename}-original`, f.extension), old);
  await app.fileManager.trashFile(copy);
  await app.vault.modifyBinary(f, toBuffer(bytes));
}
function toBuffer(b) {
  return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength);
}

// src/obsidian/compress.ts
var QUALITY = { high: 0.92, medium: 0.8, low: 0.6 };
var SOURCES = /* @__PURE__ */ new Set(["png", "bmp"]);
async function maybeCompress(bytes, ext, fmt, q) {
  if (fmt === "off" || !SOURCES.has(ext)) return { bytes, ext };
  try {
    const src = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
    const img = await loadBytes(src, ext === "bmp" ? "image/bmp" : "image/png");
    const c = createEl("canvas");
    c.width = img.naturalWidth;
    c.height = img.naturalHeight;
    const ctx = c.getContext("2d");
    if (!ctx) return { bytes, ext };
    if (fmt === "jpeg") {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, c.width, c.height);
    }
    ctx.drawImage(img, 0, 0);
    const mime = fmt === "jpeg" ? "image/jpeg" : "image/webp";
    const out = await canvasBytesQ(c, mime, QUALITY[q]);
    const ok = fmt === "jpeg" ? out[0] === 255 && out[1] === 216 : out[8] === 87 && out[9] === 69;
    if (!ok || out.byteLength >= bytes.byteLength) return { bytes, ext };
    return { bytes: out, ext: fmt === "jpeg" ? "jpg" : "webp" };
  } catch (err) {
    console.warn("[gogoga-image] compress skipped", err);
    return { bytes, ext };
  }
}
function canvasBytesQ(c, mime, q) {
  return new Promise((resolve, reject) => {
    c.toBlob(
      (b) => {
        if (!b) return reject(new Error("encode failed"));
        void b.arrayBuffer().then((a) => resolve(new Uint8Array(a)), reject);
      },
      mime,
      q
    );
  });
}

// src/obsidian/origins.ts
var import_obsidian6 = require("obsidian");
var S3 = null;
async function initOrigins(app, pluginDir) {
  const file = (0, import_obsidian6.normalizePath)(`${pluginDir}/origins.json`);
  S3 = { app, file, map: {} };
  try {
    if (await app.vault.adapter.exists(file)) S3.map = JSON.parse(await app.vault.adapter.read(file));
  } catch (err) {
    console.warn("[gogoga-image] origins unavailable", err);
  }
}
function stopOrigins() {
  S3 = null;
}
async function save() {
  if (S3) await S3.app.vault.adapter.write(S3.file, JSON.stringify(S3.map));
}
async function recordOrigin(path, url) {
  if (!S3 || !/^https?:\/\//i.test(url)) return;
  S3.map[path] = url;
  await save();
}
function originOf(linkPath2, file) {
  return S3 ? findOrigin(S3.map, linkPath2, file?.path ?? null) : void 0;
}
async function renameOrigin(old, f) {
  if (!S3 || !(old in S3.map)) return;
  S3.map[f.path] = S3.map[old];
  delete S3.map[old];
  await save();
}
async function pruneOrigins() {
  if (!S3) return 0;
  const { app, map } = S3;
  const dangling = /* @__PURE__ */ new Set();
  for (const links of Object.values(app.metadataCache.unresolvedLinks)) for (const l of Object.keys(links)) dangling.add(l);
  let n = 0;
  for (const path of Object.keys(map)) {
    if (app.vault.getAbstractFileByPath(path) instanceof import_obsidian6.TFile) continue;
    const name = path.slice(path.lastIndexOf("/") + 1);
    const linked = [...dangling].some((l) => l === path || l === name || path.endsWith("/" + l));
    if (linked) continue;
    delete map[path];
    n++;
  }
  if (n) await save();
  return n;
}

// src/obsidian/paste.ts
var IMG_NAME = /\.(png|jpe?g|gif|webp|svg|bmp|avif)$/i;
var MAX_BYTES = 50 * 1024 * 1024;
function extOf(f) {
  const byMime = extOfMime(f.type);
  if (byMime) return byMime;
  const m = IMG_NAME.exec(f.name);
  return m ? m[1].toLowerCase().replace("jpeg", "jpg") : null;
}
async function saveImage(o, raw, rawExt, orig, note, date) {
  const { app } = o;
  const c = o.compress();
  const { bytes, ext } = await maybeCompress(raw, rawExt, c.fmt, c.q);
  const probe = await app.fileManager.getAvailablePathForAttachment(`image.${ext}`, note.path);
  const folder = folderOf(probe);
  await ensureFolder(app, folder);
  const at = (b) => folder ? `${folder}/${b}.${ext}` : `${b}.${ext}`;
  const base = pickName(o.template(), { note: note.basename, date, orig: orig || "image", bytes }, (b) => !!app.vault.getAbstractFileByPath(at(b)));
  return app.vault.createBinary(at(base), toBuffer(bytes));
}
function onPasteOrDrop(o, evt, dt, editor, info) {
  if (handleFiles(o, evt, dt, editor, info)) return;
  if (evt instanceof ClipboardEvent && !evt.defaultPrevented && dt && info.file && o.localize()) watchPastedText(o, dt, editor, info.file);
}
function handleFiles(o, evt, dt, editor, info) {
  if (!o.enabled() || evt.defaultPrevented || !dt) return false;
  const note = info.file;
  if (!note) return false;
  const files = Array.from(dt.files);
  if (files.length === 0 || files.some((f) => !extOf(f))) return false;
  evt.preventDefault();
  if (evt instanceof DragEvent) {
    const cm = editor.cm;
    const pos = cm?.posAtCoords({ x: evt.clientX, y: evt.clientY });
    if (cm && pos !== null && pos !== void 0) {
      const line = cm.state.doc.lineAt(pos);
      const box = cm.coordsAtPos(line.from);
      const upper = box ? evt.clientY < (box.top + box.bottom) / 2 && line.text.trim() !== "" : false;
      editor.setCursor(editor.offsetToPos(upper ? line.from : line.to));
    }
  }
  void saveAll(o, files, editor, note);
  return true;
}
async function saveAll(o, files, editor, note) {
  const { app } = o;
  const links = [];
  const date = /* @__PURE__ */ new Date();
  for (const f of files) {
    try {
      const file = await saveImage(o, new Uint8Array(await f.arrayBuffer()), extOf(f), f.name.replace(/\.[^.]+$/, ""), note, date);
      links.push("!" + app.fileManager.generateMarkdownLink(file, note.path));
    } catch (err) {
      console.error("[gogoga-image] paste failed", err);
      new import_obsidian7.Notice(t.pasteFailed + String(err?.message ?? err));
    }
  }
  if (links.length === 0) return;
  const from = editor.getCursor("from");
  const to = editor.getCursor("to");
  const before = editor.getLine(from.line).slice(0, from.ch);
  const after = editor.getLine(to.line).slice(to.ch);
  const text = (before.trim() ? "\n" : "") + links.join("\n") + (after.trim() ? "\n" : "");
  editor.replaceSelection(text);
}
function watchPastedText(o, dt, editor, note) {
  const html = dt.getData("text/html");
  const plain = dt.getData("text/plain");
  if (!/<img\b/i.test(html) && !/!\[[^\]\n]*\]\(\s*<?(https?:|data:image\/)/i.test(plain)) return;
  const start = editor.posToOffset(editor.getCursor("from"));
  const tail = editor.getValue().length - editor.posToOffset(editor.getCursor("to"));
  let tries = 0;
  const look = () => {
    const end = editor.getValue().length - tail;
    const found = end > start ? findRemote(editor.getValue(), start, end) : [];
    if (found.length) void localize(o, note, found.map((r) => r.url));
    else if (++tries < 10) window.setTimeout(look, 100);
  };
  window.setTimeout(look, 50);
}
async function localizeNote(o, note) {
  const text = await o.app.vault.cachedRead(note);
  const view = o.app.workspace.getActiveViewOfType(import_obsidian7.MarkdownView);
  const cur = view?.file === note ? view.editor.getValue() : text;
  const urls = [...new Set(findRemote(cur).map((r) => r.url))];
  if (urls.length === 0) {
    new import_obsidian7.Notice(t.localizeNone);
    return;
  }
  await localize(o, note, urls);
}
async function download(url) {
  let bytes;
  if (/^data:/i.test(url)) bytes = decodeDataUrl(url);
  else {
    const r = await (0, import_obsidian7.requestUrl)({ url, method: "GET", throw: false });
    if (r.status < 200 || r.status >= 300) throw new Error(`HTTP ${r.status}`);
    bytes = new Uint8Array(r.arrayBuffer);
  }
  if (!bytes || bytes.byteLength === 0) throw new Error("empty");
  if (bytes.byteLength > MAX_BYTES) throw new Error("too large");
  const ext = sniffExt(bytes);
  if (!ext) throw new Error("not an image");
  return { bytes, ext };
}
async function localize(o, note, urls) {
  const { app } = o;
  const date = /* @__PURE__ */ new Date();
  const done = /* @__PURE__ */ new Map();
  const failed = [];
  const progress = urls.length > 2 ? new import_obsidian7.Notice(t.localizing(urls.length), 0) : null;
  for (const url of urls) {
    try {
      const { bytes, ext } = await download(url);
      const f = await saveImage(o, bytes, ext, nameFromUrl(url), note, date);
      done.set(url, f);
      await recordOrigin(f.path, url);
    } catch (err) {
      console.warn("[gogoga-image] localize failed", url, err);
      failed.push(url);
    }
  }
  progress?.hide();
  if (done.size) await replaceLinks(app, note, done);
  if (failed.length) {
    const short = failed.map((u) => u.startsWith("data:") ? "data:image\u2026" : u.length > 80 ? u.slice(0, 77) + "\u2026" : u);
    new import_obsidian7.Notice(`${t.localizeFailed(failed.length)}
${short.join("\n")}`, 12e3);
  } else if (urls.length > 2) new import_obsidian7.Notice(t.localizeDone(done.size));
  return { ok: done.size, failed };
}
async function replaceLinks(app, note, done) {
  const link = (r) => {
    const f = done.get(r.url);
    if (!f) return null;
    return "!" + app.fileManager.generateMarkdownLink(f, note.path, void 0, localAlias(r.alt));
  };
  let editor = null;
  app.workspace.iterateAllLeaves((l) => {
    if (!editor && l.view instanceof import_obsidian7.MarkdownView && l.view.file === note) editor = l.view.editor;
  });
  if (editor) {
    const ed = editor;
    const changes = findRemote(ed.getValue()).map((r) => ({ r, text: link(r) })).filter((x) => x.text !== null).map(({ r, text }) => ({ from: ed.offsetToPos(r.from), to: ed.offsetToPos(r.to), text }));
    if (changes.length) ed.transaction({ changes });
    return;
  }
  await app.vault.process(note, (text) => {
    let out = "";
    let at = 0;
    for (const r of findRemote(text)) {
      const s = link(r);
      if (s === null) continue;
      out += text.slice(at, r.from) + s;
      at = r.to;
    }
    return out + text.slice(at);
  });
}

// src/obsidian/cleanup.ts
var import_obsidian8 = require("obsidian");

// src/core/png-meta.ts
var SIG = [137, 80, 78, 71, 13, 10, 26, 10];
var table = null;
function crc32(data, start = 0, end = data.length) {
  if (!table) {
    table = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c2 = n;
      for (let k = 0; k < 8; k++) c2 = c2 & 1 ? 3988292384 ^ c2 >>> 1 : c2 >>> 1;
      table[n] = c2 >>> 0;
    }
  }
  let c = 4294967295;
  for (let i = start; i < end; i++) c = table[(c ^ data[i]) & 255] ^ c >>> 8;
  return (c ^ 4294967295) >>> 0;
}
function isPng(b) {
  return b.length > 8 && SIG.every((v, i) => b[i] === v);
}
function chunks(b) {
  const out = [];
  const dv = new DataView(b.buffer, b.byteOffset, b.byteLength);
  let p = 8;
  while (p + 12 <= b.length) {
    const len = dv.getUint32(p);
    const type = String.fromCharCode(b[p + 4], b[p + 5], b[p + 6], b[p + 7]);
    const end = p + 12 + len;
    if (end > b.length) break;
    out.push({ type, start: p, data: p + 8, end });
    p = end;
    if (type === "IEND") break;
  }
  return out;
}
var enc = new TextEncoder();
var dec = new TextDecoder();
function readPngText(b, key) {
  if (!isPng(b)) return null;
  for (const c of chunks(b)) {
    if (c.type !== "iTXt" && c.type !== "tEXt") continue;
    const body = b.subarray(c.data, c.end - 4);
    const z = body.indexOf(0);
    if (z < 0 || dec.decode(body.subarray(0, z)) !== key) continue;
    if (c.type === "tEXt") return dec.decode(body.subarray(z + 1));
    if (body[z + 1] !== 0) return null;
    let q = body.indexOf(0, z + 3);
    if (q < 0) return null;
    q = body.indexOf(0, q + 1);
    if (q < 0) return null;
    return dec.decode(body.subarray(q + 1));
  }
  return null;
}
function writePngText(b, key, text) {
  if (!isPng(b)) return b;
  const cs = chunks(b);
  const iend = cs.find((c) => c.type === "IEND");
  if (!iend) return b;
  const kept = cs.filter((c) => {
    if (c.type === "IEND") return false;
    if (c.type !== "iTXt" && c.type !== "tEXt") return true;
    const body = b.subarray(c.data, c.end - 4);
    const z = body.indexOf(0);
    return !(z >= 0 && dec.decode(body.subarray(0, z)) === key);
  });
  const k = enc.encode(key);
  const t2 = enc.encode(text);
  const data = new Uint8Array(k.length + 5 + t2.length);
  data.set(k, 0);
  data.set([0, 0, 0, 0, 0], k.length);
  data.set(t2, k.length + 5);
  const chunk = new Uint8Array(12 + data.length);
  const dv = new DataView(chunk.buffer);
  dv.setUint32(0, data.length);
  chunk.set(enc.encode("iTXt"), 4);
  chunk.set(data, 8);
  dv.setUint32(8 + data.length, crc32(chunk, 4, 8 + data.length));
  const parts = [b.subarray(0, 8), ...kept.map((c) => b.subarray(c.start, c.end)), chunk, b.subarray(iend.start, iend.end)];
  const out = new Uint8Array(parts.reduce((s, p) => s + p.length, 0));
  let o = 0;
  for (const p of parts) {
    out.set(p, o);
    o += p.length;
  }
  return out;
}

// src/core/shapes.ts
var META_KEY = "gogoga-image";
function parseAnnot(s) {
  if (!s) return null;
  try {
    const d = JSON.parse(s);
    if (d && d.v === 1 && typeof d.src === "string" && Array.isArray(d.shapes)) return d;
  } catch {
  }
  return null;
}
function lineWidths(W, H) {
  const base = Math.max(2, Math.round(Math.min(W, H) / 300));
  return [base, base * 2, base * 3];
}
function mosaicCell(W, H) {
  return Math.max(6, Math.round(Math.max(W, H) / 80));
}
function normRect(r) {
  return { ...r, x: Math.min(r.x, r.x + r.w), y: Math.min(r.y, r.y + r.h), w: Math.abs(r.w), h: Math.abs(r.h) };
}
function bbox(s, measure) {
  switch (s.t) {
    case "rect":
    case "mosaic":
      return normRect(s);
    case "arrow":
      return { x: Math.min(s.a.x, s.b.x), y: Math.min(s.a.y, s.b.y), w: Math.abs(s.a.x - s.b.x), h: Math.abs(s.a.y - s.b.y) };
    case "pen": {
      const xs = s.pts.map((p) => p.x);
      const ys = s.pts.map((p) => p.y);
      const x = Math.min(...xs);
      const y = Math.min(...ys);
      return { x, y, w: Math.max(...xs) - x, h: Math.max(...ys) - y };
    }
    case "text": {
      const m = measure ? measure(s) : { w: s.s.length * s.fs * 0.6, h: s.fs * 1.3 * s.s.split("\n").length };
      return { x: s.x, y: s.y, w: m.w, h: m.h };
    }
  }
}
function distSeg(p, a, b) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const l = dx * dx + dy * dy;
  const t2 = l ? Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / l)) : 0;
  return Math.hypot(p.x - (a.x + t2 * dx), p.y - (a.y + t2 * dy));
}
function hitTest(shapes, p, tol, measure) {
  for (let i = shapes.length - 1; i >= 0; i--) {
    const s = shapes[i];
    if (s.t === "rect") {
      const r = normRect(s);
      const inX = p.x >= r.x - tol && p.x <= r.x + r.w + tol;
      const inY = p.y >= r.y - tol && p.y <= r.y + r.h + tol;
      const nearEdge = Math.abs(p.x - r.x) <= tol || Math.abs(p.x - r.x - r.w) <= tol || Math.abs(p.y - r.y) <= tol || Math.abs(p.y - r.y - r.h) <= tol;
      if (inX && inY && nearEdge) return i;
    } else if (s.t === "arrow") {
      if (distSeg(p, s.a, s.b) <= tol + s.lw) return i;
    } else if (s.t === "pen") {
      for (let k = 1; k < s.pts.length; k++) if (distSeg(p, s.pts[k - 1], s.pts[k]) <= tol + s.lw) return i;
      if (s.pts.length === 1 && Math.hypot(p.x - s.pts[0].x, p.y - s.pts[0].y) <= tol + s.lw) return i;
    } else {
      const b = bbox(s, measure);
      if (p.x >= b.x - tol && p.x <= b.x + b.w + tol && p.y >= b.y - tol && p.y <= b.y + b.h + tol) return i;
    }
  }
  return -1;
}
function translate(s, dx, dy) {
  switch (s.t) {
    case "rect":
    case "mosaic":
    case "text":
      return { ...s, x: s.x + dx, y: s.y + dy };
    case "arrow":
      return { ...s, a: { x: s.a.x + dx, y: s.a.y + dy }, b: { x: s.b.x + dx, y: s.b.y + dy } };
    case "pen":
      return { ...s, pts: s.pts.map((p) => ({ x: p.x + dx, y: p.y + dy })) };
  }
}
function addPoint(pts, p, min) {
  const last = pts[pts.length - 1];
  if (last && Math.hypot(p.x - last.x, p.y - last.y) < min) return pts;
  return [...pts, p];
}
var TEXT_FONT = (fs) => `600 ${fs}px -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", "Segoe UI", sans-serif`;
function drawShape(ctx, s, base, W, H) {
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  if (s.t === "rect") {
    const r = normRect(s);
    ctx.strokeStyle = s.c;
    ctx.lineWidth = s.lw;
    ctx.strokeRect(r.x, r.y, r.w, r.h);
  } else if (s.t === "arrow") {
    ctx.strokeStyle = s.c;
    ctx.fillStyle = s.c;
    ctx.lineWidth = s.lw;
    const ang = Math.atan2(s.b.y - s.a.y, s.b.x - s.a.x);
    const head = Math.max(10, s.lw * 4.5);
    const len = Math.hypot(s.b.x - s.a.x, s.b.y - s.a.y);
    const back = Math.min(head * 0.8, len);
    ctx.beginPath();
    ctx.moveTo(s.a.x, s.a.y);
    ctx.lineTo(s.b.x - Math.cos(ang) * back, s.b.y - Math.sin(ang) * back);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(s.b.x, s.b.y);
    ctx.lineTo(s.b.x - head * Math.cos(ang - 0.45), s.b.y - head * Math.sin(ang - 0.45));
    ctx.lineTo(s.b.x - head * Math.cos(ang + 0.45), s.b.y - head * Math.sin(ang + 0.45));
    ctx.closePath();
    ctx.fill();
  } else if (s.t === "pen") {
    ctx.strokeStyle = s.c;
    ctx.lineWidth = s.lw;
    ctx.beginPath();
    s.pts.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y));
    if (s.pts.length === 1) ctx.lineTo(s.pts[0].x + 0.01, s.pts[0].y);
    ctx.stroke();
  } else if (s.t === "text") {
    ctx.font = TEXT_FONT(s.fs);
    ctx.textBaseline = "top";
    ctx.fillStyle = s.c;
    ctx.lineWidth = Math.max(2, s.fs / 8);
    ctx.strokeStyle = isLight(s.c) ? "rgba(0,0,0,0.55)" : "rgba(255,255,255,0.85)";
    s.s.split("\n").forEach((line, i) => {
      ctx.strokeText(line, s.x, s.y + i * s.fs * 1.3);
      ctx.fillText(line, s.x, s.y + i * s.fs * 1.3);
    });
  } else {
    const r = normRect(s);
    const x = Math.max(0, Math.floor(r.x));
    const y = Math.max(0, Math.floor(r.y));
    const w = Math.min(W - x, Math.ceil(r.w));
    const h = Math.min(H - y, Math.ceil(r.h));
    if (w > 0 && h > 0) {
      const sw = Math.max(1, Math.ceil(w / s.cell));
      const sh = Math.max(1, Math.ceil(h / s.cell));
      const small = ctx.canvas.ownerDocument.createElement("canvas");
      small.width = sw;
      small.height = sh;
      const sc = small.getContext("2d");
      if (sc) {
        sc.imageSmoothingEnabled = true;
        sc.drawImage(base, x, y, w, h, 0, 0, sw, sh);
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(small, 0, 0, sw, sh, x, y, sw * s.cell, sh * s.cell);
      }
    }
  }
  ctx.restore();
}
function drawAll(ctx, shapes, base, W, H) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, W, H);
  ctx.clip();
  ctx.drawImage(base, 0, 0, W, H);
  for (const s of shapes) if (s.t === "mosaic") drawShape(ctx, s, base, W, H);
  for (const s of shapes) if (s.t !== "mosaic") drawShape(ctx, s, base, W, H);
  ctx.restore();
}
function isLight(c) {
  const m = /^#([0-9a-f]{6})$/i.exec(c);
  if (!m) return false;
  const n = parseInt(m[1], 16);
  const r = n >> 16 & 255;
  const g = n >> 8 & 255;
  const b = n & 255;
  return 0.299 * r + 0.587 * g + 0.114 * b > 170;
}
var COLORS = ["#e5373b", "#f5a524", "#f5d90a", "#2fb45a", "#2f80ed", "#1f1f1f", "#ffffff"];

// src/obsidian/cleanup.ts
var IMAGE_EXT = /* @__PURE__ */ new Set(["png", "jpg", "jpeg", "gif", "webp", "svg", "bmp", "avif"]);
var TEXT_EXT = /* @__PURE__ */ new Set(["md", "canvas", "base", "excalidraw", "html", "txt"]);
async function findUnused(app) {
  const files = app.vault.getFiles();
  const used = /* @__PURE__ */ new Set();
  for (const targets of Object.values(app.metadataCache.resolvedLinks)) for (const p of Object.keys(targets)) used.add(p);
  let cand = files.filter((f) => IMAGE_EXT.has(f.extension.toLowerCase()) && !used.has(f.path));
  if (cand.length === 0) return [];
  for (const f of files) {
    if (!TEXT_EXT.has(f.extension.toLowerCase())) continue;
    const text = await app.vault.cachedRead(f);
    cand = cand.filter((c) => !mentions(text, c.path));
    if (cand.length === 0) return [];
  }
  const pngs = files.filter((f) => f.extension.toLowerCase() === "png");
  const keep = /* @__PURE__ */ new Set();
  for (const c of cand) {
    for (const p of pngs) {
      if (p === c || !p.basename.startsWith(c.basename + "-")) continue;
      try {
        const d = parseAnnot(readPngText(new Uint8Array(await app.vault.readBinary(p)), META_KEY));
        if (d?.src === c.path) keep.add(c.path);
      } catch {
      }
    }
  }
  return cand.filter((c) => !keep.has(c.path)).sort((a, b) => a.path.localeCompare(b.path));
}
function fmtSize(n) {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(0)} KB`;
  return `${(n / 1024 / 1024).toFixed(1)} MB`;
}
var CleanupModal = class extends import_obsidian8.Modal {
  constructor(app) {
    super(app);
    this.files = [];
    this.picked = /* @__PURE__ */ new Set();
    this.busy = false;
  }
  onOpen() {
    this.modalEl.addClass("ggi-cleanup");
    this.titleEl.setText(t.cleanupTitle);
    this.contentEl.createDiv({ cls: "ggi-cl-status", text: t.cleanupScanning });
    void findUnused(this.app).then((fs) => {
      this.files = fs;
      this.picked = new Set(fs.map((f) => f.path));
      this.render();
    });
  }
  onClose() {
    this.contentEl.empty();
  }
  /** 测试用 */
  state() {
    return { files: this.files.map((f) => f.path), picked: [...this.picked] };
  }
  permanent() {
    return this.app.vault.getConfig("trashOption") === "none";
  }
  render() {
    const c = this.contentEl;
    c.empty();
    if (this.files.length === 0) {
      c.createDiv({ cls: "ggi-cl-status", text: t.cleanupNone });
      new import_obsidian8.Setting(c).addButton((b) => b.setButtonText(t.close).onClick(() => this.close()));
      return;
    }
    const total = this.files.reduce((s, f) => s + f.stat.size, 0);
    const head = c.createDiv({ cls: "ggi-cl-head" });
    head.createDiv({ cls: "ggi-cl-status", text: t.cleanupFound(this.files.length, fmtSize(total)) });
    const all = head.createEl("label", { cls: "ggi-cl-all" });
    const allBox = all.createEl("input", { attr: { type: "checkbox" } });
    all.appendText(t.cleanupAll);
    const list = c.createDiv({ cls: "ggi-cl-list" });
    const boxes = [];
    const go = c.createDiv({ cls: "ggi-cl-foot" });
    go.createDiv({ cls: "ggi-cl-hint", text: this.permanent() ? t.cleanupPermanentHint : t.cleanupTrashHint });
    const cancel = go.createEl("button", { text: t.cancel, attr: { type: "button" } });
    cancel.addEventListener("click", () => this.close());
    const btn = go.createEl("button", { cls: "mod-warning ggi-cl-go", attr: { type: "button" } });
    const sync = () => {
      const n = this.picked.size;
      btn.setText(this.permanent() ? t.cleanupDelete(n) : t.cleanupTrash(n));
      btn.disabled = n === 0;
      allBox.checked = n === this.files.length;
      allBox.indeterminate = n > 0 && n < this.files.length;
    };
    allBox.addEventListener("change", () => {
      this.picked = allBox.checked ? new Set(this.files.map((f) => f.path)) : /* @__PURE__ */ new Set();
      boxes.forEach((b) => b.checked = allBox.checked);
      sync();
    });
    for (const f of this.files) {
      const row = list.createEl("label", { cls: "ggi-cl-row" });
      const box = row.createEl("input", { attr: { type: "checkbox", "data-path": f.path } });
      box.checked = this.picked.has(f.path);
      boxes.push(box);
      box.addEventListener("change", () => {
        if (box.checked) this.picked.add(f.path);
        else this.picked.delete(f.path);
        sync();
      });
      row.createEl("img", { cls: "ggi-cl-thumb", attr: { src: this.app.vault.getResourcePath(f), loading: "lazy", alt: "" } });
      const info = row.createDiv({ cls: "ggi-cl-info" });
      const name = info.createEl("a", { cls: "ggi-cl-name", text: f.name, attr: { href: "#" } });
      name.addEventListener("click", (e) => {
        e.preventDefault();
        void this.app.workspace.getLeaf("tab").openFile(f);
      });
      info.createDiv({ cls: "ggi-cl-path", text: `${f.parent?.path && f.parent.path !== "/" ? f.parent.path + " \xB7 " : ""}${fmtSize(f.stat.size)}` });
    }
    btn.addEventListener("click", () => void this.trash());
    sync();
  }
  async trash() {
    if (this.busy) return;
    this.busy = true;
    let n = 0;
    for (const f of this.files) {
      if (!this.picked.has(f.path)) continue;
      try {
        await this.app.fileManager.trashFile(f);
        n++;
      } catch (err) {
        console.error("[gogoga-image] trash failed", f.path, err);
      }
    }
    new import_obsidian8.Notice(this.permanent() ? t.cleanupDeleted(n) : t.cleanupTrashed(n));
    this.close();
  }
};

// src/obsidian/backups.ts
var import_obsidian9 = require("obsidian");

// src/core/backup-policy.ts
var KEEP_DAYS = 30;
var KEEP_BYTES = 200 * 1024 * 1024;
function expired(entries, now, alive, maxDays = KEEP_DAYS, maxBytes = KEEP_BYTES) {
  const drop = /* @__PURE__ */ new Set();
  for (const e of entries) if (now - e.at > maxDays * 864e5 || !alive(e.path)) drop.add(e);
  let total = entries.filter((e) => !drop.has(e)).reduce((s, e) => s + e.size, 0);
  for (const e of [...entries].filter((x) => !drop.has(x)).sort((a, b) => a.at - b.at)) {
    if (total <= maxBytes) break;
    drop.add(e);
    total -= e.size;
  }
  return entries.filter((e) => drop.has(e));
}

// src/obsidian/backups.ts
var S4 = null;
var indexPath = () => `${S4.dir}/index.json`;
async function initBackups(app, pluginDir) {
  const dir = (0, import_obsidian9.normalizePath)(`${pluginDir}/cache/backups`);
  S4 = { app, dir, index: {} };
  const a = app.vault.adapter;
  try {
    if (!await a.exists(dir)) await a.mkdir(dir);
    if (await a.exists(`${dir}/index.json`)) S4.index = JSON.parse(await a.read(`${dir}/index.json`));
  } catch (err) {
    console.warn("[gogoga-image] backups unavailable", err);
  }
}
function stopBackups() {
  S4 = null;
}
async function saveIndex() {
  if (S4) await S4.app.vault.adapter.write(indexPath(), JSON.stringify(S4.index));
}
function hasBackup(f) {
  return !!f && !!S4?.index[f.path];
}
async function putBackup(f, bytes) {
  if (!S4) return;
  const s = S4;
  const old = s.index[f.path];
  const file = `${md5(new TextEncoder().encode(f.path)).slice(0, 16)}-${Date.now()}.${f.extension}`;
  await s.app.vault.adapter.writeBinary(`${s.dir}/${file}`, bytes);
  s.index[f.path] = { path: f.path, file, at: Date.now(), size: bytes.byteLength };
  await saveIndex();
  if (old) await s.app.vault.adapter.remove(`${s.dir}/${old.file}`).catch(() => void 0);
}
async function restoreBackup(f) {
  const e = S4?.index[f.path];
  if (!S4 || !e) return false;
  const s = S4;
  const prev = await s.app.vault.adapter.readBinary(`${s.dir}/${e.file}`);
  const cur = await s.app.vault.readBinary(f);
  await putBackup(f, cur);
  await s.app.vault.modifyBinary(f, prev);
  return true;
}
async function renameBackup(oldPath, f) {
  if (!S4?.index[oldPath]) return;
  S4.index[f.path] = { ...S4.index[oldPath], path: f.path };
  delete S4.index[oldPath];
  await saveIndex();
}
async function pruneBackups(all = false) {
  if (!S4) return 0;
  const s = S4;
  const entries = Object.values(s.index);
  const drop = all ? entries : expired(entries, Date.now(), (p) => s.app.vault.getAbstractFileByPath(p) instanceof import_obsidian9.TFile);
  for (const e of drop) {
    await s.app.vault.adapter.remove(`${s.dir}/${e.file}`).catch(() => void 0);
    delete s.index[e.path];
  }
  if (drop.length) await saveIndex();
  try {
    const known = new Set(Object.values(s.index).map((e) => e.file));
    for (const p of (await s.app.vault.adapter.list(s.dir)).files) {
      const name = p.slice(p.lastIndexOf("/") + 1);
      if (name !== "index.json" && !known.has(name)) await s.app.vault.adapter.remove(p);
    }
  } catch {
  }
  return drop.length;
}
function backupUsage() {
  const es = S4 ? Object.values(S4.index) : [];
  return { n: es.length, bytes: es.reduce((s, e) => s + e.size, 0) };
}

// src/obsidian/conflicts.ts
var import_obsidian10 = require("obsidian");
var PASTE = [
  "obsidian-paste-image-rename",
  "paste-image-rename-convert",
  "image-converter",
  "obsidian-paste-png-to-jpeg",
  "hash-pasted-image",
  "image-classify-paste",
  "obsidian-custom-attachment-location",
  "obsidian-image-auto-upload-plugin",
  "obsidian-local-images-plus",
  "attachment-management",
  "unique-attachments"
];
var LAYOUT = ["image-captions", "obsidian-image-layouts", "md-image-caption", "oz-image-plugin", "awesome-image", "mousewheel-image-zoom", "image-converter", "obsidian-image-toolkit"];
function findConflicts(app) {
  const p = app.plugins;
  const on = (ids) => ids.filter((id) => p.enabledPlugins.has(id)).map((id) => ({ id, name: p.manifests[id]?.name ?? id }));
  return { paste: on(PASTE), layout: on(LAYOUT) };
}
function openCommunityPlugins(app) {
  const s = app.setting;
  s?.open();
  s?.openTabById("community-plugins");
}
function describe(el, f) {
  const item = (list, why) => {
    if (!list.length) return;
    const p = el.createEl("p");
    p.createEl("strong", { text: list.map((x) => x.name).join("\u3001") });
    p.appendText(" " + why);
  };
  item(f.paste, t.conflictPaste);
  item(f.layout.filter((x) => !f.paste.some((y) => y.id === x.id)), t.conflictLayout);
}
function noticeConflicts(app, ignored, onIgnore) {
  const f = findConflicts(app);
  const all = [...f.paste, ...f.layout].map((x) => x.id);
  if (all.every((id) => ignored.includes(id))) return null;
  const frag = createFragment((d) => {
    const box = d.createDiv({ cls: "ggi-conflict" });
    box.createEl("strong", { cls: "ggi-conflict-title", text: t.conflictTitle });
    describe(box, f);
    box.createEl("p", { text: t.conflictAdvice });
    const row = box.createDiv({ cls: "ggi-conflict-btns" });
    const open = row.createEl("button", { cls: "mod-cta", text: t.conflictOpen });
    const ignore = row.createEl("button", { text: t.conflictIgnore });
    open.addEventListener("click", (e) => {
      e.stopPropagation();
      openCommunityPlugins(app);
      notice.hide();
    });
    ignore.addEventListener("click", (e) => {
      e.stopPropagation();
      onIgnore(Array.from(/* @__PURE__ */ new Set([...ignored, ...all])));
      notice.hide();
    });
  });
  const notice = new import_obsidian10.Notice(frag, 0);
  return notice;
}

// src/obsidian/widget.ts
var import_obsidian13 = require("obsidian");

// src/core/image-viewer.ts
var FILL = 0.92;
var LONG_RATIO = 2.5;
var READABLE = 480;
var OPEN_GUARD = 400;
function fitScale(s) {
  return Math.min(1, s.vw * FILL / s.iw, s.vh * FILL / s.ih);
}
function clampView(v, s) {
  const axis = (pos, size, win) => {
    const edge = win * (1 - FILL) / 2;
    return size <= win * FILL ? (win - size) / 2 : Math.min(edge, Math.max(win - edge - size, pos));
  };
  return { k: v.k, x: axis(v.x, s.iw * v.k, s.vw), y: axis(v.y, s.ih * v.k, s.vh) };
}
function initialView(s) {
  const fit = fitScale(s);
  const tall = s.ih >= s.iw;
  const short = tall ? s.iw : s.ih;
  const long = tall ? s.ih : s.iw;
  const room = (tall ? s.vw : s.vh) * FILL;
  const readable = Math.min(short, READABLE, room);
  if (long / short < LONG_RATIO || short * fit >= readable * 0.6) return clampView({ x: 0, y: 0, k: fit }, s);
  return clampView({ x: s.vw, y: s.vh, k: Math.min(1, room / short) }, s);
}
function zoomView(v, s, factor, px, py) {
  const fit = fitScale(s);
  const k = Math.min(Math.max(4, fit * 8), Math.max(fit, v.k * factor));
  const f = k / v.k;
  return clampView({ k, x: px - (px - v.x) * f, y: py - (py - v.y) * f }, s);
}
function toggleView(v, s, px, py) {
  const fit = fitScale(s);
  const target = fit < 0.999 ? 1 : 2;
  return zoomView(v, s, (Math.abs(v.k - target) < 1e-3 ? fit : target) / v.k, px, py);
}
function wheelFactor(deltaY, deltaMode, ctrl) {
  const px = deltaMode === 1 ? deltaY * 33 : deltaMode === 2 ? deltaY * 100 : deltaY;
  const pinch = ctrl && Math.abs(px) < 40;
  return Math.exp(-Math.min(100, Math.max(-100, px)) * (pinch ? 0.01 : 18e-4));
}
function openImageViewer(img, cls, closeLabel, onClose) {
  const doc = img.ownerDocument;
  const win = doc.defaultView;
  const box = doc.body.appendChild(doc.createElement("div"));
  box.className = cls;
  box.dataset.ignoreSwipe = "true";
  const big = box.appendChild(doc.createElement("img"));
  big.alt = img.alt;
  big.draggable = false;
  const x = box.appendChild(doc.createElement("button"));
  x.type = "button";
  x.className = `${cls}-close`;
  x.textContent = "\xD7";
  x.setAttribute("aria-label", closeLabel);
  let view = null;
  let closed = false;
  const opened = win.performance.now();
  const points = /* @__PURE__ */ new Map();
  let moved = false;
  let start = { x: 0, y: 0 };
  let lastTap = { t: -Infinity, x: 0, y: 0 };
  const size = () => ({ iw: big.naturalWidth, ih: big.naturalHeight, vw: box.clientWidth || win.innerWidth, vh: box.clientHeight || win.innerHeight });
  const show = (v) => {
    view = v;
    const s = size();
    for (const [name, n] of [["--iv-x", v.x], ["--iv-y", v.y], ["--iv-w", s.iw * v.k], ["--iv-h", s.ih * v.k]]) box.style.setProperty(name, `${n}px`);
    box.classList.toggle("is-pannable", s.iw * v.k > s.vw * FILL + 1 || s.ih * v.k > s.vh * FILL + 1);
  };
  const ready = () => {
    if (closed || view || !big.naturalWidth || !big.naturalHeight) return;
    box.classList.add("is-ready");
    show(initialView(size()));
  };
  const close = () => {
    if (closed) return;
    closed = true;
    box.remove();
    doc.removeEventListener("keydown", onKey, true);
    win.removeEventListener("resize", onResize);
    onClose?.();
  };
  const onKey = (ev) => {
    if (ev.key !== "Escape") return;
    ev.preventDefault();
    ev.stopPropagation();
    close();
  };
  const onResize = () => {
    if (!view) return;
    const s = size();
    show(clampView({ ...view, k: Math.max(fitScale(s), view.k) }, s));
  };
  box.addEventListener(
    "wheel",
    (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      if (view) show(zoomView(view, size(), wheelFactor(ev.deltaY, ev.deltaMode, ev.ctrlKey), ev.clientX, ev.clientY));
    },
    { passive: false }
  );
  box.addEventListener("pointerdown", (ev) => {
    ev.stopPropagation();
    if (ev.button !== 0) return;
    if (x.contains(ev.target)) return;
    if (ev.isPrimary) {
      points.clear();
      moved = false;
      start = { x: ev.clientX, y: ev.clientY };
    } else moved = true;
    points.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
    box.setPointerCapture(ev.pointerId);
  });
  box.addEventListener("pointermove", (ev) => {
    ev.stopPropagation();
    const p = points.get(ev.pointerId);
    if (!p) return;
    const before = [...points.values()].map((q) => ({ ...q }));
    p.x = ev.clientX;
    p.y = ev.clientY;
    const after = [...points.values()];
    if (after.length >= 2) {
      const [a, b] = before;
      const [c, d] = after;
      const from = Math.hypot(a.x - b.x, a.y - b.y);
      const to = Math.hypot(c.x - d.x, c.y - d.y);
      if (!view || !from || !to) return;
      const mx = (c.x + d.x) / 2;
      const my = (c.y + d.y) / 2;
      const s = size();
      const z = zoomView(view, s, to / from, mx, my);
      show(clampView({ ...z, x: z.x + mx - (a.x + b.x) / 2, y: z.y + my - (a.y + b.y) / 2 }, s));
      return;
    }
    if (!moved) {
      if (Math.hypot(ev.clientX - start.x, ev.clientY - start.y) < (ev.pointerType === "mouse" ? 4 : 10)) {
        p.x = before[0].x;
        p.y = before[0].y;
        return;
      }
      moved = true;
      box.classList.add("is-dragging");
    }
    if (view) show(clampView({ ...view, x: view.x + p.x - before[0].x, y: view.y + p.y - before[0].y }, size()));
  });
  const up = (ev) => {
    ev.stopPropagation();
    points.delete(ev.pointerId);
    if (!points.size) box.classList.remove("is-dragging");
  };
  box.addEventListener("pointerup", up);
  box.addEventListener("pointercancel", (ev) => {
    moved = true;
    up(ev);
  });
  box.addEventListener("click", (ev) => {
    ev.stopPropagation();
    const now = win.performance.now();
    if (now - opened < OPEN_GUARD) return;
    if (x.contains(ev.target)) {
      close();
      return;
    }
    if (moved) return;
    const r = big.getBoundingClientRect();
    if (ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom) {
      close();
      return;
    }
    if (now - lastTap.t < 350 && Math.hypot(ev.clientX - lastTap.x, ev.clientY - lastTap.y) < 30) {
      lastTap.t = -Infinity;
      if (view) show(toggleView(view, size(), ev.clientX, ev.clientY));
    } else lastTap = { t: now, x: ev.clientX, y: ev.clientY };
  });
  box.addEventListener("dblclick", (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
  });
  doc.addEventListener("keydown", onKey, true);
  win.addEventListener("resize", onResize);
  big.addEventListener("load", ready);
  big.src = img.dataset.full || img.currentSrc || img.src;
  if (big.complete) ready();
  return { el: box, close };
}

// src/obsidian/annotate-modal.ts
var import_obsidian11 = require("obsidian");

// src/obsidian/palette.ts
var PALETTE_GRID = [
  ["#fde2e2", "#f9b4b4", "#f07070", "#e03e3e", "#b42b2b", "#7a1d1d"],
  ["#ffe8cc", "#ffc78a", "#ff9f43", "#f08c00", "#c06a00", "#7f4700"],
  ["#fff3bf", "#ffe066", "#ffd43b", "#fab005", "#c99400", "#806000"],
  ["#d3f9d8", "#8ce99a", "#51cf66", "#27ae60", "#1e7d45", "#12502c"],
  ["#c3fae8", "#63e6be", "#20c997", "#0ca678", "#087f5b", "#054c37"],
  ["#d0ebff", "#74c0fc", "#339af0", "#2f80ed", "#1864ab", "#0b3d6e"],
  ["#e5dbff", "#b197fc", "#845ef7", "#7048e8", "#5235b5", "#33206f"],
  ["#ffdeeb", "#faa2c1", "#f06595", "#d6336c", "#a61e4d", "#6b1132"],
  ["#f1f3f5", "#ced4da", "#adb5bd", "#868e96", "#495057", "#212529"],
  ["#ffffff", "#e9ecef", "#9aa0a6", "#5f6368", "#3c4043", "#000000"]
];
var RECENT_MAX = 8;
function pushRecent(list, color) {
  const c = color.toLowerCase();
  return [c, ...list.filter((x) => x.toLowerCase() !== c)].slice(0, RECENT_MAX);
}
function openPalette(host, anchor, o) {
  const doc = host.ownerDocument;
  const root = host.createDiv({ cls: "ggi-palette" });
  root.addEventListener("pointerdown", (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
  });
  root.addEventListener("mousedown", (ev) => ev.preventDefault());
  const preview = createSpan({ cls: "ggi-palette-preview" });
  const hex = createSpan({ cls: "ggi-palette-hex" });
  const show = (c) => {
    preview.style.background = c;
    hex.setText(c);
  };
  const swatch = (parent, c) => {
    const b = parent.createEl("button", { cls: "ggi-palette-swatch", attr: { type: "button", "aria-label": c, "data-color": c } });
    b.style.background = c;
    if (c.toLowerCase() === o.current.toLowerCase()) b.addClass("is-current");
    b.addEventListener("click", (ev) => {
      ev.stopPropagation();
      o.onPick(c);
    });
    b.addEventListener("pointerenter", () => show(c));
  };
  const grid = root.createDiv({ cls: "ggi-palette-grid" });
  for (let r = 0; r < PALETTE_GRID[0].length; r++) for (const col of PALETTE_GRID) swatch(grid, col[r]);
  if (o.recent.length) {
    root.createDiv({ cls: "ggi-palette-title", text: o.text.recent });
    const row = root.createDiv({ cls: "ggi-palette-row" });
    for (const c of o.recent) swatch(row, c);
  }
  const foot = root.createDiv({ cls: "ggi-palette-foot" });
  const cur = foot.createSpan({ cls: "ggi-palette-current" });
  cur.append(preview, hex);
  const custom = foot.createEl("button", { cls: "ggi-palette-custom", text: o.text.custom, attr: { type: "button" } });
  custom.addEventListener("click", (ev) => {
    ev.stopPropagation();
    const input = doc.body.createEl("input", { cls: "ggi-palette-native", attr: { type: "color" } });
    input.value = /^#[0-9a-f]{6}$/i.test(o.current) ? o.current : "#e5373b";
    const done = () => input.remove();
    input.addEventListener("change", () => {
      o.onPick(input.value);
      done();
    });
    input.addEventListener("blur", () => window.setTimeout(done, 1e3));
    input.click();
  });
  show(o.current);
  const hr = host.getBoundingClientRect();
  const ar = anchor.getBoundingClientRect();
  const w = root.offsetWidth;
  const left = Math.max(8, Math.min(ar.left - hr.left, hr.width - w - 8));
  root.setCssProps({ "--ggi-pl-x": `${left}px`, "--ggi-pl-y": `${ar.bottom - hr.top + 6}px` });
  const outside = (ev) => {
    if (root.contains(ev.target) || anchor.contains(ev.target)) return;
    close();
    o.onClose?.();
  };
  doc.addEventListener("pointerdown", outside, true);
  const close = () => {
    doc.removeEventListener("pointerdown", outside, true);
    root.remove();
  };
  return { el: root, close };
}

// src/obsidian/annotate-modal.ts
var TOOLS = [
  ["select", "mouse-pointer-2", () => t.toolSelect, "v"],
  ["rect", "square", () => t.toolRect, "r"],
  ["arrow", "move-up-right", () => t.toolArrow, "a"],
  ["pen", "pen-line", () => t.toolPen, "p"],
  ["text", "type", () => t.toolText, "t"],
  ["mosaic", "grid-3x3|grid|layout-grid", () => t.toolMosaic, "m"]
];
var AnnotateModal = class extends import_obsidian11.Modal {
  constructor(app, file, prefs, onSaved, savePrefs) {
    super(app);
    this.file = file;
    this.prefs = prefs;
    this.onSaved = onSaved;
    this.savePrefs = savePrefs;
    this.base = null;
    this.W = 1;
    this.H = 1;
    this.shapes = [];
    this.history = ["[]"];
    this.hi = 0;
    this.tool = "rect";
    this.sel = -1;
    this.draft = null;
    this.scale = 1;
    this.srcFile = null;
    /** 改的是已经标注过的图：保存时覆盖它 */
    this.target = null;
    this.textBox = null;
    this.toolBtns = /* @__PURE__ */ new Map();
    this.colorBtns = /* @__PURE__ */ new Map();
    this.palette = null;
    this.sizeBtns = [];
    this.saving = false;
    this.onResize = () => this.layout();
    this.measure = (s) => {
      const ctx = this.canvas.getContext("2d");
      ctx.save();
      ctx.font = TEXT_FONT(s.fs);
      const lines = s.s.split("\n");
      const w = Math.max(...lines.map((l) => ctx.measureText(l).width));
      ctx.restore();
      return { w, h: lines.length * s.fs * 1.3 };
    };
  }
  onOpen() {
    this.modalEl.addClass("ggi-editor", "ggi-annot");
    if (import_obsidian11.Platform.isMobile) this.modalEl.addClass("is-phone");
    this.titleEl.setText(t.annotate);
    const c = this.contentEl;
    c.empty();
    const bar = c.createDiv({ cls: "ggi-ed-bar" });
    const btn = (parent, icon, label, run, cls = "") => {
      const b = parent.createEl("button", { cls: `clickable-icon ggi-ed-btn ${cls}`, attr: { type: "button", "aria-label": label } });
      for (const name of icon.split("|")) {
        (0, import_obsidian11.setIcon)(b, name);
        if (b.querySelector("svg")) break;
      }
      (0, import_obsidian11.setTooltip)(b, label);
      b.addEventListener("click", run);
      return b;
    };
    for (const [tool, icon, label, key] of TOOLS) {
      this.toolBtns.set(tool, btn(bar, icon, `${label()} (${key.toUpperCase()})`, () => this.setTool(tool), "ggi-an-tool"));
    }
    bar.createDiv({ cls: "ggi-tb-sep" });
    const colors = bar.createDiv({ cls: "ggi-an-colors" });
    for (const col of COLORS) {
      const b = colors.createEl("button", { cls: "ggi-an-color", attr: { type: "button", "aria-label": col, "data-color": col } });
      b.style.setProperty("--c", col);
      b.addEventListener("click", () => this.setColor(col));
      this.colorBtns.set(col, b);
    }
    this.customBtn = colors.createEl("button", { cls: "ggi-an-custom", attr: { type: "button", "aria-label": t.customColor } });
    (0, import_obsidian11.setTooltip)(this.customBtn, t.customColor);
    this.customBtn.addEventListener("pointerdown", (e) => e.preventDefault());
    this.customBtn.addEventListener("click", () => this.togglePalette());
    bar.createDiv({ cls: "ggi-tb-sep" });
    [t.sizeS, t.sizeM, t.sizeL].forEach((label, i) => {
      const b = bar.createEl("button", { cls: "ggi-an-size", attr: { type: "button", "aria-label": label, "data-size": String(i) } });
      b.createDiv({ cls: "ggi-an-dot" }).style.setProperty("--d", `${4 + i * 4}px`);
      (0, import_obsidian11.setTooltip)(b, label);
      b.addEventListener("click", () => this.setSize(i));
      this.sizeBtns.push(b);
    });
    bar.createDiv({ cls: "ggi-tb-sep" });
    this.undoBtn = btn(bar, "undo-2", t.undo, () => this.undo());
    this.redoBtn = btn(bar, "redo-2", t.redo, () => this.redo());
    this.delBtn = btn(bar, "trash-2", t.remove, () => this.deleteSel());
    const stage = c.createDiv({ cls: "ggi-ed-stage" });
    this.wrap = stage.createDiv({ cls: "ggi-ed-wrap" });
    this.canvas = this.wrap.createEl("canvas", { cls: "ggi-ed-canvas ggi-an-canvas" });
    this.canvas.addEventListener("pointerdown", (e) => this.onDown(e));
    this.canvas.addEventListener("dblclick", (e) => this.onDbl(e));
    const foot = c.createDiv({ cls: "ggi-ed-foot" });
    foot.createDiv({ cls: "ggi-ed-size", text: t.annotHint });
    const cancel = foot.createEl("button", { text: t.cancel, attr: { type: "button" } });
    cancel.addEventListener("click", () => this.close());
    const save2 = foot.createEl("button", { cls: "mod-cta", text: t.save, attr: { type: "button" } });
    save2.addEventListener("click", () => void this.save());
    this.modalEl.addEventListener("keydown", (e) => this.onKey(e), true);
    window.addEventListener("resize", this.onResize);
    this.refreshBar();
    void this.load();
  }
  /** Esc：先收起文字框、再取消选中，都没有才关窗 */
  onEscapeKey() {
    if (this.palette) {
      this.closePalette();
      return;
    }
    if (this.textBox) {
      this.commitText(true);
      return;
    }
    if (this.sel >= 0) {
      this.sel = -1;
      this.refreshBar();
      this.render();
      return;
    }
    this.close();
  }
  onClose() {
    this.closePalette();
    window.removeEventListener("resize", this.onResize);
    this.contentEl.empty();
  }
  /** 测试用 */
  state() {
    return { shapes: this.shapes, tool: this.tool, sel: this.sel, scale: this.scale, target: this.target?.path ?? null, src: this.srcFile?.path ?? null, hi: this.hi, n: this.history.length };
  }
  async load() {
    try {
      const bytes = new Uint8Array(await this.app.vault.readBinary(this.file));
      const meta = parseAnnot(readPngText(bytes, META_KEY));
      let src = this.file;
      if (meta) {
        const orig = this.app.vault.getAbstractFileByPath(meta.src);
        if (orig instanceof import_obsidian11.TFile) {
          src = orig;
          this.shapes = meta.shapes;
        } else new import_obsidian11.Notice(t.annotOrigMissing);
        this.target = this.file;
      }
      this.srcFile = src;
      this.base = await loadImage(this.app, src);
      this.W = this.base.naturalWidth;
      this.H = this.base.naturalHeight;
      this.history = [JSON.stringify(this.shapes)];
      this.hi = 0;
      this.layout();
      this.refreshBar();
    } catch (err) {
      console.error("[gogoga-image] annotate load failed", err);
      new import_obsidian11.Notice(t.loadFailed);
      this.close();
    }
  }
  /* ---------- 工具条 ---------- */
  setTool(tool) {
    this.commitText();
    this.tool = tool;
    if (tool !== "select") this.sel = -1;
    this.refreshBar();
    this.render();
  }
  togglePalette() {
    if (this.palette) return this.closePalette();
    this.palette = openPalette(this.modalEl, this.customBtn, {
      current: this.prefs.color,
      recent: this.prefs.recent ?? [],
      text: { recent: t.paletteRecent, custom: t.paletteCustom },
      onPick: (c) => {
        this.closePalette();
        this.prefs.recent = pushRecent(this.prefs.recent ?? [], c);
        this.setColor(c.toLowerCase());
      },
      onClose: () => {
        this.palette = null;
        this.customBtn.removeClass("is-open");
      }
    });
    this.customBtn.addClass("is-open");
  }
  closePalette() {
    this.palette?.close();
    this.palette = null;
    this.customBtn?.removeClass("is-open");
  }
  setColor(c) {
    this.prefs.color = c;
    this.savePrefs(this.prefs);
    const s = this.shapes[this.sel];
    if (s && s.t !== "mosaic") {
      this.shapes[this.sel] = { ...s, c };
      this.push();
    }
    if (this.textBox) this.textBox.style.color = c;
    this.refreshBar();
    this.render();
  }
  setSize(i) {
    this.prefs.size = i;
    this.savePrefs(this.prefs);
    const s = this.shapes[this.sel];
    if (s && s.t !== "mosaic") {
      this.shapes[this.sel] = s.t === "text" ? { ...s, fs: this.fontSize() } : { ...s, lw: this.lineWidth() };
      this.push();
    }
    this.refreshBar();
    this.render();
  }
  refreshBar() {
    for (const [k, b] of this.toolBtns) b.toggleClass("is-active", k === this.tool);
    for (const [k, b] of this.colorBtns) b.toggleClass("is-active", k === this.prefs.color);
    const custom = !this.colorBtns.has(this.prefs.color);
    this.customBtn.toggleClass("is-active", custom);
    this.customBtn.toggleClass("has-color", custom);
    if (custom) this.customBtn.style.setProperty("--c", this.prefs.color);
    else this.customBtn.style.removeProperty("--c");
    this.sizeBtns.forEach((b, i) => b.toggleClass("is-active", i === this.prefs.size));
    this.delBtn?.toggleClass("is-disabled", this.sel < 0);
    this.undoBtn?.toggleClass("is-disabled", this.hi <= 0);
    this.redoBtn?.toggleClass("is-disabled", this.hi >= this.history.length - 1);
    this.canvas?.setAttr("data-tool", this.tool);
  }
  lineWidth() {
    return lineWidths(this.W, this.H)[this.prefs.size] ?? 4;
  }
  fontSize() {
    return lineWidths(this.W, this.H)[0] * [7, 10, 14][this.prefs.size];
  }
  /* ---------- 历史 ---------- */
  push() {
    const s = JSON.stringify(this.shapes);
    if (s === this.history[this.hi]) return;
    this.history = this.history.slice(0, this.hi + 1);
    this.history.push(s);
    this.hi = this.history.length - 1;
    this.refreshBar();
  }
  undo() {
    this.commitText();
    if (this.hi <= 0) return;
    this.hi--;
    this.shapes = JSON.parse(this.history[this.hi]);
    this.sel = -1;
    this.refreshBar();
    this.render();
  }
  redo() {
    if (this.hi >= this.history.length - 1) return;
    this.hi++;
    this.shapes = JSON.parse(this.history[this.hi]);
    this.sel = -1;
    this.refreshBar();
    this.render();
  }
  deleteSel() {
    if (this.sel < 0) return;
    this.shapes.splice(this.sel, 1);
    this.sel = -1;
    this.push();
    this.render();
  }
  /* ---------- 画 ---------- */
  layout() {
    if (!this.base) return;
    const stage = this.wrap.parentElement;
    const sw = Math.max(50, stage.clientWidth - 24);
    const sh = Math.max(50, stage.clientHeight - 24);
    this.scale = Math.min(sw / this.W, sh / this.H, 2);
    const dw = Math.round(this.W * this.scale);
    const dh = Math.round(this.H * this.scale);
    const dpr = window.devicePixelRatio || 1;
    this.canvas.width = Math.round(dw * dpr);
    this.canvas.height = Math.round(dh * dpr);
    this.canvas.style.width = `${dw}px`;
    this.canvas.style.height = `${dh}px`;
    this.wrap.style.width = `${dw}px`;
    this.wrap.style.height = `${dh}px`;
    this.render();
  }
  render() {
    if (!this.base) return;
    const ctx = this.canvas.getContext("2d");
    if (!ctx) return;
    const dpr = window.devicePixelRatio || 1;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    ctx.setTransform(this.scale * dpr, 0, 0, this.scale * dpr, 0, 0);
    const editing = this.textBox ? Number(this.textBox.dataset.idx ?? -1) : -1;
    const list = this.shapes.filter((_, i) => i !== editing);
    drawAll(ctx, this.draft ? [...list, this.draft] : list, this.base, this.W, this.H);
    const s = this.shapes[this.sel];
    if (s && editing !== this.sel) {
      const b = bbox(s, this.measure);
      const pad2 = 6 / this.scale;
      ctx.save();
      ctx.setLineDash([5 / this.scale, 4 / this.scale]);
      ctx.lineWidth = 1.5 / this.scale;
      ctx.strokeStyle = "#2f80ed";
      ctx.strokeRect(b.x - pad2, b.y - pad2, b.w + pad2 * 2, b.h + pad2 * 2);
      ctx.restore();
    }
  }
  toImg(e) {
    const r = this.canvas.getBoundingClientRect();
    return { x: (e.clientX - r.left) / this.scale, y: (e.clientY - r.top) / this.scale };
  }
  onDown(e) {
    if (!this.base || e.button !== 0) return;
    e.preventDefault();
    if (this.textBox) {
      this.commitText();
      if (this.tool === "text") return;
    }
    const p = this.toImg(e);
    const tol = 8 / this.scale;
    const c = this.canvas;
    c.setPointerCapture(e.pointerId);
    let move = () => void 0;
    let up = () => void 0;
    if (this.tool === "select") {
      const hit = hitTest(this.shapes, p, tol, this.measure);
      this.sel = hit;
      this.refreshBar();
      this.render();
      if (hit < 0) return;
      const orig = this.shapes[hit];
      let moved = false;
      move = (q) => {
        moved = true;
        this.shapes[hit] = translate(orig, q.x - p.x, q.y - p.y);
        this.render();
      };
      up = () => {
        if (moved) this.push();
      };
    } else if (this.tool === "text") {
      const hit = hitTest(this.shapes, p, tol, this.measure);
      if (hit >= 0 && this.shapes[hit].t === "text") this.editText(hit);
      else this.newText(p);
      return;
    } else if (this.tool === "rect" || this.tool === "mosaic") {
      const kind = this.tool;
      move = (q) => {
        this.draft = kind === "rect" ? { t: "rect", x: p.x, y: p.y, w: q.x - p.x, h: q.y - p.y, c: this.prefs.color, lw: this.lineWidth() } : { t: "mosaic", x: p.x, y: p.y, w: q.x - p.x, h: q.y - p.y, cell: mosaicCell(this.W, this.H) };
        this.render();
      };
      up = () => {
        const d = this.draft;
        if (d && Math.abs(d.w) * this.scale > 3 && Math.abs(d.h) * this.scale > 3) this.add(normRect(d));
      };
    } else if (this.tool === "arrow") {
      move = (q) => {
        this.draft = { t: "arrow", a: p, b: q, c: this.prefs.color, lw: this.lineWidth() };
        this.render();
      };
      up = () => {
        const d = this.draft;
        if (d && Math.hypot(d.b.x - d.a.x, d.b.y - d.a.y) * this.scale > 4) this.add(d);
      };
    } else if (this.tool === "pen") {
      let pts = [p];
      this.draft = { t: "pen", pts, c: this.prefs.color, lw: this.lineWidth() };
      this.render();
      move = (q) => {
        pts = addPoint(pts, q, 1.5 / this.scale);
        this.draft = { t: "pen", pts, c: this.prefs.color, lw: this.lineWidth() };
        this.render();
      };
      up = () => {
        if (this.draft) this.add(this.draft);
      };
    }
    const onMove = (ev) => move(this.toImg(ev));
    const onUp = () => {
      c.removeEventListener("pointermove", onMove);
      c.removeEventListener("pointerup", onUp);
      c.removeEventListener("pointercancel", onUp);
      up();
      this.draft = null;
      this.render();
    };
    c.addEventListener("pointermove", onMove);
    c.addEventListener("pointerup", onUp);
    c.addEventListener("pointercancel", onUp);
  }
  add(s) {
    this.shapes.push(s);
    this.sel = this.shapes.length - 1;
    this.draft = null;
    this.push();
    this.render();
  }
  onDbl(e) {
    if (this.tool !== "select") return;
    const hit = hitTest(this.shapes, this.toImg(e), 8 / this.scale, this.measure);
    if (hit >= 0 && this.shapes[hit].t === "text") this.editText(hit);
  }
  /* ---------- 文字 ---------- */
  newText(p) {
    this.openTextBox({ t: "text", x: p.x, y: p.y, s: "", c: this.prefs.color, fs: this.fontSize() }, -1);
  }
  editText(i) {
    this.sel = i;
    this.openTextBox(this.shapes[i], i);
  }
  openTextBox(s, idx) {
    this.commitText();
    const ta = this.wrap.createEl("textarea", { cls: "ggi-an-text", attr: { rows: "1", "data-idx": String(idx) } });
    ta.value = s.s;
    ta.style.left = `${s.x * this.scale}px`;
    ta.style.top = `${s.y * this.scale}px`;
    ta.style.fontSize = `${s.fs * this.scale}px`;
    ta.style.color = s.c;
    ta.dataset.x = String(s.x);
    ta.dataset.y = String(s.y);
    ta.dataset.fs = String(s.fs);
    const fit = () => {
      ta.addClass("is-measuring");
      const h = ta.scrollHeight;
      const w = ta.scrollWidth;
      ta.removeClass("is-measuring");
      ta.setCssProps({ height: `${h}px`, width: `${Math.max(40, w + 8)}px` });
    };
    ta.addEventListener("input", fit);
    ta.addEventListener("keydown", (e) => {
      e.stopPropagation();
      if (e.isComposing) return;
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        this.commitText();
      } else if (e.key === "Escape") {
        e.preventDefault();
        this.commitText(true);
      }
    });
    ta.addEventListener("blur", () => window.setTimeout(() => this.commitText(), 0));
    this.textBox = ta;
    this.render();
    fit();
    window.setTimeout(() => ta.focus(), 0);
  }
  /** 收起文字输入框：写进标注（空的删掉）；cancel 时不改 */
  commitText(cancel = false) {
    const ta = this.textBox;
    if (!ta) return;
    this.textBox = null;
    const idx = Number(ta.dataset.idx);
    const v = ta.value.replace(/\s+$/, "");
    ta.remove();
    if (!cancel) {
      if (idx >= 0) {
        const old = this.shapes[idx];
        if (!v) {
          this.shapes.splice(idx, 1);
          this.sel = -1;
        } else this.shapes[idx] = { ...old, s: v };
        this.push();
      } else if (v) {
        this.add({ t: "text", x: Number(ta.dataset.x), y: Number(ta.dataset.y), s: v, c: this.prefs.color, fs: Number(ta.dataset.fs) });
        return;
      }
    }
    this.render();
  }
  /* ---------- 键盘 ---------- */
  onKey(e) {
    if (e.target.closest("textarea, input")) return;
    const mod = e.metaKey || e.ctrlKey;
    const k = e.key.toLowerCase();
    if (mod && k === "z") {
      e.preventDefault();
      e.stopPropagation();
      if (e.shiftKey) this.redo();
      else this.undo();
    } else if (mod && k === "y") {
      e.preventDefault();
      e.stopPropagation();
      this.redo();
    } else if ((e.key === "Delete" || e.key === "Backspace") && this.sel >= 0) {
      e.preventDefault();
      e.stopPropagation();
      this.deleteSel();
    } else if (e.key === "Enter" && mod) {
      e.preventDefault();
      void this.save();
    } else if (!mod && !e.altKey) {
      const tool = TOOLS.find((x) => x[3] === k);
      if (tool) {
        e.preventDefault();
        this.setTool(tool[0]);
      }
    }
  }
  /* ---------- 保存 ---------- */
  async save() {
    this.commitText();
    if (!this.base || !this.srcFile || this.saving) return;
    if (!this.target && this.shapes.length === 0) return this.close();
    this.saving = true;
    try {
      const out = createEl("canvas");
      out.width = this.W;
      out.height = this.H;
      const ctx = out.getContext("2d");
      drawAll(ctx, this.shapes, this.base, this.W, this.H);
      const meta = { v: 1, src: this.srcFile.path, w: this.W, h: this.H, shapes: this.shapes };
      const bytes = writePngText(await canvasBytes(out, "image/png"), META_KEY, JSON.stringify(meta));
      let f;
      const created = !this.target;
      if (this.target) {
        f = this.target;
        const tf = f;
        await overwriteKeepingTrash(this.app, tf, bytes, (old) => putBackup(tf, old));
      } else {
        const path = freePath(this.app, folderOf(this.srcFile.path), `${this.srcFile.basename}-${t.annotSuffix}`, "png");
        f = await this.app.vault.createBinary(path, toBuffer(bytes));
      }
      this.close();
      this.onSaved(f, created);
    } catch (err) {
      console.error("[gogoga-image] annotate save failed", err);
      new import_obsidian11.Notice(t.saveFailed);
      this.saving = false;
    }
  }
};

// src/obsidian/edit-modal.ts
var import_obsidian12 = require("obsidian");

// src/core/crop.ts
var MIN_CROP = 8;
function turnedSize(w, h, rot) {
  return rot % 2 ? { w: h, h: w } : { w, h };
}
function rotateRectCW(r, _W, H) {
  return { x: H - (r.y + r.h), y: r.x, w: r.h, h: r.w };
}
function rotateRectCCW(r, W, _H) {
  return { x: r.y, y: W - (r.x + r.w), w: r.h, h: r.w };
}
function flipRectH(r, W) {
  return { ...r, x: W - (r.x + r.w) };
}
function flipRectV(r, H) {
  return { ...r, y: H - (r.y + r.h) };
}
function fitRatio(W, H, ratio) {
  let w = W;
  let h = w / ratio;
  if (h > H) {
    h = H;
    w = h * ratio;
  }
  return round({ x: (W - w) / 2, y: (H - h) / 2, w, h });
}
function round(r) {
  const x = Math.round(r.x);
  const y = Math.round(r.y);
  return { x, y, w: Math.round(r.x + r.w) - x, h: Math.round(r.y + r.h) - y };
}
function moveRect(r, dx, dy, W, H) {
  return { ...r, x: clamp(r.x + dx, 0, W - r.w), y: clamp(r.y + dy, 0, H - r.h) };
}
function resizeRect(r, hd, dx, dy, W, H, ratio) {
  let x0 = r.x;
  let y0 = r.y;
  let x1 = r.x + r.w;
  let y1 = r.y + r.h;
  if (hd.includes("w")) x0 = clamp(x0 + dx, 0, x1 - MIN_CROP);
  if (hd.includes("e")) x1 = clamp(x1 + dx, x0 + MIN_CROP, W);
  if (hd.includes("n")) y0 = clamp(y0 + dy, 0, y1 - MIN_CROP);
  if (hd.includes("s")) y1 = clamp(y1 + dy, y0 + MIN_CROP, H);
  if (!ratio) return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
  let w = x1 - x0;
  let h = y1 - y0;
  const corner = hd.length === 2;
  if (corner) {
    if (Math.abs(dx) * r.h >= Math.abs(dy) * r.w) h = w / ratio;
    else w = h * ratio;
  } else if (hd === "e" || hd === "w") h = w / ratio;
  else w = h * ratio;
  const ax = hd.includes("w") ? r.x + r.w : hd.includes("e") ? r.x : r.x + r.w / 2;
  const ay = hd.includes("n") ? r.y + r.h : hd.includes("s") ? r.y : r.y + r.h / 2;
  const maxW = hd.includes("w") ? ax : hd.includes("e") ? W - ax : 2 * Math.min(ax, W - ax);
  const maxH = hd.includes("n") ? ay : hd.includes("s") ? H - ay : 2 * Math.min(ay, H - ay);
  const k = Math.min(1, maxW / w, maxH / h);
  w = Math.max(MIN_CROP, w * k);
  h = Math.max(MIN_CROP, h * k);
  const x = hd.includes("w") ? ax - w : hd.includes("e") ? ax : ax - w / 2;
  const y = hd.includes("n") ? ay - h : hd.includes("s") ? ay : ay - h / 2;
  return { x, y, w, h };
}
function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

// src/obsidian/edit-history.ts
var import_commands2 = require("@codemirror/commands");
var import_state2 = require("@codemirror/state");
var import_view2 = require("@codemirror/view");
var imageEdited = import_state2.StateEffect.define();
var edits = /* @__PURE__ */ new Map();
var next = 1;
function recordEdit(view, path) {
  for (const e of edits.values()) if (e.path === path) e.dead = true;
  const token = next++;
  edits.set(token, { path, edited: true, dead: false });
  if (!view.dom.isConnected) return;
  view.dispatch({ effects: imageEdited.of({ path, token }), annotations: import_commands2.isolateHistory.of("full") });
}
async function restoreByHand(f) {
  const ok = await restoreBackup(f);
  if (ok) {
    for (const e of edits.values()) if (e.path === f.path && !e.dead) e.edited = !e.edited;
  }
  return ok;
}
function editHistory(fileOf) {
  return [
    // 撤销、重做时把这个效果原样带上（换图是互换，两个方向一样）
    import_commands2.invertedEffects.of((tr) => tr.effects.filter((e) => e.is(imageEdited)).map((e) => imageEdited.of(e.value))),
    import_view2.EditorView.updateListener.of((u) => {
      for (const tr of u.transactions) {
        const undo = tr.isUserEvent("undo");
        const redo = tr.isUserEvent("redo");
        if (!undo && !redo) continue;
        for (const e of tr.effects) {
          if (!e.is(imageEdited)) continue;
          const s = edits.get(e.value.token);
          const f = fileOf(s?.path ?? e.value.path);
          if (!s || s.dead || !f || s.edited === redo) continue;
          s.edited = redo;
          void restoreBackup(f);
        }
      }
    })
  ];
}
function renameEdits(oldPath, newPath) {
  for (const e of edits.values()) if (e.path === oldPath) e.path = newPath;
}

// src/obsidian/edit-modal.ts
var HANDLES = ["nw", "n", "ne", "e", "se", "s", "sw", "w"];
function paintXform(ctx, img, W, H, xf) {
  const T = turnedSize(W, H, xf.rot);
  ctx.translate(T.w / 2, T.h / 2);
  ctx.scale(xf.flipH ? -1 : 1, xf.flipV ? -1 : 1);
  ctx.rotate(xf.rot * Math.PI / 2);
  ctx.drawImage(img, -W / 2, -H / 2, W, H);
}
var EditModal = class extends import_obsidian12.Modal {
  constructor(app, file, onDone) {
    super(app);
    this.file = file;
    this.onDone = onDone;
    this.img = null;
    this.xf = { rot: 0, flipH: false, flipV: false };
    this.crop = { x: 0, y: 0, w: 0, h: 0 };
    this.ratio = null;
    this.ratioKey = "free";
    this.scale = 1;
    this.ratioBtns = /* @__PURE__ */ new Map();
    this.saving = false;
    this.past = [];
    this.future = [];
    this.onResize = () => this.layout();
  }
  onOpen() {
    this.modalEl.addClass("ggi-editor");
    if (import_obsidian12.Platform.isMobile) this.modalEl.addClass("is-phone");
    this.titleEl.setText(t.editImage);
    const c = this.contentEl;
    c.empty();
    const bar = c.createDiv({ cls: "ggi-ed-bar" });
    const ratios2 = [
      ["free", t.ratioFree, null],
      ["orig", t.ratioOrig, "orig"],
      ["1:1", "1:1", 1],
      ["4:3", "4:3", 4 / 3],
      ["3:4", "3:4", 3 / 4],
      ["16:9", "16:9", 16 / 9]
    ];
    const group = bar.createDiv({ cls: "ggi-ed-group" });
    for (const [key2, label, r] of ratios2) {
      const b = group.createEl("button", { cls: "ggi-ed-ratio", text: label, attr: { type: "button", "data-ratio": key2 } });
      b.addEventListener("click", () => this.setRatio(key2, r));
      this.ratioBtns.set(key2, b);
    }
    bar.createDiv({ cls: "ggi-tb-sep" });
    const tool = (icon, label, run) => {
      const b = bar.createEl("button", { cls: "clickable-icon ggi-ed-btn", attr: { type: "button", "aria-label": label } });
      (0, import_obsidian12.setIcon)(b, icon);
      (0, import_obsidian12.setTooltip)(b, label);
      b.addEventListener("click", run);
      return b;
    };
    tool("rotate-ccw", t.rotateLeft, () => this.rotate(-1));
    tool("rotate-cw", t.rotateRight, () => this.rotate(1));
    tool("flip-horizontal-2", t.flipH, () => this.flip("h"));
    tool("flip-vertical-2", t.flipV, () => this.flip("v"));
    bar.createDiv({ cls: "ggi-tb-sep" });
    this.undoBtn = tool("undo-2", t.undo, () => this.undo());
    this.redoBtn = tool("redo-2", t.redo, () => this.redo());
    tool("refresh-ccw", t.reset, () => {
      this.commit();
      this.reset();
    });
    const stage = c.createDiv({ cls: "ggi-ed-stage" });
    this.wrap = stage.createDiv({ cls: "ggi-ed-wrap" });
    this.canvas = this.wrap.createEl("canvas", { cls: "ggi-ed-canvas" });
    this.box = this.wrap.createDiv({ cls: "ggi-crop" });
    for (const h of HANDLES) this.box.createDiv({ cls: `ggi-crop-h is-${h}`, attr: { "data-h": h } });
    this.box.addEventListener("pointerdown", (e) => this.onDown(e));
    const foot = c.createDiv({ cls: "ggi-ed-foot" });
    this.sizeEl = foot.createDiv({ cls: "ggi-ed-size" });
    const cancel = foot.createEl("button", { text: t.cancel, attr: { type: "button" } });
    cancel.addEventListener("click", () => this.close());
    const save2 = foot.createEl("button", { cls: "mod-cta", text: t.save, attr: { type: "button" } });
    save2.addEventListener("click", () => void this.save());
    const key = (mods, k, run) => {
      this.scope.register(mods, k, (e) => {
        e.preventDefault();
        run();
        return false;
      });
    };
    key(["Mod"], "z", () => this.undo());
    key(["Mod", "Shift"], "z", () => this.redo());
    key(["Mod"], "y", () => this.redo());
    this.scope.register([], "Enter", (e) => {
      e.preventDefault();
      void this.save();
      return false;
    });
    this.markRatio();
    window.addEventListener("resize", this.onResize);
    loadImage(this.app, this.file).then(
      (img) => {
        this.img = img;
        this.reset();
        this.past = [];
        this.future = [];
        this.markHistory();
      },
      () => {
        new import_obsidian12.Notice(t.loadFailed);
        this.close();
      }
    );
  }
  onClose() {
    window.removeEventListener("resize", this.onResize);
    this.contentEl.empty();
  }
  /** 测试用：当前状态 */
  state() {
    return { xf: { ...this.xf }, crop: { ...this.crop }, ratio: this.ratioKey, scale: this.scale, undo: this.past.length, redo: this.future.length };
  }
  snap() {
    return { xf: { ...this.xf }, crop: { ...this.crop }, ratio: this.ratio, ratioKey: this.ratioKey };
  }
  same(a, b) {
    return JSON.stringify(a) === JSON.stringify(b);
  }
  /** 改动之前调用：记一步 */
  commit() {
    if (!this.img) return;
    this.past.push(this.snap());
    if (this.past.length > 200) this.past.shift();
    this.future = [];
    this.markHistory();
  }
  apply(s) {
    this.xf = { ...s.xf };
    this.crop = { ...s.crop };
    this.ratio = s.ratio;
    this.ratioKey = s.ratioKey;
    this.markRatio();
    this.layout();
    this.markHistory();
  }
  undo() {
    const s = this.past.pop();
    if (!s) return;
    this.future.push(this.snap());
    this.apply(s);
  }
  redo() {
    const s = this.future.pop();
    if (!s) return;
    this.past.push(this.snap());
    this.apply(s);
  }
  markHistory() {
    if (!this.undoBtn) return;
    this.undoBtn.disabled = this.past.length === 0;
    this.redoBtn.disabled = this.future.length === 0;
  }
  dims() {
    const W = this.img?.naturalWidth ?? 1;
    const H = this.img?.naturalHeight ?? 1;
    return { W, H, T: turnedSize(W, H, this.xf.rot) };
  }
  reset() {
    if (!this.img) return;
    this.xf = { rot: 0, flipH: false, flipV: false };
    const { T } = this.dims();
    this.crop = { x: 0, y: 0, w: T.w, h: T.h };
    this.ratio = null;
    this.ratioKey = "free";
    this.markRatio();
    this.layout();
  }
  setRatio(key, r) {
    if (!this.img) return;
    this.commit();
    const { W, H, T } = this.dims();
    this.ratioKey = key;
    this.ratio = r === "orig" ? this.xf.rot % 2 ? H / W : W / H : r;
    if (this.ratio) this.crop = fitRatio(T.w, T.h, this.ratio);
    this.markRatio();
    this.layout();
  }
  markRatio() {
    for (const [k, b] of this.ratioBtns) b.toggleClass("is-active", k === this.ratioKey);
  }
  rotate(dir) {
    if (!this.img) return;
    this.commit();
    const { T } = this.dims();
    this.crop = dir > 0 ? rotateRectCW(this.crop, T.w, T.h) : rotateRectCCW(this.crop, T.w, T.h);
    const step = this.xf.flipH !== this.xf.flipV ? -dir : dir;
    this.xf.rot = ((this.xf.rot + step) % 4 + 4) % 4;
    if (this.ratio) this.ratio = 1 / this.ratio;
    this.layout();
  }
  flip(axis) {
    if (!this.img) return;
    this.commit();
    const { T } = this.dims();
    if (axis === "h") {
      this.xf.flipH = !this.xf.flipH;
      this.crop = flipRectH(this.crop, T.w);
    } else {
      this.xf.flipV = !this.xf.flipV;
      this.crop = flipRectV(this.crop, T.h);
    }
    this.layout();
  }
  /** 按舞台大小重画预览、放裁剪框 */
  layout() {
    if (!this.img) return;
    const stage = this.wrap.parentElement;
    const { W, H, T } = this.dims();
    const sw = Math.max(50, stage.clientWidth - 32);
    const sh = Math.max(50, stage.clientHeight - 32);
    this.scale = Math.min(sw / T.w, sh / T.h, 2);
    const dw = Math.round(T.w * this.scale);
    const dh = Math.round(T.h * this.scale);
    const dpr = window.devicePixelRatio || 1;
    this.canvas.width = Math.round(dw * dpr);
    this.canvas.height = Math.round(dh * dpr);
    this.canvas.style.width = `${dw}px`;
    this.canvas.style.height = `${dh}px`;
    this.wrap.style.width = `${dw}px`;
    this.wrap.style.height = `${dh}px`;
    const ctx = this.canvas.getContext("2d");
    if (ctx) {
      ctx.setTransform(this.scale * dpr, 0, 0, this.scale * dpr, 0, 0);
      ctx.imageSmoothingQuality = "high";
      paintXform(ctx, this.img, W, H, this.xf);
    }
    this.placeBox();
  }
  placeBox() {
    const s = this.scale;
    const r = this.crop;
    this.box.style.left = `${r.x * s}px`;
    this.box.style.top = `${r.y * s}px`;
    this.box.style.width = `${r.w * s}px`;
    this.box.style.height = `${r.h * s}px`;
    const c = round(r);
    this.sizeEl.setText(`${c.w} \xD7 ${c.h}`);
  }
  onDown(e) {
    if (!this.img || e.button !== 0) return;
    e.preventDefault();
    const target = e.target;
    const hd = target.dataset.h;
    const start = { ...this.crop };
    const before = this.snap();
    const x0 = e.clientX;
    const y0 = e.clientY;
    const { T } = this.dims();
    target.setPointerCapture(e.pointerId);
    const move = (ev) => {
      const dx = (ev.clientX - x0) / this.scale;
      const dy = (ev.clientY - y0) / this.scale;
      this.crop = hd ? resizeRect(start, hd, dx, dy, T.w, T.h, this.ratio) : moveRect(start, dx, dy, T.w, T.h);
      this.placeBox();
    };
    const up = () => {
      if (!this.same(before, this.snap())) {
        this.past.push(before);
        this.future = [];
        this.markHistory();
      }
      target.removeEventListener("pointermove", move);
      target.removeEventListener("pointerup", up);
      target.removeEventListener("pointercancel", up);
    };
    target.addEventListener("pointermove", move);
    target.addEventListener("pointerup", up);
    target.addEventListener("pointercancel", up);
  }
  async save() {
    if (!this.img || this.saving) return;
    const { W, H, T } = this.dims();
    const c = round(this.crop);
    const same = this.xf.rot === 0 && !this.xf.flipH && !this.xf.flipV && c.x <= 0 && c.y <= 0 && c.w >= T.w && c.h >= T.h;
    if (same) return this.close();
    this.saving = true;
    try {
      const out = createEl("canvas");
      out.width = Math.max(1, c.w);
      out.height = Math.max(1, c.h);
      const ctx = out.getContext("2d");
      ctx.imageSmoothingQuality = "high";
      ctx.translate(-c.x, -c.y);
      paintXform(ctx, this.img, W, H, this.xf);
      const bytes = await canvasBytes(out, mimeOf(this.file.extension));
      await overwriteKeepingTrash(this.app, this.file, bytes, (old) => putBackup(this.file, old));
      this.close();
      this.onDone?.();
      savedNotice(this.file);
    } catch (err) {
      console.error("[gogoga-image] save failed", err);
      new import_obsidian12.Notice(t.saveFailed);
      this.saving = false;
    }
  }
};
function savedNotice(f) {
  const frag = createFragment();
  const box = frag.createDiv({ cls: "ggi-saved" });
  box.createSpan({ text: t.editSaved });
  const btn = box.createEl("button", { cls: "mod-cta ggi-saved-undo", text: t.undo, attr: { type: "button" } });
  const n = new import_obsidian12.Notice(frag, 8e3);
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    n.hide();
    void restoreByHand(f).then((ok) => new import_obsidian12.Notice(ok ? t.restored : t.restoreFailed));
  });
  return n;
}

// src/obsidian/widget.ts
function docLines2(view) {
  const out = [];
  const doc = view.state.doc;
  for (let i = 1; i <= doc.lines; i++) out.push(doc.line(i).text);
  return out;
}
var DRAG_START = 6;
var WidgetHost = class {
  constructor(app, blocksOf) {
    this.app = app;
    this.heights = /* @__PURE__ */ new WeakMap();
    /** 测试用：最近打开的编辑、标注弹窗 */
    this.lastModal = null;
    /** 标注的颜色、粗细（记在设置里） */
    this.annotPrefs = () => ({ color: "#e5373b", size: 1 });
    this.saveAnnotPrefs = () => void 0;
    this.lastSource = null;
    this.blocksOf = blocksOf;
  }
  /** 裁剪、旋转、翻转这张图 */
  edit(view, p, idx) {
    const f = imgFile(this.app, p.block.imgs[idx], this.path(view));
    if (!canEdit(f)) return void new import_obsidian13.Notice(t.notEditable);
    this.lastModal = new EditModal(this.app, f, () => recordEdit(view, f.path));
    this.lastModal.open();
  }
  /** 标注这张图：另存的新图换掉这一行的链接（排版不动） */
  annotate(view, p, idx) {
    const img = p.block.imgs[idx];
    const f = imgFile(this.app, img, this.path(view));
    if (!canEdit(f)) return void new import_obsidian13.Notice(t.notEditable);
    this.lastModal = new AnnotateModal(this.app, f, this.annotPrefs(), (nf, created) => {
      if (created) this.relink(view, img.line, img.raw, nf);
      else {
        recordEdit(view, nf.path);
        savedNotice(nf);
      }
    }, (pr) => this.saveAnnotPrefs(pr));
    this.lastModal.open();
  }
  /** 转存过的图换回原来的网络图片（本地文件不动；⌘Z 撤回） */
  toRemote(view, line, raw, url) {
    const before = docLines2(view);
    const i = before[line] === raw ? line : before.indexOf(raw);
    const img = i < 0 ? null : parseImgLine(raw, i);
    if (!img) return;
    const size = img.width !== void 0 ? String(img.width) + (img.height !== void 0 ? "x" + img.height : "") : "";
    const after = before.slice();
    after[i] = remoteLink(img.alt, size, url);
    this.b.write(view, before, after);
  }
  relink(view, line, raw, nf) {
    if (!view.dom.isConnected) return;
    const before = docLines2(view);
    let i = before[line] === raw ? line : before.indexOf(raw);
    if (i < 0) return;
    const img = parseImgLine(raw, i);
    if (!img) return;
    const after = before.slice();
    after[i] = retargetImg(img, nf.name);
    this.b.write(view, before, after);
  }
  bind(b) {
    this.b = b;
  }
  /** 测试用：读编辑器里的选中状态 */
  selectedOf(view) {
    return view.state.field(this.b.selField, false) ?? null;
  }
  /** 测试用：最近几次点击走到了哪一步 */
  heightOf(w) {
    return this.heights.get(w) ?? -1;
  }
  /** 部件根元素在文档里对应哪块 */
  posOf(view, root) {
    let pos;
    try {
      pos = view.posAtDOM(root);
    } catch {
      return void 0;
    }
    return this.blocksOf(view).find((b) => b.from === pos);
  }
  rootOf(view, from) {
    for (const el of Array.from(view.contentDOM.querySelectorAll(":scope > .ggi-lp"))) {
      try {
        if (view.posAtDOM(el) === from) return el;
      } catch {
      }
    }
    return null;
  }
  figureOf(view, from) {
    return this.rootOf(view, from)?.querySelector(".ggi-figure") ?? null;
  }
  path(view) {
    return view.state.field(import_obsidian13.editorInfoField, false)?.file?.path ?? "";
  }
  /** 给新画出来的部件挂事件 */
  attach(view, root, widget) {
    root.addEventListener("pointerdown", (e) => this.onDown(view, root, e));
    root.addEventListener("mousedown", (e) => {
      if (e.target.closest(".ggi-toolbar, .ggi-cap-input, .ggi-src")) return;
      e.preventDefault();
      e.stopPropagation();
    });
    root.addEventListener("touchstart", (e) => e.stopPropagation(), { passive: true });
    for (const type of ["mouseup", "click"])
      root.addEventListener(type, (e) => {
        if (e.target.closest(".ggi-cap-input, .ggi-src")) return;
        e.stopPropagation();
      });
    root.addEventListener("dblclick", (e) => {
      if (e.target.closest(".ggi-gap")) {
        const p = this.posOf(view, root);
        if (p?.block.meta.cols) this.setMeta(view, p, { cols: void 0 });
        return;
      }
      const img = e.target.closest(".ggi-cell")?.querySelector("img");
      if (!img || e.target.closest(".ggi-toolbar, .ggi-handle, .ggi-gap, .ggi-cap-input, .ggi-src")) return;
      e.preventDefault();
      openImageViewer(img, "ggi-lightbox", t.closeImage);
    });
    root.addEventListener("contextmenu", (e) => {
      const p = this.posOf(view, root);
      if (!p) return;
      e.preventDefault();
      const idx = this.cellIndex(e.target);
      this.b.select(view, p, idx);
      this.menu(view, p, idx).showAtMouseEvent(e);
    });
    new ResizeObserver(() => {
      if (root.isConnected) this.heights.set(widget, root.offsetHeight);
    }).observe(root);
  }
  cellIndex(el) {
    const c = el.closest(".ggi-cell");
    return c ? Number(c.dataset.i) || 0 : 0;
  }
  onDown(view, root, e) {
    const target = e.target;
    if (target.closest(".ggi-toolbar, .ggi-cap-input, .ggi-src")) return;
    if (e.button !== 0) return;
    const p = this.posOf(view, root);
    if (!p) return;
    if (target.closest(".ggi-handle")) return this.resize(view, root, p, target.closest(".ggi-handle"), e);
    if (target.closest(".ggi-gap")) return this.dragGap(view, root, p, target.closest(".ggi-gap"), e);
    const idx = this.cellIndex(target);
    if (e.pointerType === "touch") {
      const x0 = e.clientX;
      const y0 = e.clientY;
      const doc = root.ownerDocument;
      const end = (ev) => {
        doc.removeEventListener("pointerup", end, true);
        doc.removeEventListener("pointercancel", end, true);
        if (ev.type !== "pointerup" || Math.hypot(ev.clientX - x0, ev.clientY - y0) > 10) return;
        const again = this.posOf(view, root);
        if (!again) return;
        view.focus();
        this.b.select(view, again, idx);
      };
      doc.addEventListener("pointerup", end, true);
      doc.addEventListener("pointercancel", end, true);
      return;
    }
    e.preventDefault();
    e.stopPropagation();
    view.focus();
    this.b.select(view, p, idx);
    if (target.closest(".ggi-cell")) this.maybeDrag(view, root, p, idx, e);
  }
  /** 按住图片拖：超过几像素才算拖，拖到别的图旁边并排、拖到两段之间挪位置 */
  maybeDrag(view, root, p, idx, e) {
    const doc = root.ownerDocument;
    const x0 = e.clientX;
    const y0 = e.clientY;
    let ghost = null;
    let mark = null;
    let drop = null;
    const img = root.querySelectorAll(".ggi-cell")[idx]?.querySelector("img");
    const move = (ev) => {
      if (!ghost) {
        if (Math.hypot(ev.clientX - x0, ev.clientY - y0) < DRAG_START) return;
        ghost = doc.body.createDiv({ cls: "ggi-ghost" });
        if (img) ghost.appendChild(img.cloneNode());
        mark = doc.body.createDiv({ cls: "ggi-drop-mark" });
        root.addClass("is-dragging");
      }
      ghost.style.setProperty("--x", `${ev.clientX}px`);
      ghost.style.setProperty("--y", `${ev.clientY}px`);
      drop = this.dropAt(view, p, idx, ev.clientX, ev.clientY);
      showDrop(mark, drop);
    };
    const up = () => {
      doc.removeEventListener("pointermove", move, true);
      doc.removeEventListener("pointerup", up, true);
      doc.removeEventListener("pointercancel", up, true);
      doc.removeEventListener("keydown", key, true);
      if (!ghost) return;
      ghost.remove();
      mark?.remove();
      root.removeClass("is-dragging");
      if (drop && drop.ok) this.applyDrop(view, p, idx, drop);
    };
    const key = (ev) => {
      if (ev.key !== "Escape") return;
      drop = null;
      ev.preventDefault();
      ev.stopPropagation();
      up();
    };
    doc.addEventListener("pointermove", move, true);
    doc.addEventListener("pointerup", up, true);
    doc.addEventListener("pointercancel", up, true);
    doc.addEventListener("keydown", key, true);
  }
  /** 鼠标在 (x, y) 时放下去会怎样 */
  dropAt(view, src, srcIdx, x, y) {
    const hit = view.dom.ownerDocument.elementFromPoint(x, y);
    const cell = hit?.closest(".ggi-lp .ggi-cell");
    if (cell) {
      const root = cell.closest(".ggi-lp");
      const dst = this.posOf(view, root);
      if (!dst) return null;
      const i = Number(cell.dataset.i) || 0;
      const r = cell.getBoundingClientRect();
      const side = x < r.left + r.width / 2 ? "before" : "after";
      const same = dst.from === src.from;
      if (same && src.block.imgs.length === 1) return null;
      if (same && (i === srcIdx || side === "after" && i === srcIdx - 1 || side === "before" && i === srcIdx + 1)) return null;
      const ok = same || dst.block.imgs.length < MAX_ROW;
      return { kind: "row", dst, i, side, ok, rect: { x: side === "before" ? r.left - 3 : r.right + 1, y: r.top, w: 3, h: r.height } };
    }
    const pos = view.posAtCoords({ x, y }, false);
    const doc = view.state.doc;
    let line = doc.lineAt(pos);
    const coords = view.coordsAtPos(line.from);
    if (coords && y > (coords.top + coords.bottom) / 2 && line.number < doc.lines) line = doc.line(line.number + 1);
    const inBlock = this.blocksOf(view).find((b) => line.from > b.from && line.from <= b.to);
    if (inBlock) line = doc.lineAt(inBlock.to < doc.length ? inBlock.to + 1 : inBlock.to);
    const at = line.number - 1;
    const whole = src.block.imgs.length === 1;
    const last = src.block.metaLine ?? src.block.end - 1;
    if (whole && at >= src.block.start && at <= last + 1) return null;
    const c = view.coordsAtPos(line.from);
    const box = view.contentDOM.getBoundingClientRect();
    if (!c) return null;
    return { kind: "line", line: at, ok: true, rect: { x: box.left, y: c.top - 2, w: box.width, h: 3 } };
  }
  applyDrop(view, src, srcIdx, d) {
    const before = docLines2(view);
    let after;
    if (d.kind === "row") after = joinRow(before, src.block.start, srcIdx, d.dst.block.start, d.i, d.side);
    else after = moveTo(before, src.block.start, srcIdx, d.line);
    if (!after) return;
    this.b.write(view, before, after);
    const raw = src.block.imgs[srcIdx].raw;
    const near = d.kind === "row" ? d.dst.block.start : d.line;
    const blocks = this.blocksOf(view);
    let best = null;
    for (const p of blocks) {
      p.block.imgs.forEach((img, i) => {
        if (img.raw !== raw) return;
        const dist = Math.abs(img.line - near);
        if (!best || dist < best.dist) best = { p, i, dist };
      });
    }
    if (best) this.b.select(view, best.p, best.i);
  }
  /** 拖单图左右边改宽度；居中时两边一起变 */
  resize(view, root, p, handle, e) {
    e.preventDefault();
    e.stopPropagation();
    const cell = root.querySelector(".ggi-cell");
    const img = cell?.querySelector("img");
    if (!cell || !img) return;
    const doc = root.ownerDocument;
    const left = handle.hasClass("is-left");
    const center = root.hasClass("ggi-a-center");
    const w0 = img.getBoundingClientRect().width;
    const max = root.getBoundingClientRect().width;
    const x0 = e.clientX;
    let w = w0;
    root.addClass("is-resizing");
    const move = (ev) => {
      const dx = (ev.clientX - x0) * (left ? -1 : 1) * (center ? 2 : 1);
      w = Math.max(32, Math.min(max, w0 + dx));
      cell.style.setProperty("--ggi-w", `${Math.round(w)}px`);
      cell.style.removeProperty("--ggi-h");
    };
    const up = () => {
      doc.removeEventListener("pointermove", move, true);
      doc.removeEventListener("pointerup", up, true);
      doc.removeEventListener("pointercancel", up, true);
      root.removeClass("is-resizing");
      if (Math.abs(w - w0) < 2) return;
      const before = docLines2(view);
      const img0 = p.block.imgs[0];
      const after = [...before];
      after[img0.line] = setImgWidth(img0, w);
      this.b.write(view, before, after, void 0, { from: p.from, idx: 0 });
    };
    doc.addEventListener("pointermove", move, true);
    doc.addEventListener("pointerup", up, true);
    doc.addEventListener("pointercancel", up, true);
  }
  /** 拖并排两张图之间的缝：左右两张一宽一窄；双击恢复等高 */
  dragGap(view, root, p, gap, e) {
    e.preventDefault();
    e.stopPropagation();
    const i = Number(gap.dataset.i);
    const cells = Array.from(root.querySelectorAll(".ggi-cell"));
    const widths = cells.map((c) => c.getBoundingClientRect().width);
    const ratios2 = cells.map((c) => Number(c.dataset.ratio) || 1.5);
    const sumR = ratios2.reduce((a, b) => a + b, 0);
    const doc = root.ownerDocument;
    const x0 = e.clientX;
    let next2 = widths;
    root.addClass("is-resizing");
    const move = (ev) => {
      const pair = widths[i] + widths[i + 1];
      const a = Math.max(40, Math.min(pair - 40, widths[i] + ev.clientX - x0));
      next2 = [...widths];
      next2[i] = a;
      next2[i + 1] = pair - a;
      const total = next2.reduce((s, x) => s + x, 0);
      cells.forEach((c, k) => {
        const grow = next2[k] / total * sumR;
        c.style.setProperty("--ggi-grow", String(grow));
        c.style.setProperty("--ggi-ar", String(grow));
      });
    };
    const up = () => {
      doc.removeEventListener("pointermove", move, true);
      doc.removeEventListener("pointerup", up, true);
      doc.removeEventListener("pointercancel", up, true);
      root.removeClass("is-resizing");
      if (next2 === widths) return;
      const total = next2.reduce((s, x) => s + x, 0);
      this.setMeta(view, p, { cols: next2.map((x) => Math.round(x / total * 1e3) / 10) });
    };
    doc.addEventListener("pointermove", move, true);
    doc.addEventListener("pointerup", up, true);
    doc.addEventListener("pointercancel", up, true);
  }
  /** 改注释字段（选中状态留着） */
  setMeta(view, p, patch) {
    const edit = editMeta(p.block, patch);
    if (!edit) return;
    const before = docLines2(view);
    const sel = view.state.field(this.b.selField);
    this.b.write(view, before, applyEdits(before, [edit]), void 0, { from: p.from, idx: sel?.from === p.from ? sel.idx : 0 });
  }
  menu(view, p, idx) {
    const m = new import_obsidian13.Menu();
    const img = p.block.imgs[idx];
    const file = imgFile(this.app, img, this.path(view));
    const el = this.rootOf(view, p.from)?.querySelectorAll(".ggi-cell")[idx]?.querySelector("img");
    if (el) m.addItem((i) => i.setTitle(t.view).setIcon("maximize-2").onClick(() => openImageViewer(el, "ggi-lightbox", t.closeImage)));
    if (el) m.addItem((i) => i.setTitle(t.copyImage).setIcon("copy").onClick(() => void copyImage(el)));
    m.addItem((i) => i.setTitle(t.showSource).setIcon("code").onClick(() => this.showSource(view, p)));
    m.addItem((i) => i.setTitle(t.copyMarkdown).setIcon("file-code").onClick(() => {
      void navigator.clipboard.writeText(p.block.imgs.length > 1 ? img.raw : view.state.sliceDoc(p.from, p.to)).then(() => new import_obsidian13.Notice(t.copied));
    }));
    if (canEdit(file)) {
      m.addSeparator();
      m.addItem((i) => i.setTitle(t.editImage).setIcon("crop").onClick(() => this.edit(view, p, idx)));
      m.addItem((i) => i.setTitle(t.annotate).setIcon("pencil-line").onClick(() => this.annotate(view, p, idx)));
      if (hasBackup(file))
        m.addItem(
          (i) => i.setTitle(t.restoreBefore).setIcon("history").onClick(
            () => void restoreBackup(file).then((ok) => {
              if (ok) recordEdit(view, file.path);
              new import_obsidian13.Notice(ok ? t.restored : t.restoreFailed);
            })
          )
        );
    }
    const origin = img.kind === "wiki" || !/^[a-z][a-z0-9+.-]*:/i.test(img.target) ? originOf(linkPath(img), file) : void 0;
    if (origin) {
      m.addSeparator();
      m.addItem((i) => i.setTitle(t.backToRemote).setIcon("globe").onClick(() => this.toRemote(view, img.line, img.raw, origin)));
    }
    if (file) {
      m.addSeparator();
      m.addItem((i) => i.setTitle(t.openTab).setIcon("file-plus").onClick(() => void this.app.workspace.getLeaf("tab").openFile(file)));
      if (import_obsidian13.Platform.isDesktopApp) {
        const a = this.app;
        if (a.openWithDefaultApp) m.addItem((i) => i.setTitle(t.openDefault).setIcon("external-link").onClick(() => a.openWithDefaultApp(file.path)));
        if (a.showInFolder) m.addItem((i) => i.setTitle(t.showInFolder).setIcon("folder-open").onClick(() => a.showInFolder(file.path)));
      }
    }
    if (p.block.imgs.length > 1) {
      m.addItem((i) => i.setTitle(t.splitOut).setIcon("ungroup").onClick(() => {
        const before = docLines2(view);
        const after = splitOut(before, p.block.start, idx);
        if (after) this.b.write(view, before, after);
      }));
    }
    m.addSeparator();
    m.addItem((i) => i.setTitle(t.remove).setIcon("trash-2").setWarning(true).onClick(() => {
      const before = docLines2(view);
      this.b.write(view, before, removeImg(before, p.block.start, idx), { anchor: p.from });
    }));
    if (file) this.app.workspace.trigger("file-menu", m, file, "gogoga-image");
    return m;
  }
  /** 按选中状态给部件加 / 去掉工具条、手柄；框选范围盖住的块加高亮 */
  paint(view, sel, blocks) {
    const main = view.state.selection.main;
    for (const root of Array.from(view.contentDOM.querySelectorAll(":scope > .ggi-lp"))) {
      const p = this.posOf(view, root);
      const on = !!p && !!sel && sel.from === p.from;
      root.toggleClass("is-in-range", !!p && !main.empty && main.from <= p.from && main.to >= p.to);
      const had = root.hasClass("is-selected");
      const hadIdx = root.dataset.sel;
      root.toggleClass("is-selected", on);
      root.querySelectorAll(".ggi-cell").forEach((c, i) => c.toggleClass("is-selected", on && sel.idx === i));
      if (on === had && (!on || hadIdx === String(sel.idx)) && (!on || root.querySelector(".ggi-toolbar"))) {
        if (on) this.placeToolbar(view, root);
        continue;
      }
      root.querySelectorAll(".ggi-toolbar, .ggi-handle, .ggi-gap").forEach((x) => x.remove());
      delete root.dataset.sel;
      if (!on || !p) continue;
      root.dataset.sel = String(sel.idx);
      this.toolbar(view, root, p);
      this.handles(root, p);
      this.placeToolbar(view, root);
    }
  }
  /** 图片顶到编辑区上沿、上面放不下工具条：放到图片下面 */
  placeToolbar(view, root) {
    const bar = root.querySelector(".ggi-toolbar");
    const fig = root.querySelector(".ggi-figure");
    if (!bar || !fig) return;
    const top = fig.getBoundingClientRect().top - bar.offsetHeight - 12;
    bar.toggleClass("is-below", top < view.scrollDOM.getBoundingClientRect().top);
  }
  handles(root, p) {
    const cells = Array.from(root.querySelectorAll(".ggi-cell"));
    if (p.block.imgs.length === 1) {
      const c = cells[0];
      if (!c || c.hasClass("is-missing")) return;
      c.createDiv({ cls: "ggi-handle is-left" });
      c.createDiv({ cls: "ggi-handle is-right" });
      return;
    }
    cells.slice(0, -1).forEach((c, i) => {
      const g = c.createDiv({ cls: "ggi-gap", attr: { "data-i": String(i) } });
      (0, import_obsidian13.setTooltip)(g, t.resetCols, { placement: "top" });
    });
  }
  toolbar(view, root, p) {
    const bar = root.querySelector(".ggi-figure").createDiv({ cls: "ggi-toolbar" });
    bar.addEventListener("mousedown", (e) => {
      if (!e.target.closest("input")) e.preventDefault();
      e.stopPropagation();
    });
    const meta = p.block.meta;
    const row = p.block.imgs.length > 1;
    const btn = (icon, label, on, run) => {
      const b = bar.createEl("button", { cls: "ggi-tb-btn clickable-icon" + (on ? " is-active" : ""), attr: { "aria-label": label, type: "button" } });
      (0, import_obsidian13.setIcon)(b, icon);
      (0, import_obsidian13.setTooltip)(b, label, { placement: "top" });
      b.addEventListener("click", (ev) => {
        ev.preventDefault();
        run(ev);
      });
      return b;
    };
    const align = (a) => () => this.setMeta(view, p, { a: a === "left" ? void 0 : a, wrap: void 0 });
    btn("align-left", t.alignLeft, !meta.wrap && (meta.a ?? "left") === "left", align("left"));
    btn("align-center", t.alignCenter, !meta.wrap && meta.a === "center", align("center"));
    btn("align-right", t.alignRight, !meta.wrap && meta.a === "right", align("right"));
    if (!row) {
      bar.createDiv({ cls: "ggi-tb-sep" });
      const wrap = (w) => (ev) => {
        if (meta.wrap === w) {
          const m = new import_obsidian13.Menu();
          m.addItem((i) => i.setTitle(t.wrapToHeading).setChecked(!meta.n).onClick(() => this.setMeta(view, p, { n: void 0 })));
          for (const n of [1, 2, 3, 5]) m.addItem((i) => i.setTitle(t.wrapN(n)).setChecked(meta.n === n).onClick(() => this.setMeta(view, p, { n })));
          m.showAtMouseEvent(ev);
          return;
        }
        this.setMeta(view, p, { wrap: w, a: void 0 });
      };
      btn("pilcrow-left", t.wrapLeft, meta.wrap === "left", wrap("left"));
      btn("pilcrow-right", t.wrapRight, meta.wrap === "right", wrap("right"));
    }
    bar.createDiv({ cls: "ggi-tb-sep" });
    btn("captions", t.caption, !!meta.cap, () => this.editCaption(view, root, p));
    const cur = view.state.field(this.b.selField)?.idx ?? 0;
    if (canEdit(imgFile(this.app, p.block.imgs[cur] ?? p.block.imgs[0], this.path(view)))) {
      btn("crop", t.editImage, false, () => this.edit(view, p, cur));
      btn("pencil-line", t.annotate, false, () => this.annotate(view, p, cur));
    }
    if (row && meta.cols) btn("columns-2", t.resetCols, false, () => this.setMeta(view, p, { cols: void 0 }));
    btn("code", t.showSource, false, () => this.showSource(view, p));
    btn("more-horizontal", t.more, false, (ev) => {
      const sel = view.state.field(this.b.selField);
      this.menu(view, p, sel?.from === p.from ? sel.idx : 0).showAtMouseEvent(ev);
    });
  }
  /**
   * 显示源码：这一块原地换成一个文字框（图片行 + 注释行原文），可以直接改。
   * Esc、点别处都收起（⌘↩ 被 Obsidian 占了，只认 Ctrl+↩）：改过就写回（一步撤销），然后选中这张图；没改就直接变回图片。
   */
  showSource(view, p) {
    const root = this.rootOf(view, p.from);
    if (!root || root.querySelector(".ggi-src")) return;
    const orig = view.state.sliceDoc(p.from, p.to);
    root.addClass("is-source");
    const ta = root.createEl("textarea", { cls: "ggi-src", attr: { spellcheck: "false", "aria-label": t.showSource } });
    ta.value = orig;
    const fit = () => {
      ta.addClass("is-measuring");
      const h = ta.scrollHeight;
      ta.removeClass("is-measuring");
      ta.setCssProps({ height: `${h + 2}px` });
    };
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      const text = ta.value.replace(/\r\n?/g, "\n");
      ta.remove();
      root.removeClass("is-source");
      if (!view.dom.isConnected) return;
      const doc = view.state.doc.toString();
      let from = view.state.sliceDoc(p.from, p.from + orig.length) === orig ? p.from : -1;
      if (from < 0) {
        const all = [];
        for (let i = doc.indexOf(orig); i >= 0; i = doc.indexOf(orig, i + 1)) all.push(i);
        from = all.length ? all.reduce((a, b2) => Math.abs(b2 - p.from) < Math.abs(a - p.from) ? b2 : a) : -1;
      }
      if (from < 0) return;
      if (text !== orig) view.dispatch({ changes: { from, to: from + orig.length, insert: text }, userEvent: "input.image" });
      const b = this.blocksOf(view).find((x) => x.from === from);
      if (b) this.b.select(view, b, 0);
      else view.dispatch({ selection: { anchor: Math.min(from + text.length, view.state.doc.length) } });
      view.focus();
    };
    ta.addEventListener("input", fit);
    ta.addEventListener("keydown", (e) => {
      e.stopPropagation();
      if (e.isComposing) return;
      if (e.key === "Escape" || e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        finish();
      }
    });
    for (const ev of ["pointerdown", "mousedown", "click", "dblclick", "contextmenu", "copy", "cut", "paste"]) ta.addEventListener(ev, (e) => e.stopPropagation());
    ta.addEventListener("blur", () => window.setTimeout(finish, 0));
    fit();
    ta.focus();
    ta.setSelectionRange(orig.indexOf("\n") < 0 ? orig.length : orig.indexOf("\n"), orig.indexOf("\n") < 0 ? orig.length : orig.indexOf("\n"));
    this.lastSource = ta;
  }
  /** 在题注的位置放一个输入框：回车保存，Esc 取消，点别处也保存 */
  editCaption(view, root, p) {
    const fig = root.querySelector(".ggi-figure");
    if (!fig || fig.querySelector(".ggi-cap-input")) return;
    const cap = fig.querySelector(".ggi-cap");
    cap?.addClass("is-hidden");
    const input = fig.createEl("input", { cls: "ggi-cap-input", attr: { type: "text", placeholder: t.captionPlaceholder } });
    input.value = p.block.meta.cap ?? "";
    let done = false;
    const finish = (save2) => {
      if (done) return;
      done = true;
      const v = input.value.trim();
      input.remove();
      cap?.removeClass("is-hidden");
      if (save2 && v !== (p.block.meta.cap ?? "")) this.setMeta(view, p, { cap: v || void 0 });
      view.focus();
    };
    input.addEventListener("keydown", (e) => {
      e.stopPropagation();
      if (e.isComposing) return;
      if (e.key === "Enter") {
        e.preventDefault();
        finish(true);
      } else if (e.key === "Escape") {
        e.preventDefault();
        finish(false);
      }
    });
    input.addEventListener("blur", () => finish(true));
    input.addEventListener("mousedown", (e) => e.stopPropagation());
    input.focus();
    input.select();
  }
};
function showDrop(mark, d) {
  mark.toggleClass("is-hidden", !d);
  if (!d) return;
  mark.toggleClass("is-bad", !d.ok);
  mark.style.setProperty("--x", `${d.rect.x}px`);
  mark.style.setProperty("--y", `${d.rect.y}px`);
  mark.style.setProperty("--w", `${d.rect.w}px`);
  mark.style.setProperty("--h", `${d.rect.h}px`);
  mark.setAttr("aria-label", d.ok ? "" : t.rowFull);
}
async function copyImage(shown) {
  try {
    const img = shown.dataset.full && shown.getAttribute("src") !== shown.dataset.full ? await loadSrc(shown.dataset.full) : shown;
    const c = createEl("canvas");
    c.width = img.naturalWidth;
    c.height = img.naturalHeight;
    c.getContext("2d").drawImage(img, 0, 0);
    const blob = await new Promise((r) => c.toBlob(r, "image/png"));
    if (!blob) throw new Error("no blob");
    await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
    new import_obsidian13.Notice(t.copied);
  } catch (e) {
    console.error("gogoga-image: copy image failed", e);
    new import_obsidian13.Notice(t.copyFailed);
  }
}
function loadSrc(src) {
  return new Promise((resolve, reject) => {
    const im = new Image();
    im.onload = () => resolve(im);
    im.onerror = reject;
    im.src = src;
  });
}
function linkPath(img) {
  let p = img.target.split("#")[0];
  if (img.kind === "md")
    try {
      p = decodeURIComponent(p);
    } catch {
    }
  return p;
}

// src/main.ts
var DEFAULTS = {
  live: true,
  reading: true,
  captionAlt: false,
  paste: true,
  template: DEFAULT_TEMPLATE,
  conflictCheck: true,
  conflictIgnored: [],
  annotColor: "#e5373b",
  annotSize: 1,
  annotRecent: [],
  localize: true,
  compress: "webp",
  quality: "high",
  thumbs: true,
  lastSeenVersion: ""
};
var IMAGE_EXT2 = /* @__PURE__ */ new Set([...EDITABLE, "gif", "svg", "bmp", "avif"]);
var GogogaImage = class extends import_obsidian14.Plugin {
  constructor() {
    super(...arguments);
    this.settings = { ...DEFAULTS };
    /** 测试用 */
    this.host = null;
    this.conflictNotice = null;
    this.pasteOpts = null;
    /** 测试用 */
    this.lastCleanup = null;
  }
  async onload() {
    this.settings = { ...DEFAULTS, ...await this.loadData() };
    setCaptionAlt(this.settings.captionAlt);
    const blocksField = makeBlocksField(() => this.settings.live);
    const host = new WidgetHost(this.app, (view) => view.state.field(blocksField, false) ?? []);
    this.host = host;
    this.registerEditorExtension(livePreviewImages(host, blocksField));
    this.registerEditorExtension(editHistory((p) => {
      const f = this.app.vault.getAbstractFileByPath(p);
      return f instanceof import_obsidian14.TFile ? f : null;
    }));
    this.registerMarkdownPostProcessor(readingProcessor({ app: this.app, enabled: () => this.settings.reading }));
    this.addSettingTab(new ImageSettingTab(this.app, this));
    host.annotPrefs = () => ({ color: this.settings.annotColor, size: this.settings.annotSize, recent: [...this.settings.annotRecent] });
    host.saveAnnotPrefs = (p) => {
      this.settings.annotColor = p.color;
      this.settings.annotSize = p.size;
      this.settings.annotRecent = p.recent ?? [];
      void this.saveData(this.settings);
    };
    const po = {
      app: this.app,
      enabled: () => this.settings.paste,
      template: () => this.settings.template,
      localize: () => this.settings.localize,
      compress: () => ({ fmt: this.settings.compress, q: this.settings.quality })
    };
    this.pasteOpts = po;
    this.registerEvent(this.app.workspace.on("editor-paste", (evt, editor, info) => onPasteOrDrop(po, evt, evt.clipboardData, editor, info)));
    this.registerEvent(this.app.workspace.on("editor-drop", (evt, editor, info) => onPasteOrDrop(po, evt, evt.dataTransfer, editor, info)));
    this.addCommand({
      id: "localize-note",
      name: t.cmdLocalize,
      editorCheckCallback: (checking, _editor, ctx) => {
        if (!ctx.file) return false;
        if (!checking) void localizeNote(po, ctx.file);
        return true;
      }
    });
    this.addCommand({ id: "cleanup-unused", name: t.cmdCleanup, callback: () => this.openCleanup() });
    const pluginDir = this.manifest.dir ?? `${this.app.vault.configDir}/plugins/${this.manifest.id}`;
    await initThumbs(this.app, pluginDir, () => this.settings.thumbs && this.settings.live);
    await initBackups(this.app, pluginDir);
    await initOrigins(this.app, pluginDir);
    this.registerEvent(this.app.vault.on("rename", (f, old) => {
      if (!(f instanceof import_obsidian14.TFile)) return;
      void renameBackup(old, f);
      void renameOrigin(old, f);
      renameEdits(old, f.path);
    }));
    const changed = (0, import_obsidian14.debounce)(() => {
      bumpImageEpoch();
      this.refreshAll();
    }, 150, true);
    this.registerEvent(this.app.vault.on("modify", (f) => {
      if (!(f instanceof import_obsidian14.TFile) || !IMAGE_EXT2.has(f.extension.toLowerCase())) return;
      markImageChanged(f.path);
      changed();
    }));
    this.app.workspace.onLayoutReady(() => {
      this.checkConflicts();
      window.setTimeout(() => {
        void pruneThumbs();
        void pruneBackups();
      }, 5e3);
      let pruned = false;
      const prune = () => {
        if (pruned) return;
        pruned = true;
        void pruneOrigins();
      };
      this.registerEvent(this.app.metadataCache.on("resolved", prune));
      window.setTimeout(prune, 6e4);
    });
  }
  onunload() {
    this.conflictNotice?.hide();
    stopThumbs();
    stopBackups();
    stopOrigins();
  }
  openCleanup() {
    const m = new CleanupModal(this.app);
    this.lastCleanup = m;
    m.open();
  }
  /** 有会冲突的图片插件就提示一次（不再提示的除外） */
  checkConflicts() {
    if (!this.settings.conflictCheck) return;
    this.conflictNotice?.hide();
    this.conflictNotice = noticeConflicts(this.app, this.settings.conflictIgnored, (ids) => {
      this.settings.conflictIgnored = ids;
      void this.saveData(this.settings);
    });
  }
  async saveSettings() {
    await this.saveData(this.settings);
    setCaptionAlt(this.settings.captionAlt);
    this.refreshAll();
  }
  /** 设置改了：编辑器重算图片块，阅读视图重画 */
  refreshAll() {
    this.app.workspace.iterateAllLeaves((leaf) => {
      const v = leaf.view;
      if (!(v instanceof import_obsidian14.MarkdownView)) return;
      const cm = v.editor.cm;
      cm?.dispatch({ effects: refreshEffect.of(null) });
      v.previewMode?.rerender(true);
    });
  }
};
var ImageSettingTab = class extends import_obsidian14.PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }
  display() {
    const el = this.containerEl;
    el.empty();
    const s = this.plugin.settings;
    const toggle = (name, desc, key) => new import_obsidian14.Setting(el).setName(name).setDesc(desc).addToggle(
      (tg) => tg.setValue(s[key]).onChange(async (v) => {
        s[key] = v;
        await this.plugin.saveSettings();
      })
    );
    new import_obsidian14.Setting(el).setName(t.headLayout).setHeading();
    toggle(t.settingsLive, t.settingsLiveDesc, "live");
    toggle(t.settingsReading, t.settingsReadingDesc, "reading");
    toggle(t.settingsCaptionAlt, t.settingsCaptionAltDesc, "captionAlt");
    new import_obsidian14.Setting(el).setName(t.headPaste).setHeading();
    toggle(t.settingsPaste, t.settingsPasteDesc, "paste");
    new import_obsidian14.Setting(el).setName(t.settingsTemplate).setDesc(t.settingsTemplateDesc).addText(
      (tx) => tx.setPlaceholder(DEFAULT_TEMPLATE).setValue(s.template).onChange(async (v) => {
        s.template = v.trim() || DEFAULT_TEMPLATE;
        await this.plugin.saveData(s);
      })
    );
    toggle(t.settingsLocalize, t.settingsLocalizeDesc, "localize");
    const quality = () => new import_obsidian14.Setting(el).setName(t.settingsQuality).setClass("ggi-set-quality").addDropdown(
      (d) => d.addOptions({ high: t.qualityHigh, medium: t.qualityMedium, low: t.qualityLow }).setValue(s.quality).onChange(async (v) => {
        s.quality = v;
        await this.plugin.saveData(s);
      })
    );
    let q = null;
    new import_obsidian14.Setting(el).setName(t.settingsCompress).setDesc(t.settingsCompressDesc).addDropdown(
      (d) => d.addOptions({ off: t.compressOff, jpeg: t.compressJpeg, webp: t.compressWebp }).setValue(s.compress).onChange(async (v) => {
        s.compress = v;
        await this.plugin.saveData(s);
        q?.settingEl.toggle(s.compress !== "off");
      })
    );
    q = quality();
    q.settingEl.toggle(s.compress !== "off");
    new import_obsidian14.Setting(el).setName(t.headTidy).setHeading();
    toggle(t.settingsThumbs, t.settingsThumbsDesc, "thumbs").addButton(
      (b) => b.setButtonText(t.thumbsClear(thumbCount())).onClick(async () => {
        const n = await pruneThumbs(true);
        new import_obsidian14.Notice(t.thumbsCleared(n));
        b.setButtonText(t.thumbsClear(thumbCount()));
      })
    );
    const bu = backupUsage();
    new import_obsidian14.Setting(el).setName(t.settingsBackups).setDesc(t.settingsBackupsDesc).addButton(
      (b) => b.setButtonText(t.backupsClear(bu.n, fmtSize(bu.bytes))).onClick(async () => {
        const n = await pruneBackups(true);
        new import_obsidian14.Notice(t.backupsCleared(n));
        const u = backupUsage();
        b.setButtonText(t.backupsClear(u.n, fmtSize(u.bytes)));
      })
    );
    new import_obsidian14.Setting(el).setName(t.settingsCleanup).setDesc(t.settingsCleanupDesc).addButton((b) => b.setButtonText(t.cleanupOpen).onClick(() => this.plugin.openCleanup()));
    new import_obsidian14.Setting(el).setName(t.headOther).setHeading();
    toggle(t.settingsConflict, t.settingsConflictDesc, "conflictCheck");
    const f = findConflicts(this.app);
    const box = el.createDiv({ cls: "ggi-conflict-setting" });
    if (f.paste.length + f.layout.length === 0) box.createEl("p", { text: t.conflictNone });
    else {
      describe(box, f);
      new import_obsidian14.Setting(box).addButton((b) => b.setButtonText(t.conflictOpen).onClick(() => openCommunityPlugins(this.app)));
    }
  }
};

/* nosourcemap */