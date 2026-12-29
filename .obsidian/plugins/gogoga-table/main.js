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
  default: () => TablePlugin
});
module.exports = __toCommonJS(main_exports);
var import_obsidian14 = require("obsidian");

// src/editor/i18n.ts
var zh = {
  insertRowAbove: "\u5728\u4E0A\u65B9\u63D2\u5165\u884C",
  insertCount: "\u63D2\u5165\u51E0\u884C / \u51E0\u5217\uFF0C\u53EF\u4EE5\u76F4\u63A5\u6539",
  insertRowsAbove: "\u5728\u4E0A\u65B9\u63D2\u5165 {n} \u884C",
  insertRowsBelow: "\u5728\u4E0B\u65B9\u63D2\u5165 {n} \u884C",
  insertColsLeft: "\u5728\u5DE6\u4FA7\u63D2\u5165 {n} \u5217",
  insertColsRight: "\u5728\u53F3\u4FA7\u63D2\u5165 {n} \u5217",
  duplicateRow: "\u590D\u5236\u6B64\u884C",
  duplicateCol: "\u590D\u5236\u6B64\u5217",
  sortAsc: "\u6309\u6B64\u5217\u5347\u5E8F\u6392\u5E8F",
  sortDesc: "\u6309\u6B64\u5217\u964D\u5E8F\u6392\u5E8F",
  addCheckbox: "\u53D8\u6210\u52FE\u9009\u6846",
  cmd_insertTable: "\u63D2\u5165\u8868\u683C",
  cmd_textToTable: "\u628A\u9009\u4E2D\u7684\u6587\u5B57\u8F6C\u6210\u8868\u683C",
  cmd_insert_row_above: "\u5728\u4E0A\u65B9\u63D2\u5165\u884C",
  cmd_insert_row_below: "\u5728\u4E0B\u65B9\u63D2\u5165\u884C",
  cmd_insert_col_left: "\u5728\u5DE6\u4FA7\u63D2\u5165\u5217",
  cmd_insert_col_right: "\u5728\u53F3\u4FA7\u63D2\u5165\u5217",
  cmd_duplicate_row: "\u590D\u5236\u5F53\u524D\u884C",
  cmd_duplicate_col: "\u590D\u5236\u5F53\u524D\u5217",
  cmd_delete_row: "\u5220\u9664\u5F53\u524D\u884C",
  cmd_delete_col: "\u5220\u9664\u5F53\u524D\u5217",
  cmd_sort_asc: "\u6309\u5F53\u524D\u5217\u5347\u5E8F\u6392\u5E8F",
  cmd_sort_desc: "\u6309\u5F53\u524D\u5217\u964D\u5E8F\u6392\u5E8F",
  cmd_merge_cells: "\u5408\u5E76\u9009\u4E2D\u7684\u683C\u5B50",
  cmd_unmerge_cells: "\u53D6\u6D88\u5408\u5E76",
  cmd_clear_cells: "\u6E05\u7A7A\u9009\u4E2D\u7684\u683C\u5B50",
  cmd_align_left: "\u9009\u4E2D\u7684\u5217\u5DE6\u5BF9\u9F50",
  cmd_align_center: "\u9009\u4E2D\u7684\u5217\u5C45\u4E2D",
  cmd_align_right: "\u9009\u4E2D\u7684\u5217\u53F3\u5BF9\u9F50",
  cmd_select_row: "\u9009\u4E2D\u6574\u884C",
  cmd_select_col: "\u9009\u4E2D\u6574\u5217",
  cmd_toggle_checkbox: "\u5207\u6362\u52FE\u9009\u6846",
  gridTitle: "\u63D2\u5165\u8868\u683C",
  gridHint: "{r} \u884C \xD7 {c} \u5217\uFF08\u542B\u8868\u5934\uFF09\xB7 \u65B9\u5411\u952E\u8C03\u6574\uFF0C\u56DE\u8F66\u63D2\u5165",
  removeCheckbox: "\u53BB\u6389\u52FE\u9009\u6846",
  insertRowBelow: "\u5728\u4E0B\u65B9\u63D2\u5165\u884C",
  insertColLeft: "\u5728\u5DE6\u4FA7\u63D2\u5165\u5217",
  insertColRight: "\u5728\u53F3\u4FA7\u63D2\u5165\u5217",
  deleteRow: "\u5220\u9664\u884C",
  deleteHeadRow: "\u5220\u9664\u8868\u5934\u884C\uFF08\u4E0B\u4E00\u884C\u53D8\u6210\u8868\u5934\uFF09",
  deleteCol: "\u5220\u9664\u5217",
  deleteRows: "\u5220\u9664 {n} \u884C",
  fmtBold: "\u52A0\u7C97",
  fmtItalic: "\u659C\u4F53",
  fmtStrike: "\u5220\u9664\u7EBF",
  fmtUnderline: "\u4E0B\u5212\u7EBF",
  fmtHighlight: "\u9AD8\u4EAE\uFF08==\u6587\u5B57==\uFF09",
  fmtTextColor: "\u6587\u5B57\u989C\u8272",
  fmtHighlightColor: "\u8367\u5149\u7B14",
  fmtClear: "\u6E05\u9664\u683C\u5F0F",
  mbDone: "\u5B8C\u6210",
  mbMenu: "\u8868\u683C\u83DC\u5355",
  mbUndo: "\u64A4\u9500",
  mbRedo: "\u91CD\u505A",
  mbLink: "\u63D2\u5165\u53CC\u94FE",
  mbCheckbox: "\u52FE\u9009\u6846",
  mbNewline: "\u683C\u5185\u6362\u884C",
  mbPrevCell: "\u4E0A\u4E00\u683C",
  mbNextCell: "\u4E0B\u4E00\u683C",
  palTextMore: "\u66F4\u591A\u6587\u5B57\u989C\u8272",
  palBgMore: "\u66F4\u591A\u8367\u5149\u7B14\u989C\u8272",
  palCommon: "\u5E38\u7528",
  palRecent: "\u6700\u8FD1\u4F7F\u7528",
  palAlpha: "\u900F\u660E\u5EA6",
  palCustom: "\u81EA\u5B9A\u4E49\u2026",
  palNoText: "\u53BB\u6389\u6587\u5B57\u989C\u8272",
  palNoHighlight: "\u53BB\u6389\u8367\u5149\u7B14",
  deleteCols: "\u5220\u9664 {n} \u5217",
  deleteTable: "\u5220\u9664\u8868\u683C",
  copyTable: "\u590D\u5236\u6574\u5F20\u8868\u683C",
  cutTable: "\u526A\u5207\u6574\u5F20\u8868\u683C",
  captionTitleChip: "\u8868\u6807\u9898",
  captionNoteChip: "\u8868\u6CE8",
  addCaptionTitle: "\u6DFB\u52A0\u8868\u6807\u9898",
  removeCaptionTitle: "\u53BB\u6389\u8868\u6807\u9898",
  addCaptionNote: "\u6DFB\u52A0\u8868\u6CE8",
  removeCaptionNote: "\u53BB\u6389\u8868\u6CE8",
  captionTitleText: "\u8868\u6807\u9898",
  captionNoteText: "\u8868\u6CE8",
  cutTableDone: "\u5DF2\u526A\u5207\u8868\u683C\uFF1A\u7C98\u5230\u522B\u5904\u4F1A\u4FDD\u7559\u989C\u8272\u3001\u5217\u5BBD\u3001\u5408\u5E76",
  copyMarkdown: "\u590D\u5236\u4E3A Markdown \u8868\u683C\uFF08\u4E0D\u5E26\u6837\u5F0F\uFF09",
  exportCsv: "\u5BFC\u51FA\u4E3A CSV",
  exportedCsv: "\u5DF2\u5BFC\u51FA CSV\uFF1A{path}",
  exportCsvFailed: "\u5BFC\u51FA CSV \u5931\u8D25\uFF1A{msg}",
  csvDefaultName: "\u8868\u683C",
  cmd_export_csv: "\u5BFC\u51FA\u5F53\u524D\u8868\u683C\u4E3A CSV",
  copyImage: "\u590D\u5236\u56FE\u7247",
  copiedImage: "\u5DF2\u590D\u5236\u56FE\u7247",
  deleteImage: "\u5220\u9664\u56FE\u7247",
  resizeImage: "\u62D6\u52A8\u8C03\u6574\u56FE\u7247\u5927\u5C0F\uFF0C\u53CC\u51FB\u6062\u590D\u9ED8\u8BA4\u5927\u5C0F",
  copiedTable: "\u5DF2\u590D\u5236\u8868\u683C\uFF1A\u7C98\u5230\u5176\u4ED6\u7B14\u8BB0\u4F1A\u4FDD\u7559\u989C\u8272\u3001\u5217\u5BBD\u3001\u5408\u5E76",
  copiedMarkdown: "\u5DF2\u590D\u5236 Markdown \u8868\u683C",
  indentTable: "\u589E\u52A0\u7F29\u8FDB\uFF08\u6302\u5230\u4E0A\u9762\u7684\u5217\u8868\u9879\u4E0B\uFF09",
  outdentTable: "\u51CF\u5C11\u7F29\u8FDB\uFF08\u79FB\u51FA\u5217\u8868\uFF09",
  moveRowUp: "\u4E0A\u79FB\u4E00\u884C",
  moveRowDown: "\u4E0B\u79FB\u4E00\u884C",
  moveColLeft: "\u5DE6\u79FB\u4E00\u5217",
  moveColRight: "\u53F3\u79FB\u4E00\u5217",
  align: "\u5BF9\u9F50",
  alignLeft: "\u5DE6\u5BF9\u9F50",
  alignCenter: "\u5C45\u4E2D",
  alignRight: "\u53F3\u5BF9\u9F50",
  vAlign_top: "\u9876\u7AEF\u5BF9\u9F50",
  vAlign_middle: "\u5782\u76F4\u5C45\u4E2D",
  vAlign_bottom: "\u5E95\u7AEF\u5BF9\u9F50",
  color: "\u5E95\u8272",
  noColor: "\u65E0\u5E95\u8272",
  autoWidth: "\u81EA\u52A8\u5217\u5BBD",
  setColWidth: "\u8BBE\u7F6E\u5217\u5BBD\u2026",
  freezeToCol: "\u51BB\u7ED3\u5230\u8FD9\u4E00\u5217\uFF08\u5DE6\u53F3\u6EDA\u52A8\u65F6\u4E0D\u52A8\uFF09",
  unfreezeCols: "\u53D6\u6D88\u51BB\u7ED3\u5217",
  whyFreezeLast: "\u6700\u540E\u4E00\u5217\u4E0D\u80FD\u51BB\u7ED3\uFF1A\u81F3\u5C11\u8981\u7559\u4E00\u5217\u80FD\u5DE6\u53F3\u6EDA\u52A8",
  truncText: "\u6587\u5B57\u8FC7\u957F\u65F6\u622A\u65AD\uFF08\u2026\uFF09",
  hideCol: "\u9690\u85CF\u8FD9\u4E00\u5217",
  hideCols: "\u9690\u85CF\u8FD9\u51E0\u5217",
  showCols: "\u663E\u793A\u5217",
  showAllCols: "\u663E\u793A\u5168\u90E8\u5217\uFF08{n}\uFF09",
  showHiddenCols: "\u663E\u793A\u9690\u85CF\u7684 {n} \u5217",
  hiddenColsNote: "\u8FD9\u91CC\u9690\u85CF\u4E86 {n} \u5217",
  whyLastCol: "\u81F3\u5C11\u8981\u7559\u4E00\u5217\u663E\u793A",
  autoRowHeight: "\u6062\u590D\u81EA\u52A8\u884C\u9AD8",
  rowResize: "\u62D6\u52A8\u6539\u884C\u9AD8\uFF0C\u53CC\u51FB\u6062\u590D\u81EA\u52A8",
  statsTitle: "\u9009\u4E2D\u683C\u5B50\u7684\u7EDF\u8BA1\uFF0C\u70B9\u6570\u5B57\u590D\u5236",
  statCopied: "\u5DF2\u590D\u5236 {v}",
  colWidthTitle: "\u5217\u5BBD\uFF08\u50CF\u7D20\uFF09",
  colWidthTitleN: "\u8FD9 {n} \u5217\u7684\u5BBD\u5EA6\uFF08\u50CF\u7D20\uFF09",
  colWidthHint: "\u586B 40\uFF5E2000 \u4E4B\u95F4\u7684\u6570\uFF0C\u9009\u4E2D\u7684\u5217\u90FD\u8BBE\u6210\u8FD9\u4E2A\u5BBD\u5EA6\u3002",
  clearCell: "\u6E05\u7A7A\u5185\u5BB9",
  editCell: "\u7F16\u8F91\u5355\u5143\u683C",
  mergeCells: "\u5408\u5E76\u5355\u5143\u683C",
  dragToSelect: "\u957F\u6309\u683C\u5B50\u540E\u62D6\u52A8\u53EF\u591A\u9009",
  fill: "\u62D6\u52A8\u6309\u89C4\u5F8B\u586B\u5145\uFF0C\u6309\u4F4F \u2325 \u7167\u6284",
  tableMenu: "\u8868\u683C\u8BBE\u7F6E",
  fullscreen: "\u5168\u5C4F\u67E5\u770B",
  exitFullscreen: "\u9000\u51FA\u5168\u5C4F\uFF08Esc\uFF09",
  tableStyle: "\u6837\u5F0F",
  colWidthRow: "\u5217\u5BBD",
  widthChipEven: "\u5E73\u5747",
  widthChipFit: "\u6491\u6EE1",
  widthChipAuto: "\u81EA\u52A8",
  widthChipLock: "\u9501\u5B9A",
  rowSpacing: "\u884C\u8DDD",
  style_default: "\u7F51\u683C",
  styleIsDefault: "\uFF08\u8BBE\u7F6E\u91CC\u9009\u7684\uFF09",
  styleTipSep: "\uFF1A",
  styleTip_default: "\u6A2A\u7AD6\u7EBF\u90FD\u6709\uFF0C\u8868\u5934\u6D45\u5E95",
  styleTip_minimal: "\u53EA\u6709\u6A2A\u7EBF",
  styleTip_academic: "\u9876\u7EBF\u3001\u8868\u5934\u4E0B\u7684\u7EBF\u3001\u5E95\u7EBF\u4E09\u6761\u6A2A\u7EBF",
  styleTip_borderless: "\u4E00\u6761\u7EBF\u90FD\u6CA1\u6709\uFF0C\u7F16\u8F91\u65F6\u9F20\u6807\u79FB\u4E0A\u53BB\u663E\u793A\u6DE1\u6DE1\u7684\u865A\u7EBF",
  styleTip_theme: "\u7EBF\u548C\u8868\u5934\u989C\u8272\u7528\u5F53\u524D\u4E3B\u9898\u7ED9\u8868\u683C\u8BBE\u7684",
  zebra: "\u6591\u9A6C\u7EB9\uFF08\u9694\u884C\u6362\u8272\uFF09",
  style_minimal: "\u6781\u7B80",
  style_academic: "\u4E09\u7EBF\u8868",
  style_borderless: "\u65E0\u8FB9\u6846",
  style_theme: "\u4E3B\u9898",
  textColor: "\u6587\u5B57\u989C\u8272",
  fontSize: "\u6587\u5B57\u5927\u5C0F",
  tableFontSize: "\u6587\u5B57\u5927\u5C0F",
  fontSize_xs: "\u5F88\u5C0F",
  fontSize_s: "\u5C0F",
  fontSize_m: "\u6B63\u5E38",
  fontSize_l: "\u5927",
  fontSize_xl: "\u5F88\u5927",
  calcTitle: "\u5408\u8BA1",
  calc_sum: "\u6C42\u548C",
  calc_avg: "\u5E73\u5747",
  calc_count: "\u8BA1\u6570",
  calc_max: "\u6700\u5927",
  calc_min: "\u6700\u5C0F",
  calc_none: "\u4E0D\u5408\u8BA1",
  totalLabel: "\u5408\u8BA1",
  totalLabelMixed: "\u7EDF\u8BA1",
  fxOn: "\u8BBE\u4E3A\u8BA1\u7B97\u5217\u2026",
  fxEdit: "\u7F16\u8F91\u516C\u5F0F\u2026",
  fxOff: "\u53D6\u6D88\u8BA1\u7B97\u5217",
  fxThisCol: "\u8FD9\u4E00\u5217",
  fxInsert: "\u70B9\u4E00\u4E0B\u63D2\u5165\uFF1A",
  fxNoNames: "\u522B\u7684\u5217\u90FD\u6CA1\u6709\u80FD\u5F15\u7528\u7684\u5217\u540D\uFF08\u4E0D\u80FD\u662F\u7A7A\u7684\u3001\u4E0D\u80FD\u91CD\u540D\uFF09",
  fxHint: "\u5217\u540D\u7528\u82B1\u62EC\u53F7\u62EC\u8D77\u6765\uFF1B\u53EF\u4EE5\u7528 + \u2212 \xD7 \xF7 ( )  SUM AVG MIN MAX ROUND",
  fxPlaces: "\u5C0F\u6570\u4F4D",
  fxAuto: "\u81EA\u52A8",
  closeImage: "\u5173\u95ED",
  rotateImage: "\u65CB\u8F6C 90\xB0\uFF08\u4E0D\u6539\u56FE\u7247\uFF09",
  fxStart: "\u5199\u4E00\u4E2A\u516C\u5F0F\uFF0C\u6BD4\u5982 {\u5355\u4EF7} * {\u6570\u91CF}",
  fxPreview: "\u7B2C 1 \u884C\uFF1A{expr} = {v}",
  fxPreviewEmpty: "\u7B2C 1 \u884C\uFF1A\u7ED3\u679C\u4E3A\u7A7A\uFF08{why}\uFF09",
  fxNoRows: "\u8FD8\u6CA1\u6709\u6570\u636E\u884C",
  fxBlank: "\u7A7A",
  fxOk: "\u786E\u5B9A",
  fxCancel: "\u53D6\u6D88",
  fxLocked: "\u8FD9\u4E00\u5217\u7531\u516C\u5F0F\u7B97\u51FA\uFF0C\u5728\u5217\u83DC\u5355\u91CC\u6539\u516C\u5F0F",
  fxBadgeTitle: "\u8BA1\u7B97\u5217\uFF1A{f}",
  fxErr_empty: "\u8FD8\u6CA1\u5199\u516C\u5F0F",
  fxErr_syntax: "\u516C\u5F0F\u5199\u5F97\u4E0D\u5BF9",
  fxErr_paren: "\u62EC\u53F7\u6CA1\u914D\u5BF9",
  fxErr_brace: "\u82B1\u62EC\u53F7\u6CA1\u914D\u5BF9\uFF1A\u5217\u540D\u8981\u5199\u6210 {\u5217\u540D}",
  fxErr_func: "\u6CA1\u6709\u300C{name}\u300D\u8FD9\u4E2A\u51FD\u6570",
  fxErr_args: "{name} \u7684\u53C2\u6570\u4E2A\u6570\u4E0D\u5BF9",
  fxErr_unknownCol: "\u627E\u4E0D\u5230\u5217\u300C{name}\u300D",
  fxErr_ambiguous: "\u6709\u597D\u51E0\u5217\u90FD\u53EB\u300C{name}\u300D\uFF0C\u5148\u6539\u4E2A\u540D",
  fxErr_self: "\u516C\u5F0F\u4E0D\u80FD\u5F15\u7528\u8FD9\u4E00\u5217\u81EA\u5DF1",
  fxErr_cycle: "\u51E0\u4E2A\u8BA1\u7B97\u5217\u4E92\u76F8\u5F15\u7528\uFF0C\u7ED5\u6210\u4E86\u4E00\u5708",
  fxEmpty_input: "\u300C{name}\u300D\u662F\u7A7A\u7684\u6216\u4E0D\u662F\u6570\u5B57",
  fxEmpty_div0: "\u9664\u4EE5 0",
  colType: "\u5217\u7C7B\u578B\uFF1A{v}",
  colTypeTitle: "\u5217\u7C7B\u578B",
  colTypeFx: "\u8BA1\u7B97\u7ED3\u679C\u7684\u683C\u5F0F",
  kind_text: "\u666E\u901A\u6587\u5B57",
  kind_status: "\u72B6\u6001\uFF08\u5355\u9009\uFF09",
  kind_multi: "\u591A\u9009\u6807\u7B7E",
  kind_date: "\u65E5\u671F",
  kind_num: "\u6570\u5B57",
  kind_bar: "\u8FDB\u5EA6\u6761",
  kind_enc: "\u52A0\u5BC6",
  encUnlock: "\u8F93\u5165\u4E3B\u5BC6\u7801\u67E5\u770B",
  encShow: "\u663E\u793A\u660E\u6587",
  encHide: "\u9690\u85CF\u660E\u6587",
  encCopy: "\u590D\u5236\u660E\u6587",
  encCopied: "\u5DF2\u590D\u5236\uFF0C30 \u79D2\u540E\u4ECE\u526A\u8D34\u677F\u6E05\u9664",
  encPlain: "\u8FD9\u683C\u8FD8\u6CA1\u52A0\u5BC6\uFF1A\u5728\u5217\u83DC\u5355\u91CC\u70B9\u300C\u52A0\u5BC6\u8FD9\u4E00\u5217\u300D",
  encForeign: "\u5F53\u524D\u4E3B\u5BC6\u7801\u89E3\u4E0D\u5F00\u8FD9\u683C\uFF08\u53EF\u80FD\u662F\u7528\u522B\u7684\u5BC6\u7801\u52A0\u5BC6\u7684\uFF09",
  encNoHost: "\u8FD9\u91CC\u4E0D\u80FD\u89E3\u9501\u52A0\u5BC6\u5217\uFF0C\u8BF7\u5728\u7B14\u8BB0\u91CC\u6253\u5F00\u8868\u683C",
  encNotSaved: "\u6CA1\u6709\u89E3\u9501\uFF0C\u52A0\u5BC6\u5217\u7684\u6539\u52A8\u6CA1\u6709\u4FDD\u5B58",
  encChanged: "\u52A0\u5BC6\u65F6\u8868\u683C\u88AB\u6539\u52A8\u4E86\uFF0C\u8FD9\u683C\u6CA1\u6709\u4FDD\u5B58\uFF0C\u8BF7\u91CD\u65B0\u8F93\u5165",
  encSealCol: "\u52A0\u5BC6\u8FD9\u4E00\u5217",
  encRekey: "\u66F4\u6539\u4E3B\u5BC6\u7801",
  encRekeyTitle: "\u8BBE\u7F6E\u65B0\u7684\u4E3B\u5BC6\u7801",
  encRekeyConfirm: "\u5C06\u7528\u65B0\u7684\u4E3B\u5BC6\u7801\u91CD\u65B0\u52A0\u5BC6 {f} \u7BC7\u7B14\u8BB0\u91CC\u7684 {n} \u6BB5\u5185\u5BB9\uFF08\u8868\u683C\u7684\u52A0\u5BC6\u683C\u5B50\uFF0C\u4EE5\u53CA Meld Encrypt \u7528\u540C\u4E00\u4E2A\u5BC6\u7801\u52A0\u5BC6\u7684\u884C\u5185\u5185\u5BB9\uFF09\u3002\u6574\u7BC7\u52A0\u5BC6\u7684 .mdenc \u6587\u4EF6\u4E0D\u4F1A\u6539\u3002\u7EE7\u7EED\uFF1F",
  encRekeyOther: "\u53E6\u6709 {n} \u6BB5\u7528\u7684\u4E0D\u662F\u5F53\u524D\u4E3B\u5BC6\u7801\uFF0C\u4E0D\u4F1A\u6539\u52A8\u3002",
  encRekeyGo: "\u7EE7\u7EED",
  encRekeyFailed: "\u6709\u5185\u5BB9\u91CD\u65B0\u52A0\u5BC6\u5931\u8D25\uFF0C\u6CA1\u6709\u6539\u52A8\u4EFB\u4F55\u7B14\u8BB0\uFF0C\u4E3B\u5BC6\u7801\u6CA1\u53D8",
  encRekeyDone: "\u4E3B\u5BC6\u7801\u5DF2\u66F4\u6539\uFF1A{f} \u7BC7\u7B14\u8BB0\u91CC\u7684 {n} \u6BB5\u5185\u5BB9\u5DF2\u91CD\u65B0\u52A0\u5BC6\u3002",
  encRekeyKeychain: "\u94A5\u5319\u4E32\u91CC\u5B58\u7684\u4E3B\u5BC6\u7801\u4E5F\u8981\u6539\u6210\u65B0\u7684\u3002",
  encForget: "\u5FD8\u8BB0\u4E3B\u5BC6\u7801\uFF0C\u91CD\u65B0\u8BBE\u7F6E",
  encForgotLink: "\u5FD8\u4E86\u4E3B\u5BC6\u7801\uFF1F",
  encForgetConfirm: "\u4E0D\u77E5\u9053\u539F\u6765\u7684\u4E3B\u5BC6\u7801\uFF0C\u4E5F\u53EF\u4EE5\u91CD\u65B0\u8BBE\u7F6E\u4E00\u4E2A\uFF0C\u4F46\u539F\u6765\u7684\u4E3B\u5BC6\u7801\u52A0\u5BC6\u7684\u5185\u5BB9\u5C31\u518D\u4E5F\u89E3\u4E0D\u5F00\u4E86\uFF1A\u5E93\u91CC {f} \u7BC7\u7B14\u8BB0\u4E2D\u6709 {n} \u6BB5\u52A0\u5BC6\u5185\u5BB9\uFF0C\u5B83\u4EEC\u4F1A\u539F\u6837\u7559\u5728\u7B14\u8BB0\u91CC\uFF0C\u65B0\u4E3B\u5BC6\u7801\u89E3\u4E0D\u5F00\u3002\u786E\u5B9A\u91CD\u65B0\u8BBE\u7F6E\uFF1F",
  encForgetConfirmEmpty: "\u5E93\u91CC\u6CA1\u6709\u627E\u5230\u52A0\u5BC6\u5185\u5BB9\u3002\u91CD\u65B0\u8BBE\u7F6E\u4E00\u4E2A\u4E3B\u5BC6\u7801\uFF1F",
  encForgetGo: "\u91CD\u65B0\u8BBE\u7F6E",
  encForgetDone: "\u5DF2\u8BBE\u7F6E\u65B0\u7684\u4E3B\u5BC6\u7801\u3002",
  encCell: "\u52A0\u5BC6",
  decryptCell: "\u53D6\u6D88\u52A0\u5BC6",
  encDecryptCellConfirm: "\u628A\u9009\u4E2D\u7684\u683C\u5B50\u89E3\u5BC6\u6210\u660E\u6587\u5199\u56DE\u7B14\u8BB0\uFF1F\u4E4B\u540E\u4E0D\u7528\u4E3B\u5BC6\u7801\u4E5F\u80FD\u770B\u5230\u8FD9\u4E9B\u5185\u5BB9\u3002",
  encLock: "\u9501\u5B9A\u52A0\u5BC6\u5185\u5BB9",
  encDecryptConfirm: "\u628A\u8FD9\u4E00\u5217\u89E3\u5BC6\u6210\u660E\u6587\u5199\u56DE\u7B14\u8BB0\uFF1F\u4E4B\u540E\u4E0D\u7528\u4E3B\u5BC6\u7801\u4E5F\u80FD\u770B\u5230\u8FD9\u4E9B\u5185\u5BB9\u3002",
  encDecryptOk: "\u89E3\u5BC6",
  encForeignAbort: "\u8FD9\u4E00\u5217\u6709\u683C\u5B50\u7528\u5F53\u524D\u4E3B\u5BC6\u7801\u89E3\u4E0D\u5F00\uFF0C\u6CA1\u6709\u8F6C\u6362",
  encSetupTitle: "\u8BBE\u7F6E\u4E3B\u5BC6\u7801",
  encSetupDesc: "\u6240\u6709\u8868\u683C\u7684\u52A0\u5BC6\u5217\u90FD\u7528\u8FD9\u4E2A\u5BC6\u7801\u3002\u5FD8\u4E86\u5C31\u518D\u4E5F\u89E3\u4E0D\u5F00\uFF0C\u6CA1\u6709\u4EFB\u4F55\u627E\u56DE\u529E\u6CD5\u3002",
  encPassword: "\u4E3B\u5BC6\u7801",
  encPassword2: "\u518D\u8F93\u4E00\u904D",
  encHint: "\u63D0\u793A\uFF08\u53EF\u4E0D\u586B\uFF0C\u63D0\u793A\u672C\u8EAB\u4E0D\u52A0\u5BC6\uFF09",
  encMismatch: "\u4E24\u6B21\u8F93\u5165\u7684\u4E0D\u4E00\u6837",
  encEmpty: "\u5BC6\u7801\u4E0D\u80FD\u4E3A\u7A7A",
  encUnlockTitle: "\u8F93\u5165\u4E3B\u5BC6\u7801",
  encKeychainWrong: "\u94A5\u5319\u4E32\u91CC\u5B58\u7684\u4E0D\u662F\u4E3B\u5BC6\u7801\uFF0C\u6CA1\u6709\u7528\u4E0A\u3002\u4E3B\u5BC6\u7801\u662F\u7B2C\u4E00\u6B21\u52A0\u5BC6\u65F6\u8BBE\u7684\u90A3\u4E2A\uFF1B\u60F3\u6362\u4E3B\u5BC6\u7801\u7528\u547D\u4EE4\u300C\u66F4\u6539\u4E3B\u5BC6\u7801\u300D\u3002",
  encWrong: "\u5BC6\u7801\u4E0D\u5BF9",
  encHintIs: "\u63D0\u793A\uFF1A{v}",
  encOk: "\u786E\u5B9A",
  encCancel: "\u53D6\u6D88",
  dateStyle: "\u5199\u6CD5",
  dateLink: "\u65E5\u8BB0\u94FE\u63A5 [[2026-11-17]]",
  numFormat: "\u6570\u5B57\u683C\u5F0F",
  numGroup: "\u5343\u5206\u4F4D 1,234",
  numPercent: "\u767E\u5206\u6BD4 12%",
  numCurrency: "\u8D27\u5E01",
  numNone: "\u65E0",
  numDecimals: "\u5C0F\u6570",
  numAuto: "\u81EA\u52A8",
  calPrev: "\u4E0A\u4E2A\u6708",
  calNext: "\u4E0B\u4E2A\u6708",
  calMonth: "{y}\u5E74{m}\u6708",
  calWeekStart: "1",
  calWeekdays: "\u65E5,\u4E00,\u4E8C,\u4E09,\u56DB,\u4E94,\u516D",
  calToday: "\u4ECA\u5929",
  calClear: "\u6E05\u7A7A",
  notDate: "\u4E0D\u662F\u65E5\u671F\uFF1A\u65E5\u5386\u548C\u6309\u65E5\u671F\u6392\u5E8F\u4E0D\u8BA4\u5B83",
  statusColor: "\u300C{v}\u300D\u7684\u989C\u8272",
  optEdit: "\u7F16\u8F91\u9009\u9879\u2026",
  optApplyPreset: "\u5957\u7528\u9884\u8BBE\u2026",
  optNoPreset: "\u8FD8\u6CA1\u6709\u9884\u8BBE\uFF1A\u5728 gogoga Table \u8BBE\u7F6E\u7684\u300C\u72B6\u6001\u5217\u9884\u8BBE\u300D\u91CC\u6DFB\u52A0\uFF0C\u6216\u5728\u300C\u7F16\u8F91\u9009\u9879\u300D\u91CC\u628A\u8FD9\u4E00\u5217\u5B58\u6210\u9884\u8BBE",
  optPresetApplied: "\u5DF2\u5957\u7528\u9884\u8BBE\u300C{v}\u300D",
  optPresetTitle: "\u5957\u7528\u9884\u8BBE\uFF08\u9884\u8BBE\u7684\u9009\u9879\u6309\u9884\u8BBE\u7684\u987A\u5E8F\u3001\u989C\u8272\u6392\u5728\u524D\u9762\uFF09",
  optPresetNoName: "\u672A\u547D\u540D",
  optTitle: "\u300C{c}\u300D\u7684\u9009\u9879",
  optTitleCol: "\u8FD9\u4E00\u5217\u7684\u9009\u9879",
  optAddPlaceholder: "\u6DFB\u52A0\u9009\u9879\uFF0C\u6309\u56DE\u8F66",
  optAddBtn: "\u6DFB\u52A0",
  optHint: "\u62D6\u5DE6\u8FB9\u7684\u628A\u624B\u6392\u987A\u5E8F\uFF0C\u987A\u5E8F\u5C31\u662F\u4E0B\u62C9\u91CC\u7684\u987A\u5E8F\u3002\u6539\u540D\u65F6\u6574\u5217\u5199\u7740\u5B83\u7684\u683C\u5B50\u4E00\u8D77\u6539\uFF0C\u6539\u6210\u5DF2\u6709\u7684\u540D\u5B57\u4F1A\u5E76\u8FDB\u53BB\uFF1B\u5220\u9664\u53EA\u53BB\u6389\u9009\u9879\uFF0C\u4E0D\u6539\u683C\u5B50\u3002",
  optSavePreset: "\u5B58\u4E3A\u9884\u8BBE",
  optPresetSaved: "\u5DF2\u5B58\u6210\u9884\u8BBE\u300C{v}\u300D\uFF0C\u53EF\u4EE5\u5728 gogoga Table \u8BBE\u7F6E\u91CC\u6539",
  optDone: "\u5B8C\u6210",
  optEmpty: "\u8FD8\u6CA1\u6709\u9009\u9879",
  optDrag: "\u62D6\u52A8\u6392\u5E8F",
  optColor: "\u6362\u989C\u8272",
  optUsed: "{n} \u4E2A\u683C\u5B50\u5728\u7528",
  optDelete: "\u5220\u9664\u9009\u9879",
  whyOptInUse: "\u8FD8\u6709 {n} \u4E2A\u683C\u5B50\u5199\u7740\u300C{v}\u300D\uFF0C\u5220\u4E86\u4E5F\u4F1A\u88AB\u6536\u56DE\u6765\uFF1A\u5148\u6539\u6389\u8FD9\u4E9B\u683C\u5B50\uFF0C\u6216\u8005\u628A\u5B83\u6539\u540D\u6210\u522B\u7684\u9009\u9879\u3001\u5E76\u8FDB\u53BB",
  optMerged: "\u5DF2\u628A\u300C{a}\u300D\u5E76\u8FDB\u300C{b}\u300D",
  presetSetting: "\u72B6\u6001\u5217\u9884\u8BBE",
  presetSettingDesc: "\u63D0\u524D\u5B9A\u597D\u5E38\u7528\u7684\u9009\u9879\u548C\u989C\u8272\uFF08\u6BD4\u5982\u300C\u672A\u5F00\u59CB\u3001\u8FDB\u884C\u4E2D\u3001\u5B8C\u6210\u300D\uFF09\u3002\u628A\u4E00\u5217\u8BBE\u6210\u72B6\u6001\u5217\u6216\u591A\u9009\u5217\u65F6\uFF0C\u5217\u6807\u9898\u5BF9\u4E0A\u4E86\u5C31\u81EA\u52A8\u5957\u7528\uFF1B\u4E5F\u53EF\u4EE5\u5728\u5217\u83DC\u5355\u91CC\u300C\u5957\u7528\u9884\u8BBE\u300D\uFF0C\u6216\u5728\u300C\u7F16\u8F91\u9009\u9879\u300D\u91CC\u628A\u73B0\u6210\u7684\u4E00\u5217\u5B58\u6210\u9884\u8BBE\u3002\u6807\u9898\u5BF9\u4E0A\u4E86\u4E5F\u4E0D\u4F1A\u628A\u666E\u901A\u5217\u6539\u6210\u72B6\u6001\u5217\u3002",
  presetManage: "\u7BA1\u7406\u9884\u8BBE",
  presetTitle: "\u72B6\u6001\u5217\u9884\u8BBE",
  presetIntro: "\u628A\u4E00\u5217\u8BBE\u6210\u72B6\u6001\u5217\u6216\u591A\u9009\u5217\u65F6\uFF0C\u6309\u5217\u6807\u9898\u627E\u7B2C\u4E00\u4E2A\u5BF9\u4E0A\u7684\u9884\u8BBE\uFF0C\u9009\u9879\u6309\u8FD9\u91CC\u7684\u987A\u5E8F\u548C\u989C\u8272\u6392\u5728\u524D\u9762\uFF0C\u683C\u5B50\u91CC\u5DF2\u6709\u7684\u503C\u63A5\u5728\u540E\u9762\u3002\u6807\u9898\u53EF\u4EE5\u5199\u51E0\u4E2A\uFF0C\u7528\u9017\u53F7\u9694\u5F00\uFF0C\u4E0D\u5206\u5927\u5C0F\u5199\u3002",
  presetEmpty: "\u8FD8\u6CA1\u6709\u9884\u8BBE\u3002",
  presetEq: "\u6807\u9898\u7B49\u4E8E",
  presetHas: "\u6807\u9898\u5305\u542B",
  presetTextPlaceholder: "\u6BD4\u5982\uFF1A\u72B6\u6001, Status",
  presetDelete: "\u5220\u9664\u8FD9\u4E2A\u9884\u8BBE",
  presetUp: "\u4E0A\u79FB",
  presetDown: "\u4E0B\u79FB",
  presetAdd: "\u6DFB\u52A0\u9884\u8BBE",
  defaultText: "\u9ED8\u8BA4\u6587\u5B57\u989C\u8272",
  foldTable: "\u6298\u53E0\u8868\u683C\uFF08\u53EA\u663E\u793A\u8868\u5934\uFF09",
  lockColWidth: "\u9501\u5B9A\u5217\u5BBD",
  whyColLocked: "\u5217\u5BBD\u5DF2\u9501\u5B9A\uFF1A\u5728\u8868\u683C\u83DC\u5355\u91CC\u53D6\u6D88\u300C\u9501\u5B9A\u5217\u5BBD\u300D\u540E\u624D\u80FD\u6539",
  unfoldRows: "\u25B8 \u5C55\u5F00 {n} \u884C",
  headerColumn: "\u7B2C\u4E00\u5217\u4F5C\u4E3A\u6807\u9898\u5217",
  freezeHeaderCol: "\u51BB\u7ED3\u6807\u9898\u5217\uFF08\u5DE6\u53F3\u6EDA\u52A8\u65F6\u4E0D\u52A8\uFF09",
  headerRows: "\u8868\u5934\u884C\u6570",
  headerRowsN: "{n} \u884C",
  headerRowsNone: "\u6CA1\u6709\u8868\u5934\uFF08\u7B2C\u4E00\u884C\u4E5F\u662F\u666E\u901A\u7684\u884C\uFF09",
  distributeCols: "\u5E73\u5747\u5206\u5E03\u5217\u5BBD",
  fitWidth: "\u6491\u6EE1\u9875\u9762\u5BBD\u5EA6",
  density_comfortable: "\u8212\u9002",
  density_compact: "\u7D27\u51D1",
  alignAllLeft: "\u6574\u8868\u5DE6\u5BF9\u9F50",
  alignAllCenter: "\u6574\u8868\u5C45\u4E2D",
  alignAllRight: "\u6574\u8868\u53F3\u5BF9\u9F50",
  vAlignAll_top: "\u6574\u8868\u9876\u7AEF\u5BF9\u9F50",
  vAlignAll_middle: "\u6574\u8868\u5782\u76F4\u5C45\u4E2D",
  vAlignAll_bottom: "\u6574\u8868\u5E95\u7AEF\u5BF9\u9F50",
  autoWidthAll: "\u6240\u6709\u5217\u6062\u590D\u81EA\u52A8\u5BBD\u5EA6",
  clearAllBg: "\u6E05\u9664\u6240\u6709\u989C\u8272",
  unmergeCells: "\u53D6\u6D88\u5408\u5E76",
  addRow: "\u52A0\u4E00\u884C",
  addCol: "\u52A0\u4E00\u5217",
  addColFirst: "\u5728\u6700\u524D\u9762\u52A0\u4E00\u5217",
  addRowFirst: "\u5728\u8868\u5934\u4E0B\u9762\u52A0\u4E00\u884C",
  rowMenu: "\u884C\u64CD\u4F5C",
  colMenu: "\u5217\u64CD\u4F5C",
  resize: "\u62D6\u52A8\u6539\u5217\u5BBD\uFF0C\u53CC\u51FB\u81EA\u52A8",
  gray: "\u7070",
  red: "\u7EA2",
  orange: "\u6A59",
  yellow: "\u9EC4",
  green: "\u7EFF",
  blue: "\u84DD",
  purple: "\u7D2B",
  stylesMissing: "gogoga Table \u7684\u6837\u5F0F\u6587\u4EF6 styles.css \u6CA1\u6709\u52A0\u8F7D\uFF0C\u8868\u683C\u4F1A\u663E\u793A\u9519\u4E71\uFF08\u8868\u683C\u4E0B\u9762\u591A\u51FA\u4E00\u6392\u6309\u94AE\u3001\u6BCF\u884C\u5F88\u9AD8\uFF09\u3002\u8BF7\u770B\u4E00\u4E0B\u63D2\u4EF6\u6587\u4EF6\u5939 {dir} \u91CC\u6709\u6CA1\u6709 styles.css\uFF0C\u6216\u8005\u5728\u300C\u8BBE\u7F6E \u2192 \u7B2C\u4E09\u65B9\u63D2\u4EF6\u300D\u91CC\u5378\u8F7D\u540E\u91CD\u65B0\u5B89\u88C5\u3002",
  whyHeadRowsFew: "\u8868\u683C\u884C\u6570\u4E0D\u591F\uFF1A\u8868\u5934\u8BBE\u6210 {n} \u884C\u540E\u5C31\u6CA1\u6709\u6570\u636E\u884C\u4E86",
  whyHeadRowsMerge: "\u6709\u5408\u5E76\u7684\u683C\u5B50\u8DE8\u8FC7\u8868\u5934\u7684\u8FB9\u754C\uFF0C\u8868\u5934\u8BBE\u4E0D\u6210 {n} \u884C\u3002\u5148\u53D6\u6D88\u8FD9\u4E2A\u5408\u5E76",
  whyFoldNoRows: "\u8868\u683C\u53EA\u6709\u8868\u5934\uFF0C\u6CA1\u6709\u53EF\u4EE5\u6298\u53E0\u7684\u884C",
  whyFoldNoHead: "\u6CA1\u6709\u8868\u5934\uFF1A\u6298\u53E0\u540E\u53EA\u663E\u793A\u8868\u5934\uFF0C\u5148\u628A\u8868\u5934\u884C\u6570\u8BBE\u6210 1 \u884C\u4EE5\u4E0A",
  whyDupHead: "\u8868\u5934\u884C\u4E0D\u80FD\u590D\u5236",
  whySortEnc: "\u52A0\u5BC6\u5217\u4E0D\u80FD\u6392\u5E8F",
  whySortMerge: "\u6709\u8DE8\u884C\u5408\u5E76\u7684\u683C\u5B50\uFF0C\u6392\u5E8F\u4F1A\u628A\u5B83\u62C6\u4E71\u3002\u5148\u53D6\u6D88\u5408\u5E76\u518D\u6392\u5E8F",
  whyMergeHead: "\u9009\u533A\u8DE8\u8FC7\u4E86\u8868\u5934\uFF0C\u8868\u5934\u548C\u6570\u636E\u884C\u4E0D\u80FD\u5408\u5E76\u5728\u4E00\u8D77",
  whyCheckboxMulti: "\u9009\u4E2D\u4E86\u591A\u4E2A\u683C\u5B50\uFF0C\u52FE\u9009\u6846\u4E00\u6B21\u53EA\u80FD\u52A0\u5230\u4E00\u4E2A\u683C\u5B50",
  insertLink: "\u63D2\u5165\u8D85\u94FE\u63A5",
  searchRows: "\u5728\u8868\u683C\u91CC\u641C\u7D22",
  cardView: "\u5361\u7247\u89C6\u56FE",
  tableView: "\u8868\u683C\u89C6\u56FE",
  cardSettings: "\u5361\u7247\u8BBE\u7F6E",
  cardFields: "\u5361\u7247\u91CC\u663E\u793A\u7684\u5217",
  cardTitleCol: "\uFF08\u6807\u9898\uFF09",
  cardMergedCol: "\u6709\u4E0A\u4E0B\u5408\u5E76\uFF0C\u4E0D\u5728\u5361\u7247\u91CC\u663E\u793A",
  cardCover: "\u5C01\u9762",
  cardCoverAuto: "\u81EA\u52A8\uFF08\u56FE\u7247\u5217\uFF09",
  cardCoverNone: "\u4E0D\u8981\u5C01\u9762",
  cardWidth: "\u5361\u7247\u5BBD\u5EA6",
  cardWidthN: "\u6700\u5C0F {n} \u50CF\u7D20",
  cardWidthCustom: "\u81EA\u5B9A\u4E49\u2026",
  cardWidthTitle: "\u5361\u7247\u6700\u5C0F\u5BBD\u5EA6\uFF08\u50CF\u7D20\uFF09",
  cardWidthHint: "\u586B 120\uFF5E800 \u4E4B\u95F4\u7684\u6570\uFF1B\u4E00\u884C\u653E\u51E0\u5F20\u6309\u9762\u677F\u5BBD\u5EA6\u81EA\u52A8\u6392\u3002",
  cardUntitled: "\u672A\u547D\u540D",
  cardEmpty: "\u6CA1\u6709\u53EF\u4EE5\u663E\u793A\u7684\u884C",
  unfoldCards: "\u25B8 \u5C55\u5F00 {n} \u5F20\u5361\u7247",
  filterPlaceholder: "\u641C\u7D22\u8FD9\u5F20\u8868\uFF0C\u53EA\u663E\u793A\u5BF9\u4E0A\u7684\u884C",
  filterCount: "{n} / {total} \u884C",
  filterTotalNote: " \xB7 \u5408\u8BA1\u6309\u5168\u90E8\u884C\u7B97",
  filterClose: "\u5173\u95ED\u641C\u7D22",
  whyMoveFixedRow: "\u8868\u5934\u548C\u5408\u8BA1\u884C\u4E0D\u80FD\u79FB\u52A8\uFF0C\u8BF7\u53EA\u9009\u62E9\u6570\u636E\u884C",
  whyMoveRowMerge: "\u79FB\u52A8\u4F1A\u62C6\u5F00\u5408\u5E76\u7684\u5355\u5143\u683C\uFF0C\u8BF7\u9009\u4E2D\u5408\u5E76\u6D89\u53CA\u7684\u6240\u6709\u884C\u6216\u6362\u4E2A\u4F4D\u7F6E",
  whyFiltering: "\u641C\u7D22\u65F6\u4E0D\u80FD\u505A\u8FD9\u4E2A\u64CD\u4F5C\uFF1A\u4F1A\u6539\u5230\u85CF\u8D77\u6765\u7684\u884C\u3002\u5148\u5173\u6389\u641C\u7D22",
  cmd_search_rows: "\u5728\u8868\u683C\u91CC\u641C\u7D22\uFF08\u53EA\u663E\u793A\u5BF9\u4E0A\u7684\u884C\uFF09",
  whyLinkMulti: "\u9009\u4E2D\u4E86\u591A\u4E2A\u683C\u5B50\uFF0C\u94FE\u63A5\u4E00\u6B21\u53EA\u80FD\u52A0\u5230\u4E00\u4E2A\u683C\u5B50",
  whyLinkLines: "\u9009\u4E2D\u7684\u6587\u5B57\u8DE8\u4E86\u597D\u51E0\u884C\uFF0C\u94FE\u63A5\u53EA\u80FD\u653E\u5728\u4E00\u884C\u91CC",
  editCut: "\u526A\u5207",
  editCopy: "\u590D\u5236",
  editPaste: "\u7C98\u8D34",
  editSelectAll: "\u5168\u9009"
};
var en = {
  insertRowAbove: "Insert row above",
  insertCount: "How many to insert; type to change",
  insertRowsAbove: "Insert {n} rows above",
  insertRowsBelow: "Insert {n} rows below",
  insertColsLeft: "Insert {n} columns left",
  insertColsRight: "Insert {n} columns right",
  duplicateRow: "Duplicate row",
  duplicateCol: "Duplicate column",
  sortAsc: "Sort by this column, A\u2192Z",
  sortDesc: "Sort by this column, Z\u2192A",
  addCheckbox: "Turn into checkbox",
  cmd_insertTable: "Insert table",
  cmd_textToTable: "Convert selected text to table",
  cmd_insert_row_above: "Insert row above",
  cmd_insert_row_below: "Insert row below",
  cmd_insert_col_left: "Insert column left",
  cmd_insert_col_right: "Insert column right",
  cmd_duplicate_row: "Duplicate row",
  cmd_duplicate_col: "Duplicate column",
  cmd_delete_row: "Delete row",
  cmd_delete_col: "Delete column",
  cmd_sort_asc: "Sort by current column, A\u2192Z",
  cmd_sort_desc: "Sort by current column, Z\u2192A",
  cmd_merge_cells: "Merge selected cells",
  cmd_unmerge_cells: "Unmerge cells",
  cmd_clear_cells: "Clear selected cells",
  cmd_align_left: "Align selected columns left",
  cmd_align_center: "Center selected columns",
  cmd_align_right: "Align selected columns right",
  cmd_select_row: "Select row",
  cmd_select_col: "Select column",
  cmd_toggle_checkbox: "Toggle checkbox",
  gridTitle: "Insert table",
  gridHint: "{r} rows \xD7 {c} columns (with header) \xB7 arrow keys to resize, Enter to insert",
  removeCheckbox: "Remove checkbox",
  insertRowBelow: "Insert row below",
  insertColLeft: "Insert column left",
  insertColRight: "Insert column right",
  deleteRow: "Delete row",
  deleteHeadRow: "Delete header row (the next row becomes the header)",
  deleteCol: "Delete column",
  deleteRows: "Delete {n} rows",
  fmtBold: "Bold",
  fmtItalic: "Italic",
  fmtStrike: "Strikethrough",
  fmtUnderline: "Underline",
  fmtHighlight: "Highlight (==text==)",
  fmtTextColor: "Text color",
  fmtHighlightColor: "Highlighter",
  fmtClear: "Clear formatting",
  mbDone: "Done",
  mbMenu: "Table menu",
  mbUndo: "Undo",
  mbRedo: "Redo",
  mbLink: "Insert link",
  mbCheckbox: "Checkbox",
  mbNewline: "New line in cell",
  mbPrevCell: "Previous cell",
  mbNextCell: "Next cell",
  palTextMore: "More text colors",
  palBgMore: "More highlighter colors",
  palCommon: "Frequent",
  palRecent: "Recent",
  palAlpha: "Opacity",
  palCustom: "Custom\u2026",
  palNoText: "No text color",
  palNoHighlight: "No highlighter",
  deleteCols: "Delete {n} columns",
  deleteTable: "Delete table",
  copyTable: "Copy whole table",
  cutTable: "Cut whole table",
  captionTitleChip: "Title",
  captionNoteChip: "Note",
  addCaptionTitle: "Add table title",
  removeCaptionTitle: "Remove table title",
  addCaptionNote: "Add table note",
  removeCaptionNote: "Remove table note",
  captionTitleText: "Table title",
  captionNoteText: "Table note",
  cutTableDone: "Table cut: pasting elsewhere keeps colors, widths and merges",
  copyMarkdown: "Copy as Markdown table (no styles)",
  exportCsv: "Export as CSV",
  exportedCsv: "Exported CSV: {path}",
  exportCsvFailed: "Failed to export CSV: {msg}",
  csvDefaultName: "table",
  cmd_export_csv: "Export table as CSV",
  copyImage: "Copy image",
  copiedImage: "Image copied",
  deleteImage: "Delete image",
  resizeImage: "Drag to resize the image, double-click to reset",
  copiedTable: "Table copied: pasting into another note keeps colors, widths and merges",
  copiedMarkdown: "Markdown table copied",
  indentTable: "Indent (under the list item above)",
  outdentTable: "Outdent (move out of the list)",
  moveRowUp: "Move row up",
  moveRowDown: "Move row down",
  moveColLeft: "Move column left",
  moveColRight: "Move column right",
  align: "Align",
  alignLeft: "Align left",
  alignCenter: "Align center",
  alignRight: "Align right",
  vAlign_top: "Align top",
  vAlign_middle: "Center vertically",
  vAlign_bottom: "Align bottom",
  color: "Background",
  noColor: "No background",
  autoWidth: "Auto width",
  setColWidth: "Set column width\u2026",
  freezeToCol: "Freeze up to this column (stays put when scrolling sideways)",
  unfreezeCols: "Unfreeze columns",
  whyFreezeLast: "The last column can't be frozen: at least one column has to scroll",
  truncText: "Truncate long text (\u2026)",
  hideCol: "Hide this column",
  hideCols: "Hide these columns",
  showCols: "Visible columns",
  showAllCols: "Show all columns ({n})",
  showHiddenCols: "Show {n} hidden column(s)",
  hiddenColsNote: "{n} column(s) hidden here",
  whyLastCol: "At least one column has to stay visible",
  autoRowHeight: "Auto row height",
  rowResize: "Drag to resize the row, double-click for auto",
  statsTitle: "Stats of the selected cells. Click a number to copy it",
  statCopied: "Copied {v}",
  colWidthTitle: "Column width (px)",
  colWidthTitleN: "Width of these {n} columns (px)",
  colWidthHint: "Enter a number from 40 to 2000; every selected column gets this width.",
  clearCell: "Clear contents",
  editCell: "Edit cell",
  mergeCells: "Merge cells",
  dragToSelect: "Press and hold a cell, then drag to select more",
  fill: "Drag to fill a series, hold \u2325 to copy",
  tableMenu: "Table options",
  fullscreen: "View full screen",
  exitFullscreen: "Exit full screen (Esc)",
  tableStyle: "Style",
  colWidthRow: "Widths",
  widthChipEven: "Even",
  widthChipFit: "Fit",
  widthChipAuto: "Auto",
  widthChipLock: "Lock",
  rowSpacing: "Row spacing",
  style_default: "Grid",
  styleIsDefault: " (set in settings)",
  styleTipSep: ": ",
  styleTip_default: "lines between all cells, shaded header",
  styleTip_minimal: "horizontal lines only",
  styleTip_academic: "three rules: top, under the header, bottom",
  styleTip_borderless: "no lines; faint dashed guides while you hover to edit",
  styleTip_theme: "lines and header colors from your theme's table style",
  zebra: "Zebra stripes",
  style_minimal: "Minimal",
  style_academic: "3-line",
  style_borderless: "None",
  style_theme: "Theme",
  textColor: "Text color",
  fontSize: "Text size",
  tableFontSize: "Text size",
  fontSize_xs: "Smallest",
  fontSize_s: "Small",
  fontSize_m: "Normal",
  fontSize_l: "Large",
  fontSize_xl: "Largest",
  calcTitle: "Total",
  calc_sum: "Sum",
  calc_avg: "Average",
  calc_count: "Count",
  calc_max: "Max",
  calc_min: "Min",
  calc_none: "No total",
  totalLabel: "Total",
  totalLabelMixed: "Summary",
  fxOn: "Make calculated column\u2026",
  fxEdit: "Edit formula\u2026",
  fxOff: "Stop calculating this column",
  fxThisCol: "This column",
  fxInsert: "Click to insert:",
  fxNoNames: "No other column has a usable name (not empty, not duplicated)",
  fxHint: "Put column names in braces; you can use + \u2212 \xD7 \xF7 ( )  SUM AVG MIN MAX ROUND",
  fxPlaces: "Decimals",
  fxAuto: "Auto",
  closeImage: "Close",
  rotateImage: "Rotate 90\xB0 (view only)",
  fxStart: "Write a formula, e.g. {Price} * {Qty}",
  fxPreview: "Row 1: {expr} = {v}",
  fxPreviewEmpty: "Row 1: empty ({why})",
  fxNoRows: "No data rows yet",
  fxBlank: "empty",
  fxOk: "OK",
  fxCancel: "Cancel",
  fxLocked: "This column is calculated by a formula. Change the formula from the column menu.",
  fxBadgeTitle: "Calculated: {f}",
  fxErr_empty: "The formula is empty",
  fxErr_syntax: "The formula isn't valid",
  fxErr_paren: "Parentheses don't match",
  fxErr_brace: "Braces don't match: write column names as {Name}",
  fxErr_func: "There's no function \u201C{name}\u201D",
  fxErr_args: "Wrong number of arguments for {name}",
  fxErr_unknownCol: "No column named \u201C{name}\u201D",
  fxErr_ambiguous: "Several columns are named \u201C{name}\u201D; rename one first",
  fxErr_self: "A formula can't use its own column",
  fxErr_cycle: "Calculated columns refer to each other in a loop",
  fxEmpty_input: "\u201C{name}\u201D is empty or not a number",
  fxEmpty_div0: "Division by zero",
  colType: "Column type: {v}",
  colTypeTitle: "Column type",
  colTypeFx: "Result format",
  kind_text: "Text",
  kind_status: "Status (single select)",
  kind_multi: "Multi-select tags",
  kind_date: "Date",
  kind_num: "Number",
  kind_bar: "Progress bar",
  kind_enc: "Encrypted",
  encUnlock: "Enter the master password to view",
  encShow: "Show",
  encHide: "Hide",
  encCopy: "Copy",
  encCopied: "Copied. It will be cleared from the clipboard in 30 seconds.",
  encPlain: "This cell isn't encrypted yet. Use Encrypt this column in the column menu.",
  encForeign: "The current master password can't decrypt this cell (it may use a different password).",
  encNoHost: "Encrypted columns can't be unlocked here. Open the table in its note.",
  encNotSaved: "Not unlocked, so the change to the encrypted column wasn't saved.",
  encChanged: "The table changed while encrypting, so this cell wasn't saved. Please enter it again.",
  encSealCol: "Encrypt this column",
  encRekey: "Change master password",
  encRekeyTitle: "Set a new master password",
  encRekeyConfirm: "Re-encrypt {n} items in {f} notes with a new master password (encrypted table cells, plus Meld Encrypt inline text that uses the same password)? Whole-note .mdenc files aren't changed.",
  encRekeyOther: "{n} other items use a different password and won't be changed.",
  encRekeyGo: "Continue",
  encRekeyFailed: "Something couldn't be re-encrypted, so no notes were changed and the master password stays the same.",
  encRekeyDone: "Master password changed: {n} items in {f} notes were re-encrypted.",
  encRekeyKeychain: "Update the master password saved in the keychain too.",
  encForget: "Forgot master password, set a new one",
  encForgotLink: "Forgot the master password?",
  encForgetConfirm: "You can set a new master password without the old one, but anything encrypted with the old one can never be decrypted again: {n} encrypted items in {f} notes will stay in your notes as they are, and the new password can't open them. Set a new master password?",
  encForgetConfirmEmpty: "No encrypted content was found in the vault. Set a new master password?",
  encForgetGo: "Set new password",
  encForgetDone: "New master password set.",
  encCell: "Encrypt",
  decryptCell: "Remove encryption",
  encDecryptCellConfirm: "Decrypt the selected cells and save them as plain text in the note? Anyone can then read them without the master password.",
  encLock: "Lock encrypted content",
  encDecryptConfirm: "Decrypt this column and save it as plain text in the note? Anyone can then read it without the master password.",
  encDecryptOk: "Decrypt",
  encForeignAbort: "Some cells in this column can't be decrypted with the current master password. Nothing was changed.",
  encSetupTitle: "Set a master password",
  encSetupDesc: "Every encrypted column uses this password. If you forget it, the content can't be recovered.",
  encPassword: "Master password",
  encPassword2: "Enter it again",
  encHint: "Hint (optional, stored unencrypted)",
  encMismatch: "The passwords don't match",
  encEmpty: "The password can't be empty",
  encUnlockTitle: "Enter master password",
  encKeychainWrong: "The password in the keychain isn't the master password, so it wasn't used. The master password is the one you set when you first encrypted something. To change it, use the Change master password command.",
  encWrong: "Wrong password",
  encHintIs: "Hint: {v}",
  encOk: "OK",
  encCancel: "Cancel",
  dateStyle: "Written as",
  dateLink: "Daily note link [[2026-11-17]]",
  numFormat: "Number format",
  numGroup: "Thousands separator 1,234",
  numPercent: "Percent 12%",
  numCurrency: "Currency",
  numNone: "None",
  numDecimals: "Decimals",
  numAuto: "Auto",
  calPrev: "Previous month",
  calNext: "Next month",
  calMonth: "{M} {y}",
  calWeekStart: "0",
  calWeekdays: "S,M,T,W,T,F,S",
  calToday: "Today",
  calClear: "Clear",
  notDate: "Not a date: the calendar and date sorting skip it",
  statusColor: "Color of \u201C{v}\u201D",
  optEdit: "Edit options\u2026",
  optApplyPreset: "Apply preset\u2026",
  optNoPreset: "No presets yet: add one under Status column presets in gogoga Table settings, or save this column's options from Edit options",
  optPresetApplied: "Applied preset \u201C{v}\u201D",
  optPresetTitle: "Apply preset (its options come first, in its order and colors)",
  optPresetNoName: "Untitled",
  optTitle: "Options of \u201C{c}\u201D",
  optTitleCol: "Options of this column",
  optAddPlaceholder: "Add an option, press Enter",
  optAddBtn: "Add",
  optHint: "Drag the handles to reorder; this is the order in the dropdown. Renaming changes every cell in the column that uses it, and renaming to an existing option merges them. Deleting only removes the option, not the cells' text.",
  optSavePreset: "Save as preset",
  optPresetSaved: "Saved as preset \u201C{v}\u201D. You can change it in gogoga Table settings",
  optDone: "Done",
  optEmpty: "No options yet",
  optDrag: "Drag to reorder",
  optColor: "Change color",
  optUsed: "Used in {n} cells",
  optDelete: "Delete option",
  whyOptInUse: "{n} cells still say \u201C{v}\u201D, so it would come right back. Change those cells first, or rename it to another option to merge them",
  optMerged: "Merged \u201C{a}\u201D into \u201C{b}\u201D",
  presetSetting: "Status column presets",
  presetSettingDesc: "Set up options and colors you use often (like Not started, In progress, Done). When you turn a column into a status or multi-select column and its header matches, the preset is applied. You can also use Apply preset in the column menu, or save an existing column from Edit options. A matching header never turns a plain column into a status column by itself.",
  presetManage: "Manage presets",
  presetTitle: "Status column presets",
  presetIntro: "When a column becomes a status or multi-select column, the first preset whose header rule matches is applied: its options come first in this order and these colors, followed by values already in the cells. Separate several headers with commas; case doesn't matter.",
  presetEmpty: "No presets yet.",
  presetEq: "Header is",
  presetHas: "Header contains",
  presetTextPlaceholder: "e.g. Status, \u72B6\u6001",
  presetDelete: "Delete this preset",
  presetUp: "Move up",
  presetDown: "Move down",
  presetAdd: "Add preset",
  defaultText: "Default text color",
  foldTable: "Fold table (header only)",
  lockColWidth: "Lock column widths",
  whyColLocked: 'Column widths are locked: turn off "Lock column widths" in the table menu first',
  unfoldRows: "\u25B8 Show {n} rows",
  headerColumn: "First column as header",
  freezeHeaderCol: "Freeze header column (stays put when scrolling sideways)",
  headerRows: "Header rows",
  headerRowsN: "{n}",
  headerRowsNone: "No header (the first row is an ordinary row)",
  distributeCols: "Distribute columns evenly",
  fitWidth: "Fit to page width",
  density_comfortable: "Comfortable",
  density_compact: "Compact",
  alignAllLeft: "Align table left",
  alignAllCenter: "Center table",
  alignAllRight: "Align table right",
  vAlignAll_top: "Align table top",
  vAlignAll_middle: "Center table vertically",
  vAlignAll_bottom: "Align table bottom",
  autoWidthAll: "Auto width for all columns",
  clearAllBg: "Clear all colors",
  unmergeCells: "Unmerge cells",
  addRow: "Add row",
  addCol: "Add column",
  addColFirst: "Add column at the start",
  addRowFirst: "Add row below the header",
  rowMenu: "Row actions",
  colMenu: "Column actions",
  resize: "Drag to resize, double-click for auto",
  gray: "Gray",
  red: "Red",
  orange: "Orange",
  yellow: "Yellow",
  green: "Green",
  blue: "Blue",
  purple: "Purple",
  stylesMissing: "gogoga Table's stylesheet (styles.css) didn't load, so tables will look broken (a row of buttons under each table, very tall rows). Check that the plugin folder {dir} contains styles.css, or uninstall and reinstall the plugin in Settings \u2192 Community plugins.",
  whyHeadRowsFew: "Not enough rows: with {n} header rows there would be no data rows left",
  whyHeadRowsMerge: "A merged cell crosses the header boundary, so the header can't be {n} rows. Unmerge it first",
  whyFoldNoRows: "The table only has header rows, nothing to fold",
  whyFoldNoHead: "No header: a folded table shows only its header, so set at least 1 header row first",
  whyDupHead: "The header row can't be duplicated",
  whySortEnc: "Encrypted columns can't be sorted",
  whySortMerge: "Cells merged across rows would be broken apart by sorting. Unmerge them first",
  whyMergeHead: "The selection crosses the header; header and data cells can't be merged together",
  whyCheckboxMulti: "Several cells are selected; a checkbox can only be added to one cell at a time",
  insertLink: "Insert link",
  searchRows: "Search this table",
  cardView: "Card view",
  tableView: "Table view",
  cardSettings: "Card settings",
  cardFields: "Columns shown on cards",
  cardTitleCol: " (title)",
  cardMergedCol: "Merged vertically, not shown on cards",
  cardCover: "Cover",
  cardCoverAuto: "Auto (image column)",
  cardCoverNone: "No cover",
  cardWidth: "Card width",
  cardWidthN: "At least {n} px",
  cardWidthCustom: "Custom\u2026",
  cardWidthTitle: "Minimum card width (px)",
  cardWidthHint: "Enter a number from 120 to 800; cards per row follow the pane width.",
  cardUntitled: "Untitled",
  cardEmpty: "No rows to show",
  unfoldCards: "\u25B8 Show {n} cards",
  filterPlaceholder: "Search this table, show matching rows",
  filterCount: "{n} / {total} rows",
  filterTotalNote: " \xB7 totals count all rows",
  filterClose: "Close search",
  whyMoveFixedRow: "Header and total rows cannot be moved. Select only data rows.",
  whyMoveRowMerge: "Moving these rows would split a merged cell. Select all its rows or choose another position.",
  whyFiltering: "Not available while searching: it would change hidden rows. Close the search first",
  cmd_search_rows: "Search this table (show matching rows)",
  whyLinkMulti: "Several cells are selected; a link can only be added to one cell at a time",
  whyLinkLines: "The selected text spans several lines; a link has to stay on one line",
  editCut: "Cut",
  editCopy: "Copy",
  editPaste: "Paste",
  editSelectAll: "Select all"
};
var lang = "en";
function setLanguage(code) {
  lang = code?.toLowerCase().startsWith("zh") ? "zh" : "en";
}
function t(key) {
  return (lang === "zh" ? zh : en)[key];
}

// src/core/format.ts
var HIGHLIGHT_COLORS = { red: "\u{1F534}", orange: "\u{1F7E0}", yellow: "\u{1F7E1}", green: "\u{1F7E2}", blue: "\u{1F535}", purple: "\u{1F7E3}" };
var HIGHLIGHT_EMOJI = {
  "\u{1F534}": "red",
  "\u{1F7E5}": "red",
  "\u{1F7E0}": "orange",
  "\u{1F7E7}": "orange",
  "\u{1F7E1}": "yellow",
  "\u{1F7E8}": "yellow",
  "\u{1F7E2}": "green",
  "\u{1F7E9}": "green",
  "\u{1F535}": "blue",
  "\u{1F7E6}": "blue",
  "\u{1F7E3}": "purple",
  "\u{1F7EA}": "purple"
};
function highlightColor(inner2) {
  const cp = inner2.codePointAt(0);
  if (cp === void 0) return null;
  const ch = String.fromCodePoint(cp);
  const color = HIGHLIGHT_EMOJI[ch];
  return color ? { color, length: ch.length } : null;
}
var EMOJI_ALT = Object.keys(HIGHLIGHT_EMOJI).join("|");
var HIGHLIGHT_OPEN_BEFORE = new RegExp(`==(?:${EMOJI_ALT})?$`, "u");
var WHOLE_HIGHLIGHT = new RegExp(`^==(${EMOJI_ALT})?([\\s\\S]+)==$`, "u");
var COLORED_HIGHLIGHT = new RegExp(`==(${EMOJI_ALT})(.+?)==`, "gu");
var COLOR = String.raw`#[0-9a-fA-F]{3,8}|[a-zA-Z]+|rgba?\([\d\s.,%]+\)`;
var COLOR_OPEN_SRC = String.raw`<span style="color:\s*(${COLOR})\s*;?\s*">`;
var BG_OPEN_SRC = String.raw`<mark style="background(?:-color)?:\s*(${COLOR})\s*;?\s*">`;
var STYLE_DECL = String.raw`\s*[a-zA-Z-]+\s*:\s*[\w#%(),.!/ -]+?\s*`;
var STYLE_LIST_BODY = String.raw`(?:${STYLE_DECL};)*${STYLE_DECL};?\s*`;
var STYLE_LIST = `(${STYLE_LIST_BODY})`;
var STYLED_SPAN_OPEN_SRC = String.raw`<span style="${STYLE_LIST}">`;
var STYLED_MARK_OPEN_SRC = String.raw`<mark style="${STYLE_LIST}">`;
var UNQUOTED_COLOR = String.raw`#[0-9a-fA-F]{3,8}|[a-zA-Z]+`;
var FONT_COLOR_OPEN_SRC = String.raw`<font\s+color\s*=\s*("\s*(?:${COLOR})\s*"|'\s*(?:${COLOR})\s*'|${UNQUOTED_COLOR})\s*>`;
var STYLED_FONT_OPEN_SRC = String.raw`<font\s+style\s*=\s*("${STYLE_LIST_BODY}"|'${STYLE_LIST_BODY}')\s*>`;
var SAFE_COLOR = new RegExp(String.raw`^(?:${COLOR})$`);
function unquoteAttr(raw) {
  return raw.startsWith('"') && raw.endsWith('"') || raw.startsWith("'") && raw.endsWith("'") ? raw.slice(1, -1) : raw;
}
function safeColor(raw) {
  const v = unquoteAttr(raw.trim()).trim();
  return SAFE_COLOR.test(v) ? v : "";
}
function safeStyle(css) {
  const out = [];
  for (const decl of unquoteAttr(css.trim()).split(";")) {
    const i = decl.indexOf(":");
    if (i < 0) continue;
    const prop = decl.slice(0, i).trim().toLowerCase();
    const val = decl.slice(i + 1).trim().replace(/\s*!important$/i, "");
    if ((prop === "color" || prop === "background" || prop === "background-color") && SAFE_COLOR.test(val)) out.push(`${prop}: ${val}`);
    else if (prop === "font-weight" && /^(?:normal|bold|bolder|lighter|[1-9]00)$/i.test(val)) out.push(`${prop}: ${val}`);
    else if (prop === "font-style" && /^(?:normal|italic|oblique)$/i.test(val)) out.push(`${prop}: ${val}`);
    else if ((prop === "text-decoration" || prop === "text-decoration-line") && /^(?:none|underline|line-through|underline line-through|line-through underline)$/i.test(val)) out.push(`${prop}: ${val}`);
  }
  return out.join("; ");
}
var TAG_RE = {
  color: new RegExp(`${COLOR_OPEN_SRC}|</span>`, "g"),
  bg: new RegExp(`${BG_OPEN_SRC}|</mark>`, "g")
};
function highlightOf(entry) {
  return HIGHLIGHT_EMOJI[entry] ?? null;
}
function openTag(kind, color) {
  return kind === "color" ? `<span style="color:${color}">` : `<mark style="background:${color}">`;
}
var closeTag = (kind) => kind === "color" ? "</span>" : "</mark>";
function pairs(text, kind) {
  const out = [];
  const stack = [];
  for (const m of text.matchAll(TAG_RE[kind])) {
    const i = m.index ?? 0;
    if (m[1] !== void 0) stack.push({ start: i, end: i + m[0].length, color: m[1] });
    else {
      const o = stack.pop();
      if (o) out.push({ openStart: o.start, openEnd: o.end, closeStart: i, closeEnd: i + m[0].length, color: o.color });
    }
  }
  return out;
}
function trimRange(text, s, e) {
  while (s < e && /\s/.test(text[s])) s++;
  while (e > s && /\s/.test(text[e - 1])) e--;
  return [s, e];
}
function wrapLines(sel, open, close) {
  return sel.split("\n").map((line) => {
    const m = /^(\s*)(.*?)(\s*)$/.exec(line);
    if (!m || !m[2]) return line;
    return `${m[1]}${open}${m[2]}${close}${m[3]}`;
  }).join("\n");
}
function toggleStrike(text, s, e) {
  if (text.slice(s - 2, s) === "~~" && text.slice(e, e + 2) === "~~") {
    return { text: text.slice(0, s - 2) + text.slice(s, e) + text.slice(e + 2), start: s - 2, end: e - 2 };
  }
  const sel = text.slice(s, e);
  if (sel.length > 4 && sel.startsWith("~~") && sel.endsWith("~~")) {
    return { text: text.slice(0, s) + sel.slice(2, -2) + text.slice(e), start: s, end: e - 4 };
  }
  const wrapped = wrapLines(sel, "~~", "~~");
  return { text: text.slice(0, s) + wrapped + text.slice(e), start: s + 2, end: s + wrapped.length - 2 };
}
function toggleUnderline(text, s, e) {
  if (text.slice(s - 3, s) === "<u>" && text.slice(e, e + 4) === "</u>") {
    return { text: text.slice(0, s - 3) + text.slice(s, e) + text.slice(e + 4), start: s - 3, end: e - 3 };
  }
  const sel = text.slice(s, e);
  if (sel.length > 7 && sel.startsWith("<u>") && sel.endsWith("</u>") && !sel.slice(3, -4).includes("<u>")) {
    return { text: text.slice(0, s) + sel.slice(3, -4) + text.slice(e), start: s, end: e - 7 };
  }
  const wrapped = wrapLines(sel, "<u>", "</u>");
  return { text: text.slice(0, s) + wrapped + text.slice(e), start: s + 3, end: s + wrapped.length - 4 };
}
function starsBefore(text, s) {
  let n = 0;
  while (s - n - 1 >= 0 && text[s - n - 1] === "*") n++;
  return n;
}
function starsAfter(text, e) {
  let n = 0;
  while (e + n < text.length && text[e + n] === "*") n++;
  return n;
}
function toggleHighlight(text, s, e, color) {
  const emoji = color ? HIGHLIGHT_COLORS[color] : "";
  const open = HIGHLIGHT_OPEN_BEFORE.exec(text.slice(0, s));
  if (open && text.slice(e, e + 2) === "==") {
    const was = highlightColor(open[0].slice(2))?.color;
    const from = s - open[0].length;
    if (was === color) return { text: text.slice(0, from) + text.slice(s, e) + text.slice(e + 2), start: from, end: from + (e - s) };
    const opener = `==${emoji}`;
    return { text: text.slice(0, from) + opener + text.slice(s), start: from + opener.length, end: from + opener.length + (e - s) };
  }
  const whole = WHOLE_HIGHLIGHT.exec(text.slice(s, e));
  if (whole) {
    const was = whole[1] ? HIGHLIGHT_EMOJI[whole[1]] : void 0;
    const inner2 = whole[2];
    const next = was === color ? inner2 : `==${emoji}${inner2}==`;
    const lead = was === color ? 0 : 2 + emoji.length;
    return { text: text.slice(0, s) + next + text.slice(e), start: s + lead, end: s + lead + inner2.length };
  }
  const sel = text.slice(s, e);
  const wrapped = wrapLines(sel, `==${emoji}`, "==");
  return { text: text.slice(0, s) + wrapped + text.slice(e), start: s + 2 + emoji.length, end: s + wrapped.length - 2 };
}
function removeHighlight(text, s, e) {
  const open = HIGHLIGHT_OPEN_BEFORE.exec(text.slice(0, s));
  if (open && text.slice(e, e + 2) === "==") {
    const from = s - open[0].length;
    return { text: text.slice(0, from) + text.slice(s, e) + text.slice(e + 2), start: from, end: from + (e - s) };
  }
  const whole = WHOLE_HIGHLIGHT.exec(text.slice(s, e));
  if (whole) {
    const inner2 = whole[2];
    return { text: text.slice(0, s) + inner2 + text.slice(e), start: s, end: s + inner2.length };
  }
  return { text, start: s, end: e };
}
function clearHighlightColors(text, start, end) {
  let out = "";
  let last = 0;
  let [s, e] = [start, end];
  for (const m of text.matchAll(COLORED_HIGHLIGHT)) {
    const from = m.index ?? 0;
    const to = from + m[0].length;
    if (to <= start || from >= end) continue;
    const at = from + 2;
    const len = m[1].length;
    out += text.slice(last, at);
    last = at + len;
    if (at < start) s -= Math.min(len, start - at);
    if (at < end) e -= Math.min(len, end - at);
  }
  return { text: out + text.slice(last), start: s, end: e };
}
function toggleMark(text, s, e, kind) {
  const m = kind === "bold" ? "**" : "*";
  const len = m.length;
  const has = (before, after) => {
    const n = Math.min(before, after);
    return kind === "bold" ? n >= 2 : n % 2 === 1;
  };
  if (has(starsBefore(text, s), starsAfter(text, e))) {
    return { text: text.slice(0, s - len) + text.slice(s, e) + text.slice(e + len), start: s - len, end: e - len };
  }
  const sel0 = text.slice(s, e);
  const lead = /^\*+/.exec(sel0)?.[0].length ?? 0;
  const tail = /\*+$/.exec(sel0)?.[0].length ?? 0;
  if (sel0.length > lead + tail && has(lead, tail)) {
    return { text: text.slice(0, s) + sel0.slice(len, -len) + text.slice(e), start: s, end: e - len * 2 };
  }
  const sel = text.slice(s, e);
  const wrapped = wrapLines(sel, m, m);
  return { text: text.slice(0, s) + wrapped + text.slice(e), start: s + len, end: s + wrapped.length - len };
}
function dropEmpty(text, kind) {
  const re = new RegExp(`${kind === "color" ? COLOR_OPEN_SRC : BG_OPEN_SRC}${closeTag(kind).replace("/", "\\/")}`, "g");
  return text.replace(re, "");
}
var ANY_TAG = `${COLOR_OPEN_SRC}|${BG_OPEN_SRC}|</span>|</mark>`;
var LEADING_TAG = new RegExp(`^(?:${ANY_TAG})`);
var TRAILING_TAG = new RegExp(`(?:${ANY_TAG})$`);
var WHOLE_TAG = new RegExp(`${ANY_TAG}|${STYLED_SPAN_OPEN_SRC}|${STYLED_MARK_OPEN_SRC}|${FONT_COLOR_OPEN_SRC}|${STYLED_FONT_OPEN_SRC}|</font>|</?u>|<mark>|<br\\s*/?>`, "g");
function tagScraps(text) {
  let n = text.replace(WHOLE_TAG, "").match(/<\/?(?:span|mark|font)\b|style="|#[0-9a-fA-F]{3,8}\s*;?\s*">/g)?.length ?? 0;
  const open = {};
  for (const [tag] of text.matchAll(WHOLE_TAG)) {
    const name = /[a-z]+/.exec(tag)[0];
    if (name !== "br") open[name] = (open[name] ?? 0) + (tag.startsWith("</") ? -1 : 1);
  }
  for (const v of Object.values(open)) n += Math.abs(v);
  return n;
}
function leaveTags(text, s, e) {
  for (const m of text.matchAll(WHOLE_TAG)) {
    const from = m.index;
    const to = from + m[0].length;
    if (s > from && s < to) s = to;
    if (e > from && e < to) e = from;
  }
  return [s, Math.max(s, e)];
}
function alignToTags(text, s, e) {
  for (let m; s < e && (m = LEADING_TAG.exec(text.slice(s, e))); ) s += m[0].length;
  for (let m; s < e && (m = TRAILING_TAG.exec(text.slice(s, e))); ) e -= m[0].length;
  if (s === e) return [s, e];
  for (let changed = true; changed; ) {
    changed = false;
    for (const p of [...pairs(text, "color"), ...pairs(text, "bg")]) {
      const openIn = p.openStart >= s && p.openStart < e;
      const closeIn = p.closeEnd > s && p.closeEnd <= e;
      if (openIn !== closeIn) {
        s = Math.min(s, p.openStart);
        e = Math.max(e, p.closeEnd);
        changed = true;
      }
    }
  }
  return [s, e];
}
function applyColor(text, s, e, kind, color) {
  const exact = pairs(text, kind).find((p) => p.openStart === s && p.closeEnd === e);
  if (exact) {
    s = exact.openEnd;
    e = exact.closeStart;
  }
  const enclosing = pairs(text, kind).filter((p) => p.openEnd <= s && p.closeStart >= e).sort((a, b) => b.openEnd - a.openEnd)[0];
  if (enclosing) {
    const other = kind === "color" ? "bg" : "color";
    for (let changed = true; changed; ) {
      changed = false;
      for (const p of pairs(text, other)) {
        if (p.openEnd === s && p.closeStart === e && p.openStart >= enclosing.openEnd && p.closeEnd <= enclosing.closeStart) {
          s = p.openStart;
          e = p.closeEnd;
          changed = true;
        }
      }
    }
  }
  let before;
  let after;
  let sel = text.slice(s, e);
  let toggledOff = false;
  if (enclosing) {
    const open = text.slice(enclosing.openStart, enclosing.openEnd);
    const close = closeTag(kind);
    before = text.slice(0, enclosing.openStart) + open + text.slice(enclosing.openEnd, s) + close;
    after = open + text.slice(e, enclosing.closeStart) + close + text.slice(enclosing.closeEnd);
    toggledOff = color !== null && enclosing.color.toLowerCase() === color.toLowerCase();
  } else {
    before = text.slice(0, s);
    after = text.slice(e);
  }
  sel = sel.replace(TAG_RE[kind], "");
  const wrapped = color !== null && !toggledOff ? wrapLines(sel, openTag(kind, color), closeTag(kind)) : sel;
  const cleanBefore = dropEmpty(before, kind);
  const cleanAfter = dropEmpty(after, kind);
  const lead = wrapped === sel ? 0 : openTag(kind, color ?? "").length;
  const tail = wrapped === sel ? 0 : closeTag(kind).length;
  return {
    text: cleanBefore + wrapped + cleanAfter,
    start: cleanBefore.length + lead,
    end: cleanBefore.length + wrapped.length - tail
  };
}
function applyInlineFormat(text, start, end, fmt2) {
  let [s, e] = start === end ? [0, text.length] : [Math.min(start, end), Math.max(start, end)];
  [s, e] = leaveTags(text, s, e);
  if (s === e) return { text, start, end };
  [s, e] = trimRange(text, s, e);
  [s, e] = alignToTags(text, s, e);
  if (s === e) return { text, start, end };
  switch (fmt2.kind) {
    case "bold":
    case "italic":
      return toggleMark(text, s, e, fmt2.kind);
    case "strike":
      return toggleStrike(text, s, e);
    case "underline":
      return toggleUnderline(text, s, e);
    case "highlight":
      return toggleHighlight(text, s, e, fmt2.color);
    case "color":
      return applyColor(text, s, e, fmt2.kind, fmt2.color);
    case "bg": {
      const h = removeHighlight(text, s, e);
      return applyColor(h.text, h.start, h.end, "bg", fmt2.color);
    }
    case "nocolor":
      return applyColor(text, s, e, "color", null);
    case "nobg": {
      const b = applyColor(text, s, e, "bg", null);
      const c = clearHighlightColors(b.text, b.start, b.end);
      return removeHighlight(c.text, c.start, c.end);
    }
    case "clear": {
      const a = applyColor(text, s, e, "color", null);
      const b = applyColor(a.text, a.start, a.end, "bg", null);
      return clearHighlightColors(b.text, b.start, b.end);
    }
  }
}

// src/core/color-palette.ts
var THEME_HIGHLIGHT = "==";
function highlightFormat(kind, color) {
  if (kind === "bg" && color === THEME_HIGHLIGHT) return { kind: "highlight" };
  const hl = kind === "bg" ? highlightOf(color) : null;
  return hl ? { kind: "highlight", color: hl } : { kind, color };
}
function colorFormat(kind, color) {
  if (color === null) return { kind: kind === "text" ? "nocolor" : "nobg" };
  return highlightFormat(kind === "text" ? "color" : "bg", color);
}
function paintColor(el, color, kind) {
  el.classList.remove("mm-hl-chip");
  delete el.dataset.highlight;
  el.style.removeProperty("background");
  if (!color) return;
  const hl = color === THEME_HIGHLIGHT ? "" : highlightOf(color);
  if (hl !== null) {
    el.classList.add("mm-hl-chip");
    if (hl) el.dataset.highlight = hl;
    return;
  }
  el.style.background = kind === "node" && /^[a-z]+$/i.test(color) ? `var(--mm-c-${color}, ${color})` : color;
}
var GRID = [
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
function withAlpha(hex, alpha) {
  let h = hex.replace(/^#/, "").toLowerCase();
  if (h.length === 3) h = h.replace(/./g, (c) => c + c);
  if (h.length === 8) h = h.slice(0, 6);
  if (!/^[0-9a-f]{6}$/.test(h)) return hex;
  const a = Math.max(0, Math.min(100, Math.round(alpha)));
  return a >= 100 ? `#${h}` : `#${h}${Math.round(a * 255 / 100).toString(16).padStart(2, "0")}`;
}
function pushRecent(list, color) {
  const c = color.toLowerCase();
  return [color, ...list.filter((x) => x.toLowerCase() !== c)].slice(0, RECENT_MAX);
}
function createPalette(doc, o) {
  const root = doc.createElement("div");
  const ns = o.ns ?? "mm";
  root.className = `${ns}-palette`;
  root.addEventListener("pointerdown", (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
  });
  root.addEventListener("mousedown", (ev) => ev.preventDefault());
  let alpha = o.defaultAlpha;
  const preview = doc.createElement("span");
  preview.className = `${ns}-palette-preview`;
  const hexOut = doc.createElement("span");
  hexOut.className = `${ns}-palette-hex`;
  const show = (c) => {
    preview.style.background = c ?? "transparent";
    hexOut.textContent = c ?? "";
  };
  const swatch = (parent, title, paint, pick, hover) => {
    const b = doc.createElement("button");
    b.type = "button";
    b.className = `${ns}-palette-swatch`;
    b.setAttribute("aria-label", title);
    o.tip?.(b, title);
    paint(b);
    b.addEventListener("click", (ev) => {
      ev.stopPropagation();
      pick();
    });
    if (hover) b.addEventListener("pointerenter", () => show(hover()));
    const hv = hover?.();
    if (hv) b.dataset.color = hv;
    if (o.current && hv && hv.toLowerCase() === o.current.toLowerCase()) b.classList.add("is-current");
    parent.append(b);
    return b;
  };
  const section = (title) => {
    const h = doc.createElement("div");
    h.className = `${ns}-palette-title`;
    h.textContent = title;
    root.append(h);
    const row = doc.createElement("div");
    row.className = `${ns}-palette-row`;
    root.append(row);
    return row;
  };
  if (o.noneLabel !== void 0 || o.extras?.length || o.common.length) {
    const common = section(o.text.common);
    if (o.noneLabel !== void 0) swatch(common, o.noneLabel, (b) => b.classList.add("is-none"), () => o.onPick(null));
    for (const x of o.extras ?? []) swatch(common, x.label, x.paint, () => o.onPick(x.value));
    for (const c of o.common) swatch(common, o.label(c), (b) => o.paint(b, c), () => o.onPick(c), () => c);
  }
  const grid = doc.createElement("div");
  grid.className = `${ns}-palette-grid`;
  root.append(grid);
  for (let r = 0; r < GRID[0].length; r++)
    for (const col of GRID) {
      const c = col[r];
      swatch(
        grid,
        c,
        (b) => b.style.background = c,
        () => o.onPick(o.alpha ? withAlpha(c, alpha) : c),
        () => o.alpha ? withAlpha(c, alpha) : c
      );
    }
  if (o.recent.length) {
    const recent = section(o.text.recent);
    for (const c of o.recent) swatch(recent, o.label(c), (b) => o.paint(b, c), () => o.onPick(c), () => c);
  }
  if (o.alpha) {
    const line = doc.createElement("div");
    line.className = `${ns}-palette-alpha`;
    const name = doc.createElement("span");
    name.textContent = o.text.alpha;
    const track = doc.createElement("div");
    track.className = `${ns}-palette-track`;
    const fill = doc.createElement("div");
    fill.className = `${ns}-palette-fill`;
    const thumb = doc.createElement("div");
    thumb.className = `${ns}-palette-thumb`;
    track.append(fill, thumb);
    const val = doc.createElement("span");
    val.className = `${ns}-palette-alpha-val`;
    const set = (a) => {
      alpha = Math.max(0, Math.min(100, Math.round(a)));
      fill.style.width = `${alpha}%`;
      thumb.style.left = `${alpha}%`;
      val.textContent = `${alpha}%`;
    };
    set(alpha);
    const at = (ev) => {
      const r = track.getBoundingClientRect();
      set((ev.clientX - r.left) / Math.max(1, r.width) * 100);
    };
    track.addEventListener("pointerdown", (ev) => {
      at(ev);
      try {
        track.setPointerCapture(ev.pointerId);
      } catch {
      }
      const move = (e) => at(e);
      const up = () => {
        track.removeEventListener("pointermove", move);
        track.removeEventListener("pointerup", up);
        track.removeEventListener("pointercancel", up);
      };
      track.addEventListener("pointermove", move);
      track.addEventListener("pointerup", up);
      track.addEventListener("pointercancel", up);
    });
    line.append(name, track, val);
    root.append(line);
  }
  const foot = doc.createElement("div");
  foot.className = `${ns}-palette-foot`;
  const left = doc.createElement("span");
  left.className = `${ns}-palette-current`;
  left.append(preview, hexOut);
  const custom = doc.createElement("button");
  custom.type = "button";
  custom.className = `${ns}-palette-custom`;
  custom.textContent = o.text.custom;
  custom.addEventListener("click", (ev) => {
    ev.stopPropagation();
    const apply = o.onCustom?.() ?? ((c) => o.onPick(c));
    const input = doc.createElement("input");
    input.type = "color";
    input.className = `${ns}-palette-native`;
    if (o.current && /^#[0-9a-f]{6}$/i.test(o.current)) input.value = o.current;
    doc.body.append(input);
    const done = () => {
      input.remove();
    };
    input.addEventListener("change", () => {
      apply(o.alpha ? withAlpha(input.value, alpha) : input.value);
      done();
    });
    input.addEventListener("blur", () => (doc.defaultView ?? window).setTimeout(done, 1e3));
    input.click();
  });
  foot.append(left, custom);
  root.append(foot);
  show(o.current ?? null);
  return root;
}
function createColorSplit(o) {
  const doc = o.doc;
  const wrap = doc.createElement("span");
  wrap.className = `mm-color-split ${o.cls}`;
  const main = doc.createElement("button");
  main.type = "button";
  main.className = "mm-color-split-main";
  main.setAttribute("aria-label", o.title);
  o.tip(main, o.title);
  const face = doc.createElement("span");
  face.className = "mm-color-split-face";
  o.face(face);
  const bar = doc.createElement("span");
  bar.className = "mm-color-split-bar";
  main.append(face, bar);
  const caret = doc.createElement("button");
  caret.type = "button";
  caret.className = "mm-color-split-caret";
  caret.setAttribute("aria-label", o.caretTitle);
  o.tip(caret, o.caretTitle);
  caret.textContent = "\u25BE";
  const refresh = () => o.paintBar(bar, o.current());
  refresh();
  main.addEventListener("click", (ev) => {
    ev.stopPropagation();
    o.onApply();
    refresh();
  });
  caret.addEventListener("click", (ev) => {
    ev.stopPropagation();
    o.onOpen(wrap);
  });
  wrap.refreshColor = refresh;
  wrap.append(main, caret);
  return wrap;
}
function refreshColorSplit(el) {
  el?.refreshColor?.();
}

// src/core/format-bar.ts
function createFormatBar(doc, o) {
  const bar = doc.createElement("div");
  const ns = o.ns ?? "mm";
  const tx = o.text;
  bar.className = `${ns}-format-bar`;
  bar.addEventListener("pointerdown", (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
  });
  bar.addEventListener("mousedown", (ev) => ev.preventDefault());
  const btn = (cls, title, fmt2, fill) => {
    const b = doc.createElement("button");
    b.className = `${ns}-format-btn ${cls}`;
    b.type = "button";
    b.setAttribute("aria-label", title);
    o.tip(b, title);
    fill?.(b);
    b.addEventListener("click", (ev) => {
      ev.stopPropagation();
      o.onFormat(fmt2);
    });
    bar.append(b);
    return b;
  };
  const sep = () => {
    const s = doc.createElement("span");
    s.className = `${ns}-format-sep`;
    bar.append(s);
  };
  btn("is-bold", tx.bold, { kind: "bold" }, (b) => b.textContent = "B");
  btn("is-italic", tx.italic, { kind: "italic" }, (b) => b.textContent = "I");
  btn("is-strike", tx.strike, { kind: "strike" }, (b) => b.textContent = "S");
  btn("is-underline", tx.underline, { kind: "underline" }, (b) => b.textContent = "U");
  btn("is-mark", tx.highlight, { kind: "highlight" }, (b) => b.append(Object.assign(doc.createElement("mark"), { textContent: "H" })));
  sep();
  const local = {};
  const mem = o.memory ?? {
    last: (k) => local[k] ?? null,
    recent: () => [],
    remember: (k, c) => local[k] = c
  };
  const common = (kind) => kind === "text" ? o.textColors : o.highlightColors;
  const current = (kind) => mem.last(kind) ?? common(kind)[0] ?? (kind === "bg" ? THEME_HIGHLIGHT : null);
  let open = null;
  const closePalette = () => {
    open?.el.remove();
    open = null;
  };
  const split = (kind) => {
    const el = createColorSplit({
      doc,
      cls: kind === "text" ? "is-text-color" : "is-highlighter",
      title: kind === "text" ? tx.textColor : tx.highlightColor,
      caretTitle: kind === "text" ? tx.textMore : tx.bgMore,
      face: (f) => {
        if (kind === "text") f.textContent = "A";
        else f.append(o.icon("highlighter"));
      },
      current: () => current(kind),
      paintBar: (b, c) => paintColor(b, c, kind),
      tip: o.tip,
      onApply: () => {
        const c = current(kind);
        if (!c) return;
        closePalette();
        o.onFormat(colorFormat(kind, c));
      },
      onOpen: (anchor) => {
        if (open?.kind === kind) {
          closePalette();
          return;
        }
        closePalette();
        const pick = (c, apply = o.onFormat) => {
          closePalette();
          if (c !== null) mem.remember(kind, c);
          refreshColorSplit(anchor);
          apply(colorFormat(kind, c));
        };
        const pal = createPalette(doc, {
          text: tx.palette,
          common: common(kind),
          recent: mem.recent(kind),
          alpha: true,
          defaultAlpha: kind === "text" ? 100 : 60,
          paint: (b, c) => paintColor(b, c, kind),
          label: (c) => o.colorLabel ? o.colorLabel(c, kind) : c === THEME_HIGHLIGHT ? tx.themeHighlight : c,
          noneLabel: kind === "text" ? tx.noText : tx.noHighlight,
          extras: kind === "bg" && !common("bg").includes(THEME_HIGHLIGHT) ? [{ value: THEME_HIGHLIGHT, label: tx.themeHighlight, paint: (b) => paintColor(b, THEME_HIGHLIGHT, "bg") }] : [],
          onPick: (c) => pick(c),
          onCustom: () => {
            const apply = o.onCustom?.() ?? o.onFormat;
            return (c) => pick(c, apply);
          },
          tip: o.tip
        });
        pal.classList.add(`${ns}-format-palette`);
        bar.append(pal);
        pal.style.left = `${Math.max(0, anchor.offsetLeft)}px`;
        open = { kind, el: pal };
      }
    });
    bar.append(el);
  };
  split("text");
  split("bg");
  sep();
  if (o.onLink) {
    const onLink = o.onLink;
    const b = doc.createElement("button");
    b.className = `${ns}-format-btn is-link`;
    b.type = "button";
    const title = tx.link ?? "";
    b.setAttribute("aria-label", title);
    o.tip(b, title);
    b.append(o.icon("link"));
    b.addEventListener("click", (ev) => {
      ev.stopPropagation();
      onLink();
    });
    bar.append(b);
  }
  btn("is-clear", tx.clear, { kind: "clear" }, (b) => b.append(o.icon("eraser")));
  if (o.split?.items.length) {
    const split2 = o.split;
    sep();
    const b = doc.createElement("button");
    b.className = `${ns}-format-btn is-split`;
    b.type = "button";
    b.setAttribute("aria-label", split2.title);
    o.tip(b, split2.title);
    b.append(o.icon("split"));
    b.addEventListener("click", (ev) => {
      ev.stopPropagation();
      if (open?.kind === "split") return closePalette();
      closePalette();
      const menu = doc.createElement("div");
      menu.className = `mm-palette ${ns}-format-palette mm-split-menu`;
      menu.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        e.stopPropagation();
      });
      menu.addEventListener("mousedown", (e) => e.preventDefault());
      for (const it of split2.items) {
        const item = doc.createElement("button");
        item.type = "button";
        item.className = "mm-split-item";
        item.textContent = it.label;
        item.addEventListener("click", (e) => {
          e.stopPropagation();
          closePalette();
          it.run();
        });
        menu.append(item);
      }
      bar.append(menu);
      menu.style.left = `${Math.max(0, b.offsetLeft)}px`;
      open = { kind: "split", el: menu };
    });
    bar.append(b);
  }
  return bar;
}

// src/core/table.ts
var CELL_COLORS = ["gray", "red", "orange", "yellow", "green", "blue", "purple"];
var CALCS = ["sum", "avg", "count", "max", "min"];
var VALIGNS = ["middle", "bottom"];
var CURRENCIES = ["\xA5", "$", "\u20AC", "\xA3"];
var TABLE_STYLES = ["default", "minimal", "academic", "borderless", "theme"];
var TABLE_DENSITIES = ["comfortable", "compact"];
var FONT_SIZES = [0.75, 0.85, 1, 1.15, 1.3];
var fontSizeOk = (v) => typeof v === "number" && Number.isFinite(v) && v >= 0.5 && v <= 3;
var CARD_MIN_W = 120;
var CARD_MAX_W = 800;
var ROW_MIN_H = 20;
var ROW_MAX_H = 2e3;
var MAX_HEAD_ROWS = 5;
var META_PREFIX = "gogoga-table:";
var META_RE = /^\s*<!--\s*gogoga-table:\s*(\{.*\})\s*-->\s*$/;
var DELIM_CELL_RE = /^\s*:?-+:?\s*$/;
var BR_RE = /<br\s*\/?>/gi;
function colName(c) {
  let s = "";
  for (let n = c + 1; n > 0; n = Math.floor((n - 1) / 26)) s = String.fromCharCode(65 + (n - 1) % 26) + s;
  return s;
}
function cellRef(r, c) {
  return colName(c) + (r + 1);
}
function parseRef(ref) {
  const m = /^([A-Z]+)([1-9]\d*)$/.exec(ref);
  if (!m) return null;
  let c = 0;
  for (const ch of m[1]) c = c * 26 + (ch.charCodeAt(0) - 64);
  return { r: Number(m[2]) - 1, c: c - 1 };
}
function parseRange(s) {
  const [a, b] = s.split(":");
  const p = a ? parseRef(a) : null;
  const q = b ? parseRef(b) : null;
  if (!p || !q) return null;
  const r = { r1: Math.min(p.r, q.r), c1: Math.min(p.c, q.c), r2: Math.max(p.r, q.r), c2: Math.max(p.c, q.c) };
  return r.r1 === r.r2 && r.c1 === r.c2 ? null : r;
}
function rangeRef(r) {
  return `${cellRef(r.r1, r.c1)}:${cellRef(r.r2, r.c2)}`;
}
function splitRow(line) {
  let s = line.trim();
  if (s.startsWith("|")) s = s.slice(1);
  if (s.endsWith("|") && !s.endsWith("\\|")) s = s.slice(0, -1);
  const out = [];
  let cur = "";
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === "\\" && s[i + 1] === "|") {
      cur += "|";
      i++;
    } else if (ch === "|") {
      out.push(cur);
      cur = "";
    } else cur += ch;
  }
  out.push(cur);
  return out.map((c) => c.trim());
}
function isDelimiterRow(line) {
  if (!line.includes("-")) return false;
  const cells = splitRow(line);
  return cells.length > 0 && cells.every((c) => DELIM_CELL_RE.test(c));
}
function alignOf(cell) {
  const c = cell.trim();
  const l = c.startsWith(":");
  const r = c.endsWith(":");
  return l && r ? "center" : r ? "right" : l ? "left" : null;
}
function parseMetaLine(line) {
  const m = META_RE.exec(line);
  if (!m) return null;
  try {
    const v = JSON.parse(m[1]);
    return v && typeof v === "object" && !Array.isArray(v) ? sanitizeMeta(v) : null;
  } catch {
    return null;
  }
}
function cleanColType(x) {
  if (!x || typeof x !== "object" || Array.isArray(x)) return null;
  const o = x;
  if (o.t === "date") return o.f === "slash" || o.f === "link" ? { t: "date", f: o.f } : { t: "date" };
  if (o.t === "bar") return { t: "bar" };
  if (o.t === "multi") return { t: "multi" };
  if (o.t === "enc") return { t: "enc" };
  if (o.t === "num") {
    const n = { t: "num" };
    if (o.g === 1) n.g = 1;
    if (CURRENCIES.includes(o.u)) n.u = o.u;
    if (o.p === 1) n.p = 1;
    if (typeof o.d === "number" && Number.isInteger(o.d) && o.d >= 0 && o.d <= 4) n.d = o.d;
    return n;
  }
  return null;
}
function sanitizeMeta(raw) {
  const meta = { ...raw };
  if (raw.w !== void 0) {
    if (Array.isArray(raw.w)) meta.w = raw.w.map((x) => typeof x === "number" && isFinite(x) && x > 0 ? Math.round(x) : null);
    else delete meta.w;
  }
  if (raw.headerCol !== void 0 && raw.headerCol !== true) delete meta.headerCol;
  if (raw.freeze !== void 0 && !(typeof raw.freeze === "number" && Number.isInteger(raw.freeze) && raw.freeze >= 1)) delete meta.freeze;
  if (raw.rh !== void 0) {
    const rh = {};
    if (raw.rh && typeof raw.rh === "object" && !Array.isArray(raw.rh)) {
      for (const [k, v] of Object.entries(raw.rh)) {
        if (/^[1-9]\d*$/.test(k) && typeof v === "number" && Number.isFinite(v)) rh[k] = Math.round(Math.max(ROW_MIN_H, Math.min(ROW_MAX_H, v)));
      }
    }
    if (Object.keys(rh).length) meta.rh = rh;
    else delete meta.rh;
  }
  if (raw.trunc !== void 0) {
    const tr = Array.isArray(raw.trunc) ? raw.trunc.map((x) => x === 1 ? 1 : null) : [];
    if (tr.some(Boolean)) meta.trunc = tr;
    else delete meta.trunc;
  }
  if (raw.hide !== void 0) {
    const hd = Array.isArray(raw.hide) ? raw.hide.map((x) => x === 1 ? 1 : null) : [];
    if (hd.some(Boolean)) meta.hide = hd;
    else delete meta.hide;
  }
  if (raw.wide !== void 0 && raw.wide !== 1) delete meta.wide;
  if (raw.fit !== void 0 && raw.fit !== 1) delete meta.fit;
  if (raw.head !== void 0 && !(raw.head === 0 || typeof raw.head === "number" && Number.isInteger(raw.head) && raw.head >= 2)) delete meta.head;
  if (raw.calc !== void 0) {
    const calc = Array.isArray(raw.calc) ? raw.calc.map((x) => CALCS.includes(x) ? x : null) : [];
    if (calc.some(Boolean)) meta.calc = calc;
    else delete meta.calc;
  }
  if (raw.fx !== void 0) {
    const fx = Array.isArray(raw.fx) ? raw.fx.map((x) => typeof x === "string" && x.trim() ? x : null) : [];
    if (fx.some(Boolean)) meta.fx = fx;
    else delete meta.fx;
  }
  if (raw.fxd !== void 0) {
    const fxd = Array.isArray(raw.fxd) ? raw.fxd.map((x) => typeof x === "number" && Number.isInteger(x) && x >= 0 && x <= 3 ? x : null) : [];
    if (fxd.some((x) => x !== null)) meta.fxd = fxd;
    else delete meta.fxd;
  }
  if (raw.va !== void 0) {
    const va = Array.isArray(raw.va) ? raw.va.map((x) => VALIGNS.includes(x) ? x : null) : [];
    if (va.some(Boolean)) meta.va = va;
    else delete meta.va;
  }
  if (raw.ty !== void 0) {
    const ty = Array.isArray(raw.ty) ? raw.ty.map(cleanColType) : [];
    if (ty.some(Boolean)) meta.ty = ty;
    else delete meta.ty;
  }
  if (raw.opts !== void 0) {
    const opts = Array.isArray(raw.opts) ? raw.opts.map((o) => {
      if (!o || typeof o !== "object" || Array.isArray(o)) return null;
      const m = {};
      for (const [k, v] of Object.entries(o)) if (CELL_COLORS.includes(v)) m[k] = v;
      return m;
    }) : [];
    if (opts.some(Boolean)) meta.opts = opts;
    else delete meta.opts;
  }
  if (raw.fg !== void 0) {
    const fg = {};
    if (raw.fg && typeof raw.fg === "object" && !Array.isArray(raw.fg)) {
      for (const [k, v] of Object.entries(raw.fg)) {
        if (parseRef(k) && CELL_COLORS.includes(v)) fg[k] = v;
      }
    }
    if (Object.keys(fg).length) meta.fg = fg;
    else delete meta.fg;
  }
  if (raw.bg !== void 0) {
    const bg = {};
    if (raw.bg && typeof raw.bg === "object" && !Array.isArray(raw.bg)) {
      for (const [k, v] of Object.entries(raw.bg)) {
        if (parseRef(k) && CELL_COLORS.includes(v)) bg[k] = v;
      }
    }
    if (Object.keys(bg).length) meta.bg = bg;
    else delete meta.bg;
  }
  if (raw.fs !== void 0 && !fontSizeOk(raw.fs)) delete meta.fs;
  if (raw.al !== void 0) {
    const al = {};
    if (raw.al && typeof raw.al === "object" && !Array.isArray(raw.al)) {
      for (const [k, v] of Object.entries(raw.al)) {
        if (parseRef(k) && (v === "left" || v === "center" || v === "right")) al[k] = v;
      }
    }
    if (Object.keys(al).length) meta.al = al;
    else delete meta.al;
  }
  if (raw.fz !== void 0) {
    const fz = {};
    if (raw.fz && typeof raw.fz === "object" && !Array.isArray(raw.fz)) {
      for (const [k, v] of Object.entries(raw.fz)) {
        if (parseRef(k) && fontSizeOk(v) && v !== 1) fz[k] = v;
      }
    }
    if (Object.keys(fz).length) meta.fz = fz;
    else delete meta.fz;
  }
  if (raw.style === "zebra") {
    delete meta.style;
    if (raw.zebra === void 0) meta.zebra = 1;
  }
  if (raw.zebra !== void 0 && raw.zebra !== 0 && raw.zebra !== 1) delete meta.zebra;
  if (raw.style !== void 0 && !TABLE_STYLES.includes(raw.style)) delete meta.style;
  if (raw.density !== void 0 && !TABLE_DENSITIES.includes(raw.density)) delete meta.density;
  if (raw.view !== void 0 && raw.view !== "card") delete meta.view;
  if (raw.cw !== void 0) {
    if (typeof raw.cw === "number" && Number.isFinite(raw.cw) && raw.cw >= CARD_MIN_W && raw.cw <= CARD_MAX_W) meta.cw = Math.round(raw.cw);
    else delete meta.cw;
  }
  if (raw.cv !== void 0) {
    const cv = Array.isArray(raw.cv) ? raw.cv.map((x) => x === 0 || x === 1 || x === 2 ? x : null) : [];
    if (cv.some((x) => x !== null)) meta.cv = cv;
    else delete meta.cv;
  }
  if (raw.merge !== void 0) {
    const merge = Array.isArray(raw.merge) ? raw.merge.filter((m) => typeof m === "string" && parseRange(m) !== null) : [];
    if (merge.length) meta.merge = merge;
    else delete meta.merge;
  }
  return meta;
}
function cellFromSource(s) {
  return s.replace(BR_RE, "\n");
}
function trimCell(s) {
  return s.replace(/\r\n?/g, "\n").replace(/^[^\S\n]+|[^\S\n]+$/g, "");
}
function finishCellText(raw, before, keepBreaks) {
  const text = raw.replace(/\r\n?/g, "\n");
  if (text === before) return before;
  if (!text.trim()) return "";
  return keepBreaks ? trimCell(text) : text.trim();
}
function cellToSource(s) {
  return trimCell(s).replace(/\n/g, "<br>").replace(/\|/g, "\\|");
}
function parseTable(lines, meta = null) {
  if (lines.length < 2 || !isDelimiterRow(lines[1])) return null;
  const header = splitRow(lines[0]);
  const delim = splitRow(lines[1]);
  if (header.length !== delim.length) return null;
  const rows2 = [header, ...lines.slice(2).map(splitRow)];
  const width2 = Math.max(...rows2.map((r) => r.length));
  const cells = rows2.map((r) => Array.from({ length: width2 }, (_, i) => cellFromSource(r[i] ?? "")));
  const align = Array.from({ length: width2 }, (_, i) => i < delim.length ? alignOf(delim[i]) : null);
  const all = [lines[0], lines[1], ...lines.slice(2)];
  return {
    cells,
    align,
    meta: meta ?? {},
    style: { outerPipes: lines[0].trim().startsWith("|"), padded: looksPadded(all) }
  };
}
function looksPadded(lines) {
  if (lines.length < 3) return false;
  const w = displayWidth(lines[0].trimEnd());
  return w > 0 && lines.every((l) => displayWidth(l.trimEnd()) === w);
}
function displayWidth(s) {
  let w = 0;
  for (const ch of s) {
    const cp = ch.codePointAt(0) ?? 0;
    if (cp < 32 || cp >= 768 && cp <= 879 || cp === 8205 || cp >= 65024 && cp <= 65039) continue;
    w += isWide(cp) ? 2 : 1;
  }
  return w;
}
function isWide(cp) {
  return cp >= 4352 && cp <= 4447 || cp >= 11904 && cp <= 12350 || cp >= 12353 && cp <= 13311 || cp >= 13312 && cp <= 19903 || cp >= 19968 && cp <= 40959 || cp >= 40960 && cp <= 42191 || cp >= 44032 && cp <= 55203 || cp >= 63744 && cp <= 64255 || cp >= 65072 && cp <= 65103 || cp >= 65280 && cp <= 65376 || cp >= 65504 && cp <= 65510 || cp >= 127744 && cp <= 128591 || cp >= 129280 && cp <= 129535 || cp >= 131072 && cp <= 262141;
}
function delimCell(a, width2) {
  if (!width2) return a === "center" ? ":---:" : a === "right" ? "---:" : a === "left" ? ":---" : "---";
  const n = Math.max(3, width2);
  if (a === "center") return ":" + "-".repeat(Math.max(1, n - 2)) + ":";
  if (a === "right") return "-".repeat(Math.max(2, n - 1)) + ":";
  if (a === "left") return ":" + "-".repeat(Math.max(2, n - 1));
  return "-".repeat(n);
}
function metaToWrite(meta, cols) {
  const out = { ...meta };
  if (out.w) {
    const w = out.w.slice(0, cols);
    if (w.some((x) => x != null)) {
      while (w.length && w[w.length - 1] == null) w.pop();
      out.w = w;
    } else delete out.w;
  }
  if (out.bg && !Object.keys(out.bg).length) delete out.bg;
  if (out.fg && !Object.keys(out.fg).length) delete out.fg;
  if (out.fz && !Object.keys(out.fz).length) delete out.fz;
  if (out.al && !Object.keys(out.al).length) delete out.al;
  if (out.rh && !Object.keys(out.rh).length) delete out.rh;
  for (const key of ["calc", "opts", "va", "ty", "trunc", "hide"]) {
    const a = out[key];
    if (!a) continue;
    const b = a.slice(0, cols);
    if (b.some(Boolean)) {
      while (b.length && !b[b.length - 1]) b.pop();
      out[key] = b;
    } else delete out[key];
  }
  if (out.merge && !out.merge.length) delete out.merge;
  for (const k of Object.keys(out)) if (out[k] === void 0) delete out[k];
  return Object.keys(out).length ? out : null;
}
function metaLine(meta) {
  return `<!-- ${META_PREFIX} ${JSON.stringify(meta).replace(/\|/g, "\\u007c")} -->`;
}
function serializeTable(t2) {
  const cols = t2.align.length;
  const src = t2.cells.map((row) => row.map(cellToSource));
  const widths2 = Array.from({ length: cols }, (_, c) => t2.style.padded ? Math.max(3, ...src.map((r) => displayWidth(r[c]))) : 0);
  const pad2 = (s, c) => {
    if (!t2.style.padded) return s;
    const extra = widths2[c] - displayWidth(s);
    if (extra <= 0) return s;
    const a = t2.align[c];
    if (a === "right") return " ".repeat(extra) + s;
    if (a === "center") return " ".repeat(Math.floor(extra / 2)) + s + " ".repeat(Math.ceil(extra / 2));
    return s + " ".repeat(extra);
  };
  const line = (cells) => {
    const inner2 = cells.map((s) => ` ${s} `).join("|");
    return t2.style.outerPipes ? `|${inner2}|` : inner2.trim() === "" ? inner2 : inner2.replace(/^ /, "").replace(/ $/, "");
  };
  const out = [];
  out.push(line(src[0].map(pad2)));
  out.push(line(t2.align.map((a, c) => delimCell(a, widths2[c]))));
  for (const row of src.slice(1)) out.push(line(row.map(pad2)));
  const meta = metaToWrite(t2.meta, cols);
  if (meta) out.push(metaLine(meta));
  return out;
}
function emptyTable(rows2, cols) {
  return {
    cells: Array.from({ length: Math.max(2, rows2) }, () => Array.from({ length: Math.max(1, cols) }, () => "")),
    align: Array.from({ length: Math.max(1, cols) }, () => null),
    meta: {},
    style: { outerPipes: true, padded: false }
  };
}
function serializeBlock(t2, tail) {
  const lines = serializeTable(t2);
  const hasMeta = lines.length > 0 && lines[lines.length - 1].startsWith(`<!-- ${META_PREFIX}`);
  const table = hasMeta ? lines.slice(0, -1) : lines;
  const out = [...table, ...tail];
  if (hasMeta) {
    const blockId = tail.length > 0 && /^\^[A-Za-z0-9-]+\s*$/.test(tail[0]);
    if (blockId && out[out.length - 1].trim() !== "") out.push("");
    out.push(lines[lines.length - 1]);
  }
  return out;
}

// src/core/fill.ts
var LISTS = [
  ["\u5468\u4E00", "\u5468\u4E8C", "\u5468\u4E09", "\u5468\u56DB", "\u5468\u4E94", "\u5468\u516D", "\u5468\u65E5"],
  ["\u661F\u671F\u4E00", "\u661F\u671F\u4E8C", "\u661F\u671F\u4E09", "\u661F\u671F\u56DB", "\u661F\u671F\u4E94", "\u661F\u671F\u516D", "\u661F\u671F\u65E5"],
  ["\u4E00\u6708", "\u4E8C\u6708", "\u4E09\u6708", "\u56DB\u6708", "\u4E94\u6708", "\u516D\u6708", "\u4E03\u6708", "\u516B\u6708", "\u4E5D\u6708", "\u5341\u6708", "\u5341\u4E00\u6708", "\u5341\u4E8C\u6708"],
  ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
  ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  ["\u7532", "\u4E59", "\u4E19", "\u4E01", "\u620A", "\u5DF1", "\u5E9A", "\u8F9B", "\u58EC", "\u7678"],
  ["\u5B50", "\u4E11", "\u5BC5", "\u536F", "\u8FB0", "\u5DF3", "\u5348", "\u672A", "\u7533", "\u9149", "\u620C", "\u4EA5"],
  ["\u6625", "\u590F", "\u79CB", "\u51AC"]
];
var NUM_RE = /^-?\d+(?:\.\d+)?$/;
var DATE_RE = /^(\d{4})([-/.])(\d{1,2})\2(\d{1,2})$/;
var TAIL_NUM_RE = /^(.*?)(\d+)(\D*)$/;
function decimals(s) {
  const i = s.indexOf(".");
  return i < 0 ? 0 : s.length - i - 1;
}
function fmtNum(v, places) {
  return places ? v.toFixed(places) : String(Math.round(v));
}
function parseDate(s) {
  const m = DATE_RE.exec(s.trim());
  if (!m) return null;
  const y = Number(m[1]);
  const mo2 = Number(m[3]);
  const d = Number(m[4]);
  const t2 = Date.UTC(y, mo2 - 1, d);
  const back = new Date(t2);
  if (back.getUTCMonth() !== mo2 - 1 || back.getUTCDate() !== d) return null;
  return { t: t2, sep: m[2], pad: m[3].length === 2 };
}
function fmtDate(t2, sep, pad2) {
  const d = new Date(t2);
  const p = (n) => pad2 ? String(n).padStart(2, "0") : String(n);
  return `${d.getUTCFullYear()}${sep}${p(d.getUTCMonth() + 1)}${sep}${p(d.getUTCDate())}`;
}
function fillSeries(source, count, backward = false, copy = false) {
  const src = source.map((s) => s.trim());
  const n = src.length;
  if (!n || count <= 0) return [];
  const out = [];
  const at = (k) => backward ? -k : n - 1 + k;
  if (copy) {
    for (let k = 1; k <= count; k++) {
      const i = at(k);
      out.push(source[(i % n + n) % n]);
    }
    return out;
  }
  if (src.every((s) => NUM_RE.test(s))) {
    const vals = src.map(Number);
    const step = n === 1 ? 1 : (vals[n - 1] - vals[0]) / (n - 1);
    const places = Math.max(...src.map(decimals), decimals(String(step)) > 6 ? 6 : decimals(String(step)));
    for (let k = 1; k <= count; k++) out.push(fmtNum(vals[0] + step * at(k), places));
    return out;
  }
  const dates = src.map(parseDate);
  if (dates.every((d) => d)) {
    const ds = dates;
    const day = 864e5;
    const step = n === 1 ? day : (ds[n - 1].t - ds[0].t) / (n - 1);
    for (let k = 1; k <= count; k++) out.push(fmtDate(ds[0].t + step * at(k), ds[0].sep, ds[0].pad));
    return out;
  }
  for (const list of LISTS) {
    const idx = src.map((s) => list.indexOf(s));
    if (idx.every((i) => i >= 0)) {
      const step = n === 1 ? 1 : (idx[n - 1] - idx[0]) / (n - 1);
      if (Number.isInteger(step) && idx.every((v, i) => v === idx[0] + step * i)) {
        const len = list.length;
        for (let k = 1; k <= count; k++) out.push(list[((idx[0] + step * at(k)) % len + len) % len]);
        return out;
      }
    }
  }
  const parts = src.map((s) => TAIL_NUM_RE.exec(s));
  if (parts.every((m) => m) && parts.every((m) => m[1] === parts[0][1] && m[3] === parts[0][3])) {
    const ms = parts;
    const nums = ms.map((m) => Number(m[2]));
    const step = n === 1 ? 1 : (nums[n - 1] - nums[0]) / (n - 1);
    if (Number.isInteger(step) && nums.every((v, i) => v === nums[0] + step * i)) {
      const width2 = ms[0][2].length;
      const zeroPad = ms[0][2].startsWith("0") && width2 > 1;
      for (let k = 1; k <= count; k++) {
        const v = nums[0] + step * at(k);
        const body = v < 0 ? String(v) : zeroPad ? String(v).padStart(width2, "0") : String(v);
        out.push(ms[0][1] + body + ms[0][3]);
      }
      return out;
    }
  }
  for (let k = 1; k <= count; k++) {
    const i = at(k);
    out.push(source[(i % n + n) % n]);
  }
  return out;
}

// src/core/coltype.ts
var DOUBLE_MARKS = ["**", "__", "==", "~~"];
var SINGLE_MARKS = ["*", "_", "`"];
var NUM_RE2 = /^([+-])?([¥$€£])?([+-])?(\d[\d,]*(?:\.\d+)?|\.\d+)(%)?$/;
function onlyChar(s, ch) {
  for (let i = 0; i < s.length; i++) if (s[i] !== ch) return false;
  return true;
}
function countEdge(s, ch, fromEnd) {
  let n = 0;
  if (fromEnd) while (n < s.length && s[s.length - 1 - n] === ch) n++;
  else while (n < s.length && s[n] === ch) n++;
  return n;
}
function hasEarlySingleClose(mid, ch) {
  let i = 0;
  while (i < mid.length) {
    if (mid[i] !== ch) {
      i++;
      continue;
    }
    let j = i;
    while (j < mid.length && mid[j] === ch) j++;
    const len = j - i;
    const prev = i > 0 ? mid[i - 1] : "";
    const next = j < mid.length ? mid[j] : "";
    if (len % 2 === 1 && prev && !/\s/.test(prev) && (ch !== "_" || !next || !/\w/.test(next))) return true;
    i = j;
  }
  return false;
}
function peelOneOuterMark(s) {
  for (const m of DOUBLE_MARKS) {
    if (s.length > m.length * 2 && s.startsWith(m) && s.endsWith(m)) {
      const mid = s.slice(m.length, -m.length);
      if (mid.trim().length > 0 && !mid.includes(m) && (m !== "**" && m !== "__" || !onlyChar(mid, m[0]))) {
        return { mark: m, inner: mid };
      }
    }
  }
  for (const ch of SINGLE_MARKS) {
    if (s.length > 2 && s.startsWith(ch) && s.endsWith(ch)) {
      const mid = s.slice(1, -1);
      if (mid.trim().length === 0) continue;
      if (ch === "`") {
        if (!mid.includes("`")) return { mark: ch, inner: mid };
        continue;
      }
      if (countEdge(s, ch, false) % 2 === 1 && countEdge(s, ch, true) % 2 === 1 && !onlyChar(mid, ch) && !hasEarlySingleClose(mid, ch)) {
        return { mark: ch, inner: mid };
      }
    }
  }
  return null;
}
function splitOuterMarks(text) {
  const marks = [];
  let inner2 = text.trim();
  for (let i = 0; i < 12; i++) {
    const p = peelOneOuterMark(inner2);
    if (!p) break;
    marks.push(p.mark);
    inner2 = p.inner;
  }
  return { marks, inner: inner2 };
}
function wrapOuterMarks(marks, text) {
  if (!text.trim() || !marks.length) return text;
  let out = text;
  for (let i = marks.length - 1; i >= 0; i--) out = marks[i] + out + marks[i];
  return out;
}
function hasOuterMark(text, mark) {
  return splitOuterMarks(text).marks.includes(mark);
}
function toggleOuterMark(text, mark, on) {
  const { marks, inner: inner2 } = splitOuterMarks(text);
  if (!inner2) return text;
  if (on) return marks.includes(mark) ? wrapOuterMarks(marks, inner2) : wrapOuterMarks([mark, ...marks], inner2);
  return wrapOuterMarks(marks.filter((m) => m !== mark), inner2);
}
function readNumber(text) {
  const { marks, inner: inner2 } = splitOuterMarks(text);
  const wrap = marks.join("");
  const s = inner2.replace(/[\s，]/g, "");
  const m = NUM_RE2.exec(s);
  if (!m || m[1] && m[3]) return null;
  const digits = m[4].replace(/,/g, "");
  if (!/^\d*\.?\d+$/.test(digits)) return null;
  const neg = (m[1] ?? m[3]) === "-";
  const i = digits.indexOf(".");
  return { shown: (neg ? -1 : 1) * Number(digits), places: i < 0 ? 0 : digits.length - i - 1, pct: !!m[5], wrap };
}
function group(int) {
  return int.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
function formatNumber(v, f, places) {
  if (!Number.isFinite(v)) return "";
  const shown2 = f.p ? v * 100 : v;
  return writeShown(shown2, f, places);
}
function writeShown(shown2, f, places) {
  let body;
  if (places === null) {
    const r = Math.round(Math.abs(shown2) * 100) / 100;
    body = Number.isInteger(r) ? String(r) : r.toFixed(2).replace(/0+$/, "").replace(/\.$/, "");
  } else body = Math.abs(shown2).toFixed(places);
  if (/e/i.test(body)) return String(shown2);
  const neg = shown2 < 0 && !/^0(\.0+)?$/.test(body);
  const [int, dec] = body.split(".");
  const num = (f.g ? group(int) : int) + (dec !== void 0 ? "." + dec : "");
  return (neg ? "-" : "") + (f.u ?? "") + num + (f.p ? "%" : "");
}
function trimZeros(text, keep) {
  if (!readNumber(text)) return text;
  return text.replace(/\.(\d+)(?!.*\d)/, (_all, dec) => {
    let d = dec;
    while (d.length > keep && d.endsWith("0")) d = d.slice(0, -1);
    return d ? "." + d : "";
  });
}
function reformatNumber(text, f) {
  const { marks } = splitOuterMarks(text);
  const n = readNumber(text);
  if (!n) return text;
  let shown2 = n.shown;
  let places = n.places;
  if (!f.p && n.pct) {
    shown2 = n.shown / 100;
    places += 2;
    const s = shown2.toFixed(places).replace(/0+$/, "");
    places = s.includes(".") ? s.length - s.indexOf(".") - 1 : 0;
  }
  const d = f.d === void 0 ? places : Math.max(f.d, places);
  return wrapOuterMarks(marks, writeShown(shown2, f, d));
}
function validYmd(y, m, d) {
  if (m < 1 || m > 12 || d < 1 || y < 1e3 || y > 9999) return false;
  const back = new Date(Date.UTC(y, m - 1, d));
  return back.getUTCMonth() === m - 1 && back.getUTCDate() === d;
}
var DATE_RE2 = /(\d{4})[-/.年](\d{1,2})[-/.月](\d{1,2})日?/;
var ONLY_DATE_RE = /^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})$/;
var LINK_RE = /^\[\[([^\]|#^]+)(?:[|#^][^\]]*)?\]\]$/;
function readDate(text, parseNote) {
  const s = text.trim();
  const link = LINK_RE.exec(s);
  if (link && parseNote) {
    const name = link[1].split("/").pop() ?? link[1];
    const p = parseNote(name);
    if (p) return p;
  }
  const m = DATE_RE2.exec(s);
  if (!m) return null;
  const v = { y: +m[1], m: +m[2], d: +m[3] };
  return validYmd(v.y, v.m, v.d) ? v : null;
}
var pad = (n) => String(n).padStart(2, "0");
var isoDate = (v) => `${v.y}-${pad(v.m)}-${pad(v.d)}`;
function writeDate(v, f, noteName) {
  if (f === "slash") return `${v.y}/${pad(v.m)}/${pad(v.d)}`;
  if (f === "link") return `[[${noteName ? noteName(v) : isoDate(v)}]]`;
  return isoDate(v);
}
function reformatDate(text, f) {
  if (f === "link") return text;
  const m = ONLY_DATE_RE.exec(text.trim());
  if (!m || !validYmd(+m[1], +m[2], +m[3])) return text;
  return writeDate({ y: +m[1], m: +m[2], d: +m[3] }, f);
}
var RELATIVE_DAYS = { \u524D\u5929: -2, \u6628\u5929: -1, \u4ECA\u5929: 0, \u660E\u5929: 1, \u540E\u5929: 2, yesterday: -1, today: 0, tomorrow: 1 };
function parseLooseDate(text, today) {
  const s = text.trim().toLowerCase();
  if (s in RELATIVE_DAYS) {
    const d = new Date(Date.UTC(today.y, today.m - 1, today.d + RELATIVE_DAYS[s]));
    return { y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate() };
  }
  let m = /^(\d{4})\s*(?:[-/.]\s*(\d{1,2})\s*[-/.]|年\s*(\d{1,2})\s*月)\s*(\d{1,2})\s*(?:日|号)?$/.exec(s);
  let v = m ? { y: +m[1], m: +(m[2] ?? m[3]), d: +m[4] } : null;
  if (!v && (m = /^(\d{4})(\d{2})(\d{2})$/.exec(s))) v = { y: +m[1], m: +m[2], d: +m[3] };
  if (!v && (m = /^(\d{1,2})\s*(?:[-/.]|月)\s*(\d{1,2})\s*(?:日|号)?$/.exec(s))) v = { y: today.y, m: +m[1], d: +m[2] };
  return v && validYmd(v.y, v.m, v.d) ? v : null;
}
function readProgress(text) {
  const s = text.trim().replace(/\s/g, "");
  const frac = /^(\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/.exec(s);
  if (frac) return +frac[2] > 0 ? +frac[1] / +frac[2] : null;
  const n = readNumber(s);
  if (!n || n.wrap) return null;
  if (n.pct) return n.shown / 100;
  if (n.places > 0 && Math.abs(n.shown) <= 1) return n.shown;
  return n.shown / 100;
}
var TAG_SEP = /[,，、]/;
function splitTags(text) {
  const out = [];
  for (const x of text.split(TAG_SEP)) {
    const v = x.trim();
    if (v && !out.includes(v)) out.push(v);
  }
  return out;
}
function joinTags(tags) {
  return tags.join(", ");
}

// src/core/formula.ts
var FX_FUNCS = ["SUM", "AVG", "MIN", "MAX", "ROUND"];
var WIDE = { "\uFF08": "(", "\uFF09": ")", "\uFF0C": ",", "\xD7": "*", "\xF7": "/", "\uFF0B": "+", "\uFF0D": "-", "\u2212": "-", "\uFF0A": "*", "\uFF0F": "/", "\uFF5B": "{", "\uFF5D": "}" };
function tokenize(src) {
  const s = src.replace(/[（），×÷＋－−＊／｛｝]/g, (ch) => WIDE[ch]);
  const out = [];
  let i = 0;
  while (i < s.length) {
    const ch = s[i];
    if (/\s/.test(ch)) {
      i++;
      continue;
    }
    if (ch === "{") {
      const j = s.indexOf("}", i + 1);
      if (j < 0) throw new FxFail({ code: "brace" });
      const name = s.slice(i + 1, j).trim();
      if (!name || name.includes("{")) throw new FxFail({ code: "brace" });
      out.push({ t: "ref", name });
      i = j + 1;
      continue;
    }
    if (ch === "}") throw new FxFail({ code: "brace" });
    const num = /^(\d+(\.\d+)?|\.\d+)/.exec(s.slice(i));
    if (num) {
      out.push({ t: "num", v: Number(num[1]) });
      i += num[1].length;
      continue;
    }
    const id = /^[A-Za-z]+/.exec(s.slice(i));
    if (id) {
      out.push({ t: "id", name: id[0] });
      i += id[0].length;
      continue;
    }
    if ("+-*/(),".includes(ch)) {
      out.push({ t: "op", v: ch });
      i++;
      continue;
    }
    throw new FxFail({ code: "syntax" });
  }
  return out;
}
function parseFormula(src) {
  if (!src.trim()) throw new FxFail({ code: "empty" });
  const toks = tokenize(src);
  let i = 0;
  const peek = () => toks[i];
  const isOp = (v) => peek()?.t === "op" && peek().v === v;
  const expr = () => {
    let a = term();
    while (isOp("+") || isOp("-")) {
      const op = toks[i++].v;
      a = { k: "bin", op, a, b: term() };
    }
    return a;
  };
  const term = () => {
    let a = unary();
    while (isOp("*") || isOp("/")) {
      const op = toks[i++].v;
      a = { k: "bin", op, a, b: unary() };
    }
    return a;
  };
  const unary = () => {
    if (isOp("-")) {
      i++;
      return { k: "neg", a: unary() };
    }
    if (isOp("+")) {
      i++;
      return unary();
    }
    return primary();
  };
  const primary = () => {
    const tk = toks[i];
    if (!tk) throw new FxFail({ code: "syntax" });
    if (tk.t === "num") {
      i++;
      return { k: "num", v: tk.v };
    }
    if (tk.t === "ref") {
      i++;
      return { k: "ref", name: tk.name };
    }
    if (tk.t === "id") {
      const name = tk.name.toUpperCase();
      if (!FX_FUNCS.includes(name)) throw new FxFail({ code: "func", name: tk.name });
      i++;
      if (!isOp("(")) throw new FxFail({ code: "syntax" });
      i++;
      const args = [];
      if (!isOp(")")) {
        args.push(expr());
        while (isOp(",")) {
          i++;
          args.push(expr());
        }
      }
      if (!isOp(")")) throw new FxFail({ code: "paren" });
      i++;
      const ok = name === "ROUND" ? args.length === 1 || args.length === 2 : args.length >= 1;
      if (!ok) throw new FxFail({ code: "args", name });
      return { k: "fn", name, args };
    }
    if (tk.v === "(") {
      i++;
      const e = expr();
      if (!isOp(")")) throw new FxFail({ code: "paren" });
      i++;
      return e;
    }
    if (tk.v === ")") throw new FxFail({ code: "paren" });
    throw new FxFail({ code: "syntax" });
  };
  const node = expr();
  if (i < toks.length) throw new FxFail(isOp(")") ? { code: "paren" } : { code: "syntax" });
  return node;
}
var FxFail = class extends Error {
  constructor(info) {
    super("code" in info ? `formula: ${info.code}` : `formula: ${info.reason}`);
    this.info = info;
  }
};
function fxErrorOf(e) {
  return e instanceof FxFail && "code" in e.info ? e.info : null;
}
function formulaRefs(node) {
  const out = [];
  const walk = (n) => {
    if (n.k === "ref") {
      if (!out.includes(n.name)) out.push(n.name);
    } else if (n.k === "neg") walk(n.a);
    else if (n.k === "bin") {
      walk(n.a);
      walk(n.b);
    } else if (n.k === "fn") n.args.forEach(walk);
  };
  walk(node);
  return out;
}
function evalFormula(node, get) {
  const ev = (n) => {
    switch (n.k) {
      case "num":
        return n.v;
      case "ref": {
        const v = get(n.name);
        if (v === null) throw new FxFail({ reason: "input", name: n.name });
        return v;
      }
      case "neg":
        return -ev(n.a);
      case "bin": {
        const a = ev(n.a);
        const b = ev(n.b);
        if (n.op === "+") return a + b;
        if (n.op === "-") return a - b;
        if (n.op === "*") return a * b;
        if (b === 0) throw new FxFail({ reason: "div0" });
        return a / b;
      }
      case "fn": {
        if (n.name === "ROUND") {
          const v = ev(n.args[0]);
          const p = n.args[1] ? Math.max(0, Math.min(10, Math.round(ev(n.args[1])))) : 0;
          const f = 10 ** p;
          return Math.round((v + Math.sign(v) * Number.EPSILON) * f) / f;
        }
        const vals = [];
        let first = null;
        for (const a of n.args) {
          try {
            vals.push(ev(a));
          } catch (e) {
            if (!(e instanceof FxFail)) throw e;
            first ?? (first = e);
          }
        }
        if (!vals.length) throw first ?? new FxFail({ reason: "input" });
        if (n.name === "SUM") return vals.reduce((x, y) => x + y, 0);
        if (n.name === "AVG") return vals.reduce((x, y) => x + y, 0) / vals.length;
        return n.name === "MAX" ? Math.max(...vals) : Math.min(...vals);
      }
    }
  };
  return ev(node);
}
function fxEmptyOf(e) {
  return e instanceof FxFail && "reason" in e.info ? e.info : null;
}
function formatFx(v, places) {
  if (!Number.isFinite(v)) return "";
  let s;
  if (places === null) {
    const r = Math.round(v * 100) / 100;
    s = Number.isInteger(r) ? String(r) : r.toFixed(2).replace(/0+$/, "").replace(/\.$/, "");
  } else s = v.toFixed(places);
  return /^-0(\.0+)?$/.test(s) ? s.slice(1) : s;
}
function nameOk(name) {
  return !!name && !/[{}]/.test(name);
}
function renameInFormula(src, from, to) {
  const esc3 = from.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return src.replace(new RegExp(`[{\uFF5B]\\s*${esc3}\\s*[}\uFF5D]`, "g"), () => `{${to}}`);
}
function prettyOps(src) {
  return src.replace(/\*/g, "\xD7").replace(/\//g, "\xF7");
}

// src/core/ops.ts
function cloneTable(t2) {
  return {
    cells: t2.cells.map((r) => r.slice()),
    align: t2.align.slice(),
    meta: cloneMeta(t2.meta),
    style: { ...t2.style }
  };
}
function cloneMeta(m) {
  const out = { ...m };
  if (m.w) out.w = m.w.slice();
  if (m.bg) out.bg = { ...m.bg };
  if (m.fg) out.fg = { ...m.fg };
  if (m.fz) out.fz = { ...m.fz };
  if (m.al) out.al = { ...m.al };
  if (m.rh) out.rh = { ...m.rh };
  if (m.trunc) out.trunc = m.trunc.slice();
  if (m.hide) out.hide = m.hide.slice();
  if (m.calc) out.calc = m.calc.slice();
  if (m.fx) out.fx = m.fx.slice();
  if (m.fxd) out.fxd = m.fxd.slice();
  if (m.opts) out.opts = m.opts.map((o) => o ? { ...o } : null);
  if (m.ty) out.ty = m.ty.map((x) => x ? { ...x } : null);
  if (m.cv) out.cv = m.cv.slice();
  if (m.merge) out.merge = m.merge.slice();
  return out;
}
var rowCount = (t2) => t2.cells.length;
function headRows(t2) {
  const h = t2.meta.head;
  if (h === 0) return 0;
  return typeof h === "number" && Number.isInteger(h) && h > 1 ? Math.max(1, Math.min(h, t2.cells.length - 1)) : 1;
}
function firstMovable(t2) {
  return headRows(t2) === 0 ? 0 : 1;
}
function canSetHead(t2, h) {
  if (h === 0) return true;
  if (!Number.isInteger(h) || h < 1 || t2.cells.length - h < 1) return false;
  return !merges(t2).some((m) => m.r1 < h && m.r2 >= h);
}
function withHead(n, h) {
  if (h !== 1) n.meta.head = h;
  else delete n.meta.head;
}
var colCount = (t2) => t2.align.length;
function remapCells(meta, map) {
  for (const key of ["bg", "fg", "fz", "al"]) {
    const src = meta[key];
    if (!src) continue;
    const next = {};
    for (const [k, v] of Object.entries(src)) {
      const p = parseRef(k);
      const to = p && map(p.r, p.c);
      if (to) next[cellRef(to[0], to[1])] = v;
    }
    meta[key] = next;
  }
}
function remapRows(meta, fr) {
  if (!meta.rh) return;
  const next = {};
  for (const [k, v] of Object.entries(meta.rh)) {
    const to = fr(Number(k) - 1);
    if (to !== null) next[String(to + 1)] = v;
  }
  meta.rh = next;
}
function remapMerges(meta, fr, fc, grow) {
  if (!meta.merge) return;
  const out = [];
  const span = (a, b, f) => {
    const v = [];
    for (let i = a; i <= b; i++) {
      const x = f(i);
      if (x !== null) v.push(x);
    }
    if (!v.length) return null;
    const lo = Math.min(...v);
    const hi = Math.max(...v);
    if (!grow && hi - lo + 1 !== v.length) return null;
    return [lo, hi];
  };
  for (const m of meta.merge) {
    const r = parseRange(m);
    if (!r) continue;
    const rows2 = span(r.r1, r.r2, fr);
    const cols = span(r.c1, r.c2, fc);
    if (!rows2 || !cols || rows2[0] === rows2[1] && cols[0] === cols[1]) continue;
    out.push(rangeRef({ r1: rows2[0], r2: rows2[1], c1: cols[0], c2: cols[1] }));
  }
  meta.merge = out;
}
var COL_KEYS = ["w", "calc", "opts", "va", "fx", "fxd", "ty", "cv", "trunc", "hide"];
function spliceCols(meta, n, op) {
  for (const key of COL_KEYS) {
    const src = meta[key];
    if (!src) continue;
    const a = src.slice(0, n);
    while (a.length < n) a.push(null);
    op(a);
    meta[key] = a;
  }
}
function widths(meta, n) {
  const w = (meta.w ?? []).slice(0, n);
  while (w.length < n) w.push(null);
  return w;
}
function setCell(t2, r, c, text) {
  if (t2.cells[r]?.[c] === void 0 || t2.cells[r][c] === text) return t2;
  const n = cloneTable(t2);
  n.cells[r][c] = text;
  return n;
}
function insertRow(t2, at) {
  let i = Math.max(firstMovable(t2), Math.min(at, rowCount(t2)));
  if (hasTotal(t2) && i === rowCount(t2)) i = rowCount(t2) - 1;
  const n = cloneTable(t2);
  const h = headRows(t2);
  n.cells.splice(i, 0, Array.from({ length: colCount(t2) }, () => ""));
  remapCells(n.meta, (r, c) => [r >= i ? r + 1 : r, c]);
  remapRows(n.meta, (r) => r >= i ? r + 1 : r);
  remapMerges(n.meta, (r) => r >= i ? r + 1 : r, (c) => c, true);
  if (i < h) withHead(n, h + 1);
  return n;
}
function deleteRow(t2, r) {
  const h = headRows(t2);
  if (r === 0 && h === 1) return deleteFirstHeadRow(t2);
  if (r < 0 || r >= rowCount(t2) || r >= h && rowCount(t2) - h <= 1) return t2;
  const n = cloneTable(t2);
  if (r < h) withHead(n, h - 1);
  if (hasTotal(t2) && r === rowCount(t2) - 1) delete n.meta.calc;
  n.cells.splice(r, 1);
  remapCells(n.meta, (rr, c) => rr === r ? null : [rr > r ? rr - 1 : rr, c]);
  remapRows(n.meta, (rr) => rr === r ? null : rr > r ? rr - 1 : rr);
  remapMerges(n.meta, (rr) => rr === r ? null : rr > r ? rr - 1 : rr, (c) => c, false);
  return n;
}
function deleteFirstHeadRow(t2) {
  const body = rowCount(t2) - 1 - (hasTotal(t2) ? 1 : 0);
  if (body < 2) return t2;
  const n = cloneTable(t2);
  n.cells.splice(0, 1);
  remapCells(n.meta, (rr, c) => rr === 0 ? null : [rr - 1, c]);
  remapRows(n.meta, (rr) => rr === 0 ? null : rr - 1);
  remapMerges(n.meta, (rr) => rr === 0 ? null : rr - 1, (c) => c, false);
  if (n.meta.merge) {
    n.meta.merge = n.meta.merge.filter((m) => {
      const q = parseRange(m);
      return !q || !(q.r1 < 1 && q.r2 >= 1);
    });
    if (!n.meta.merge.length) delete n.meta.merge;
  }
  return n;
}
function insertCol(t2, at) {
  const i = Math.max(0, Math.min(at, colCount(t2)));
  const n = cloneTable(t2);
  for (const row of n.cells) row.splice(i, 0, "");
  n.align.splice(i, 0, null);
  spliceCols(n.meta, colCount(t2), (a) => a.splice(i, 0, null));
  remapCells(n.meta, (r, c) => [r, c >= i ? c + 1 : c]);
  remapMerges(n.meta, (r) => r, (c) => c >= i ? c + 1 : c, true);
  return n;
}
function deleteCol(t2, c) {
  if (c < 0 || c >= colCount(t2) || colCount(t2) <= 1) return t2;
  const n = cloneTable(t2);
  for (const row of n.cells) row.splice(c, 1);
  n.align.splice(c, 1);
  spliceCols(n.meta, colCount(t2), (a) => a.splice(c, 1));
  remapCells(n.meta, (r, cc) => cc === c ? null : [r, cc > c ? cc - 1 : cc]);
  remapMerges(n.meta, (r) => r, (cc) => cc === c ? null : cc > c ? cc - 1 : cc, false);
  return n;
}
function moveRow(t2, from, to) {
  return moveRows(t2, from, from, to);
}
function rowMoveCrossesMerge(t2, r1, r2, insertBefore) {
  return merges(t2).some((m) => {
    const cuts = (before) => m.r1 < before && before <= m.r2;
    return cuts(r1) || cuts(r2 + 1) || insertBefore !== void 0 && cuts(insertBefore);
  });
}
function movedBlockIndex(i, r1, r2, dest) {
  const size = r2 - r1 + 1;
  if (r1 <= i && i <= r2) return dest + i - r1;
  if (dest <= i && i < r1) return i + size;
  if (r2 < i && i < dest + size) return i - size;
  return i;
}
function moveRows(t2, r1, r2, to) {
  const last = rowCount(t2) - 1 - (hasTotal(t2) ? 1 : 0);
  const h = headRows(t2);
  if (r1 > r2 || r1 < h || r2 > last) return t2;
  const size = r2 - r1 + 1;
  const dest = Math.max(h, Math.min(to, last - size + 1));
  if (dest === r1) return t2;
  const n = cloneTable(t2);
  const index = (r) => movedBlockIndex(r, r1, r2, dest);
  n.cells.splice(dest, 0, ...n.cells.splice(r1, size));
  remapCells(n.meta, (r, c) => [index(r), c]);
  remapRows(n.meta, index);
  remapMerges(n.meta, index, (c) => c, false);
  return n;
}
function moveCol(t2, from, to) {
  const last = colCount(t2) - 1;
  if (from < 0 || from > last) return t2;
  const dest = Math.max(0, Math.min(to, last));
  if (dest === from) return t2;
  const n = cloneTable(t2);
  for (const row of n.cells) row.splice(dest, 0, ...row.splice(from, 1));
  n.align.splice(dest, 0, ...n.align.splice(from, 1));
  spliceCols(n.meta, colCount(t2), (a) => a.splice(dest, 0, ...a.splice(from, 1)));
  remapCells(n.meta, (r, c) => [r, movedIndex(c, from, dest)]);
  remapMerges(n.meta, (r) => r, (c) => movedIndex(c, from, dest), false);
  return n;
}
function movedIndex(i, from, to) {
  if (i === from) return to;
  if (from < to && i > from && i <= to) return i - 1;
  if (from > to && i >= to && i < from) return i + 1;
  return i;
}
function setAlign(t2, c, a) {
  if (c < 0 || c >= colCount(t2)) return t2;
  const keys = Object.keys(t2.meta.al ?? {}).filter((k) => parseRef(k)?.c === c);
  if (t2.align[c] === a && !keys.length) return t2;
  const n = cloneTable(t2);
  n.align[c] = a;
  if (n.meta.al) {
    for (const k of keys) delete n.meta.al[k];
    if (!Object.keys(n.meta.al).length) delete n.meta.al;
  }
  return n;
}
function cellAlignOf(t2, r, c) {
  const m = mergeAt(t2, r, c);
  const k = m ? cellRef(m.r1, m.c1) : cellRef(r, c);
  return t2.meta.al?.[k] ?? t2.align[m ? m.c1 : c] ?? null;
}
function setCellAlign(t2, cells, a, def = "left") {
  const n = cloneTable(t2);
  const al = { ...n.meta.al ?? {} };
  for (const p of cells) {
    if (p.r < 0 || p.r >= rowCount(t2) || p.c < 0 || p.c >= colCount(t2)) continue;
    const m = mergeAt(t2, p.r, p.c);
    const r = m ? m.r1 : p.r;
    const c = m ? m.c1 : p.c;
    const k = cellRef(r, c);
    if (a === (t2.align[c] ?? def)) delete al[k];
    else al[k] = a;
  }
  if (Object.keys(al).length) n.meta.al = al;
  else delete n.meta.al;
  return n;
}
function vAlignOf(t2, c) {
  return t2.meta.va?.[c] ?? null;
}
function setVAlign(t2, c, v) {
  if (c < 0 || c >= colCount(t2) || vAlignOf(t2, c) === v) return t2;
  const n = cloneTable(t2);
  const va = (n.meta.va ?? []).slice(0, colCount(t2));
  while (va.length < colCount(t2)) va.push(null);
  va[c] = v;
  if (va.some(Boolean)) n.meta.va = va;
  else delete n.meta.va;
  return n;
}
function vAlignAll(t2, v) {
  let n = t2;
  for (let c = 0; c < colCount(t2); c++) n = setVAlign(n, c, v);
  return n;
}
function setWidth(t2, c, w) {
  if (c < 0 || c >= colCount(t2)) return t2;
  const n = cloneTable(t2);
  const ws = widths(n.meta, colCount(t2));
  ws[c] = w == null ? null : Math.max(40, Math.min(2e3, Math.round(w)));
  n.meta.w = ws;
  return n;
}
function setBg(t2, cells, color) {
  const n = cloneTable(t2);
  const bg = { ...n.meta.bg ?? {} };
  for (const { r, c } of cells) {
    if (r < 0 || r >= rowCount(t2) || c < 0 || c >= colCount(t2)) continue;
    const k = cellRef(r, c);
    if (color) bg[k] = color;
    else delete bg[k];
  }
  n.meta.bg = bg;
  return n;
}
function setFg(t2, cells, color) {
  const n = cloneTable(t2);
  const fg = { ...n.meta.fg ?? {} };
  for (const { r, c } of cells) {
    if (r < 0 || r >= rowCount(t2) || c < 0 || c >= colCount(t2)) continue;
    const k = cellRef(r, c);
    if (color) fg[k] = color;
    else delete fg[k];
  }
  n.meta.fg = fg;
  return n;
}
function setFontSize(t2, cells, size) {
  const n = cloneTable(t2);
  const fz = { ...n.meta.fz ?? {} };
  for (const p of cells) {
    const k = cellRef(p.r, p.c);
    if (size && size !== 1) fz[k] = size;
    else delete fz[k];
  }
  if (Object.keys(fz).length) n.meta.fz = fz;
  else delete n.meta.fz;
  return n;
}
function fontSizeOf(t2, r, c) {
  return t2.meta.fz?.[cellRef(r, c)] ?? null;
}
function setTableFontSize(t2, size) {
  if ((t2.meta.fs ?? null) === size) return t2;
  const n = cloneTable(t2);
  if (size) n.meta.fs = size;
  else delete n.meta.fs;
  return n;
}
function fgOf(t2, r, c) {
  return t2.meta.fg?.[cellRef(r, c)] ?? null;
}
function setWide(t2, wide) {
  if (!!t2.meta.wide === wide) return t2;
  const n = cloneTable(t2);
  if (wide) n.meta.wide = 1;
  else delete n.meta.wide;
  return n;
}
function setFit(t2, fit) {
  if (!!t2.meta.fit === fit && !(fit && t2.meta.wide)) return t2;
  const n = cloneTable(t2);
  if (fit) {
    n.meta.fit = 1;
    delete n.meta.wide;
  } else delete n.meta.fit;
  return n;
}
function setWidths(t2, ws) {
  const n = cloneTable(t2);
  n.meta.w = Array.from({ length: colCount(t2) }, (_, c) => ws[c] ? Math.max(40, Math.min(2e3, Math.round(ws[c]))) : null);
  return n;
}
function bgOf(t2, r, c) {
  return t2.meta.bg?.[cellRef(r, c)] ?? null;
}
function widthOf(t2, c) {
  return t2.meta.w?.[c] ?? null;
}
var mergeCache = /* @__PURE__ */ new WeakMap();
function merges(t2) {
  const list = t2.meta.merge;
  if (!list || list.length === 0) return [];
  const rows2 = rowCount(t2);
  const cols = colCount(t2);
  const sig = list.join(",");
  const hit = mergeCache.get(list);
  if (hit && hit.sig === sig && hit.rows === rows2 && hit.cols === cols) return hit.rects.slice();
  const rects = list.map(parseRange).filter((r) => r !== null && r.r2 < rows2 && r.c2 < cols);
  mergeCache.set(list, { sig, rows: rows2, cols, rects });
  return rects.slice();
}
function mergeAt(t2, r, c) {
  return merges(t2).find((m) => r >= m.r1 && r <= m.r2 && c >= m.c1 && c <= m.c2) ?? null;
}
var overlaps = (a, b) => a.r1 <= b.r2 && b.r1 <= a.r2 && a.c1 <= b.c2 && b.c1 <= a.c2;
function mergeCells(t2, rect) {
  let r = { ...rect };
  for (let grew = true; grew; ) {
    grew = false;
    for (const m of merges(t2)) {
      if (overlaps(m, r) && (m.r1 < r.r1 || m.c1 < r.c1 || m.r2 > r.r2 || m.c2 > r.c2)) {
        r = { r1: Math.min(r.r1, m.r1), c1: Math.min(r.c1, m.c1), r2: Math.max(r.r2, m.r2), c2: Math.max(r.c2, m.c2) };
        grew = true;
      }
    }
  }
  r = { r1: Math.max(0, r.r1), c1: Math.max(0, r.c1), r2: Math.min(rowCount(t2) - 1, r.r2), c2: Math.min(colCount(t2) - 1, r.c2) };
  if (r.r1 === r.r2 && r.c1 === r.c2) return t2;
  if (crossesHead(t2, r)) return t2;
  const n = cloneTable(t2);
  n.meta.merge = [...merges(t2).filter((m) => !overlaps(m, r)).map(rangeRef), rangeRef(r)];
  return n;
}
function crossesHead(t2, r) {
  const h = headRows(t2);
  return r.r1 < h && r.r2 >= h;
}
function isCovered(t2, r, c) {
  const m = mergeAt(t2, r, c);
  return !!m && (m.r1 !== r || m.c1 !== c);
}
function unmergeAt(t2, r, c) {
  const m = mergeAt(t2, r, c);
  if (!m) return t2;
  const n = cloneTable(t2);
  n.meta.merge = merges(t2).filter((x) => x !== m && rangeRef(x) !== rangeRef(m)).map(rangeRef);
  return n;
}
function clearCells(t2, cells) {
  const can = (r, c) => !isFxCell(t2, r, c) && !isCalcCell(t2, r, c);
  if (!cells.some(({ r, c }) => t2.cells[r]?.[c] && can(r, c))) return t2;
  const n = cloneTable(t2);
  for (const { r, c } of cells) if (n.cells[r]?.[c] !== void 0 && can(r, c)) n.cells[r][c] = "";
  return n;
}
function pasteGrid(t2, r, c, grid) {
  if (!grid.length) return t2;
  let n = cloneTable(t2);
  const width2 = Math.max(...grid.map((row) => row.length));
  const total = () => hasTotal(n) && r < rowCount(n) - 1 ? 1 : 0;
  while (rowCount(n) - total() < r + grid.length) n = insertRow(n, rowCount(n));
  while (colCount(n) < c + width2) n = insertCol(n, colCount(n));
  grid.forEach((row, i) => row.forEach((v, j) => n.cells[r + i][c + j] = v));
  return followRenames(t2, n);
}
function fillRange(t2, src, dir, count, copy = false) {
  let n = cloneTable(t2);
  const vertical = dir === "down" || dir === "up";
  let cnt = count;
  if (dir === "up") cnt = Math.min(count, src.r1 - (src.r1 >= headRows(t2) ? headRows(t2) : 0));
  if (dir === "left") cnt = Math.min(count, src.c1);
  if (cnt <= 0) return { table: t2, filled: src };
  const total = () => hasTotal(n) && src.r2 < rowCount(n) - 1 ? 1 : 0;
  if (dir === "down") while (rowCount(n) - total() < src.r2 + 1 + cnt) n = insertRow(n, rowCount(n));
  if (dir === "right") while (colCount(n) < src.c2 + 1 + cnt) n = insertCol(n, colCount(n));
  if (vertical) {
    for (let c = src.c1; c <= src.c2; c++) {
      const source = [];
      for (let r = src.r1; r <= src.r2; r++) source.push(n.cells[r][c]);
      const vals = fillSeries(source, cnt, dir === "up", copy);
      vals.forEach((v, k) => n.cells[dir === "down" ? src.r2 + 1 + k : src.r1 - 1 - k][c] = v);
    }
  } else {
    for (let r = src.r1; r <= src.r2; r++) {
      const source = n.cells[r].slice(src.c1, src.c2 + 1);
      const vals = fillSeries(source, cnt, dir === "left", copy);
      vals.forEach((v, k) => n.cells[r][dir === "right" ? src.c2 + 1 + k : src.c1 - 1 - k] = v);
    }
  }
  const filled = dir === "down" ? { ...src, r2: src.r2 + cnt } : dir === "up" ? { ...src, r1: src.r1 - cnt } : dir === "right" ? { ...src, c2: src.c2 + cnt } : { ...src, c1: src.c1 - cnt };
  return { table: n, filled };
}
function setTableLook(t2, look) {
  if (look.head !== void 0 && !canSetHead(t2, look.head)) return t2;
  const n = cloneTable(t2);
  if (look.headerCol !== void 0) {
    if (look.headerCol) n.meta.headerCol = true;
    else {
      delete n.meta.headerCol;
      if (n.meta.freeze === 1) delete n.meta.freeze;
    }
  }
  if (look.freeze !== void 0) {
    if (look.freeze && n.meta.headerCol) n.meta.freeze = 1;
    else delete n.meta.freeze;
  }
  if (look.head !== void 0) {
    withHead(n, look.head);
    if (look.head === 0) delete n.meta.fold;
  }
  if (look.style !== void 0) {
    if (look.style) n.meta.style = look.style;
    else delete n.meta.style;
  }
  if (look.density !== void 0) {
    if (look.density) n.meta.density = look.density;
    else delete n.meta.density;
  }
  if (look.zebra !== void 0) {
    if (look.zebra === null) delete n.meta.zebra;
    else n.meta.zebra = look.zebra ? 1 : 0;
  }
  return look.head !== void 0 ? followRenames(t2, n) : n;
}
function setFolded(t2, on) {
  if (on === (t2.meta.fold === 1)) return t2;
  if (on && (headRows(t2) === 0 || rowCount(t2) <= headRows(t2))) return t2;
  const n = cloneTable(t2);
  if (on) n.meta.fold = 1;
  else delete n.meta.fold;
  return n;
}
function setColLock(t2, on) {
  if (on === (t2.meta.lock === 1)) return t2;
  const n = cloneTable(t2);
  if (on) {
    n.meta.lock = 1;
    delete n.meta.fit;
  } else delete n.meta.lock;
  return n;
}
function frozenCols(t2) {
  const f = t2.meta.freeze;
  if (typeof f !== "number" || f < 1) return 0;
  return Math.max(0, Math.min(f, colCount(t2) - 1));
}
var PIN_DEFAULTS = { stickyHeader: true, freezeFirstCol: false };
function effectiveFrozenCols(t2, freezeFirst = false, cards = false) {
  const explicit = frozenCols(t2);
  if (explicit || !freezeFirst || cards || colCount(t2) < 2 || isHiddenCol(t2, 0)) return explicit;
  return merges(t2).some((m) => m.c1 === 0 && m.c2 > 0) ? 0 : 1;
}
function setFreeze(t2, n) {
  const v = n && n >= 1 ? Math.min(Math.floor(n), Math.max(1, colCount(t2) - 1)) : null;
  if ((t2.meta.freeze ?? null) === v) return t2;
  const c = cloneTable(t2);
  if (v) c.meta.freeze = v;
  else delete c.meta.freeze;
  return c;
}
function rowHeightOf(t2, r) {
  return t2.meta.rh?.[String(r + 1)] ?? null;
}
function setRowHeight(t2, rows2, h) {
  const v = h === null ? null : Math.round(Math.max(ROW_MIN_H, Math.min(ROW_MAX_H, h)));
  const ok = rows2.filter((r) => r >= 0 && r < rowCount(t2));
  if (ok.every((r) => rowHeightOf(t2, r) === v)) return t2;
  const n = cloneTable(t2);
  const rh = { ...n.meta.rh ?? {} };
  for (const r of ok) {
    if (v === null) delete rh[String(r + 1)];
    else rh[String(r + 1)] = v;
  }
  if (Object.keys(rh).length) n.meta.rh = rh;
  else delete n.meta.rh;
  return n;
}
function truncOf(t2, c) {
  return t2.meta.trunc?.[c] === 1;
}
function setTrunc(t2, cols, on) {
  const ok = cols.filter((c) => c >= 0 && c < colCount(t2));
  if (ok.every((c) => truncOf(t2, c) === on)) return t2;
  const n = cloneTable(t2);
  const a = Array.from({ length: colCount(t2) }, (_, i) => n.meta.trunc?.[i] ?? null);
  for (const c of ok) a[c] = on ? 1 : null;
  if (a.some(Boolean)) n.meta.trunc = a;
  else delete n.meta.trunc;
  return n;
}
function hiddenCols(t2) {
  const n = colCount(t2);
  const out = [];
  for (let c = 0; c < n; c++) if (t2.meta.hide?.[c] === 1) out.push(c);
  return out.length >= n ? [] : out;
}
function isHiddenCol(t2, c) {
  return t2.meta.hide?.[c] === 1 && hiddenCols(t2).includes(c);
}
function visibleCols(t2) {
  const h = new Set(hiddenCols(t2));
  return Array.from({ length: colCount(t2) }, (_, c) => c).filter((c) => !h.has(c));
}
function setHidden(t2, cols, on) {
  const n0 = colCount(t2);
  const ok = cols.filter((c) => c >= 0 && c < n0);
  const now = new Set(hiddenCols(t2));
  if (ok.every((c) => now.has(c) === on)) return t2;
  const a = Array.from({ length: n0 }, (_, i) => now.has(i) ? 1 : null);
  for (const c of ok) a[c] = on ? 1 : null;
  if (a.every(Boolean)) return t2;
  const n = cloneTable(t2);
  if (a.some(Boolean)) n.meta.hide = a;
  else delete n.meta.hide;
  return n;
}
function withoutHiddenCols(t2) {
  const hid = new Set(hiddenCols(t2));
  if (!hid.size) return t2;
  let n = cloneTable(t2);
  for (const m of merges(t2)) {
    if (!hid.has(m.c1)) continue;
    let keep = m.c1;
    while (keep <= m.c2 && hid.has(keep)) keep++;
    if (keep > m.c2) continue;
    n.cells[m.r1][keep] = mergedText(t2, m);
  }
  for (const c of [...hid].sort((a, b) => b - a)) n = deleteCol(n, c);
  delete n.meta.hide;
  return n;
}
function alignAll(t2, a) {
  const n = cloneTable(t2);
  n.align = n.align.map(() => a);
  delete n.meta.al;
  return n;
}
function clearAllBg(t2) {
  const has = (m) => !!m && Object.keys(m).length > 0;
  if (!has(t2.meta.bg) && !has(t2.meta.fg)) return t2;
  const n = cloneTable(t2);
  delete n.meta.bg;
  delete n.meta.fg;
  return n;
}
function autoWidthAll(t2) {
  if (!t2.meta.w?.some((x) => x != null) && !t2.meta.fit && !t2.meta.wide) return t2;
  const n = cloneTable(t2);
  delete n.meta.w;
  delete n.meta.wide;
  delete n.meta.fit;
  return n;
}
function mergedText(t2, m) {
  const seen = [];
  for (let r = m.r1; r <= m.r2; r++)
    for (let c = m.c1; c <= m.c2; c++) {
      const v = t2.cells[r]?.[c] ?? "";
      if (v.trim() && !seen.includes(v)) seen.push(v);
    }
  return seen.join("\n");
}
function shownText(t2, r, c) {
  const m = mergeAt(t2, r, c);
  return m ? mergedText(t2, m) : t2.cells[r]?.[c] ?? "";
}
function editCell(t2, r, c, text) {
  const m = mergeAt(t2, r, c);
  if (!m) return followRenames(t2, setCell(t2, r, c, text));
  if (text === mergedText(t2, m)) return t2;
  const n = cloneTable(t2);
  for (let i = m.r1; i <= m.r2; i++) for (let j = m.c1; j <= m.c2; j++) n.cells[i][j] = "";
  n.cells[m.r1][m.c1] = text;
  return followRenames(t2, n);
}
var NUM_LIKE = /^[-+]?[¥$€£]?\s*[\d,]*\.?\d+\s*%?$/;
var DATE_LIKE = /^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})/;
function compareCells(a, b) {
  const sa = splitOuterMarks(a).inner;
  const sb = splitOuterMarks(b).inner;
  const ea = !sa;
  const eb = !sb;
  if (ea || eb) return ea === eb ? 0 : ea ? 1 : -1;
  const na = NUM_LIKE.test(sa);
  const nb = NUM_LIKE.test(sb);
  if (na && nb) return parseFloat(sa.replace(/[^\d.+-]/g, "")) - parseFloat(sb.replace(/[^\d.+-]/g, ""));
  const da = DATE_LIKE.exec(sa);
  const db = DATE_LIKE.exec(sb);
  if (da && db) return Date.UTC(+da[1], +da[2] - 1, +da[3]) - Date.UTC(+db[1], +db[2] - 1, +db[3]);
  return sa.localeCompare(sb, "zh-Hans-CN", { numeric: true, sensitivity: "base" });
}
function canSortRows(t2) {
  return !merges(t2).some((m) => m.r2 > m.r1 && m.r2 >= headRows(t2));
}
function dateSortKey(text, parseNote) {
  if (!text.trim()) return { g: 2, d: 0 };
  const v = readDate(text, parseNote);
  return v ? { g: 0, d: Date.UTC(v.y, v.m - 1, v.d) } : { g: 1, d: 0 };
}
function sortRows(t2, c, desc, lastFixed = false, parseNote) {
  if (!canSortRows(t2)) return t2;
  const last = rowCount(t2) - (lastFixed ? 1 : 0);
  const h = headRows(t2);
  const idx = Array.from({ length: Math.max(0, last - h) }, (_, i) => i + h);
  const isDate = colTypeOf(t2, c)?.t === "date" && !formulaOf(t2, c);
  const keys = isDate ? new Map(idx.map((r) => [r, dateSortKey(t2.cells[r][c], parseNote)])) : null;
  const sorted = [...idx].sort((x, y) => {
    if (keys) {
      const a = keys.get(x);
      const b = keys.get(y);
      if (a.g !== b.g) return a.g - b.g || x - y;
      const d2 = a.g === 0 ? a.d - b.d : a.g === 1 ? compareCells(t2.cells[x][c], t2.cells[y][c]) : 0;
      return (desc ? -d2 : d2) || x - y;
    }
    const d = compareCells(t2.cells[x][c], t2.cells[y][c]);
    const empty = !t2.cells[x][c].trim() || !t2.cells[y][c].trim();
    return (desc && !empty ? -d : d) || x - y;
  });
  if (sorted.every((v, i) => v === idx[i])) return t2;
  const n = cloneTable(t2);
  const pos = /* @__PURE__ */ new Map();
  sorted.forEach((from, i) => {
    n.cells[i + h] = t2.cells[from].slice();
    pos.set(from, i + h);
  });
  remapCells(n.meta, (r, cc) => [pos.get(r) ?? r, cc]);
  remapRows(n.meta, (r) => pos.get(r) ?? r);
  return n;
}
function duplicateRow(t2, r) {
  if (r < firstMovable(t2) || r >= rowCount(t2)) return t2;
  const n = insertRow(t2, r + 1);
  n.cells[r + 1] = t2.cells[r].slice();
  for (const key of ["bg", "fg", "fz", "al"]) {
    const m = { ...n.meta[key] ?? {} };
    for (let c = 0; c < colCount(t2); c++) {
      const v = t2.meta[key]?.[cellRef(r, c)];
      if (v) m[cellRef(r + 1, c)] = v;
    }
    n.meta[key] = m;
  }
  const h = rowHeightOf(t2, r);
  if (h) n.meta.rh = { ...n.meta.rh ?? {}, [String(r + 2)]: h };
  return n;
}
function duplicateCol(t2, c) {
  if (c < 0 || c >= colCount(t2)) return t2;
  let n = insertCol(t2, c + 1);
  for (let r = 0; r < rowCount(t2); r++) n.cells[r][c + 1] = t2.cells[r][c];
  n.align[c + 1] = t2.align[c];
  n = setVAlign(n, c + 1, vAlignOf(t2, c));
  const w = widthOf(t2, c);
  if (w) n = setWidth(n, c + 1, w);
  if (colTypeOf(t2, c)) n = setColType(n, c + 1, colTypeOf(t2, c));
  if (t2.meta.opts?.[c]) {
    n = cloneTable(n);
    const opts = Array.from({ length: colCount(n) }, (_, i) => n.meta.opts?.[i] ?? null);
    opts[c + 1] = { ...t2.meta.opts[c] };
    n.meta.opts = opts;
  }
  if (formulaOf(t2, c)) n = setFormula(n, c + 1, formulaOf(t2, c), fxPlacesOf(t2, c));
  if (truncOf(t2, c)) n = setTrunc(n, [c + 1], true);
  for (const key of ["bg", "fg", "fz", "al"]) {
    const m = { ...n.meta[key] ?? {} };
    for (let r = 0; r < rowCount(t2); r++) {
      const v = t2.meta[key]?.[cellRef(r, c)];
      if (v) m[cellRef(r, c + 1)] = v;
    }
    n.meta[key] = m;
  }
  return n;
}
function insertRows(t2, at, k) {
  let n = t2;
  for (let i = 0; i < k; i++) n = insertRow(n, at);
  return n;
}
function insertCols(t2, at, k) {
  let n = t2;
  for (let i = 0; i < k; i++) n = insertCol(n, at);
  return n;
}
var CHECK_RE = /^\[( |x|X)\](?=\s|$)/;
function toggleCheck(t2, r, c) {
  const v = t2.cells[r]?.[c];
  const m = v === void 0 ? null : CHECK_RE.exec(v);
  if (!m) return t2;
  return setCell(t2, r, c, (m[1] === " " ? "[x]" : "[ ]") + v.slice(3));
}
var TASK_RE = /^(\s*(?:[-*+]|\d+[.)])\s+\[)([^\]])\]/;
function toggleTask(t2, r, c, n) {
  const v = t2.cells[r]?.[c];
  if (v === void 0) return t2;
  const parts = v.split(/(<br\s*\/?>|\n)/i);
  let k = 0;
  for (let i = 0; i < parts.length; i += 2) {
    const m = TASK_RE.exec(parts[i]);
    if (!m) continue;
    if (k++ !== n) continue;
    parts[i] = m[1] + (m[2] === " " ? "x" : " ") + parts[i].slice(m[1].length + 1);
    return setCell(t2, r, c, parts.join(""));
  }
  return t2;
}
function hasTotal(t2) {
  return !!t2.meta.calc?.some(Boolean);
}
function isCalcCell(t2, r, c) {
  return hasTotal(t2) && r === rowCount(t2) - 1 && !!t2.meta.calc?.[c];
}
function parseNum(s) {
  const raw = splitOuterMarks(s).inner.replace(/[,，\s]/g, "").replace(/^[+]/, "").replace(/^(-?)[¥$€£]/, "$1");
  const pct = raw.endsWith("%");
  const body = pct ? raw.slice(0, -1) : raw;
  if (!/^-?\d+(\.\d+)?$/.test(body)) return null;
  const i = body.indexOf(".");
  return { v: Number(body), places: i < 0 ? 0 : body.length - i - 1, pct };
}
function fmt(v, places, pct) {
  const p = Math.min(4, places);
  return (Number.isInteger(v) && p === 0 ? String(v) : v.toFixed(p)) + (pct ? "%" : "");
}
function calcColumn(t2, c, how) {
  const last = rowCount(t2) - 1;
  const cells = t2.cells.slice(headRows(t2), last).map((r) => r[c] ?? "");
  if (how === "count") return String(cells.filter((x) => x.trim()).length);
  const nums = cells.map(parseNum).filter((x) => !!x);
  if (!nums.length) return "";
  const places = Math.max(...nums.map((x) => x.places));
  const pct = nums.every((x) => x.pct);
  const vals = nums.map((x) => x.v);
  if (how === "sum") return fmt(vals.reduce((a, b) => a + b, 0), places, pct);
  if (how === "avg") {
    const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
    return fmt(avg, Number.isInteger(avg) ? places : Math.max(places, 2), pct);
  }
  return fmt(how === "max" ? Math.max(...vals) : Math.min(...vals), places, pct);
}
function rangeStats(t2, cells) {
  const texts = cells.map((p) => t2.cells[p.r]?.[p.c] ?? "");
  const count = texts.filter((x) => x.trim()).length;
  const nums = texts.map(parseNum).filter((x) => !!x);
  if (!nums.length) return { count, nums: 0, sum: "", avg: "", min: "", max: "" };
  const places = Math.max(...nums.map((x) => x.places));
  const pct = nums.every((x) => x.pct);
  const vals = nums.map((x) => x.v);
  const total = vals.reduce((a, b) => a + b, 0);
  const avg = total / vals.length;
  const cs = new Set(cells.map((p) => p.c));
  const nf = cs.size === 1 ? numFmtOf(t2, [...cs][0]) : null;
  const out = (v) => nf && v ? reformatNumber(v, nf) : v;
  return {
    count,
    nums: nums.length,
    sum: out(fmt(total, places, pct)),
    avg: out(fmt(avg, Number.isInteger(avg) ? places : Math.max(places, 2), pct)),
    min: out(fmt(Math.min(...vals), places, pct)),
    max: out(fmt(Math.max(...vals), places, pct))
  };
}
var AUTO_LABELS = /* @__PURE__ */ new Set(["\u5408\u8BA1", "\u7EDF\u8BA1", "Total", "Summary"]);
function totalsAllSum(t2) {
  return (t2.meta.calc ?? []).every((x) => !x || x === "sum");
}
function setCalc(t2, c, how, labels = { sum: "\u5408\u8BA1", mixed: "\u7EDF\u8BA1" }) {
  const names = typeof labels === "string" ? { sum: labels, mixed: labels } : labels;
  let n = cloneTable(t2);
  const added = !!how && !hasTotal(t2);
  if (added) n.cells.push(Array.from({ length: colCount(t2) }, () => ""));
  const calc = Array.from({ length: colCount(n) }, (_, i) => n.meta.calc?.[i] ?? null);
  calc[c] = how;
  n.meta.calc = calc;
  if (!calc.some(Boolean)) delete n.meta.calc;
  if (hasTotal(n) && !calc[0]) {
    const last = rowCount(n) - 1;
    const cur = n.cells[last][0].trim();
    const { marks, inner: inner2 } = splitOuterMarks(cur);
    if (added && !cur || AUTO_LABELS.has(inner2)) {
      n.cells[last][0] = wrapOuterMarks(marks, totalsAllSum(n) ? names.sum : names.mixed);
    }
  }
  n = computeTotals(n);
  return n;
}
function computeTotals(t2) {
  if (!hasTotal(t2)) return t2;
  const last = rowCount(t2) - 1;
  let n = null;
  t2.meta.calc?.forEach((how, c) => {
    if (!how || c >= colCount(t2)) return;
    const cur = (n ?? t2).cells[last][c];
    const raw = calcColumn(t2, c, how);
    const nf = how === "count" ? null : numFmtOf(t2, c);
    const formatted = nf && raw ? reformatNumber(raw, nf) : raw;
    const v = formatted ? wrapOuterMarks(splitOuterMarks(cur).marks, formatted) : "";
    if (cur !== v) {
      n ?? (n = cloneTable(t2));
      n.cells[last][c] = v;
    }
  });
  return n ?? t2;
}
var OPT_COLORS = ["blue", "green", "orange", "purple", "red", "yellow", "gray"];
function optionValues(t2, c) {
  const end = rowCount(t2) - (hasTotal(t2) ? 1 : 0);
  const out = [];
  const multi = t2.meta.ty?.[c]?.t === "multi";
  for (let r = headRows(t2); r < end; r++) {
    const raw = t2.cells[r]?.[c] ?? "";
    for (const v of multi ? splitTags(raw) : [raw.trim()]) if (v && !out.includes(v)) out.push(v);
  }
  return out;
}
function setOptionsCol(t2, c, on) {
  const n = cloneTable(t2);
  const opts = Array.from({ length: colCount(n) }, (_, i) => n.meta.opts?.[i] ?? null);
  opts[c] = on ? {} : null;
  n.meta.opts = opts;
  if (!opts.some(Boolean)) delete n.meta.opts;
  return syncOptions(n);
}
function syncOptions(t2) {
  if (!t2.meta.opts?.some(Boolean)) return t2;
  let n = null;
  t2.meta.opts.forEach((m, c) => {
    if (!m || c >= colCount(t2)) return;
    for (const v of optionValues(t2, c)) {
      const cur = (n ?? t2).meta.opts?.[c] ?? {};
      if (cur[v]) continue;
      const used = new Set(Object.values(cur));
      const color = OPT_COLORS.find((x) => !used.has(x)) ?? OPT_COLORS[Object.keys(cur).length % OPT_COLORS.length];
      n ?? (n = cloneTable(t2));
      const opts = n.meta.opts;
      opts[c] = { ...opts[c] ?? {}, [v]: color };
    }
  });
  return n ?? t2;
}
function setOptionColor(t2, c, value, color) {
  if (!t2.meta.opts?.[c]) return t2;
  const n = cloneTable(t2);
  n.meta.opts[c] = { ...n.meta.opts[c], [value.trim()]: color };
  return n;
}
function normalize(t2) {
  return computeTotals(computeFormulas(syncOptions(applyColTypes(t2))));
}
function colTypeOf(t2, c) {
  return t2.meta.ty?.[c] ?? null;
}
var COL_KINDS = ["text", "status", "multi", "date", "num", "bar", "enc"];
function colKindOf(t2, c) {
  const ty = colTypeOf(t2, c);
  if (ty) return ty.t;
  return t2.meta.opts?.[c] ? "status" : "text";
}
function setColType(t2, c, ty) {
  if (c < 0 || c >= colCount(t2)) return t2;
  const n = cloneTable(t2);
  const a = Array.from({ length: colCount(n) }, (_, i) => n.meta.ty?.[i] ?? null);
  const old = a[c];
  if (old?.t === "num" && ty?.t === "num" && old.d !== ty.d && !formulaOf(n, c))
    for (const r of dataCells(n, c)) n.cells[r][c] = trimZeros(n.cells[r][c], ty.d ?? 0);
  a[c] = ty ? { ...ty } : null;
  if (a.some(Boolean)) n.meta.ty = a;
  else delete n.meta.ty;
  return applyColTypes(n);
}
function setColKind(t2, c, kind) {
  if (c < 0 || c >= colCount(t2) || colKindOf(t2, c) === kind) return t2;
  if (formulaOf(t2, c) && kind !== "text" && kind !== "num") return t2;
  const cur = colTypeOf(t2, c);
  const ty = kind === "text" || kind === "status" ? null : cur?.t === kind ? cur : { t: kind };
  let n = setColType(t2, c, ty);
  const wantOpts = kind === "status" || kind === "multi";
  if (wantOpts !== !!n.meta.opts?.[c]) n = setOptionsCol(n, c, wantOpts);
  return normalize(n);
}
function dataCells(t2, c) {
  const out = [];
  const end = rowCount(t2) - (hasTotal(t2) ? 1 : 0);
  for (let r = headRows(t2); r < end; r++) {
    const m = mergeAt(t2, r, c);
    if (m && (m.r1 !== r || m.c1 !== c)) continue;
    out.push(r);
  }
  return out;
}
function applyColTypes(t2) {
  if (!t2.meta.ty?.some(Boolean)) return t2;
  let n = null;
  t2.meta.ty.forEach((ty, c) => {
    if (!ty || c >= colCount(t2) || formulaOf(t2, c)) return;
    const fix = ty.t === "num" ? (s) => reformatNumber(s, ty) : ty.t === "date" ? (s) => reformatDate(s, ty.f) : ty.t === "multi" ? (s) => joinTags(splitTags(s)) : null;
    if (!fix) return;
    for (const r of dataCells(t2, c)) {
      const v = (n ?? t2).cells[r][c];
      const next = fix(v);
      if (next !== v) {
        n ?? (n = cloneTable(t2));
        n.cells[r][c] = next;
      }
    }
  });
  return n ?? t2;
}
function numFmtOf(t2, c) {
  const ty = colTypeOf(t2, c);
  return ty?.t === "num" ? ty : null;
}
function formulaOf(t2, c) {
  return t2.meta.fx?.[c] ?? null;
}
function fxPlacesOf(t2, c) {
  return t2.meta.fxd?.[c] ?? null;
}
function isFxCell(t2, r, c) {
  if (!formulaOf(t2, c) || r < headRows(t2) || r >= rowCount(t2)) return false;
  return !(hasTotal(t2) && r === rowCount(t2) - 1);
}
function columnNames(t2) {
  const r = headRows(t2) - 1;
  if (r < 0) return Array.from({ length: colCount(t2) }, (_, c) => colName(c));
  return Array.from({ length: colCount(t2) }, (_, c) => {
    const m = mergeAt(t2, r, c);
    const src = m ? t2.cells[m.r1][m.c1] : t2.cells[r]?.[c] ?? "";
    return cellFromSource(src).replace(/\\\|/g, "|").replace(/\s+/g, " ").trim();
  });
}
function nameIndex(t2) {
  const idx = /* @__PURE__ */ new Map();
  columnNames(t2).forEach((name, c) => {
    if (!nameOk(name)) return;
    idx.set(name, idx.has(name) ? -1 : c);
  });
  return idx;
}
function analyze(t2) {
  const out = /* @__PURE__ */ new Map();
  const fx = t2.meta.fx;
  if (!fx) return out;
  const idx = nameIndex(t2);
  const names = columnNames(t2);
  for (let c = 0; c < colCount(t2); c++) {
    const src = fx[c];
    if (!src) continue;
    let node;
    try {
      node = parseFormula(src);
    } catch (e) {
      out.set(c, { deps: [], error: fxErrorOf(e) ?? { code: "syntax" } });
      continue;
    }
    const deps = [];
    let error;
    for (const name of formulaRefs(node)) {
      const at = idx.get(name);
      if (at === void 0) error ?? (error = { code: "unknownCol", name });
      else if (at === -1) error ?? (error = { code: "ambiguous", name });
      else if (at === c || name === names[c]) error ?? (error = { code: "self", name });
      else deps.push(at);
    }
    out.set(c, error ? { deps: [], error } : { node, deps });
  }
  const state = /* @__PURE__ */ new Map();
  const stack = [];
  const visit = (c) => {
    const info = out.get(c);
    if (!info || info.error) return;
    if (state.get(c) === 2) return;
    if (state.get(c) === 1) {
      for (const x of stack.slice(stack.indexOf(c))) out.set(x, { deps: [], error: { code: "cycle" } });
      return;
    }
    state.set(c, 1);
    stack.push(c);
    for (const d of info.deps) visit(d);
    stack.pop();
    state.set(c, 2);
  };
  for (const c of out.keys()) visit(c);
  return out;
}
function cellNumber(s) {
  const p = parseNum(s);
  if (!p) return null;
  return p.pct ? p.v / 100 : p.v;
}
function fxRows(t2) {
  return [headRows(t2), rowCount(t2) - (hasTotal(t2) ? 1 : 0)];
}
function fxOrder(info) {
  const order = [];
  const seen = /* @__PURE__ */ new Set();
  const visit = (c) => {
    if (seen.has(c)) return;
    seen.add(c);
    const i = info.get(c);
    if (i && !i.error) i.deps.forEach(visit);
    if (i) order.push(c);
  };
  for (const c of info.keys()) visit(c);
  return order;
}
function evalRow(t2, cells, info, r, idx = nameIndex(t2)) {
  try {
    return evalFormula(info.node, (name) => {
      const c = idx.get(name);
      const m = mergeAt(t2, r, c);
      return cellNumber(m ? cells[m.r1][m.c1] : cells[r]?.[c] ?? "");
    });
  } catch (e) {
    const why = fxEmptyOf(e);
    if (why) return why;
    throw e;
  }
}
function computeFormulas(t2) {
  if (!t2.meta.fx?.some(Boolean)) return t2;
  const info = analyze(t2);
  const [r1, r2] = fxRows(t2);
  const idx = nameIndex(t2);
  let n = null;
  for (const c of fxOrder(info)) {
    const i = info.get(c);
    for (let r = r1; r < r2; r++) {
      const m = mergeAt(t2, r, c);
      if (m && (m.r1 !== r || m.c1 !== c)) continue;
      const cells = (n ?? t2).cells;
      const cur = cells[r][c];
      const v = i.error ? "" : evalRow(t2, cells, i, r, idx);
      const nf = numFmtOf(t2, c);
      const raw = typeof v !== "number" ? "" : nf ? formatNumber(v, nf, fxPlacesOf(t2, c) ?? nf.d ?? null) : formatFx(v, fxPlacesOf(t2, c));
      const text = raw ? wrapOuterMarks(splitOuterMarks(cur).marks, raw) : "";
      if (cur !== text) {
        n ?? (n = cloneTable(t2));
        n.cells[r][c] = text;
      }
    }
  }
  return n ?? t2;
}
function formulaError(t2, c) {
  if (!formulaOf(t2, c)) return null;
  return analyze(t2).get(c)?.error ?? null;
}
function fxCellNote(t2, r, c) {
  if (!isFxCell(t2, r, c)) return null;
  const i = analyze(t2).get(c);
  if (!i) return null;
  if (i.error) return i.error;
  const v = evalRow(t2, t2.cells, i, r);
  return typeof v === "number" ? null : v;
}
function checkFormula(t2, c, src, places = null) {
  const n = cloneTable(t2);
  const fx = Array.from({ length: colCount(t2) }, (_, i2) => n.meta.fx?.[i2] ?? null);
  fx[c] = src.trim() || " ";
  n.meta.fx = fx;
  const i = analyze(n).get(c);
  if (i.error) return { error: i.error };
  const [r1, r2] = fxRows(n);
  const idx = nameIndex(n);
  const refs = formulaRefs(i.node).map((name) => {
    const at = idx.get(name);
    return { name, value: r1 < r2 ? cellNumber(n.cells[r1][at] ?? "") : null };
  });
  if (r1 >= r2) return { refs, result: null };
  const v = evalRow(n, n.cells, i, r1);
  return typeof v === "number" ? { refs, result: formatFx(v, places) } : { refs, result: null, empty: v };
}
function setFormula(t2, c, src, places = null) {
  if (c < 0 || c >= colCount(t2)) return t2;
  const n = cloneTable(t2);
  const len = colCount(t2);
  const fx = Array.from({ length: len }, (_, i) => n.meta.fx?.[i] ?? null);
  const fxd = Array.from({ length: len }, (_, i) => n.meta.fxd?.[i] ?? null);
  fx[c] = src?.trim() ? src.trim() : null;
  fxd[c] = fx[c] && places !== null ? places : null;
  if (fx.some(Boolean)) n.meta.fx = fx;
  else delete n.meta.fx;
  if (fxd.some((x) => x !== null)) n.meta.fxd = fxd;
  else delete n.meta.fxd;
  let m = n;
  if (fx[c] && colTypeOf(n, c) && colTypeOf(n, c).t !== "num") m = setColType(n, c, null);
  if (fx[c] && m.meta.opts?.[c]) m = setOptionsCol(m, c, false);
  return computeTotals(computeFormulas(m));
}
function followRenames(prev, next) {
  if (next === prev || !next.meta.fx?.some(Boolean)) return next;
  const a = columnNames(prev);
  const b = columnNames(next);
  const ia = nameIndex(prev);
  const ib = nameIndex(next);
  let out = next;
  for (let c = 0; c < Math.min(a.length, b.length); c++) {
    if (a[c] === b[c] || ia.get(a[c]) !== c || ib.get(b[c]) !== c) continue;
    const fx = out.meta.fx.map((f) => f ? renameInFormula(f, a[c], b[c]) : f);
    if (fx.every((f, i) => f === out.meta.fx[i])) continue;
    if (out === next) out = cloneTable(next);
    out.meta.fx = fx;
  }
  return out;
}
function keepWorkingFormulas(t2) {
  if (!t2.meta.fx?.some(Boolean)) {
    delete t2.meta.fx;
    delete t2.meta.fxd;
    return t2;
  }
  const info = analyze(t2);
  for (const [c, i] of info) {
    if (!i.error) continue;
    t2.meta.fx[c] = null;
    if (t2.meta.fxd) t2.meta.fxd[c] = null;
  }
  if (!t2.meta.fx.some(Boolean)) delete t2.meta.fx;
  if (!t2.meta.fxd?.some((x) => x !== null)) delete t2.meta.fxd;
  return t2;
}
function subTable(t2, rect) {
  const r1 = Math.max(0, rect.r1);
  const c1 = Math.max(0, rect.c1);
  const r2 = Math.min(rowCount(t2) - 1, rect.r2);
  const c2 = Math.min(colCount(t2) - 1, rect.c2);
  if (r1 === 0 && c1 === 0 && r2 === rowCount(t2) - 1 && c2 === colCount(t2) - 1) return cloneTable(t2);
  const cols = (a) => a ? a.slice(c1, c2 + 1) : void 0;
  const shift = (m) => {
    if (!m) return void 0;
    const out = {};
    for (const [k, v] of Object.entries(m)) {
      const p = parseRef(k);
      if (p && p.r >= r1 && p.r <= r2 && p.c >= c1 && p.c <= c2) out[cellRef(p.r - r1, p.c - c1)] = v;
    }
    return out;
  };
  const meta = { ...cloneMeta(t2.meta) };
  const oldHead = headRows(t2);
  const subRows = r2 - r1 + 1;
  const head = oldHead === 0 ? 0 : r1 < oldHead ? Math.max(1, Math.min(oldHead - r1, subRows - 1)) : 1;
  if (head !== 1) meta.head = head;
  else delete meta.head;
  meta.w = cols(t2.meta.w);
  meta.opts = cols(t2.meta.opts);
  meta.ty = cols(t2.meta.ty);
  meta.calc = hasTotal(t2) && r2 === rowCount(t2) - 1 ? cols(t2.meta.calc) : void 0;
  meta.fx = cols(t2.meta.fx);
  meta.fxd = cols(t2.meta.fxd);
  meta.bg = shift(t2.meta.bg);
  meta.fg = shift(t2.meta.fg);
  meta.fz = shift(t2.meta.fz);
  meta.al = shift(t2.meta.al);
  meta.trunc = cols(t2.meta.trunc);
  meta.hide = cols(t2.meta.hide);
  if (t2.meta.rh) {
    const rh = {};
    for (const [k, v] of Object.entries(t2.meta.rh)) {
      const r = Number(k) - 1;
      if (r >= r1 && r <= r2) rh[String(r - r1 + 1)] = v;
    }
    meta.rh = Object.keys(rh).length ? rh : void 0;
  }
  if (c1 > 0) {
    delete meta.headerCol;
    delete meta.freeze;
  } else if (meta.freeze && meta.freeze > c2 - c1 + 1) meta.freeze = c2 - c1 + 1;
  const crosses = (m) => m.r1 < head && m.r2 >= head;
  meta.merge = merges(t2).map((m) => ({ r1: Math.max(m.r1, r1) - r1, c1: Math.max(m.c1, c1) - c1, r2: Math.min(m.r2, r2) - r1, c2: Math.min(m.c2, c2) - c1 })).filter((m) => m.r1 <= m.r2 && m.c1 <= m.c2 && (m.r1 !== m.r2 || m.c1 !== m.c2) && !crosses(m)).map(rangeRef);
  if (!meta.merge.length) delete meta.merge;
  if (meta.bg && !Object.keys(meta.bg).length) delete meta.bg;
  if (meta.fg && !Object.keys(meta.fg).length) delete meta.fg;
  if (meta.fz && !Object.keys(meta.fz).length) delete meta.fz;
  if (meta.al && !Object.keys(meta.al).length) delete meta.al;
  for (const k of Object.keys(meta)) if (meta[k] === void 0) delete meta[k];
  const cells = t2.cells.slice(r1, r2 + 1).map((row) => row.slice(c1, c2 + 1));
  for (const m of merges(t2)) {
    const nr = Math.max(m.r1, r1);
    const nc = Math.max(m.c1, c1);
    if ((nr !== m.r1 || nc !== m.c1) && nr <= Math.min(m.r2, r2) && nc <= Math.min(m.c2, c2)) cells[nr - r1][nc - c1] = t2.cells[m.r1][m.c1];
  }
  const sub = {
    cells,
    align: t2.align.slice(c1, c2 + 1),
    meta,
    style: { ...t2.style }
  };
  return keepWorkingFormulas(sub);
}

// src/core/rowfilter.ts
function searchText(md) {
  if (md.includes("%%\u{1F510}")) return "";
  return md.replace(/%%[\s\S]*?%%/g, " ").replace(/!?\[\[([^\]|]*)(?:\|([^\]]*))?\]\]/g, (_, target, alias) => ` ${alias ?? ""} ${target} `).replace(/!?\[([^\]]*)\]\(([^)]*)\)/g, " $1 $2 ").replace(/<br\s*\/?>/gi, " ").replace(/<[^>]+>/g, "").replace(/\\\|/g, "|").replace(/(\*\*|__|~~|==|`)/g, "").replace(/\s+/g, " ").trim();
}
function filterRows(t2, query) {
  const q = query.trim().toLocaleLowerCase();
  if (!q) return null;
  const rows2 = rowCount(t2);
  const cols = colCount(t2);
  const head = headRows(t2);
  const total = hasTotal(t2) && rows2 - 1 >= head ? rows2 - 1 : -1;
  const parent = Array.from({ length: rows2 }, (_, i) => i);
  const root = (i) => parent[i] === i ? i : parent[i] = root(parent[i]);
  const ms = merges(t2);
  for (const m of ms) for (let r = m.r1 + 1; r <= m.r2; r++) parent[root(r)] = root(m.r1);
  const hit = /* @__PURE__ */ new Set();
  const hidden = new Set(hiddenCols(t2));
  for (let r = head; r < rows2; r++) {
    if (r === total) continue;
    for (let c = 0; c < cols; c++) {
      const m = ms.find((x) => r >= x.r1 && r <= x.r2 && c >= x.c1 && c <= x.c2);
      if (m && (m.r1 !== r || m.c1 !== c)) continue;
      if (hidden.has(c) && !(m && Array.from({ length: m.c2 - m.c1 + 1 }, (_, i) => m.c1 + i).some((x) => !hidden.has(x)))) continue;
      if (searchText(t2.cells[r][c] ?? "").toLocaleLowerCase().includes(q)) {
        hit.add(root(r));
        break;
      }
    }
  }
  const shown2 = /* @__PURE__ */ new Set();
  for (let r = 0; r < rows2; r++) if (r < head || r === total || hit.has(root(r))) shown2.add(r);
  return shown2;
}
function safeWhileFiltered(prev, next, shown2) {
  if (rowCount(prev) !== rowCount(next) || colCount(prev) !== colCount(next)) return false;
  for (let r = 0; r < rowCount(prev); r++) {
    if (shown2.has(r)) continue;
    const a = prev.cells[r];
    const b = next.cells[r];
    if (a === b) continue;
    for (let c = 0; c < colCount(prev); c++) if ((a[c] ?? "") !== (b[c] ?? "")) return false;
  }
  return true;
}

// src/core/cards.ts
var CARD_DEFAULT_FIELDS = 3;
var CARD_DEFAULT_W = 240;
var CARD_WIDTHS = [180, 240, 320];
var IMG_EXT = "(?:png|jpe?g|gif|webp|svg|bmp|avif|heic)";
var ONE_IMAGE = new RegExp(`^\\s*(?:!\\[\\[[^\\]|]+\\.${IMG_EXT}(?:\\|[^\\]]*)?\\]\\]|!\\[[^\\]]*\\]\\([^)\\s]+(?:\\s+"[^"]*")?\\))\\s*$`, "i");
function isImageCell(md) {
  return ONE_IMAGE.test(md);
}
function hasImage(md) {
  return new RegExp(`!\\[\\[[^\\]|]+\\.${IMG_EXT}|!\\[[^\\]]*\\]\\(`, "i").test(md);
}
var isCardView = (t2) => t2.meta.view === "card";
var cardWidth = (t2) => t2.meta.cw ?? CARD_DEFAULT_W;
var cardColOf = (t2, c) => t2.meta.cv?.[c] ?? null;
function cardRows(t2) {
  const out = [];
  const end = rowCount(t2) - (hasTotal(t2) ? 1 : 0);
  for (let r = headRows(t2); r < end; r++) out.push(r);
  return out;
}
function vMergedCols(t2) {
  const head = headRows(t2);
  const out = /* @__PURE__ */ new Set();
  for (const m of merges(t2)) {
    if (m.r2 <= m.r1 || m.r2 < head) continue;
    for (let c = m.c1; c <= m.c2; c++) out.add(c);
  }
  return out;
}
function cardLabels(t2) {
  const head = headRows(t2);
  const ms = merges(t2);
  const out = [];
  for (let c = 0; c < colCount(t2); c++) {
    let label = "";
    for (let r = head - 1; r >= 0 && !label; r--) {
      const m = ms.find((x) => r >= x.r1 && r <= x.r2 && c >= x.c1 && c <= x.c2);
      label = (m ? t2.cells[m.r1][m.c1] : t2.cells[r][c]).trim();
    }
    out.push(label);
  }
  return out;
}
function looksLikeCover(t2, c, rows2) {
  let filled = 0;
  let imgs = 0;
  for (const r of rows2) {
    const v = t2.cells[r][c];
    if (!v.trim()) continue;
    filled++;
    if (isImageCell(v)) imgs++;
  }
  return imgs > 0 && imgs * 2 >= filled;
}
function autoCover(t2) {
  const merged = vMergedCols(t2);
  const rows2 = cardRows(t2);
  for (let c = 0; c < colCount(t2); c++) if (!merged.has(c) && cardColOf(t2, c) === null && looksLikeCover(t2, c, rows2)) return c;
  return -1;
}
function cardLayout(t2) {
  const cols = colCount(t2);
  const merged = vMergedCols(t2);
  const rows2 = cardRows(t2);
  const ok = (c) => !merged.has(c) && cardColOf(t2, c) !== 0;
  let cover = -1;
  for (let c = 0; c < cols && cover < 0; c++) if (ok(c) && cardColOf(t2, c) === 2) cover = c;
  if (cover < 0) cover = autoCover(t2);
  let title = -1;
  for (let c = 0; c < cols && title < 0; c++) if (ok(c) && c !== cover) title = c;
  const fields = [];
  let auto = 0;
  for (let c = 0; c < cols; c++) {
    if (!ok(c) || c === cover || c === title) continue;
    const v = cardColOf(t2, c);
    if (v === 1 || v === 2) fields.push(c);
    else if (auto < CARD_DEFAULT_FIELDS) {
      fields.push(c);
      auto++;
    }
  }
  return { title, cover, fields, labels: cardLabels(t2), merged, rows: rows2 };
}
function withCv(t2, edit) {
  const n = cloneTable(t2);
  const cv = Array.from({ length: colCount(t2) }, (_, i) => n.meta.cv?.[i] ?? null);
  edit(cv);
  if (cv.some((x) => x !== null)) n.meta.cv = cv;
  else delete n.meta.cv;
  return n;
}
function setCardView(t2, on) {
  if (on === isCardView(t2)) return t2;
  const n = cloneTable(t2);
  if (on) n.meta.view = "card";
  else delete n.meta.view;
  return n;
}
function setCardWidth(t2, w) {
  const v = w === null || Math.round(w) === CARD_DEFAULT_W ? null : Math.max(CARD_MIN_W, Math.min(CARD_MAX_W, Math.round(w)));
  if ((t2.meta.cw ?? null) === v) return t2;
  const n = cloneTable(t2);
  if (v === null) delete n.meta.cw;
  else n.meta.cw = v;
  return n;
}
function setCardField(t2, c, show) {
  if (c < 0 || c >= colCount(t2)) return t2;
  const lay = cardLayout(t2);
  const shown2 = lay.fields.includes(c) || lay.title === c;
  if (shown2 === show && cardColOf(t2, c) !== 2) return t2;
  return withCv(t2, (cv) => cv[c] = show ? 1 : 0);
}
function setCardCover(t2, c) {
  if (typeof c === "number" && (c < 0 || c >= colCount(t2))) return t2;
  const rows2 = cardRows(t2);
  const n = withCv(t2, (cv) => {
    for (let i = 0; i < cv.length; i++) {
      if (cv[i] === 2) cv[i] = null;
      else if (c === "auto" && cv[i] === 1 && looksLikeCover(t2, i, rows2)) cv[i] = null;
    }
    if (typeof c === "number") cv[c] = 2;
  });
  if (c !== "none") return n;
  let out = n;
  for (let guard = 0; guard < colCount(t2); guard++) {
    const a = autoCover(out);
    if (a < 0) break;
    out = withCv(out, (cv) => cv[a] = 1);
  }
  return out;
}

// src/core/options.ts
function cleanPresets(raw) {
  if (!Array.isArray(raw)) return [];
  const out = [];
  for (const x of raw) {
    if (!x || typeof x !== "object") continue;
    const o = x;
    const opts = [];
    if (Array.isArray(o.opts))
      for (const y of o.opts) {
        const v = typeof y?.v === "string" ? cleanOptionName(y.v) : "";
        const c = y?.color;
        if (v && !opts.some((z) => z.v === v)) opts.push({ v, color: CELL_COLORS.includes(c) ? c : "gray" });
      }
    out.push({ match: o.match === "has" ? "has" : "eq", text: typeof o.text === "string" ? o.text : "", opts });
  }
  return out;
}
function cleanOptionName(v, multi = false) {
  let s = v.replace(/[\r\n]+/g, " ").replace(/\|/g, "\uFF5C").trim();
  if (multi) s = s.replace(/[,，、]/g, " ").replace(/\s+/g, " ").trim();
  return s;
}
function optionEntries(t2, c) {
  return Object.entries(t2.meta.opts?.[c] ?? {}).map(([v, color]) => ({ v, color }));
}
function optionUsage(t2, c) {
  const multi = t2.meta.ty?.[c]?.t === "multi";
  const out = /* @__PURE__ */ new Map();
  for (const r of dataCells(t2, c)) {
    const raw = t2.cells[r]?.[c] ?? "";
    for (const v of multi ? splitTags(raw) : [raw.trim()]) if (v) out.set(v, (out.get(v) ?? 0) + 1);
  }
  return out;
}
function withOpts(t2, c, entries) {
  const n = cloneTable(t2);
  const opts = Array.from({ length: colCount(n) }, (_, i) => n.meta.opts?.[i] ?? null);
  const m = {};
  for (const e of entries) if (e.v && !(e.v in m)) m[e.v] = e.color;
  opts[c] = m;
  n.meta.opts = opts;
  return n;
}
function nextColor(entries) {
  const used = new Set(entries.map((e) => e.color));
  return OPT_COLORS.find((x) => !used.has(x)) ?? OPT_COLORS[entries.length % OPT_COLORS.length];
}
function addOption(t2, c, value, color) {
  if (!t2.meta.opts?.[c]) return t2;
  const v = cleanOptionName(value, t2.meta.ty?.[c]?.t === "multi");
  const cur = optionEntries(t2, c);
  if (!v || cur.some((e) => e.v === v)) return t2;
  return withOpts(t2, c, [...cur, { v, color: color ?? nextColor(cur) }]);
}
function removeOption(t2, c, value) {
  const cur = optionEntries(t2, c);
  if (!cur.some((e) => e.v === value)) return t2;
  return withOpts(
    t2,
    c,
    cur.filter((e) => e.v !== value)
  );
}
function moveOption(t2, c, from, to) {
  const cur = optionEntries(t2, c);
  if (from === to || from < 0 || to < 0 || from >= cur.length || to >= cur.length) return t2;
  const [x] = cur.splice(from, 1);
  cur.splice(to, 0, x);
  return withOpts(t2, c, cur);
}
function renameOption(t2, c, from, toRaw) {
  const multi = t2.meta.ty?.[c]?.t === "multi";
  const to = cleanOptionName(toRaw, multi);
  const cur = optionEntries(t2, c);
  if (!to || to === from || !cur.some((e) => e.v === from)) return t2;
  const merge = cur.some((e) => e.v === to);
  const entries = merge ? cur.filter((e) => e.v !== from) : cur.map((e) => e.v === from ? { v: to, color: e.color } : e);
  const n = withOpts(t2, c, entries);
  for (const r of dataCells(n, c)) {
    const raw = n.cells[r][c] ?? "";
    if (multi) {
      const tags = splitTags(raw);
      if (!tags.includes(from)) continue;
      const next = [];
      for (const x of tags.map((y) => y === from ? to : y)) if (!next.includes(x)) next.push(x);
      n.cells[r][c] = joinTags(next);
    } else if (raw.trim() === from) n.cells[r][c] = to;
  }
  return n;
}
function recolorOption(t2, c, value, color) {
  const cur = optionEntries(t2, c);
  const e = cur.find((x) => x.v === value);
  if (!e || e.color === color) return t2;
  return withOpts(
    t2,
    c,
    cur.map((x) => x.v === value ? { v: x.v, color } : x)
  );
}
function headerKey(text) {
  return text.replace(/\[\[([^\]|]*\|)?([^\]]*)\]\]/g, "$2").replace(/<[^>]+>/g, "").replace(/[*_~=`]/g, "").replace(/\s+/g, " ").trim().toLowerCase();
}
function presetMatches(p, header) {
  const h = headerKey(header);
  if (!h) return false;
  return p.text.split(/[,，、]/).map(headerKey).filter(Boolean).some((k) => p.match === "has" ? h.includes(k) : h === k);
}
function presetFor(presets, t2, c) {
  const header = columnNames(t2)[c] ?? "";
  return presets.find((p) => p.opts.length && presetMatches(p, header)) ?? null;
}
function applyPreset(t2, c, p) {
  if (!t2.meta.opts?.[c]) return t2;
  const multi = t2.meta.ty?.[c]?.t === "multi";
  const head = p.opts.map((o) => ({ v: cleanOptionName(o.v, multi), color: o.color })).filter((o) => o.v);
  const rest = optionEntries(t2, c).filter((e) => !head.some((h) => h.v === e.v));
  const next = [...head, ...rest];
  const cur = optionEntries(t2, c);
  if (next.length === cur.length && next.every((e, i) => e.v === cur[i].v && e.color === cur[i].color)) return t2;
  return withOpts(t2, c, next);
}
function presetFromColumn(t2, c) {
  return { match: "eq", text: columnNames(t2)[c] ?? "", opts: optionEntries(t2, c) };
}

// src/core/image-viewer.ts
function turnedSize(w, h, turns) {
  return turns % 2 ? { iw: h, ih: w } : { iw: w, ih: h };
}
var FILL = 0.92;
var LONG_RATIO = 2.5;
var READABLE = 480;
var OPEN_GUARD = 400;
var FOOT_GAP = 8;
function rows(s) {
  const edge = s.vh * (1 - FILL) / 2;
  const bottom = s.vh - Math.max(edge, s.foot ?? 0);
  return { top: edge, bottom, room: bottom - edge };
}
function fitScale(s) {
  return Math.min(1, s.vw * FILL / s.iw, rows(s).room / s.ih);
}
function fitView(s) {
  return clampView({ x: 0, y: 0, k: fitScale(s) }, s);
}
function overflow(v, s) {
  return { x: s.iw * v.k > s.vw * FILL + 1, y: s.ih * v.k > rows(s).room + 1 };
}
function clampView(v, s) {
  const axis = (pos, size, win, from, to) => size <= to - from ? Math.min((win - size) / 2, to - size) : Math.min(from, Math.max(to - size, pos));
  const edge = s.vw * (1 - FILL) / 2;
  const { top, bottom } = rows(s);
  return { k: v.k, x: axis(v.x, s.iw * v.k, s.vw, edge, s.vw - edge), y: axis(v.y, s.ih * v.k, s.vh, top, bottom) };
}
function initialView(s) {
  const fit = fitScale(s);
  const tall = s.ih >= s.iw;
  const short = tall ? s.iw : s.ih;
  const long = tall ? s.ih : s.iw;
  const room = tall ? s.vw * FILL : rows(s).room;
  const readable = Math.min(short, READABLE, room);
  if (long / short < LONG_RATIO || short * fit >= readable * 0.6) return fitView(s);
  return clampView({ x: s.vw, y: s.vh, k: Math.min(1, room / short) }, s);
}
function toBoxPoint(x, y, rect) {
  return { x: x - rect.left, y: y - rect.top };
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
function navKey(key) {
  if (key === "ArrowLeft" || key === "ArrowUp" || key === "PageUp") return -1;
  if (key === "ArrowRight" || key === "ArrowDown" || key === "PageDown") return 1;
  return 0;
}
function swipeDir(dx, dy) {
  if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return 0;
  return dx < 0 ? 1 : -1;
}
var SVG = "http://www.w3.org/2000/svg";
function rotateIcon(doc) {
  const svg = doc.createElementNS(SVG, "svg");
  for (const [k, v] of Object.entries({ viewBox: "0 0 24 24", width: "20", height: "20", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" })) svg.setAttribute(k, v);
  for (const d of ["M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8", "M21 3v5h-5"]) svg.appendChild(doc.createElementNS(SVG, "path")).setAttribute("d", d);
  return svg;
}
function openImageViewer(img, cls, labels, onClose, gallery) {
  const doc = img.ownerDocument;
  const win = doc.defaultView;
  const focused = doc.activeElement;
  if (doc.body.classList.contains("is-mobile") && focused?.matches("input, textarea, [contenteditable='true']")) focused.blur();
  const box = doc.createElement("div");
  box.className = cls;
  box.dataset.ignoreSwipe = "true";
  box.dataset.coversNativeChrome = "true";
  doc.body.appendChild(box);
  const big = box.appendChild(doc.createElement("img"));
  big.alt = img.alt;
  big.draggable = false;
  const x = box.appendChild(doc.createElement("button"));
  x.type = "button";
  x.className = `${cls}-close`;
  x.textContent = "\xD7";
  x.setAttribute("aria-label", labels.close);
  const turn = box.appendChild(doc.createElement("button"));
  turn.type = "button";
  turn.className = `${cls}-rotate`;
  turn.appendChild(rotateIcon(doc));
  turn.setAttribute("aria-label", labels.rotate);
  const items = gallery && gallery.items.length > 1 ? gallery.items : null;
  let index = items ? Math.min(items.length - 1, Math.max(0, gallery.index)) : 0;
  const navBtn = (dir) => {
    const b = box.appendChild(doc.createElement("button"));
    b.type = "button";
    b.className = `${cls}-nav ${cls}-${dir < 0 ? "prev" : "next"}`;
    b.textContent = dir < 0 ? "\u2039" : "\u203A";
    return b;
  };
  const prev = items ? navBtn(-1) : null;
  const next = items ? navBtn(1) : null;
  const count = items ? box.appendChild(doc.createElement("div")) : null;
  if (count) count.className = `${cls}-count`;
  const isButton = (t2) => [x, turn, prev, next].some((b) => b && b.contains(t2));
  let view = null;
  let turns = 0;
  let closed = false;
  const opened = win.performance.now();
  const points = /* @__PURE__ */ new Map();
  let moved = false;
  let start = { x: 0, y: 0 };
  let multi = false;
  let lastTap = { t: -Infinity, x: 0, y: 0 };
  const localPoint = (x2, y) => toBoxPoint(x2, y, box.getBoundingClientRect());
  const foot = (vh) => prev && prev.offsetTop >= vh / 2 ? vh - prev.offsetTop + FOOT_GAP : 0;
  const size = () => {
    const vh = box.clientHeight || win.innerHeight;
    return { ...turnedSize(big.naturalWidth, big.naturalHeight, turns), vw: box.clientWidth || win.innerWidth, vh, foot: foot(vh) };
  };
  const show = (v) => {
    view = v;
    const s = size();
    const w = big.naturalWidth * v.k;
    const h = big.naturalHeight * v.k;
    const x0 = v.x + (s.iw * v.k - w) / 2;
    const y0 = v.y + (s.ih * v.k - h) / 2;
    for (const [name, n] of [["--iv-x", x0], ["--iv-y", y0], ["--iv-w", w], ["--iv-h", h]]) box.style.setProperty(name, `${n}px`);
    const over = overflow(v, s);
    box.classList.toggle("is-pannable", over.x || over.y);
  };
  const ready = () => {
    if (closed || view || !big.naturalWidth || !big.naturalHeight) return;
    box.classList.add("is-ready");
    show(turns ? fitView(size()) : initialView(size()));
  };
  const setTurns = (n) => {
    turns = n % 4;
    box.style.setProperty("--iv-r", `${turns * 90}deg`);
    box.classList.toggle("is-turned", turns % 2 === 1);
  };
  const rotate = () => {
    setTurns(turns + 1);
    if (view) show(fitView(size()));
  };
  const close = () => {
    if (closed) return;
    closed = true;
    box.remove();
    doc.removeEventListener("keydown", onKey, true);
    win.removeEventListener("resize", onResize);
    onClose?.();
  };
  const go = (dir) => {
    if (!items) return;
    const i = Math.min(items.length - 1, Math.max(0, index + dir));
    if (i === index) return;
    index = i;
    view = null;
    setTurns(0);
    box.classList.remove("is-ready", "is-pannable", "is-dragging");
    big.alt = items[i].alt;
    big.src = items[i].src;
    syncNav();
    if (big.complete) ready();
  };
  const syncNav = () => {
    if (!items) return;
    prev.disabled = index === 0;
    next.disabled = index === items.length - 1;
    count.textContent = `${index + 1} / ${items.length}`;
  };
  const onKey = (ev) => {
    const dir = navKey(ev.key);
    if (dir && !ev.metaKey && !ev.ctrlKey && !ev.altKey) {
      ev.preventDefault();
      ev.stopPropagation();
      go(dir);
      return;
    }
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
      if (view) {
        const p = localPoint(ev.clientX, ev.clientY);
        show(zoomView(view, size(), wheelFactor(ev.deltaY, ev.deltaMode, ev.ctrlKey), p.x, p.y));
      }
    },
    { passive: false }
  );
  box.addEventListener("pointerdown", (ev) => {
    ev.stopPropagation();
    if (ev.button !== 0) return;
    if (isButton(ev.target)) {
      moved = true;
      return;
    }
    if (ev.isPrimary) {
      points.clear();
      moved = false;
      multi = false;
      start = { x: ev.clientX, y: ev.clientY };
    } else {
      moved = true;
      multi = true;
    }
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
      const mid = localPoint(mx, my);
      const s = size();
      const z = zoomView(view, s, to / from, mid.x, mid.y);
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
  box.addEventListener("pointerup", (ev) => {
    const had = points.has(ev.pointerId);
    up(ev);
    if (!items || !had || points.size || multi || !moved || !view) return;
    if (overflow(view, size()).x) return;
    const dir = swipeDir(ev.clientX - start.x, ev.clientY - start.y);
    if (dir) go(dir);
  });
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
    if (turn.contains(ev.target)) {
      rotate();
      return;
    }
    if (prev?.contains(ev.target) || next?.contains(ev.target)) {
      go(prev.contains(ev.target) ? -1 : 1);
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
      if (view) {
        const p = localPoint(ev.clientX, ev.clientY);
        show(toggleView(view, size(), p.x, p.y));
      }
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
  syncNav();
  if (big.complete) ready();
  return { el: box, close };
}

// src/core/cell-image.ts
var CELL_IMG_MIN = 24;
var EMBED = /\\[^\n]|(`+)(?!`)[\s\S]*?[^`]\1(?!`)|!\[\[([^\]\n]+)\]\]|!\[((?:\\[^\n]|[^\]\\\n])*)\]\((<[^>\n]*>|[^()\s]*(?:\([^()\s]*\)[^()\s]*)*)(\s+(?:"[^"]*"|'[^']*'))?\)/g;
var SIZE = /^\s*(\d+)(?:\s*x\s*(\d+))?\s*$/i;
function cellEmbeds(md) {
  const out = [];
  for (const m of md.matchAll(EMBED)) {
    const link = m[2] !== void 0 ? m[2].split("|")[0].trim() : m[4]?.replace(/^<|>$/g, "");
    if (link === void 0) continue;
    out.push({ from: m.index, to: m.index + m[0].length, link });
  }
  return out;
}
function widestEmbed(md) {
  if (!md.includes("![")) return 0;
  let max = 0;
  for (const e of cellEmbeds(md)) {
    const src = md.slice(e.from, e.to);
    const params = src.startsWith("![[") ? src.slice(3, -2).split("|").slice(1) : src.slice(2, src.indexOf("](")).split("|");
    for (const p of params) max = Math.max(max, Number(SIZE.exec(p)?.[1] ?? 0));
  }
  return max;
}
function resized(params, width2) {
  const out = [...params];
  let at = -1;
  out.forEach((p, i) => {
    if (SIZE.test(p)) at = i;
  });
  const m = at >= 0 ? SIZE.exec(out[at]) : null;
  if (width2 === null) {
    if (at >= 0) out.splice(at, 1);
    return out;
  }
  const size = m?.[2] && Number(m[1]) > 0 ? `${width2}x${Math.max(1, Math.round(Number(m[2]) * width2 / Number(m[1])))}` : String(width2);
  if (at >= 0) out[at] = size;
  else out.push(size);
  return out;
}
function setEmbedWidth(md, n, width2) {
  const e = cellEmbeds(md)[n];
  if (!e) return md;
  const w = width2 === null ? null : Math.max(CELL_IMG_MIN, Math.round(width2));
  const src = md.slice(e.from, e.to);
  let next;
  if (src.startsWith("![[")) {
    const [link, ...params] = src.slice(3, -2).split("|");
    next = `![[${[link, ...resized(params, w)].join("|")}]]`;
  } else {
    const end = src.indexOf("](");
    const alt = src.slice(2, end);
    const parts = alt === "" ? [] : alt.split("|");
    const size = resized(parts, w);
    next = `![${size.join("|")}${src.slice(end)}`;
  }
  return md.slice(0, e.from) + next + md.slice(e.to);
}

// src/core/link-rank.ts
var NAME_COLLATOR = new Intl.Collator("zh-Hans-u-co-pinyin", { numeric: true, sensitivity: "base" });
function rankLinkTargets(list, query, max) {
  const q = query.trim().toLowerCase();
  const scored = [];
  let notes = 0;
  for (const t2 of list) {
    const name = t2.name.toLowerCase();
    const m = !q ? 0 : name === q ? 0 : name.startsWith(q) ? 1 : name.includes(q) ? 2 : `${t2.folder}/${name}`.toLowerCase().includes(q) ? 3 : -1;
    if (m < 0) continue;
    scored.push({ t: t2, s: m + (t2.isNote ? 0 : 0.5) });
    if (t2.isNote) notes++;
    if (!q && notes >= max) break;
  }
  return scored.sort((a, b) => a.s - b.s || (q ? NAME_COLLATOR.compare(a.t.name, b.t.name) : 0)).slice(0, max).map((x) => x.t);
}
function linkInput(before) {
  const m = /\[\[([^[\]\n]*)$/.exec(before);
  if (!m) return null;
  const body = m[1];
  const start = before.length - body.length;
  if (body.includes("|")) return { kind: "other" };
  const hash = body.indexOf("#");
  const caret = body.indexOf("^");
  if (caret >= 0 && (hash < 0 || caret < hash)) {
    const path = body.slice(0, caret).trim();
    const query = body.slice(caret + 1);
    if (!path && query.startsWith("^")) return { kind: "other" };
    return { kind: "block", start, path, query };
  }
  if (hash >= 0) {
    const sub = body.slice(hash + 1);
    if (sub.startsWith("^")) return { kind: "block", start, path: body.slice(0, hash).trim(), query: sub.slice(1) };
    return sub.includes("#") || sub.includes("^") ? { kind: "other" } : { kind: "heading", start, path: body.slice(0, hash).trim(), query: sub };
  }
  return { kind: "file", start, query: body };
}
function headingCandidates(headings, toLink) {
  const out = [];
  for (const h of headings) {
    const link = toLink(h.heading);
    if (link.trim()) out.push({ name: h.heading.replace(/%%.*?%%/g, "").trim() || h.heading, level: h.level, link });
  }
  return out;
}
var normQuery = (s) => s.replace(/\u200b|\u200c|\u200d|\u2060|\ufeff/g, "").replace(/\s+/g, " ").trim().toLowerCase();
function rankHeadings(list, query, max) {
  const q = normQuery(query);
  const starts = [];
  const has = [];
  for (const h of list) {
    const texts = [normQuery(h.name), normQuery(h.link)];
    if (texts.some((x) => x.startsWith(q))) starts.push(h);
    else if (texts.some((x) => x.includes(q))) has.push(h);
  }
  return [...starts, ...has].slice(0, max);
}

// src/core/secret.ts
var PREFIX_HIDDEN = "%%\u{1F510}\u03B3 ";
var PREFIX_SHOWN = "\u{1F510}\u03B3 ";
var PREFIX_HIDDEN_B = "%%\u{1F510}\u03B2 ";
var PREFIX_SHOWN_B = "\u{1F510}\u03B2 ";
var ITERATIONS_B = 21e4;
var SUFFIX_HIDDEN = " \u{1F510}%%";
var SUFFIX_SHOWN = " \u{1F510}";
var HINT = "\u{1F4A1}";
var ITERATIONS = 22e4;
var MAX_ITERATIONS = 2e6;
function parseSecret(text) {
  const s = text.trim();
  const prefix = [PREFIX_HIDDEN, PREFIX_SHOWN, PREFIX_HIDDEN_B, PREFIX_SHOWN_B].find((p) => s.startsWith(p));
  if (!prefix) return null;
  const shown2 = !prefix.startsWith("%%");
  const v = prefix.includes("\u03B2") ? 2 : 3;
  const suffix = shown2 ? SUFFIX_SHOWN : SUFFIX_HIDDEN;
  if (!s.endsWith(suffix) || s.length < prefix.length + suffix.length) return null;
  let body = s.slice(prefix.length, s.length - suffix.length);
  let hint = "";
  if (body.startsWith(HINT)) {
    const end = body.indexOf(HINT, HINT.length);
    if (end < 0) return null;
    hint = body.slice(HINT.length, end);
    body = body.slice(end + HINT.length);
  }
  if (!/^[A-Za-z0-9+/]+={0,2}$/.test(body) || body.length % 4 !== 0) return null;
  return { data: body, hint, shown: shown2, v };
}
function writeSecret(data, hint = "", shown2 = false) {
  const h = hint ? HINT + hint + HINT : "";
  return shown2 ? `${PREFIX_SHOWN}${h}${data}${SUFFIX_SHOWN}` : `${PREFIX_HIDDEN}${h}${data}${SUFFIX_HIDDEN}`;
}
var SECRET_RUN = /(?:%%)?🔐[γβ] [\s\S]*? 🔐(?:%%)?/g;
function secretParts(text) {
  const parts = [];
  let rest = text;
  for (const m of text.match(SECRET_RUN) ?? []) {
    const p = parseSecret(m);
    if (!p) return null;
    parts.push(p);
    rest = rest.replace(m, "");
  }
  return rest.trim() ? null : parts;
}
function findSecrets(text) {
  return (text.match(SECRET_RUN) ?? []).filter((m) => parseSecret(m));
}
function isSealed(text) {
  return secretParts(text) !== null;
}
function toBase64(bytes) {
  let s = "";
  for (let i = 0; i < bytes.length; i += 32768) s += String.fromCharCode(...bytes.subarray(i, i + 32768));
  return btoa(s);
}
function fromBase64(s) {
  const bin = atob(s);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
function openData(data, v = 3) {
  let b;
  try {
    b = fromBase64(data);
  } catch {
    return null;
  }
  if (v === 2) return b.length < 48 ? null : { v, iterations: ITERATIONS_B, iv: b.slice(0, 16), salt: b.slice(16, 32), cipher: b.slice(32) };
  if (b.length < 48 || b[0] !== 1) return null;
  const iterations = b[1] * 65536 + b[2] * 256 + b[3];
  if (iterations < ITERATIONS || iterations > MAX_ITERATIONS) return null;
  return { v, iterations, salt: b.slice(4, 20), iv: b.slice(20, 32), cipher: b.slice(32) };
}
function envelopeOf(text) {
  const p = parseSecret(text);
  return p ? openData(p.data, p.v) : null;
}
function packData(e) {
  const b = new Uint8Array(32 + e.cipher.length);
  b[0] = 1;
  b[1] = e.iterations >>> 16 & 255;
  b[2] = e.iterations >>> 8 & 255;
  b[3] = e.iterations & 255;
  b.set(e.salt, 4);
  b.set(e.iv, 20);
  b.set(e.cipher, 32);
  return toBase64(b);
}
function aad(iterations, salt, iv) {
  return new TextEncoder().encode(
    JSON.stringify({
      version: "3.0",
      kdf: { name: "PBKDF2", hash: "SHA-512", iterations, salt: toBase64(salt) },
      cipher: { name: "AES-GCM", keyLength: 256, iv: toBase64(iv), tagLength: 128 }
    })
  );
}
var buf = (b) => b.slice().buffer;
async function deriveKey(password, salt, iterations) {
  const material = await crypto.subtle.importKey("raw", buf(new TextEncoder().encode(password)), "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey({ name: "PBKDF2", hash: "SHA-512", salt: buf(salt), iterations }, material, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
}
function newSalt() {
  return crypto.getRandomValues(new Uint8Array(16));
}
async function encryptData(key, salt, iterations, text) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const cipher = await crypto.subtle.encrypt({ name: "AES-GCM", iv: buf(iv), tagLength: 128, additionalData: buf(aad(iterations, salt, iv)) }, key, buf(new TextEncoder().encode(text)));
  return packData({ v: 3, iterations, salt, iv, cipher: new Uint8Array(cipher) });
}
async function decryptData(key, e) {
  try {
    const algo = e.v === 2 ? { name: "AES-GCM", iv: buf(e.iv) } : { name: "AES-GCM", iv: buf(e.iv), tagLength: 128, additionalData: buf(aad(e.iterations, e.salt, e.iv)) };
    const plain = await crypto.subtle.decrypt(algo, key, buf(e.cipher));
    return new TextDecoder().decode(plain);
  } catch {
    return null;
  }
}

// src/core/clipboard.ts
var CSV_BOM = "\uFEFF";
var CSV_SECRET_MASK = "\u2022\u2022\u2022\u2022\u2022\u2022";
function tsvCell(s) {
  return /[\t\n"]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}
function toTSV(grid) {
  return grid.map((row) => row.map(tsvCell).join("	")).join("\n");
}
function csvCell(s) {
  return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}
function toCSV(grid, bom = false) {
  if (!grid.length) return "";
  const body = grid.map((row) => row.map(csvCell).join(",")).join("\r\n");
  return bom ? CSV_BOM + body : body;
}
function csvSafeCell(text) {
  if (!text.includes("\u{1F510}") || !text.trim()) return text;
  if (isSealed(text)) return CSV_SECRET_MASK;
  let masked = text;
  for (const seg of findSecrets(text)) masked = masked.replace(seg, () => CSV_SECRET_MASK);
  return masked;
}
function tableToCSVGrid(table) {
  const rows2 = rowCount(table);
  const cols = colCount(table);
  const grid = [];
  for (let r = 0; r < rows2; r++) {
    const row = [];
    for (let c = 0; c < cols; c++) {
      const m = mergeAt(table, r, c);
      if (m && (m.r1 !== r || m.c1 !== c)) row.push("");
      else row.push(csvSafeCell(shownText(table, r, c)));
    }
    grid.push(row);
  }
  return grid;
}
function tableToCSV(table, bom = true) {
  return toCSV(tableToCSVGrid(table), bom);
}
function csvPathParts(sourcePath, fallback) {
  const clean = sourcePath.replace(/\\/g, "/").replace(/^\/+|\/+$/g, "");
  const slash = clean.lastIndexOf("/");
  const dir = slash >= 0 ? clean.slice(0, slash) : "";
  const file = slash >= 0 ? clean.slice(slash + 1) : clean;
  const base = file.replace(/\.md$/i, "").trim() || fallback;
  return { dir, base };
}
function fromTSV(text) {
  const s = text.replace(/\r\n?/g, "\n");
  const rows2 = [];
  let row = [];
  let cell = "";
  let i = 0;
  let quoted = false;
  let atStart = true;
  while (i < s.length) {
    const ch = s[i];
    if (quoted) {
      if (ch === '"') {
        if (s[i + 1] === '"') {
          cell += '"';
          i += 2;
          continue;
        }
        quoted = false;
        i++;
        continue;
      }
      cell += ch;
      i++;
      continue;
    }
    if (ch === '"' && atStart) {
      quoted = true;
      atStart = false;
      i++;
      continue;
    }
    if (ch === "	") {
      row.push(cell);
      cell = "";
      atStart = true;
      i++;
      continue;
    }
    if (ch === "\n") {
      row.push(cell);
      rows2.push(row);
      row = [];
      cell = "";
      atStart = true;
      i++;
      continue;
    }
    cell += ch;
    atStart = false;
    i++;
  }
  row.push(cell);
  rows2.push(row);
  while (rows2.length > 1 && rows2[rows2.length - 1].every((c) => c === "")) rows2.pop();
  return rows2;
}
var esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
function toHTML(grid, headerRow) {
  const rows2 = grid.map((row, i) => {
    const tag = headerRow && i === 0 ? "th" : "td";
    return `<tr>${row.map((c) => `<${tag}>${esc(c).replace(/\n/g, "<br>")}</${tag}>`).join("")}</tr>`;
  });
  return `<table>${rows2.join("")}</table>`;
}
var SOURCE_ATTR = "data-ggt-src";
function sourceAttr(lines) {
  return ` ${SOURCE_ATTR}="${encodeURIComponent(lines.join("\n"))}"`;
}
function sourceFromHTML(html) {
  const m = new RegExp(`${SOURCE_ATTR}="([^"]*)"`).exec(html);
  if (!m) return null;
  try {
    const text = decodeURIComponent(m[1]);
    return text ? text.split("\n") : null;
  } catch {
    return null;
  }
}

// src/core/tokens.ts
var URL_STOP = String.raw`\s<>\]"'\x60。，、；：！？…「」『』【】〈〉《》（）“”‘’`;
var BARE_URL = String.raw`(https?:\/\/[^${URL_STOP}]*[^${URL_STOP},.;:!?])`;
var IFRAME = String.raw`<iframe\s([^>]*?)\/?>(?:\s*<\/iframe>)?`;
function tagBody(name) {
  const char = String.raw`(?!</?${name}\b).`;
  let body = `(?:${char})`;
  for (let i = 0; i < 3; i++) body = String.raw`(?:${char}|<${name}\b[^>]*>${body}*</${name}>)`;
  return `(${body}+|.+?)</${name}>`;
}
var TOKEN_RE = new RegExp(
  String.raw`!\[\[([^\]|]+)(?:\|([^\]]+))?\]\]` + String.raw`|!\[([^\]]*)\]\(([^)\s]+)\)` + // $公式$ 和 $$公式$$ 共用一个分组；$$ 的按 \displaystyle 排（节点里不另起一块，只是大一号）
  String.raw`|\$\$?(?!\s)([^$\n]+?)(?<!\s)\$\$?(?!\d)` + String.raw`|\[\[([^\]|]+)(?:\|([^\]]+))?\]\]` + String.raw`|\[([^\]]+)\]\(([^)\s]+)\)` + String.raw`|\*\*(.+?)\*\*|__(.+?)__` + String.raw`|\x60([^\x60]+)\x60` + String.raw`|~~(.+?)~~|==(.+?)==` + String.raw`|(?<![\w*])\*([^*\s][^*]*?)\*(?![\w*])` + String.raw`|(?<![\w_])_([^_\s][^_]*?)_(?![\w_])` + String.raw`|(?<![\w#&])#([\p{L}\p{N}_\/-]*[\p{L}_\/-][\p{L}\p{N}_\/-]*)` + `|${BARE_URL}|${IFRAME}` + // 反斜杠转义：\<td\>、\*、\[ 之类只显示后面那个标点。反斜杠在被转义的符号前面，
  // 最左优先保证它先于以那个符号开头的标记被匹配到
  String.raw`|\\([!-/:-@[-\x60{-~])` + // 局部颜色：<span style="color:…">文字</span>、<mark style="background:…">文字</mark>，里面还能有别的格式
  `|${COLOR_OPEN_SRC}${tagBody("span")}|${BG_OPEN_SRC}${tagBody("mark")}|<mark>${tagBody("mark")}|<u>${tagBody("u")}|${STYLED_SPAN_OPEN_SRC}${tagBody("span")}|${STYLED_MARK_OPEN_SRC}${tagBody("mark")}|<sup>${tagBody("sup")}|<sub>${tagBody("sub")}|${FONT_COLOR_OPEN_SRC}${tagBody("font")}|${STYLED_FONT_OPEN_SRC}${tagBody("font")}`,
  "gu"
);

// src/core/live-preview.ts
var GROUPS = [
  { group: 10, kind: "strong", close: 2, nested: true },
  { group: 11, kind: "strong", close: 2, nested: true },
  { group: 12, kind: "code", close: 1, nested: false },
  { group: 13, kind: "del", close: 2, nested: true },
  { group: 14, kind: "mark", close: 2, nested: true },
  { group: 15, kind: "em", close: 1, nested: true },
  { group: 16, kind: "em", close: 1, nested: true },
  { group: 22, kind: "color", close: "</span>".length, nested: true, colorGroup: 21, html: true },
  { group: 24, kind: "bg", close: "</mark>".length, nested: true, colorGroup: 23, html: true },
  { group: 25, kind: "mark", close: "</mark>".length, nested: true, html: true },
  { group: 26, kind: "u", close: "</u>".length, nested: true, html: true },
  { group: 28, kind: "styled", close: "</span>".length, nested: true, styleGroup: 27, html: true },
  { group: 30, kind: "styledMark", close: "</mark>".length, nested: true, styleGroup: 29, html: true },
  { group: 34, kind: "color", close: "</font>".length, nested: true, colorGroup: 33, html: true },
  { group: 36, kind: "styled", close: "</font>".length, nested: true, styleGroup: 35, html: true }
];
function formatSpans(text) {
  const out = [];
  let lines = text;
  if (text.includes("\n")) {
    scanAcross(text.replace(/\n/g, "\0"), 0, out);
    for (const s of out) {
      for (const [a, b] of [[s.from, s.innerFrom], [s.innerTo, s.to]]) lines = lines.slice(0, a) + "".repeat(b - a) + lines.slice(b);
    }
  }
  const across = out.length > 0;
  let offset = 0;
  for (const line of lines.split("\n")) {
    scan(line, offset, out);
    offset += line.length + 1;
  }
  if (across) out.sort((x, y) => x.from - y.from || y.to - x.to);
  return out;
}
function scanAcross(flat, offset, out) {
  for (const m of flat.matchAll(TOKEN_RE)) {
    const g = GROUPS.find((x) => m[x.group] !== void 0);
    if (!g?.html || !m[0].includes("\0")) continue;
    const from = offset + (m.index ?? 0);
    const to = from + m[0].length;
    const innerTo = to - g.close;
    const innerFrom = innerTo - m[g.group].length;
    out.push({ kind: g.kind, from, to, innerFrom, innerTo, ...g.colorGroup ? { color: safeColor(m[g.colorGroup]) } : {}, ...g.styleGroup ? { style: safeStyle(m[g.styleGroup]) } : {}, html: true });
    scanAcross(m[g.group], innerFrom, out);
  }
}
function scan(text, offset, out) {
  for (const m of text.matchAll(TOKEN_RE)) {
    const g = GROUPS.find((x) => m[x.group] !== void 0);
    if (!g) continue;
    const hc = g.group === 14 ? highlightColor(m[g.group]) : null;
    const inner2 = hc ? m[g.group].slice(hc.length) : m[g.group];
    const from = offset + (m.index ?? 0);
    const to = from + m[0].length;
    const innerTo = to - g.close;
    const innerFrom = innerTo - inner2.length;
    out.push({
      kind: g.kind,
      from,
      to,
      innerFrom,
      innerTo,
      ...g.colorGroup ? { color: safeColor(m[g.colorGroup]) } : {},
      ...g.styleGroup ? { style: safeStyle(m[g.styleGroup]) } : {},
      ...hc ? { highlight: hc.color } : {},
      ...g.html ? { html: true } : {}
    });
    if (g.nested) scan(inner2, innerFrom, out);
  }
}
function revealed(span, ranges) {
  if (span.html) return false;
  const inside = (p) => p >= span.from && p <= span.to;
  return ranges.some((r) => r.from === r.to ? inside(r.from) : !(r.from <= span.from && r.to >= span.to) && (inside(r.from) || inside(r.to)));
}
function guardHiddenMarks(text, hidden, edits, backward, prevBreak, nextBreak) {
  const marks = (s) => [
    [s.from, s.innerFrom],
    [s.innerTo, s.to]
  ];
  const hits = (a, b) => hidden.some((s) => marks(s).some(([x, y]) => y > x && a < y && x < b && !(a <= s.from && b >= s.to)));
  const empties = (e) => !e.insert && hidden.some((s) => s.innerTo > s.innerFrom && e.from <= s.innerFrom && e.to >= s.innerTo && !(e.from <= s.from && e.to >= s.to));
  const needs = (e) => e.to > e.from && (hits(e.from, e.to) || empties(e));
  if (!edits.some(needs)) return null;
  const covered = (pieces, a, b) => {
    let p = a;
    for (const [x, y] of pieces) if (x <= p && y > p) p = y;
    return p >= b;
  };
  const merge = (pieces) => {
    pieces.sort((x, y) => x[0] - y[0]);
    const out2 = [];
    for (const [a, b] of pieces) {
      const last = out2[out2.length - 1];
      if (last && a <= last[1]) last[1] = Math.max(last[1], b);
      else if (b > a) out2.push([a, b]);
    }
    return out2;
  };
  const out = [];
  for (const e of edits) {
    if (!needs(e)) {
      out.push(e);
      continue;
    }
    const keep = hidden.filter((s) => !(e.from <= s.from && e.to >= s.to)).flatMap(marks);
    let pieces = [[e.from, e.to]];
    for (const [x, y] of keep) {
      if (y <= x) continue;
      pieces = pieces.flatMap(
        ([a, b]) => b <= x || a >= y ? [[a, b]] : [
          [a, x],
          [y, b]
        ].filter(([p, q]) => q > p)
      );
    }
    if (!pieces.length && !e.insert && backward !== null) {
      const all = hidden.flatMap(marks).filter(([x, y]) => y > x);
      if (backward) {
        let p = e.from;
        for (let m = all.find(([, y]) => y === p); m; m = all.find(([, y]) => y === p)) p = m[0];
        if (p > 0) pieces = [[prevBreak(p), p]];
      } else {
        let p = e.to;
        for (let m = all.find(([x]) => x === p); m; m = all.find(([x]) => x === p)) p = m[1];
        if (p < text.length) pieces = [[p, nextBreak(p)]];
      }
    }
    for (let grew = !e.insert; grew; ) {
      grew = false;
      pieces = merge(pieces);
      for (const s of hidden) {
        if (covered(pieces, s.from, s.to)) continue;
        if (s.innerTo > s.innerFrom && covered(pieces, s.innerFrom, s.innerTo)) {
          pieces.push([s.from, s.to]);
          grew = true;
        }
      }
    }
    pieces = merge(pieces);
    if (!pieces.length) {
      if (e.insert) out.push({ from: e.from, to: e.from, insert: e.insert });
      continue;
    }
    pieces.forEach(([a, b], i) => out.push({ from: a, to: b, insert: i === 0 ? e.insert : "" }));
  }
  return out;
}
function balancedSlice(text, from, to) {
  if (from >= to) return "";
  const spans = formatSpans(text);
  for (let moved = true, n = 0; moved && n <= spans.length; n++) {
    moved = false;
    for (const s of spans) {
      const was = from - to;
      if (from > s.from && from < s.innerFrom) from = s.from;
      if (from >= s.innerTo && from < s.to) from = s.to;
      if (to > s.from && to <= s.innerFrom) to = s.from;
      if (to > s.innerTo && to < s.to) to = s.to;
      if (from >= to) return "";
      if (from - to !== was) moved = true;
    }
  }
  if (from >= to) return "";
  const pre = [];
  const post = [];
  for (const s of spans) {
    if (!(from < s.innerTo && to > s.innerFrom)) continue;
    if (from > s.from) pre.push(s);
    if (to < s.to) post.push(s);
  }
  const buried = (o) => !!o.html && spans.some((s) => s !== o && slotOf(s) === slotOf(o) && s.from >= o.innerFrom && s.to <= o.innerTo && s.innerFrom <= from && s.innerTo >= to);
  for (const list of [pre, post]) for (let i = list.length - 1; i >= 0; i--) if (buried(list[i])) list.splice(i, 1);
  pre.sort((a, b) => a.from - b.from);
  post.sort((a, b) => b.from - a.from);
  return pre.map((s) => text.slice(s.from, s.innerFrom)).join("") + text.slice(from, to) + post.map((s) => text.slice(s.innerTo, s.to)).join("");
}
function slotOf(s) {
  if (!s.html) return s.kind;
  return s.kind === "color" || s.kind === "styled" ? "<span>" : s.kind === "u" ? "<u>" : "<mark>";
}
function sameLook(a, b) {
  return a.kind === b.kind && (a.color ?? "").toLowerCase() === (b.color ?? "").toLowerCase() && (a.style ?? "") === (b.style ?? "");
}
function mergePaste(text, pos, insert) {
  const outer = formatSpans(text).filter((s) => s.innerFrom <= pos && pos <= s.innerTo).sort((a, b) => a.from - b.from || b.to - a.to);
  if (!outer.length || outer.some((s) => s.kind === "code")) return null;
  const innermost = outer[outer.length - 1];
  const spans = formatSpans(insert);
  const contains = (a, b) => a !== b && a.innerFrom <= b.from && b.to <= a.innerTo;
  const drop = /* @__PURE__ */ new Set();
  const split = /* @__PURE__ */ new Set();
  for (const s of spans) {
    const slot = slotOf(s);
    const inside = spans.filter((x) => contains(x, s) && slotOf(x) === slot && !drop.has(x)).pop();
    const around = inside ?? outer.filter((x) => slotOf(x) === slot).pop();
    if (!around) continue;
    if (!s.html || sameLook(around, s)) drop.add(s);
    else if (!inside && around === innermost && !spans.some((x) => contains(x, s) && !drop.has(x))) split.add(s);
  }
  if (!drop.size && !split.size) return null;
  const open = text.slice(innermost.from, innermost.innerFrom);
  const close = text.slice(innermost.innerTo, innermost.to);
  const before = /* @__PURE__ */ new Map();
  const after = /* @__PURE__ */ new Map();
  const gone = [];
  for (const s of drop) gone.push([s.from, s.innerFrom], [s.innerTo, s.to]);
  for (const s of split) {
    before.set(s.from, close);
    after.set(s.to, open);
  }
  let merged = "";
  for (let i = 0; i <= insert.length; i++) {
    merged += (after.get(i) ?? "") + (before.get(i) ?? "");
    if (i < insert.length && !gone.some(([a, b]) => i >= a && i < b)) merged += insert[i];
  }
  let from = pos;
  let to = pos;
  if (split.size) {
    merged = merged.split(open + close).join("");
    if (pos === innermost.innerFrom && merged.startsWith(close)) {
      from = innermost.from;
      merged = merged.slice(close.length);
    }
    if (pos === innermost.innerTo && merged.endsWith(open)) {
      to = innermost.to;
      merged = merged.slice(0, -open.length);
      return { from, to, insert: merged, caret: from + merged.length };
    }
  }
  return { from, to, insert: merged, caret: from + merged.length - (split.size && merged.endsWith(open) ? open.length : 0) };
}
function formatBreak(text, pos) {
  const all = formatSpans(text);
  for (let moved = true; moved; ) {
    moved = false;
    for (const s of all) {
      if (s.innerFrom === s.innerTo) continue;
      if (pos === s.innerFrom && s.from < pos) {
        pos = s.from;
        moved = true;
      } else if (pos === s.innerTo && s.to > pos) {
        pos = s.to;
        moved = true;
      }
    }
  }
  const spans = all.filter((s) => s.innerFrom < pos && pos < s.innerTo);
  const outer = [...spans].sort((a, b) => a.from - b.from);
  const inner2 = [...spans].sort((a, b) => b.from - a.from);
  return { pos, insert: inner2.map((s) => text.slice(s.innerTo, s.to)).join("") + "\n" + outer.map((s) => text.slice(s.from, s.innerFrom)).join("") };
}

// src/core/format-apply.ts
function applyFormat(text, start, end, fmt2) {
  if (start !== end && fmt2.kind !== "clear") {
    const [s, e] = alignToSpans(text, Math.min(start, end), Math.max(start, end));
    if (s >= e) return { text, start, end };
    [start, end] = [s, e];
  }
  const r = fmt2.kind === "clear" ? clearFormat(text, start, end) : applyInlineFormat(text, start, end, fmt2);
  return tagScraps(r.text) > tagScraps(text) ? { text, start, end } : r;
}
function clearFormat(text, start, end) {
  let r = clearOnce(text, start, end);
  for (let i = 0; i < 4 && r.text !== text && r.start < r.end; i++) {
    text = r.text;
    const next = clearOnce(text, r.start, r.end);
    if (next.text === text) break;
    r = next;
  }
  return r;
}
function clearOnce(text, start, end) {
  let [s, e] = start === end ? [0, text.length] : [Math.min(start, end), Math.max(start, end)];
  const spans = formatSpans(text).filter((x) => x.kind !== "code");
  for (const x of spans) {
    if (s > x.from && s < x.innerFrom) s = x.from;
    if (s > x.innerTo && s < x.to) s = x.innerTo;
    if (e > x.from && e < x.innerFrom) e = x.innerFrom;
    if (e > x.innerTo && e < x.to) e = x.to;
  }
  if (s >= e) return { text, start, end };
  for (const ch of ["*", "_"]) {
    let a = 0;
    let b = 0;
    while (s - a - 1 >= 0 && text[s - a - 1] === ch) a++;
    while (e + b < text.length && text[e + b] === ch) b++;
    const n = Math.min(a, b);
    s -= n;
    e += n;
  }
  for (let moved = true; moved; ) {
    moved = false;
    for (const x of spans) {
      if (x.innerFrom === s && x.from < s && x.innerTo <= e) {
        s = x.from;
        moved = true;
      }
      if (x.innerTo === e && x.to > e && x.innerFrom >= s) {
        e = x.to;
        moved = true;
      }
    }
  }
  const hit = spans.filter((x) => s < x.innerTo && e > x.innerFrom);
  if (!hit.length) return { text, start, end };
  const closeAtS = [];
  const openAtE = [];
  const del = [];
  for (const x of hit) {
    if (x.innerFrom < s) closeAtS.push(x);
    else del.push([x.from, x.innerFrom]);
    if (x.innerTo > e) openAtE.push(x);
    else del.push([x.innerTo, x.to]);
  }
  closeAtS.sort((a, b) => b.from - a.from);
  openAtE.sort((a, b) => a.from - b.from);
  const closers = closeAtS.map((x) => text.slice(x.innerTo, x.to)).join("");
  const openers = openAtE.map((x) => text.slice(x.from, x.innerFrom)).join("");
  const gone = (i) => del.some(([a, b]) => i >= a && i < b);
  let out = "";
  let ns = -1;
  let ne = -1;
  for (let i = 0; i <= text.length; i++) {
    if (i === s) {
      out += closers;
      ns = out.length;
    }
    if (i === e) {
      ne = out.length;
      out += openers;
    }
    if (i < text.length && !gone(i)) out += text[i];
  }
  return { text: out, start: ns, end: ne };
}
function alignToSpans(text, s, e) {
  const spans = formatSpans(text);
  if (spans.some((p) => s >= p.from && e <= p.innerFrom || s >= p.innerTo && e <= p.to)) return [s, e];
  for (const p of spans) {
    if (s === p.from && e === p.to) continue;
    if (s >= p.from && s <= p.innerFrom && e > p.innerFrom && e <= p.to) s = p.innerFrom;
    if (e <= p.to && e >= p.innerTo && s < p.innerTo && s >= p.from) e = p.innerTo;
  }
  if (s >= e) return [s, e];
  for (let changed = true, n = 0; changed && n < 20; n++) {
    changed = false;
    for (const p of spans) {
      const whole = s <= p.from && e >= p.to;
      const inside = s >= p.innerFrom && e <= p.innerTo;
      const apart = e <= p.from || s >= p.to;
      if (!whole && !inside && !apart) {
        s = Math.min(s, p.from);
        e = Math.max(e, p.to);
        changed = true;
      }
    }
  }
  return [s, e];
}

// src/core/paste-link.ts
var URL_RE = /^(?:[a-z][a-z0-9+.-]*:\/\/\S+|(?:mailto|tel|obsidian):\S+)$/i;
var POSIX_PATH_RE = /^\/[^/\s][^\n]*\/[^\n]*[^/\s]$/;
var WIN_PATH_RE = /^[a-z]:[\\/][^\n]*$/i;
var UNC_PATH_RE = /^\\\\[^\\\s]+\\[^\n]+$/;
function escapeDest(s) {
  return s.replace(/[\s()<>]/g, (c) => "%" + c.charCodeAt(0).toString(16).toUpperCase().padStart(2, "0"));
}
function linkDestination(clip) {
  const s = clip.trim();
  if (!s || s.includes("\n")) return null;
  if (URL_RE.test(s)) return escapeDest(s);
  let path = null;
  if (POSIX_PATH_RE.test(s)) path = s;
  else if (WIN_PATH_RE.test(s)) path = "/" + s.replace(/\\/g, "/");
  else if (UNC_PATH_RE.test(s)) path = s.replace(/\\/g, "/").replace(/^\/\//, "");
  if (path === null) return null;
  return "file://" + escapeDest(path.replace(/%/g, "%25"));
}
function linkableLabel(selected) {
  return !!selected.trim() && !/[\n[\]]/.test(selected);
}
function pastedLink(selected, clip) {
  if (!linkableLabel(selected)) return null;
  const dest = linkDestination(clip);
  return dest ? `[${selected}](${dest})` : null;
}

// src/editor/cell-input.ts
var import_state2 = require("@codemirror/state");
var import_view2 = require("@codemirror/view");
var import_commands = require("@codemirror/commands");

// src/core/cm-format.ts
var import_state = require("@codemirror/state");
var import_view = require("@codemirror/view");
var hideAll = import_state.Facet.define({ combine: (v) => v.some(Boolean) });
function hiddenSpans(state) {
  const all = state.facet(hideAll);
  return formatSpans(state.doc.toString()).filter((s) => all || !revealed(s, state.selection.ranges));
}
function pasteMerged(tr, text, edits) {
  const at = edits.findIndex((e) => e.insert);
  if (at < 0 || edits.some((e, i) => i !== at && e.insert)) return null;
  let rest = "";
  let last = 0;
  let pos = 0;
  edits.forEach((e, i) => {
    rest += text.slice(last, e.from);
    if (i === at) pos = rest.length;
    last = e.to;
  });
  rest += text.slice(last);
  const m = mergePaste(rest, pos, edits[at].insert);
  if (!m) return null;
  const next = rest.slice(0, m.from) + m.insert + rest.slice(m.to);
  let a = 0;
  while (a < text.length && a < next.length && text[a] === next[a]) a++;
  let b = 0;
  while (b < text.length - a && b < next.length - a && text[text.length - 1 - b] === next[next.length - 1 - b]) b++;
  return {
    changes: { from: a, to: text.length - b, insert: next.slice(a, next.length - b) },
    selection: import_state.EditorSelection.cursor(m.caret),
    userEvent: tr.annotation(import_state.Transaction.userEvent),
    scrollIntoView: tr.scrollIntoView
  };
}
var keepMarksPaired = import_state.EditorState.transactionFilter.of((tr) => {
  if (!tr.docChanged || !(tr.isUserEvent("delete") || tr.isUserEvent("input.type") || tr.isUserEvent("input.paste"))) return tr;
  const st = tr.startState;
  if (st.selection.ranges.length > 1) return tr;
  const hidden = hiddenSpans(st);
  const paste = tr.isUserEvent("input.paste");
  if (!hidden.length && !paste) return tr;
  const edits = [];
  tr.changes.iterChanges((from, to, _a, _b, ins) => edits.push({ from, to, insert: ins.toString() }));
  const text = st.doc.toString();
  const backward = tr.isUserEvent("delete.backward") ? true : tr.isUserEvent("delete.forward") ? false : null;
  const fixed = guardHiddenMarks(
    text,
    hidden,
    edits,
    backward,
    (p) => (0, import_state.findClusterBreak)(text, p, false),
    (p) => (0, import_state.findClusterBreak)(text, p, true)
  );
  const merged = paste ? pasteMerged(tr, text, fixed ?? edits) : null;
  if (merged) return merged;
  if (!fixed) return tr;
  if (!fixed.length) return [];
  const changes = st.changes(fixed);
  const first = fixed[0];
  return {
    changes,
    selection: import_state.EditorSelection.cursor(changes.mapPos(first.from, -1) + first.insert.length),
    userEvent: tr.annotation(import_state.Transaction.userEvent),
    scrollIntoView: tr.scrollIntoView
  };
});
var HIDE = import_view.Decoration.replace({});
var prefixFacet = import_state.Facet.define({ combine: (v) => v[0] ?? "mm-ed" });
var marksCache = /* @__PURE__ */ new Map();
function marksFor(prefix) {
  let m = marksCache.get(prefix);
  if (!m) {
    const d = (k) => import_view.Decoration.mark({ class: `${prefix}-${k}` });
    m = { syntax: d("syntax"), kinds: { strong: d("strong"), em: d("em"), mark: d("mark"), del: d("del"), code: d("code"), u: d("u") } };
    marksCache.set(prefix, m);
  }
  return m;
}
var linkMarks = /* @__PURE__ */ new Map();
function linkMark(prefix) {
  let d = linkMarks.get(prefix);
  if (!d) linkMarks.set(prefix, d = import_view.Decoration.mark({ class: `${prefix}-link` }));
  return d;
}
function contentMark(span, prefix) {
  if (span.kind === "color") return import_view.Decoration.mark({ attributes: { style: `color: ${span.color}` } });
  if (span.highlight) return import_view.Decoration.mark({ class: `${prefix}-mark`, attributes: { "data-highlight": span.highlight } });
  if (span.kind === "bg") return import_view.Decoration.mark({ class: `${prefix}-mark`, attributes: { style: `background: ${span.color}` } });
  if (span.kind === "styled" || span.kind === "styledMark") return import_view.Decoration.mark({ class: span.kind === "styledMark" ? `${prefix}-mark` : void 0, attributes: { style: span.style ?? "" } });
  return marksFor(prefix).kinds[span.kind];
}
function linkRanges(text, caret, code = []) {
  const out = [];
  const inCode = (p) => code.some((c) => p >= c.from && p < c.to);
  const re = /!?\[\[([^[\]\n]*)\]\]|\[([^[\]\n]+)\]\(([^()\s]+)\)/g;
  let lastEnd = 0;
  for (let m; m = re.exec(text); ) {
    const a = m.index;
    const b = a + m[0].length;
    if (inCode(a)) continue;
    lastEnd = Math.max(lastEnd, b);
    if (m[1] !== void 0) {
      const open = m[0].startsWith("!") ? 3 : 2;
      out.push({ syntax: [[a, a + open], [b - 2, b]], textFrom: a + open, textTo: b - 2 });
    } else {
      const labelEnd = a + 1 + m[2].length;
      out.push({ syntax: [[a, a + 1], [labelEnd, b]], textFrom: a + 1, textTo: labelEnd });
    }
  }
  if (caret !== null) {
    const before = text.slice(0, caret);
    const open = before.lastIndexOf("[[");
    if (open >= lastEnd && open >= 0 && !inCode(open)) {
      const q = before.slice(open + 2);
      if (!q.includes("]]") && !q.includes("\n") && !out.some((l) => open >= l.syntax[0][0] && open < l.syntax[l.syntax.length - 1][1])) {
        const from = open > 0 && text[open - 1] === "!" ? open - 1 : open;
        out.push({ syntax: [[from, open + 2]], textFrom: open + 2, textTo: caret });
      }
    }
  }
  return out;
}
function build(state) {
  const deco = [];
  const atomic = [];
  const all = state.facet(hideAll);
  const prefix = state.facet(prefixFacet);
  const SYNTAX = marksFor(prefix).syntax;
  const text = state.doc.toString();
  const spans = formatSpans(text);
  const sel = state.selection.main;
  const LINK = linkMark(prefix);
  for (const l of linkRanges(text, sel.empty ? sel.head : null, spans.filter((x) => x.kind === "code"))) {
    for (const [a, b] of l.syntax) if (b > a) deco.push(SYNTAX.range(a, b));
    if (l.textTo > l.textFrom) deco.push(LINK.range(l.textFrom, l.textTo));
  }
  for (const span of spans) {
    deco.push(contentMark(span, prefix).range(span.innerFrom, span.innerTo));
    if (!all && revealed(span, state.selection.ranges)) {
      deco.push(SYNTAX.range(span.from, span.innerFrom), SYNTAX.range(span.innerTo, span.to));
    } else {
      const marks = [HIDE.range(span.from, span.innerFrom), HIDE.range(span.innerTo, span.to)];
      deco.push(...marks);
      atomic.push(...marks);
    }
  }
  return { deco: import_view.Decoration.set(deco, true), atomic: import_view.Decoration.set(atomic, true) };
}
var redrawRange = import_state.StateEffect.define();
var REDRAW = import_view.Decoration.mark({ attributes: { "data-redraw": "" } });
var dragEnded = import_state.StateEffect.define();
var livePreview = import_view.ViewPlugin.fromClass(
  class {
    constructor(view) {
      this.view = view;
      /**
       * 按着鼠标拖选中。这期间选区变了也不改标记的显隐（#45）：拖到刚好把一段 **加粗** 整个包住时标记会藏起来，
       * 后面的字往左挪，CodeMirror 按鼠标位置重算选区又没包住、标记露出来、字又挪回去……一直来回闪。松手再更新
       */
      this.dragging = false;
      /**
       * 最近一次碰触屏的时间。触屏点一下，系统会补发挨在一起的 mousedown、mouseup，这不是拖选：
       * 当成拖选的话，松手那次空的更新抢在 CodeMirror 读到新光标之前，又把光标放回原处，怎么点都挪不动（查 #60 时发现）
       */
      this.touchedAt = -Infinity;
      this.onTouch = () => {
        this.touchedAt = performance.now();
      };
      this.onDown = (ev) => {
        if (ev.button === 0 && performance.now() - this.touchedAt > 2e3) this.dragging = true;
      };
      this.onUp = () => {
        if (!this.dragging) return;
        this.dragging = false;
        queueMicrotask(() => this.view.dom.isConnected && this.view.dispatch({ effects: dragEnded.of(null) }));
      };
      /**
       * 输入法上屏后重画光标所在的链接（B 站 FORMORE：[[ 后用输入法打汉字，字是灰的，要多打几个才变链接色）。
       * Chrome 把上屏的字塞进紧挨着的那个 DOM 节点，常常是灰色的 [[ 记号那层；CodeMirror 为了不打断组字不重画这个节点，
       * 装饰对了、样子还是旧的，要等后面装饰变了才顺带重画。组字结束后给这段链接临时多套一层装饰，逼它重画。
       * 不改文字：原样替换一次虽然也能重画，但不进历史的替换会把历史里这段的输入吞掉，撤销就撤不了
       */
      this.onCompositionEnd = () => {
        setTimeout(() => {
          const view = this.view;
          if (!view.dom.isConnected || view.composing) return;
          const sel = view.state.selection.main;
          if (!sel.empty) return;
          const end = (l) => Math.max(l.textTo, l.syntax[l.syntax.length - 1][1]);
          const hit = linkRanges(view.state.doc.toString(), sel.head).find((l) => l.syntax[0][0] <= sel.head && sel.head <= end(l));
          if (hit) view.dispatch({ effects: redrawRange.of({ from: hit.syntax[0][0], to: end(hit) }) });
        });
      };
      ({ deco: this.deco, atomic: this.atomic } = build(view.state));
      view.contentDOM.addEventListener("compositionend", this.onCompositionEnd);
      view.contentDOM.addEventListener("touchstart", this.onTouch, { passive: true });
      view.contentDOM.addEventListener("touchend", this.onTouch, { passive: true });
      view.contentDOM.addEventListener("mousedown", this.onDown);
      view.dom.ownerDocument.addEventListener("mouseup", this.onUp, true);
    }
    update(update) {
      const ended = update.transactions.some((tr) => tr.effects.some((e) => e.is(dragEnded)));
      let redraw = null;
      for (const tr of update.transactions) for (const e of tr.effects) if (e.is(redrawRange)) redraw = e.value;
      if (update.docChanged || ended || redraw || update.selectionSet && !this.dragging) ({ deco: this.deco, atomic: this.atomic } = build(update.state));
      if (redraw && redraw.to > redraw.from && redraw.to <= update.state.doc.length) {
        this.deco = this.deco.update({ add: [REDRAW.range(redraw.from, redraw.to)] });
      }
    }
    destroy() {
      this.view.contentDOM.removeEventListener("compositionend", this.onCompositionEnd);
      this.view.contentDOM.removeEventListener("touchstart", this.onTouch);
      this.view.contentDOM.removeEventListener("touchend", this.onTouch);
      this.view.contentDOM.removeEventListener("mousedown", this.onDown);
      this.view.dom.ownerDocument.removeEventListener("mouseup", this.onUp, true);
    }
  },
  {
    decorations: (v) => v.deco,
    provide: (plugin) => import_view.EditorView.atomicRanges.of((view) => view.plugin(plugin)?.atomic ?? import_view.Decoration.none)
  }
);
function formatPreview(prefix, hideAllSyntax) {
  return [prefixFacet.of(prefix), hideAll.of(hideAllSyntax), livePreview, keepMarksPaired, balancedCopy];
}
var balancedCopy = import_view.EditorView.domEventHandlers({
  copy: (ev, view) => copySel(ev, view, false),
  cut: (ev, view) => copySel(ev, view, true)
});
function copySel(ev, view, cut) {
  const { from, to } = view.state.selection.main;
  if (from === to || !ev.clipboardData) return false;
  const text = view.state.doc.toString();
  const out = balancedSlice(text, from, to);
  if (out === text.slice(from, to)) return false;
  ev.preventDefault();
  ev.clipboardData.setData("text/plain", out);
  if (cut) view.dispatch({ changes: { from, to }, userEvent: "delete.cut" });
  return true;
}
function insertFormatBreak(view) {
  const { from, to } = view.state.selection.main;
  const text = view.state.doc.toString();
  const b = formatBreak(text.slice(0, from) + text.slice(to), from);
  const changes = from === to ? [{ from: b.pos, insert: b.insert }] : [{ from, to }, { from: b.pos <= from ? b.pos : b.pos + (to - from), insert: b.insert }];
  view.dispatch({ changes, selection: { anchor: b.pos + b.insert.length }, userEvent: "input" });
  return true;
}
function visibleSelection(view) {
  let { from, to } = view.state.selection.main;
  const hidden = view.plugin(livePreview)?.atomic;
  if (from === to || !hidden) return { from, to };
  for (let moved = true; moved && from < to; ) {
    moved = false;
    hidden.between(from, to, (a, b) => {
      if (a === from && b <= to) {
        from = b;
        moved = true;
        return false;
      }
      return void 0;
    });
  }
  for (let moved = true; moved && from < to; ) {
    moved = false;
    hidden.between(from, to, (a, b) => {
      if (b === to && a >= from) {
        to = a;
        moved = true;
        return false;
      }
      return void 0;
    });
  }
  return { from, to };
}

// src/editor/cell-input.ts
var TextareaInput = class {
  constructor(doc) {
    this.cleanups = [];
    this.comp = false;
    this.el = doc.createElement("textarea");
    this.el.className = "ggt-input";
    this.el.rows = 1;
    this.el.spellcheck = false;
    this.el.setAttribute("autocapitalize", "off");
  }
  get value() {
    return this.el.value;
  }
  set value(v) {
    this.el.value = v;
  }
  reset(text) {
    this.el.value = text;
  }
  get selectionStart() {
    return this.el.selectionStart;
  }
  get selectionEnd() {
    return this.el.selectionEnd;
  }
  setSelectionRange(start, end) {
    this.el.setSelectionRange(start, end);
  }
  detach() {
    this.el.remove();
  }
  selectionRect() {
    const ta = this.el;
    const m = this.mirror();
    if (!m) return null;
    const { div, cs } = m;
    div.append(ta.value.slice(0, ta.selectionStart));
    const a = div.createSpan({ text: "\u200B" });
    div.append(ta.value.slice(ta.selectionStart, ta.selectionEnd));
    const b = div.createSpan({ text: "\u200B" });
    div.append(ta.value.slice(ta.selectionEnd) || "\u200B");
    const lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.5 || 20;
    const r = ta.getBoundingClientRect();
    const k = ta.offsetWidth ? r.width / ta.offsetWidth : 1;
    const x0 = r.left - ta.scrollLeft * k;
    const y0 = r.top - ta.scrollTop * k;
    const out = {
      top: y0 + a.offsetTop * k,
      bottom: y0 + (b.offsetTop + lh) * k,
      left: x0 + Math.min(a.offsetLeft, b.offsetLeft) * k,
      right: x0 + Math.max(a.offsetLeft, b.offsetLeft) * k
    };
    div.remove();
    return out;
  }
  /** 照着 textarea 的字体、宽度、内边距排文字的隐藏元素（量光标位置用），用完自己 remove */
  mirror() {
    const ta = this.el;
    const doc = ta.ownerDocument;
    if (!ta.isConnected) return null;
    const cs = (doc.defaultView ?? window).getComputedStyle(ta);
    const div = doc.body.appendChild(doc.createElement("div"));
    for (const p of ["box-sizing", "width", "padding-top", "padding-right", "padding-bottom", "padding-left", "border-top-width", "border-right-width", "border-bottom-width", "border-left-width", "border-style", "font-family", "font-size", "font-weight", "font-style", "letter-spacing", "line-height", "text-transform", "word-spacing", "tab-size", "text-indent", "word-break", "overflow-wrap", "direction", "text-align"])
      div.style.setProperty(p, cs.getPropertyValue(p));
    div.className = "ggt-caret-mirror";
    return { div, cs };
  }
  visibleSelection() {
    return { from: this.el.selectionStart, to: this.el.selectionEnd };
  }
  posAt(x, y) {
    const ta = this.el;
    const text = ta.value;
    if (!text || text.length > 5e3) return null;
    const mm = this.mirror();
    if (!mm) return null;
    const m = mm.div;
    m.textContent = text;
    const node = m.firstChild;
    const tr = ta.getBoundingClientRect();
    const k = ta.offsetWidth ? tr.width / ta.offsetWidth : 1;
    const px = (x - tr.left) / k + ta.scrollLeft;
    const py = (y - tr.top) / k + ta.scrollTop;
    const mr = m.getBoundingClientRect();
    const range = ta.ownerDocument.createRange();
    let best = null;
    let bestD = Infinity;
    if (node) {
      for (let i = 0; i <= text.length; i++) {
        range.setStart(node, i);
        range.setEnd(node, i);
        const rects = range.getClientRects();
        const r = rects.length ? rects[rects.length - 1] : range.getBoundingClientRect();
        if (!r.height) continue;
        const d = Math.abs((r.top + r.bottom) / 2 - mr.top - py) * 1e3 + Math.abs(r.left - mr.left - px);
        if (d < bestD) {
          bestD = d;
          best = i;
        }
      }
    }
    m.remove();
    return best;
  }
  atEdge(dir) {
    const ta = this.el;
    const pos = ta.selectionStart;
    if (pos !== ta.selectionEnd) return false;
    if (dir === "left") return pos === 0;
    if (dir === "right") return pos === ta.value.length;
    const doc = ta.ownerDocument;
    const mm = this.mirror();
    if (!mm) return true;
    const { div: m, cs } = mm;
    m.append(ta.value.slice(0, pos));
    const mark = m.appendChild(doc.createElement("span"));
    mark.textContent = "\u200B";
    m.append(ta.value.slice(pos) || "\u200B");
    const lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.5 || 20;
    const top = mark.offsetTop - parseFloat(cs.paddingTop) - parseFloat(cs.borderTopWidth);
    const height = m.scrollHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
    m.remove();
    return dir === "up" ? top < lh / 2 : top + lh * 1.5 > height;
  }
  focus() {
    this.el.focus({ preventScroll: true });
  }
  hasFocus() {
    return this.el.ownerDocument.activeElement === this.el;
  }
  contains(node) {
    return node === this.el;
  }
  sizingText() {
    return this.el.value;
  }
  get composing() {
    return this.comp;
  }
  bind(h) {
    const on = (type, fn) => {
      this.el.addEventListener(type, fn);
      this.cleanups.push(() => this.el.removeEventListener(type, fn));
    };
    on("keydown", (ev) => h.keydown(ev));
    on("copy", (ev) => h.copy(ev));
    on("cut", (ev) => h.cut(ev));
    on("paste", (ev) => h.paste(ev));
    on("input", () => h.input());
    for (const type of ["select", "keyup", "mouseup"]) on(type, () => h.select());
    on("compositionstart", () => {
      this.comp = true;
      h.compositionstart();
    });
    on("compositionend", () => {
      this.comp = false;
      h.input();
    });
    on("blur", () => h.blur());
  }
  undo() {
    this.el.focus();
    this.el.ownerDocument.execCommand("undo");
  }
  redo() {
    this.el.focus();
    this.el.ownerDocument.execCommand("redo");
  }
  destroy() {
    for (const fn of this.cleanups.splice(0)) fn();
    this.el.remove();
  }
};
var CodeMirrorInput = class {
  constructor(doc) {
    /**
     * 编辑器等到第一次选中这张表的格子才建：一篇笔记里几十张表、只点其中一两张的话，就只建一两个；
     * 滚动时重新画的表格也不用每张都建一个（建的那一下会让刚画出来的表格晚一帧吸顶）
     */
    this._view = null;
    this.handlers = null;
    /** reset() 正在换文字：这次改动不算用户输入 */
    this.resetting = false;
    this.doc = doc;
    const later = (fn) => queueMicrotask(() => this.handlers && fn());
    this.extensions = [
      // 宿主的按键、复制粘贴排在编辑器自己的前面：处理了（preventDefault）CodeMirror 就不再管
      import_state2.Prec.highest(
        import_view2.EditorView.domEventHandlers({
          keydown: (ev) => {
            this.handlers?.keydown(ev);
            return ev.defaultPrevented;
          },
          copy: (ev) => {
            this.handlers?.copy(ev);
            return ev.defaultPrevented;
          },
          cut: (ev) => {
            this.handlers?.cut(ev);
            return ev.defaultPrevented;
          },
          paste: (ev) => {
            this.handlers?.paste(ev);
            return ev.defaultPrevented;
          },
          compositionstart: () => {
            this.handlers?.compositionstart();
            return false;
          },
          compositionend: () => {
            later(() => this.handlers?.input());
            return false;
          },
          blur: () => {
            queueMicrotask(() => {
              if (!this.handlers) return;
              const d = this.view.dom.ownerDocument;
              if (!d.hasFocus() || !this.view.dom.contains(d.activeElement)) this.handlers.blur();
            });
            return false;
          }
        })
      ),
      (0, import_commands.history)(),
      // Enter、Tab、Esc 归表格（提交、走格）；格子里换行用 Shift+Enter
      import_view2.keymap.of([{ key: "Shift-Enter", run: insertFormatBreak }, ...import_commands.historyKeymap, ...import_commands.defaultKeymap.filter((b) => b.key !== "Enter" && b.key !== "Mod-Enter")]),
      import_view2.EditorView.lineWrapping,
      import_view2.EditorView.contentAttributes.of({ spellcheck: "false", autocapitalize: "off", autocorrect: "off" }),
      // 编辑器根元素的类名由 CodeMirror 管着，直接加会被它改回去
      import_view2.EditorView.editorAttributes.of({ class: "ggt-input ggt-input-cm" }),
      ...formatPreview("ggt-ed", false),
      import_view2.EditorView.updateListener.of((u) => {
        if (this.resetting) return;
        if (u.docChanged) later(() => this.handlers?.input());
        if (u.docChanged || u.selectionSet) later(() => this.handlers?.select());
      })
    ];
  }
  get view() {
    if (!this._view) {
      this._view = new import_view2.EditorView({ root: this.doc, state: import_state2.EditorState.create({ doc: "", extensions: this.extensions }) });
      this._view.contentDOM.cellInput = this;
    }
    return this._view;
  }
  get el() {
    return this.view.dom;
  }
  get composing() {
    return !!this._view?.composing;
  }
  detach() {
    this._view?.dom.remove();
  }
  get value() {
    return this._view ? this._view.state.doc.toString() : "";
  }
  set value(v) {
    if (v === this.value) return;
    this.view.dispatch({ changes: { from: 0, to: this.view.state.doc.length, insert: v }, selection: import_state2.EditorSelection.cursor(v.length), userEvent: "input.format" });
  }
  reset(text) {
    if (!this._view && !text) return;
    this.resetting = true;
    try {
      this.view.setState(import_state2.EditorState.create({ doc: text, selection: import_state2.EditorSelection.cursor(text.length), extensions: this.extensions }));
    } finally {
      this.resetting = false;
    }
  }
  get selectionStart() {
    return this._view?.state.selection.main.from ?? 0;
  }
  get selectionEnd() {
    return this._view?.state.selection.main.to ?? 0;
  }
  setSelectionRange(start, end) {
    const len = this.view.state.doc.length;
    this.view.dispatch({ selection: import_state2.EditorSelection.single(Math.min(start, len), Math.min(end, len)) });
  }
  selectionRect() {
    const v = this._view;
    if (!v) return null;
    const r = v.state.selection.main;
    const a = v.coordsAtPos(r.from, 1);
    const b = v.coordsAtPos(r.to, -1);
    if (!a || !b) return null;
    return { top: Math.min(a.top, b.top), bottom: Math.max(a.bottom, b.bottom), left: Math.min(a.left, b.left), right: Math.max(a.right, b.right) };
  }
  visibleSelection() {
    return visibleSelection(this.view);
  }
  posAt(x, y) {
    return this._view?.posAtCoords({ x, y }) ?? null;
  }
  atEdge(dir) {
    const v = this._view;
    if (!v) return true;
    const r = v.state.selection.main;
    if (!r.empty) return false;
    if (dir === "left" || dir === "right") return v.moveByChar(r, dir === "right").head === r.head;
    const next = v.moveVertically(r, dir === "down");
    if (next.head === r.head) return true;
    const a = v.coordsAtPos(r.head);
    const b = v.coordsAtPos(next.head);
    return !!a && !!b && Math.abs(a.top - b.top) < 2;
  }
  focus() {
    this.syncRoot();
    this.view.contentDOM.focus({ preventScroll: true });
  }
  /**
   * 编辑器跟着它现在所在的 document 走：白板卡片编辑时 Obsidian 先在主窗口建好表格、再挪进卡片的 iframe，
   * 编辑器还当自己在主窗口，点格子里的字时 CodeMirror 把 iframe 当成别处的焦点让它失焦，这一格就保存退出了，
   * 光标挪不到想要的位置（B站反馈：白板里改格子只能全删重打）
   */
  syncRoot() {
    const v = this._view;
    if (v && v.dom.isConnected && v.root !== v.dom.ownerDocument) v.setRoot(v.dom.ownerDocument);
  }
  hasFocus() {
    return !!this._view?.hasFocus;
  }
  contains(node) {
    return !!node && !!this._view?.dom.contains(node);
  }
  /** 藏起来的标签不占位置：按看得见的字排版 */
  sizingText() {
    return this.view.contentDOM.innerText.replace(/\n$/, "");
  }
  bind(h) {
    this.handlers = h;
  }
  undo() {
    (0, import_commands.undo)(this.view);
  }
  redo() {
    (0, import_commands.redo)(this.view);
  }
  destroy() {
    this.handlers = null;
    this._view?.destroy();
    this._view = null;
  }
};

// src/editor/fullscreen-layer.ts
function mountFullscreenLayer(doc) {
  const focused = doc.activeElement;
  if (doc.body.classList.contains("is-mobile") && focused?.matches?.("input, textarea, [contenteditable='true']")) {
    focused.blur?.();
  }
  const layer = doc.createElement("div");
  layer.className = "ggt-fs-layer";
  layer.tabIndex = -1;
  layer.dataset.ignoreSwipe = "true";
  layer.dataset.coversNativeChrome = "true";
  doc.body.appendChild(layer);
  return layer;
}

// src/editor/hbar-position.ts
function hbarBottom(left, right, bottom, height, status) {
  return status && left < status.right && right > status.left && bottom > status.top && bottom - height < status.bottom ? status.top : bottom;
}

// src/editor/sticky.ts
var MINOR_VERTICAL_BLEED = 24;
function pickOuterScroller(candidates) {
  if (!candidates.length) return -1;
  let firstPrimary = -1;
  let fallback = -1;
  for (let i = 0; i < candidates.length; i++) {
    const c = candidates[i];
    if (firstPrimary < 0 && c.primary) firstPrimary = i;
    const vy = c.scrollHeight - c.clientHeight;
    if (vy <= 1) continue;
    if (!c.primary && vy <= MINOR_VERTICAL_BLEED && c.scrollWidth - c.clientWidth > 1) {
      if (fallback < 0) fallback = i;
      continue;
    }
    return i;
  }
  return fallback >= 0 ? fallback : firstPrimary >= 0 ? firstPrimary : 0;
}
function shouldRebindOuter(current) {
  return !current || current.scrollHeight - current.clientHeight <= MINOR_VERTICAL_BLEED;
}
function canUseScrollDriven(opts) {
  return !opts.mobile && !opts.reducedMotion && opts.supportsAnimTimeline && opts.supportsScrollTimeline && opts.supportsAnimRangePx;
}
function isScrollDrivenBroken(offset, actualShift) {
  return offset >= 24 && actualShift < Math.min(8, offset * 0.25);
}
var FLOATING_NAV_GAP = 4;
function parseTranslateY(transform) {
  const s = transform.trim();
  if (!s || s === "none") return 0;
  const m2 = s.match(/^matrix\(([^)]+)\)$/);
  if (m2) {
    const parts = m2[1].split(",").map((v) => parseFloat(v.trim()));
    return parts.length === 6 && Number.isFinite(parts[5]) ? parts[5] : 0;
  }
  const m3 = s.match(/^matrix3d\(([^)]+)\)$/);
  if (m3) {
    const parts = m3[1].split(",").map((v) => parseFloat(v.trim()));
    return parts.length === 16 && Number.isFinite(parts[13]) ? parts[13] : 0;
  }
  return 0;
}
function floatingHeaderBottom(input) {
  const { mobile, hiddenNav, outer, header } = input;
  if (!mobile || hiddenNav || !header || outer.height <= 0 || outer.width <= 0) return 0;
  if (header.display === "none" || header.visibility === "hidden" || header.rect.height <= 0 || header.rect.width <= 0) return 0;
  if (Number.isFinite(header.opacity) && header.opacity <= 0.01 && Math.abs(header.translateY) <= 0.5) return 0;
  if (header.position !== "fixed" && header.position !== "absolute" && header.position !== "sticky") return 0;
  if (header.rect.right <= outer.left + 1 || header.rect.left >= outer.right - 1) return 0;
  const ty = Number.isFinite(header.translateY) && header.translateY < 0 ? header.translateY : 0;
  const top = header.rect.top - ty;
  let bottom = header.rect.bottom - ty;
  if (header.controls) {
    for (const c of header.controls) {
      if (c.width > 0 && c.height > 0 && c.right > outer.left + 1 && c.left < outer.right - 1) {
        const cb = c.bottom - ty;
        if (cb > bottom) bottom = cb;
      }
    }
  }
  if (bottom <= outer.top + 1 || top >= outer.top + outer.height * 0.5) return 0;
  const gap = Number.isFinite(input.extraGap) ? Math.max(0, Math.min(24, input.extraGap ?? 0)) : 0;
  return bottom + gap;
}
function stickyTopInset(mobile, outerTop, outerHeight, safeTop, overlayBottom = 0) {
  if (!mobile || outerHeight <= 0 || outerTop < -1) return 0;
  const safe = Number.isFinite(safeTop) ? Math.max(0, Math.min(120, safeTop)) : 0;
  const overlay = Number.isFinite(overlayBottom) ? Math.max(0, Math.min(240, overlayBottom)) : 0;
  const targetTop = Math.max(safe, overlay);
  if (outerTop >= targetTop) return 0;
  return Math.min(targetTop - outerTop, Math.max(0, outerHeight * 0.5));
}

// src/editor/touch-link.ts
var TOUCH_LINK_SELECTOR = "a:not(.tag):not(.footnote-link)";
function classifyCellPointerDown(hit) {
  if (hit.inInteractive) return "ignore";
  if (hit.inLink) return hit.pointerType === "touch" ? "touch-link" : "ignore";
  return hit.pointerType === "touch" ? "touch-cell" : "pointer-cell";
}
function shouldSuppressTouchContextMenu(now, touchActive, longPressAt, pointerType, windowMs = 1e3) {
  if (pointerType === "mouse") return false;
  return touchActive || now - longPressAt < windowMs;
}
function shouldSuppressPostLongPress(now, active, until) {
  return active || now < until;
}
function shouldShowTouchEditCell(opts) {
  return opts.touched && !opts.multi && !opts.readonly && !opts.fx && (opts.onLink || opts.cellHasLink);
}

// src/editor/internal-link.ts
var CLICK_EDIT_SKIP_SELECTOR = "a, .tag, input, img, .ggt-secret-btn, .internal-embed";
function closestOf(target, selector) {
  if (!target || typeof target !== "object" || !("closest" in target)) return null;
  const host = target;
  if (typeof host.closest !== "function") return null;
  return host.closest(selector);
}
function internalLinkHref(link) {
  if (!link) return "";
  return (link.dataset?.href ?? link.getAttribute("href") ?? "").trim();
}
function handleInternalLinkClick(ev, openLink, opts) {
  const link = closestOf(ev.target, "a.internal-link");
  if (!link || opts?.requireCell && !closestOf(link, ".ggt-cell")) return "none";
  const target = internalLinkHref(link);
  if (!target || !openLink) return "passthrough";
  ev.preventDefault();
  ev.stopPropagation();
  openLink(target, ev);
  return "handled";
}
function handleInternalLinkAuxClick(ev, openLink) {
  const link = closestOf(ev.target, "a.internal-link");
  if (!link || ev.button !== 1) return "none";
  const target = internalLinkHref(link);
  if (!target || !openLink) return "passthrough";
  ev.preventDefault();
  openLink(target, ev);
  return "handled";
}
function shouldSkipClickEdit(target) {
  return closestOf(target, CLICK_EDIT_SKIP_SELECTOR) !== null;
}

// src/editor/close-menus.ts
function closeMenus(e) {
  const doc = e.target?.ownerDocument;
  if (!doc?.body.querySelector(".menu")) return;
  doc.body.dispatchEvent(new MouseEvent("mousedown", { bubbles: true, cancelable: true, view: doc.defaultView, clientX: e.clientX, clientY: e.clientY, button: e.button }));
}

// src/editor/touch-menu-guard.ts
var TOUCH_MENU_GUARD_MS = 500;
function createTouchMenuGuard(openedAt, windowMs = TOUCH_MENU_GUARD_MS) {
  let armed = false;
  return {
    arm() {
      armed = true;
    },
    shouldBlock(now) {
      return !armed && now - openedAt < windowMs;
    }
  };
}
function handleAvoidBox(rect, viewTop, viewBottom) {
  if (rect.width <= 0 || rect.height <= 0) return void 0;
  if (rect.bottom <= viewTop || rect.top >= viewBottom) return void 0;
  return { top: rect.top, bottom: rect.bottom };
}

// src/editor/editor.ts
var KIND_ICONS = { text: "type", status: "tag", multi: "tags", date: "calendar", num: "hash", bar: "percent", enc: "lock" };
var ARROW_EDGE = {
  ArrowUp: { edge: "up", dr: -1, dc: 0 },
  ArrowDown: { edge: "down", dr: 1, dc: 0 },
  ArrowLeft: { edge: "left", dr: 0, dc: -1 },
  ArrowRight: { edge: "right", dr: 0, dc: 1 }
};
function lineIndexAt(v, lines, rev, extend = false) {
  const n = lines.length;
  if (!n) return 0;
  const w = rev ? -v : v;
  const L3 = rev ? lines.map((l) => ({ a: -l.b, b: -l.a })) : lines;
  for (let i = 0; i < n; i++) if (w < L3[i].b) return i;
  if (!extend) return n - 1;
  const last = L3[n - 1];
  const sized = [...L3].reverse().find((l) => l.b - l.a > 0) ?? last;
  return n - 1 + Math.ceil((w - last.b) / Math.max(20, sized.b - sized.a));
}
var INSERT_ROWS_MAX = 200;
var INSERT_COLS_MAX = 50;
function secretCellsOf(t2) {
  const out = [];
  const end = rowCount(t2) - (hasTotal(t2) ? 1 : 0);
  t2.meta.ty?.forEach((ty, c) => {
    if (ty?.t !== "enc" || c >= colCount(t2)) return;
    for (let r = headRows(t2); r < end; r++) {
      const m = mergeAt(t2, r, c);
      if (m && (m.r1 !== r || m.c1 !== c)) continue;
      out.push([r, c, t2.cells[r][c]]);
    }
  });
  return out;
}
function hasSecret(md) {
  return md.includes("\u{1F510}") && !!md.trim() && isSealed(md);
}
function sealedCellsOf(t2) {
  const out = /* @__PURE__ */ new Set();
  for (const row of t2.cells) for (const v of row) if (hasSecret(v)) out.add(v);
  return [...out];
}
function freshPlain(prev, next) {
  if (!next.meta.ty?.some((x) => x?.t === "enc")) return false;
  const had = new Set(secretCellsOf(prev).map((x) => x[2]));
  return secretCellsOf(next).some(([, , v]) => !!v.trim() && !isSealed(v) && !had.has(v));
}
async function sealTable(t2, box) {
  const todo = secretCellsOf(t2).filter(([, , v]) => v.trim() && !isSealed(v));
  if (!todo.length) return t2;
  const sealed = await Promise.all(todo.map(([, , v]) => box.seal(v)));
  let n = t2;
  todo.forEach(([r, c], i) => n = editCell(n, r, c, sealed[i]));
  return n;
}
function clearClipboardLater(win, text) {
  win.setTimeout(() => {
    void win.navigator.clipboard.readText().then((now) => now === text ? win.navigator.clipboard.writeText("") : void 0).catch(() => void 0);
  }, 3e4);
}
function sameTable(a, b) {
  return JSON.stringify([a.cells, a.align, a.meta]) === JSON.stringify([b.cells, b.align, b.meta]);
}
var V_ICONS = { top: "align-vertical-justify-start", middle: "align-vertical-justify-center", bottom: "align-vertical-justify-end" };
var CALC_ICONS = {
  sum: "sigma",
  avg: "divide",
  count: "hash",
  max: "arrow-up-from-line",
  min: "arrow-down-from-line"
};
function keepBlankLines(md) {
  if (!md.includes("\n")) return md;
  const lines = md.split("\n");
  const MARK = /^\s*(?:[-*+]|\d{1,9}[.)])(?:\s|$)|^\s*>/;
  let fence = false;
  let inList = false;
  return lines.map((l, i) => {
    if (/^\s*(```|~~~)/.test(l)) fence = !fence;
    if (fence) return l;
    if (l.trim()) {
      if (MARK.test(l)) inList = true;
      else if (i > 0 && !lines[i - 1].trim() && !/^\s/.test(l)) inList = false;
      return l;
    }
    const hold = i === lines.length - 1 ? "&#8203;" : "&nbsp;";
    if (!inList || i > 0 && !lines[i - 1].trim()) return hold;
    const next = lines.slice(i + 1).find((x) => x.trim());
    return next === void 0 || !/^\s/.test(next) && !MARK.test(next) ? `
${hold}` : hold;
  }).join("\n");
}
var LONE_LINE = /^(#{1,6}|[-*+]|>+|\d+[.)]|([-*_])(\s*\2){1,}|=+)$/;
var LONE_RE = /(^|\n)\s*(#{1,6}|[-*+]|>+|\d+[.)]|([-*_])(\s*\3){1,}|=+)\s*($|\n)/;
function literalMarkers(md) {
  if (!LONE_RE.test(md)) return md;
  let fence = false;
  return md.split("\n").map((l) => {
    const mark = /^\s*(```|~~~)/.test(l);
    if (mark) fence = !fence;
    if (mark || fence) return l;
    const m = /^(\s*)(\S.*?)\s*$/.exec(l);
    if (!m || !LONE_LINE.test(m[2])) return l;
    const num = /^(\d+)([.)])$/.exec(m[2]);
    return num ? `${m[1]}${num[1]}\\${num[2]}` : `${m[1]}\\${m[2]}`;
  }).join("\n");
}
function hardBreaks(md) {
  if (!md.includes("\n")) return md;
  const lines = md.split("\n");
  let fence = false;
  return lines.map((l, i) => {
    const mark = /^\s*(```|~~~)/.test(l);
    if (mark) fence = !fence;
    if (mark || fence || i === lines.length - 1 || !l.trim()) return l;
    const slashes = /\\*$/.exec(l)?.[0].length ?? 0;
    return slashes % 2 === 1 ? l : `${l.replace(/[ \t]+$/, "")}  `;
  }).join("\n");
}
function keepLeadSpaces(md) {
  if (!md.includes("\n")) return md;
  const MARK = /^\s*(?:[-*+]|\d{1,9}[.)])(?:\s|$)|^\s*>/;
  let fence = false;
  let inList = false;
  return md.split("\n").map((l, i, lines) => {
    if (/^\s*(```|~~~)/.test(l)) {
      fence = !fence;
      return l;
    }
    if (fence || !l.trim()) return l;
    if (MARK.test(l)) {
      inList = true;
      return l;
    }
    const lead = /^[ \t]+/.exec(l)?.[0];
    if (!lead) {
      if (i > 0 && !lines[i - 1].trim()) inList = false;
      return l;
    }
    if (inList) return l;
    return "&#8203;" + "&nbsp;".repeat(lead.replace(/\t/g, "    ").length) + l.slice(lead.length);
  }).join("\n");
}
var LINE_BLOCKS = "ul, ol, li, p, pre, blockquote, table, div, hr, h1, h2, h3, h4, h5, h6";
function wrapCheckedLine(box, below) {
  const doc = box.ownerDocument;
  const blank2 = (n) => n.nodeType === 8 || n.nodeType === 3 && !n.textContent?.trim();
  let block = box;
  for (; ; ) {
    const kids = [...block.childNodes];
    const i = kids.findIndex((n) => !blank2(n) && !n.matches?.(".list-bullet, .list-collapse-indicator, input"));
    if (i < 0) return;
    const first = kids[i];
    if (first.matches?.(LINE_BLOCKS)) {
      if (block === box && below && first.tagName !== "P") return;
      if (first.matches("pre, table, hr")) {
        first.classList.add("ggt-check-line");
        return;
      }
      block = first;
      continue;
    }
    const range = doc.createRange();
    range.setStartBefore(first);
    const stop = [...block.querySelectorAll(`br, ${LINE_BLOCKS}`)].find((e) => first === e || first.contains(e) || !!(first.compareDocumentPosition(e) & 4));
    if (stop) range.setEndBefore(stop);
    else range.setEndAfter(block.lastChild);
    if (range.collapsed) return;
    const line = doc.createElement("span");
    line.className = "ggt-check-line";
    const before = first.previousSibling;
    line.append(range.extractContents());
    if (before) before.after(line);
    else block.prepend(line);
    return;
  }
}
var MIN_FIT_COL = 56;
var PLAIN_RE = /^[\p{L}\p{N}\p{Zs},.;:!?'"()%+\-/@，。、；：！？“”‘’（）《》【】…—·]*$/u;
function isPlainText(md) {
  if (!PLAIN_RE.test(md)) return false;
  if (/^\s*([-+]\s|\d+[.)](\s|$))/.test(md)) return false;
  if (/:\/\/|www\.|%%|^\s*-+\s*$/i.test(md)) return false;
  return true;
}
var lastActive = null;
function markActive(e) {
  lastActive = e;
}
function activeTableEditor() {
  return lastActive && lastActive.hasSelection() ? lastActive : null;
}
function recentTableEditor(container) {
  if (!lastActive || !lastActive.canExportCsv() || !lastActive.root.getClientRects().length) return null;
  if (container && !container.contains(lastActive.root) && !lastActive.root.closest(".ggt-fs-layer")) return null;
  return lastActive;
}
var TABLE_COMMANDS = [
  "insert-row-above",
  "insert-row-below",
  "insert-col-left",
  "insert-col-right",
  "duplicate-row",
  "duplicate-col",
  "delete-row",
  "delete-col",
  "sort-asc",
  "sort-desc",
  "merge-cells",
  "unmerge-cells",
  "clear-cells",
  "align-left",
  "align-center",
  "align-right",
  "select-row",
  "select-col",
  "toggle-checkbox",
  "search-rows",
  "export-csv"
];
var FILTER_BLOCKED_ICONS = /* @__PURE__ */ new Set(["arrow-up-to-line", "arrow-down-to-line", "arrow-left-to-line", "arrow-right-to-line", "copy-plus", "arrow-up", "arrow-down", "arrow-left", "arrow-right", "trash-2", "arrow-down-a-z", "arrow-up-z-a", "combine", "split"]);
function popupParent(doc) {
  if (doc.body.classList.contains("is-mobile")) return doc.querySelector(".app-container") ?? doc.body;
  return doc.body;
}
var stickyTableHeadSupport = /* @__PURE__ */ new WeakMap();
function supportsStickyTableHead(doc) {
  const cached = stickyTableHeadSupport.get(doc);
  if (cached !== void 0) return cached;
  const win = doc.defaultView;
  if (!win || !doc.body) return false;
  const table = doc.createElement("table");
  table.className = "ggt-sticky-probe";
  const head = table.createTHead();
  head.insertRow().insertCell();
  doc.body.appendChild(table);
  try {
    if (win.getComputedStyle(table).position !== "fixed") return false;
    const supported = win.getComputedStyle(head).position === "sticky";
    stickyTableHeadSupport.set(doc, supported);
    return supported;
  } finally {
    table.remove();
  }
}
var TableEditor = class _TableEditor {
  constructor(parent, table, host) {
    this.host = host;
    /** 表格右上角的全屏查看按钮（宿主不支持全屏、或自己就在全屏里时没有） */
    this.fsBtn = null;
    /** 开着的全屏层：另画的那一张表，宿主改了表时一起更新 */
    this.fs = null;
    /** 自己就是全屏层里的那一张 */
    this.inFullscreen = false;
    this.imgAt = null;
    this.imgDragging = false;
    this.rowResize = null;
    /** 表格按从右到左排（Obsidian 设置「从右到左」、笔记或段落 dir=rtl，#23）：横向的计算都翻过来 */
    this.rtl = false;
    this.sel = null;
    /** 多格选区的另一头（拖选、Shift）；null 是只选了一格 */
    this.anchor = null;
    /** 选区是点行 / 列手柄选的整行 / 整列：不因为碰到合并格往外扩 */
    this.lineSel = false;
    /** 整张表被当成一块选中（从表格下一行行首按 Backspace）：再按 Backspace / Delete 删掉整张表 */
    this.deleteArmed = false;
    /** 折着的表在这张编辑器里临时展开了（阅读视图点「展开」、搜索跳到藏着的行），不改文件 */
    this.localUnfold = false;
    this.editing = false;
    /** 编辑时宿主送来的新表：等这一格改完再换上 */
    this.pending = null;
    this.hover = null;
    /** 上一次滚动的时间：滚动中（和刚停下的一小会儿）不显示手柄，鼠标再动才出来（#2） */
    this.scrolledAt = 0;
    /** 最近一次是用手指点的：触屏没有悬停，手柄跟着选中的格子显示 */
    this.touched = false;
    /** 触屏行高把手上一次轻点的时间（数双击用） */
    this.rowGripTap = 0;
    /** 触屏上的「多选格子」：点格子不进编辑，而是从起点选到这一格（相当于电脑上按住 Shift 点），长按选区出菜单 */
    /** 刚按坐标替菜单点过按钮：这次触摸剩下的事件（iPhone 上 touchstart 在 pointerdown 之后才来，那时菜单已经关了）别再落到后面的正文、格子上 */
    this.swallowUntil = 0;
    /** 每个位置 → 显示它的格子元素（被合并盖住的位置指向左上角那格）。render 时建，大表格里不用每次 querySelector 全表 */
    this.grid = [];
    /** 上一次加了选中样式、十字高亮的格子：下次只清这些，不扫全表 */
    this.marked = [];
    this.crossed = [];
    this.popover = null;
    /** 上次提示「计算列不能改」的时间（一直打字时别一直弹） */
    this.fxNoticeAt = 0;
    /** 编辑时的补全列表（[[ 链接、# 标签） */
    this.suggest = null;
    /** 刚从补全列表里选中、填进编辑框的整段文字：文字没再变之前不重新弹列表（见 updateSuggest） */
    this.suggestDone = null;
    /** 鼠标、手指正按在状态选项上（松开才选中）：这期间不重画列表，不然按着的那一项没了，这次点击就丢了 */
    this.suggestPress = false;
    /** 日期列编辑时的日历：view 是正在看的月份，picked 是格子里现在的日期 */
    this.cal = null;
    /** 这次编辑里打过字（日期列「自动识别日期写法」只换打过字的格子） */
    this.typed = false;
    /** 上次结束编辑时光标在哪一格的第几个字（text 是那时存下的格子文字，对不上就不用）：命令面板里「插入脚注」插在这里 */
    this.lastCaret = null;
    /** 上次弹菜单的位置（列类型的二级菜单在同一处打开） */
    this.menuAt = { x: 0, y: 0 };
    /** 关掉浮层前要做的事（编辑选项面板：提交没提交的改名）；换浮层时清掉 */
    this.popoverFlush = null;
    /** 正在拖的列宽。pair：撑满时和右边相邻的这一列互相让宽度（-1 是不成对），frozen 是按下时各列的宽度 */
    this.resize = null;
    this.destroyed = false;
    /** 横向滚动条占的高度（覆盖式滚动条是 0） */
    this.scrollbarH = 0;
    /** 浮在可视区底边的横向滚动条（表格又宽又长、自己的滚动条在屏幕下面时才出来） */
    this.hbar = null;
    this.hbarSync = false;
    /** 列宽按比例缩放时缩了多少（1 = 没缩）；拖列宽时按它换算回文件里的宽度 */
    this.fitScale = 1;
    /** 上一次长按开菜单的时间（安卓随后还会来一次右键事件，忽略掉） */
    this.longPressAt = -Infinity;
    /** 触屏手势是否在进行中、长按是否已生效，以及清理回调与松手后拦下 touchend / click 的短窗口 */
    this.touchActive = false;
    this.touchPressed = false;
    this.touchCancel = null;
    this.suppressTouchEndUntil = -Infinity;
    this.suppressClickUntil = -Infinity;
    /** 表格里搜索（#24）：表格上面的搜索栏；关着是 null */
    this.filterBar = null;
    /** 只读时在这一张编辑器里临时切换的视图（不改文件）；null 是跟着注释 */
    this.localView = null;
    /** 搜索着时要显示的行（含表头、合计行）；没在搜或搜索框是空的为 null。只影响显示，不写进笔记 */
    this.shown = null;
    /** 上次筛选时表有几行：行数变了（外面插删了行）才重新筛 */
    this.shownRowsAt = 0;
    this.cleanups = [];
    this.outer = null;
    this.viewHeader = null;
    this.outerCleanup = null;
    /** 找外面的滚动区（watchScroll 里定义；挂到页面上以前找不到，之后再试） */
    this.findOuter = null;
    /** 表头吸顶用滚动驱动动画（否则每次滚动后用 JS 挪，移动端、旧环境、被缩放的脑图画布里走这条） */
    this.scrollDriven = false;
    this.sdSettled = false;
    this.sdCheckRaf = 0;
    this.stickKey = "";
    this.stickyTopVal = null;
    /**
     * 表头往下挪 y 像素（0 是不挪）。挪每个格子，不挪整个 thead：iOS（WebKit）给 thead 加 transform 时
     * 文字跟着挪、格子底色留在原地，表头变透明压在正文上（#15）
     */
    this.headShift = 0;
    // 布局和滚动用画出来的列数。菜单只读写单表的 frozenCols，取消后恢复全局默认。
    this.displayedFrozen = 0;
    /** 显示过明文的格子（按密文记，锁上时清掉） */
    this.revealed = /* @__PURE__ */ new Set();
    this.decrypting = false;
    /** 十字高亮：悬停模式下鼠标所在的格子，否则（或鼠标不在表格上）选中的格子 */
    this.crossAt = null;
    /** 第一帧的 update 跑过以后才读位置摆浮层（见 markSel） */
    this.laidOut = false;
    this.rangeAny = false;
    /** 隐藏的列（按表格对象记一份，表没换就不重算） */
    this.hidCache = null;
    // ---------- 格式栏 ----------
    this.formatBar = null;
    this.formatBarKey = "";
    // ---------- 手机上的编辑工具条 ----------
    this.mobileBar = null;
    this.mobileBarCleanup = null;
    /**
     * 第 c 列在屏幕上的左右边：Chromium 量 <col> 就行；iPhone、iPad（WebKit）上 <col> 量出来一律是 0，
     * 这时用这一列的格子（不跨列的那种；都被合并盖住时取格子的边线）算。调列宽的把手就是按它放的，
     * 以前在手机上全跑到表格最左边，一拖就成了 Obsidian 拉出侧栏的手势（小红书反馈）
     */
    /**
     * 旧内核（Chromium 114 这类：Electron 25 的老安装器，Windows 上常见）量 <col> 时，每一列的位置都报成表格的左边，只有宽度对。
     * 拿它判断列边线，拖列宽的触发点、十字高亮都会往左错（#22）。量到第二列没接在第一列后面，就改量格子。
     * 内核不会中途变，判断一次就记住；还没画出来（宽度为 0）时先不下结论
     */
    this.colRectsOk = null;
    this.table = table;
    const doc = parent.ownerDocument;
    this.root = doc.createElement("div");
    this.root.className = "ggt";
    this.scroller = this.root.appendChild(doc.createElement("div"));
    this.scroller.className = "ggt-scroll";
    this.tableEl = this.scroller.appendChild(doc.createElement("table"));
    this.tableEl.className = "ggt-table";
    this.cardsEl = this.root.appendChild(doc.createElement("div"));
    this.cardsEl.className = "ggt-cards";
    this.cardsEl.tabIndex = -1;
    this.statsEl = this.root.insertBefore(doc.createElement("div"), this.cardsEl);
    this.statsEl.className = "ggt-stats";
    this.rangeBox = this.scroller.appendChild(doc.createElement("div"));
    this.rangeBox.className = "ggt-range-box";
    this.crossBands = [0, 1, 2, 3, 4].map((i) => {
      const band = this.scroller.appendChild(doc.createElement("div"));
      band.className = i === 4 ? "ggt-cross-band is-focus" : "ggt-cross-band";
      return band;
    });
    this.fillPreview = this.scroller.appendChild(doc.createElement("div"));
    this.fillPreview.className = "ggt-fill-preview";
    this.fillHandle = this.scroller.appendChild(doc.createElement("div"));
    this.fillHandle.className = "ggt-fill";
    this.fillHandle.setAttribute("aria-label", t("fill"));
    this.input = host.richEdit?.() ? new CodeMirrorInput(doc) : new TextareaInput(doc);
    this.resizeBar = this.root.appendChild(doc.createElement("div"));
    this.resizeBar.className = "ggt-resize";
    this.resizeBar.setAttribute("aria-label", t("resize"));
    this.resizeBar.dataset.ignoreSwipe = "true";
    this.rowResizeBar = this.root.appendChild(doc.createElement("div"));
    this.rowResizeBar.className = "ggt-row-resize";
    this.rowResizeBar.setAttribute("aria-label", t("rowResize"));
    this.rowResizeBar.dataset.ignoreSwipe = "true";
    this.fillHandle.dataset.ignoreSwipe = "true";
    this.imgHandle = this.root.appendChild(doc.createElement("div"));
    this.imgHandle.className = "ggt-img-handle";
    this.imgHandle.setAttribute("aria-label", t("resizeImage"));
    this.imgHandle.dataset.ignoreSwipe = "true";
    this.rowHandle = this.handle("ggt-row-handle", t("rowMenu"), "grip-vertical");
    this.cornerBtn = this.root.appendChild(doc.createElement("button"));
    this.cornerBtn.setAttribute("type", "button");
    this.cornerBtn.className = "ggt-corner";
    this.cornerBtn.tabIndex = -1;
    this.cornerBtn.setAttribute("aria-label", t("tableMenu"));
    if (this.host.setIcon) this.host.setIcon(this.cornerBtn, "table-2");
    else this.cornerBtn.textContent = "\u25A6";
    if (host.fullscreen) {
      this.fsBtn = this.root.appendChild(doc.createElement("button"));
      this.fsBtn.setAttribute("type", "button");
      this.fsBtn.className = "ggt-fs-btn";
      this.fsBtn.tabIndex = -1;
      this.fsBtn.setAttribute("aria-label", t("fullscreen"));
      if (this.host.setIcon) this.host.setIcon(this.fsBtn, "maximize-2");
      else this.fsBtn.textContent = "\u2922";
    }
    this.viewBtn = this.root.appendChild(doc.createElement("button"));
    this.viewBtn.setAttribute("type", "button");
    this.viewBtn.className = "ggt-view-btn";
    this.viewBtn.tabIndex = -1;
    this.viewBtn.setAttribute("aria-label", t("cardView"));
    if (this.host.setIcon) this.host.setIcon(this.viewBtn, "layout-grid");
    else this.viewBtn.textContent = "\u25A6";
    this.colHandle = this.handle("ggt-col-handle", t("colMenu"), "grip-horizontal");
    this.addButton("ggt-add-col", t("addCol"), () => this.apply(insertCol(this.table, colCount(this.table)), { r: this.sel?.r ?? 0, c: colCount(this.table) }));
    this.addButton("ggt-add-row", t("addRow"), () => this.apply(insertRow(this.table, rowCount(this.table)), { r: rowCount(this.table), c: this.sel?.c ?? 0 }));
    this.addButton("ggt-add-col-first", t("addColFirst"), () => this.apply(insertCol(this.table, 0), { r: this.sel?.r ?? 0, c: 0 }));
    this.addButton("ggt-add-row-first", t("addRowFirst"), () => {
      const at = headRows(this.table);
      this.apply(insertRow(this.table, at), { r: at, c: this.sel?.c ?? 0 });
    });
    let leaveTimer = 0;
    this.root.addEventListener("pointerenter", () => {
      window.clearTimeout(leaveTimer);
      this.root.classList.add("is-hot");
    });
    this.root.addEventListener("pointerleave", () => {
      window.clearTimeout(leaveTimer);
      leaveTimer = window.setTimeout(() => this.root.classList.remove("is-hot"), 400);
    });
    this.cleanups.push(() => window.clearTimeout(leaveTimer));
    this.root.classList.toggle("is-readonly", !!host.readonly);
    this.on(this.tableEl, "load", (ev) => {
      const img = ev.target;
      if (img.tagName === "IMG") this.syncImageSize(img);
    }, { capture: true });
    parent.appendChild(this.root);
    const box = host.secrets?.();
    if (box?.subscribe) this.cleanups.push(box.subscribe(() => this.refreshSecrets()));
    this.bind();
    this.bindCards();
    this.render();
    this.watchScroll();
  }
  // ---------- 对外 ----------
  /** 宿主那边的表变了（比如撤销、别处改了文件） */
  update(table) {
    this.fs?.twin.update(table);
    if (sameTable(table, this.table)) {
      this.table = table;
      return;
    }
    if (this.editing) {
      this.pending = table;
      return;
    }
    const prev = this.table;
    this.table = table;
    this.refilter(prev);
    this.render();
  }
  getTable() {
    return this.table;
  }
  /**
   * 全屏查看这张表（#26）：笔记上面盖一层变暗的底，中间一张大卡片（手机上铺满），里面另画一张，
   * 列宽不受笔记的行宽限制，宽表格能铺开看。里面照样能改（只读的还是只读），改动走同一个宿主写回；
   * Esc（没在编辑格子、没开菜单时）、右上角 ×、点卡片外面变暗的地方都能关
   */
  openFullscreen() {
    if (this.fs || this.inFullscreen || this.destroyed || !this.host.fullscreen) return;
    if (this.editing) this.commit();
    this.closePopover();
    const doc = this.root.ownerDocument;
    const layer = mountFullscreenLayer(doc);
    const card = layer.appendChild(doc.createElement("div"));
    card.className = "ggt-fs-card";
    const bar = card.appendChild(doc.createElement("div"));
    bar.className = "ggt-fs-bar";
    const title = bar.appendChild(doc.createElement("div"));
    title.className = "ggt-fs-title";
    title.textContent = this.host.docTitle?.() ?? "";
    const close = bar.appendChild(doc.createElement("button"));
    close.setAttribute("type", "button");
    close.className = "ggt-fs-close";
    close.setAttribute("aria-label", t("exitFullscreen"));
    if (this.host.setIcon) this.host.setIcon(close, "x");
    else close.textContent = "\xD7";
    const body = card.appendChild(doc.createElement("div"));
    body.className = "ggt-fs-body";
    const host = Object.create(this.host);
    host.fullscreen = void 0;
    host.onLeave = (where) => {
      if (where === "escape") this.closeFullscreen();
    };
    host.indentTable = void 0;
    host.canIndentTable = void 0;
    host.onDeleteTable = this.host.onDeleteTable ? () => {
      this.closeFullscreen();
      this.host.onDeleteTable?.();
    } : void 0;
    const twin = new _TableEditor(body, this.table, host);
    twin.inFullscreen = true;
    twin.root.classList.add("is-fs");
    layer.addEventListener("keydown", (ev) => {
      if (ev.key !== "Escape" || ev.defaultPrevented || ev.isComposing) return;
      ev.preventDefault();
      this.closeFullscreen();
    });
    layer.addEventListener("pointerdown", closeMenus, true);
    for (const type of ["keydown", "keyup", "keypress", "pointerdown", "mousedown", "click", "dblclick", "contextmenu", "paste", "copy", "cut"]) {
      layer.addEventListener(type, (ev) => ev.stopPropagation());
    }
    close.addEventListener("click", (ev) => {
      ev.preventDefault();
      this.closeFullscreen();
    });
    let downOut = false;
    layer.addEventListener("pointerdown", (ev) => {
      downOut = ev.target === layer;
    });
    layer.addEventListener("click", (ev) => {
      if (downOut && ev.target === layer) this.closeFullscreen();
      downOut = false;
    });
    this.fs = { layer, twin, cleanup: this.host.fullscreen?.(twin) ?? (() => {
    }) };
    layer.focus({ preventScroll: true });
  }
  /** 关掉全屏层（没开着就什么都不做） */
  closeFullscreen() {
    const fs = this.fs;
    if (!fs) return;
    this.fs = null;
    fs.cleanup();
    fs.twin.destroy();
    fs.layer.remove();
  }
  /** 全屏开着没有（给宿主、测试用） */
  isFullscreen() {
    return !!this.fs;
  }
  select(r, c) {
    this.revealRow(r);
    this.setSel({ r, c }, true);
  }
  /**
   * 选中整张表。armed：当成一块选中（标红），再按 Backspace / Delete 就删表，和 Notion 删块一样。
   * 不能删表、只读、卡片视图时不选，返回 false
   */
  selectWhole(armed) {
    if (this.host.readonly || this.cardMode() || this.shown) return false;
    const tb = this.table;
    const rows2 = this.shownRows();
    const cols = colCount(tb);
    if (!rows2 || !cols) return false;
    const vis = visibleCols(tb);
    const c0 = vis[0] ?? 0;
    this.setSel({ r: 0, c: c0 }, true);
    this.anchor = { r: 0, c: c0 };
    this.sel = { r: rows2 - 1, c: vis[vis.length - 1] ?? cols - 1 };
    this.lineSel = true;
    this.deleteArmed = armed && !!this.host.onDeleteTable;
    this.root.classList.toggle("is-delete-armed", this.deleteArmed);
    this.markSel();
    this.input.focus();
    return true;
  }
  /** 选区是不是整张表（折着时是画出来的那几行） */
  wholeSelected() {
    const r = this.rangeRect();
    const vis = visibleCols(this.table);
    return !!r && r.r1 === 0 && r.c1 <= (vis[0] ?? 0) && r.r2 >= this.shownRows() - 1 && r.c2 >= (vis[vis.length - 1] ?? colCount(this.table) - 1);
  }
  /** 折着的表：在这一张编辑器里先展开（不改文件），要去的那一行藏着的时候用（搜索跳过来、宿主要选某一格） */
  revealRow(r) {
    if (!this.folded() || r < headRows(this.table)) return;
    this.localUnfold = true;
    this.render();
  }
  /** 折叠着：注释里有 fold、没在这张编辑器里临时展开、表头下面真有行 */
  folded() {
    const tb = this.table;
    return tb.meta.fold === 1 && !this.localUnfold && rowCount(tb) > headRows(tb);
  }
  /** 画出来的行数：折着时只有表头 */
  shownRows() {
    return this.folded() || this.cardMode() ? headRows(this.table) : rowCount(this.table);
  }
  // ---------- 卡片视图（#33） ----------
  /** 现在按卡片显示：宿主认卡片、注释里是卡片（只读时可以在这里临时换） */
  cardMode() {
    if (!this.host.cards) return false;
    return (this.localView ?? (isCardView(this.table) ? "card" : "table")) === "card";
  }
  /** 切到卡片 / 表格：能改文件就写进注释；只读只在这一张编辑器里换 */
  setView(card) {
    if (card === this.cardMode()) return;
    if (this.editing) this.commit();
    this.closePopover();
    if (this.host.readonly) {
      this.localView = card === isCardView(this.table) ? null : card ? "card" : "table";
      this.render();
      return;
    }
    this.localView = null;
    this.sel = null;
    this.anchor = null;
    this.applyKeepRange(setCardView(this.table, card));
  }
  /** 画卡片：每个数据行一张，标题、封面、字段按 cardLayout；搜索着只画对上的行，折着只画一条「展开 N 张卡片」 */
  renderCards() {
    const doc = this.root.ownerDocument;
    const el = this.cardsEl;
    el.replaceChildren();
    const tb = this.table;
    const lay = cardLayout(tb);
    el.setCssProps({ "--ggt-card-min": `${cardWidth(tb)}px` });
    const tools = el.appendChild(doc.createElement("div"));
    tools.className = "ggt-card-tools";
    const tool = (icon, label, run, fallback) => {
      const b = tools.appendChild(doc.createElement("button"));
      b.type = "button";
      b.className = "ggt-card-tool";
      b.tabIndex = -1;
      b.setAttribute("aria-label", label);
      b.dataset.act = icon;
      if (this.host.setIcon) this.host.setIcon(b, icon);
      else b.textContent = fallback;
      b.addEventListener("pointerdown", (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
      });
      b.addEventListener("click", (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        run(b);
      });
    };
    tool("search", t("searchRows"), () => this.openFilter(), "\u2315");
    if (!this.host.readonly) tool("settings-2", t("cardSettings"), (b) => {
      const r = b.getBoundingClientRect();
      this.openMenu(this.cardMenu(), r.left, r.bottom + 4);
    }, "\u22EF");
    tool("table-2", t("tableView"), () => this.setView(false), "\u25A4");
    const grid = el.appendChild(doc.createElement("div"));
    grid.className = "ggt-card-grid";
    if (this.folded()) {
      const btn = el.appendChild(doc.createElement("button"));
      btn.type = "button";
      btn.className = "ggt-fold-btn ggt-card-unfold";
      btn.textContent = t("unfoldCards").replace("{n}", String(lay.rows.length));
      btn.addEventListener("click", (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        this.unfold();
      });
      return;
    }
    const ms = merges(tb);
    const value = (r, c, cls, parent) => {
      const m = ms.find((x) => r >= x.r1 && r <= x.r2 && c >= x.c1 && c <= x.c2);
      if (m && m.c1 !== c) return null;
      const md = m ? mergedText(tb, m) : tb.cells[r][c];
      if (!md.trim()) return null;
      const v = parent.appendChild(doc.createElement("div"));
      v.className = `ggt-content ggt-card-val ${cls}`;
      v.dataset.r = String(r);
      v.dataset.c = String(c);
      const ty = colTypeOf(tb, c);
      if (ty) v.dataset.ty = ty.t;
      this.fillCell(v, r, c, md);
      for (const box of Array.from(v.querySelectorAll("input[type=checkbox]"))) box.disabled = true;
      return v;
    };
    let shown2 = 0;
    for (const r of lay.rows) {
      if (this.shown && !this.shown.has(r)) continue;
      shown2++;
      const card = grid.appendChild(doc.createElement("div"));
      card.className = "ggt-card";
      card.dataset.r = String(r);
      if (lay.cover >= 0) {
        const cover = card.appendChild(doc.createElement("div"));
        cover.className = "ggt-card-cover";
        if (!value(r, lay.cover, "ggt-card-cover-img", cover)) cover.classList.add("is-empty");
      }
      const body = card.appendChild(doc.createElement("div"));
      body.className = "ggt-card-body";
      const title = body.appendChild(doc.createElement("div"));
      title.className = "ggt-card-title";
      if (lay.title < 0 || !value(r, lay.title, "", title)) {
        title.classList.add("is-untitled");
        title.textContent = t("cardUntitled");
      }
      for (const c of lay.fields) {
        const f = doc.createElement("div");
        f.className = "ggt-card-field";
        const label = f.appendChild(doc.createElement("div"));
        label.className = "ggt-card-label";
        label.textContent = lay.labels[c] || colName(c);
        if (value(r, c, "", f)) body.appendChild(f);
      }
    }
    if (!shown2) {
      const empty = grid.appendChild(doc.createElement("div"));
      empty.className = "ggt-card-none";
      empty.textContent = t("cardEmpty");
    }
  }
  /** 卡片设置菜单：显示哪些列、封面、宽度 */
  cardMenu() {
    const tb = this.table;
    const lay = cardLayout(tb);
    const keep = (next) => this.applyKeepRange(next);
    const cols = colCount(tb);
    const label = (c) => lay.labels[c] || colName(c);
    const fields = [];
    for (let c = 0; c < cols; c++) {
      if (c === lay.cover) continue;
      const merged = lay.merged.has(c);
      const on = c === lay.title || lay.fields.includes(c);
      fields.push({
        title: label(c) + (c === lay.title ? t("cardTitleCol") : ""),
        checked: on && !merged,
        disabled: merged,
        why: t("cardMergedCol"),
        run: () => keep(setCardField(this.table, c, !on))
      });
    }
    const auto = autoCover({ ...tb, meta: { ...tb.meta, cv: tb.meta.cv?.map((x) => x === 2 ? null : x) } });
    const explicit = tb.meta.cv?.findIndex((x) => x === 2) ?? -1;
    const covers = [
      { title: t("cardCoverAuto"), checked: explicit < 0 && lay.cover >= 0, run: () => keep(setCardCover(this.table, "auto")) },
      { title: t("cardCoverNone"), checked: lay.cover < 0, run: () => keep(setCardCover(this.table, "none")) }
    ];
    for (let c = 0; c < cols; c++) {
      if (lay.merged.has(c) || c === auto) continue;
      if (!lay.rows.some((r) => hasImage(tb.cells[r][c]))) continue;
      covers.push({ title: label(c), checked: explicit === c, run: () => keep(setCardCover(this.table, c)) });
    }
    const w = cardWidth(tb);
    return [
      { title: t("cardFields") },
      ...fields,
      { separator: true },
      { title: t("cardCover") },
      ...covers,
      { separator: true },
      ...CARD_WIDTHS.map((x, i) => ({
        chipText: String(x),
        rowLabel: i === 0 ? t("cardWidth") : void 0,
        title: t("cardWidthN").replace("{n}", String(x)),
        checked: w === x,
        run: () => keep(setCardWidth(this.table, x))
      })),
      { chipText: "\u2026", chipGap: true, title: t("cardWidthCustom"), checked: !CARD_WIDTHS.includes(w), run: () => this.openCardWidthBox() },
      { separator: true },
      { title: t("tableView"), icon: "table-2", run: () => this.setView(false) }
    ];
  }
  /** 自己填卡片最小宽度 */
  openCardWidthBox() {
    if (this.host.readonly) return;
    this.closePopover();
    const doc = this.root.ownerDocument;
    const el = (parent, tag, cls, text) => {
      const e = parent.appendChild(doc.createElement(tag));
      e.className = cls;
      if (text !== void 0) e.textContent = text;
      return e;
    };
    const pop = doc.body.appendChild(doc.createElement("div"));
    pop.className = "ggt-menu ggt-fx ggt-width-box ggt-card-width-box";
    el(pop, "div", "ggt-fx-title", t("cardWidthTitle"));
    const input = el(pop, "input", "ggt-fx-input");
    input.type = "number";
    input.min = String(CARD_MIN_W);
    input.max = String(CARD_MAX_W);
    input.step = "1";
    input.inputMode = "numeric";
    input.value = String(cardWidth(this.table));
    el(pop, "div", "ggt-fx-hint", t("cardWidthHint"));
    const actions = el(pop, "div", "ggt-fx-actions");
    const cancel = el(actions, "button", "ggt-fx-cancel", t("fxCancel"));
    cancel.type = "button";
    const ok = el(actions, "button", "ggt-fx-ok mod-cta", t("fxOk"));
    ok.type = "button";
    const value = () => {
      const v = Number(input.value.trim().replace(/[０-９]/g, (d) => String.fromCharCode(d.charCodeAt(0) - 65248)));
      return Number.isFinite(v) && v >= CARD_MIN_W && v <= CARD_MAX_W ? Math.round(v) : null;
    };
    const confirm = () => {
      const w = value();
      if (w === null) return;
      this.closePopover();
      this.applyKeepRange(setCardWidth(this.table, w));
    };
    cancel.addEventListener("click", () => this.closePopover());
    ok.addEventListener("click", confirm);
    input.addEventListener("input", () => ok.disabled = value() === null);
    pop.addEventListener("keydown", (ev) => {
      if (ev.isComposing) return;
      if (ev.key === "Escape") {
        ev.preventDefault();
        this.closePopover();
      } else if (ev.key === "Enter" && ev.target === input) {
        ev.preventDefault();
        confirm();
      } else return;
      ev.stopPropagation();
    });
    const ar = (this.cardsEl.querySelector(".ggt-card-tools") ?? this.root).getBoundingClientRect();
    const vw = doc.documentElement.clientWidth;
    const vh = doc.documentElement.clientHeight;
    const pr = pop.getBoundingClientRect();
    pop.style.left = `${Math.max(8, Math.min(ar.right - pr.width, vw - pr.width - 8))}px`;
    pop.style.top = `${ar.bottom + 4 + pr.height > vh - 8 ? Math.max(8, ar.top - 4 - pr.height) : ar.bottom + 4}px`;
    this.popover = pop;
    input.focus();
    input.select();
  }
  /** 点「展开 N 行」：能改文件就去掉注释里的 fold；只读（阅读视图）只在这里展开，不改文件 */
  unfold() {
    if (this.host.readonly) {
      this.localUnfold = true;
      this.render();
      return;
    }
    this.applyKeepRange(setFolded(this.table, false));
  }
  /**
   * 正在编辑的这一格按输入框里现在的文字算出来的表，不结束编辑；没在编辑或没改返回 null。
   * 宿主自动保存前用（脑图视图存盘前要带上正在输入的文字）
   */
  draft() {
    if (!this.editing || !this.sel) return null;
    const edited = editCell(this.table, this.sel.r, this.sel.c, this.finishedText(this.sel));
    return edited === this.table ? null : normalize(edited);
  }
  /** 结束编辑并把输入的内容交给宿主（宿主关掉、换文档、切只读之前调） */
  flush() {
    if (this.editing) this.commit();
  }
  isEditing() {
    return this.editing;
  }
  hasSelection() {
    return !this.destroyed && !!this.sel && this.root.isConnected;
  }
  /** 是否支持导出 CSV（未销毁、已挂载且宿主提供了 exportCsv） */
  canExportCsv() {
    return !this.destroyed && this.root.isConnected && !!this.host.exportCsv;
  }
  /** 导出整张表为 CSV：编辑中的格子先提交；宿主未提供钩子返回 false */
  exportCsv() {
    if (!this.canExportCsv()) return false;
    if (this.editing) this.commit();
    void this.host.exportCsv?.(tableToCSV(this.table, true));
    return true;
  }
  /** 命令：作用在选中的格子（或选区）上。做不了返回 false */
  runCommand(id) {
    if (id === "export-csv") return this.exportCsv();
    const p = this.sel;
    if (!p || this.host.readonly) return false;
    if (this.editing) this.commit();
    const tb = this.table;
    const r = this.rangeRect() ?? { r1: p.r, c1: p.c, r2: p.r, c2: p.c };
    const rows2 = r.r2 - r.r1 + 1;
    const vcols = this.rangeVisCols(r);
    const cols = Math.max(1, vcols.length);
    switch (id) {
      case "search-rows":
        this.openFilter();
        return true;
      case "insert-row-above":
        if (r.r1 < firstMovable(tb)) return false;
        this.apply(insertRows(tb, r.r1, rows2), { r: r.r1, c: p.c });
        return true;
      case "insert-row-below":
        this.apply(insertRows(tb, r.r2 + 1, rows2), { r: r.r2 + 1, c: p.c });
        return true;
      // 命令名里的左右是屏幕上的方向：从右到左的表格里左边是后面（#23）
      case "insert-col-left":
      case "insert-col-right":
        if (id === "insert-col-left" !== this.syncDir()) this.apply(insertCols(tb, r.c1, cols), { r: p.r, c: r.c1 });
        else this.apply(insertCols(tb, r.c2 + 1, cols), { r: p.r, c: r.c2 + 1 });
        return true;
      case "duplicate-row":
        if (p.r < firstMovable(tb)) return false;
        this.apply(duplicateRow(tb, p.r), { r: p.r + 1, c: p.c });
        return true;
      case "duplicate-col":
        this.apply(duplicateCol(tb, p.c), { r: p.r, c: p.c + 1 });
        return true;
      case "delete-row": {
        if (rows2 === 1 && r.r1 === 0) {
          const n2 = deleteRow(tb, 0);
          if (n2 === tb) return false;
          this.apply(n2, { r: 0, c: p.c });
          return true;
        }
        if (r.r1 < firstMovable(tb) || rowCount(tb) - rows2 < 2) return false;
        if (deleteRow(tb, r.r2) === tb) return false;
        let n = tb;
        for (let i = r.r2; i >= r.r1; i--) n = deleteRow(n, i);
        this.apply(n, { r: Math.min(r.r1, rowCount(n) - 1), c: p.c });
        return true;
      }
      case "delete-col": {
        if (visibleCols(tb).length - vcols.length < 1) return false;
        let n = tb;
        for (const i of vcols.slice().reverse()) n = deleteCol(n, i);
        this.apply(n, { r: p.r, c: Math.min(r.c1, colCount(n) - 1) });
        return true;
      }
      case "sort-asc":
      case "sort-desc":
        if (!canSortRows(tb)) return false;
        this.apply(sortRows(tb, p.c, id === "sort-desc", this.hasTotalRow(), this.dateParser()), p);
        return true;
      case "merge-cells":
        if (!this.isMulti()) return false;
        this.apply(mergeCells(tb, r), { r: r.r1, c: r.c1 });
        return true;
      case "unmerge-cells":
        if (!mergeAt(tb, p.r, p.c)) return false;
        this.apply(unmergeAt(tb, p.r, p.c), p);
        return true;
      case "clear-cells":
        this.applyKeepRange(clearCells(tb, this.rangeCells()));
        return true;
      case "align-left":
      case "align-center":
      case "align-right": {
        const a = id.slice(6);
        let n = tb;
        for (const c of vcols) n = setAlign(n, c, a);
        this.applyKeepRange(n);
        return true;
      }
      case "select-row":
        this.anchor = { r: p.r, c: visibleCols(tb)[0] ?? 0 };
        this.sel = { r: p.r, c: visibleCols(tb).pop() ?? colCount(tb) - 1 };
        this.lineSel = true;
        this.markSel();
        return true;
      case "select-col":
        this.anchor = { r: 0, c: p.c };
        this.sel = { r: rowCount(tb) - 1, c: p.c };
        this.lineSel = true;
        this.markSel();
        return true;
      case "toggle-checkbox": {
        const v = tb.cells[p.r][p.c];
        this.apply(setCell(tb, p.r, p.c, CHECK_RE.test(v) ? v.replace(CHECK_RE, "").trimStart() : `[ ] ${v}`.trimEnd()), p);
        return true;
      }
    }
    return false;
  }
  /**
   * 搜索跳到表格里（在文件中查找、全局搜索点进来）：第 r 行第 c 列格子里第 k 处 text 标出来、滚进视野（#15）。
   * 和 Obsidian 标当前这一处一样，在那几个字外面画一圈强调色的框（盖在格子底色、==高亮== 上面，不会被它们盖住）；
   * 不改格子的内容。找不到这段字（格式把字拆开了）就给整格画框
   */
  showMatch(r, c, text, k) {
    this.revealRow(r);
    const el = this.grid[r]?.[c];
    if (!el) return;
    clearSearchMark();
    el.scrollIntoView({ block: "center", inline: "nearest" });
    const content = el.querySelector(".ggt-content");
    const range = content && text ? findTextRange(content, text, k) : null;
    this.root.ownerDocument.addEventListener("pointerdown", clearSearchMark, { once: true, capture: true });
    const rects = range ? Array.from(range.getClientRects()).filter((b) => b.width > 0 && b.height > 0) : [];
    if (rects.length) {
      const k2 = this.scale();
      const box = el.getBoundingClientRect();
      const layer = el.createDiv({ cls: "ggt-search-mark" });
      for (const b of rects) {
        layer.createDiv().setCssProps({
          left: `${(b.left - box.left) / k2 - el.clientLeft}px`,
          top: `${(b.top - box.top) / k2 - el.clientTop}px`,
          width: `${b.width / k2}px`,
          height: `${b.height / k2}px`
        });
      }
      searchMarkLayer = layer;
      return;
    }
    el.classList.add("is-search-hit");
    searchMarkCell = el;
  }
  destroy() {
    this.touchCancel?.();
    this.closeFullscreen();
    this.hideFormatBar();
    this.hideMobileBar();
    if (lastActive === this) lastActive = null;
    this.destroyed = true;
    this.hbar?.remove();
    this.hbar = null;
    this.closePopover();
    this.closeSuggest();
    for (const f of this.cleanups) f();
    this.root.remove();
  }
  // ---------- 表头吸顶、横向滚动阴影 ----------
  /** 往上找会滚动的容器（编辑器、阅读视图），表头在表格滚出它顶端时贴着顶端 */
  watchScroll() {
    const doc = this.root.ownerDocument;
    const win = doc.defaultView ?? window;
    const update = () => {
      if (this.destroyed) return;
      this.findOuter?.();
      const nativeStickyHeader = supportsStickyTableHead(doc);
      const sc = this.scroller;
      this.syncDir();
      const offset = this.leftOffset(sc);
      const canLeft = offset > 1;
      const canRight = offset + sc.clientWidth < sc.scrollWidth - 1;
      const bar = Math.max(0, sc.offsetHeight - sc.clientHeight);
      const stick = this.measureStick(nativeStickyHeader);
      this.placeHBar();
      const early = stick.kind === "js" && stick.shift !== this.headShift;
      if (early) this.applyStick(stick);
      if (!this.laidOut) {
        this.laidOut = true;
        this.placeSelOverlays();
      } else {
        this.placeHandles();
        if (this.resizeBar.classList.contains("is-touch")) this.placeTouchResize();
        if (this.rowResizeBar.classList.contains("is-touch")) this.placeTouchRowResize();
      }
      this.placeImgHandle();
      if (this.root.classList.contains("is-freeze") && this.crossBands.some((b) => b.classList.contains("is-shown"))) this.markCross();
      this.root.classList.toggle("can-left", canLeft);
      this.root.classList.toggle("can-right", canRight);
      if (!early) this.applyStick(stick);
      if (bar !== this.scrollbarH) {
        this.scrollbarH = bar;
        this.root.style.setProperty("--ggt-sb", `${bar}px`);
      }
    };
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = win.requestAnimationFrame(() => {
        raf = 0;
        update();
      });
    };
    this.cleanups.push(() => {
      if (raf) {
        win.cancelAnimationFrame(raf);
        raf = 0;
      }
    });
    const onScrollEv = () => {
      this.hideHandlesForScroll();
      onScroll();
    };
    this.on(this.scroller, "scroll", onScrollEv, { passive: true });
    const ro2 = new win.ResizeObserver(onScroll);
    const metricsOf = (el) => ({
      scrollHeight: el.scrollHeight,
      clientHeight: el.clientHeight,
      scrollWidth: el.scrollWidth,
      clientWidth: el.clientWidth,
      primary: el.classList.contains("cm-scroller") || el.classList.contains("markdown-preview-view") || el.classList.contains("ggt-fs-body")
    });
    const findOuter = () => {
      if (this.outer && this.outer.isConnected && this.outer.contains(this.root) && !shouldRebindOuter(metricsOf(this.outer))) return true;
      if (!this.root.isConnected) return false;
      const els = [];
      const metrics = [];
      for (let el2 = this.root.parentElement; el2; el2 = el2.parentElement) {
        const oy = win.getComputedStyle(el2).overflowY;
        if (oy !== "auto" && oy !== "scroll" || el2.classList.contains("el-table")) continue;
        els.push(el2);
        metrics.push(metricsOf(el2));
      }
      const idx = pickOuterScroller(metrics);
      const el = idx >= 0 ? els[idx] : null;
      if (!el) return false;
      if (el === this.outer) return true;
      this.outerCleanup?.();
      this.outerCleanup = null;
      this.outer = el;
      this.stickKey = "";
      this.stickyTopVal = null;
      this.sdSettled = false;
      const vh = el.closest(".workspace-leaf-content")?.querySelector(":scope > .view-header") ?? null;
      this.viewHeader = vh;
      let vhMo = null;
      const onVhTransition = () => onScroll();
      const watchingVh = !!(vh && doc.body?.classList.contains("is-mobile"));
      if (watchingVh && vh) {
        vh.addEventListener("transitionend", onVhTransition);
        vh.addEventListener("transitioncancel", onVhTransition);
        ro2.observe(vh);
        vhMo = new win.MutationObserver(onScroll);
        vhMo.observe(vh, { attributes: true, attributeFilter: ["class", "style"] });
      }
      this.scrollDriven = canUseScrollDriven({
        mobile: !!doc.body?.classList.contains("is-mobile"),
        reducedMotion: !!win.matchMedia?.("(prefers-reduced-motion: reduce)").matches,
        supportsAnimTimeline: !!win.CSS?.supports?.("animation-timeline: --ggt-y"),
        supportsScrollTimeline: !!win.CSS?.supports?.("scroll-timeline: --ggt-y block"),
        supportsAnimRangePx: !!win.CSS?.supports?.("animation-range: 10px 100px")
      });
      if (this.scrollDriven) el.classList.add("ggt-y-host");
      el.addEventListener("scroll", onScrollEv, { passive: true });
      this.outerCleanup = () => {
        el.removeEventListener("scroll", onScrollEv);
        if (watchingVh && vh) {
          vh.removeEventListener("transitionend", onVhTransition);
          vh.removeEventListener("transitioncancel", onVhTransition);
          ro2.unobserve(vh);
          vhMo?.disconnect();
        }
        if (this.viewHeader === vh) this.viewHeader = null;
      };
      return true;
    };
    this.findOuter = findOuter;
    this.cleanups.push(() => {
      this.outerCleanup?.();
      this.outerCleanup = null;
      if (this.sdCheckRaf) {
        win.cancelAnimationFrame(this.sdCheckRaf);
        this.sdCheckRaf = 0;
      }
    });
    if (doc.body?.classList.contains("is-mobile")) {
      const mo2 = new win.MutationObserver(onScroll);
      mo2.observe(doc.body, { attributes: true, attributeFilter: ["class", "style"] });
      mo2.observe(doc.documentElement, { attributes: true, attributeFilter: ["style"] });
      this.cleanups.push(() => mo2.disconnect());
      win.addEventListener("resize", onScroll);
      this.cleanups.push(() => win.removeEventListener("resize", onScroll));
      const vv = win.visualViewport;
      if (vv) {
        vv.addEventListener("resize", onScroll);
        this.cleanups.push(() => vv.removeEventListener("resize", onScroll));
      }
    }
    win.requestAnimationFrame(() => {
      findOuter();
      update();
    });
    let parentW = -1;
    const onParent = (w) => {
      if (w === parentW) return;
      parentW = w;
      if (!this.resize) this.fitCols();
      onScroll();
    };
    ro2.observe(this.scroller);
    const tro = new win.ResizeObserver(() => this.placeFrozen());
    tro.observe(this.tableEl);
    this.cleanups.push(() => tro.disconnect());
    const pro = new win.ResizeObserver((entries) => {
      const w = entries[entries.length - 1]?.contentRect.width ?? 0;
      win.requestAnimationFrame(() => onParent(w));
    });
    if (this.root.parentElement) pro.observe(this.root.parentElement);
    this.cleanups.push(() => pro.disconnect());
    this.cleanups.push(() => ro2.disconnect());
  }
  /**
   * 又长又宽的表格：横向滚动条在表格最底下，得先翻到底才拖得到（B 站 bili_70604431418）。
   * 表格比页面宽、底边在可视区下面、上面还有一截露在可视区里时，在可视区底边浮出一条横向滚动条，和表格一起左右滚；
   * 表格的底边滚进来了就收起，用表格自己那条。被缩放的脑图画布里、触屏上不出（触屏直接左右划）
   */
  placeHBar() {
    const sc = this.scroller;
    const outer = this.outer;
    const win = this.root.ownerDocument.defaultView ?? window;
    const hide = () => this.hbar?.classList.remove("is-shown");
    if (!outer || !this.root.isConnected || sc.scrollWidth <= sc.clientWidth + 1 || Math.abs(this.scale() - 1) > 0.01 || win.matchMedia?.("(pointer: coarse)").matches) return hide();
    const o = outer.getBoundingClientRect();
    const r = sc.getBoundingClientRect();
    const bottom = Math.min(o.bottom, win.innerHeight);
    if (r.width === 0 || r.bottom <= bottom || r.top > bottom - 60) return hide();
    const left = Math.max(r.left, o.left);
    const right = Math.min(r.right, o.right);
    if (right - left < 40) return hide();
    let bar = this.hbar;
    if (!bar) {
      const doc = this.root.ownerDocument;
      bar = doc.body.appendChild(doc.createElement("div"));
      bar.className = "ggt-hbar";
      bar.appendChild(doc.createElement("div")).className = "ggt-hbar-inner";
      bar.addEventListener(
        "scroll",
        () => {
          if (this.hbarSync) {
            this.hbarSync = false;
            return;
          }
          const b = bar;
          this.setLeftOffset(sc, b.scrollLeft / Math.max(1, b.scrollWidth - b.clientWidth) * (sc.scrollWidth - sc.clientWidth));
        },
        { passive: true }
      );
      this.hbar = bar;
    }
    const inner2 = bar.firstElementChild;
    const w = right - left;
    inner2.style.width = `${Math.round(sc.scrollWidth / sc.clientWidth * w)}px`;
    bar.classList.add("is-shown");
    bar.style.left = `${Math.round(left)}px`;
    bar.style.width = `${Math.round(w)}px`;
    const status = this.root.ownerDocument.querySelector(".status-bar");
    let statusRect = null;
    if (status) {
      const rect = status.getBoundingClientRect();
      const style = win.getComputedStyle(status);
      if (style.display !== "none" && style.visibility !== "hidden" && rect.width > 0 && rect.height > 0) statusRect = rect;
    }
    bar.style.top = `${Math.round(hbarBottom(left, right, bottom, bar.offsetHeight, statusRect) - bar.offsetHeight)}px`;
    const target = this.leftOffset(sc) / Math.max(1, sc.scrollWidth - sc.clientWidth) * Math.max(0, bar.scrollWidth - bar.clientWidth);
    if (Math.abs(bar.scrollLeft - target) > 1) {
      this.hbarSync = true;
      bar.scrollLeft = target;
    }
  }
  /** 移动端滚动容器顶边伸入状态栏安全区或悬浮导航区域时，计算表头需要往下让出的距离 */
  stickyInset(outerRect) {
    const doc = this.root.ownerDocument;
    if (!doc.body?.classList.contains("is-mobile")) return 0;
    const win = doc.defaultView ?? window;
    const raw = win.getComputedStyle(doc.body).getPropertyValue("--safe-area-inset-top").trim() || win.getComputedStyle(doc.documentElement).getPropertyValue("--safe-area-inset-top").trim();
    let overlayBottom = 0;
    if (!this.viewHeader?.isConnected && this.outer) {
      this.viewHeader = this.outer.closest(".workspace-leaf-content")?.querySelector(":scope > .view-header") ?? null;
    }
    const vh = this.viewHeader;
    if (vh && !doc.body.classList.contains("is-hidden-nav")) {
      const cs = win.getComputedStyle(vh);
      if (cs.display !== "none" && cs.visibility !== "hidden" && (cs.position === "fixed" || cs.position === "absolute" || cs.position === "sticky")) {
        const controls = [];
        for (const child of Array.from(
          vh.querySelectorAll(":scope > .view-header-left, :scope > .view-actions, :scope > .view-header-title-container")
        )) {
          const childCS = win.getComputedStyle(child);
          if (childCS.display === "none" || childCS.visibility === "hidden") continue;
          controls.push(child.getBoundingClientRect());
        }
        overlayBottom = floatingHeaderBottom({
          mobile: true,
          hiddenNav: false,
          outer: outerRect,
          header: {
            rect: vh.getBoundingClientRect(),
            position: cs.position,
            display: cs.display,
            visibility: cs.visibility,
            opacity: parseFloat(cs.opacity),
            translateY: parseTranslateY(cs.transform),
            controls
          },
          extraGap: doc.body.classList.contains("is-floating-nav") ? FLOATING_NAV_GAP : 0
        });
      }
    }
    return stickyTopInset(true, outerRect.top, outerRect.height, parseFloat(raw), overlayBottom);
  }
  /**
   * 编辑器被整体缩放了多少（脑图画布用 transform: scale 缩放，getBoundingClientRect 量到的是屏幕像素）。
   * 屏幕上量出来的距离要除以它，才是写进 style 的 CSS 像素
   */
  scale() {
    const w = this.root.offsetWidth;
    if (!w) return 1;
    const k = this.root.getBoundingClientRect().width / w;
    return k > 0 && Number.isFinite(k) ? k : 1;
  }
  stickHeader() {
    const nativeStickyHeader = supportsStickyTableHead(this.root.ownerDocument);
    this.applyStick(this.measureStick(nativeStickyHeader));
  }
  /**
   * 表头吸顶要的位置，只读不改（update 里先量完再统一改，免得大表格反复重排）。
   * 还没找到外面的滚动区（刚建好）时什么都不用量：表头不挪
   */
  measureStick(nativeStickyHeader) {
    const head = this.tableEl.tHead;
    if (!head || !(this.host.stickyHeader?.() ?? PIN_DEFAULTS.stickyHeader)) return { kind: "none" };
    const outer = this.outer;
    if (!outer) return { kind: "js", shift: 0, stuck: false };
    const outerRect = outer.getBoundingClientRect();
    const topInset = this.stickyInset(outerRect);
    const top = outerRect.top + topInset;
    const t2 = this.tableEl.getBoundingClientRect();
    const h = head.getBoundingClientRect().height;
    let offset = 0;
    if (t2.top < top && t2.bottom - h > top) offset = Math.min(top - t2.top, t2.height - h * 2);
    const stuck = offset > 0;
    const k = this.scale();
    const unscaled = Math.abs(k - 1) < 0.01;
    if (unscaled && nativeStickyHeader && this.canStickNatively(outer)) {
      const pad2 = parseFloat((outer.ownerDocument.defaultView ?? window).getComputedStyle(outer).paddingTop) || 0;
      return { kind: "native", stuck, stickyTop: Math.round((topInset - pad2) * 100) / 100 };
    }
    if (this.scrollDriven && unscaled) {
      const len = Math.round(t2.height - head.offsetHeight * 2);
      const a = Math.round(outer.scrollTop + t2.top - top - outer.clientTop);
      const dpr = (this.root.ownerDocument.defaultView ?? window).devicePixelRatio || 1;
      const key = `${a}|${len}|${dpr}`;
      if (stuck && len > 0 && this.sdSettled && key === this.stickKey && this.root.classList.contains("is-sd")) {
        const cell = head.querySelector(".ggt-cell");
        const actualShift = cell ? cell.getBoundingClientRect().top - t2.top : offset;
        if (isScrollDrivenBroken(offset, actualShift)) {
          this.scrollDriven = false;
          this.sdSettled = false;
          return { kind: "js", stuck, shift: Math.round(offset / k) };
        }
      }
      return { kind: "sd", stuck, len, a, dpr };
    }
    return { kind: "js", stuck, shift: stuck ? Math.round(offset / k) : 0 };
  }
  applyStick(s) {
    const head = this.tableEl.tHead;
    if (s.kind === "none" || !head) {
      this.sdSettled = false;
      this.root.classList.remove("is-stuck", "is-native-stick", "is-sd");
      if (head) this.moveHead(head, 0);
      return;
    }
    this.root.classList.toggle("is-stuck", s.stuck);
    this.root.classList.toggle("is-native-stick", s.kind === "native");
    if (s.kind === "native") {
      this.sdSettled = false;
      this.root.classList.remove("is-sd");
      if (s.stickyTop !== this.stickyTopVal) {
        this.stickyTopVal = s.stickyTop;
        this.root.style.setProperty("--ggt-sticky-top", `${s.stickyTop}px`);
      }
      this.moveHead(head, 0);
      return;
    }
    if (s.kind === "sd") {
      this.stickRange(s.a, s.len, s.dpr, s.stuck);
      this.moveHead(head, 0);
      return;
    }
    this.sdSettled = false;
    this.root.classList.remove("is-sd");
    this.moveHead(head, s.shift);
  }
  moveHead(head, y) {
    if (y === this.headShift && !head.hasAttribute("style")) return;
    this.headShift = y;
    head.removeAttribute("style");
    for (const cell of Array.from(head.querySelectorAll(".ggt-cell"))) {
      if (y) cell.setCssProps({ transform: `translateY(${y}px)` });
      else cell.style.removeProperty("transform");
    }
  }
  /**
   * 能不能用原生吸顶：表格不用横向滚动，而且表格到外面滚动区之间没有别的会滚动、会裁切的容器
   * （阅读视图里 Obsidian 给表格套的 .el-table 是 overflow-x: auto，原生吸顶会贴到它上面去）
   */
  canStickNatively(outer) {
    const sc = this.scroller;
    if (sc.scrollWidth > sc.clientWidth + 1) return false;
    const win = this.root.ownerDocument.defaultView ?? window;
    for (let el = this.root.parentElement; el && el !== outer; el = el.parentElement) {
      const cs = win.getComputedStyle(el);
      if (cs.overflowX !== "visible" || cs.overflowY !== "visible") return false;
    }
    return true;
  }
  /**
   * 滚动驱动的吸顶：外面容器滚到「表格顶端碰到容器顶端」(a) 时表头开始跟着往下挪，挪到「表格只剩两行表头高」为止。
   * a 和长度不随滚动变，只在布局变了时更新；滚动过程中表头位置全由浏览器算
   */
  stickRange(a, len, dpr, stuck) {
    if (len <= 0) {
      this.root.classList.remove("is-sd");
      this.sdSettled = false;
      return;
    }
    const wasActive = this.root.classList.contains("is-sd");
    const key = `${a}|${len}|${dpr}`;
    const changed = key !== this.stickKey;
    if (changed) {
      this.stickKey = key;
      const half = 0.5 / dpr;
      this.root.style.setProperty("--ggt-stick-a", `${a - half}px`);
      this.root.style.setProperty("--ggt-stick-b", `${a + len - half}px`);
      this.root.style.setProperty("--ggt-stick-len", `${len}px`);
      this.root.style.setProperty("--ggt-stick-steps", String(Math.max(1, Math.round(len * dpr))));
    }
    this.root.classList.add("is-sd");
    if (changed || !wasActive) {
      this.sdSettled = false;
      const win = this.root.ownerDocument.defaultView ?? window;
      if (this.sdCheckRaf) win.cancelAnimationFrame(this.sdCheckRaf);
      this.sdCheckRaf = win.requestAnimationFrame(() => {
        this.sdCheckRaf = 0;
        if (this.destroyed || !this.root.isConnected || !this.root.classList.contains("is-sd") || this.stickKey !== key) return;
        this.sdSettled = true;
        if (stuck) this.stickHeader();
      });
    }
  }
  /** 这张表现在有没有斑马纹：自己设了就用自己的，否则看设置（宿主给的 data-def-zebra） */
  zebraOn() {
    const z = this.table.meta.zebra;
    return z !== void 0 ? z === 1 : this.root.dataset.defZebra === "1";
  }
  /** 样式、行距：这张表自己定了就用它的，否则用宿主给的默认（data-def-*） */
  applyLook() {
    const d = this.root.dataset;
    d.preset = this.table.meta.style ?? d.defPreset ?? "default";
    d.density = this.table.meta.density ?? d.defDensity ?? "comfortable";
    d.zebra = this.zebraOn() ? "1" : "0";
    this.root.classList.toggle("is-full", d.defFull === "1" && !this.table.meta.w?.some((x) => x != null));
    this.root.classList.toggle("is-strict", d.defStrict === "1");
    const fs = this.table.meta.fs ?? this.defFontSize();
    if (fs !== 1) this.root.setCssProps({ "--ggt-fs": String(fs) });
    else this.root.style.removeProperty("--ggt-fs");
  }
  /** 设置里的默认文字大小（宿主写在 data-def-fs；没给就是正常） */
  defFontSize() {
    const v = Number(this.root.dataset.defFs);
    return fontSizeOk(v) ? v : 1;
  }
  /** 设置里的默认对齐（宿主写在 data-def-align；没写对齐的列按它显示） */
  defAlign() {
    const v = this.root.dataset.defAlign;
    return v === "center" || v === "right" ? v : "left";
  }
  // ---------- 渲染 ----------
  /** 看表格实际的文字方向（不读 Obsidian 的设置：整篇、某一段改了方向也算） */
  syncDir() {
    const rtl = this.root.isConnected && (this.root.ownerDocument.defaultView ?? window).getComputedStyle(this.root).direction === "rtl";
    if (rtl !== this.rtl) {
      this.rtl = rtl;
      this.root.classList.toggle("is-rtl", rtl);
    }
    return rtl;
  }
  /** 横向滚动位置换成「离最左边多远」：从右到左时浏览器的 scrollLeft 是 0（最右）到负数 */
  leftOffset(sc) {
    return this.rtl ? sc.scrollWidth - sc.clientWidth + sc.scrollLeft : sc.scrollLeft;
  }
  setLeftOffset(sc, v) {
    sc.scrollLeft = this.rtl ? v - (sc.scrollWidth - sc.clientWidth) : v;
  }
  freezeCount() {
    return effectiveFrozenCols(this.table, this.host.freezeFirstCol?.() ?? PIN_DEFAULTS.freezeFirstCol, this.cardMode());
  }
  render() {
    this.syncDir();
    const doc = this.root.ownerDocument;
    const hadFocus = this.input.hasFocus();
    const tb = this.table;
    const all = rowCount(tb);
    const folded = this.folded();
    const rows2 = this.shownRows();
    const cols = colCount(tb);
    if (this.sel) this.sel = this.canon({ r: Math.min(this.sel.r, rows2 - 1), c: Math.min(this.sel.c, cols - 1) });
    if (this.sel && !this.shownAt(this.sel.r, this.sel.c)) this.sel = this.canon({ r: this.sel.r, c: this.landCol(this.sel.r, this.sel.c) });
    if (this.anchor && !this.shownAt(this.anchor.r, this.anchor.c)) this.anchor = null;
    if (this.anchor) this.anchor = { r: Math.min(this.anchor.r, rows2 - 1), c: Math.min(this.anchor.c, cols - 1) };
    this.root.classList.toggle("is-folded", folded);
    this.root.classList.toggle("is-filtering", !!this.shown);
    const cards = this.cardMode();
    this.root.classList.toggle("is-cards", cards);
    this.root.classList.toggle("can-cards", !cards && !!this.host.cards && !!this.host.readonly && isCardView(tb));
    if (cards) {
      this.sel = null;
      this.anchor = null;
    }
    const ms = merges(tb);
    this.applyLook();
    this.tableEl.replaceChildren();
    this.grid = Array.from({ length: all }, () => new Array(cols));
    this.marked = [];
    this.crossed = [];
    const colgroup = this.tableEl.appendChild(doc.createElement("colgroup"));
    const hid = cards ? /* @__PURE__ */ new Set() : this.hiddenSet();
    const ws = Array.from({ length: cols }, (_, c) => hid.has(c) ? 0 : widthOf(tb, c) ?? 0);
    const set = ws.filter((w) => w > 0);
    const avg = set.length ? set.reduce((a, b) => a + b, 0) / set.length : 0;
    const total = ws.reduce((a, w, c) => hid.has(c) ? a : a + (w || avg), 0);
    if (set.length) this.tableEl.setCssProps({ "--ggt-total": `${Math.ceil(total)}px` });
    else this.tableEl.style.removeProperty("--ggt-total");
    for (let c = 0; c < cols; c++) {
      const col = colgroup.appendChild(doc.createElement("col"));
      if (hid.has(c)) {
        col.className = "ggt-hidden-col";
        continue;
      }
      const w = ws[c];
      if (w) col.style.width = `${w}px`;
      if (set.length) col.setCssProps({ "--ggt-pct": `${((w || avg) / total * 100).toFixed(3)}%` });
    }
    this.root.classList.toggle("has-hidden-cols", hid.size > 0);
    let firstVis = 0;
    while (hid.has(firstVis)) firstVis++;
    const head = headRows(tb);
    this.root.classList.toggle("is-no-head", head === 0);
    const thead = head > 0 ? this.tableEl.appendChild(doc.createElement("thead")) : null;
    this.headShift = 0;
    const tbody = this.tableEl.appendChild(doc.createElement("tbody"));
    const frz = this.freezeCount();
    this.displayedFrozen = frz;
    const freeze = frz > 0;
    this.root.classList.toggle("is-freeze", freeze);
    for (let r = 0; r < rows2; r++) {
      const tr = (r < head && thead ? thead : tbody).appendChild(doc.createElement("tr"));
      if (this.shown && !this.shown.has(r)) tr.className = "ggt-filtered-out";
      const rh = rowHeightOf(tb, r);
      if (rh) {
        tr.classList.add("has-rh");
        tr.style.height = `${rh}px`;
      }
      for (let c = 0; c < cols; c++) {
        const m = ms.find((x) => r >= x.r1 && r <= x.r2 && c >= x.c1 && c <= x.c2);
        if (m && (m.r1 !== r || m.c1 !== c)) continue;
        let span = 1;
        if (m) {
          span = 0;
          for (let j = m.c1; j <= m.c2; j++) if (!hid.has(j)) span++;
          if (!span) continue;
        } else if (hid.has(c)) continue;
        const cell = tr.appendChild(doc.createElement(r < head ? "th" : "td"));
        cell.className = "ggt-cell";
        if (m) {
          cell.colSpan = span;
          cell.rowSpan = Math.min(m.r2, rows2 - 1) - m.r1 + 1;
          cell.classList.add("is-merged");
          for (let i = m.r1; i <= m.r2; i++) for (let j = m.c1; j <= m.c2; j++) this.grid[i][j] = cell;
        } else this.grid[r][c] = cell;
        cell.dataset.r = String(r);
        cell.dataset.c = String(c);
        if (firstVis > 0 && c <= firstVis) cell.classList.add("is-first-vis");
        const a = cellAlignOf(tb, r, c);
        if (a) cell.dataset.align = a;
        const va = vAlignOf(tb, c);
        if (va) cell.dataset.valign = va;
        const bg = bgOf(tb, r, c);
        if (bg) cell.dataset.bg = bg;
        const fg = fgOf(tb, r, c);
        if (fg) cell.dataset.fg = fg;
        const fz = fontSizeOf(tb, r, c);
        if (fz) cell.setCssProps({ "--ggt-fz": String(fz) });
        if (tb.meta.headerCol && c === 0 && r >= head) cell.classList.add("is-head-col");
        if (freeze && (m ? m.c2 : c) < frz) {
          cell.classList.add("is-frozen");
          if ((m ? m.c2 : c) === frz - 1) cell.classList.add("is-frozen-edge");
        }
        if (rh && (!m || m.r1 === m.r2)) {
          cell.classList.add("is-rh");
          cell.setCssProps({ "--ggt-rh": `${rh}px` });
        }
        if (truncOf(tb, c)) cell.classList.add("is-trunc");
        if (!m && !widthOf(tb, c)) cell.classList.add("is-auto-width");
        else if (!m) cell.classList.add("is-set-width");
        const content = cell.appendChild(doc.createElement("div"));
        content.className = "ggt-content";
        if (r === all - 1 && r >= head && hasTotal(tb)) cell.classList.add("is-total-row");
        const ty = colTypeOf(tb, c);
        if (ty && r >= head) cell.dataset.ty = ty.t;
        this.fillCell(content, r, c, m ? mergedText(tb, m) : tb.cells[r][c]);
        if (formulaOf(tb, c)) this.markFx(cell, r, c);
        if (cell.classList.contains("is-total-row")) this.markCalc(cell, content, c);
      }
    }
    if (folded && !cards) {
      const bar = tbody.createEl("tr").createEl("td");
      bar.className = "ggt-fold-bar";
      bar.colSpan = cols - hid.size;
      const btn = bar.createEl("button");
      btn.type = "button";
      btn.className = "ggt-fold-btn";
      btn.textContent = t("unfoldRows").replace("{n}", String(all - head));
      btn.addEventListener("pointerdown", (ev) => {
        ev.stopPropagation();
        ev.preventDefault();
      });
      btn.addEventListener("click", (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        this.unfold();
      });
    }
    if (cards) this.renderCards();
    else if (this.cardsEl.firstChild) this.cardsEl.replaceChildren();
    if (hid.size && !cards) this.markHiddenCols(hid);
    this.fitCols();
    this.placeFrozen();
    this.markSel();
    if (hadFocus && this.sel) this.input.focus();
    this.stickHeader();
    if (!this.resize) this.resizeBar.classList.remove("is-shown", "is-active");
    if (!this.rowResize) this.rowResizeBar.classList.remove("is-shown", "is-active", "is-touch");
    this.placeTouchResize();
    this.placeTouchRowResize();
    this.hideImgHandle();
  }
  /**
   * 隐藏的列留个记号：每段连着的隐藏列，在表头那一行它们原来所在的边线上画一个小标记，点一下把这几列显示出来。
   * 标记放进边线右边那一格（后面没有看得见的列时放进左边那一格）的里面贴着边；那一格是横跨这条边线的合并格时，
   * 往下找一行边线露出来的。只读时只显示、点了没反应（不写文件）
   */
  markHiddenCols(hid) {
    const tb = this.table;
    const cols = colCount(tb);
    const vis = visibleCols(tb);
    const visSet = new Set(vis);
    const runs = [];
    for (let c = 0; c < cols; c++) {
      if (!hid.has(c)) continue;
      const last = runs[runs.length - 1];
      if (last && last[1] === c - 1) last[1] = c;
      else runs.push([c, c]);
    }
    const span = (r, c) => {
      const m = mergeAt(tb, r, c);
      if (!m) return [c, c];
      const v = vis.filter((x) => x >= m.c1 && x <= m.c2);
      return [v[0], v[v.length - 1]];
    };
    for (const [a, b] of runs) {
      const next = vis.find((x) => x > b);
      const prev = vis.filter((x) => x < a).pop();
      const col = next ?? prev;
      if (col === void 0 || !visSet.has(col)) continue;
      const atStart = next !== void 0;
      let host = null;
      for (let r = 0; r < this.grid.length && !host; r++) {
        const el = this.grid[r]?.[col];
        if (!el || el.parentElement?.classList.contains("ggt-filtered-out")) continue;
        const [s0, s1] = span(r, col);
        if (atStart ? s0 === col : s1 === col) host = el;
      }
      if (!host) continue;
      const n = b - a + 1;
      const label = t("showHiddenCols").replace("{n}", String(n));
      const mark = host.createEl("button", { cls: `ggt-hidden-mark ${atStart ? "is-start" : "is-end"}` });
      mark.type = "button";
      mark.dataset.c1 = String(a);
      mark.dataset.c2 = String(b);
      mark.setAttribute("aria-label", label);
      mark.title = this.host.readonly ? t("hiddenColsNote").replace("{n}", String(n)) : label;
      mark.tabIndex = -1;
      mark.addEventListener("pointerdown", (ev) => {
        ev.stopPropagation();
        ev.preventDefault();
      });
      mark.addEventListener("click", (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        if (this.host.readonly) return;
        const all = Array.from({ length: n }, (_, i) => a + i);
        this.apply(setHidden(this.table, all, false), { r: this.sel?.r ?? Math.min(headRows(this.table), rowCount(this.table) - 1), c: a });
      });
    }
  }
  /**
   * 冻结了好几列：第二列起的格子要贴在前面几列的右边，离左边（从右到左时离右边）多远按列的实际位置量，写进 --ggt-fl。
   * 列宽变了（拖列宽、编辑时自动列宽变宽、按比例缩放）都要重新量
   */
  placeFrozen() {
    const fz = this.displayedFrozen;
    if (fz <= 1) return;
    const boxes = this.colBoxes();
    const first = boxes.slice(0, fz).find((b) => b.width > 0);
    if (!first) return;
    const k = this.scale();
    const off = boxes.slice(0, fz).map((b) => Math.max(0, Math.round((this.rtl ? first.right - b.right : b.left - first.left) / k * 100) / 100));
    for (let c = fz - 2; c >= 0; c--) if (!boxes[c].width) off[c] = off[c + 1];
    const seen = /* @__PURE__ */ new Set();
    for (const row of this.grid)
      for (let c = 0; c < fz; c++) {
        const el = row?.[c];
        if (!el || seen.has(el) || !el.classList.contains("is-frozen")) continue;
        seen.add(el);
        const v = `${off[Number(el.dataset.c)] ?? 0}px`;
        if (el.style.getPropertyValue("--ggt-fl") !== v) el.setCssProps({ "--ggt-fl": v });
      }
  }
  /** 选中的格子滚到了冻结列底下（左右滚过以后按方向键往左走）：再往回滚一点，让它露在冻结列旁边 */
  revealPastFrozen(cell) {
    if (!this.root.classList.contains("is-freeze") || cell.classList.contains("is-frozen")) return;
    const fw = this.frozenWidth();
    if (!fw) return;
    const k = this.scale();
    const sb = this.scroller.getBoundingClientRect();
    const cb = cell.getBoundingClientRect();
    if (this.rtl) {
      const edge = sb.right - fw;
      if (cb.right > edge) this.scroller.scrollLeft += (cb.right - edge) / k;
    } else {
      const edge = sb.left + fw;
      if (cb.left < edge) this.scroller.scrollLeft -= (edge - cb.left) / k;
    }
  }
  /** 冻结的那几列一共多宽（屏幕像素）；没冻结是 0 */
  frozenWidth() {
    const fz = this.displayedFrozen;
    if (!fz) return 0;
    const vis = this.colBoxes().slice(0, fz).filter((x) => x.width > 0);
    const a = vis[0];
    const b = vis[vis.length - 1];
    return a && b ? Math.max(a.right, b.right) - Math.min(a.left, b.left) : 0;
  }
  /** 嵌入占宽和图片显示大小分开，旧版 WebKit 也能保留自动列宽。 */
  syncImageSize(img) {
    const embed = img.closest(".internal-embed.image-embed");
    if (embed) {
      const width2 = Number(embed.getAttribute("width"));
      const w = width2 > 0 ? width2 : Math.min(320, img.naturalWidth);
      if (w) embed.style.setProperty("--ggt-embed-w", `${w}px`);
      else embed.style.removeProperty("--ggt-embed-w");
    }
    if (img.naturalWidth && img.naturalHeight) img.style.setProperty("--ggt-img-ratio", String(img.naturalWidth / img.naturalHeight));
    else img.style.removeProperty("--ggt-img-ratio");
  }
  /** 缓存图可能在挂进表格前就加载好了，渲染完成后补一次。 */
  syncRenderedImages(el) {
    for (const img of el.querySelectorAll("img")) this.syncImageSize(img);
  }
  /** 状态列的数据格画成彩色标签，别的照常 */
  fillCell(el, r, c, md) {
    const imgW = widestEmbed(md);
    if (imgW) el.style.setProperty("--ggt-img-w", `${imgW}px`);
    else if (el.style.length) el.style.removeProperty("--ggt-img-w");
    const opts = this.table.meta.opts?.[c];
    const ty = colTypeOf(this.table, c);
    const isData = r >= headRows(this.table) && !(hasTotal(this.table) && r === rowCount(this.table) - 1);
    if (ty?.t === "enc" && isData || hasSecret(md)) return this.fillSecret(el, md);
    if (el.title === t("encPlain") || el.title === t("encForeign")) el.removeAttribute("title");
    el.classList.remove("is-unsealed");
    if (opts && ty?.t === "multi" && isData && md.trim()) {
      el.replaceChildren();
      el.classList.remove("is-empty");
      const wrap = el.appendChild(el.ownerDocument.createElement("span"));
      wrap.className = "ggt-pills";
      for (const v of splitTags(md)) {
        const pill = wrap.appendChild(el.ownerDocument.createElement("span"));
        pill.className = "ggt-pill";
        pill.dataset.c = opts[v] ?? "gray";
        pill.textContent = v;
      }
      return;
    }
    const prog = ty?.t === "bar" && isData ? readProgress(md) : null;
    if (prog !== null) {
      el.replaceChildren();
      el.classList.remove("is-empty");
      const bar = el.appendChild(el.ownerDocument.createElement("span"));
      bar.className = "ggt-bar";
      if (prog >= 1) bar.dataset.done = "1";
      const track = bar.appendChild(el.ownerDocument.createElement("span"));
      track.className = "ggt-bar-track";
      const fill = track.appendChild(el.ownerDocument.createElement("span"));
      fill.className = "ggt-bar-fill";
      fill.setCssProps({ "--ggt-p": `${Math.round(Math.max(0, Math.min(1, prog)) * 1e3) / 10}%` });
      const label = bar.appendChild(el.ownerDocument.createElement("span"));
      label.className = "ggt-bar-text";
      label.textContent = md.trim();
      return;
    }
    if (opts && isData && md.trim()) {
      el.replaceChildren();
      el.classList.remove("is-empty");
      const pill = el.appendChild(el.ownerDocument.createElement("span"));
      pill.className = "ggt-pill";
      pill.dataset.c = opts[md.trim()] ?? "gray";
      pill.textContent = md.trim();
      return;
    }
    this.fill(el, md);
    const daily = ty?.t === "date" && isData && md.trim() ? this.dailyNote() : null;
    const notDate = ty?.t === "date" && isData && !!md.trim() && !readDate(md, daily ? (n) => daily.parse(n) : void 0);
    el.classList.toggle("is-not-date", notDate);
    if (notDate) el.title = t("notDate");
    else if (el.title === t("notDate")) el.removeAttribute("title");
  }
  fill(el, md) {
    el.replaceChildren();
    el.removeAttribute("dir");
    if (!md.trim()) {
      el.classList.add("is-empty");
      return;
    }
    el.classList.remove("is-empty");
    el.classList.toggle("is-plain", !this.host.renderMarkdown);
    const check = CHECK_RE.exec(md);
    if (check) {
      const box = el.appendChild(el.ownerDocument.createElement("input"));
      box.type = "checkbox";
      box.className = "ggt-check task-list-item-checkbox";
      box.checked = check[1] !== " ";
      box.tabIndex = -1;
      const rest = trimCell(md.slice(3).trimStart());
      if (!rest) return;
      const span = el.appendChild(el.ownerDocument.createElement("span"));
      span.className = "ggt-check-text";
      const below = /^[^\S\n]*\n/.test(md.slice(3));
      const done = () => {
        if (box.checked) wrapCheckedLine(span, below);
        this.syncRenderedImages(span);
      };
      if (this.host.renderMarkdown) {
        const p = this.host.renderMarkdown(span, hardBreaks(keepBlankLines(keepLeadSpaces(literalMarkers(rest)))));
        if (p) void p.then(done, done);
        else done();
      } else {
        const nl = rest.indexOf("\n");
        span.textContent = nl < 0 ? rest : rest.slice(0, nl);
        done();
        if (nl >= 0) span.append(rest.slice(nl));
      }
      return;
    }
    if (this.host.renderMarkdown && !isPlainText(md)) {
      const p = this.host.renderMarkdown(el, hardBreaks(keepBlankLines(keepLeadSpaces(literalMarkers(md)))));
      if (p) void p.then(() => this.syncRenderedImages(el));
      else this.syncRenderedImages(el);
    } else {
      el.textContent = md;
      if (this.host.renderMarkdown) el.dir = "auto";
    }
  }
  // ---------- 加密列 ----------
  /** 这一格要按加密处理：加密列的数据格（表头、合计行不算），或者单独加密过的格子 */
  isSecretCell(p) {
    const tb = this.table;
    if (hasSecret(tb.cells[p.r]?.[p.c] ?? "")) return true;
    return colTypeOf(tb, p.c)?.t === "enc" && p.r >= headRows(tb) && !(hasTotal(tb) && p.r === rowCount(tb) - 1);
  }
  /**
   * 加密格子：锁着画 ••••••（旁边一把锁，点了解锁）；解锁后还是 ••••••，旁边的眼睛显示明文、复制按钮复制明文。
   * 还没加密的明文照常显示，标出来
   */
  fillSecret(el, md) {
    const doc = el.ownerDocument;
    el.replaceChildren();
    el.classList.remove("is-empty", "is-not-date", "is-unsealed");
    el.removeAttribute("title");
    if (!md.trim()) {
      el.classList.add("is-empty");
      return;
    }
    if (!isSealed(md)) {
      this.fill(el, md);
      el.classList.add("is-unsealed");
      el.title = t("encPlain");
      return;
    }
    const box = this.host.secrets?.() ?? null;
    const plain = box?.peek(md);
    if (box?.unlocked && plain === void 0) this.decryptSoon();
    const wrap = el.appendChild(doc.createElement("span"));
    wrap.className = "ggt-secret";
    const shown2 = typeof plain === "string" && this.revealed.has(md);
    if (shown2) {
      const text = wrap.appendChild(doc.createElement("span"));
      text.className = "ggt-secret-text";
      this.fill(text, plain);
    } else {
      const mask = wrap.appendChild(doc.createElement("span"));
      mask.className = "ggt-secret-mask";
      mask.textContent = "\u2022\u2022\u2022\u2022\u2022\u2022";
      if (plain === null) {
        wrap.classList.add("is-foreign");
        el.title = t("encForeign");
      }
    }
    const btn = (act, icon, label) => {
      const b = wrap.appendChild(doc.createElement("button"));
      b.type = "button";
      b.tabIndex = -1;
      b.className = "ggt-secret-btn clickable-icon";
      b.dataset.act = act;
      b.setAttribute("aria-label", label);
      if (this.host.setIcon) this.host.setIcon(b, icon);
      else b.textContent = act === "unlock" ? "\u{1F512}" : act === "copy" ? "\u29C9" : "\u{1F441}";
    };
    if (!box) return;
    if (!box.unlocked) btn("unlock", "lock", t("encUnlock"));
    else if (typeof plain === "string") {
      btn("toggle", shown2 ? "eye-off" : "eye", t(shown2 ? "encHide" : "encShow"));
      btn("copy", "copy", t("encCopy"));
    }
  }
  /** 表里加密的格子的原文（加密列的、单独加密的） */
  secretCells() {
    return sealedCellsOf(this.table);
  }
  /** 解锁着、还有没解开的格子：解开后重画加密列 */
  decryptSoon() {
    const box = this.host.secrets?.();
    if (this.decrypting || !box?.unlocked) return;
    this.decrypting = true;
    void box.openAll(this.secretCells()).then((fresh) => {
      this.decrypting = false;
      if (fresh && !this.destroyed) this.refillSecrets();
    });
  }
  /** 加密列和单独加密的格子重新画一遍（正在编辑的那格不动） */
  refillSecrets() {
    const done = /* @__PURE__ */ new Set();
    const tb = this.table;
    const todo = secretCellsOf(tb).map(([r, c]) => ({ r, c }));
    tb.cells.forEach((row, r) => row.forEach((v, c) => hasSecret(v) && todo.push({ r, c })));
    for (const { r, c } of todo) {
      if (this.editing && this.sel && this.sel.r === r && this.sel.c === c) continue;
      const cell = this.cellEl({ r, c });
      const content = cell?.querySelector(".ggt-content");
      if (!cell || !content || done.has(cell)) continue;
      done.add(cell);
      const m = mergeAt(this.table, r, c);
      this.fillCell(content, r, c, m ? mergedText(this.table, m) : this.table.cells[r][c]);
    }
    this.refreshCross();
  }
  /** 主密码锁上、解锁了（refreshSecretCells 调） */
  refreshSecrets() {
    if (!this.table.meta.ty?.some((x) => x?.t === "enc") && !sealedCellsOf(this.table).length) return;
    if (!this.host.secrets?.()?.unlocked) this.revealed.clear();
    this.refillSecrets();
  }
  async secretButton(act, p) {
    const box = this.host.secrets?.();
    if (!box) return;
    const raw = this.table.cells[p.r]?.[p.c] ?? "";
    if (act === "unlock") {
      if (await box.unlock(this.secretCells())) await box.openAll(this.secretCells());
      this.refillSecrets();
      return;
    }
    const plain = box.peek(raw);
    if (typeof plain !== "string") return;
    box.touch();
    if (act === "toggle") {
      if (this.revealed.has(raw)) this.revealed.delete(raw);
      else this.revealed.add(raw);
      this.refillSecrets();
    } else if (act === "copy") this.copySecret(plain);
  }
  /** 复制明文，30 秒后从剪贴板清掉 */
  copySecret(plain) {
    const win = this.root.ownerDocument.defaultView ?? window;
    void win.navigator.clipboard.writeText(plain).then(() => {
      this.host.notice?.(t("encCopied"));
      clearClipboardLater(win, plain);
    });
  }
  /** 锁着（或还没解开）时要编辑加密格子：先解锁、解开，再进编辑（打进来的第一个字留着） */
  async secretEditLater(p, keep, typedText) {
    const box = this.host.secrets?.();
    if (!box || !await box.unlock(this.secretCells())) return;
    await box.openAll(this.secretCells());
    this.refillSecrets();
    if (this.destroyed || this.editing || !this.sel || this.sel.r !== p.r || this.sel.c !== p.c) return;
    this.input.focus();
    if (typedText) {
      this.input.reset(typedText);
      const end = typedText.length;
      this.input.setSelectionRange(end, end);
      this.startEdit(false);
    } else if (keep) this.startEdit(true);
  }
  /**
   * 加密格子提交：空的照常写（plain）；明文没变不写（same）；变了加密后再写（async，加密好了自己写回）。
   * 加密的时候表格被别处改了这一格，就不写（提示重新输入）
   */
  secretCommit(p, text) {
    const raw = this.table.cells[p.r][p.c];
    if (!text) return "plain";
    const before = isSealed(raw) ? this.host.secrets?.()?.peek(raw) : raw;
    if (before === text) return isSealed(raw) ? "same" : "plain";
    const box = this.host.secrets?.();
    if (!box) {
      this.host.notice?.(t("encNoHost"));
      return "same";
    }
    void (async () => {
      if (!box.unlocked && !await box.unlock(this.secretCells())) {
        this.host.notice?.(t("encNotSaved"));
        return;
      }
      const sealed = await box.seal(text);
      if (this.destroyed) return;
      const cur = this.table;
      if (cur.cells[p.r]?.[p.c] !== raw) {
        this.host.notice?.(t("encChanged"));
        return;
      }
      if (this.revealed.has(raw)) this.revealed.add(sealed);
      const next = normalize(editCell(cur, p.r, p.c, sealed));
      this.table = next;
      if (!(this.editing && this.sel?.r === p.r && this.sel?.c === p.c)) this.restoreContent(p);
      this.host.onChange(next, cur);
    })();
    return "async";
  }
  /** 改动带着加密列里的新明文：解锁、加密好再写回（base 是改之前的表，等的时候表又变了就不写） */
  async sealThenApply(base, next, sel) {
    const box = this.host.secrets?.();
    if (!box) {
      this.host.notice?.(t("encNoHost"));
      return;
    }
    if (!await box.unlock([...this.secretCells(), ...secretCellsOf(next).map((x) => x[2])])) {
      this.host.notice?.(t("encNotSaved"));
      return;
    }
    const sealed = await sealTable(next, box);
    if (this.destroyed) return;
    if (this.table !== base) {
      this.host.notice?.(t("encChanged"));
      return;
    }
    this.applyNow(sealed, sel);
  }
  /** 普通列改成加密列：已有的内容全部加密 */
  async toSecretCol(c, p) {
    const box = this.host.secrets?.();
    if (!box) return;
    if (this.editing) this.commit();
    const base = this.table;
    if (!await box.unlock(secretCellsOf(setColKind(base, c, "enc")).map((x) => x[2]))) return;
    const sealed = await sealTable(setColKind(base, c, "enc"), box);
    if (this.destroyed || this.table !== base) return;
    this.applyNow(normalize(sealed), p);
  }
  /** 加密列改成别的类型：问一下，解密成明文写回 */
  async fromSecretCol(c, kind, p) {
    const box = this.host.secrets?.();
    if (this.editing) this.commit();
    const base = this.table;
    const cells = secretCellsOf(base).filter(([, cc, v]) => cc === c && v.trim() && isSealed(v));
    if (cells.length) {
      if (!box || !this.host.confirm || !await this.host.confirm(t("encDecryptConfirm"), t("encDecryptOk"))) return;
      if (!await box.unlock(cells.map((x) => x[2]))) return;
      await box.openAll(cells.map((x) => x[2]));
      if (cells.some(([, , v]) => typeof box.peek(v) !== "string")) {
        this.host.notice?.(t("encForeignAbort"));
        return;
      }
    }
    if (this.destroyed || this.table !== base) return;
    let n = base;
    for (const [r, cc, v] of cells) n = editCell(n, r, cc, box?.peek(v) ?? v);
    this.applyNow(normalize(this.withKind(n, c, kind)), p);
  }
  /** 列菜单里加密列的几项：加密还没加密的格子、锁定 */
  secretColItems(c) {
    if (colTypeOf(this.table, c)?.t !== "enc") return [];
    const box = this.host.secrets?.();
    const items = [];
    const base = this.table;
    if (box && secretCellsOf(base).some(([, cc, v]) => cc === c && v.trim() && !isSealed(v)))
      items.push({
        title: t("encSealCol"),
        icon: "lock",
        disabled: !!this.host.readonly,
        run: () => void (async () => {
          if (!await box.unlock(this.secretCells())) return;
          const sealed = await sealTable(base, box);
          if (!this.destroyed && this.table === base) this.applyNow(normalize(sealed), this.sel ?? void 0);
        })()
      });
    if (box?.unlocked) items.push({ title: t("encLock"), icon: "lock-keyhole", run: () => box.lock() });
    return items;
  }
  /** 格子元素；落在合并区域里的取左上角那格 */
  cellEl(p) {
    return this.grid[p.r]?.[p.c] ?? null;
  }
  /** 落在合并区域里的位置换成左上角 */
  canon(p) {
    const m = mergeAt(this.table, p.r, p.c);
    return m ? { r: m.r1, c: m.c1 } : p;
  }
  /** 选区矩形（碰到的合并区域整块算进来）；没选中是 null */
  rangeRect() {
    if (!this.sel) return null;
    const a = this.anchor ?? this.sel;
    let r = { r1: Math.min(a.r, this.sel.r), c1: Math.min(a.c, this.sel.c), r2: Math.max(a.r, this.sel.r), c2: Math.max(a.c, this.sel.c) };
    if (this.lineSel && this.anchor) return r;
    for (let grew = true; grew; ) {
      grew = false;
      for (const m of merges(this.table)) {
        const hit = m.r1 <= r.r2 && r.r1 <= m.r2 && m.c1 <= r.c2 && r.c1 <= m.c2;
        if (hit && (m.r1 < r.r1 || m.c1 < r.c1 || m.r2 > r.r2 || m.c2 > r.c2)) {
          r = { r1: Math.min(r.r1, m.r1), c1: Math.min(r.c1, m.c1), r2: Math.max(r.r2, m.r2), c2: Math.max(r.c2, m.c2) };
          grew = true;
        }
      }
    }
    return r;
  }
  /** (r, c) 是不是画出来的那一格（合并格看它左上角那一行、看得见的第一列） */
  isShownAnchor(r, c) {
    const m = mergeAt(this.table, r, c);
    if (!m) return true;
    return m.r1 === r && (this.visSpan(m.c1, m.c2)?.[0] ?? m.c1) === c;
  }
  /** 这片里看得见的列 */
  rangeVisCols(r) {
    const hid = this.hiddenSet();
    const out = [];
    for (let c = r.c1; c <= r.c2; c++) if (!hid.has(c)) out.push(c);
    return out;
  }
  /** 选了不止一格（一整块合并的格子算一格） */
  isMulti() {
    const r = this.rangeRect();
    if (!r || r.r1 === r.r2 && r.c1 === r.c2) return false;
    const m = mergeAt(this.table, r.r1, r.c1);
    return !(m && m.r1 === r.r1 && m.c1 === r.c1 && m.r2 === r.r2 && m.c2 === r.c2);
  }
  /** 选区里的所有格子（含被合并盖住的） */
  rangeCells() {
    const r = this.rangeRect();
    if (!r) return [];
    const out = [];
    const hid = this.hiddenSet();
    for (let i = r.r1; i <= r.r2; i++) for (let j = r.c1; j <= r.c2; j++) if (!hid.has(j) || this.shownAt(i, j)) out.push({ r: i, c: j });
    return out;
  }
  /** 选区（或选中的一格）在滚动容器里的位置 */
  selBox() {
    const r = this.rangeRect();
    if (!r) return null;
    const top = this.lineBox(r.r1, true);
    const bottom = this.lineBox(r.r2, true);
    const vs = this.visSpan(r.c1, r.c2);
    if (!vs) return null;
    const c1 = this.lineBox(vs[0], false);
    const c2 = this.lineBox(vs[1], false);
    const left = { a: Math.min(c1.a, c2.a) };
    const right = { b: Math.max(c1.b, c2.b) };
    if (bottom.b > top.a && right.b > left.a) {
      const base2 = this.scroller.getBoundingClientRect();
      const k2 = this.scale();
      return { x: (left.a - base2.left) / k2 + this.scroller.scrollLeft, y: (top.a - base2.top) / k2 + this.scroller.scrollTop, w: (right.b - left.a) / k2, h: (bottom.b - top.a) / k2 };
    }
    let box = null;
    for (const el of Array.from(this.tableEl.querySelectorAll(".ggt-cell"))) {
      const er = Number(el.dataset.r);
      const ec = Number(el.dataset.c);
      if (er < r.r1 || er > r.r2 || ec < r.c1 || ec > r.c2) continue;
      const b = el.getBoundingClientRect();
      box = box ? { l: Math.min(box.l, b.left), t: Math.min(box.t, b.top), r: Math.max(box.r, b.right), b: Math.max(box.b, b.bottom) } : { l: b.left, t: b.top, r: b.right, b: b.bottom };
    }
    if (!box) return null;
    const base = this.scroller.getBoundingClientRect();
    const k = this.scale();
    return { x: (box.l - base.left) / k + this.scroller.scrollLeft, y: (box.t - base.top) / k + this.scroller.scrollTop, w: (box.r - box.l) / k, h: (box.b - box.t) / k };
  }
  /**
   * 填充柄放在选区右下角；没选中、在编辑、只读时不显示。
   * 手指点的时候也不显示：触屏上多选改成长按格子后拖动，右下角的小圆点难按、和调列宽的把手挤在一起（群友在路上）。
   * 鼠标、手写笔照旧有
   */
  placeFill() {
    const box = !this.editing && !this.host.readonly && !this.folded() && !this.touched ? this.selBox() : null;
    this.fillHandle.classList.toggle("is-shown", !!box);
    if (box) this.fillHandle.setAttribute("style", `left:${this.rtl ? box.x - 4 : box.x + box.w - 4}px;top:${box.y + box.h - 4}px`);
  }
  /**
   * 十字高亮（设置里开，data-cross = select / hover）：把那一格所在的整行、整列铺一层淡色，看大表不串行。
   * 合并格按它占的范围算；那一格自己铺得更深一点（选中框照旧）
   */
  markCross() {
    for (const el of this.crossed) el.classList.remove("is-cross", "is-cross-focus");
    this.crossed = [];
    const hide = () => {
      for (const b of this.crossBands) b.classList.remove("is-shown");
    };
    const mode = this.root.dataset.cross;
    if (mode !== "select" && mode !== "hover") return hide();
    const p = (mode === "hover" ? this.crossAt : null) ?? this.sel;
    if (!p || !this.grid[p.r]?.[p.c]) return hide();
    const m = mergeAt(this.table, p.r, p.c);
    const r1 = m?.r1 ?? p.r;
    const r2 = m?.r2 ?? p.r;
    const c1 = m?.c1 ?? p.c;
    const c2 = m?.c2 ?? p.c;
    const base = this.scroller.getBoundingClientRect();
    const k = this.scale();
    const tb = this.tableEl.getBoundingClientRect();
    const x = (v) => (v - base.left) / k + this.scroller.scrollLeft;
    const y = (v) => (v - base.top) / k + this.scroller.scrollTop;
    const top = y(this.lineBox(r1, true).a);
    const bottom = y(this.lineBox(r2, true).b);
    const vs = this.visSpan(c1, c2) ?? [c1, c2];
    const left = x(this.lineBox(vs[0], false).a);
    const right = x(this.lineBox(vs[1], false).b);
    const tl = x(tb.left);
    const tr = x(tb.right);
    const tt = y(tb.top);
    const tbm = y(tb.bottom);
    const frozen = this.root.classList.contains("is-freeze");
    let colLeft = left;
    let colRight = right;
    if (frozen) {
      const fz = this.displayedFrozen;
      const fw = this.frozenWidth() / k;
      if (this.rtl) colRight = Math.min(right, x(base.right) - fw);
      else colLeft = Math.max(left, this.scroller.scrollLeft + fw);
      const own = this.grid[r1]?.[c1];
      const add = (el) => {
        if (!el || el === own || !el.classList.contains("is-frozen") || this.crossed.includes(el)) return;
        el.classList.add("is-cross");
        this.crossed.push(el);
      };
      for (let r = r1; r <= r2; r++) for (let c = 0; c < fz; c++) add(this.grid[r]?.[c]);
      for (let c = c1; c <= Math.min(c2, fz - 1); c++) for (let r = 0; r < this.grid.length; r++) add(this.grid[r]?.[c]);
      if (own?.classList.contains("is-frozen")) {
        own.classList.add("is-cross-focus");
        this.crossed.push(own);
      }
    }
    const ownFrozen = frozen && !!this.grid[r1]?.[c1]?.classList.contains("is-frozen");
    const rects = [
      [tl, top, left - tl, bottom - top],
      [right, top, tr - right, bottom - top],
      [colLeft, tt, colRight - colLeft, top - tt],
      [colLeft, bottom, colRight - colLeft, tbm - bottom],
      ownFrozen ? [0, 0, 0, 0] : [left, top, right - left, bottom - top]
    ];
    rects.forEach(([bx, by, bw, bh], i) => {
      const band = this.crossBands[i];
      const show = bw > 0.5 && bh > 0.5;
      band.classList.toggle("is-shown", show);
      if (show) band.setAttribute("style", `left:${bx}px;top:${by}px;width:${bw}px;height:${bh}px`);
    });
  }
  markSel() {
    for (const el of this.marked) el.classList.remove("is-selected", "is-sel-head", "is-in-range");
    this.marked = [];
    const multi = this.isMulti();
    this.root.classList.toggle("has-range", multi);
    const r = multi ? this.rangeRect() : null;
    let any = false;
    if (r) {
      const seen = /* @__PURE__ */ new Set();
      for (let i = r.r1; i <= r.r2; i++)
        for (let j = r.c1; j <= r.c2; j++) {
          const el = this.grid[i]?.[j];
          if (!el || seen.has(el)) continue;
          seen.add(el);
          if (Number(el.dataset.r) < r.r1 || Number(el.dataset.c) < r.c1) continue;
          el.classList.add("is-in-range");
          this.marked.push(el);
          any = true;
        }
    }
    const cell = this.sel && this.cellEl(this.sel);
    if (cell && this.sel) {
      cell.classList.add("is-selected");
      this.marked.push(cell);
      const head = headRows(this.table);
      const headCell = !multi && this.sel.r >= head ? this.cellEl({ r: head - 1, c: this.sel.c }) : null;
      if (headCell) {
        headCell.classList.add("is-sel-head");
        this.marked.push(headCell);
      }
      if (this.input.el.parentElement !== cell) cell.appendChild(this.input.el);
    } else this.input.detach();
    this.rangeAny = any;
    if (!this.laidOut) return;
    this.placeSelOverlays();
  }
  /** markSel 的后半段：只读位置、摆选区框、填充柄、手柄这些浮层 */
  placeSelOverlays() {
    const any = this.rangeAny;
    const sb = any ? this.selBox() : null;
    this.rangeBox.classList.toggle("is-shown", !!sb);
    if (sb) this.rangeBox.setAttribute("style", `left:${sb.x}px;top:${sb.y}px;width:${sb.w}px;height:${sb.h}px`);
    this.rangeBox.classList.toggle("is-under-frozen", !!sb && this.root.classList.contains("is-freeze") && (this.rangeRect()?.c1 ?? 0) >= this.displayedFrozen);
    this.rangeBox.classList.toggle("is-over-head", !!sb && (this.rangeRect()?.r1 ?? (this.sel?.r ?? 1)) < headRows(this.table));
    this.markCross();
    this.placeStats();
    this.placeFill();
    this.placeHandles();
    this.placeTouchResize();
    this.placeTouchRowResize();
    this.hideImgHandle();
  }
  // ---------- 选中、编辑 ----------
  /** extend：保留选区的另一头（Shift、拖选），否则只选这一格 */
  setSel(p, focus, extend = false) {
    if (this.editing) this.commit();
    if (this.shown) extend = false;
    if (this.shown && p && !this.shown.has(p.r)) return;
    this.lineSel = false;
    if (this.deleteArmed) {
      this.deleteArmed = false;
      this.root.classList.remove("is-delete-armed");
    }
    if (extend && this.sel && p) this.anchor = this.anchor ?? this.sel;
    else this.anchor = null;
    this.sel = p && this.canon(p);
    if (p) markActive(this);
    if (this.anchor && this.sel && this.anchor.r === this.sel.r && this.anchor.c === this.sel.c) this.anchor = null;
    this.markSel();
    if (p && focus && !this.host.readonly) {
      this.input.reset("");
      this.input.focus();
      const el = this.cellEl(p);
      el?.scrollIntoView({ block: "nearest", inline: "nearest" });
      if (el) this.revealPastFrozen(el);
      this.host.onFocus?.();
    }
  }
  /** 进入编辑：keep 为 true 在原内容上改，否则从输入框里已经打进去的字开始 */
  startEdit(keep) {
    if (!this.sel || this.host.readonly) return;
    const cell = this.cellEl(this.sel);
    if (!cell) return;
    if (isFxCell(this.table, this.sel.r, this.sel.c)) {
      this.input.reset("");
      if (Date.now() - this.fxNoticeAt > 1500) {
        this.fxNoticeAt = Date.now();
        this.host.notice?.(t("fxLocked"));
      }
      return;
    }
    let plain = null;
    if (this.isSecretCell(this.sel)) {
      const raw = this.table.cells[this.sel.r][this.sel.c];
      const box = this.host.secrets?.() ?? null;
      const typedText = keep ? "" : this.input.value;
      if (!box) {
        this.input.reset("");
        this.host.notice?.(t("encNoHost"));
        return;
      }
      if (isSealed(raw)) {
        const v = box.peek(raw);
        if (v === void 0) {
          this.input.reset("");
          void this.secretEditLater(this.sel, keep, typedText);
          return;
        }
        if (v === null) {
          this.input.reset("");
          this.host.notice?.(t("encForeign"));
          return;
        }
        plain = v;
      } else if (!box.unlocked) {
        this.input.reset("");
        void this.secretEditLater(this.sel, keep, typedText);
        return;
      }
      box.touch();
    }
    if (this.anchor) {
      this.anchor = null;
      this.markSel();
    }
    this.editing = true;
    this.typed = false;
    this.suggestDone = null;
    cell.classList.add("is-editing");
    this.fillHandle.classList.remove("is-shown");
    this.showMobileBar();
    if (keep) {
      this.input.reset(plain ?? shownText(this.table, this.sel.r, this.sel.c));
      const end = this.input.value.length;
      this.input.setSelectionRange(end, end);
    }
    if (!this.input.hasFocus()) this.input.focus();
    this.autosize();
    this.updateSuggest();
    this.host.onFocus?.();
  }
  /**
   * 编辑框跟着内容长高：格子里的内容区换成编辑框里的原文（看不见），编辑框盖在上面，
   * 格子按这段原文的高度排版，不用量高度、设内联样式
   */
  autosize() {
    const content = this.sel && this.cellEl(this.sel)?.querySelector(".ggt-content");
    if (!content) return;
    content.classList.remove("is-empty");
    content.textContent = this.input.sizingText() + "\u200B";
    this.refreshCross();
  }
  refreshCross() {
    if (this.crossBands.some((b) => b.classList.contains("is-shown"))) this.markCross();
  }
  /** 编辑结束：内容区换回渲染好的样子 */
  restoreContent(p) {
    const content = this.cellEl(p)?.querySelector(".ggt-content");
    if (content) this.fillCell(content, p.r, p.c, shownText(this.table, p.r, p.c));
    this.refreshCross();
  }
  /** 编辑框里的文字存进这一格时的样子（首尾换行、空白怎么处理见 finishCellText） */
  finishedText(p) {
    const shown2 = shownText(this.table, p.r, p.c);
    const secret = this.isSecretCell(p);
    const before = secret && isSealed(shown2) ? this.host.secrets?.()?.peek(shown2) ?? shown2 : shown2;
    const keepBreaks = !secret && (p.r < headRows(this.table) || colKindOf(this.table, p.c) === "text");
    return finishCellText(this.input.value, before, keepBreaks);
  }
  /** 编辑完：内容变了就交给宿主 */
  commit() {
    this.closeSuggest();
    this.hideFormatBar();
    this.hideMobileBar();
    if (!this.editing || !this.sel) return;
    const p = this.sel;
    this.editing = false;
    this.cellEl(p)?.classList.remove("is-editing");
    const raw = this.input.value;
    const caret = this.input.selectionEnd;
    const text = this.smartDate(p, this.finishedText(p));
    this.lastCaret = text === raw ? { r: p.r, c: p.c, pos: caret, text } : null;
    this.input.reset("");
    const secret = this.isSecretCell(p) ? this.secretCommit(p, text) : "plain";
    if (secret !== "plain") {
      const pending3 = this.pending;
      this.pending = null;
      if (pending3) {
        this.table = pending3;
        this.render();
      } else this.restoreContent(p);
      return;
    }
    const edited = editCell(this.table, p.r, p.c, text);
    const next = edited === this.table ? edited : normalize(edited);
    const pending2 = this.pending;
    this.pending = null;
    if (next !== this.table) {
      const prev = this.table;
      this.table = next;
      if (hasTotal(next) || next.meta.opts?.some(Boolean) || next.meta.fx?.some(Boolean)) this.render();
      else this.restoreContent(p);
      this.host.onChange(next, prev);
    } else if (pending2) {
      this.table = pending2;
      this.render();
    } else this.restoreContent(p);
  }
  /**
   * 日期列里改过的一格：整格是 1/5、2026年1月5日、20260105、今天 这类写法时，换成这一列的写法（日记链接列写成 [[日记]]）。
   * 这次没打过字的不动：以前存的「今天」进编辑再按 Enter，不会被换成那一天
   */
  smartDate(p, text) {
    const ty = colTypeOf(this.table, p.c);
    if (ty?.t !== "date" || this.host.smartDate?.() === false || !text || !this.typed) return text;
    if (p.r < headRows(this.table) || hasTotal(this.table) && p.r === rowCount(this.table) - 1 || formulaOf(this.table, p.c)) return text;
    const now = /* @__PURE__ */ new Date();
    const v = parseLooseDate(text, { y: now.getFullYear(), m: now.getMonth() + 1, d: now.getDate() });
    if (!v) return text;
    const daily = ty.f === "link" ? this.dailyNote() : null;
    return writeDate(v, ty.f, daily ? (x) => daily.name(x) : void 0);
  }
  cancel() {
    this.closeSuggest();
    this.hideFormatBar();
    this.hideMobileBar();
    if (!this.editing || !this.sel) return;
    this.editing = false;
    this.cellEl(this.sel)?.classList.remove("is-editing");
    this.input.reset("");
    if (this.pending) {
      this.table = this.pending;
      this.pending = null;
      this.render();
    } else this.restoreContent(this.sel);
  }
  /** 换一张表，选区原样留着（批量设底色、对齐之后可以接着操作） */
  applyKeepRange(next) {
    const anchor = this.anchor;
    this.apply(next, this.sel ?? void 0);
    if (anchor) {
      this.anchor = anchor;
      this.markSel();
    }
  }
  /** 换一张表并交给宿主，选中挪到 sel */
  apply(nextRaw, sel) {
    if (this.editing) this.commit();
    const next = nextRaw === this.table ? nextRaw : normalize(nextRaw);
    if (next === this.table) return;
    if (this.shown && !safeWhileFiltered(this.table, next, this.shown)) {
      this.host.notice?.(t("whyFiltering"));
      return;
    }
    if (freshPlain(this.table, next)) {
      void this.sealThenApply(this.table, next, sel);
      return;
    }
    this.applyNow(next, sel);
  }
  /** 写回一张已经整理好（normalize 过、加密列都是密文）的表 */
  applyNow(next, sel) {
    if (next === this.table) return;
    const prev = this.table;
    this.table = next;
    if (sel) this.sel = sel;
    if (this.shown && prev.meta.hide?.join() !== next.meta.hide?.join()) this.refilter(prev);
    this.render();
    this.host.onChange(next, prev);
    if (sel) this.setSel(this.sel, true);
  }
  /** 方向键、Tab、Enter 走格；extend 是 Shift+方向键扩大选区。从合并的格子出发时从它的边上走出去 */
  move(dr, dc, wrap = false, extend = false) {
    if (!this.sel) return;
    const rows2 = this.shownRows();
    const cols = colCount(this.table);
    const hid = this.hiddenSet();
    const vis = visibleCols(this.table);
    const m = mergeAt(this.table, this.sel.r, this.sel.c);
    let { r, c } = this.sel;
    if (m) {
      if (dr > 0) r = m.r2;
      if (dc > 0) c = m.c2;
    }
    const step = (from) => {
      let x = from + dc;
      while (dc && x >= 0 && x < cols && hid.has(x)) x += dc;
      return x;
    };
    if (extend && !this.shown) {
      const nr = Math.max(0, Math.min(rows2 - 1, r + dr));
      let nc = step(c);
      if (nc < 0 || nc >= cols) nc = c;
      this.setSel({ r: nr, c: nc }, true, true);
      return;
    }
    const c0 = c;
    c = step(c);
    if (wrap && c >= cols) {
      c = vis[0] ?? 0;
      r++;
    } else if (wrap && c < 0) {
      c = vis[vis.length - 1] ?? cols - 1;
      r--;
    } else if (c < 0 || c >= cols) c = c0;
    r += dr;
    if (this.shown) {
      const step2 = dr < 0 ? -1 : 1;
      while (r >= 0 && r < rows2 && !this.shown.has(r)) r += step2;
    }
    if (r < 0) {
      this.setSel(null, false);
      this.host.onLeave?.("above");
      return;
    }
    if (r >= rows2) {
      if (wrap && !this.folded() && !this.shown) {
        this.apply(insertRow(this.table, rows2), { r: rows2, c: vis[0] ?? 0 });
        return;
      }
      this.setSel(null, false);
      this.host.onLeave?.("below");
      return;
    }
    this.setSel({ r, c: this.landCol(r, Math.max(0, Math.min(cols - 1, c))) }, true);
  }
  /**
   * 这一格画出来了没有：隐藏的列不画，除非它在横跨到看得见的列的合并格里（那块画在看得见的列上）
   */
  shownAt(r, c) {
    const hid = this.hiddenSet();
    if (!hid.has(c)) return true;
    const m = mergeAt(this.table, r, c);
    if (!m) return false;
    for (let j = m.c1; j <= m.c2; j++) if (!hid.has(j)) return true;
    return false;
  }
  /** 上下走到隐藏的列里（从横跨隐藏列的合并格往下走）：换成右边（没有就左边）最近的看得见的列 */
  landCol(r, c) {
    if (this.shownAt(r, c)) return c;
    const vis = visibleCols(this.table);
    return vis.find((x) => x > c) ?? vis.filter((x) => x < c).pop() ?? c;
  }
  hiddenSet() {
    if (this.hidCache?.t !== this.table) this.hidCache = { t: this.table, set: new Set(hiddenCols(this.table)) };
    return this.hidCache.set;
  }
  /** c1～c2 里看得见的第一列和最后一列（选区框、十字高亮按它们量位置）；都藏着是 null */
  visSpan(c1, c2) {
    const hid = this.hiddenSet();
    let a = c1;
    let b = c2;
    while (a <= c2 && hid.has(a)) a++;
    while (b >= c1 && hid.has(b)) b--;
    return a <= b ? [a, b] : null;
  }
  // ---------- 事件 ----------
  on(el, type, fn, opts) {
    el.addEventListener(type, fn, opts);
    this.cleanups.push(() => el.removeEventListener(type, fn, opts));
  }
  /** 卡片里的双链、脚注、加密格按钮：和表格格子里一样交给宿主；按下不往外冒（不让外面的编辑器把光标放进来） */
  bindCards() {
    const el = this.cardsEl;
    this.on(el, "pointerdown", (ev) => ev.stopPropagation());
    this.on(el, "mousedown", (ev) => ev.stopPropagation());
    this.on(el, "click", (ev) => {
      const target = ev.target;
      if (handleInternalLinkClick(ev, this.host.openLink ? (h, e) => this.host.openLink?.(h, e) : void 0) !== "none") return;
      const fn = target.closest(".ggt-fn");
      if (fn && this.host.openFootnote && Number.isFinite(Number(fn.dataset.fn))) {
        ev.preventDefault();
        ev.stopPropagation();
        return this.host.openFootnote(Number(fn.dataset.fn), fn.dataset.fnId ?? null, ev);
      }
      const btn = target.closest(".ggt-secret-btn");
      const val = btn?.closest(".ggt-card-val");
      if (btn && val) {
        ev.preventDefault();
        ev.stopPropagation();
        void this.secretButton(btn.dataset.act ?? "", { r: Number(val.dataset.r), c: Number(val.dataset.c) });
        return;
      }
      const img = target.closest(".ggt-card-val img");
      if (img) {
        ev.preventDefault();
        ev.stopPropagation();
        this.openLightbox(img, [...el.querySelectorAll(".ggt-card-val img")]);
      }
    });
    this.on(el, "auxclick", (ev) => {
      handleInternalLinkAuxClick(ev, this.host.openLink ? (h, e) => this.host.openLink?.(h, e) : void 0);
    });
    this.on(el, "mouseover", (ev) => {
      const link = ev.target.closest("a.internal-link");
      const target = internalLinkHref(link);
      if (link && target) this.host.hoverLink?.(ev, target, link);
      const fn = ev.target.closest(".ggt-fn");
      if (fn) this.host.hoverFootnote?.(fn, ev);
    });
    this.on(el, "mouseout", (ev) => {
      const fn = ev.target.closest(".ggt-fn");
      if (fn && !fn.contains(ev.relatedTarget)) this.host.hoverFootnote?.(null);
    });
    this.on(this.viewBtn, "pointerdown", (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
    });
    this.on(this.viewBtn, "click", (ev) => {
      ev.preventDefault();
      this.setView(true);
    });
  }
  /** 输入框的事件交给编辑器（换输入框以后也要重新接） */
  bindInput() {
    const doc = this.root.ownerDocument;
    this.input.bind({
      keydown: (ev) => this.onKey(ev),
      copy: (ev) => this.onCopy(ev, false),
      cut: (ev) => this.onCopy(ev, true),
      paste: (ev) => this.onPaste(ev),
      input: () => {
        if (!this.editing) this.startEdit(false);
        else this.autosize();
        this.typed = true;
        this.updateSuggest();
        this.updateFormatBar();
      },
      // 编辑时选中文字：浮出格式栏
      select: () => this.updateFormatBar(),
      compositionstart: () => {
        if (!this.editing) this.startEdit(false);
      },
      blur: () => {
        window.setTimeout(() => {
          if (this.destroyed || this.input.hasFocus()) return;
          if (this.popover && this.popover.contains(doc.activeElement)) return;
          if (this.editing) this.commit();
        }, 0);
      }
    });
  }
  /** 设置改了「所见即所得」：换一种输入框（正在编辑的这一格先保存） */
  refreshInput() {
    const rich = !!this.host.richEdit?.();
    if (rich === this.input instanceof CodeMirrorInput) return;
    const hadFocus = this.input.hasFocus();
    if (this.editing) this.commit();
    this.input.destroy();
    this.input = rich ? new CodeMirrorInput(this.root.ownerDocument) : new TextareaInput(this.root.ownerDocument);
    this.bindInput();
    this.markSel();
    if (hadFocus && this.sel) this.input.focus();
  }
  bind() {
    const doc = this.root.ownerDocument;
    this.on(this.tableEl, "pointerdown", (ev) => {
      this.suppressTouchEndUntil = -Infinity;
      this.suppressClickUntil = -Infinity;
      const target = ev.target;
      if (this.input.contains(target)) {
        if (ev.pointerType === "touch" && this.editing && this.sel && !this.host.readonly && !this.input.value.trim()) {
          this.touched = true;
          this.touchStart(ev, this.sel);
        }
        return;
      }
      if (target.closest(".ggt-secret-btn")) {
        ev.preventDefault();
        ev.stopPropagation();
        return;
      }
      const cell = target.closest(".ggt-cell");
      if (!cell || this.host.readonly) return;
      const action = classifyCellPointerDown({
        pointerType: ev.pointerType,
        inLink: !!target.closest(TOUCH_LINK_SELECTOR),
        inInteractive: !!target.closest(".tag, input[type=checkbox], .footnote-link")
      });
      if (action === "ignore") return;
      const p = { r: Number(cell.dataset.r), c: Number(cell.dataset.c) };
      if (action === "touch-link") return this.touchStart(ev, p, true);
      if (action === "touch-cell") {
        this.touched = true;
        return this.touchStart(ev, p);
      }
      this.host.dismissMenus?.();
      if (ev.button === 1) return;
      ev.preventDefault();
      if (ev.button !== 0) return;
      if (ev.shiftKey && this.sel) {
        this.setSel(p, true, true);
        return;
      }
      const same = this.sel && this.sel.r === p.r && this.sel.c === p.c;
      if (!same || !this.editing) this.setSel(p, true);
      this.dragSelect(ev);
    });
    this.on(
      this.tableEl,
      "click",
      (ev) => {
        if (performance.now() < this.suppressClickUntil) {
          this.suppressClickUntil = -Infinity;
          ev.preventDefault();
          ev.stopPropagation();
          ev.stopImmediatePropagation();
        }
      },
      { capture: true }
    );
    this.on(
      this.tableEl,
      "touchend",
      (ev) => {
        if (shouldSuppressPostLongPress(performance.now(), this.touchPressed, this.suppressTouchEndUntil) && ev.cancelable) {
          this.suppressTouchEndUntil = -Infinity;
          ev.preventDefault();
        }
      },
      { passive: false }
    );
    this.on(this.tableEl, "click", (ev) => {
      handleInternalLinkClick(ev, this.host.openLink ? (h, e) => this.host.openLink?.(h, e) : void 0, { requireCell: true });
    });
    this.on(this.tableEl, "click", (ev) => {
      const fn = ev.target.closest(".ggt-fn");
      if (!fn || !fn.closest(".ggt-cell") || !this.host.openFootnote) return;
      const n = Number(fn.dataset.fn);
      if (!Number.isFinite(n)) return;
      ev.preventDefault();
      ev.stopPropagation();
      this.host.openFootnote(n, fn.dataset.fnId ?? null, ev);
    });
    this.on(this.tableEl, "auxclick", (ev) => {
      handleInternalLinkAuxClick(ev, this.host.openLink ? (h, e) => this.host.openLink?.(h, e) : void 0);
    });
    this.on(this.tableEl, "mouseover", (ev) => {
      const link = ev.target.closest("a.internal-link");
      const target = internalLinkHref(link);
      if (link && target) this.host.hoverLink?.(ev, target, link);
      const fn = ev.target.closest(".ggt-fn");
      if (fn?.closest(".ggt-cell")) this.host.hoverFootnote?.(fn, ev);
    });
    this.on(this.tableEl, "mouseout", (ev) => {
      const fn = ev.target.closest(".ggt-fn");
      if (fn && !fn.contains(ev.relatedTarget)) this.host.hoverFootnote?.(null);
    });
    this.on(this.tableEl, "click", (ev) => {
      const btn = ev.target.closest(".ggt-secret-btn");
      const cell = btn?.closest(".ggt-cell");
      if (!btn || !cell) return;
      ev.preventDefault();
      ev.stopPropagation();
      void this.secretButton(btn.dataset.act ?? "", { r: Number(cell.dataset.r), c: Number(cell.dataset.c) });
    });
    this.on(this.tableEl, "click", (ev) => {
      const box = ev.target.closest("input.ggt-check, .ggt-content input.task-list-item-checkbox");
      const cell = box?.closest(".ggt-cell");
      if (!box || !cell || this.editing) return;
      ev.preventDefault();
      if (this.host.readonly) return;
      const p = { r: Number(cell.dataset.r), c: Number(cell.dataset.c) };
      if (box.classList.contains("ggt-check")) return this.apply(toggleCheck(this.table, p.r, p.c), p);
      const n = [...cell.querySelectorAll(".ggt-content input.task-list-item-checkbox:not(.ggt-check)")].indexOf(box);
      if (n >= 0) this.apply(toggleTask(this.table, p.r, p.c, n), p);
    });
    this.on(this.tableEl, "click", (ev) => {
      if (this.root.dataset.clickEdit !== "1" || ev.detail !== 1 || ev.button !== 0) return;
      if (ev.shiftKey || ev.metaKey || ev.ctrlKey || ev.altKey || this.touched) return;
      if (this.editing || this.host.readonly || this.isMulti() || !this.sel) return;
      const target = ev.target;
      const cell = target.closest(".ggt-cell");
      if (!cell || shouldSkipClickEdit(target)) return;
      if (Number(cell.dataset.r) !== this.sel.r || Number(cell.dataset.c) !== this.sel.c) return;
      this.startEdit(true);
      if (!this.editing) return;
      const pos = this.input.posAt(ev.clientX, ev.clientY);
      if (pos !== null) this.input.setSelectionRange(pos, pos);
    });
    this.on(this.tableEl, "dblclick", (ev) => {
      const target = ev.target;
      const img = !this.editing && target.closest(".ggt-cell") ? target.closest(".ggt-content img") : null;
      if (img) {
        ev.preventDefault();
        ev.stopPropagation();
        this.openLightbox(img);
        return;
      }
      if (target.closest(".ggt-cell") && !this.editing) this.startEdit(true);
    });
    let down = null;
    this.on(this.tableEl, "pointerdown", (ev) => {
      down = { x: ev.clientX, y: ev.clientY };
    });
    this.on(this.tableEl, "click", (ev) => {
      if (!this.host.readonly || ev.button !== 0) return;
      const target = ev.target;
      const img = target.closest(".ggt-cell") ? target.closest(".ggt-content img") : null;
      if (!img || img.closest("a") || down && Math.hypot(ev.clientX - down.x, ev.clientY - down.y) > 6) return;
      ev.preventDefault();
      ev.stopPropagation();
      this.openLightbox(img);
    });
    this.on(this.tableEl, "contextmenu", (ev) => {
      const target = ev.target;
      const cellEl = target.closest(".ggt-cell");
      if (!cellEl || this.editing && this.input.contains(target)) return;
      if (shouldSuppressTouchContextMenu(performance.now(), this.touchActive, this.longPressAt, ev.pointerType)) {
        ev.preventDefault();
        ev.stopPropagation();
        ev.stopImmediatePropagation();
        return;
      }
      const p = { r: Number(cellEl.dataset.r), c: Number(cellEl.dataset.c) };
      const img = target.closest(".ggt-content img");
      if (img && this.host.imageMenu) {
        ev.preventDefault();
        ev.stopPropagation();
        const link = img.closest(".internal-embed")?.getAttribute("src") ?? null;
        this.host.imageMenu(ev, img, link, link && !this.host.readonly ? () => this.removeEmbed(p, link) : null);
        return;
      }
      const a = target.closest(".ggt-content a.internal-link");
      const href = internalLinkHref(a);
      if (a && href && this.host.linkMenu) {
        ev.preventDefault();
        ev.stopPropagation();
        this.host.linkMenu(ev, href);
      }
    }, { capture: true });
    this.on(this.tableEl, "contextmenu", (ev) => {
      if (this.editing && this.input.contains(ev.target)) {
        if (this.host.readonly || ev.pointerType === "touch" || this.touched) return;
        ev.preventDefault();
        ev.stopPropagation();
        this.openMenu(this.editMenu(), ev.clientX, ev.clientY);
        this.popover?.addEventListener("mousedown", (e) => e.preventDefault());
        return;
      }
      const cell = ev.target.closest(".ggt-cell");
      if (!cell || this.host.readonly) return;
      ev.preventDefault();
      ev.stopPropagation();
      if (shouldSuppressTouchContextMenu(performance.now(), this.touchActive, this.longPressAt, ev.pointerType)) return;
      const p = { r: Number(cell.dataset.r), c: Number(cell.dataset.c) };
      const r = this.rangeRect();
      const inRange = this.isMulti() && r && p.r >= r.r1 && p.r <= r.r2 && p.c >= r.c1 && p.c <= r.c2;
      if (!inRange) this.setSel(p, true);
      else this.input.focus();
      const items = this.cellMenu(inRange && this.sel ? this.sel : p);
      this.openMenu(items, ev.clientX, ev.clientY);
      const pop = this.popover;
      this.host.eventMenuItems?.(ev, (extra) => {
        if (!extra.length || this.popover !== pop) return;
        this.openMenu([...items, { separator: true }, ...extra], ev.clientX, ev.clientY);
      });
    });
    this.on(this.resizeBar, "pointerdown", (ev) => this.startResize(ev, this.resizeBar));
    this.on(this.rowResizeBar, "pointerdown", (ev) => this.startRowResize(ev));
    this.on(this.rowResizeBar, "dblclick", (ev) => {
      ev.preventDefault();
      const r = Number(this.rowResizeBar.dataset.r);
      if (Number.isNaN(r)) return;
      const rows2 = this.rowsWith(r);
      this.applyKeepRange(setRowHeight(this.table, rows2, null));
    });
    this.on(this.imgHandle, "pointerdown", (ev) => this.startImgResize(ev));
    for (const type of ["mousedown", "click", "contextmenu"]) this.on(this.imgHandle, type, (ev) => ev.stopPropagation());
    this.on(this.imgHandle, "dblclick", (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      this.saveImgWidth(null);
    });
    for (const type of ["touchstart", "touchmove"]) {
      this.on(this.imgHandle, type, (ev) => {
        ev.stopPropagation();
        if (type === "touchmove" && ev.cancelable) ev.preventDefault();
      }, { passive: false });
    }
    for (const type of ["touchstart", "touchmove"]) {
      this.on(this.rowResizeBar, type, (ev) => {
        ev.stopPropagation();
        if (type === "touchmove" && ev.cancelable) ev.preventDefault();
      }, { passive: false });
    }
    for (const type of ["touchstart", "touchmove"]) {
      this.on(this.resizeBar, type, (ev) => {
        ev.stopPropagation();
        if (type === "touchmove" && ev.cancelable) ev.preventDefault();
      }, { passive: false });
    }
    this.on(this.fillHandle, "pointerdown", (ev) => ev.pointerType === "mouse" ? this.fillDrag(ev) : this.rangeDrag(ev));
    for (const type of ["touchstart", "touchmove"]) {
      this.on(this.fillHandle, type, (ev) => {
        ev.stopPropagation();
        if (type === "touchmove" && ev.cancelable) ev.preventDefault();
      }, { passive: false });
    }
    this.on(this.root, "ggt-restyle", () => {
      this.refreshInput();
      this.applyLook();
      this.fitCols();
      this.stickHeader();
      const count = this.freezeCount();
      if (count !== this.displayedFrozen) {
        this.displayedFrozen = count;
        this.root.classList.toggle("is-freeze", count > 0);
        for (const row of this.grid) {
          row[0]?.classList.toggle("is-frozen", count > 0);
          row[0]?.classList.toggle("is-frozen-edge", count > 0);
        }
        this.markSel();
      } else this.markCross();
    });
    this.on(this.tableEl, "pointermove", (ev) => {
      if (this.root.dataset.cross !== "hover") return;
      const cell = ev.target.closest(".ggt-cell");
      const pos = cell ? { r: Number(cell.dataset.r), c: Number(cell.dataset.c) } : null;
      if (pos?.r === this.crossAt?.r && pos?.c === this.crossAt?.c) return;
      this.crossAt = pos;
      this.markCross();
    });
    this.on(this.tableEl, "pointerleave", () => {
      if (!this.crossAt) return;
      this.crossAt = null;
      this.markCross();
    });
    this.on(this.cornerBtn, "pointerdown", (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
    });
    if (this.fsBtn) {
      this.on(this.fsBtn, "pointerdown", (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
      });
      this.on(this.fsBtn, "click", (ev) => {
        ev.preventDefault();
        this.openFullscreen();
      });
    }
    this.on(this.cornerBtn, "click", (ev) => {
      ev.preventDefault();
      if (this.host.readonly) return;
      if (this.editing) this.commit();
      const rect = this.cornerBtn.getBoundingClientRect();
      this.openMenu(this.tableMenu(), rect.left, rect.bottom + 4);
    });
    this.on(this.resizeBar, "dblclick", (ev) => {
      ev.preventDefault();
      const c = Number(this.resizeBar.dataset.c);
      if (Number.isNaN(c) || this.colLocked()) return;
      if (this.fillMode()) this.apply(this.fillSetWidths([c], this.contentWidth(c)));
      else this.apply(setWidth(this.table, c, null));
    });
    this.on(this.root, "pointermove", (ev) => {
      if (this.imgDragging) return;
      const onFs = !!this.fsBtn && this.fsBtn.contains(ev.target);
      if (onFs && !this.resize) this.resizeBar.classList.remove("is-shown");
      else if (!this.resize && ev.pointerType !== "touch" && !this.host.readonly) this.placeResizeBar(ev.clientX, ev.clientY);
      if (!this.rowResize) this.placeRowResizeBar(ev.clientX, ev.clientY, onFs || ev.pointerType === "touch");
      if (this.resize || ev.pointerType === "touch" || this.root.classList.contains("is-dragging")) return;
      this.touched = false;
      this.hoverImg(ev.target);
      if (performance.now() - this.scrolledAt < 150) return;
      const cell = ev.target.closest(".ggt-cell");
      if (!cell || !this.tableEl.contains(cell)) return;
      const p = { r: Number(cell.dataset.r), c: Number(cell.dataset.c) };
      if (!this.hover || this.hover.r !== p.r || this.hover.c !== p.c) {
        this.hover = p;
        this.placeHandles();
      }
    });
    this.on(this.root, "pointerleave", (ev) => {
      if (ev.pointerType !== "touch") this.hideImgHandle();
      if (!this.resize && !this.resizeBar.classList.contains("is-touch")) this.resizeBar.classList.remove("is-shown");
      if (!this.rowResize && !this.rowResizeBar.classList.contains("is-touch")) this.rowResizeBar.classList.remove("is-shown");
      if (this.popover) return;
      this.hover = null;
      this.placeHandles();
    });
    this.on(this.scroller, "scroll", () => this.placeHandles(), { passive: true });
    this.bindInput();
    this.cleanups.push(() => this.input.destroy());
    this.on(doc, "scroll", () => this.formatBar && this.updateFormatBar(), { capture: true, passive: true });
    this.on(doc, "touchstart", (ev) => {
      const t2 = ev.touches[0];
      const fl = t2 ? this.floatingAt(t2.clientX, t2.clientY) : null;
      const swallow = performance.now() < this.swallowUntil;
      if ((fl && !fl.contains(ev.target) || swallow) && ev.cancelable) ev.preventDefault();
    }, { capture: true, passive: false });
    this.on(doc, "pointerdown", (ev) => {
      const target = ev.target;
      if (performance.now() < this.swallowUntil) {
        ev.preventDefault();
        ev.stopPropagation();
        return;
      }
      if (this.formatBar?.contains(target)) return;
      if (this.mobileBar?.contains(target)) return;
      if (this.suggest?.el.contains(target) || this.cal?.el.contains(target)) return;
      const fl = this.floatingAt(ev.clientX, ev.clientY);
      if (fl && !fl.contains(target) && this.tapPopoverAt(ev.clientX, ev.clientY)) {
        this.swallowUntil = performance.now() + 500;
        ev.preventDefault();
        ev.stopPropagation();
        return;
      }
      if (this.popover && !this.popover.contains(target)) this.closePopover();
      const bare = target === doc.documentElement || target === doc.body;
      if (this.sel && !bare && !this.root.contains(target) && !(this.popover && this.popover.contains(target))) {
        if (this.editing) this.commit();
        this.sel = null;
        this.markSel();
      }
    }, { capture: true });
  }
  /** 挂在页面上的浮层（菜单、格式栏、手机工具条、补全列表、日历）里，坐标落在哪一个上 */
  floatingAt(x, y) {
    for (const el of [this.popover, this.formatBar, this.mobileBar, this.suggest?.el, this.cal?.el]) {
      if (!el || !el.isConnected) continue;
      const r = el.getBoundingClientRect();
      if (r.width && x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) return el;
    }
    return null;
  }
  /** 坐标在开着的菜单里：按位置找到菜单里的按钮（色块、对齐按钮、菜单项）点它，返回 true；不在菜单里返回 false */
  tapPopoverAt(x, y) {
    if (!Number.isFinite(x)) return false;
    const pop = this.floatingAt(x, y);
    if (!pop) return false;
    let hit = pop;
    let area = Infinity;
    for (const el of Array.from(pop.querySelectorAll("*"))) {
      const br = el.getBoundingClientRect();
      if (!br.width || !br.height || x < br.left || x > br.right || y < br.top || y > br.bottom) continue;
      if (br.width * br.height <= area) {
        area = br.width * br.height;
        hit = el;
      }
    }
    const target = hit.closest("button, input, select, textarea, [role=menuitem], [role=option], [role=button]") ?? hit;
    if (target.tagName === "BUTTON" && target.disabled) return true;
    if (/^(INPUT|SELECT|TEXTAREA)$/.test(target.tagName)) {
      target.focus();
      return true;
    }
    const win = target.ownerDocument.defaultView ?? window;
    const init = { bubbles: true, cancelable: true, composed: true, clientX: x, clientY: y, button: 0 };
    target.dispatchEvent(new win.PointerEvent("pointerdown", { ...init, pointerType: "touch", isPrimary: true }));
    target.dispatchEvent(new win.MouseEvent("mousedown", init));
    target.dispatchEvent(new win.PointerEvent("pointerup", { ...init, pointerType: "touch", isPrimary: true }));
    target.dispatchEvent(new win.MouseEvent("mouseup", init));
    target.dispatchEvent(new win.MouseEvent("click", init));
    return true;
  }
  onKey(ev) {
    if (ev.isComposing || ev.key === "Process") return;
    const mod = ev.metaKey || ev.ctrlKey;
    if (this.editing) {
      if (this.suggest && this.onSuggestKey(ev)) {
        ev.preventDefault();
        ev.stopPropagation();
        return;
      }
      if (this.formatKey(ev)) {
        ev.preventDefault();
        ev.stopPropagation();
        return;
      }
      let arrow = ARROW_EDGE[ev.key];
      if (arrow?.dc && this.syncDir()) arrow = { edge: arrow.edge === "left" ? "right" : "left", dr: 0, dc: -arrow.dc };
      if (arrow && !ev.shiftKey && !ev.altKey && !mod && this.input.atEdge(arrow.edge)) {
        ev.preventDefault();
        this.commit();
        this.move(arrow.dr, arrow.dc);
      } else if (ev.key === "Enter" && !ev.shiftKey && !ev.altKey && !mod) {
        ev.preventDefault();
        this.commit();
        this.move(1, 0);
      } else if (ev.key === "Tab") {
        ev.preventDefault();
        this.commit();
        this.move(0, ev.shiftKey ? -1 : 1, true);
      } else if (ev.key === "Escape") {
        ev.preventDefault();
        ev.stopPropagation();
        this.commit();
      }
      ev.stopPropagation();
      return;
    }
    const key = ev.key;
    const stop = () => {
      ev.preventDefault();
      ev.stopPropagation();
    };
    if (mod && !ev.shiftKey && !ev.altKey && key.toLowerCase() === "f") {
      stop();
      this.openFilter();
      return;
    }
    if (mod && key.toLowerCase() === "z") {
      stop();
      if (ev.shiftKey) this.host.redo?.();
      else this.host.undo?.();
      return;
    }
    if (mod && key.toLowerCase() === "y") {
      stop();
      this.host.redo?.();
      return;
    }
    if (mod || ev.altKey) {
      ev.stopPropagation();
      return;
    }
    switch (key) {
      case "ArrowUp":
        stop();
        return this.move(-1, 0, false, ev.shiftKey);
      case "ArrowDown":
        stop();
        return this.move(1, 0, false, ev.shiftKey);
      // 从右到左的表格：← 往屏幕左边那一格走，也就是下一列（#23）
      case "ArrowLeft":
        stop();
        return this.move(0, this.syncDir() ? 1 : -1, false, ev.shiftKey);
      case "ArrowRight":
        stop();
        return this.move(0, this.syncDir() ? -1 : 1, false, ev.shiftKey);
      case "Tab": {
        stop();
        const choices = this.popover?.querySelectorAll('[role="menuitemradio"]:enabled');
        if (choices?.length) {
          choices[ev.shiftKey ? choices.length - 1 : 0].focus();
          return;
        }
        return this.move(0, ev.shiftKey ? -1 : 1, true);
      }
      case " ":
        if (this.sel && CHECK_RE.test(this.table.cells[this.sel.r][this.sel.c])) {
          stop();
          this.apply(toggleCheck(this.table, this.sel.r, this.sel.c), this.sel);
          return;
        }
        stop();
        return this.startEdit(true);
      case "Enter":
      case "F2":
        stop();
        return this.startEdit(true);
      case "Backspace":
      case "Delete":
        stop();
        if (this.sel && this.host.onDeleteTable && !this.host.readonly && (this.deleteArmed || this.wholeSelected() && this.table.cells.every((row) => row.every((v) => v.trim() === "")))) {
          this.host.onDeleteTable();
          return;
        }
        if (this.sel) {
          const keep = this.anchor;
          this.apply(clearCells(this.table, this.rangeCells()), this.sel);
          if (keep) {
            this.anchor = keep;
            this.markSel();
          }
        }
        return;
      case "Escape":
        stop();
        if (this.popover) {
          this.closePopover();
          return;
        }
        if (this.isMulti() && this.sel) {
          this.setSel(this.sel, true);
          return;
        }
        this.setSel(null, false);
        this.host.onLeave?.("escape");
        return;
    }
    ev.stopPropagation();
  }
  /** 按住拖过几个格子：选中一片 */
  dragSelect(ev) {
    const doc = this.root.ownerDocument;
    const move = (e) => {
      if (!(e.buttons & 1)) return up();
      if (this.editing) return;
      const el = doc.elementFromPoint(e.clientX, e.clientY)?.closest(".ggt-cell");
      if (!el || !this.tableEl.contains(el)) return;
      const p = { r: Number(el.dataset.r), c: Number(el.dataset.c) };
      if (this.sel && (p.r !== this.sel.r || p.c !== this.sel.c)) this.setSel(p, true, true);
    };
    const up = () => {
      doc.removeEventListener("pointermove", move, true);
      doc.removeEventListener("pointerup", up, true);
      doc.removeEventListener("pointercancel", up, true);
    };
    doc.addEventListener("pointermove", move, true);
    doc.addEventListener("pointerup", up, true);
    doc.addEventListener("pointercancel", up, true);
  }
  // ---------- 编辑时的格式和补全 ----------
  /**
   * 加粗 ⌘B、斜体 ⌘I、删除线 ⌘⇧X、高亮 ⌘⇧H、链接 ⌘K。编辑中改选中的字；只选中格子时给整格加 / 去掉。
   * 处理了返回 true（Obsidian 那边的快捷键作用域也调这里，免得它改到正文）
   */
  formatKey(ev) {
    const mod = ev.metaKey || ev.ctrlKey;
    if (!mod || ev.altKey || !this.sel || this.host.readonly) return false;
    const k = ev.key.toLowerCase();
    const mark = !ev.shiftKey && k === "b" ? "**" : !ev.shiftKey && k === "i" ? "*" : ev.shiftKey && k === "x" ? "~~" : ev.shiftKey && k === "h" ? "==" : null;
    const link = !ev.shiftKey && k === "k";
    if (!ev.shiftKey && k === "u" && this.editing) {
      this.applyFormat({ kind: "underline" });
      return true;
    }
    if (!mark && !link) return false;
    return this.formatMark(mark);
  }
  /** 按 Obsidian 命令做格式（用户把加粗、斜体这些命令改成了别的快捷键时，keys.ts 按命令调这里） */
  formatCommand(kind) {
    if (!this.sel || this.host.readonly) return false;
    const marks = { bold: "**", italic: "*", strike: "~~", highlight: "==" };
    return this.formatMark(kind === "link" ? null : marks[kind]);
  }
  /** 编辑中给可见选区应用行内格式（文字颜色、荧光笔、下划线、清除格式等），复用格式栏路径；非编辑、只读、已销毁或无可见选区时返回 false */
  applyInlineFormat(fmt2) {
    if (this.destroyed || !this.editing || this.host.readonly) return false;
    return this.applyFormat(fmt2);
  }
  /**
   * 宿主的命令往选中的这一格插一段文字（「插入脚注」，#27）：编辑中插在光标处、接着编辑；
   * 只选中格子（比如开命令面板时编辑已经结束）插在上次离开编辑时光标的位置，没有就接在最后。
   * 返回这一格的元素；只读、计算列、加密格做不了，返回 null
   */
  insertText(text) {
    const p = this.sel;
    if (!p || this.host.readonly || isCovered(this.table, p.r, p.c) || isFxCell(this.table, p.r, p.c) || this.isSecretCell(p)) return null;
    if (this.editing) {
      const el = this.input;
      const { selectionStart: a, selectionEnd: b, value: v } = el;
      el.value = v.slice(0, a) + text + v.slice(b);
      el.setSelectionRange(a + text.length, a + text.length);
      this.typed = true;
      this.autosize();
      return this.cellEl(p);
    }
    const cur = this.table.cells[p.r][p.c];
    const lc = this.lastCaret;
    const at = lc && lc.r === p.r && lc.c === p.c && lc.text === cur ? Math.min(lc.pos, cur.length) : cur.length;
    this.lastCaret = null;
    this.applyKeepRange(setCell(this.table, p.r, p.c, cur.slice(0, at) + text + cur.slice(at)));
    return this.cellEl(p);
  }
  /** mark 是 null 时插链接 */
  formatMark(mark) {
    if (!this.sel) return false;
    if (this.editing) {
      const kinds = { "**": { kind: "bold" }, "*": { kind: "italic" }, "~~": { kind: "strike" }, "==": { kind: "highlight" } };
      if (mark && this.input instanceof CodeMirrorInput && this.input.selectionStart !== this.input.selectionEnd) this.applyFormat(kinds[mark]);
      else if (mark) this.wrapSelection(mark);
      else this.insertLink();
      return true;
    }
    if (!mark) return true;
    const cells = (this.rangeCells().length ? this.rangeCells() : [this.sel]).filter((p) => !isCovered(this.table, p.r, p.c) && this.table.cells[p.r][p.c].trim());
    const all = cells.length > 0 && cells.every((p) => hasOuterMark(this.table.cells[p.r][p.c], mark));
    let next = this.table;
    for (const p of cells) {
      next = setCell(next, p.r, p.c, toggleOuterMark(this.table.cells[p.r][p.c], mark, !all));
    }
    this.applyKeepRange(next);
    return true;
  }
  /** 选中的文字两边加上 / 去掉标记（** * ~~ ==）；没选文字时插一对，光标放中间 */
  wrapSelection(mark) {
    const el = this.input;
    const { selectionStart: a, selectionEnd: b, value: v } = el;
    const before = v.slice(0, a);
    const after = v.slice(b);
    if (before.endsWith(mark) && after.startsWith(mark)) {
      el.value = before.slice(0, -mark.length) + v.slice(a, b) + after.slice(mark.length);
      el.setSelectionRange(a - mark.length, b - mark.length);
    } else {
      el.value = before + mark + v.slice(a, b) + mark + after;
      el.setSelectionRange(a + mark.length, b + mark.length);
    }
    this.autosize();
  }
  /** 编辑中选中了文字、宿主给了颜色：在这一格上方显示格式栏；否则收起 */
  updateFormatBar() {
    const el = this.input;
    const colors = this.editing && !this.host.readonly && this.sel && el.selectionStart !== el.selectionEnd ? this.host.formatColors?.(this.root) : null;
    const cell = colors && this.sel ? this.cellEl(this.sel) : null;
    if (!colors || !cell) return this.hideFormatBar();
    const key = JSON.stringify(colors);
    if (!this.formatBar || this.formatBarKey !== key) {
      this.hideFormatBar();
      this.formatBar = this.buildFormatBar(colors);
      this.formatBarKey = key;
    }
    const bar = this.formatBar;
    const win = this.root.ownerDocument.defaultView ?? window;
    const cr = cell.getBoundingClientRect();
    const sr = this.input.selectionRect();
    const vis = this.clipBox(cell, win);
    const top0 = Math.max(sr ? sr.top : cr.top, vis.top);
    const bottom0 = Math.min(sr ? sr.bottom : cr.bottom, vis.bottom);
    const cx = sr ? (sr.left + sr.right) / 2 : cr.left + cr.width / 2;
    const w = bar.offsetWidth;
    const h = bar.offsetHeight;
    const left = Math.max(8, Math.min(win.innerWidth - w - 8, cx - w / 2));
    let top;
    if (top0 - h - 6 >= 8) top = top0 - h - 6;
    else if (bottom0 + 6 + h <= win.innerHeight - 8) top = bottom0 + 6;
    else top = Math.max(8, Math.min(win.innerHeight - h - 8, vis.top + 6));
    bar.style.left = `${Math.round(left)}px`;
    bar.style.top = `${Math.round(top)}px`;
  }
  /** 元素看得见的那块：窗口和外面每一层会裁剪内容的框（overflow 不是 visible）的交集 */
  clipBox(el, win) {
    let top = 0;
    let bottom = win.innerHeight;
    for (let p = el.parentElement; p && p !== el.ownerDocument.body; p = p.parentElement) {
      const cs = win.getComputedStyle(p);
      if (cs.overflowY === "visible" && cs.overflowX === "visible") continue;
      const r = p.getBoundingClientRect();
      top = Math.max(top, r.top);
      bottom = Math.min(bottom, r.bottom);
    }
    return bottom > top ? { top, bottom } : { top: 0, bottom: win.innerHeight };
  }
  hideFormatBar() {
    this.formatBar?.remove();
    this.formatBar = null;
  }
  /** 给编辑框里选中的字加格式（和脑图节点的格式栏同一套写法：**、*、~~、<u>、==、<span style>、<mark style>） */
  applyFormat(fmt2) {
    const el = this.input;
    const { from, to } = el.visibleSelection();
    if (from === to) return false;
    const r = applyFormat(el.value, from, to, fmt2);
    if (r.text !== el.value) {
      el.value = r.text;
      el.setSelectionRange(r.start, r.end);
      this.autosize();
    }
    this.updateFormatBar();
    return true;
  }
  buildFormatBar(colors) {
    const doc = this.root.ownerDocument;
    const bar = createFormatBar(doc, {
      ns: "ggt",
      text: {
        bold: t("fmtBold"),
        italic: t("fmtItalic"),
        strike: t("fmtStrike"),
        underline: t("fmtUnderline"),
        highlight: t("fmtHighlight"),
        clear: t("fmtClear"),
        textColor: t("fmtTextColor"),
        highlightColor: t("fmtHighlightColor"),
        textMore: t("palTextMore"),
        bgMore: t("palBgMore"),
        noText: t("palNoText"),
        noHighlight: t("palNoHighlight"),
        themeHighlight: t("fmtHighlight"),
        palette: { common: t("palCommon"), recent: t("palRecent"), alpha: t("palAlpha"), custom: t("palCustom") }
      },
      textColors: colors.text,
      highlightColors: colors.highlight,
      icon: (name) => {
        const span = doc.createElement("span");
        if (this.host.setIcon) this.host.setIcon(span, name);
        else span.textContent = name === "highlighter" ? "H" : name === "eraser" ? "\u232B" : "";
        return span;
      },
      tip: (el, text) => el.title = text,
      onFormat: (fmt2) => this.applyFormat(fmt2),
      memory: this.host.colorMemory?.(),
      onCustom: () => this.customColorTarget()
    });
    doc.body.append(bar);
    return bar;
  }
  /**
   * 色板里点「自定义…」：系统取色器会拿走焦点，格子可能已经保存退出编辑了。先记下是哪一格、选的哪几个字，
   * 选好颜色后还在编辑这一格就照常上格式，否则直接改这一格的源码
   */
  customColorTarget() {
    const pos = this.sel ? { ...this.sel } : null;
    const { from, to } = this.input.visibleSelection();
    return (fmt2) => {
      if (!pos || from === to) return;
      if (this.editing && this.sel && this.sel.r === pos.r && this.sel.c === pos.c) {
        this.input.focus();
        this.input.setSelectionRange(from, to);
        this.applyFormat(fmt2);
        return;
      }
      const cur = this.table.cells[pos.r]?.[pos.c];
      if (cur === void 0) return;
      const r = applyFormat(cur, from, to, fmt2);
      if (r.text !== cur) this.apply(setCell(this.table, pos.r, pos.c, r.text), pos);
    };
  }
  /**
   * 手机、平板上编辑格子时，键盘上方的一排按钮：完成、撤销重做、加粗斜体删除线高亮、双链、勾选框、格内换行、上一格 / 下一格。
   * Obsidian 自己的手机工具条在焦点离开笔记编辑器时会收起来（它的按钮也只管笔记正文），所以表格自己出一条
   */
  showMobileBar() {
    const doc = this.root.ownerDocument;
    if (this.mobileBar || this.host.readonly || !doc.body.classList.contains("is-mobile")) return;
    const win = doc.defaultView ?? window;
    const bar = doc.createElement("div");
    bar.className = "ggt-mobile-bar";
    bar.addEventListener("pointerdown", (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
    });
    bar.addEventListener("mousedown", (ev) => ev.preventDefault());
    const btn = (icon, fallback, title, run) => {
      const b = doc.createElement("button");
      b.type = "button";
      b.className = "ggt-mobile-btn";
      b.setAttribute("aria-label", title);
      if (this.host.setIcon) this.host.setIcon(b, icon);
      else b.textContent = fallback;
      b.addEventListener("click", (ev) => {
        ev.stopPropagation();
        run();
      });
      bar.append(b);
    };
    const sep = () => {
      const s = doc.createElement("span");
      s.className = "ggt-mobile-sep";
      bar.append(s);
    };
    btn("check", "\u2713", t("mbDone"), () => this.commit());
    btn("more-horizontal", "\u22EF", t("mbMenu"), () => this.menuFromBar());
    btn("undo-2", "\u21B6", t("mbUndo"), () => this.input.undo());
    btn("redo-2", "\u21B7", t("mbRedo"), () => this.input.redo());
    sep();
    btn("bold", "B", t("fmtBold"), () => this.formatOrInsert({ kind: "bold" }, "**", "**"));
    btn("italic", "I", t("fmtItalic"), () => this.formatOrInsert({ kind: "italic" }, "*", "*"));
    btn("strikethrough", "S", t("fmtStrike"), () => this.formatOrInsert({ kind: "strike" }, "~~", "~~"));
    btn("highlighter", "H", t("fmtHighlight"), () => this.formatOrInsert({ kind: "highlight" }, "==", "=="));
    sep();
    btn("link-2", "[[", t("mbLink"), () => this.insertAround("[[", "]]"));
    btn("square-check", "\u2611", t("mbCheckbox"), () => this.toggleEditCheckbox());
    btn("corner-down-left", "\u21B5", t("mbNewline"), () => this.insertAround("\n", ""));
    sep();
    btn("arrow-left", "\u2190", t("mbPrevCell"), () => this.editNext(-1));
    btn("arrow-right", "\u2192", t("mbNextCell"), () => this.editNext(1));
    doc.body.append(bar);
    doc.body.classList.add("ggt-cell-editing");
    const vv = win.visualViewport;
    const place = () => {
      let bottom = vv ? Math.max(0, win.innerHeight - (vv.offsetTop + vv.height)) : 0;
      const nav = doc.querySelector(".mobile-navbar");
      const nb = nav && nav.offsetParent ? nav.getBoundingClientRect() : null;
      if (nb && nb.height && nb.top < win.innerHeight - bottom) bottom = Math.max(bottom, win.innerHeight - nb.top + 4);
      bar.style.setProperty("--ggt-kb", `${Math.round(bottom)}px`);
    };
    place();
    vv?.addEventListener("resize", place);
    vv?.addEventListener("scroll", place);
    this.mobileBarCleanup = () => {
      vv?.removeEventListener("resize", place);
      vv?.removeEventListener("scroll", place);
    };
    this.mobileBar = bar;
  }
  menuFromBar() {
    const p = this.sel;
    if (!p) return;
    this.commit();
    this.touched = true;
    this.markSel();
    this.dropKeyboard();
    const box = this.cellEl(p)?.getBoundingClientRect();
    if (!box) return;
    this.openMenu(this.cellMenu(p), box.left, box.bottom + 8, () => this.touchAvoid());
  }
  /** 触屏上开表格菜单前收起软键盘：焦点在格子的输入框或正文编辑器里，键盘会一直弹着、挡住菜单 */
  dropKeyboard() {
    const ae = this.root.ownerDocument.activeElement;
    if (ae && (ae.isContentEditable || ae.tagName === "INPUT" || ae.tagName === "TEXTAREA")) ae.blur();
  }
  hideMobileBar() {
    if (this.mobileBar) this.root.ownerDocument.body.classList.remove("ggt-cell-editing");
    this.mobileBarCleanup?.();
    this.mobileBarCleanup = null;
    this.mobileBar?.remove();
    this.mobileBar = null;
  }
  /** 选了字就给选中的字上格式；没选就插一对标记、光标放中间，接着打的字就是这个格式 */
  formatOrInsert(fmt2, open, close) {
    const { from, to } = this.input.visibleSelection();
    if (from !== to) this.applyFormat(fmt2);
    else this.insertAround(open, close);
  }
  /** 在光标（选区）两边插入 open、close，光标留在中间；插 [[ ]] 时接着弹出笔记补全 */
  insertAround(open, close) {
    if (!this.editing) return;
    const el = this.input;
    const a = el.selectionStart;
    const b = el.selectionEnd;
    const v = el.value;
    el.value = v.slice(0, a) + open + v.slice(a, b) + close + v.slice(b);
    el.setSelectionRange(a + open.length, b + open.length);
    this.autosize();
    this.updateSuggest();
  }
  /** 格子开头加上 / 去掉勾选框 */
  toggleEditCheckbox() {
    if (!this.editing) return;
    const el = this.input;
    const v = el.value;
    const next = CHECK_RE.test(v) ? v.replace(CHECK_RE, "").trimStart() : `[ ] ${v}`;
    el.value = next;
    el.setSelectionRange(next.length, next.length);
    this.autosize();
  }
  /** 保存这一格，接着编辑上一格 / 下一格（行尾接下一行开头，和 Tab 一样） */
  editNext(dir) {
    if (!this.editing) return;
    this.commit();
    this.move(0, dir, true);
    this.startEdit(true);
  }
  /** 快捷键写法：Mac、iPad 上是 ⌘K，别的系统是 Ctrl+K */
  modKey(key) {
    const ua = this.root.ownerDocument.defaultView?.navigator.userAgent ?? "";
    return /Mac|iPhone|iPad|iPod/.test(ua) ? `\u2318${key}` : `Ctrl+${key}`;
  }
  /**
   * 格子菜单里的「插入超链接」（群友 gogoga-wwf：⌘K 不顺手，想右键插）：进入编辑，整格的字变成 [字]()，光标停在括号里填网址；
   * 整格本来就是 [字](网址)：选中网址，直接粘新的。计算出来的格子、加密格子不给（一个不能改，一个要先解锁）
   */
  linkItems(p, multi) {
    const c = this.canon(p);
    if (this.host.readonly || isFxCell(this.table, c.r, c.c) || this.isSecretCell(c)) return [];
    return [{ title: t("insertLink"), icon: "link", hint: this.modKey("K"), disabled: multi, why: t("whyLinkMulti"), run: () => this.linkCell(c) }];
  }
  linkCell(p) {
    this.setSel(p, true);
    this.startEdit(true);
    if (!this.editing) return;
    const v = this.input.value;
    const m = /^\[[^\]\n]*\]\(([^)\n]*)\)$/.exec(v.trim());
    if (m) {
      const end = v.trimEnd().length - 1;
      this.input.setSelectionRange(end - m[1].length, end);
      this.autosize();
      return;
    }
    const a = v.length - v.trimStart().length;
    this.input.setSelectionRange(a, v.trimEnd().length);
    this.insertLink();
  }
  /** 编辑中右键编辑框的菜单：插入超链接，再是剪切、复制、粘贴、全选（拦了右键，系统自带的那份就没了，这几项要补上） */
  editMenu() {
    const el = this.input;
    const from = el.selectionStart;
    const to = el.selectionEnd;
    const picked = el.value.slice(from, to);
    const clip = this.root.ownerDocument.defaultView?.navigator.clipboard;
    return [
      { title: t("insertLink"), icon: "link", hint: this.modKey("K"), disabled: picked.includes("\n"), why: t("whyLinkLines"), run: () => this.afterMenu(() => this.insertLink()) },
      { separator: true },
      {
        title: t("editCut"),
        icon: "scissors",
        hint: this.modKey("X"),
        disabled: !picked || !clip,
        run: () => this.afterMenu(() => {
          void clip?.writeText(picked);
          this.replaceInput(from, to, "");
        })
      },
      { title: t("editCopy"), icon: "copy", hint: this.modKey("C"), disabled: !picked || !clip, run: () => this.afterMenu(() => void clip?.writeText(picked)) },
      { title: t("editPaste"), icon: "clipboard-paste", hint: this.modKey("V"), disabled: !clip, run: () => this.afterMenu(() => void this.pasteFromMenu()) },
      { title: t("editSelectAll"), icon: "text-select", hint: this.modKey("A"), run: () => this.afterMenu(() => el.setSelectionRange(0, el.value.length)) }
    ];
  }
  /** 菜单点完：焦点回到编辑框（点菜单时它可能失焦了）再做 */
  afterMenu(fn) {
    if (!this.editing) return;
    this.input.focus();
    fn();
  }
  replaceInput(from, to, text) {
    const v = this.input.value;
    this.input.value = v.slice(0, from) + text + v.slice(to);
    this.input.setSelectionRange(from + text.length, from + text.length);
    this.autosize();
  }
  /** 菜单里的「粘贴」：读剪贴板，走和 ⌘V 一样的粘贴处理（选中文字粘网址变链接、粘图片存附件），没人处理就插纯文字 */
  async pasteFromMenu() {
    const win = this.root.ownerDocument.defaultView ?? window;
    const clip = win.navigator.clipboard;
    const data = new win.DataTransfer();
    try {
      for (const item of await clip.read()) {
        for (const type of item.types) {
          const blob = await item.getType(type);
          if (type.startsWith("image/")) data.items.add(new win.File([blob], `pasted.${type.slice(6)}`, { type }));
          else if (type === "text/plain" || type === "text/html") data.setData(type, await blob.text());
        }
      }
    } catch {
      data.setData("text/plain", await clip.readText().catch(() => ""));
    }
    if (!this.editing || this.destroyed) return;
    const ev = new win.ClipboardEvent("paste", { clipboardData: data, cancelable: true });
    this.onPaste(ev);
    if (ev.defaultPrevented) return;
    const text = data.getData("text/plain");
    if (text) this.replaceInput(this.input.selectionStart, this.input.selectionEnd, text);
  }
  /** ⌘K：选中的文字变成 [文字]()，光标放进括号里填网址 */
  insertLink() {
    const el = this.input;
    const { selectionStart: a, selectionEnd: b, value: v } = el;
    const text = v.slice(a, b);
    el.value = `${v.slice(0, a)}[${text}]()${v.slice(b)}`;
    const pos = a + text.length + 3;
    el.setSelectionRange(pos, pos);
    this.autosize();
  }
  /** 看光标前面是不是在输 [[ 链接或 # 标签，是就弹出补全 */
  updateSuggest() {
    if (!this.editing) return this.closeSuggest();
    const el = this.input;
    if (el.composing || this.suggestPress) return;
    if (this.suggestDone !== null) {
      if (el.value === this.suggestDone) return this.closeSuggest();
      this.suggestDone = null;
    }
    {
      const v = el.value;
      const caret = el.selectionStart;
      let text = v;
      const cn = text.slice(0, caret).lastIndexOf("\u3010\u3010");
      if (cn >= 0 && text.slice(0, caret).lastIndexOf("[[") < cn) text = text.slice(0, cn) + "[[" + text.slice(cn + 2);
      if (text.slice(0, caret).endsWith("\u3011\u3011")) text = text.slice(0, caret - 2) + "]]" + text.slice(caret);
      if (text !== v) {
        el.value = text;
        el.setSelectionRange(caret, caret);
      }
    }
    const before = el.value.slice(0, el.selectionStart);
    const link = linkInput(before);
    if (link && link.kind !== "file") {
      this.closeSuggest();
      if (link.kind !== "heading" || !this.host.suggestHeadings) return;
      const heads = rankHeadings(this.host.suggestHeadings(link.path), link.query, 50);
      if (heads.length) this.openSuggestList("link", link.start, heads.map((h) => `${link.path}#${h.link}`), void 0, heads);
      return;
    }
    const tag = /(?:^|\s)#([^\s#[\]|,.;:!?，。；：！？]*)$/.exec(before);
    let kind = null;
    let query = "";
    let start = 0;
    if (link && this.host.suggestLinks) {
      kind = "link";
      query = link.query;
      start = link.start;
    } else if (!link && tag && this.host.suggestTags) {
      kind = "tag";
      query = tag[1];
      start = before.length - tag[1].length;
    }
    const dataRow = !!this.sel && this.sel.r >= headRows(this.table) && !(hasTotal(this.table) && this.sel.r === rowCount(this.table) - 1);
    if (!kind && dataRow && this.sel && colTypeOf(this.table, this.sel.c)?.t === "date") {
      this.closeSuggestList();
      this.showCalendar();
      return;
    }
    this.closeCalendar();
    const opts = dataRow && this.sel ? this.table.meta.opts?.[this.sel.c] : null;
    let multi;
    if (!kind && opts && this.sel && colTypeOf(this.table, this.sel.c)?.t === "multi") {
      const caret = el.selectionStart;
      const v = el.value;
      const segStart = Math.max(v.lastIndexOf(",", caret - 1), v.lastIndexOf("\uFF0C", caret - 1), v.lastIndexOf("\u3001", caret - 1)) + 1;
      const restSep = v.slice(caret).search(/[,，、]/);
      const segEnd = restSep < 0 ? v.length : caret + restSep;
      multi = { before: splitTags(v.slice(0, segStart)), after: splitTags(v.slice(segEnd)) };
      const q = v.slice(segStart, segEnd).trim();
      const chosen = /* @__PURE__ */ new Set([...multi.before, ...multi.after]);
      const left = Object.keys(opts).filter((x) => !chosen.has(x));
      const items2 = !q || opts[q] ? left.filter((x) => x !== q) : left.filter((x) => x.toLowerCase().includes(q.toLowerCase()));
      if (!items2.length) return this.closeSuggest();
      this.openSuggestList("option", segStart, items2, multi);
      return;
    }
    if (!kind && opts) {
      kind = "option";
      query = el.value.trim();
      start = 0;
    }
    const items = kind === "link" ? this.host.suggestLinks?.(query) ?? [] : kind === "tag" ? this.host.suggestTags?.(query) ?? [] : kind === "option" && opts ? (
      // 还是原来的值（刚开始编辑）或空着：列出全部；打了字就按字过滤
      !query || opts[query] ? Object.keys(opts) : Object.keys(opts).filter((x) => x.toLowerCase().includes(query.toLowerCase()))
    ) : [];
    if (!kind || !items.length) return this.closeSuggest();
    this.openSuggestList(kind, start, items);
  }
  /**
   * 补全列表：multi（多选列）时默认不选中任何一项，Enter 照常完成编辑，按 ↓ 才挑；
   * heads 是标题补全时每一项显示的标题和级别
   */
  openSuggestList(kind, start, items, multi, heads) {
    const doc = this.root.ownerDocument;
    let box = this.suggest?.el;
    if (!box) {
      box = doc.body.appendChild(doc.createElement("div"));
      box.addEventListener("mousedown", (e) => e.preventDefault());
      box.addEventListener("pointerleave", () => this.markSuggest());
    }
    box.className = "ggt-suggest";
    box.replaceChildren();
    const first = multi ? -1 : kind === "option" ? Math.max(0, items.indexOf(this.input.value.trim())) : 0;
    items.forEach((it, i) => {
      const row = box.appendChild(doc.createElement("div"));
      row.className = "ggt-suggest-item" + (i === first ? " is-active" : "");
      row.textContent = heads ? heads[i].name : kind === "tag" ? `#${it}` : it;
      if (heads) row.dataset.level = `H${heads[i].level}`;
      row.addEventListener("pointermove", (e) => {
        if (e.pointerType === "touch" || !e.movementX && !e.movementY) return;
        this.hoverSuggest(i);
      });
      if (kind === "option" && !multi) {
        row.addEventListener("pointerdown", (e) => {
          e.preventDefault();
          this.pressSuggest();
        });
        row.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();
          this.pickOption(it);
        });
        return;
      }
      row.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        if (this.suggest) this.suggest.index = i;
        this.acceptSuggest();
      });
    });
    const cell = this.sel && this.cellEl(this.sel);
    const r = (cell ?? this.input.el).getBoundingClientRect();
    box.setAttribute("style", `left:${Math.round(r.left)}px;top:${Math.round(r.bottom + 4)}px`);
    this.suggest = { kind, start, items, index: first, el: box, multi };
    this.scrollSuggest();
  }
  /** 列表长了能滚动：选到哪儿滚到哪儿。只滚列表自己，scrollIntoView 会连页面一起滚 */
  scrollSuggest() {
    const sg = this.suggest;
    const active = sg?.el.children[sg.index];
    if (!sg || !active) return;
    if (active.offsetTop < sg.el.scrollTop) sg.el.scrollTop = active.offsetTop;
    else if (active.offsetTop + active.offsetHeight > sg.el.scrollTop + sg.el.clientHeight) sg.el.scrollTop = active.offsetTop + active.offsetHeight - sg.el.clientHeight;
  }
  /** 高亮选中的那一项；hover 是鼠标指着、但 Enter 不会选它的那一项（多选列还没用方向键挑时），样式不一样 */
  markSuggest(hover = -1) {
    const sg = this.suggest;
    if (!sg) return;
    Array.from(sg.el.children).forEach((c, i) => {
      c.classList.toggle("is-active", i === sg.index);
      c.classList.toggle("is-hover", i === hover && i !== sg.index);
    });
  }
  /**
   * 鼠标挪到一项上：和方向键共用一个高亮，Enter 选的总是高亮的那一项。
   * 多选列还没用方向键挑时只标出来，不算选中：Enter 照常完成编辑
   */
  hoverSuggest(i) {
    const sg = this.suggest;
    if (!sg) return;
    if (sg.index >= 0) sg.index = i;
    this.markSuggest(i);
  }
  /** 按在状态选项上，到松开（click 之后）或手指滚动列表为止 */
  pressSuggest() {
    const win = this.root.ownerDocument.defaultView ?? window;
    this.suggestPress = true;
    const end = () => {
      win.removeEventListener("pointerup", end, true);
      win.removeEventListener("pointercancel", end, true);
      win.setTimeout(() => this.suggestPress = false, 0);
    };
    win.addEventListener("pointerup", end, true);
    win.addEventListener("pointercancel", end, true);
    if (this.input.composing) {
      this.root.ownerDocument.activeElement?.blur();
      this.input.focus();
    }
  }
  /** 状态列用鼠标、手指点了一个选项：填进去、保存并退出编辑，还选着这一格（和日期列点日历一样） */
  pickOption(value) {
    if (!this.editing || !this.sel) return;
    this.input.reset(value);
    this.commit();
    this.input.focus();
  }
  /** 补全列表开着时的按键：上下选、Enter / Tab 确认、Esc 关掉。处理了返回 true */
  onSuggestKey(ev) {
    const sg = this.suggest;
    if (!sg) return false;
    if (ev.key === "ArrowDown" || ev.key === "ArrowUp") {
      sg.index = sg.index < 0 && ev.key === "ArrowUp" ? sg.items.length - 1 : (sg.index + (ev.key === "ArrowDown" ? 1 : -1) + sg.items.length) % sg.items.length;
      this.markSuggest();
      this.scrollSuggest();
      return true;
    }
    if (ev.key === "Enter" || ev.key === "Tab") {
      if (sg.index < 0) {
        this.closeSuggest();
        return false;
      }
      this.acceptSuggest();
      return true;
    }
    if (ev.key === "Escape") {
      this.closeSuggest();
      return true;
    }
    return false;
  }
  acceptSuggest() {
    const sg = this.suggest;
    if (!sg) return;
    const el = this.input;
    const v = el.value;
    const caret = el.selectionStart;
    const pick = sg.items[sg.index];
    let insert = pick;
    let rest = v.slice(caret);
    if (sg.kind === "option" && sg.multi) {
      const tags = [...sg.multi.before, pick, ...sg.multi.after];
      el.value = tags.join(", ") + ", ";
      el.setSelectionRange(el.value.length, el.value.length);
      this.closeSuggest();
      this.autosize();
      this.updateSuggest();
      return;
    }
    if (sg.kind === "option") {
      el.value = pick;
      el.setSelectionRange(pick.length, pick.length);
      this.suggestDone = el.value;
      this.closeSuggest();
      this.autosize();
      return;
    }
    if (sg.kind === "link") {
      if (rest.startsWith("]]")) rest = rest.slice(2);
      insert = `${pick}]]`;
    } else insert = `${pick} `;
    el.value = v.slice(0, sg.start) + insert + rest;
    const pos = sg.start + insert.length;
    el.setSelectionRange(pos, pos);
    this.suggestDone = el.value;
    this.closeSuggest();
    this.autosize();
  }
  closeSuggest() {
    this.closeSuggestList();
    this.closeCalendar();
  }
  closeSuggestList() {
    this.suggest?.el.remove();
    this.suggest = null;
  }
  // ---------- 日期列的日历 ----------
  dailyNote() {
    return this.host.dailyNote?.() ?? null;
  }
  /** 排序日期列时读日记链接用 */
  dateParser() {
    const daily = this.dailyNote();
    return daily ? (n) => daily.parse(n) : void 0;
  }
  /** 编辑日期列的格子时在格子下面弹日历：格子里的日期选中、看它那个月；输入了新日期就跟着跳过去 */
  showCalendar() {
    if (!this.sel) return;
    const daily = this.dailyNote();
    const picked = readDate(this.input.value, daily ? (n) => daily.parse(n) : void 0);
    const key = picked ? isoDate(picked) : "";
    const now = /* @__PURE__ */ new Date();
    if (!this.cal) {
      const doc = this.root.ownerDocument;
      const el = doc.body.appendChild(doc.createElement("div"));
      el.className = "ggt-cal";
      el.addEventListener("pointerdown", (e) => e.preventDefault());
      el.addEventListener("mousedown", (e) => e.preventDefault());
      this.cal = { el, y: picked?.y ?? now.getFullYear(), m: picked?.m ?? now.getMonth() + 1, key };
    } else if (key !== this.cal.key) {
      this.cal.key = key;
      if (picked) {
        this.cal.y = picked.y;
        this.cal.m = picked.m;
      }
    }
    this.renderCalendar(picked);
  }
  renderCalendar(picked) {
    const cal = this.cal;
    if (!cal) return;
    const doc = this.root.ownerDocument;
    const el = cal.el;
    el.replaceChildren();
    const btn = (parent, cls, text, run, label) => {
      const b = parent.appendChild(doc.createElement("button"));
      b.type = "button";
      b.className = cls;
      b.textContent = text;
      if (label) b.setAttribute("aria-label", label);
      b.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        run();
      });
      return b;
    };
    const shift = (k) => {
      const d = new Date(cal.y, cal.m - 1 + k, 1);
      cal.y = d.getFullYear();
      cal.m = d.getMonth() + 1;
      this.renderCalendar(picked);
    };
    const head = el.appendChild(doc.createElement("div"));
    head.className = "ggt-cal-head";
    btn(head, "ggt-cal-nav", "\u2039", () => shift(-1), t("calPrev"));
    const title = head.appendChild(doc.createElement("span"));
    title.className = "ggt-cal-title";
    title.textContent = t("calMonth").replace("{y}", String(cal.y)).replace("{m}", String(cal.m)).replace("{M}", new Date(cal.y, cal.m - 1, 1).toLocaleString("en", { month: "long" }));
    btn(head, "ggt-cal-nav", "\u203A", () => shift(1), t("calNext"));
    const grid = el.appendChild(doc.createElement("div"));
    grid.className = "ggt-cal-grid";
    const weekStart = Number(t("calWeekStart"));
    const names = t("calWeekdays").split(",");
    for (let i = 0; i < 7; i++) grid.appendChild(doc.createElement("span")).textContent = names[(i + weekStart) % 7];
    for (const s of Array.from(grid.children)) s.className = "ggt-cal-wd";
    const first = new Date(cal.y, cal.m - 1, 1);
    const lead = (first.getDay() - weekStart + 7) % 7;
    const now = /* @__PURE__ */ new Date();
    const today = { y: now.getFullYear(), m: now.getMonth() + 1, d: now.getDate() };
    for (let i = 0; i < 42; i++) {
      const d = new Date(cal.y, cal.m - 1, 1 - lead + i);
      const v = { y: d.getFullYear(), m: d.getMonth() + 1, d: d.getDate() };
      const b = btn(grid, "ggt-cal-day", String(v.d), () => this.pickDate(v), isoDate(v));
      if (v.m !== cal.m) b.classList.add("is-other");
      if (isoDate(v) === isoDate(today)) b.classList.add("is-today");
      if (picked && isoDate(v) === isoDate(picked)) b.classList.add("is-picked");
    }
    const foot = el.appendChild(doc.createElement("div"));
    foot.className = "ggt-cal-foot";
    btn(foot, "ggt-cal-btn", t("calToday"), () => this.pickDate(today));
    btn(foot, "ggt-cal-btn", t("calClear"), () => this.pickDate(null));
    const cell = this.sel && this.cellEl(this.sel);
    const r = (cell ?? this.input.el).getBoundingClientRect();
    const vw = doc.documentElement.clientWidth;
    const vh = doc.documentElement.clientHeight;
    const box = el.getBoundingClientRect();
    const left = Math.max(8, Math.min(r.left, vw - box.width - 8));
    const top = r.bottom + 4 + box.height > vh - 8 && r.top - 4 - box.height > 8 ? r.top - 4 - box.height : r.bottom + 4;
    el.setAttribute("style", `left:${Math.round(left)}px;top:${Math.round(top)}px`);
  }
  /** 日历里点了一天（null 是清空）：按列的写法写进格子并完成编辑 */
  pickDate(v) {
    if (!this.editing || !this.sel) return;
    const ty = colTypeOf(this.table, this.sel.c);
    const daily = ty?.t === "date" && ty.f === "link" ? this.dailyNote() : null;
    this.input.reset(v ? writeDate(v, ty?.t === "date" ? ty.f : void 0, daily ? (x) => daily.name(x) : void 0) : "");
    this.commit();
    this.input.focus();
  }
  closeCalendar() {
    this.cal?.el.remove();
    this.cal = null;
  }
  // ---------- 下拉填充 ----------
  /** 按住填充柄往下 / 上 / 左 / 右拖：虚线框出要填的地方，松开按规律填上，拖出表格就加行加列 */
  fillDrag(ev) {
    const src = this.rangeRect();
    if (!src || this.host.readonly || this.shown) return;
    ev.preventDefault();
    ev.stopPropagation();
    const handle = this.fillHandle;
    try {
      handle.setPointerCapture(ev.pointerId);
    } catch {
    }
    this.root.classList.add("is-filling");
    const state = { plan: null, copy: ev.altKey };
    const rows2 = Array.from({ length: rowCount(this.table) }, (_, r) => this.lineBox(r, true));
    const cols = this.colLines();
    const indexAt = (v, lines) => lineIndexAt(v, lines, lines === cols && this.rtl, true);
    const move = (e) => {
      state.copy = e.altKey;
      this.root.classList.toggle("is-fill-copy", e.altKey);
      const r = indexAt(e.clientY, rows2);
      const c = indexAt(e.clientX, cols);
      const down = r - src.r2;
      const up2 = src.r1 - r;
      const right = c - src.c2;
      const left = src.c1 - c;
      const best = Math.max(down, up2, right, left);
      state.plan = best <= 0 ? null : best === down ? { dir: "down", count: down } : best === right ? { dir: "right", count: right } : best === up2 ? { dir: "up", count: up2 } : { dir: "left", count: left };
      this.showFillPreview(src, state.plan, rows2, cols);
    };
    const up = (e) => {
      if (e && e.type === "pointerup") state.copy = e.altKey;
      handle.removeEventListener("pointermove", move);
      handle.removeEventListener("pointerup", up);
      handle.removeEventListener("pointercancel", cancel);
      this.root.classList.remove("is-filling", "is-fill-copy");
      this.fillPreview.classList.remove("is-shown");
      const p = state.plan;
      if (!p) return;
      const { table: filledTable, filled } = fillRange(this.table, src, p.dir, p.count, state.copy);
      const table = this.keepHiddenCells(this.table, filledTable, filled);
      if (table === this.table) return;
      this.apply(table, { r: filled.r2, c: filled.c2 });
      this.anchor = { r: filled.r1, c: filled.c1 };
      this.markSel();
    };
    const cancel = () => {
      state.plan = null;
      up();
    };
    handle.addEventListener("pointermove", move);
    handle.addEventListener("pointerup", up);
    handle.addEventListener("pointercancel", cancel);
  }
  /**
   * 填充跨过隐藏的列：隐藏列里看不见的格子不改（原来的行留原来的字，新加的行空着）。
   * 横跨到看得见的列的合并格照常填
   */
  keepHiddenCells(prev, next, area) {
    const hid = this.hiddenSet();
    if (!hid.size || next === prev) return next;
    const old = rowCount(prev) - (hasTotal(prev) ? 1 : 0);
    let out = next;
    for (let c = area.c1; c <= area.c2; c++) {
      if (!hid.has(c) || c >= colCount(prev)) continue;
      for (let r = area.r1; r <= area.r2; r++) {
        if (mergeAt(next, r, c) && this.shownAt(r, c)) continue;
        out = setCell(out, r, c, r < old ? prev.cells[r]?.[c] ?? "" : "");
      }
    }
    return out;
  }
  /** 手指按住选区右下角的圆点拖：从选区左上角扩到手指下的格子，松手出菜单（合并在最上面） */
  rangeDrag(ev) {
    const src = this.rangeRect();
    if (!src || this.host.readonly) return;
    ev.preventDefault();
    ev.stopPropagation();
    this.closePopover();
    const handle = this.fillHandle;
    try {
      handle.setPointerCapture(ev.pointerId);
    } catch {
    }
    this.touched = true;
    const start = { r: src.r1, c: src.c1 };
    const rows2 = Array.from({ length: rowCount(this.table) }, (_, r) => this.lineBox(r, true));
    const cols = this.colLines();
    const indexAt = (v, lines) => lineIndexAt(v, lines, lines === cols && this.rtl);
    let last = "";
    const move = (e) => {
      const to = { r: Math.max(start.r, indexAt(e.clientY, rows2)), c: Math.max(start.c, this.visColAt(indexAt(e.clientX, cols))) };
      const key = `${to.r},${to.c}`;
      if (key === last) return;
      last = key;
      this.sel = start;
      this.anchor = null;
      this.setSel(to, false, true);
    };
    const up = (e) => {
      handle.removeEventListener("pointermove", move);
      handle.removeEventListener("pointerup", up);
      handle.removeEventListener("pointercancel", up);
      if (!e || e.type !== "pointerup" || !this.sel) return;
      const b = handle.getBoundingClientRect();
      this.openMenu(this.cellMenu(this.sel), b.left, b.bottom + 10, () => this.touchAvoid());
    };
    handle.addEventListener("pointermove", move);
    handle.addEventListener("pointerup", up);
    handle.addEventListener("pointercancel", up);
  }
  /** 选区连同右下角圆点在屏幕上的上下边：触屏菜单避开这一段 */
  touchAvoid() {
    const r = this.rangeRect();
    if (!r) return void 0;
    const a = this.cellEl({ r: r.r1, c: r.c1 })?.getBoundingClientRect();
    const f = this.fillHandle.classList.contains("is-shown") ? this.fillHandle.getBoundingClientRect() : null;
    if (!a) return void 0;
    const bottom = Math.max(this.lineBox(r.r2, true).b, f ? f.bottom + 12 : 0);
    return { top: a.top, bottom };
  }
  /**
   * 每列在屏幕上的起止（按位置找第几列用）。隐藏的列缩成前一列末尾的一条线（前面没有就是后一列开头），
   * 按位置找不会落到它上面（表格左边外面除外，见 visColAt）
   */
  colLines() {
    const hid = this.hiddenSet();
    const out = Array.from({ length: colCount(this.table) }, (_, c) => hid.has(c) ? null : this.lineBox(c, false));
    let prev = null;
    for (let c = 0; c < out.length; c++) {
      const b = out[c];
      if (b) prev = b;
      else if (prev) out[c] = this.rtl ? { a: prev.a, b: prev.a } : { a: prev.b, b: prev.b };
    }
    const next = out.find((b) => b);
    const lines = out.map((b) => b ?? (next ? this.rtl ? { a: next.b, b: next.b } : { a: next.a, b: next.a } : { a: 0, b: 0 }));
    return lines;
  }
  /** 按位置找到的列是隐藏的（只会在表格左边外面）：换成最近的看得见的列 */
  visColAt(c) {
    if (!this.hiddenSet().has(c)) return c;
    const vis = visibleCols(this.table);
    return vis.find((x) => x > c) ?? vis.filter((x) => x < c).pop() ?? c;
  }
  /** 第 i 行（或列）在屏幕上的起止 */
  lineBox(i, row) {
    if (row) {
      const tr = this.tableEl.rows[i];
      const b2 = tr?.getBoundingClientRect();
      return b2 ? { a: b2.top, b: b2.bottom } : { a: 0, b: 0 };
    }
    const b = this.colBox(i);
    return { a: b.left, b: b.right };
  }
  showFillPreview(src, plan, rows2, cols) {
    const pv = this.fillPreview;
    if (!plan) {
      pv.classList.remove("is-shown");
      return;
    }
    const ext = (lines, i) => {
      if (i < lines.length && i >= 0) return lines[i];
      const last = lines[lines.length - 1];
      const size = Math.max(20, last.b - last.a);
      const k2 = i - (lines.length - 1);
      if (lines === cols && this.rtl) return { a: last.a - k2 * size, b: last.a - (k2 - 1) * size };
      return { a: last.b + (k2 - 1) * size, b: last.b + k2 * size };
    };
    const r1 = plan.dir === "up" ? src.r1 - plan.count : plan.dir === "down" ? src.r2 + 1 : src.r1;
    const r2 = plan.dir === "down" ? src.r2 + plan.count : plan.dir === "up" ? src.r1 - 1 : src.r2;
    const c1 = plan.dir === "left" ? src.c1 - plan.count : plan.dir === "right" ? src.c2 + 1 : src.c1;
    const c2 = plan.dir === "right" ? src.c2 + plan.count : plan.dir === "left" ? src.c1 - 1 : src.c2;
    const top = ext(rows2, Math.max(0, r1)).a;
    const bottom = ext(rows2, r2).b;
    const ca = ext(cols, Math.max(0, c1));
    const cb = ext(cols, c2);
    const left = Math.min(ca.a, cb.a);
    const right = Math.max(ca.b, cb.b);
    const base = this.scroller.getBoundingClientRect();
    const k = this.scale();
    pv.setAttribute("style", `left:${(left - base.left) / k + this.scroller.scrollLeft}px;top:${(top - base.top) / k + this.scroller.scrollTop}px;width:${(right - left) / k}px;height:${(bottom - top) / k}px`);
    pv.classList.add("is-shown");
  }
  // ---------- 复制粘贴 ----------
  /** 选区里的内容（被合并盖住的格子是空的） */
  rangeGrid() {
    const r = this.rangeRect();
    if (!r) return [];
    const grid = [];
    const cols = this.rangeVisCols(r);
    for (let i = r.r1; i <= r.r2; i++) {
      const row = [];
      for (const j of cols) row.push(this.isShownAnchor(i, j) ? shownText(this.table, i, j) : "");
      grid.push(row);
    }
    return grid;
  }
  onCopy(ev, cut) {
    if (this.editing || !this.sel || !ev.clipboardData) return;
    ev.preventDefault();
    if (!this.isMulti() && this.isSecretCell(this.sel)) {
      const plain = this.host.secrets?.()?.peek(this.table.cells[this.sel.r][this.sel.c]);
      if (typeof plain === "string" && plain) {
        ev.clipboardData.setData("text/plain", plain);
        this.host.notice?.(t("encCopied"));
        clearClipboardLater(this.root.ownerDocument.defaultView ?? window, plain);
        if (cut && !this.host.readonly) this.applyKeepRange(clearCells(this.table, this.rangeCells()));
        return;
      }
    }
    const grid = this.rangeGrid();
    const r = this.rangeRect();
    ev.clipboardData.setData("text/plain", toTSV(grid));
    ev.clipboardData.setData("text/html", r ? this.styledHTML(r, this.sourceOf(r), false, true) : toHTML(grid, false));
    if (cut && !this.host.readonly) this.applyKeepRange(clearCells(this.table, this.rangeCells()));
  }
  /**
   * 带样式的 HTML：格子实际显示的底色、文字颜色、加粗、对齐、列宽、合并都写成内联样式，
   * 粘到 Word、飞书、邮件里保留样子。标上 data-ggt，粘回我们自己的表格时用纯文本（Markdown 原文）
   */
  /** 这片格子截成的表格原文（带设置注释）：至少 2 行 2 列才算一张表，不然返回 null */
  sourceOf(rect) {
    if (rect.r2 - rect.r1 < 1 || this.rangeVisCols(rect).length < 2) return null;
    return serializeTable(withoutHiddenCols(subTable(this.table, rect)));
  }
  /** 表格菜单里的复制：整张表带样式（粘到别的笔记原样还原），或者只要 Markdown 表格 */
  copyWhole(markdownOnly, cut = false) {
    if (this.editing) this.commit();
    const tb = this.table;
    const lines = markdownOnly ? serializeTable({ ...tb, meta: {} }) : serializeTable(tb);
    const text = lines.join("\n");
    const win = this.root.ownerDocument.defaultView ?? window;
    const clip = win.navigator.clipboard;
    const done = () => {
      if (cut) {
        this.host.notice?.(t("cutTableDone"));
        this.host.onDeleteTable?.();
        return;
      }
      this.host.notice?.(t(markdownOnly ? "copiedMarkdown" : "copiedTable"));
    };
    const html = this.styledHTML({ r1: 0, c1: 0, r2: rowCount(tb) - 1, c2: colCount(tb) - 1 }, lines, markdownOnly);
    const item = new win.ClipboardItem({
      "text/plain": new win.Blob([text], { type: "text/plain" }),
      "text/html": new win.Blob([html], { type: "text/html" })
    });
    void clip.write([item]).then(done);
  }
  /**
   * 复制出去的 HTML 表格（粘到 Word、飞书、邮件）。颜色一律按浅色主题取、半透明的叠在白底上算成实色：
   * 暗色主题下屏幕上的表头、标签是深底浅字，原样带过去在白纸上很难看。plain：只要表格，不带任何颜色
   */
  styledHTML(rect, source = null, plain = false, skipHidden = false) {
    const body = this.root.ownerDocument.body;
    const dark = body.classList.contains("theme-dark");
    if (dark && !plain) body.classList.replace("theme-dark", "theme-light");
    try {
      return this.buildHTML(rect, source, plain, skipHidden);
    } finally {
      if (dark && !plain) body.classList.replace("theme-light", "theme-dark");
    }
  }
  buildHTML(rect, source, plain, skipHidden = false) {
    const tb = this.table;
    const esc3 = (v) => v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    const win = this.root.ownerDocument.defaultView ?? window;
    const cols = Array.from(this.tableEl.querySelectorAll("col"));
    const hid = skipHidden ? this.hiddenSet() : /* @__PURE__ */ new Set();
    const width2 = (a, b) => {
      let n = 0;
      for (let j = a; j <= b; j++) if (!hid.has(j)) n++;
      return n;
    };
    let html = `<table data-ggt="1"${source ? sourceAttr(source) : ""} style="border-collapse:collapse">`;
    html += "<colgroup>";
    const k = this.scale();
    for (let c = rect.c1; c <= rect.c2; c++) if (!hid.has(c)) html += `<col style="width:${Math.round((cols[c] ? this.colBox(c).width || 80 * k : 80 * k) / k)}px">`;
    html += "</colgroup>";
    for (let r = rect.r1; r <= rect.r2; r++) {
      html += "<tr>";
      for (let c = rect.c1; c <= rect.c2; c++) {
        const m = mergeAt(tb, r, c);
        let span = "";
        if (hid.size) {
          if (m) {
            const first = this.visSpan(Math.max(m.c1, rect.c1), Math.min(m.c2, rect.c2))?.[0];
            if (first !== c || Math.max(m.r1, rect.r1) !== r) continue;
            const cs2 = width2(c, Math.min(m.c2, rect.c2));
            const rs2 = Math.min(m.r2, rect.r2) - r + 1;
            if (cs2 > 1) span += ` colspan="${cs2}"`;
            if (rs2 > 1) span += ` rowspan="${rs2}"`;
          } else if (hid.has(c)) continue;
        } else {
          if (m && (m.r1 !== r || m.c1 !== c) && m.r1 >= rect.r1 && m.c1 >= rect.c1) continue;
          if (m && m.r1 === r && m.c1 === c) {
            const cs2 = Math.min(m.c2, rect.c2) - c + 1;
            const rs2 = Math.min(m.r2, rect.r2) - r + 1;
            if (cs2 > 1) span += ` colspan="${cs2}"`;
            if (rs2 > 1) span += ` rowspan="${rs2}"`;
          }
        }
        const el = this.cellEl({ r, c });
        const cs = el ? win.getComputedStyle(el) : null;
        const styles = ["border:1px solid #d9d9d9", "padding:6px 10px", `vertical-align:${vAlignOf(tb, c) ?? "top"}`];
        const a = cellAlignOf(tb, r, c) ?? this.defAlign();
        if (a !== "left") styles.push(`text-align:${a}`);
        if (cs) {
          const bg = plain ? null : onWhite(cs.backgroundColor);
          if (bg && bg !== "rgb(255, 255, 255)") styles.push(`background-color:${bg}`);
          if (!plain && fgOf(tb, r, c)) styles.push(`color:${onWhite(cs.color) ?? cs.color}`);
          if (Number(cs.fontWeight) >= 600) styles.push("font-weight:600");
        }
        const size = (tb.meta.fs ?? this.defFontSize()) * (fontSizeOf(tb, r, c) ?? 1);
        if (!plain && size !== 1) styles.push(`font-size:${Math.round(size * 100)}%`);
        let inner2 = esc3(shownText(tb, r, c)).replace(/\n/g, "<br>");
        const content = el?.querySelector(".ggt-content");
        if (content && el && !el.classList.contains("is-editing")) {
          const clone = content.cloneNode(true);
          clone.querySelectorAll("input.ggt-check").forEach((b) => b.replaceWith(b.checked ? "\u2611 " : "\u2610 "));
          clone.querySelectorAll(".ggt-pill").forEach((pill, i) => {
            const orig = content.querySelectorAll(".ggt-pill")[i];
            const ps = orig && !plain ? win.getComputedStyle(orig) : null;
            if (ps) pill.setAttribute("style", `background:${onWhite(ps.backgroundColor) ?? ps.backgroundColor};color:${onWhite(ps.color) ?? ps.color};padding:0 8px;border-radius:10px`);
            else pill.removeAttribute("style");
          });
          clone.querySelectorAll("textarea").forEach((x) => x.remove());
          clone.querySelectorAll(":scope > p").forEach((para, i) => {
            if (i > 0) para.before(clone.ownerDocument.createElement("br"));
            para.replaceWith(...Array.from(para.childNodes));
          });
          inner2 = clone.innerHTML;
        }
        const tag = r < headRows(this.table) ? "th" : "td";
        html += `<${tag}${span} style="${styles.join(";")}">${inner2}</${tag}>`;
      }
      html += "</tr>";
    }
    return html + "</table>";
  }
  onPaste(ev) {
    if (!this.sel || this.host.readonly || !ev.clipboardData) return;
    if (this.editing && !this.input.composing) {
      const from = this.input.selectionStart;
      const to = this.input.selectionEnd;
      const v = this.input.value;
      const link = from !== to ? pastedLink(v.slice(from, to), ev.clipboardData.getData("text/plain")) : null;
      if (link) {
        ev.preventDefault();
        this.input.value = v.slice(0, from) + link + v.slice(to);
        this.input.setSelectionRange(from + link.length, from + link.length);
        this.autosize();
        return;
      }
    }
    const clip = this.editing ? null : tableFromClipboard(ev.clipboardData, this.root.ownerDocument, !!this.host.saveImage);
    const grid = clip?.grid ?? null;
    const image = this.host.saveImage && !(grid && (grid.length > 1 || grid[0].length > 1)) ? imageFrom(ev.clipboardData) : null;
    if (image) {
      ev.preventDefault();
      void this.pasteImage(image);
      return;
    }
    if (!grid) return;
    ev.preventDefault();
    const r = this.rangeRect() ?? { r1: this.sel.r, c1: this.sel.c, r2: this.sel.r, c2: this.sel.c };
    if (grid.length === 1 && grid[0].length === 1 && this.isMulti()) {
      let next = this.table;
      for (const p of this.rangeCells()) {
        const m = mergeAt(next, p.r, p.c);
        if (!m || m.r1 === p.r && m.c1 === p.c) next = setCell(next, p.r, p.c, grid[0][0]);
      }
      this.applyKeepRange(next);
      return;
    }
    if (clip?.images.length) void this.pasteClipImages(clip, r.r1, r.c1);
    else this.pasteClip(clip ?? { grid, merges: [], images: [] }, r.r1, r.c1);
  }
  /** 贴一张剪贴板里的表：格子、合并（#36） */
  pasteClip(clip, r0, c0) {
    const { grid } = clip;
    const hid = this.hiddenSet();
    const width2 = Math.max(...grid.map((x) => x.length));
    const to = [];
    for (let c = c0; to.length < width2; c++) if (!hid.has(c) || c >= colCount(this.table)) to.push(c);
    const span = to[to.length - 1] - c0 + 1;
    const wide = span === width2 ? grid : grid.map((row, i) => {
      const tb = this.table;
      const end = rowCount(tb) - (hasTotal(tb) && r0 < rowCount(tb) - 1 ? 1 : 0);
      const out = Array.from({ length: span }, (_, j) => r0 + i < end ? tb.cells[r0 + i]?.[c0 + j] ?? "" : "");
      row.forEach((v, k) => out[to[k] - c0] = v);
      return out;
    });
    let next = pasteGrid(this.table, r0, c0, wide);
    for (const m of clip.merges) next = mergeCells(next, { r1: m.r1 + r0, c1: to[m.c1] ?? m.c1 + c0, r2: m.r2 + r0, c2: to[m.c2] ?? m.c2 + c0 });
    this.anchor = null;
    this.apply(next, { r: r0, c: c0 });
    if (grid.length > 1 || width2 > 1) this.setSel({ r: r0 + grid.length - 1, c: to[width2 - 1] ?? c0 + width2 - 1 }, true, true);
  }
  /** 表里有嵌在网页里、在电脑上的图：先存成附件，再贴（#36） */
  async pasteClipImages(clip, r0, c0) {
    const links = [];
    for (const src of clip.images) {
      const file = await imageSrcToFile(src, this.host.localUrl?.bind(this.host));
      links.push(file ? await this.host.saveImage?.(file).catch(() => null) ?? null : null);
    }
    if (this.destroyed) return;
    if (this.editing) this.commit();
    this.pasteClip({ ...clip, grid: fillImages(clip.grid, clip.images, links), images: [] }, r0, c0);
  }
  /** 从格子里去掉一张图的嵌入 ![[文件名]]（带 |100 这类尺寸的也算），前后多出的空格一起收掉 */
  removeEmbed(p, link) {
    const cur = shownText(this.table, p.r, p.c);
    const esc3 = link.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const next = cur.replace(new RegExp(`[ \\t]?!\\[\\[${esc3}(?:\\|[^\\]]*)?\\]\\]`), "").trim();
    if (next !== cur) this.apply(editCell(this.table, p.r, p.c, next), p);
  }
  // ---------- 拖动改格子里图片的大小 ----------
  hideImgHandle() {
    if (this.imgDragging) return;
    this.imgAt = null;
    this.imgHandle.classList.remove("is-shown");
  }
  /** 鼠标移到图片上露出手柄，移开收起 */
  hoverImg(target) {
    if (this.imgHandle.contains(target)) return;
    const img = target.closest(".ggt-content img");
    if (!img) return this.hideImgHandle();
    if (this.imgAt?.img !== img || this.imgHandle.classList.contains("is-touch")) this.showImgHandle(img);
  }
  /** 给这张图放上手柄；只读、编辑着、拖选着、在原文里对不上是哪一张时不放 */
  showImgHandle(img) {
    this.hideImgHandle();
    const cell = img.closest(".ggt-cell");
    if (!cell || !this.tableEl.contains(cell) || this.host.readonly || this.editing || this.root.classList.contains("is-dragging") || this.root.classList.contains("is-resizing")) return false;
    const p = { r: Number(cell.dataset.r), c: Number(cell.dataset.c) };
    const n = this.embedIndex(img, p);
    if (n < 0) return false;
    this.imgAt = { p, n, img };
    this.placeImgHandle();
    return true;
  }
  /** 这张图是格子原文里的第几个嵌入；对不上是 -1 */
  embedIndex(img, p) {
    const content = img.closest(".ggt-content");
    if (!content) return -1;
    const all = cellEmbeds(shownText(this.table, p.r, p.c));
    const els = [...content.querySelectorAll(".internal-embed, img, iframe")].filter((e) => !e.parentElement?.closest(".internal-embed"));
    const embed = img.closest(".internal-embed");
    if (embed && !embed.classList.contains("image-embed")) return -1;
    const at = els.indexOf(embed ?? img);
    if (at < 0) return -1;
    if (els.length === all.length) return at;
    const src = (e) => e.getAttribute("src") ?? "";
    const same = els.filter((e) => src(e) === src(els[at]));
    const hits = all.flatMap((e, i) => e.link === src(els[at]) ? [i] : []);
    return hits.length === same.length ? hits[same.indexOf(els[at])] : -1;
  }
  /** 手柄放在图片右下角里面一点；图片的角滚出表格的可视区就藏起来 */
  placeImgHandle() {
    const h = this.imgHandle;
    const img = this.imgAt?.img;
    if (!img) return;
    if (!img.isConnected || this.editing) return this.hideImgHandle();
    const b = img.getBoundingClientRect();
    const sc = this.scroller.getBoundingClientRect();
    const ct = img.closest(".ggt-content")?.getBoundingClientRect();
    const bottom = ct ? Math.min(b.bottom, ct.bottom) : b.bottom;
    const base = this.root.getBoundingClientRect();
    const k = this.scale();
    h.classList.toggle("is-shown", this.imgDragging || b.width > 0 && b.right > sc.left && b.right <= sc.right + 1);
    h.classList.toggle("is-touch", this.touched);
    h.style.left = `${(b.right - base.left) / k}px`;
    h.style.top = `${(bottom - base.top) / k}px`;
  }
  startImgResize(ev) {
    const at = this.imgAt;
    if (!at || ev.button > 0 || this.host.readonly) return;
    ev.preventDefault();
    ev.stopPropagation();
    const { img } = at;
    const els = [img.closest(".internal-embed.image-embed"), img].filter((e) => !!e);
    const content = img.closest(".ggt-content");
    const others = widestEmbed(setEmbedWidth(shownText(this.table, at.p.r, at.p.c), at.n, null));
    const before = els.map((e) => ({ width: e.getAttribute("width"), height: e.getAttribute("height") }));
    const k = this.scale();
    const widthNow = () => img.getBoundingClientRect().width / k;
    const startW = widthNow();
    let w = startW;
    let moved = false;
    this.imgDragging = true;
    this.root.classList.add("is-img-resizing");
    this.resizeBar.classList.remove("is-shown");
    this.rowResizeBar.classList.remove("is-shown");
    try {
      this.imgHandle.setPointerCapture(ev.pointerId);
    } catch {
    }
    const move = (e) => {
      const dx = (e.clientX - ev.clientX) / k;
      if (!moved && Math.abs(dx) < 2) return;
      moved = true;
      w = Math.max(CELL_IMG_MIN, Math.round(startW + dx));
      for (const el of els) {
        el.setAttribute("width", String(w));
        el.removeAttribute("height");
      }
      this.syncImageSize(img);
      content?.style.setProperty("--ggt-img-w", `${Math.max(w, others)}px`);
      this.placeImgHandle();
      this.placeHandles();
    };
    const up = (e) => {
      this.imgHandle.removeEventListener("pointermove", move);
      this.imgHandle.removeEventListener("pointerup", up);
      this.imgHandle.removeEventListener("pointercancel", up);
      this.imgDragging = false;
      this.root.classList.remove("is-img-resizing");
      if (!moved) return;
      if (e.type !== "pointercancel") {
        this.saveImgWidth(Math.min(w, Math.round(widthNow())));
        return;
      }
      els.forEach((el, i) => {
        for (const a of ["width", "height"]) {
          const v = before[i][a];
          if (v === null) el.removeAttribute(a);
          else el.setAttribute(a, v);
        }
      });
      this.syncImageSize(img);
      const old = widestEmbed(shownText(this.table, at.p.r, at.p.c));
      if (old) content?.style.setProperty("--ggt-img-w", `${old}px`);
      else content?.style.removeProperty("--ggt-img-w");
      this.placeImgHandle();
    };
    this.imgHandle.addEventListener("pointermove", move);
    this.imgHandle.addEventListener("pointerup", up);
    this.imgHandle.addEventListener("pointercancel", up);
  }
  /** 把宽度写进图片链接（null 去掉宽度，回到默认大小） */
  saveImgWidth(width2) {
    const at = this.imgAt;
    if (!at || this.host.readonly) return;
    const { p, n } = at;
    const cur = shownText(this.table, p.r, p.c);
    const next = setEmbedWidth(cur, n, width2);
    if (next === cur) return;
    this.apply(editCell(this.table, p.r, p.c, next), this.touched ? void 0 : p);
    if (!this.touched) return;
    window.setTimeout(() => {
      if (this.destroyed || this.editing) return;
      const img = [...this.cellEl(p)?.querySelectorAll(".ggt-content img") ?? []].find((x) => this.embedIndex(x, p) === n);
      if (img) this.showImgHandle(img);
    }, 200);
  }
  /**
   * 看大图：能缩放、拖动，点空白处或按 Esc 关掉（见 core/image-viewer.ts）。
   * all 是同一组的图（默认这张表看得见的格子里的图，按格子顺序；隐藏的列不画格子，搜索筛掉、折叠起来的行
   * 格子还在但 display:none，不算进去）：←/→、箭头按钮、左右滑切换
   */
  openLightbox(img, all = [...this.root.querySelectorAll(".ggt-cell img")].filter((x) => x === img || x.getClientRects().length > 0)) {
    if (this.root.ownerDocument.querySelector(".ggt-lightbox")) return;
    const gallery = { items: all.map((x) => ({ src: x.dataset.full || x.currentSrc || x.src, alt: x.alt })), index: Math.max(0, all.indexOf(img)) };
    openImageViewer(img, "ggt-lightbox", { close: t("closeImage"), rotate: t("rotateImage") }, void 0, gallery);
  }
  /** 图片存好以后插进格子：编辑中插在光标处；只是选中就接在格子原有内容后面（不覆盖） */
  async pasteImage(file) {
    const p = this.sel;
    const editing = this.editing;
    const from = editing ? this.input.selectionStart : 0;
    const to = editing ? this.input.selectionEnd : 0;
    const md = await this.host.saveImage?.(file);
    if (!md || this.destroyed || !p) return;
    if (editing && this.editing && this.sel?.r === p.r && this.sel.c === p.c) {
      const v = this.input.value;
      this.input.value = v.slice(0, from) + md + v.slice(to);
      this.input.setSelectionRange(from + md.length, from + md.length);
      this.autosize();
      return;
    }
    if (this.editing) this.commit();
    const cur = shownText(this.table, p.r, p.c);
    this.apply(editCell(this.table, p.r, p.c, cur.trim() ? `${cur} ${md}` : md), p);
  }
  // ---------- 触屏 ----------
  /**
   * 手指按在格子上：轻点是选中并进入编辑（键盘弹出来），滑动是滚动（什么都不做）。
   * 按住不动半秒：选中这一格；接着不松手拖，就从这一格框选到手指下的格子（群友在路上建议：右下角的圆点太难按），
   * 松手出菜单（框选了就是选区的菜单，「合并单元格」在最上面）；按住后没拖就松手，是这一格的菜单。
   * 不在按下时 preventDefault，滚动照常；长按生效后才拦住这次触摸的滚动
   */
  touchStart(ev, p, onLink = false) {
    this.touchCancel?.();
    const doc = this.root.ownerDocument;
    const x0 = ev.clientX;
    const y0 = ev.clientY;
    let moved = false;
    let pressed = false;
    let dragged = false;
    let lastX = x0;
    let lastY = y0;
    let rows2 = [];
    let cols = [];
    let last = "";
    this.touchActive = true;
    this.touchPressed = false;
    const indexAt = (v, lines) => lineIndexAt(v, lines, lines === cols && this.rtl);
    const timer = window.setTimeout(() => {
      if (moved) return;
      pressed = true;
      this.touchPressed = true;
      this.longPressAt = performance.now();
      this.suppressClickUntil = this.longPressAt + 1e3;
      if (this.editing) this.commit();
      this.touched = true;
      this.setSel(p, false);
      this.dropKeyboard();
      const ws = doc.getSelection();
      if (ws && !ws.isCollapsed && this.tableEl.contains(ws.anchorNode)) ws.removeAllRanges();
      this.root.classList.add("is-pressing");
      try {
        navigator.vibrate?.(10);
      } catch {
      }
    }, 500);
    const measure = () => {
      rows2 = Array.from({ length: rowCount(this.table) }, (_, r) => this.lineBox(r, true));
      cols = this.colLines();
    };
    const selectAt = (x, y) => {
      const to = { r: indexAt(y, rows2), c: this.visColAt(indexAt(x, cols)) };
      const key = `${to.r},${to.c}`;
      if (key === last) return;
      last = key;
      this.sel = p;
      this.anchor = null;
      this.setSel(to, false, true);
    };
    const win = this.root.ownerDocument.defaultView ?? window;
    let raf = 0;
    const EDGE = 44;
    const EDGE_BOTTOM = 72;
    const speed = (depth, edge) => Math.ceil(Math.min(edge, Math.max(0, depth)) / edge * 16);
    const tick = () => {
      raf = 0;
      if (!dragged) return;
      let dx = 0;
      let dy = 0;
      const sc = this.scroller;
      if (sc.scrollWidth > sc.clientWidth + 1) {
        const r = sc.getBoundingClientRect();
        const offset = this.leftOffset(sc);
        if (lastX > r.right - EDGE && offset < sc.scrollWidth - sc.clientWidth - 0.5) dx = speed(lastX - (r.right - EDGE), EDGE);
        else if (lastX < r.left + EDGE && offset > 0.5) dx = -speed(r.left + EDGE - lastX, EDGE);
      }
      if (!this.outer) this.findOuter?.();
      const out = this.outer;
      if (out && out.scrollHeight > out.clientHeight + 1) {
        const r = out.getBoundingClientRect();
        const vv = win.visualViewport;
        const top = Math.max(r.top, vv ? vv.offsetTop : 0);
        const bottom = Math.min(r.bottom, vv ? vv.offsetTop + vv.height : win.innerHeight);
        if (lastY > bottom - EDGE_BOTTOM && out.scrollTop < out.scrollHeight - out.clientHeight) dy = speed(lastY - (bottom - EDGE_BOTTOM), EDGE_BOTTOM);
        else if (lastY < top + EDGE && out.scrollTop > 0) dy = -speed(top + EDGE - lastY, EDGE);
      }
      if (dx) sc.scrollLeft += dx;
      if (dy) out.scrollTop += dy;
      if (dx || dy) {
        measure();
        selectAt(lastX, lastY);
      }
      raf = win.requestAnimationFrame(tick);
    };
    const move = (e) => {
      if (e.pointerId !== ev.pointerId) return;
      if (!pressed) {
        if (Math.hypot(e.clientX - x0, e.clientY - y0) > 8) {
          moved = true;
          window.clearTimeout(timer);
        }
        return;
      }
      lastX = e.clientX;
      lastY = e.clientY;
      if (!dragged) {
        if (Math.hypot(e.clientX - x0, e.clientY - y0) < 8) return;
        dragged = true;
        this.closePopover();
        measure();
        raf = win.requestAnimationFrame(tick);
      }
      selectAt(e.clientX, e.clientY);
    };
    const block = (e) => {
      if (pressed && e.cancelable) e.preventDefault();
    };
    const noSelect = (e) => {
      if (!this.input.contains(e.target)) e.preventDefault();
    };
    const noDrag = (e) => {
      if (!this.input.contains(e.target)) e.preventDefault();
    };
    let cleaned = false;
    const cleanup = () => {
      if (cleaned) return;
      cleaned = true;
      window.clearTimeout(timer);
      if (raf) win.cancelAnimationFrame(raf);
      raf = 0;
      doc.removeEventListener("pointermove", move, true);
      doc.removeEventListener("pointerup", end, true);
      doc.removeEventListener("pointercancel", end, true);
      doc.removeEventListener("touchmove", block, true);
      doc.removeEventListener("selectstart", noSelect, true);
      doc.removeEventListener("dragstart", noDrag, true);
      this.root.classList.remove("is-pressing");
      this.touchActive = false;
      this.touchPressed = false;
      if (this.touchCancel === cleanup) this.touchCancel = null;
    };
    this.touchCancel = cleanup;
    const end = (e) => {
      if (e.pointerId !== ev.pointerId) return;
      cleanup();
      if (pressed) {
        const now = performance.now();
        this.longPressAt = now;
        this.suppressClickUntil = now + 800;
        if (e.type === "pointerup") this.suppressTouchEndUntil = now + 80;
        if (!this.sel) return;
        if (dragged) this.openMenu(this.cellMenu(this.sel), lastX, lastY + 10, () => this.touchAvoid());
        else this.openMenu(this.cellMenu(p, onLink), x0, y0, () => this.touchAvoid());
        return;
      }
      if (moved || e.type === "pointercancel" || onLink) return;
      const same = this.sel && this.sel.r === p.r && this.sel.c === p.c;
      if (same && this.editing) return;
      const img = ev.target.closest(".ggt-content img");
      if (img && this.imgAt?.img !== img) {
        this.setSel(p, false);
        this.dropKeyboard();
        if (this.showImgHandle(img)) return;
      }
      if (img) img.addEventListener("touchend", (e2) => e2.cancelable && e2.preventDefault(), { once: true, passive: false });
      this.setSel(p, true);
      this.startEdit(true);
    };
    doc.addEventListener("pointermove", move, true);
    doc.addEventListener("pointerup", end, true);
    doc.addEventListener("pointercancel", end, true);
    doc.addEventListener("touchmove", block, { capture: true, passive: false });
    doc.addEventListener("selectstart", noSelect, true);
    doc.addEventListener("dragstart", noDrag, true);
  }
  // ---------- 列宽 ----------
  /** 指针离哪条列边线（每列的右边）不到 4 像素，就把调列宽的线放到那里；不在附近就藏起来 */
  placeResizeBar(x, y) {
    const bar = this.resizeBar;
    if (this.colLocked()) {
      bar.classList.remove("is-shown", "is-touch");
      return;
    }
    bar.classList.remove("is-touch");
    const t2 = this.tableEl.getBoundingClientRect();
    let hit = -1;
    let at = 0;
    const fb = this.fillHandle.classList.contains("is-shown") ? this.fillHandle.getBoundingClientRect() : null;
    const onFill = !!fb && x >= fb.left - 4 && x <= fb.right + 4 && y >= fb.top - 4 && y <= fb.bottom + 4;
    const onMark = Array.from(this.tableEl.querySelectorAll(".ggt-hidden-mark")).some((m) => {
      const b = m.getBoundingClientRect();
      return x >= b.left && x <= b.right && y >= b.top && y <= b.bottom;
    });
    if (!onFill && !onMark && y >= t2.top && y <= t2.bottom && !this.root.classList.contains("is-dragging")) {
      const under = Array.from(this.tableEl.querySelectorAll(".ggt-cell")).find((el) => {
        const b = el.getBoundingClientRect();
        return x >= b.left - 4 && x <= b.right + 4 && y >= b.top && y <= b.bottom && el.colSpan > 1;
      });
      let c1 = under ? Number(under.dataset.c) : -1;
      let c2 = under ? c1 + under.colSpan - 1 : -1;
      const um = under ? mergeAt(this.table, Number(under.dataset.r), c1) : null;
      if (um) [c1, c2] = this.visSpan(um.c1, um.c2) ?? [um.c1, um.c2];
      const boxes = this.colBoxes();
      boxes.forEach((box, c) => {
        if (c >= c1 && c < c2 || !box.width) return;
        const end = this.rtl ? box.left : box.right;
        if (hit < 0 && Math.abs(x - end) <= 4) {
          hit = c;
          at = end;
        }
      });
    }
    if (hit < 0) {
      bar.classList.remove("is-shown");
      return;
    }
    const base = this.root.getBoundingClientRect();
    bar.dataset.c = String(hit);
    const k = this.scale();
    bar.setAttribute("style", `left:${(at - base.left) / k - 4}px;top:${(t2.top - base.top) / k}px;height:${t2.height / k}px`);
    bar.classList.add("is-shown");
  }
  /**
   * 触屏上没有「鼠标移到列边线」：点选一格后，在这一列的右边线上放一个能拖的把手（同一根调列宽的线，带个圆点），
   * 拖动改列宽、双击恢复自动列宽。只在最近一次是用手指点的、选着一格时出现（轻点进了编辑也在，拖之前先保存这一格）
   */
  placeTouchResize() {
    const bar = this.resizeBar;
    if (this.resize) return;
    const cell = this.touched && this.sel && !this.isMulti() && !this.host.readonly && !this.colLocked() ? this.cellEl(this.sel) : null;
    if (!cell || !cell.isConnected) {
      if (bar.classList.contains("is-touch")) bar.classList.remove("is-shown", "is-touch");
      return;
    }
    const c = Number(cell.dataset.c) + (cell.colSpan || 1) - 1;
    const col = this.tableEl.querySelectorAll("col")[c];
    if (!col) return;
    const t2 = this.tableEl.getBoundingClientRect();
    const base = this.root.getBoundingClientRect();
    const k = this.scale();
    const box = this.colBox(c);
    const at = this.rtl ? box.left : box.right;
    const sc = this.scroller.getBoundingClientRect();
    if (at < sc.left - 1 || at > sc.right + 1) {
      bar.classList.remove("is-shown");
      bar.classList.add("is-touch");
      return;
    }
    bar.dataset.c = String(c);
    bar.setAttribute("style", `left:${(at - base.left) / k - 4}px;top:${(t2.top - base.top) / k}px;height:${t2.height / k}px`);
    const cb = cell.getBoundingClientRect();
    bar.style.setProperty("--ggt-grip-y", `${(cb.top + cb.height / 2 - t2.top) / k}px`);
    bar.classList.add("is-shown", "is-touch");
  }
  /** 这张表锁定了列宽（见 TableMeta.lock） */
  colLocked() {
    return this.table.meta.lock === 1;
  }
  startResize(ev, handle) {
    if (this.host.readonly || this.colLocked()) return;
    ev.preventDefault();
    ev.stopPropagation();
    if (this.editing) this.commit();
    const c = Number(handle.dataset.c);
    const col = this.tableEl.querySelectorAll("col")[c];
    if (!col || Number.isNaN(c)) return;
    const k = this.scale();
    const fill = this.fillLike();
    const nextVis = visibleCols(this.table).find((x) => x > c);
    const pair = fill && nextVis !== void 0 ? nextVis : -1;
    let frozen = [];
    if (pair >= 0) {
      frozen = this.colWidths();
      const cols = Array.from(this.tableEl.querySelectorAll("colgroup > col"));
      cols.forEach((x, i) => x.style.width = `${frozen[i]}px`);
      this.tableEl.style.width = `${frozen.reduce((a, b) => a + b, 0)}px`;
      this.root.classList.add("is-fit");
    }
    this.resize = { c, startX: ev.clientX, startW: this.colBox(c).width / k, col, fitW: pair < 0 && this.root.classList.contains("is-fit") ? parseFloat(this.tableEl.style.width) || 0 : 0, scale: this.fitScale, pair, frozen, fill };
    const resizeCols = pair >= 0 ? [c, pair] : [c];
    const resizingCells = [];
    for (const row of this.grid) {
      for (const colIdx of resizeCols) {
        const el = row?.[colIdx];
        if (el && el.classList.contains("is-auto-width") && el.classList.contains("is-rh")) resizingCells.push(el);
      }
    }
    let releasedAuto = false;
    const startLeft = parseFloat(handle.style.left) || 0;
    const grip = handle.style.getPropertyValue("--ggt-grip-y");
    handle.classList.add("is-active");
    this.root.classList.add("is-resizing");
    try {
      handle.setPointerCapture(ev.pointerId);
    } catch {
    }
    const move = (e) => {
      const r = this.resize;
      if (!r) return;
      if (!releasedAuto && resizingCells.length) {
        releasedAuto = true;
        for (const el of resizingCells) el.classList.add("is-col-resizing");
      }
      let w = Math.max(40, Math.round(r.startW + (e.clientX - r.startX) / k * (this.rtl ? -1 : 1)));
      if (r.pair >= 0) {
        const both = r.frozen[r.c] + r.frozen[r.pair];
        w = Math.min(w, Math.floor(both - 40));
        const next = this.tableEl.querySelectorAll("colgroup > col")[r.pair];
        if (next) next.style.width = `${both - w}px`;
      }
      r.col.style.width = `${w}px`;
      this.placeFrozen();
      if (r.fitW) this.tableEl.style.width = `${r.fitW - r.startW + w}px`;
      const tr = this.tableEl.getBoundingClientRect();
      const base = this.root.getBoundingClientRect();
      handle.setAttribute("style", `left:${startLeft + (w - r.startW) * (this.rtl ? -1 : 1)}px;top:${(tr.top - base.top) / k}px;height:${tr.height / k}px`);
      if (grip) handle.style.setProperty("--ggt-grip-y", grip);
      this.placeHandles();
    };
    const up = () => {
      handle.removeEventListener("pointermove", move);
      handle.removeEventListener("pointerup", up);
      handle.removeEventListener("pointercancel", up);
      handle.classList.remove("is-active");
      this.root.classList.remove("is-resizing");
      if (releasedAuto) for (const el of resizingCells) el.classList.remove("is-col-resizing");
      const r = this.resize;
      this.resize = null;
      if (!r) return;
      const w = parseFloat(r.col.style.width);
      if (!(Math.abs(w - r.startW) >= 1)) {
        if (releasedAuto && r.pair < 0 && !widthOf(this.table, r.c)) r.col.style.removeProperty("width");
        this.fitCols();
        return;
      }
      if (r.pair >= 0) {
        const ws = r.frozen.slice();
        ws[r.c] = w;
        ws[r.pair] = r.frozen[r.c] + r.frozen[r.pair] - w;
        this.apply(setFit(this.visWidths(ws), true));
        return;
      }
      if (r.fill && this.fillMode()) {
        const avail2 = this.availWidth();
        const wide2 = this.root.dataset.defFit === "1" && avail2 > 0 && this.tableEl.offsetWidth > avail2 + 1;
        this.apply(setWide(setFit(this.visWidths(this.colWidths()), false), wide2));
        return;
      }
      const fit = this.root.dataset.defFit === "1";
      const avail = this.availWidth();
      const wide = fit && avail > 0 && this.tableEl.offsetWidth > avail + 1;
      if (wide) this.apply(setWide(r.scale !== 1 ? this.visWidths(this.colWidths()) : setWidth(this.table, r.c, w), true));
      else {
        const n = setWidth(this.table, r.c, Math.round(w / r.scale));
        this.apply(fit ? setWide(n, false) : n);
      }
    };
    handle.addEventListener("pointermove", move);
    handle.addEventListener("pointerup", up);
    handle.addEventListener("pointercancel", up);
  }
  // ---------- 行高 ----------
  /**
   * 指针离哪一行的下边线不到 4 像素，就把调行高的线放到那里（列宽的线出来时让给它、在填充柄上时不出）。
   * 跨几行的合并格里面的分界线不能拖
   */
  placeRowResizeBar(x, y, off = false) {
    const bar = this.rowResizeBar;
    const hide = () => {
      if (!bar.classList.contains("is-touch")) bar.classList.remove("is-shown");
    };
    if (off || this.host.readonly || this.cardMode() || this.resizeBar.classList.contains("is-shown") || this.root.classList.contains("is-dragging") || this.root.classList.contains("is-resizing")) return hide();
    const t2 = this.tableEl.getBoundingClientRect();
    const sc = this.scroller.getBoundingClientRect();
    const left = Math.max(t2.left, sc.left);
    const right = Math.min(t2.right, sc.right);
    if (x < left || x > right || y < t2.top || y > t2.bottom + 1) return hide();
    const kept = bar.classList.contains("is-shown") && !bar.classList.contains("is-touch");
    const first = kept ? null : this.firstVisibleColBox(left, right);
    if (!kept && (!first || x < first.left || x > first.right)) return hide();
    const fb = this.fillHandle.classList.contains("is-shown") ? this.fillHandle.getBoundingClientRect() : null;
    if (fb && x >= fb.left - 4 && x <= fb.right + 4 && y >= fb.top - 4 && y <= fb.bottom + 4) return hide();
    const n = this.shownRows();
    let hit = -1;
    let at = 0;
    for (let i = 0; i < n; i++) {
      const b = this.tableEl.rows[i]?.getBoundingClientRect();
      if (!b || !b.height) continue;
      if (Math.abs(y - b.bottom) <= 4) {
        hit = i;
        at = b.bottom;
        break;
      }
      if (b.top > y + 4) break;
    }
    if (hit < 0) return hide();
    const boxes = this.colBoxes();
    const c = boxes.findIndex((b) => x >= Math.min(b.left, b.right) && x <= Math.max(b.left, b.right));
    if (c >= 0 && hit + 1 < n && this.grid[hit]?.[c] && this.grid[hit][c] === this.grid[hit + 1]?.[c]) return hide();
    const base = this.root.getBoundingClientRect();
    const k = this.scale();
    bar.dataset.r = String(hit);
    bar.setAttribute("style", `left:${(left - base.left) / k}px;top:${(at - base.top) / k - 4}px;width:${(right - left) / k}px`);
    bar.classList.add("is-shown");
  }
  /**
   * 触屏上没有「鼠标移到行的下边线」（iPhone 真机上没法调行高）：点选一格后，在这一格的下边线中间放一个横着的圆点把手，
   * 上下拖改这一行（选着整几行时是这几行）的高度，双击恢复自动。把手只占圆点那一小块，不挡下一行的格子
   */
  placeTouchRowResize() {
    const bar = this.rowResizeBar;
    if (this.rowResize) return;
    const cell = this.touched && this.sel && !this.host.readonly && !this.cardMode() ? this.cellEl(this.sel) : null;
    if (!cell || !cell.isConnected) {
      if (bar.classList.contains("is-touch")) bar.classList.remove("is-shown", "is-touch");
      return;
    }
    const r = Number(cell.dataset.r) + (cell.rowSpan || 1) - 1;
    const tr = this.tableEl.rows[r];
    if (!tr) return;
    const b = tr.getBoundingClientRect();
    const cb = cell.getBoundingClientRect();
    const base = this.root.getBoundingClientRect();
    const k = this.scale();
    const sc = this.scroller.getBoundingClientRect();
    const mid = (Math.max(cb.left, sc.left) + Math.min(cb.right, sc.right)) / 2;
    bar.dataset.r = String(r);
    bar.setAttribute("style", `left:${(mid - base.left) / k - 22}px;top:${(b.bottom - base.top) / k - 4}px;width:44px`);
    bar.classList.add("is-shown", "is-touch");
  }
  /** 拖第 r 行的下边线时一起改高度的行：选着整几行（点行手柄选的）、拖的是其中一行时是这几行，否则只有这一行 */
  rowsWith(r) {
    const rect = this.isMulti() ? this.rangeRect() : null;
    const vis = visibleCols(this.table);
    if (rect && rect.c1 <= (vis[0] ?? 0) && rect.c2 >= (vis[vis.length - 1] ?? colCount(this.table) - 1) && r >= rect.r1 && r <= rect.r2) return Array.from({ length: rect.r2 - rect.r1 + 1 }, (_, i) => rect.r1 + i);
    return [r];
  }
  /** 拖动时先直接改这一行的样子（松手才写进文件） */
  liveRowHeight(r, h) {
    const tr = this.tableEl.rows[r];
    if (!tr) return;
    tr.classList.add("has-rh");
    tr.style.height = `${h}px`;
    for (const el of this.grid[r] ?? []) {
      if (!el || Number(el.dataset.r) !== r || el.rowSpan > 1) continue;
      el.classList.add("is-rh");
      el.setCssProps({ "--ggt-rh": `${h}px` });
    }
  }
  startRowResize(ev) {
    if (this.host.readonly || ev.button > 0) return;
    ev.preventDefault();
    ev.stopPropagation();
    if (this.editing) this.commit();
    const bar = this.rowResizeBar;
    const r = Number(bar.dataset.r);
    const tr = this.tableEl.rows[r];
    if (!tr || Number.isNaN(r)) return;
    const k = this.scale();
    const rows2 = this.rowsWith(r);
    const st = { r, rows: rows2, startY: ev.clientY, startH: tr.getBoundingClientRect().height / k, k };
    this.rowResize = st;
    const startTop = parseFloat(bar.style.top) || 0;
    let h = Math.round(st.startH);
    let moved = false;
    bar.classList.add("is-active");
    this.root.classList.add("is-row-resizing");
    try {
      bar.setPointerCapture(ev.pointerId);
    } catch {
    }
    const move = (e) => {
      if (!moved && Math.abs(e.clientY - st.startY) < 1) return;
      moved = true;
      h = Math.max(ROW_MIN_H, Math.round(st.startH + (e.clientY - st.startY) / k));
      for (const i of rows2) this.liveRowHeight(i, h);
      const b = tr.getBoundingClientRect();
      const base = this.root.getBoundingClientRect();
      bar.style.top = `${(b.bottom - base.top) / k - 4}px`;
      this.placeFrozen();
      this.placeHandles();
    };
    const up = () => {
      bar.removeEventListener("pointermove", move);
      bar.removeEventListener("pointerup", up);
      bar.removeEventListener("pointercancel", up);
      bar.classList.remove("is-active");
      this.root.classList.remove("is-row-resizing");
      this.rowResize = null;
      if (!moved) {
        if (bar.classList.contains("is-touch")) {
          const now = Date.now();
          if (now - this.rowGripTap < 400) {
            this.rowGripTap = 0;
            this.applyKeepRange(setRowHeight(this.table, rows2, null));
          } else this.rowGripTap = now;
        }
        return;
      }
      bar.classList.remove("is-shown");
      if (Math.abs(h - st.startH) < 1) {
        bar.style.top = `${startTop}px`;
        this.render();
        return;
      }
      this.applyKeepRange(setRowHeight(this.table, rows2, h));
    };
    bar.addEventListener("pointermove", move);
    bar.addEventListener("pointerup", up);
    bar.addEventListener("pointercancel", up);
  }
  // ---------- 选区统计 ----------
  /**
   * 选了一片格子时，表格底下显示这一片的求和、平均、计数、最大、最小（小红书反馈：想知道某一列其中几行的合计）。
   * 只是显示，不改笔记；点数字复制。没有一格是数就不显示。表格很长时这条贴在可视区底边
   */
  placeStats() {
    const el = this.statsEl;
    const off = () => {
      if (!this.root.classList.contains("has-stats")) return;
      this.root.classList.remove("has-stats");
      el.replaceChildren();
    };
    if (!this.isMulti() || this.cardMode() || this.editing) return off();
    const seen = /* @__PURE__ */ new Set();
    const cells = [];
    for (const p of this.rangeCells()) {
      const q = this.canon(p);
      const id = `${q.r},${q.c}`;
      if (seen.has(id)) continue;
      seen.add(id);
      cells.push(q);
    }
    const st = rangeStats(this.table, cells);
    if (!st.nums) return off();
    const key = JSON.stringify(st);
    if (el.dataset.key === key && this.root.classList.contains("has-stats")) return;
    el.dataset.key = key;
    const doc = this.root.ownerDocument;
    const bar = doc.createElement("div");
    bar.className = "ggt-stats-bar";
    bar.title = t("statsTitle");
    const items = [
      ["sum", st.sum],
      ["avg", st.avg],
      ["count", String(st.count)],
      ["min", st.min],
      ["max", st.max]
    ];
    for (const [k, v] of items) {
      const b = bar.appendChild(doc.createElement("button"));
      b.type = "button";
      b.className = "ggt-stat";
      b.dataset.k = k;
      b.tabIndex = -1;
      b.appendChild(doc.createElement("span")).className = "ggt-stat-label";
      b.firstChild.textContent = t(`calc_${k}`);
      const val = b.appendChild(doc.createElement("span"));
      val.className = "ggt-stat-val";
      val.textContent = v;
      b.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        const win = doc.defaultView ?? window;
        void win.navigator.clipboard.writeText(v).then(() => this.host.notice?.(t("statCopied").replace("{v}", v)));
      });
    }
    bar.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      e.stopPropagation();
    });
    el.replaceChildren(bar);
    this.root.classList.add("has-stats");
    this.root.style.setProperty("--ggt-stats-w", `${bar.offsetWidth / this.scale() + 8}px`);
  }
  // ---------- 手柄、加号 ----------
  handle(cls, label, icon) {
    const doc = this.root.ownerDocument;
    const el = this.root.appendChild(doc.createElement("button"));
    el.type = "button";
    el.className = `ggt-handle ${cls}`;
    el.dataset.ignoreSwipe = "true";
    el.setAttribute("aria-label", label);
    el.tabIndex = -1;
    if (this.host.setIcon) this.host.setIcon(el, icon);
    else el.textContent = cls.includes("row") ? "\u22EE" : "\u22EF";
    const row = cls.includes("row");
    el.addEventListener("pointerdown", (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      if (ev.button !== 0 || el.dataset.r === void 0) return;
      const p = { r: Number(el.dataset.r), c: Number(el.dataset.c) };
      this.handleDrag(ev, el, row, p);
    });
    el.addEventListener("click", (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
    });
    el.addEventListener("touchstart", (ev) => ev.stopPropagation(), { passive: false });
    el.addEventListener("touchmove", (ev) => {
      ev.stopPropagation();
      if (ev.cancelable) ev.preventDefault();
    }, { passive: false });
    el.addEventListener("touchend", (ev) => {
      ev.stopPropagation();
      if (ev.cancelable) ev.preventDefault();
    }, { passive: false });
    return el;
  }
  /** 按住行 / 列手柄：拖出去超过几像素就是拖动换位置，否则松开时打开菜单 */
  handleDrag(ev, handle, row, p) {
    if (this.editing) this.commit();
    const x0 = ev.clientX;
    const y0 = ev.clientY;
    const tb = this.table;
    const rect = row && this.rangeRect();
    const block = rect && rect.r1 < rect.r2 && rect.r1 <= p.r && p.r <= rect.r2 ? rect : null;
    const from = block?.r1 ?? (row ? p.r : p.c);
    const end = block?.r2 ?? from;
    const size = end - from + 1;
    const top = headRows(tb);
    const last = rowCount(tb) - 1 - (hasTotal(tb) ? 1 : 0);
    const blocked = (before) => {
      if (!row) return false;
      const reason = this.shown !== null ? "whyFiltering" : from < top || end > last ? "whyMoveFixedRow" : rowMoveCrossesMerge(tb, from, end, before) ? "whyMoveRowMerge" : null;
      if (reason) this.host.notice?.(t(reason));
      return !!reason;
    };
    let dragging = false;
    let target = null;
    const doc = this.root.ownerDocument;
    const line = doc.createElement("div");
    line.className = "ggt-drop-line" + (row ? " is-row" : " is-col");
    try {
      handle.setPointerCapture(ev.pointerId);
    } catch {
    }
    const marked = () => {
      if (!row) return this.tableEl.querySelectorAll(`.ggt-cell[data-c="${from}"]`);
      const cells = [];
      for (let r = from; r <= end; r++) cells.push(...this.tableEl.rows[r].querySelectorAll(".ggt-cell"));
      return cells;
    };
    const joined = /* @__PURE__ */ new Set();
    const slotAt = (x, y) => {
      if (row) {
        const rows2 = this.tableEl.rows;
        let before = top;
        while (before <= last) {
          let bottom = before;
          while (bottom < last && joined.has(bottom + 1)) bottom++;
          const start = rows2[before].getBoundingClientRect().top;
          const finish = rows2[bottom].getBoundingClientRect().bottom;
          if (y < (start + finish) / 2) break;
          before = bottom + 1;
        }
        const at = before > last ? rows2[last].getBoundingClientRect().bottom : rows2[before].getBoundingClientRect().top;
        const index = before <= from ? before : before <= end + 1 ? from : before - size;
        return { index, at };
      }
      const keys = visibleCols(tb);
      const found = keys.map((k) => ({ k, b: this.cellEl({ r: 0, c: k })?.getBoundingClientRect() }));
      const hits = found.filter((x2) => !!x2.b);
      for (const { k, b } of hits) {
        const mid = b.left + b.width / 2;
        if (this.rtl ? x > mid : x < mid) return { index: k > from ? k - 1 : k, at: this.rtl ? b.right : b.left };
      }
      const tail = hits[hits.length - 1];
      return { index: tail.k, at: this.rtl ? tail.b.left : tail.b.right };
    };
    const move = (e) => {
      if (this.table !== tb) return cancel();
      if (!dragging) {
        if (Math.hypot(e.clientX - x0, e.clientY - y0) < (ev.pointerType === "touch" ? 8 : 5)) return;
        if (blocked()) return cancel();
        if (row) {
          for (const m of merges(tb)) {
            for (let i = m.r1 + 1; i <= m.r2; i++) joined.add(i);
          }
        }
        dragging = true;
        this.root.classList.add("is-dragging");
        for (const c of marked()) c.classList.add("is-drag-source");
        this.root.appendChild(line);
      }
      const { index, at } = slotAt(e.clientX, e.clientY);
      target = index;
      const base = this.root.getBoundingClientRect();
      const t2 = this.tableEl.getBoundingClientRect();
      const k = this.scale();
      if (row) line.setAttribute("style", `top:${(at - base.top) / k - 1}px;left:${(t2.left - base.left) / k}px;width:${t2.width / k}px`);
      else line.setAttribute("style", `left:${(at - base.left) / k - 1}px;top:${(t2.top - base.top) / k}px;height:${t2.height / k}px`);
    };
    const up = () => {
      handle.removeEventListener("pointermove", move);
      handle.removeEventListener("pointerup", up);
      handle.removeEventListener("pointercancel", cancel);
      line.remove();
      this.root.classList.remove("is-dragging");
      for (const c of marked()) c.classList.remove("is-drag-source");
      if (!dragging) {
        if (this.editing) this.commit();
        this.anchor = row ? { r: p.r, c: this.visColAt(0) } : { r: 0, c: p.c };
        this.sel = row ? { r: p.r, c: visibleCols(this.table).pop() ?? colCount(this.table) - 1 } : { r: this.shownRows() - 1, c: p.c };
        this.lineSel = true;
        this.markSel();
        const touch = ev.pointerType === "touch";
        if (touch) {
          this.touched = true;
          doc.activeElement?.blur?.();
        } else this.input.focus();
        const rect2 = handle.getBoundingClientRect();
        const avoidAt = touch ? () => {
          const win = doc.defaultView ?? window;
          const vv = win.visualViewport;
          const vTop = vv ? vv.offsetTop : 0;
          const vBottom = vv ? vv.offsetTop + vv.height : doc.documentElement.clientHeight;
          return handleAvoidBox(handle.getBoundingClientRect(), vTop, vBottom);
        } : void 0;
        this.openMenu(row ? this.rowMenu(p) : this.colMenu(p), rect2.left, rect2.bottom + 4, avoidAt, void 0, touch);
        return;
      }
      if (this.table !== tb || target === null || target === from) return;
      if (!row) return this.apply(moveCol(tb, from, target), { r: p.r, c: target });
      if (blocked(target > from ? target + size : target)) return;
      const next = moveRows(tb, from, end, target);
      const sel = { r: target + size - 1, c: block?.c2 ?? p.c };
      this.apply(next, ev.pointerType === "touch" ? void 0 : sel);
      if (ev.pointerType === "touch") this.setSel(sel, false);
      if (block) {
        this.anchor = { r: target, c: block.c1 };
        this.markSel();
      }
    };
    const cancel = () => {
      dragging = false;
      target = null;
      handle.removeEventListener("pointermove", move);
      handle.removeEventListener("pointerup", up);
      handle.removeEventListener("pointercancel", cancel);
      line.remove();
      this.root.classList.remove("is-dragging");
      for (const c of marked()) c.classList.remove("is-drag-source");
    };
    handle.addEventListener("pointermove", move);
    handle.addEventListener("pointerup", up);
    handle.addEventListener("pointercancel", cancel);
  }
  addButton(cls, label, run) {
    const doc = this.root.ownerDocument;
    const el = this.root.appendChild(doc.createElement("button"));
    el.type = "button";
    el.className = `ggt-add ${cls}`;
    el.setAttribute("aria-label", label);
    el.tabIndex = -1;
    if (this.host.setIcon) this.host.setIcon(el, "plus");
    else el.textContent = "+";
    el.addEventListener("pointerdown", (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
    });
    el.addEventListener("click", (ev) => {
      ev.preventDefault();
      if (this.host.readonly) return;
      if (this.editing) this.commit();
      run();
    });
    return el;
  }
  /** 行手柄放在悬停（或选中）那一行的左边框上，列手柄放在那一列的上边框上 */
  /** 滚动区域在屏幕上看得见的那一块（表格横向 / 纵向滚动时，手柄不能跟着跑到外面去） */
  visibleBox() {
    const sc = this.scroller;
    const r = sc.getBoundingClientRect();
    const k = this.scale();
    const left = r.left + sc.clientLeft * k;
    const top = r.top + sc.clientTop * k;
    return { left, top, right: left + sc.clientWidth * k, bottom: top + sc.clientHeight * k };
  }
  placeHandles() {
    const vis = this.visibleBox();
    {
      const base2 = this.root.getBoundingClientRect();
      const tr = this.tableEl.getBoundingClientRect();
      const k2 = this.scale();
      this.syncDir();
      const x = this.rtl ? Math.min(tr.right, vis.right) : Math.max(tr.left, vis.left);
      const y = Math.max(tr.top, vis.top);
      this.cornerBtn.setAttribute("style", `left:${(x - base2.left) / k2}px;top:${(y - base2.top) / k2}px`);
      if (this.fsBtn) {
        const fx = this.rtl ? Math.max(tr.left, vis.left) : Math.min(tr.right, vis.right);
        this.fsBtn.setAttribute("style", `left:${(fx - base2.left) / k2}px;top:${(y - base2.top) / k2}px`);
      }
    }
    const off = () => {
      this.rowHandle.classList.remove("is-shown");
      this.colHandle.classList.remove("is-shown");
    };
    if (this.host.readonly || this.resize) return off();
    const head = Math.max(1, headRows(this.table));
    const h = this.hover;
    const line = this.lineSel && this.anchor && this.sel ? { a: this.anchor, b: this.sel } : null;
    const lineRow = line && line.a.r === line.b.r ? { r: line.a.r, c: 0 } : null;
    const lineCol = line && line.a.c === line.b.c ? { r: 0, c: line.a.c } : null;
    const touchSel = this.touched && !h ? this.sel : null;
    const atRowStart = (q) => {
      if (q.c === 0) return true;
      let covered = true;
      for (let c = 0; c < q.c && covered; c++) covered = isCovered(this.table, q.r, c) || this.hiddenSet().has(c);
      if (covered) return true;
      const el = this.cellEl(q);
      if (!el) return false;
      const b = el.getBoundingClientRect();
      return this.rtl ? b.right >= vis.right - 1 : b.left <= vis.left + 1;
    };
    const rowP = this.folded() ? null : (h && atRowStart(h) ? h : null) ?? lineRow ?? touchSel;
    const colP = (h && h.r < head ? h : null) ?? lineCol ?? touchSel;
    this.rowHandle.classList.toggle("is-shown", !!rowP);
    this.colHandle.classList.toggle("is-shown", !!colP);
    const base = this.root.getBoundingClientRect();
    const k = this.scale();
    if (rowP) {
      const first = this.tableEl.rows[rowP.r];
      if (!first) this.rowHandle.classList.remove("is-shown");
      else {
        const fr = first.getBoundingClientRect();
        const rowMid = fr.top + fr.height / 2;
        if (rowMid < vis.top || rowMid > vis.bottom) this.rowHandle.classList.remove("is-shown");
        this.rowHandle.style.top = `${(rowMid - base.top) / k}px`;
        this.rowHandle.style.left = `${((this.rtl ? Math.min(fr.right, vis.right) : Math.max(fr.left, vis.left)) - base.left) / k}px`;
        this.rowHandle.dataset.r = String(rowP.r);
        const total = hasTotal(this.table) && rowP.r === rowCount(this.table) - 1;
        this.rowHandle.classList.toggle("is-fixed", rowP.r < headRows(this.table) || total || this.shown !== null);
        this.rowHandle.dataset.c = String(rowP.c);
      }
    }
    if (colP) {
      const headCell = this.cellEl({ r: 0, c: colP.c });
      if (!headCell) this.colHandle.classList.remove("is-shown");
      else {
        const hr = headCell.getBoundingClientRect();
        const l = Math.max(hr.left, vis.left);
        const r = Math.min(hr.right, vis.right);
        const halfW = this.colHandle.offsetWidth * k / 2;
        if (r <= l) this.colHandle.classList.remove("is-shown");
        const colMid = Math.min(Math.max(r > l ? (l + r) / 2 : vis.left, vis.left + halfW), vis.right - halfW);
        this.colHandle.style.left = `${(colMid - base.left) / k}px`;
        const outerRect = this.outer ? this.outer.getBoundingClientRect() : null;
        const outerTop = outerRect ? outerRect.top + this.stickyInset(outerRect) : -Infinity;
        const half = this.colHandle.offsetHeight * k / 2 + 1;
        const top = Math.max(hr.top, vis.top, outerTop + half);
        this.colHandle.style.top = `${(top - base.top) / k}px`;
        this.colHandle.dataset.r = String(colP.r);
        this.colHandle.dataset.c = String(colP.c);
      }
    }
  }
  /** 滚动中：忘掉悬停的格子、藏起手柄（菜单开着、整行整列选着的不动） */
  hideHandlesForScroll() {
    this.scrolledAt = performance.now();
    if (this.popover) return;
    this.hover = null;
  }
  // ---------- 菜单 ----------
  /** 整张表的菜单（左上角按钮） */
  // ---------- 搜索（#24） ----------
  /** 打开表格上面的搜索栏（开着就把光标放进去）；输入的字只用来筛选显示，不写进笔记 */
  openFilter() {
    if (this.editing) this.commit();
    this.closePopover();
    if (this.filterBar) {
      this.filterBar.input.focus();
      this.filterBar.input.select();
      return;
    }
    const doc = this.root.ownerDocument;
    const el = doc.createElement("div");
    el.className = "ggt-filter";
    for (const type of ["pointerdown", "mousedown", "click", "dblclick", "contextmenu"]) el.addEventListener(type, (ev) => ev.stopPropagation());
    const icon = el.appendChild(doc.createElement("span"));
    icon.className = "ggt-filter-icon";
    if (this.host.setIcon) this.host.setIcon(icon, "search");
    else icon.textContent = "\u2315";
    const input = el.appendChild(doc.createElement("input"));
    input.type = "search";
    input.className = "ggt-filter-input";
    input.placeholder = t("filterPlaceholder");
    input.setAttribute("aria-label", t("searchRows"));
    input.spellcheck = false;
    const count = el.appendChild(doc.createElement("span"));
    count.className = "ggt-filter-count";
    const close = el.appendChild(doc.createElement("button"));
    close.type = "button";
    close.className = "ggt-filter-close";
    close.setAttribute("aria-label", t("filterClose"));
    if (this.host.setIcon) this.host.setIcon(close, "x");
    else close.textContent = "\xD7";
    close.addEventListener("click", () => this.closeFilter());
    input.addEventListener("input", () => this.setFilter(input.value));
    input.addEventListener("keydown", (ev) => {
      ev.stopPropagation();
      if (ev.isComposing) return;
      if (ev.key === "Escape") {
        ev.preventDefault();
        this.closeFilter();
      } else if (ev.key === "Enter" || ev.key === "ArrowDown") {
        ev.preventDefault();
        const r = this.shown ? [...this.shown].filter((x) => x >= headRows(this.table)).sort((a, b) => a - b)[0] : void 0;
        if (r !== void 0 && !this.cardMode()) this.setSel({ r, c: this.sel?.c ?? 0 }, true);
      }
    });
    for (const type of ["keyup", "keypress", "beforeinput", "paste", "copy", "cut"]) input.addEventListener(type, (ev) => ev.stopPropagation());
    this.root.insertBefore(el, this.scroller);
    this.filterBar = { el, input, count };
    if (this.folded()) this.localUnfold = true;
    this.setFilter("");
    input.focus();
  }
  /** 关掉搜索栏，所有行都显示回来 */
  closeFilter() {
    if (!this.filterBar) return;
    this.filterBar.el.remove();
    this.filterBar = null;
    this.shown = null;
    this.render();
    if (this.sel) this.setSel(this.sel, true);
    this.placeHandles();
  }
  setFilter(query) {
    this.shown = filterRows(this.table, query);
    if (this.sel && this.shown && !this.shown.has(this.sel.r)) this.sel = null;
    this.anchor = null;
    this.render();
    this.updateFilterCount();
    this.placeHandles();
  }
  /** 表从外面变了：行列数变了就按现在的字重新筛（只改了格子的不重筛，改着的那一行不会一下子消失） */
  refilter(prev) {
    if (!this.filterBar || !this.shown) return;
    const tb = this.table;
    const rows2 = rowCount(tb);
    if ([...this.shown].some((r) => r >= rows2) || this.shownRowsAt !== rows2 || prev.meta.hide?.join() !== tb.meta.hide?.join()) {
      this.shown = filterRows(tb, this.filterBar.input.value);
      if (this.sel && this.shown && !this.shown.has(this.sel.r)) this.sel = null;
      this.shownRowsAt = rows2;
    }
    this.updateFilterCount();
  }
  updateFilterCount() {
    const bar = this.filterBar;
    if (!bar) return;
    const tb = this.table;
    this.shownRowsAt = rowCount(tb);
    const head = headRows(tb);
    const total = hasTotal(tb) ? 1 : 0;
    const all = rowCount(tb) - head - total;
    if (!this.shown) {
      bar.count.textContent = "";
      return;
    }
    const n = [...this.shown].filter((r) => r >= head && !(total && r === rowCount(tb) - 1)).length;
    bar.count.textContent = t("filterCount").replace("{n}", String(n)).replace("{total}", String(all)) + (total ? t("filterTotalNote") : "");
    bar.el.classList.toggle("is-empty", n === 0);
  }
  columnVisibilityItems() {
    const hidden = this.hiddenSet();
    const labels = cardLabels(this.table);
    const visible = labels.length - hidden.size;
    return [
      {
        title: t("showAllCols").replace("{n}", String(hidden.size)),
        icon: "eye",
        disabled: !hidden.size,
        run: () => this.applyKeepRange(setHidden(this.table, hiddenCols(this.table), false))
      },
      { separator: true },
      ...labels.map((label, c) => {
        const checked = !hidden.has(c);
        return {
          title: label || colName(c),
          checked,
          disabled: checked && visible === 1,
          why: t("whyLastCol"),
          run: () => {
            if (checked) this.hideColumns([c]);
            else this.applyKeepRange(setHidden(this.table, [c], false));
          }
        };
      })
    ];
  }
  tableMenu() {
    const tb = this.table;
    const keep = (next) => this.applyKeepRange(next);
    const lockedWhy = this.lockedWhy();
    const defStyle = this.root.dataset.defPreset ?? "default";
    const look = (style) => ({
      chipText: t(`style_${style}`),
      chipGap: false,
      rowLabel: style === TABLE_STYLES[0] ? t("tableStyle") : void 0,
      // 设置里选的那个带小圆点：点它就回到跟着设置走
      chipDot: style === defStyle,
      title: t(`style_${style}`) + (style === defStyle ? t("styleIsDefault") : "") + t("styleTipSep") + t(`styleTip_${style}`),
      checked: (tb.meta.style ?? defStyle) === style,
      run: () => keep(setTableLook(this.table, { style: style === defStyle ? null : style }))
    });
    const defDensity = this.root.dataset.defDensity ?? "comfortable";
    const dens = (density, i) => ({
      chipText: t(`density_${density}`),
      chipGap: false,
      chipDot: density === defDensity,
      rowLabel: i === 0 ? t("rowSpacing") : void 0,
      title: t(`density_${density}`) + (density === defDensity ? t("styleIsDefault") : ""),
      checked: (tb.meta.density ?? defDensity) === density,
      run: () => keep(setTableLook(this.table, { density: density === defDensity ? null : density }))
    });
    const widthChips = () => {
      const w = tb.meta.w ?? [];
      const all = colCount(tb) > 0 && Array.from({ length: colCount(tb) }, (_, c) => w[c]).every((x) => x != null);
      const ws = all ? w.slice(0, colCount(tb)) : [];
      const fit = tb.meta.fit === 1;
      const even = all && !fit && Math.max(...ws) - Math.min(...ws) <= 1;
      const auto = !w.some((x) => x != null) && !fit;
      return [
        { chipText: t("widthChipAuto"), chipGap: false, rowLabel: t("colWidthRow"), title: t("autoWidthAll"), checked: auto, ...lockedWhy, run: () => keep(autoWidthAll(this.table)) },
        // 平均：按眼前的总宽平分、写成像素，不再撑满
        { chipText: t("widthChipEven"), chipGap: false, title: t("distributeCols"), checked: even, ...lockedWhy, run: () => keep(setFit(this.visWidths(this.colWidths().map((_, _i, all2) => all2.reduce((a, b) => a + b, 0) / Math.max(1, all2.length - this.hiddenSet().size))), false)) },
        // 撑满：按现在的正文宽度算成像素写进 w（旧版本照常显示），再记上 fit，以后按正文宽度放大缩小
        { chipText: t("widthChipFit"), chipGap: false, title: t("fitWidth"), checked: fit, ...lockedWhy, run: () => keep(setFit(this.visWidths(this.fitWidths()), true)) }
      ];
    };
    const align = (a, title, icon) => ({
      title,
      icon,
      inline: true,
      checked: tb.align.every((x) => (x ?? this.defAlign()) === a),
      run: () => keep(alignAll(this.table, a))
    });
    return [
      // 全屏、搜索、显示列、卡片视图放一排（整表菜单在 800 高的窗口里不能滚，不能再加高）
      ...this.host.fullscreen && !this.inFullscreen ? [{ title: t("fullscreen"), icon: "maximize-2", inline: true, run: () => this.openFullscreen() }] : [],
      { title: t("searchRows"), icon: "search", inline: true, run: () => this.openFilter() },
      {
        title: t("showCols"),
        icon: "columns-3",
        inline: true,
        inlineText: true,
        run: () => {
          if (this.host.readonly) return;
          const { x, y } = this.menuAt;
          this.openMenu(this.columnVisibilityItems(), x, y, void 0, () => this.columnVisibilityItems());
        }
      },
      ...this.host.cards ? [{ title: t("cardView"), icon: "layout-grid", inline: true, run: () => this.setView(true) }] : [],
      // 有隐藏的列时才出现（菜单平时不加高）
      ...hiddenCols(tb).length ? [{ title: t("showAllCols").replace("{n}", String(hiddenCols(tb).length)), icon: "eye", run: () => keep(setHidden(this.table, hiddenCols(this.table), false)) }] : [],
      { separator: true },
      // 外观：样式、斑马纹、行距、文字大小、对齐。名字都写在左边对成一列（菜单渲染时量最宽的那个），不再单占一行
      ...TABLE_STYLES.map((x) => look(x)),
      ...TABLE_DENSITIES.map((x, i) => dens(x, i)),
      // 选到设置里的默认就去掉表格自己的（跟着设置走）；其余的写进表格，包括「正常」
      ...this.sizeItems(t("tableFontSize"), tb.meta.fs ?? this.defFontSize(), (v) => keep(setTableFontSize(this.table, v)), this.defFontSize()),
      { ...align("left", t("alignAllLeft"), "align-left"), rowLabel: t("align") },
      align("center", t("alignAllCenter"), "align-center"),
      align("right", t("alignAllRight"), "align-right"),
      ...["top", "middle", "bottom"].map((v) => {
        const val = v === "top" ? null : v;
        return {
          title: t(`vAlignAll_${v}`),
          icon: V_ICONS[v],
          inline: true,
          checked: Array.from({ length: colCount(tb) }, (_, c) => vAlignOf(tb, c)).every((x) => x === val),
          run: () => keep(vAlignAll(this.table, val))
        };
      }),
      // 列宽也是多选一：自动（没设列宽、按内容排，默认）/ 平均（各列一样宽）/ 撑满（加起来正好是页面宽度）；
      // 自己拖过的三个都不亮。平均、撑满点了是按现在的页面宽度算好写进去
      ...widthChips(),
      // 表头行数排成一排（0～5，超过 5 行时追加当前值），菜单矮一些，矮窗口里不用滚。0 是没有表头
      ...(() => {
        const curHead = headRows(tb);
        const headChoices = Array.from({ length: MAX_HEAD_ROWS + 1 }, (_, i) => i);
        if (curHead > MAX_HEAD_ROWS) headChoices.push(curHead);
        return headChoices.map((i) => ({
          chipText: String(i),
          rowLabel: i === 0 ? t("headerRows") : void 0,
          title: i === 0 ? t("headerRowsNone") : t("headerRowsN").replace("{n}", String(i)),
          checked: curHead === i,
          disabled: curHead !== i && !canSetHead(tb, i),
          why: rowCount(tb) - i < 1 ? t("whyHeadRowsFew").replace("{n}", String(i)) : t("whyHeadRowsMerge").replace("{n}", String(i)),
          run: () => keep(setTableLook(this.table, { head: i }))
        }));
      })(),
      ...this.captionItems(),
      { separator: true },
      // 开关都是打勾的行，放在一起：斑马纹、折叠、标题列、冻结、锁定列宽
      // 斑马纹是另一个开关，哪种样式都能加（#28）；切到和设置一样时就去掉表格自己的，跟着设置走
      {
        title: t("zebra"),
        icon: "rows-3",
        checked: this.zebraOn(),
        run: () => {
          const next = !this.zebraOn();
          keep(setTableLook(this.table, { zebra: next === (this.root.dataset.defZebra === "1") ? null : next }));
        }
      },
      {
        title: t("foldTable"),
        icon: "chevrons-down-up",
        checked: tb.meta.fold === 1,
        disabled: tb.meta.fold !== 1 && (headRows(tb) === 0 || rowCount(tb) <= headRows(tb)),
        why: headRows(tb) === 0 ? t("whyFoldNoHead") : t("whyFoldNoRows"),
        run: () => {
          this.localUnfold = false;
          keep(setFolded(this.table, this.table.meta.fold !== 1));
        }
      },
      { title: t("headerColumn"), icon: "panel-left", checked: !!tb.meta.headerCol, run: () => keep(setTableLook(this.table, { headerCol: !this.table.meta.headerCol })) },
      // 冻结是标题列的选项：标题列开着才出现
      // 从列菜单冻结了好几列时也算勾着：再点一下是取消冻结
      ...tb.meta.headerCol ? [{ title: t("freezeHeaderCol"), icon: "pin", checked: frozenCols(tb) > 0, run: () => keep(frozenCols(this.table) > 0 ? setFreeze(this.table, null) : setTableLook(this.table, { freeze: true })) }] : [],
      // 撑满的表锁上：锁成眼前看到的宽度（setColLock 去掉撑满），以后电脑、手机都按这个宽度
      { title: t("lockColWidth"), icon: "lock", checked: tb.meta.lock === 1, run: () => keep(setColLock(this.table.meta.lock !== 1 && this.fillMode() ? this.visWidths(this.colWidths()) : this.table, this.table.meta.lock !== 1)) },
      { separator: true },
      { title: t("copyTable"), icon: "copy", run: () => this.copyWhole(false) },
      // 移动表格用：复制整张表（带样式）再删掉。不能删表的地方（没有删除入口）不出现
      ...this.host.onDeleteTable ? [{ title: t("cutTable"), icon: "scissors", run: () => this.copyWhole(false, true) }] : [],
      { title: t("copyMarkdown"), icon: "file-code", run: () => this.copyWhole(true) },
      ...this.host.exportCsv ? [{ title: t("exportCsv"), icon: "download", run: () => this.exportCsv() }] : [],
      ...Object.keys(tb.meta.bg ?? {}).length || Object.keys(tb.meta.fg ?? {}).length ? [{ title: t("clearAllBg"), icon: "paintbrush", run: () => keep(clearAllBg(this.table)) }] : [],
      ...this.host.indentTable ? [
        // 表格上方是列表项才能缩进、本来在列表里才能减少缩进：用不了的不出现
        ...[1, -1].filter((dir) => this.host.canIndentTable?.(dir)).map((dir) => ({
          title: t(dir > 0 ? "indentTable" : "outdentTable"),
          icon: dir > 0 ? "indent-increase" : "indent-decrease",
          run: () => {
            if (this.editing) this.commit();
            this.host.indentTable?.(dir);
          }
        }))
      ] : [],
      ...this.host.onDeleteTable ? [
        { separator: true },
        {
          title: t("deleteTable"),
          icon: "trash-2",
          danger: true,
          run: () => {
            if (this.editing) this.cancel();
            this.host.onDeleteTable?.();
          }
        }
      ] : []
    ];
  }
  /** 表格菜单里「添加 / 去掉表标题」「添加 / 去掉表注」：宿主支持、这张表能加时才出现 */
  captionItems() {
    const caps = this.host.captions?.();
    if (!caps || !this.host.setCaption) return [];
    const set = (kind, on) => () => {
      if (this.editing) this.commit();
      this.host.setCaption?.(kind, on, t(kind === "title" ? "captionTitleText" : "captionNoteText"));
    };
    return [
      { chipGap: true, chipText: t("captionTitleChip"), title: t(caps.title ? "removeCaptionTitle" : "addCaptionTitle"), checked: !!caps.title, run: set("title", !caps.title) },
      { chipGap: false, chipText: t("captionNoteChip"), title: t(caps.note ? "removeCaptionNote" : "addCaptionNote"), checked: !!caps.note, run: set("note", !caps.note) }
    ];
  }
  colRectsUsable() {
    if (this.colRectsOk !== null) return this.colRectsOk;
    const cols = this.tableEl.querySelectorAll("col:not(.ggt-hidden-col)");
    if (cols.length < 2) return true;
    const a = cols[0].getBoundingClientRect();
    const b = cols[1].getBoundingClientRect();
    if (!(a.width > 0 && b.width > 0)) return true;
    this.colRectsOk = Math.abs(b.left - a.right) < 2;
    return this.colRectsOk;
  }
  colBox(c) {
    const col = this.tableEl.querySelectorAll("col")[c];
    const b = col?.getBoundingClientRect();
    if (b && b.width > 0 && this.colRectsUsable()) return { left: b.left, right: b.right, width: b.width };
    return this.cellColBoxes(c)[c] ?? { left: 0, right: 0, width: 0 };
  }
  /** 每列的屏幕起止（要一次拿全部列时用：量格子只扫一遍） */
  /** 看得见的第一列在 [left, right] 里露出来的那段（从右到左时是最右边那列）。没有就是 null */
  firstVisibleColBox(left, right) {
    let best = null;
    for (const b of this.colBoxes()) {
      const l = Math.max(Math.min(b.left, b.right), left);
      const r = Math.min(Math.max(b.left, b.right), right);
      if (r - l < 1) continue;
      if (!best || (this.rtl ? r > best.right : l < best.left)) best = { left: l, right: r };
    }
    return best;
  }
  colBoxes() {
    const cols = Array.from(this.tableEl.querySelectorAll("col"));
    const rects = cols.map((col) => col.getBoundingClientRect());
    const hidden = cols.map((col) => col.classList.contains("ggt-hidden-col"));
    const none = { left: 0, right: 0, width: 0 };
    if (rects.every((b, i) => hidden[i] || b.width > 0) && this.colRectsUsable()) return rects.map((b, i) => hidden[i] ? none : { left: b.left, right: b.right, width: b.width });
    const fromCells = this.cellColBoxes();
    return cols.map((_c, i) => hidden[i] ? none : fromCells[i] ?? (rects[i].width > 0 ? { left: rects[i].left, right: rects[i].right, width: rects[i].width } : none));
  }
  /** 从格子量每列的起止（合并格只算它两头那一列）。只要第 only 列时找到就停 */
  cellColBoxes(only) {
    const n = this.tableEl.querySelectorAll("col").length;
    const left = new Array(n).fill(NaN);
    const right = new Array(n).fill(NaN);
    const hid = this.hiddenSet();
    let missing = only === void 0 ? 2 * (n - hid.size) : 2;
    const want = (i) => only === void 0 || i === only;
    for (const el of Array.from(this.tableEl.querySelectorAll(".ggt-cell"))) {
      let c0 = Number(el.dataset.c);
      let c1 = c0 + (el.colSpan || 1) - 1;
      if (hid.size && (el.colSpan > 1 || hid.has(c0))) {
        const m = mergeAt(this.table, Number(el.dataset.r), c0);
        const v = m ? this.visSpan(m.c1, m.c2) : null;
        if (v) [c0, c1] = v;
      }
      if (!(c0 >= 0 && c0 < n)) continue;
      if (!want(c0) && !want(c1)) continue;
      const r = el.getBoundingClientRect();
      if (!r.width) continue;
      const [startArr, endArr, startX, endX] = this.rtl ? [right, left, r.right, r.left] : [left, right, r.left, r.right];
      if (want(c0) && Number.isNaN(startArr[c0])) {
        startArr[c0] = startX;
        missing--;
      }
      if (c1 < n && want(c1) && Number.isNaN(endArr[c1])) {
        endArr[c1] = endX;
        missing--;
      }
      if (missing <= 0) break;
    }
    return left.map((l, i) => Number.isNaN(l) || Number.isNaN(right[i]) ? void 0 : { left: l, right: right[i], width: right[i] - l });
  }
  /** 按眼前的宽度存列宽：隐藏的列量不到宽度，留着它原来存的（再显示出来时还是原来的宽度） */
  visWidths(ws) {
    const hid = this.hiddenSet();
    return setWidths(
      this.table,
      ws.map((w, c) => hid.has(c) ? widthOf(this.table, c) ?? 0 : w)
    );
  }
  /** 每列现在实际的宽度（隐藏的列是 0） */
  colWidths() {
    const k = this.scale();
    return this.colBoxes().map((b) => b.width / k);
  }
  /** 撑满模式（TableMeta.fit）：列宽只当比例，按正文宽度铺满。宿主不给 fill、卡片视图时不算 */
  fillMode() {
    return !!this.host.fill && this.table.meta.fit === 1 && this.table.meta.lock !== 1 && !this.cardMode();
  }
  /**
   * 拖列宽、设置列宽时按「总宽不变」处理的表：撑满模式的，和设置「表格默认撑满」下还没设过列宽、正铺满着的（改完带上撑满标记）
   */
  fillLike() {
    return this.fillMode() || !!this.host.fill && this.root.classList.contains("is-full") && !this.table.meta.w?.some((x) => x != null) && !this.cardMode();
  }
  /**
   * 设置「列宽按比例缩放」（#10）：设过列宽的表格比正文宽时，各列按现在的比例缩到正好放下，不出横向滚动条。
   * 撑满模式（fit:1）的表不管这个设置，比正文窄时也按比例放大，一直正好铺满（换大屏、开关侧栏）。
   * 只改显示（col 的 style），文件里还是原来的像素列宽。每列最窄 MIN_FIT_COL，列太多缩不下的照样横向滚动
   */
  fitCols() {
    const tb = this.table;
    const t2 = this.tableEl;
    const cols = Array.from(t2.querySelectorAll("colgroup > col"));
    if (this.fitScale !== 1 || this.root.classList.contains("is-fit")) {
      cols.forEach((col, c) => {
        const w = widthOf(tb, c);
        col.style.width = w ? `${w}px` : "";
      });
      t2.style.removeProperty("width");
      this.root.classList.remove("is-fit");
      this.fitScale = 1;
    }
    if (this.resize) return;
    const fill = this.fillMode();
    const hid = this.hiddenSet();
    if (!fill && (this.root.dataset.defFit !== "1" || tb.meta.wide || !tb.meta.w?.some((x, c) => x != null && !hid.has(c)))) return;
    const avail = fill ? this.fullAvail() : this.availWidth();
    const natural = t2.offsetWidth;
    if (avail <= 0 || !natural || !fill && natural <= avail + 1) return;
    const k = this.scale();
    const all = this.colBoxes();
    const ws = cols.map((_c, i) => (all[i]?.width ?? 0) / k);
    const sum = ws.reduce((a, b) => a + b, 0);
    if (!sum) return;
    const floor = this.nowrapWidths(cols.length);
    const fixed = new Set(hid);
    let f = 1;
    const share = () => {
      const rest = ws.reduce((a, w, i) => fixed.has(i) ? a : a + w, 0);
      const room = avail - [...fixed].reduce((a, i) => a + floor[i], 0);
      f = rest > 0 && room > 0 ? room / rest : 0;
    };
    share();
    for (let pass = 0; pass < cols.length; pass++) {
      const grow = ws.findIndex((w, i) => !fixed.has(i) && floor[i] > w * f);
      if (grow < 0) break;
      fixed.add(grow);
      share();
    }
    if (!fill && f >= 1) return;
    const px = ws.map((w, i) => fixed.has(i) ? Math.ceil(floor[i]) : Math.max(MIN_FIT_COL, Math.floor(w * f)));
    const left = avail - px.reduce((a, b) => a + b, 0);
    const last = px.map((_w, i) => i).filter((i) => !fixed.has(i)).pop();
    if (fill && left > 0 && last !== void 0) px[last] += Math.floor(left);
    cols.forEach((col, c) => col.style.width = `${px[c]}px`);
    t2.style.width = `${px.reduce((a, b) => a + b, 0)}px`;
    this.root.classList.add("is-fit");
    this.fitScale = f;
  }
  /** 每列里不换行的内容（日期等）要的宽度：没有这种格子的列是 0。在没缩放的排版里量 */
  nowrapWidths(n) {
    const out = new Array(n).fill(0);
    const view = this.root.ownerDocument.defaultView;
    for (const cell of Array.from(this.tableEl.querySelectorAll(".ggt-cell"))) {
      if ((cell.colSpan || 1) !== 1) continue;
      const c = Number(cell.dataset.c);
      const ct = cell.querySelector(":scope > .ggt-content");
      if (!(c >= 0 && c < n) || !ct || !view || view.getComputedStyle(ct).whiteSpace !== "nowrap") continue;
      const rg = this.root.ownerDocument.createRange();
      rg.selectNodeContents(ct);
      const rs = Array.from(rg.getClientRects());
      if (!rs.length) continue;
      const k = this.scale() || 1;
      const text = (Math.max(...rs.map((r) => r.right)) - Math.min(...rs.map((r) => r.left))) / k;
      const st = view.getComputedStyle(ct);
      out[c] = Math.max(out[c], text + parseFloat(st.paddingLeft) + parseFloat(st.paddingRight) + 1);
    }
    return out;
  }
  /** 正文给表格的宽度（量外层，表格自己比它宽时就要横向滚动） */
  availWidth() {
    const host = this.root.parentElement;
    return host ? host.clientWidth - 2 - this.mobileRoom() : 0;
  }
  /** 手机、平板上加号收在正文里（外框不往右伸出，见 styles.css），表格能用的宽度少这一截 */
  mobileRoom() {
    return this.root.ownerDocument.body.classList.contains("is-mobile") ? 26 : 0;
  }
  /** 撑满时表格的宽度：正文的可用宽度（表格外层左右各有一点留白，放手柄、加号） */
  fullAvail() {
    const host = this.root.parentElement;
    return host ? host.clientWidth - 4 - this.mobileRoom() : 0;
  }
  /** 撑满页面：按现在各列的比例放大 / 缩小到正文的可用宽度 */
  fitWidths() {
    const ws = this.colWidths();
    const sum = ws.reduce((a, b) => a + b, 0) || 1;
    const avail = this.fullAvail() || sum;
    return ws.map((w) => w / sum * avail);
  }
  /**
   * 这一列按内容排要多宽（双击列边自适应用）：临时让这一列自动宽、表格按内容展开量一下再放回去。
   */
  contentWidth(c) {
    const t2 = this.tableEl;
    const cols = Array.from(t2.querySelectorAll("colgroup > col"));
    const keep = cols.map((x) => x.style.width);
    const keepW = t2.style.width;
    const fit = this.root.classList.contains("is-fit");
    const others = this.colWidths();
    this.root.classList.remove("is-fit");
    cols.forEach((x, i) => x.style.width = i === c ? "" : `${others[i]}px`);
    t2.classList.add("ggt-measure");
    const w = this.colBox(c).width / (this.scale() || 1);
    t2.classList.remove("ggt-measure");
    cols.forEach((x, i) => x.style.width = keep[i]);
    t2.style.width = keepW;
    if (fit) this.root.classList.add("is-fit");
    const total = others.reduce((a, b) => a + b, 0);
    return Math.max(40, Math.min(Math.ceil(w), Math.floor(total * 2 / 3), total - MIN_FIT_COL * (cols.length - this.hiddenSet().size - 1)));
  }
  /**
   * 撑满的表改几列的宽度、总宽不变：cols 这几列设成 w（眼前看到的像素），别的列按现在的比例分剩下的。
   * 别的列分不到每列 40 像素（或者全选了）就没法撑满：按填的宽度存、去掉撑满。存的都是现在正文宽度下的像素
   */
  fillSetWidths(cols, w) {
    const ws = this.colWidths();
    const total = ws.reduce((a, b) => a + b, 0);
    const hid = this.hiddenSet();
    const rest = ws.map((_x, i) => i).filter((i) => !cols.includes(i) && !hid.has(i));
    const restSum = rest.reduce((a, i) => a + ws[i], 0);
    const room = total - w * cols.length;
    const next = ws.slice();
    for (const c of cols) next[c] = w;
    if (!rest.length || room < 40 * rest.length || restSum <= 0) return setFit(this.visWidths(next), false);
    for (const i of rest) next[i] = ws[i] / restSum * room;
    return setFit(this.visWidths(next), true);
  }
  /**
   * 灰掉、又写了原因的项：不用原生 disabled（点了什么事件都没有），改成看着灰、悬停显示原因、
   * 点一下弹提示（手机上没有悬停）。处理了返回 true，调用方就不再挂执行的点击
   */
  explainDisabled(b, item) {
    if (!item.disabled || !item.why) return false;
    const why = item.why;
    b.disabled = false;
    b.classList.add("is-disabled");
    b.setAttribute("aria-disabled", "true");
    const label = b.getAttribute("aria-label");
    if (label) b.setAttribute("aria-label", label + t("styleTipSep") + why);
    else b.title = why;
    b.addEventListener("click", (ev) => {
      ev.preventDefault();
      this.host.notice?.(why);
    });
    return true;
  }
  rowMenu(p) {
    const tb = this.table;
    const head = p.r < headRows(tb);
    return [
      ...this.insertRowItems(p),
      { title: t("duplicateRow"), icon: "copy-plus", disabled: p.r < firstMovable(tb), why: t("whyDupHead"), run: () => this.apply(duplicateRow(tb, p.r), { r: p.r + 1, c: p.c }) },
      { separator: true },
      { title: t("moveRowUp"), icon: "arrow-up", disabled: head || moveRow(tb, p.r, p.r - 1) === tb, run: () => this.apply(moveRow(tb, p.r, p.r - 1), { r: p.r - 1, c: p.c }) },
      { title: t("moveRowDown"), icon: "arrow-down", disabled: head || moveRow(tb, p.r, p.r + 1) === tb, run: () => this.apply(moveRow(tb, p.r, p.r + 1), { r: p.r + 1, c: p.c }) },
      { separator: true },
      ...this.colorItems(Array.from({ length: colCount(tb) }, (_, c) => ({ r: p.r, c }))),
      // 拖过行高的行（选着整几行时其中有一行拖过）：恢复自动
      ...(() => {
        const rows2 = this.rowsWith(p.r);
        return rows2.some((r) => rowHeightOf(tb, r) !== null) ? [{ title: t("autoRowHeight"), icon: "move-vertical", run: () => this.applyKeepRange(setRowHeight(this.table, rows2, null)) }] : [];
      })(),
      { separator: true },
      // 选中了好几行时和插入一样按选区来
      this.isMulti() ? this.deleteItems(p)[0] : { title: p.r < firstMovable(tb) ? t("deleteHeadRow") : t("deleteRow"), icon: "trash-2", danger: true, disabled: deleteRow(tb, p.r) === tb, run: () => this.apply(deleteRow(tb, p.r), { r: Math.min(p.r, rowCount(tb) - 2), c: p.c }) }
    ];
  }
  colMenu(q) {
    const p = this.hiddenSet().has(q.c) ? { r: q.r, c: this.visColAt(q.c) } : q;
    const tb = this.table;
    return [
      ...this.insertColItems(p),
      { title: t("duplicateCol"), icon: "copy-plus", run: () => this.apply(duplicateCol(tb, p.c), { r: p.r, c: p.c + 1 }) },
      { separator: true },
      ...colKindOf(tb, p.c) === "enc" ? [] : this.calcItems(p.c),
      { title: t("colType").replace("{v}", t(`kind_${colKindOf(tb, p.c)}`)), icon: KIND_ICONS[colKindOf(tb, p.c)], run: () => this.openTypeMenu(p) },
      ...this.optionItems(p),
      ...this.secretColItems(p.c),
      ...formulaOf(tb, p.c) ? [
        { title: t("fxEdit"), icon: "calculator", run: () => this.openFormula(p.c) },
        { title: t("fxOff"), icon: "calculator", run: () => this.apply(setFormula(tb, p.c, null), p) }
      ] : [{ title: t("fxOn"), icon: "calculator", run: () => this.openFormula(p.c) }],
      { separator: true },
      { title: t("sortAsc"), icon: "arrow-down-a-z", disabled: !canSortRows(tb) || colKindOf(tb, p.c) === "enc", why: colKindOf(tb, p.c) === "enc" ? t("whySortEnc") : t("whySortMerge"), run: () => this.apply(sortRows(tb, p.c, false, this.hasTotalRow(), this.dateParser()), p) },
      { title: t("sortDesc"), icon: "arrow-up-z-a", disabled: !canSortRows(tb) || colKindOf(tb, p.c) === "enc", why: colKindOf(tb, p.c) === "enc" ? t("whySortEnc") : t("whySortMerge"), run: () => this.apply(sortRows(tb, p.c, true, this.hasTotalRow(), this.dateParser()), p) },
      { separator: true },
      // 菜单写的「左 / 右」是屏幕上的方向：从右到左的表格里左边是下一列（#23）
      ...(() => {
        const vis = visibleCols(tb);
        const to = (dir) => dir < 0 ? vis.filter((c) => c < p.c).pop() : vis.find((c) => c > p.c);
        const step = (dir) => () => {
          const at = to(dir) ?? p.c + dir;
          this.apply(moveCol(tb, p.c, at), { r: p.r, c: at });
        };
        const [l, r] = this.rtl ? [1, -1] : [-1, 1];
        const off = (dir) => to(dir) === void 0;
        return [
          { title: t("moveColLeft"), icon: "arrow-left", disabled: off(l), run: step(l) },
          { title: t("moveColRight"), icon: "arrow-right", disabled: off(r), run: step(r) }
        ];
      })(),
      { separator: true },
      ...this.alignItems(p.c),
      { title: t("setColWidth"), icon: "ruler", ...this.lockedWhy(), run: () => this.openWidthBox(p) },
      ...widthOf(tb, p.c) != null ? [{ title: t("autoWidth"), icon: "move-horizontal", ...this.lockedWhy(), run: () => this.apply(setWidth(tb, p.c, null), p) }] : [],
      ...this.freezeTruncItems(p),
      this.hideColsItem(this.isMulti() ? this.rangeVisCols(this.rangeRect() ?? { r1: p.r, r2: p.r, c1: p.c, c2: p.c }) : [p.c]),
      { separator: true },
      ...this.colorItems(Array.from({ length: rowCount(tb) }, (_, r) => ({ r, c: p.c }))),
      { separator: true },
      this.isMulti() ? this.deleteItems(p)[1] : { title: t("deleteCol"), icon: "trash-2", danger: true, disabled: visibleCols(tb).length <= 1, run: () => this.apply(deleteCol(tb, p.c), { r: p.r, c: Math.min(p.c, colCount(tb) - 2) }) }
    ];
  }
  /** 「隐藏这一列 / 这几列」：一列都不剩时灰掉 */
  hideColsItem(cols) {
    const tb = this.table;
    const left = visibleCols(tb).filter((c) => !cols.includes(c)).length;
    return {
      title: t(cols.length > 1 ? "hideCols" : "hideCol"),
      icon: "eye-off",
      disabled: !left,
      why: t("whyLastCol"),
      run: () => this.hideColumns(cols)
    };
  }
  hideColumns(cols) {
    const next = setHidden(this.table, cols, true);
    this.anchor = null;
    this.lineSel = false;
    this.apply(next);
  }
  /**
   * 列菜单里的「冻结到这一列」「取消冻结列」（B 站反馈：要冻结好几列）和「文字过长时截断」。
   * 选着好几列时截断对这几列一起改；最后一列不能冻结（冻结了就没有能滚的列了）
   */
  freezeTruncItems(p) {
    const tb = this.table;
    const fz = frozenCols(tb);
    const here = p.c + 1;
    const rect = this.isMulti() ? this.rangeRect() : null;
    const cols = rect ? this.rangeVisCols(rect) : [p.c];
    const trunc = cols.every((c) => truncOf(tb, c));
    return [
      {
        title: t("freezeToCol"),
        icon: "pin",
        checked: fz === here,
        disabled: fz !== here && p.c >= colCount(tb) - 1,
        why: t("whyFreezeLast"),
        run: () => this.applyKeepRange(setFreeze(this.table, fz === here ? null : here))
      },
      ...fz && fz !== here ? [{ title: t("unfreezeCols"), icon: "pin-off", run: () => this.applyKeepRange(setFreeze(this.table, null)) }] : [],
      { title: t("truncText"), icon: "ellipsis", checked: trunc, run: () => this.applyKeepRange(setTrunc(this.table, cols, !trunc)) }
    ];
  }
  editCellAt(p) {
    this.setSel(p, true);
    this.startEdit(true);
  }
  cellMenu(p, onLink = false) {
    const tb = this.table;
    const c = this.canon(p);
    const multi = this.isMulti();
    const rect = this.rangeRect();
    const merged = mergeAt(tb, p.r, p.c);
    const cellHasLink = !!this.cellEl(c)?.querySelector(`.ggt-content ${TOUCH_LINK_SELECTOR}`);
    const editFirst = shouldShowTouchEditCell({
      touched: this.touched,
      multi,
      readonly: !!this.host.readonly,
      fx: isFxCell(tb, c.r, c.c),
      onLink,
      cellHasLink
    });
    const mergeItems = [];
    if (multi && rect) mergeItems.push({ title: t("mergeCells"), icon: "combine", disabled: crossesHead(tb, rect), why: t("whyMergeHead"), run: () => this.apply(mergeCells(tb, rect), { r: rect.r1, c: rect.c1 }) });
    if (merged) mergeItems.push({ title: t("unmergeCells"), icon: "split", run: () => this.apply(unmergeAt(tb, p.r, p.c), { r: merged.r1, c: merged.c1 }) });
    if (this.touched && !multi && !this.host.readonly) mergeItems.push({ title: t("dragToSelect") });
    const cells = multi ? this.rangeCells() : [p];
    const cols = multi && rect ? this.rangeVisCols(rect) : [p.c];
    const mergeFirst = this.touched && multi;
    return [
      ...editFirst ? [{ title: t("editCell"), icon: "pencil", run: () => this.editCellAt(c) }, { separator: true }] : [],
      ...mergeFirst ? [...mergeItems, { separator: true }] : [],
      ...this.insertRowItems(p, merged?.r2),
      ...this.insertColItems(p, merged?.c2),
      { separator: true },
      ...mergeFirst ? [] : mergeItems,
      ...!mergeFirst && mergeItems.length ? [{ separator: true }] : [],
      // 点列头选中整列（选区上下到头）还是按整列对齐；选的是格子就只改这些格子（yan 2026-12-10）
      ...multi && rect && rect.r1 === 0 && rect.r2 === rowCount(tb) - 1 ? this.alignItems(cols) : this.cellAlignItems(cells, cols),
      ...cols.length > 1 && !this.host.readonly ? [{ title: t("setColWidth"), icon: "ruler", ...this.lockedWhy(), run: () => this.openWidthBox(p, cols) }] : [],
      ...cols.length > 1 && !this.host.readonly ? [this.hideColsItem(cols)] : [],
      { separator: true },
      ...this.statusColorItems(p),
      ...this.colorItems(cells),
      ...(() => {
        const sizes = new Set(cells.map((q) => fontSizeOf(tb, q.r, q.c) ?? 1));
        return this.sizeItems(t("fontSize"), sizes.size === 1 ? [...sizes][0] : void 0, (v) => this.applyKeepRange(setFontSize(this.table, cells, v)));
      })(),
      { separator: true },
      ...this.linkItems(p, multi),
      { title: CHECK_RE.test(tb.cells[p.r][p.c]) ? t("removeCheckbox") : t("addCheckbox"), icon: "square-check", disabled: multi, why: t("whyCheckboxMulti"), run: () => this.apply(setCell(tb, p.r, p.c, CHECK_RE.test(tb.cells[p.r][p.c]) ? tb.cells[p.r][p.c].replace(CHECK_RE, "").trimStart() : `[ ] ${tb.cells[p.r][p.c]}`.trimEnd()), p) },
      ...cells.some((c2) => tb.cells[c2.r][c2.c] && !isFxCell(tb, c2.r, c2.c) && !isCalcCell(tb, c2.r, c2.c)) ? [{ title: t("clearCell"), icon: "eraser", run: () => this.apply(clearCells(tb, cells), this.sel ?? p) }] : [],
      ...this.cellSecretItems(cells),
      ...this.deleteItems(p)
    ];
  }
  /**
   * 格子菜单里的「加密」「取消加密」：普通列里单独加密几格（加密列整列都是加密的，不出现）。
   * 计算列、合计行由公式写，状态、多选列的值会记成选项，这些不能加密
   */
  cellSecretItems(cells) {
    const box = this.host.secrets?.();
    if (!box || this.host.readonly) return [];
    const tb = this.table;
    const seen = /* @__PURE__ */ new Set();
    const own = [];
    for (const q of cells) {
      const c = this.canon(q);
      const id = `${c.r},${c.c}`;
      if (seen.has(id) || colTypeOf(tb, c.c)?.t === "enc" || tb.meta.opts?.[c.c] || isFxCell(tb, c.r, c.c) || hasTotal(tb) && c.r === rowCount(tb) - 1) continue;
      seen.add(id);
      own.push(c);
    }
    const plain = own.filter((c) => tb.cells[c.r][c.c].trim() && !hasSecret(tb.cells[c.r][c.c]));
    const sealed = own.filter((c) => hasSecret(tb.cells[c.r][c.c]));
    const items = [];
    if (plain.length)
      items.push({
        title: t("encCell"),
        icon: "lock",
        run: () => void (async () => {
          if (!await box.unlock(this.secretCells())) return;
          const out = await Promise.all(plain.map((c) => box.seal(tb.cells[c.r][c.c])));
          if (this.destroyed || this.table !== tb) return;
          let n = tb;
          plain.forEach((c, i) => n = editCell(n, c.r, c.c, out[i]));
          this.applyNow(normalize(n), this.sel ?? void 0);
        })()
      });
    if (sealed.length)
      items.push({
        title: t("decryptCell"),
        icon: "lock-open",
        run: () => void (async () => {
          if (!this.host.confirm || !await this.host.confirm(t("encDecryptCellConfirm"), t("encDecryptOk"))) return;
          const raws = sealed.map((c) => tb.cells[c.r][c.c]);
          if (!await box.unlock(raws)) return;
          await box.openAll(raws);
          if (raws.some((v) => typeof box.peek(v) !== "string")) {
            this.host.notice?.(t("encForeignAbort"));
            return;
          }
          if (this.destroyed || this.table !== tb) return;
          let n = tb;
          sealed.forEach((c, i) => n = editCell(n, c.r, c.c, box.peek(raws[i]) ?? raws[i]));
          this.applyNow(normalize(n), this.sel ?? void 0);
        })()
      });
    return items.length ? [{ separator: true }, ...items] : [];
  }
  /**
   * 删除行 / 列：选区跨了几行（几列）就一次删几行（#4）；至少留下表头和一行、一列。
   * 只选着表头那一行时也能删，下一行变成表头（#17）；选了好几行时表头还是删不了
   */
  deleteItems(p) {
    const tb = this.table;
    const r = this.isMulti() && this.rangeRect() || { r1: p.r, c1: p.c, r2: p.r, c2: p.c };
    const rows2 = r.r2 - r.r1 + 1;
    const cols = this.rangeVisCols(r).length;
    return [
      {
        title: rows2 > 1 ? t("deleteRows").replace("{n}", String(rows2)) : r.r1 < firstMovable(tb) ? t("deleteHeadRow") : t("deleteRow"),
        icon: "trash-2",
        danger: true,
        disabled: rows2 === 1 ? deleteRow(tb, r.r1) === tb : r.r1 < firstMovable(tb) || rowCount(tb) - rows2 < 2 || deleteRow(tb, r.r2) === tb,
        run: () => this.runCommand("delete-row")
      },
      {
        title: cols > 1 ? t("deleteCols").replace("{n}", String(cols)) : t("deleteCol"),
        icon: "trash-2",
        danger: true,
        disabled: visibleCols(tb).length - cols < 1,
        run: () => this.runCommand("delete-col")
      }
    ];
  }
  /** 插入行：选区跨了几行就一次插几行 */
  insertRowItems(p, below = p.r) {
    const tb = this.table;
    const r = this.rangeRect();
    const k = this.isMulti() && r ? r.r2 - r.r1 + 1 : 1;
    const top = this.isMulti() && r ? r.r1 : p.r;
    const bottom = this.isMulti() && r ? r.r2 : below;
    const item = (one, many, icon, at) => this.countItem(icon, { value: k, max: INSERT_ROWS_MAX, title: (n) => t(n > 1 ? many : one).replace("{n}", String(n)), run: (n) => this.apply(insertRows(tb, at, n), { r: at, c: p.c }) });
    return [
      { ...item("insertRowAbove", "insertRowsAbove", "arrow-up-to-line", top), disabled: top < firstMovable(tb) },
      item("insertRowBelow", "insertRowsBelow", "arrow-down-to-line", bottom + 1)
    ];
  }
  countItem(icon, count) {
    return { title: count.title(count.value), icon, count, run: () => count.run(count.value) };
  }
  /** 插入列：选区跨了几列就一次插几列 */
  insertColItems(p, right = p.c) {
    const tb = this.table;
    const r = this.rangeRect();
    const k = this.isMulti() && r ? Math.max(1, this.rangeVisCols(r).length) : 1;
    const left = this.isMulti() && r ? r.c1 : p.c;
    const rr = this.isMulti() && r ? r.c2 : right;
    const item = (one, many, icon, at) => this.countItem(icon, { value: k, max: INSERT_COLS_MAX, title: (n) => t(n > 1 ? many : one).replace("{n}", String(n)), run: (n) => this.apply(insertCols(tb, at, n), { r: p.r, c: at }) });
    return [
      item("insertColLeft", "insertColsLeft", "arrow-left-to-line", this.rtl ? rr + 1 : left),
      item("insertColRight", "insertColsRight", "arrow-right-to-line", this.rtl ? left : rr + 1)
    ];
  }
  /** 列类型的二级菜单：普通、状态、多选、日期、数字、进度条，下面是这种类型的选项（日期写法、数字格式） */
  openTypeMenu(p) {
    const { x, y } = this.menuAt;
    const again = (next) => {
      this.apply(next, p);
      this.openTypeMenu(p);
    };
    this.openMenu(this.typeItems(p, again), x, y);
  }
  typeItems(p, again) {
    const tb = this.table;
    const c = p.c;
    const kind = colKindOf(tb, c);
    const fx = !!formulaOf(tb, c);
    const kinds = fx ? ["text", "num"] : COL_KINDS.filter((k) => k !== "enc" || kind === "enc" || this.host.secrets?.());
    const items = [{ title: fx ? t("colTypeFx") : t("colTypeTitle") }];
    for (const k of kinds)
      items.push({
        title: t(`kind_${k}`),
        icon: KIND_ICONS[k],
        checked: kind === k,
        run: () => {
          if (k === kind) return;
          if (k === "enc") void this.toSecretCol(c, p);
          else if (kind === "enc") void this.fromSecretCol(c, k, p);
          else if (k === "text" || k === "status" || k === "multi") this.apply(this.withKind(tb, c, k), p);
          else again(setColKind(tb, c, k));
        }
      });
    const ty = colTypeOf(tb, c);
    if (ty?.t === "date") {
      const set = (f) => again(setColType(tb, c, f ? { t: "date", f } : { t: "date" }));
      items.push({ separator: true }, { title: t("dateStyle") });
      items.push({ title: "2026-11-17", checked: !ty.f, run: () => set(void 0) });
      items.push({ title: "2026/11/17", checked: ty.f === "slash", run: () => set("slash") });
      items.push({ title: t("dateLink"), checked: ty.f === "link", run: () => set("link") });
    }
    if (ty?.t === "num") {
      const set = (patch) => {
        const n = { ...ty, ...patch };
        for (const k of Object.keys(n)) if (n[k] === void 0) delete n[k];
        again(setColType(tb, c, n));
      };
      items.push({ separator: true }, { title: t("numFormat") });
      items.push({ title: t("numGroup"), checked: !!ty.g, run: () => set({ g: ty.g ? void 0 : 1 }) });
      items.push({ title: t("numPercent"), checked: !!ty.p, run: () => set({ p: ty.p ? void 0 : 1, u: void 0 }) });
      items.push({ rowLabel: t("numCurrency"), chipText: t("numNone"), title: t("numNone"), checked: !ty.u, run: () => set({ u: void 0 }) });
      for (const u of CURRENCIES) items.push({ chipText: u, title: u, checked: ty.u === u, run: () => set(ty.u ? { u } : { u, p: void 0, g: 1, d: ty.d ?? 2 }) });
      if (!fx) {
        items.push({ separator: true });
        items.push({ rowLabel: t("numDecimals"), chipText: t("numAuto"), title: t("numAuto"), checked: ty.d === void 0, run: () => set({ d: void 0 }) });
        for (const d of [0, 1, 2, 3]) items.push({ chipText: String(d), title: String(d), checked: ty.d === d, run: () => set({ d }) });
      }
    }
    return items;
  }
  /** 状态列的格子：改这个状态的颜色（整列同一个状态一起变） */
  statusColorItems(p) {
    const raw = this.table.cells[p.r][p.c];
    const opts = this.table.meta.opts?.[p.c];
    if (!opts || !raw.trim() || p.r < headRows(this.table)) return [];
    const values = colTypeOf(this.table, p.c)?.t === "multi" ? splitTags(raw).slice(0, 3) : [raw.trim()];
    return values.flatMap((v) => [
      { title: t("statusColor").replace("{v}", v) },
      ...CELL_COLORS.map((color) => ({ swatch: color, title: t(color), checked: opts[v] === color, run: () => this.applyKeepRange(setOptionColor(this.table, p.c, v, color)) })),
      { separator: true }
    ]);
  }
  /** 列菜单里状态列、多选列的两项：编辑选项、套用预设（#31） */
  optionItems(p) {
    if (!this.table.meta.opts?.[p.c] || this.host.readonly) return [];
    const items = [{ title: t("optEdit"), icon: "list", run: () => this.openOptionsBox(p.c) }];
    const presets = this.host.optionPresets?.();
    if (presets) {
      const none = !presets.some((x) => x.opts.length);
      items.push({ title: t("optApplyPreset"), icon: "list-restart", disabled: none, why: t("optNoPreset"), run: () => this.openPresetMenu(p) });
    }
    return items;
  }
  /** 换列类型；普通列（没有选项的列）变成状态列、多选列时，标题对上预设就套用（#31） */
  withKind(tb, c, kind) {
    let n = setColKind(tb, c, kind);
    if (tb.meta.opts?.[c] || !n.meta.opts?.[c]) return n;
    const pr = presetFor(this.host.optionPresets?.() ?? [], n, c);
    if (!pr) return n;
    n = applyPreset(n, c, pr);
    this.host.notice?.(t("optPresetApplied").replace("{v}", pr.text));
    return n;
  }
  /** 「套用预设…」：在原菜单位置列出所有预设，标题对得上的排前面 */
  openPresetMenu(p) {
    const { x, y } = this.menuAt;
    const all = (this.host.optionPresets?.() ?? []).filter((pr) => pr.opts.length);
    const header = columnNames(this.table)[p.c] ?? "";
    const sorted = [...all.filter((pr) => presetMatches(pr, header)), ...all.filter((pr) => !presetMatches(pr, header))];
    const items = [{ title: t("optPresetTitle") }];
    for (const pr of sorted) {
      const names = pr.opts.map((o) => o.v);
      const more = names.length > 4 ? ` \u2026` : "";
      items.push({
        title: `${pr.text || t("optPresetNoName")}\uFF1A${names.slice(0, 4).join(" / ")}${more}`,
        icon: presetMatches(pr, header) ? "check-circle" : "list",
        run: () => this.applyKeepRange(applyPreset(this.table, p.c, pr))
      });
    }
    this.openMenu(items, x, y);
  }
  /**
   * 「编辑选项…」：挂在这一列表头下面的面板（和设置列宽一个样子）。加选项、改名、删除、拖动排序、换颜色，
   * 每一下都马上写回（⌘Z 能撤）。改名整列格子一起改，改成已有的名字就并进去；还有格子在用的选项不能删
   * （删了整理表格时又会从格子里收回来），面板里标出每个选项用了几格（#31）
   */
  openOptionsBox(c) {
    if (this.host.readonly || !this.table.meta.opts?.[c]) return;
    if (this.editing) this.commit();
    this.closePopover();
    const doc = this.root.ownerDocument;
    const el = (parent, tag, cls, text) => {
      const e = parent.appendChild(doc.createElement(tag));
      e.className = cls;
      if (text !== void 0) e.textContent = text;
      return e;
    };
    const icon = (b, name2, fallback) => {
      if (this.host.setIcon) this.host.setIcon(b, name2);
      else b.textContent = fallback;
    };
    const pop = popupParent(doc).appendChild(doc.createElement("div"));
    pop.className = "ggt-menu ggt-fx ggt-opt-box";
    const name = columnNames(this.table)[c];
    el(pop, "div", "ggt-fx-title", name ? t("optTitle").replace("{c}", name) : t("optTitleCol"));
    const list = el(pop, "div", "ggt-opt-list");
    const addRow = el(pop, "div", "ggt-opt-add");
    const addInput = el(addRow, "input", "ggt-opt-add-input");
    addInput.type = "text";
    addInput.placeholder = t("optAddPlaceholder");
    addInput.spellcheck = false;
    const addBtn = el(addRow, "button", "ggt-opt-add-btn", t("optAddBtn"));
    addBtn.type = "button";
    el(pop, "div", "ggt-fx-hint", t("optHint"));
    const actions = el(pop, "div", "ggt-fx-actions");
    if (this.host.saveOptionPreset && this.host.optionPresets?.()) {
      const save = el(actions, "button", "ggt-opt-save", t("optSavePreset"));
      save.type = "button";
      save.addEventListener("click", () => {
        const pr = presetFromColumn(this.table, c);
        if (!pr.opts.length) return;
        this.host.saveOptionPreset(pr);
        this.host.notice?.(t("optPresetSaved").replace("{v}", pr.text || t("optPresetNoName")));
      });
    }
    const done = el(actions, "button", "ggt-fx-ok mod-cta", t("optDone"));
    done.type = "button";
    const change = (next, focus) => {
      if (next === this.table) return;
      this.applyKeepRange(next);
      draw(focus);
    };
    let openColors = null;
    const flushers = [];
    const draw = (focus) => {
      if (this.popover !== pop) return;
      const tb = this.table;
      if (!tb.meta.opts?.[c]) {
        this.closePopover();
        return;
      }
      const entries = optionEntries(tb, c);
      const usage = optionUsage(tb, c);
      while (list.firstChild) list.firstChild.remove();
      flushers.length = 0;
      if (!entries.length) el(list, "div", "ggt-opt-empty", t("optEmpty"));
      entries.forEach((e, i) => {
        const row = el(list, "div", "ggt-opt-row");
        row.dataset.v = e.v;
        let cur = e.v;
        const grip = el(row, "span", "ggt-opt-grip");
        grip.setAttribute("aria-label", t("optDrag"));
        icon(grip, "grip-vertical", "\u22EE\u22EE");
        grip.addEventListener("pointerdown", (ev) => drag(ev, row, i));
        const sw = el(row, "button", "ggt-swatch ggt-opt-swatch");
        sw.type = "button";
        sw.dataset.bg = e.color;
        sw.setAttribute("aria-label", t("optColor"));
        sw.addEventListener("click", () => {
          openColors = openColors === cur ? null : cur;
          draw({ v: cur, at: "swatch" });
        });
        const input = el(row, "input", "ggt-opt-name");
        input.type = "text";
        input.spellcheck = false;
        input.value = e.v;
        input.dataset.c = e.color;
        const used = usage.get(e.v) ?? 0;
        const count = el(row, "span", "ggt-opt-count", used ? String(used) : "");
        if (used) count.title = t("optUsed").replace("{n}", String(used));
        const del = el(row, "button", "ggt-opt-del");
        del.type = "button";
        icon(del, "x", "\xD7");
        del.setAttribute("aria-label", t("optDelete"));
        if (used) {
          del.disabled = true;
          del.title = t("whyOptInUse").replace("{n}", String(used)).replace("{v}", e.v);
        }
        del.addEventListener("click", () => {
          if (used) return;
          change(removeOption(this.table, c, cur));
        });
        const multi = () => colTypeOf(this.table, c)?.t === "multi";
        const rename = (redraw) => {
          if (this.destroyed) return;
          const to = cleanOptionName(input.value, multi());
          if (!to || to === cur) {
            input.value = cur;
            return;
          }
          const merge = optionEntries(this.table, c).some((x) => x.v === to);
          const next = renameOption(this.table, c, cur, input.value);
          if (next === this.table) return;
          this.applyKeepRange(next);
          if (merge) this.host.notice?.(t("optMerged").replace("{a}", cur).replace("{b}", to));
          if (openColors === cur) openColors = to;
          cur = to;
          row.dataset.v = to;
          input.value = to;
          if (merge && redraw) draw();
        };
        flushers.push(() => rename(false));
        input.addEventListener("keydown", (ev) => {
          if (ev.isComposing) return;
          if (ev.key === "Enter") {
            ev.preventDefault();
            rename(true);
          } else if (ev.key === "Escape" && input.value !== cur) {
            input.value = cur;
          } else if (ev.altKey && (ev.key === "ArrowUp" || ev.key === "ArrowDown")) {
            ev.preventDefault();
            rename(false);
            const to = i + (ev.key === "ArrowUp" ? -1 : 1);
            if (to >= 0 && to < entries.length) change(moveOption(this.table, c, i, to), { v: cur, at: "name" });
          } else return;
          ev.stopPropagation();
        });
        input.addEventListener("blur", () => rename(true));
        if (openColors === e.v) {
          const strip2 = el(list, "div", "ggt-opt-colors");
          for (const color of CELL_COLORS) {
            const b = el(strip2, "button", "ggt-swatch" + (color === e.color ? " is-checked" : ""));
            b.type = "button";
            b.dataset.bg = color;
            b.setAttribute("aria-label", t(color));
            b.addEventListener("click", () => {
              openColors = null;
              change(recolorOption(this.table, c, cur, color), { v: cur, at: "swatch" });
            });
          }
        }
        if (focus?.v === e.v) {
          const target = focus.at === "name" ? input : sw;
          target.focus({ preventScroll: true });
          if (focus.at === "name") input.setSelectionRange(input.value.length, input.value.length);
        }
      });
      if (focus?.at === "add") addInput.focus();
    };
    const drag = (ev, row, from) => {
      if (ev.button !== 0) return;
      ev.preventDefault();
      const grip = ev.currentTarget;
      try {
        grip.setPointerCapture(ev.pointerId);
      } catch {
      }
      const rows2 = Array.from(list.querySelectorAll(".ggt-opt-row"));
      const mids = rows2.map((r) => {
        const b = r.getBoundingClientRect();
        return b.top + b.height / 2;
      });
      const h = row.getBoundingClientRect().height;
      const y0 = ev.clientY;
      let to = from;
      row.classList.add("is-dragging");
      const move = (e) => {
        const dy = e.clientY - y0;
        const y = mids[from] + dy;
        to = from;
        while (to > 0 && y < mids[to - 1]) to--;
        while (to < rows2.length - 1 && y > mids[to + 1]) to++;
        rows2.forEach((r, k) => {
          const off = k === from ? dy : k >= to && k < from ? h : k <= to && k > from ? -h : 0;
          if (off) r.style.setProperty("transform", `translateY(${off}px)`);
          else r.style.removeProperty("transform");
        });
      };
      const up = () => {
        grip.removeEventListener("pointermove", move);
        grip.removeEventListener("pointerup", up);
        grip.removeEventListener("pointercancel", up);
        for (const r of rows2) r.style.removeProperty("transform");
        row.classList.remove("is-dragging");
        if (to !== from) change(moveOption(this.table, c, from, to));
      };
      grip.addEventListener("pointermove", move);
      grip.addEventListener("pointerup", up);
      grip.addEventListener("pointercancel", up);
    };
    const add = () => {
      const v = addInput.value;
      if (!v.trim()) return;
      addInput.value = "";
      change(addOption(this.table, c, v), { v: "", at: "add" });
    };
    addBtn.addEventListener("click", add);
    addInput.addEventListener("keydown", (ev) => {
      if (ev.isComposing || ev.key !== "Enter") return;
      ev.preventDefault();
      ev.stopPropagation();
      add();
    });
    const close = () => {
      this.closePopover();
      this.input.focus();
    };
    done.addEventListener("click", close);
    pop.addEventListener("keydown", (ev) => {
      if (ev.isComposing || ev.key !== "Escape") return;
      ev.preventDefault();
      ev.stopPropagation();
      close();
    });
    this.popover = pop;
    this.popoverFlush = () => {
      for (const f of flushers) f();
      const v = addInput.value;
      addInput.value = "";
      if (v.trim() && !this.destroyed) this.applyKeepRange(addOption(this.table, c, v));
    };
    draw();
    const anchor = this.cellEl({ r: Math.max(0, headRows(this.table) - 1), c }) ?? this.root;
    const win = doc.defaultView ?? window;
    const place = () => {
      if (this.popover !== pop) return;
      const vv2 = win.visualViewport;
      const vw = doc.documentElement.clientWidth;
      const top0 = vv2 ? vv2.offsetTop + 8 : 8;
      const vh = vv2 ? vv2.offsetTop + vv2.height : doc.documentElement.clientHeight;
      pop.style.maxHeight = `${Math.max(160, vh - top0 - 8)}px`;
      const ar = anchor.getBoundingClientRect();
      const pr = pop.getBoundingClientRect();
      pop.style.left = `${Math.max(8, Math.min(ar.left, vw - pr.width - 8))}px`;
      const below = ar.bottom + 4;
      const top = below + pr.height <= vh - 8 ? below : ar.top - 4 - pr.height >= top0 ? ar.top - 4 - pr.height : Math.max(top0, vh - 8 - pr.height);
      pop.style.top = `${top}px`;
    };
    place();
    const vv = win.visualViewport;
    if (vv) {
      const onVV = () => this.popover === pop ? place() : vv.removeEventListener("resize", onVV);
      vv.addEventListener("resize", onVV);
    }
    if (!optionEntries(this.table, c).length) addInput.focus();
  }
  /** 合计：这一列怎么算（求和、平均……），勾着的是现在的 */
  calcItems(c) {
    const cur = this.table.meta.calc?.[c] ?? null;
    const item = (how, rowLabel) => ({
      title: how ? t(`calc_${how}`) : t("calc_none"),
      icon: how ? CALC_ICONS[how] : "circle-off",
      inline: true,
      rowLabel,
      radio: true,
      checked: cur === how,
      run: () => this.apply(setCalc(this.table, c, how, { sum: t("totalLabel"), mixed: t("totalLabelMixed") }), this.sel ?? void 0)
    });
    return [...CALCS.map((how, i) => item(how, i === 0 ? t("calcTitle") : void 0)), ...cur ? [item(null)] : [], { separator: true }];
  }
  /** 有没有合计行 */
  hasTotalRow() {
    return hasTotal(this.table);
  }
  /** 对齐（一列或选区里的几列） */
  /** 格子菜单里的对齐：水平对齐只改选中的格子（写进注释的 al），垂直对齐仍按列 */
  cellAlignItems(cells, cols) {
    const tb = this.table;
    const cur = new Set(cells.map((q) => cellAlignOf(tb, q.r, q.c) ?? this.defAlign()));
    const one = cur.size === 1 ? [...cur][0] : null;
    const item = (a, title, icon) => ({
      title,
      icon,
      inline: true,
      checked: one === a,
      run: () => this.applyKeepRange(setCellAlign(this.table, cells, a, this.defAlign()))
    });
    const col = this.alignItems(cols);
    return [
      { title: t("align") },
      item("left", t("alignLeft"), "align-left"),
      item("center", t("alignCenter"), "align-center"),
      item("right", t("alignRight"), "align-right"),
      // 垂直对齐沿用列的三项
      ...col.filter((x) => x.icon?.startsWith("align-vertical"))
    ];
  }
  alignItems(c) {
    const cols = Array.isArray(c) ? c : [c];
    const cur = new Set(cols.map((x) => this.table.align[x] ?? this.defAlign()));
    const one = cur.size === 1 ? [...cur][0] : null;
    const keep = () => ({ sel: this.sel, anchor: this.anchor });
    const item = (a, title, icon) => ({
      title,
      icon,
      inline: true,
      checked: one === a,
      run: () => {
        const k = keep();
        let next = this.table;
        for (const x of cols) next = setAlign(next, x, a);
        this.apply(next, k.sel ?? void 0);
        if (k.anchor) {
          this.anchor = k.anchor;
          this.markSel();
        }
      }
    });
    const vCur = new Set(cols.map((x) => vAlignOf(this.table, x)));
    const vOne = vCur.size === 1 ? [...vCur][0] : void 0;
    const vItem = (v) => {
      const val = v === "top" ? null : v;
      return {
        title: t(`vAlign_${v}`),
        icon: V_ICONS[v],
        inline: true,
        checked: vOne === val,
        run: () => {
          const k = keep();
          let next = this.table;
          for (const x of cols) next = setVAlign(next, x, val);
          this.apply(next, k.sel ?? void 0);
          if (k.anchor) {
            this.anchor = k.anchor;
            this.markSel();
          }
        }
      };
    };
    return [
      { title: t("align") },
      item("left", t("alignLeft"), "align-left"),
      item("center", t("alignCenter"), "align-center"),
      item("right", t("alignRight"), "align-right"),
      vItem("top"),
      vItem("middle"),
      vItem("bottom")
    ];
  }
  /** 底色：一排色块，标题是「底色」 */
  colorItems(cells) {
    const current = new Set(cells.map((p) => bgOf(this.table, p.r, p.c) ?? "none"));
    const one = current.size === 1 ? [...current][0] : null;
    const fgs = new Set(cells.map((p) => fgOf(this.table, p.r, p.c) ?? "none"));
    const oneFg = fgs.size === 1 ? [...fgs][0] : null;
    return [
      { title: t("color") },
      { swatch: "none", title: t("noColor"), checked: one === "none", run: () => this.applyKeepRange(setBg(this.table, cells, null)) },
      ...CELL_COLORS.map((color) => ({ swatch: color, title: t(color), checked: one === color, run: () => this.applyKeepRange(setBg(this.table, cells, color)) })),
      { title: t("textColor") },
      { swatch: "none", textSwatch: true, title: t("defaultText"), checked: oneFg === "none", run: () => this.applyKeepRange(setFg(this.table, cells, null)) },
      ...CELL_COLORS.map((color) => ({ swatch: color, textSwatch: true, title: t(color), checked: oneFg === color, run: () => this.applyKeepRange(setFg(this.table, cells, color)) }))
    ];
  }
  /** 文字大小：一排大小不同的「A」。current 是现在的倍数（几格不一样时是 undefined，哪个都不勾） */
  sizeItems(title, current, set, base = 1) {
    const names = ["fontSize_xs", "fontSize_s", "fontSize_m", "fontSize_l", "fontSize_xl"];
    return FONT_SIZES.map((v, i) => ({ sizeChip: v, rowLabel: i === 0 ? title : void 0, title: t(names[i]), checked: current === v, run: () => set(v === base ? null : v) }));
  }
  /** 自己画的弹出菜单：样式统一，色块能排成一行，手机上也好点 */
  /** avoid：菜单别盖住的一块（屏幕坐标），放不下就贴着它的上边或下边、限高滚动 */
  openMenu(items, x, y, avoidAt, refreshItems, guardTouch = false) {
    this.closePopover();
    if (this.shown) items = items.map((it) => it.icon && FILTER_BLOCKED_ICONS.has(it.icon) && !it.disabled ? { ...it, disabled: true, why: t("whyFiltering") } : it);
    this.menuAt = { x, y };
    const doc = this.root.ownerDocument;
    const pop = popupParent(doc).appendChild(doc.createElement("div"));
    pop.className = "ggt-menu";
    pop.setAttribute("role", "menu");
    if (guardTouch) {
      const guard = createTouchMenuGuard(performance.now());
      const arm = () => guard.arm();
      pop.addEventListener("pointerdown", arm, true);
      pop.addEventListener("touchstart", arm, true);
      pop.addEventListener("keydown", arm, true);
      const blockGhost = (ev) => {
        if (!guard.shouldBlock(performance.now())) return;
        ev.preventDefault();
        ev.stopPropagation();
      };
      for (const type of ["mousedown", "mouseup", "click"]) pop.addEventListener(type, blockGhost, true);
    }
    let swatches = null;
    for (const item of items) {
      if (item.separator) {
        swatches = null;
        if (pop.lastElementChild && !pop.lastElementChild.classList.contains("ggt-menu-sep")) pop.appendChild(doc.createElement("div")).className = "ggt-menu-sep";
        continue;
      }
      if (item.sizeChip || item.chipText) {
        if (!swatches || !swatches.classList.contains("ggt-menu-sizes") || item.rowLabel) {
          swatches = pop.appendChild(doc.createElement("div"));
          swatches.className = "ggt-menu-sizes";
          if (item.rowLabel) {
            const label = swatches.appendChild(doc.createElement("span"));
            label.className = "ggt-menu-sizes-label";
            label.textContent = item.rowLabel;
          }
        }
        const b2 = swatches.appendChild(doc.createElement("button"));
        b2.type = "button";
        b2.className = "ggt-size-chip" + (item.checked ? " is-checked" : "");
        b2.textContent = item.chipText ?? "A";
        if (item.chipGap) b2.classList.add("is-gap");
        if (item.chipDot) b2.classList.add("has-dot");
        if ((item.chipText?.length ?? 0) > 1 && item.chipGap !== void 0) b2.classList.add("is-wide");
        if (item.sizeChip) b2.setCssProps({ "--ggt-chip": String(item.sizeChip) });
        b2.disabled = !!item.disabled;
        b2.setAttribute("aria-label", item.title ?? "");
        if (this.explainDisabled(b2, item)) continue;
        b2.addEventListener("click", () => {
          this.closePopover();
          item.run?.();
        });
        continue;
      }
      if (item.swatch) {
        if (!swatches || !swatches.classList.contains("ggt-menu-swatches")) {
          swatches = pop.appendChild(doc.createElement("div"));
          swatches.className = "ggt-menu-swatches";
        }
        const b2 = swatches.appendChild(doc.createElement("button"));
        b2.type = "button";
        b2.className = "ggt-swatch" + (item.checked ? " is-checked" : "") + (item.textSwatch ? " is-text" : "");
        if (item.textSwatch) {
          b2.dataset.fg = item.swatch;
          b2.textContent = "A";
        } else b2.dataset.bg = item.swatch;
        b2.setAttribute("aria-label", item.title ?? "");
        b2.addEventListener("click", () => {
          this.closePopover();
          item.run?.();
        });
        continue;
      }
      if (item.inline && item.run) {
        if (!swatches || !swatches.classList.contains("ggt-menu-icons") || item.rowLabel) {
          swatches = pop.appendChild(doc.createElement("div"));
          swatches.className = "ggt-menu-icons" + (item.rowLabel ? " is-chips" : "");
          if (item.rowLabel) {
            const label = swatches.appendChild(doc.createElement("span"));
            label.className = "ggt-menu-sizes-label";
            label.textContent = item.rowLabel;
            if (item.radio) {
              swatches.setAttribute("role", "group");
              swatches.setAttribute("aria-label", item.rowLabel);
              label.setAttribute("aria-hidden", "true");
            }
          }
        }
        if (item.inline && swatches.querySelector("button") && swatches.lastElementChild.dataset.group !== (item.icon?.startsWith("align-vertical") ? "v" : "h")) swatches.appendChild(doc.createElement("span")).className = "ggt-menu-icons-sep";
        const b2 = swatches.appendChild(doc.createElement("button"));
        b2.type = "button";
        b2.className = "ggt-menu-item is-icon" + (item.inlineText ? " has-text" : "") + (item.checked ? " is-checked" : "");
        b2.dataset.group = item.icon?.startsWith("align-vertical") ? "v" : "h";
        b2.disabled = !!item.disabled;
        b2.setAttribute("role", item.radio ? "menuitemradio" : "menuitem");
        if (item.radio) b2.setAttribute("aria-checked", String(!!item.checked));
        if (item.icon && this.host.setIcon) this.host.setIcon(b2, item.icon);
        if (item.inlineText) b2.appendChild(doc.createElement("span")).textContent = item.title ?? "";
        else {
          b2.setAttribute("aria-label", item.title ?? "");
          if (!item.icon || !this.host.setIcon) b2.textContent = (item.title ?? "").slice(0, 2);
        }
        b2.addEventListener("click", () => {
          this.closePopover();
          item.run?.();
        });
        continue;
      }
      if (swatches?.classList.contains("ggt-menu-icons")) swatches = null;
      if (!item.run) {
        swatches = null;
        const label = pop.appendChild(doc.createElement("div"));
        label.className = "ggt-menu-label";
        label.textContent = item.title ?? "";
        continue;
      }
      const count = item.disabled ? void 0 : item.count;
      const row = count ? pop.appendChild(doc.createElement("div")) : pop;
      if (count) row.className = "ggt-menu-count";
      const b = row.appendChild(doc.createElement("button"));
      b.type = "button";
      b.className = "ggt-menu-item" + (item.danger ? " is-danger" : "") + (item.checked ? " is-checked" : "");
      b.disabled = !!item.disabled;
      b.setAttribute("role", item.checked === void 0 ? "menuitem" : "menuitemcheckbox");
      if (item.checked !== void 0) b.setAttribute("aria-checked", String(item.checked));
      const ic = b.appendChild(doc.createElement("span"));
      ic.className = "ggt-menu-icon";
      if (item.icon && this.host.setIcon) this.host.setIcon(ic, item.icon);
      else if (item.iconNode) ic.appendChild(item.iconNode.cloneNode(true));
      const name = b.appendChild(doc.createElement("span"));
      name.textContent = item.title ?? "";
      if (count) {
        this.countBox(row, b, name, count);
        continue;
      }
      if (item.hint && !this.touched) {
        const hint = b.appendChild(doc.createElement("span"));
        hint.className = "ggt-menu-hint";
        hint.textContent = item.hint;
      }
      if (item.checked) {
        const ck = b.appendChild(doc.createElement("span"));
        ck.className = "ggt-menu-check";
        if (this.host.setIcon) this.host.setIcon(ck, "check");
        else ck.textContent = "\u2713";
      }
      if (this.explainDisabled(b, item)) {
        if (refreshItems) b.addEventListener("click", () => b.focus({ preventScroll: true }));
        continue;
      }
      b.addEventListener("click", () => {
        const scrollTop = pop.scrollTop;
        const index = refreshItems ? Array.from(pop.querySelectorAll("button")).indexOf(b) : -1;
        this.closePopover();
        item.run?.();
        if (!refreshItems || this.destroyed) return;
        const next = this.openMenu(refreshItems(), x, y, avoidAt, refreshItems);
        const button = next.querySelectorAll("button")[index];
        (button?.disabled ? next.querySelector("button:not(:disabled)") : button)?.focus({ preventScroll: true });
        next.scrollTop = scrollTop;
      });
    }
    if (pop.lastElementChild?.classList.contains("ggt-menu-sep")) pop.lastElementChild.remove();
    const rowLabels = Array.from(pop.querySelectorAll(".ggt-menu-sizes-label"));
    if (rowLabels.length >= 2) {
      pop.classList.add("is-label-col");
      pop.setCssProps({ "--ggt-label-w": Math.ceil(Math.max(...rowLabels.map((l) => l.getBoundingClientRect().width))) + "px" });
    }
    const place = () => {
      const win = doc.defaultView ?? window;
      const vv2 = win.visualViewport;
      const vw = doc.documentElement.clientWidth;
      const safe = parseFloat(win.getComputedStyle(doc.body).getPropertyValue("--safe-area-inset-top")) || 0;
      const top0 = (vv2 ? vv2.offsetTop : 0) + Math.max(8, safe);
      const kb = parseFloat(win.getComputedStyle(doc.documentElement).getPropertyValue("--keyboard-height")) || 0;
      const bottom0 = Math.min((vv2 ? vv2.offsetTop + vv2.height : doc.documentElement.clientHeight) - 8, win.innerHeight - kb - 8);
      pop.style.maxHeight = `${Math.max(120, bottom0 - top0)}px`;
      const avoid = avoidAt?.();
      const r = pop.getBoundingClientRect();
      pop.style.left = `${Math.max(8, Math.min(x, vw - r.width - 8))}px`;
      if (avoid) {
        const roomB = bottom0 - (avoid.bottom + 8);
        const roomA = avoid.top - 8 - top0;
        const down = r.height <= roomB || r.height > roomA && roomB >= roomA;
        const h = Math.min(r.height, Math.max(120, down ? roomB : roomA));
        pop.style.maxHeight = `${h}px`;
        pop.style.top = `${Math.max(top0, down ? avoid.bottom + 8 : avoid.top - 8 - h)}px`;
        return;
      }
      const below = y + r.height <= bottom0;
      const above = y - r.height >= top0;
      const top = below ? y : above ? y - r.height : bottom0 - r.height;
      pop.style.top = `${Math.max(top0, top)}px`;
    };
    place();
    if (avoidAt) for (const ms of [350, 700]) window.setTimeout(() => this.popover === pop && place(), ms);
    const vv = (doc.defaultView ?? window).visualViewport;
    if (vv) {
      const onVV = () => this.popover === pop ? place() : vv.removeEventListener("resize", onVV);
      vv.addEventListener("resize", onVV);
    }
    pop.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape") {
        ev.stopPropagation();
        this.closePopover();
        this.input.focus();
      }
    });
    this.popover = pop;
    if (refreshItems) pop.querySelector("button:not(:disabled)")?.focus({ preventScroll: true });
    return pop;
  }
  /** 菜单项右边的数字框：打字时左边的文字跟着变；空着、不是数字时按原来的数 */
  countBox(row, button, name, count) {
    const input = row.appendChild(this.root.ownerDocument.createElement("input"));
    input.type = "text";
    input.inputMode = "numeric";
    input.className = "ggt-menu-num";
    input.value = String(count.value);
    input.setAttribute("aria-label", t("insertCount"));
    input.title = t("insertCount");
    const digits = () => input.value.replace(/[０-９]/g, (d) => String.fromCharCode(d.charCodeAt(0) - 65248)).replace(/\D/g, "");
    const value = () => Math.min(count.max, Number(digits())) || count.value;
    const sync = () => {
      const d = digits();
      const want = Number(d) > count.max ? String(count.max) : d;
      if (input.value !== want) input.value = want;
      name.textContent = count.title(value());
    };
    const go = () => {
      const n = value();
      this.closePopover();
      count.run(n);
    };
    button.addEventListener("click", go);
    input.addEventListener("input", (ev) => ev.isComposing || sync());
    input.addEventListener("compositionend", sync);
    input.addEventListener("focus", () => input.select());
    input.addEventListener("keydown", (ev) => {
      if (ev.isComposing || ev.key === "Escape") return;
      ev.stopPropagation();
      if (ev.key === "Enter") {
        ev.preventDefault();
        go();
      } else if (ev.key === "ArrowUp" || ev.key === "ArrowDown") {
        ev.preventDefault();
        input.value = String(Math.max(1, Math.min(count.max, value() + (ev.key === "ArrowUp" ? 1 : -1))));
        sync();
      }
    });
  }
  closePopover() {
    const flush = this.popoverFlush;
    this.popoverFlush = null;
    if (flush && this.popover) flush();
    this.popover?.remove();
    this.popover = null;
  }
  /**
   * 合计行的格子：鼠标停上去说是怎么算的；各列不全是求和时（混着平均、最大、计数），数字前面加个小标签（B 站 lucent2019）。
   * 标签只是显示，格子里还是纯数字
   */
  markCalc(cell, content, c) {
    const how = this.table.meta.calc?.[c];
    if (!how) return;
    cell.title = t(`calc_${how}`);
    if (totalsAllSum(this.table)) return;
    const tag = this.root.ownerDocument.createElement("span");
    tag.className = "ggt-calc-tag";
    tag.textContent = t(`calc_${how}`);
    content.prepend(tag);
  }
  // ---------- 计算列 ----------
  /** 公式出错 / 某一格算不出来的原因 */
  fxText(e) {
    const key = "code" in e ? `fxErr_${e.code}` : `fxEmpty_${e.reason}`;
    return t(key).replace("{name}", e.name ?? "");
  }
  /** 计算列：表头（最后一行）挂 ƒx 标记，数据格加上样式，空着的格子鼠标停上去说原因 */
  markFx(cell, r, c) {
    const tb = this.table;
    if (r === headRows(tb) - 1) {
      const err = formulaError(tb, c);
      const badge = cell.appendChild(this.root.ownerDocument.createElement("span"));
      badge.className = "ggt-fx-badge" + (err ? " is-error" : "");
      badge.appendChild(this.root.ownerDocument.createElement("span")).textContent = "\u0192x";
      badge.title = err ? this.fxText(err) : t("fxBadgeTitle").replace("{f}", formulaOf(tb, c) ?? "");
      cell.classList.add("has-fx");
      if (!this.host.readonly) {
        badge.addEventListener("click", (ev) => {
          ev.stopPropagation();
          this.openFormula(c);
        });
      }
      return;
    }
    if (!isFxCell(tb, r, c)) return;
    cell.classList.add("is-fx");
    if (!tb.cells[r][c]) {
      const note = fxCellNote(tb, r, c);
      if (note) cell.title = this.fxText(note);
    }
  }
  /**
   * 「设置列宽…」（列菜单设这一列；选中一片跨几列时右键菜单里设这几列）：输入一个像素数，都设成这个宽度（在路上反馈：
   * 平均分布只能按现有总宽平分，想按电脑、手机屏幕定一个具体宽度）。挂在表头下面，和公式框一个样子
   */
  /** 锁定列宽时，改列宽的菜单项灰掉并说明原因 */
  lockedWhy() {
    return this.colLocked() ? { disabled: true, why: t("whyColLocked") } : {};
  }
  openWidthBox(p, cols = [p.c]) {
    if (this.colLocked()) return;
    if (this.host.readonly) return;
    if (this.editing) this.commit();
    this.closePopover();
    const tb = this.table;
    const doc = this.root.ownerDocument;
    const el = (parent, tag, cls, text) => {
      const e = parent.appendChild(doc.createElement(tag));
      e.className = cls;
      if (text !== void 0) e.textContent = text;
      return e;
    };
    const pop = doc.body.appendChild(doc.createElement("div"));
    pop.className = "ggt-menu ggt-fx ggt-width-box";
    el(pop, "div", "ggt-fx-title", cols.length > 1 ? t("colWidthTitleN").replace("{n}", String(cols.length)) : t("colWidthTitle"));
    const input = el(pop, "input", "ggt-fx-input");
    input.type = "number";
    input.min = "40";
    input.max = "2000";
    input.step = "1";
    input.inputMode = "numeric";
    const fill = this.fillLike();
    input.value = String(Math.round((fill ? null : widthOf(tb, p.c)) ?? this.colWidths()[p.c] ?? 120));
    el(pop, "div", "ggt-fx-hint", t("colWidthHint"));
    const actions = el(pop, "div", "ggt-fx-actions");
    const cancel = el(actions, "button", "ggt-fx-cancel", t("fxCancel"));
    cancel.type = "button";
    const ok = el(actions, "button", "ggt-fx-ok mod-cta", t("fxOk"));
    ok.type = "button";
    const value = () => {
      const v = Number(input.value.trim().replace(/[０-９]/g, (d) => String.fromCharCode(d.charCodeAt(0) - 65248)));
      return Number.isFinite(v) && v >= 40 && v <= 2e3 ? Math.round(v) : null;
    };
    const update = () => {
      ok.disabled = value() === null;
    };
    const close = () => {
      this.closePopover();
      this.input.focus();
    };
    const confirm = () => {
      const w = value();
      if (w === null) return;
      this.closePopover();
      let n = this.table;
      if (fill) n = this.fillSetWidths(cols, w);
      else for (const c of cols) n = setWidth(n, c, w);
      this.apply(n, this.sel ?? p);
      this.input.focus();
    };
    cancel.addEventListener("click", close);
    ok.addEventListener("click", confirm);
    input.addEventListener("input", update);
    pop.addEventListener("keydown", (ev) => {
      if (ev.isComposing) return;
      if (ev.key === "Escape") {
        ev.preventDefault();
        close();
      } else if (ev.key === "Enter" && ev.target === input) {
        ev.preventDefault();
        confirm();
      } else return;
      ev.stopPropagation();
    });
    const anchor = this.cellEl({ r: Math.max(0, headRows(tb) - 1), c: p.c }) ?? this.root;
    const ar = anchor.getBoundingClientRect();
    const vw = doc.documentElement.clientWidth;
    const vh = doc.documentElement.clientHeight;
    const pr = pop.getBoundingClientRect();
    pop.style.left = `${Math.max(8, Math.min(ar.left, vw - pr.width - 8))}px`;
    pop.style.top = `${ar.bottom + 4 + pr.height > vh - 8 ? Math.max(8, ar.top - 4 - pr.height) : ar.bottom + 4}px`;
    this.popover = pop;
    update();
    input.focus();
    input.select();
  }
  /** 计算列的公式编辑框：挂在这一列的表头下面。输入 { 补全列名、点列名插入、边输入边用第一行数据预览 */
  openFormula(c) {
    if (this.host.readonly) return;
    if (this.editing) this.commit();
    this.closePopover();
    const tb = this.table;
    const doc = this.root.ownerDocument;
    const names = columnNames(tb);
    const usable = names.filter((n, i) => i !== c && nameOk(n) && names.indexOf(n) === names.lastIndexOf(n));
    let places = fxPlacesOf(tb, c);
    const el = (parent, tag, cls, text) => {
      const e = parent.appendChild(doc.createElement(tag));
      e.className = cls;
      if (text !== void 0) e.textContent = text;
      return e;
    };
    const pop = doc.body.appendChild(doc.createElement("div"));
    pop.className = "ggt-menu ggt-fx";
    el(pop, "div", "ggt-fx-title", `${names[c] || t("fxThisCol")} =`);
    const input = el(pop, "input", "ggt-fx-input");
    input.type = "text";
    input.spellcheck = false;
    input.value = formulaOf(tb, c) ?? "";
    input.placeholder = usable.length >= 2 ? `{${usable[0]}} * {${usable[1]}}` : usable.length ? `{${usable[0]}} * 2` : "1 + 2";
    const list = el(pop, "div", "ggt-fx-suggest");
    const chips = el(pop, "div", "ggt-fx-chips");
    el(chips, "span", "ggt-fx-label", usable.length ? t("fxInsert") : t("fxNoNames"));
    for (const name of usable) {
      const b = el(chips, "button", "ggt-fx-chip", name);
      b.type = "button";
      b.addEventListener("click", () => insert(`{${name}}`));
    }
    el(pop, "div", "ggt-fx-hint", t("fxHint"));
    const placeRow = el(pop, "div", "ggt-fx-places");
    el(placeRow, "span", "ggt-fx-label", t("fxPlaces"));
    const placeBtns = [];
    for (const v of [null, 0, 1, 2, 3]) {
      const b = el(placeRow, "button", "ggt-fx-place", v === null ? t("fxAuto") : String(v));
      b.type = "button";
      b.dataset.v = String(v);
      b.addEventListener("click", () => {
        places = v;
        update();
        input.focus();
      });
      placeBtns.push(b);
    }
    const preview = el(pop, "div", "ggt-fx-preview");
    const actions = el(pop, "div", "ggt-fx-actions");
    const cancel = el(actions, "button", "ggt-fx-cancel", t("fxCancel"));
    cancel.type = "button";
    const ok = el(actions, "button", "ggt-fx-ok mod-cta", t("fxOk"));
    ok.type = "button";
    let picks = [];
    let active = 0;
    const brace = () => {
      const pos = input.selectionStart ?? input.value.length;
      const before = input.value.slice(0, pos).replace(/｛/g, "{").replace(/｝/g, "}");
      const i = before.lastIndexOf("{");
      if (i < 0 || before.lastIndexOf("}") > i) return null;
      return { start: i, end: pos, q: before.slice(i + 1).trim().toLowerCase() };
    };
    const showList = () => {
      const b = brace();
      picks = b ? usable.filter((n) => n.toLowerCase().includes(b.q)) : [];
      active = Math.min(active, Math.max(0, picks.length - 1));
      list.replaceChildren();
      list.classList.toggle("is-shown", picks.length > 0);
      picks.forEach((name, i) => {
        const it = el(list, "div", "ggt-suggest-item" + (i === active ? " is-active" : ""), name);
        it.addEventListener("pointerdown", (ev) => {
          ev.preventDefault();
          pick(name);
        });
      });
    };
    const pick = (name) => {
      const b = brace();
      if (!b) return;
      let rest = input.value.slice(b.end);
      if (/^\s*[}｝]/.test(rest)) rest = rest.replace(/^\s*[}｝]/, "");
      input.value = input.value.slice(0, b.start) + `{${name}}` + rest;
      const at = b.start + name.length + 2;
      input.setSelectionRange(at, at);
      update();
    };
    const insert = (text) => {
      const a = input.selectionStart ?? input.value.length;
      const b = input.selectionEnd ?? a;
      input.value = input.value.slice(0, a) + text + input.value.slice(b);
      input.focus();
      input.setSelectionRange(a + text.length, a + text.length);
      update();
    };
    const update = () => {
      placeBtns.forEach((b) => b.classList.toggle("is-checked", b.dataset.v === String(places)));
      const src = input.value;
      const res = checkFormula(this.table, c, src, places);
      preview.classList.remove("is-error");
      if ("error" in res) {
        ok.disabled = true;
        preview.textContent = src.trim() ? this.fxText(res.error) : t("fxStart");
        preview.classList.toggle("is-error", !!src.trim());
      } else {
        ok.disabled = false;
        const vals = new Map(res.refs.map((x) => [x.name, x.value]));
        const expr = prettyOps(src.trim()).replace(/[{｛]([^}｝]*)[}｝]/g, (_, n) => {
          const v = vals.get(n.trim());
          return v === null || v === void 0 ? t("fxBlank") : formatFx(v, null);
        });
        if (headRows(this.table) >= rowCount(this.table) - (hasTotal(this.table) ? 1 : 0)) preview.textContent = t("fxNoRows");
        else if (res.result !== null) preview.textContent = t("fxPreview").replace("{expr}", expr).replace("{v}", res.result);
        else preview.textContent = t("fxPreviewEmpty").replace("{why}", res.empty ? this.fxText(res.empty) : "");
      }
      showList();
    };
    const close = () => {
      this.closePopover();
      this.input.focus();
    };
    const confirm = () => {
      if (ok.disabled) return;
      const src = input.value.trim();
      this.closePopover();
      this.apply(setFormula(this.table, c, src, places), this.sel ?? { r: Math.max(0, headRows(this.table) - 1), c });
      this.input.focus();
    };
    cancel.addEventListener("click", close);
    ok.addEventListener("click", confirm);
    input.addEventListener("input", update);
    input.addEventListener("click", showList);
    input.addEventListener("keyup", (ev) => {
      if (ev.key === "ArrowLeft" || ev.key === "ArrowRight" || ev.key === "Home" || ev.key === "End") showList();
    });
    pop.addEventListener("keydown", (ev) => {
      if (ev.isComposing) return;
      const listOpen = picks.length > 0 && ev.target === input;
      if (listOpen && (ev.key === "ArrowDown" || ev.key === "ArrowUp")) {
        ev.preventDefault();
        active = (active + (ev.key === "ArrowDown" ? 1 : -1) + picks.length) % picks.length;
        showList();
      } else if (listOpen && (ev.key === "Enter" || ev.key === "Tab")) {
        ev.preventDefault();
        pick(picks[active]);
      } else if (ev.key === "Escape") {
        ev.preventDefault();
        if (listOpen) {
          picks = [];
          list.classList.remove("is-shown");
        } else close();
      } else if (ev.key === "Enter" && ev.target === input) {
        ev.preventDefault();
        confirm();
      } else return;
      ev.stopPropagation();
    });
    const anchor = this.cellEl({ r: Math.max(0, headRows(tb) - 1), c }) ?? this.root;
    const ar = anchor.getBoundingClientRect();
    const vw = doc.documentElement.clientWidth;
    const vh = doc.documentElement.clientHeight;
    const pr = pop.getBoundingClientRect();
    pop.style.left = `${Math.max(8, Math.min(ar.left, vw - pr.width - 8))}px`;
    pop.style.top = `${ar.bottom + 4 + pr.height > vh - 8 ? Math.max(8, ar.top - 4 - pr.height) : ar.bottom + 4}px`;
    this.popover = pop;
    update();
    input.focus();
    input.setSelectionRange(input.value.length, input.value.length);
  }
};
var searchMarkLayer = null;
var searchMarkCell = null;
function clearSearchMark() {
  window.CSS?.highlights?.delete("ggt-search");
  searchMarkLayer?.remove();
  searchMarkLayer = null;
  searchMarkCell?.classList.remove("is-search-hit");
  searchMarkCell = null;
}
function findTextRange(root, text, k) {
  const doc = root.ownerDocument;
  const walker = doc.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  let all = "";
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    nodes.push(n);
    all += n.data;
  }
  const hits = [];
  for (let i = all.indexOf(text); i >= 0; i = all.indexOf(text, i + text.length)) hits.push(i);
  if (!hits.length) return null;
  const start = hits[Math.min(k, hits.length - 1)];
  const at = (pos) => {
    let acc = 0;
    for (const n of nodes) {
      if (pos <= acc + n.data.length) return [n, pos - acc];
      acc += n.data.length;
    }
    const last = nodes[nodes.length - 1];
    return [last, last.data.length];
  };
  const range = doc.createRange();
  const [sn, so] = at(start);
  const [en2, eo] = at(start + text.length);
  range.setStart(sn, so);
  range.setEnd(en2, eo);
  return range;
}
var imgMark = (i) => `\uE011${i}\uE011`;
var IMG_MARK_RE = /\uE011(\d+)\uE011/g;
function mdImage(alt, src) {
  const a = alt.replace(/[[\]\n]/g, " ").trim();
  return `![${a}](${/[\s()<>]/.test(src) ? `<${src.replace(/>/g, "%3E")}>` : src})`;
}
function htmlCellText(el, images) {
  const parts = [];
  const walk = (n) => {
    if (n.nodeType === 3) parts.push(n.textContent ?? "");
    else if (n.nodeName === "BR") parts.push("\n");
    else if (n.nodeName === "IMG") {
      const img = n;
      const src = (img.getAttribute("src") ?? "").trim();
      const alt = img.getAttribute("alt") ?? "";
      if (/^https?:\/\//i.test(src)) parts.push(mdImage(alt, src));
      else if (images && /^(data:image\/|file:)/i.test(src)) {
        images.push(src);
        parts.push(imgMark(images.length - 1));
      }
    } else {
      const block = /^(P|DIV|LI)$/.test(n.nodeName) && parts.length && !parts[parts.length - 1].endsWith("\n");
      if (block) parts.push("\n");
      n.childNodes.forEach(walk);
    }
  };
  walk(el);
  return parts.join("").replace(/\u00a0/g, " ").trim();
}
function onWhite(color) {
  const m = /rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?\s*\)/.exec(color);
  if (!m) return /transparent/.test(color) ? null : color;
  let a = m[4] === void 0 ? 1 : parseFloat(m[4]);
  if (m[4]?.endsWith("%")) a /= 100;
  if (a <= 0) return null;
  const mix = (v) => Math.round(parseFloat(v) * a + 255 * (1 - a));
  return `rgb(${mix(m[1])}, ${mix(m[2])}, ${mix(m[3])})`;
}
function imageFrom(data) {
  for (const f of Array.from(data.files ?? [])) if (f.type.startsWith("image/")) return f;
  for (const it of Array.from(data.items ?? [])) {
    if (it.kind !== "file" || !it.type.startsWith("image/")) continue;
    const f = it.getAsFile();
    if (f) return f;
  }
  return null;
}
function tableFromClipboard(data, doc, keepImages = false) {
  const html = data.getData("text/html");
  const plain = (grid) => ({ grid, merges: [], images: [] });
  if (html && /data-ggt="1"/.test(html) && data.getData("text/plain")) return plain(fromTSV(data.getData("text/plain")));
  if (html && /<table/i.test(html)) {
    const parsed = new (doc.defaultView ?? window).DOMParser().parseFromString(html, "text/html");
    const table = parsed.querySelector("table");
    if (table) {
      const images = [];
      const t2 = htmlTableGrid(table, keepImages ? images : void 0);
      if (t2.grid.length && t2.grid.some((r) => r.length)) return { ...t2, images };
    }
  }
  const text = data.getData("text/plain");
  if (!text) return null;
  const lines = text.replace(/\r\n?/g, "\n").trim().split("\n");
  if (lines.length >= 2 && lines[0].includes("|") && isDelimiterRow(lines[1])) {
    const t2 = parseTable(lines);
    if (t2) return plain(t2.cells);
  }
  return plain(fromTSV(text));
}
function htmlTableGrid(table, images) {
  const rows2 = Array.from(table.querySelectorAll("tr")).filter((tr) => tr.closest("table") === table);
  const grid = [];
  const merges2 = [];
  rows2.forEach((tr, r) => {
    var _a;
    const line = grid[r] ?? (grid[r] = []);
    let c = 0;
    for (const cell of Array.from(tr.children).filter((e) => e.nodeName === "TD" || e.nodeName === "TH")) {
      while (line[c] !== void 0) c++;
      const num = (name) => Math.floor(Number(cell.getAttribute(name) ?? 1));
      const cs = Math.min(Math.max(1, num("colspan") || 1), 100);
      const rsRaw = num("rowspan");
      const rs = Math.min(rsRaw === 0 ? rows2.length - r : Math.max(1, rsRaw || 1), rows2.length - r);
      const text = htmlCellText(cell, images);
      for (let dr = 0; dr < rs; dr++) for (let dc = 0; dc < cs; dc++) (grid[_a = r + dr] ?? (grid[_a] = []))[c + dc] = dr || dc ? "" : text;
      if (cs > 1 || rs > 1) merges2.push({ r1: r, c1: c, r2: r + rs - 1, c2: c + cs - 1 });
      c += cs;
    }
  });
  return { grid: grid.map((row) => Array.from(row, (v) => v ?? "")), merges: merges2 };
}
function fillImages(grid, images, links) {
  return grid.map(
    (row) => row.map(
      (v) => v.replace(IMG_MARK_RE, (_m, i) => {
        const k = Number(i);
        return links[k] ?? (/^file:/i.test(images[k] ?? "") ? mdImage("", images[k]) : "");
      })
    )
  );
}
async function imageSrcToFile(src, localUrl2) {
  try {
    let blob;
    if (/^data:/i.test(src)) blob = await (await fetch(src)).blob();
    else {
      const url = localUrl2?.(src);
      if (!url) return null;
      const res = await fetch(url);
      if (!res.ok) return null;
      blob = await res.blob();
    }
    if (!blob.type.startsWith("image/") && !/^file:/i.test(src)) return null;
    const ext = /\.(png|jpe?g|gif|webp|bmp|svg)$/i.exec(src)?.[1].toLowerCase().replace("jpeg", "jpg") ?? (blob.type.split("/")[1] || "png").replace("jpeg", "jpg").replace(/\+.*$/, "");
    const type = blob.type.startsWith("image/") ? blob.type : `image/${ext === "jpg" ? "jpeg" : ext === "svg" ? "svg+xml" : ext}`;
    return new File([blob], `image.${ext}`, { type });
  } catch {
    return null;
  }
}

// src/core/find.ts
var TBLFM_RE = /^<!--\s*TBLFM:.*-->\s*$/;
var BLOCK_ID_RE = /^\^[A-Za-z0-9-]+\s*$/;
var FENCE_RE = /^[ \t]*(`{3,}|~{3,})/;
var LIST_RE = /^[ \t]*(?:[-*+]|\d{1,9}[.)])(?:[ \t]|$)/;
function indentOf(line) {
  return /^[ \t]*/.exec(line)[0];
}
function indentWidth(ws) {
  let w = 0;
  for (const ch of ws) w += ch === "	" ? 4 : 1;
  return w;
}
function strip(line, indent) {
  if (line === void 0 || !line.startsWith(indent)) return null;
  const rest = line.slice(indent.length);
  return /^\s/.test(rest) ? null : rest;
}
function ownerOf(lines, i, indent) {
  const w = indentWidth(indent);
  for (let j = i - 1; j >= 0; j--) {
    const l = lines[j];
    if (!l.trim()) continue;
    if (indentWidth(indentOf(l)) < w) return LIST_RE.test(l) ? j : null;
  }
  return null;
}
function rowLike(line) {
  if (!line.trim() || !line.includes("|")) return false;
  if (/^\s/.test(line) || line.startsWith(">") || line.startsWith("<!--")) return false;
  return true;
}
function blockBoundary(line) {
  const t2 = line.trim();
  return t2 === "" || /^#{1,6}\s/.test(t2) || t2.startsWith("<!--") && t2.endsWith("-->");
}
var QUOTE_PREFIX = /^[ \t]*(?:> ?)+/;
var QUOTED_LINE = /^[ \t]*(?:(?:[-*+]|\d{1,9}[.)])[ \t]+)*>/;
var CALLOUT_RE = /^\s*\[![^\]]+\]/;
function linePrefix(line) {
  return QUOTE_PREFIX.exec(line)?.[0] ?? indentOf(line);
}
function blankLine(line) {
  return line.slice(linePrefix(line).length).trim() === "";
}
var quoteDepth = (prefix) => prefix.split(">").length - 1;
function inner(line, lead, k) {
  if (line === void 0 || !line.startsWith(lead)) return null;
  let s = line.slice(lead.length);
  for (let n = 0; n < k; n++) {
    const m = /^ {0,3}> ?/.exec(s);
    if (!m) return null;
    s = s.slice(m[0].length);
  }
  return s;
}
function quoteOk(lines, i, lead, depth) {
  let header = -1;
  let callout = false;
  for (let k = 1; k <= depth; k++) {
    let start = i;
    while (start > 0 && inner(lines[start - 1], lead, k) !== null) start--;
    if (CALLOUT_RE.test(inner(lines[start], lead, k))) {
      callout = true;
      if (k === depth) header = start;
    }
    let fence = null;
    for (let j = start; j < i; j++) {
      const c = inner(lines[j], lead, k);
      const f = FENCE_RE.exec(c);
      if (fence) {
        if (f && f[1][0] === fence[0] && f[1].length >= fence.length && c.trim() === f[1]) fence = null;
      } else if (f) fence = f[1];
    }
    if (fence) return null;
    for (let j = start - 1; j >= 0; j--) {
      const c = k === 1 ? lines[j] : inner(lines[j], lead, k - 1);
      if (c === null || !c.trim()) break;
      if (QUOTED_LINE.test(c)) return null;
      if (LIST_RE.test(c) || /^\s*#{1,6}\s/.test(c)) break;
    }
  }
  const above = inner(lines[i - 1], lead, depth);
  return above === null || header === i - 1 || blockBoundary(above) ? callout ? "callout" : "quote" : null;
}
function findTables(lines, opts = {}) {
  const out = [];
  let i = 0;
  if (lines[0]?.trim() === "---") {
    const close = lines.findIndex((l, j) => j > 0 && (l.trim() === "---" || l.trim() === "..."));
    if (close > 0) i = close + 1;
  }
  let fence = null;
  for (; i < lines.length; i++) {
    const line = lines[i];
    const f = FENCE_RE.exec(line);
    if (fence) {
      if (f && f[1][0] === fence[0] && f[1].length >= fence.length && line.trim() === f[1].trim()) fence = null;
      continue;
    }
    if (f) {
      fence = f[1];
      continue;
    }
    const indent = opts.quotes ? linePrefix(line) : indentOf(line);
    const quote = quoteDepth(indent);
    const head = line.slice(indent.length);
    const delim = strip(lines[i + 1], indent);
    if (!rowLike(head) || delim === null || !isDelimiterRow(delim)) continue;
    if (splitRow(head).length !== splitRow(delim).length) continue;
    let owner = null;
    let callout = false;
    if (quote) {
      const lead = indentOf(line);
      if (lead) {
        owner = ownerOf(lines, i, lead);
        if (owner === null || indentWidth(lead) <= indentWidth(indentOf(lines[owner]))) continue;
      }
      const ok = quoteOk(lines, i, lead, quote);
      if (!ok) continue;
      callout = ok === "callout";
    } else if (indent) {
      owner = ownerOf(lines, i, indent);
      if (owner === null || indentWidth(indent) <= indentWidth(indentOf(lines[owner]))) continue;
      if (i - 1 !== owner && lines[i - 1].trim() !== "") continue;
    } else if (i > 0 && !blockBoundary(lines[i - 1])) {
      continue;
    }
    let end = i + 2;
    for (; ; ) {
      const row = strip(lines[end], indent);
      if (row === null || !rowLike(row)) break;
      end++;
    }
    const more = quote ? inner(lines[end], indentOf(line), quote) : null;
    if (more !== null && rowLike(more.trim())) {
      i = end;
      continue;
    }
    const tail = [];
    const blanks = [];
    let k = end;
    const at = (n) => strip(lines[n], indent);
    const isBlank = (n) => n < lines.length && (quote ? inner(lines[n], indentOf(line), quote)?.trim() === "" : lines[n].trim() === "");
    const pushBlank = (n) => {
      tail.push("");
      blanks.push(quote ? lines[n] : "");
    };
    if (k < lines.length && BLOCK_ID_RE.test(at(k) ?? "")) {
      tail.push(at(k++));
      if (isBlank(k)) pushBlank(k++);
    } else {
      while (k < lines.length && TBLFM_RE.test(at(k) ?? "")) tail.push(at(k++));
    }
    const blockIdNoBlank = tail.length === 1 && BLOCK_ID_RE.test(tail[0]);
    if (!blockIdNoBlank && !(k < lines.length && parseMetaLine(at(k) ?? ""))) {
      let j = k;
      while (isBlank(j)) j++;
      if (j > k && j < lines.length && parseMetaLine(at(j) ?? "")) {
        for (; k < j; k++) pushBlank(k);
      } else if (j > k && j < lines.length && BLOCK_ID_RE.test(at(j) ?? "")) {
        let m = j + 1;
        while (isBlank(m)) m++;
        if (m > j + 1 && m < lines.length && parseMetaLine(at(m) ?? "")) {
          for (; k < j; k++) pushBlank(k);
          tail.push(at(k++));
          for (; k < m; k++) pushBlank(k);
        }
      }
    }
    const metaText = k < lines.length ? at(k) : null;
    const meta = !blockIdNoBlank && metaText !== null ? parseMetaLine(metaText) : null;
    const metaLine2 = meta ? k : null;
    const stop = meta ? k + 1 : k;
    if (quote && !meta) {
      let j = k;
      while (isBlank(j)) j++;
      if (parseMetaLine(inner(lines[j], indentOf(line), quote)?.trim() ?? "")) {
        i = end - 1;
        continue;
      }
    }
    out.push({ start: i, end, metaLine: metaLine2, meta, stop, tail, indent, quote, blanks, owner, ...callout ? { callout } : {} });
    i = stop - 1;
  }
  return out;
}
function blockRows(lines, b) {
  return lines.slice(b.start, b.end).map((l) => l.slice(b.indent.length));
}
function writeBlock(t2, b) {
  const blank2 = b.indent.includes(">") ? b.indent.trimEnd() : "";
  let n = 0;
  return serializeBlock(t2, b.tail).map((l) => l === "" ? b.blanks?.[n++] ?? blank2 : b.indent + l);
}
function blockTable(lines, b) {
  return parseTable(blockRows(lines, b), b.meta);
}

// src/obsidian/export-csv.ts
var import_obsidian = require("obsidian");
async function saveCsvFile(app, sourcePath, csv) {
  try {
    const { dir, base } = csvPathParts(sourcePath, t("csvDefaultName"));
    const normDir = dir ? (0, import_obsidian.normalizePath)(dir) : "";
    const safeDir = normDir && app.vault.getAbstractFileByPath(normDir) ? normDir : "";
    const prefix = safeDir ? `${safeDir}/` : "";
    let target = "";
    for (let i = 1; i <= 9999; i++) {
      const candidate = (0, import_obsidian.normalizePath)(`${prefix}${i === 1 ? base : `${base} ${i}`}.csv`);
      if (!app.vault.getAbstractFileByPath(candidate) && !await app.vault.adapter.exists(candidate)) {
        target = candidate;
        break;
      }
    }
    if (!target) {
      new import_obsidian.Notice(t("exportCsvFailed").replace("{msg}", "too many files"));
      return null;
    }
    const saved = await app.vault.create(target, csv);
    new import_obsidian.Notice(t("exportedCsv").replace("{path}", saved.path));
    return saved.path;
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    new import_obsidian.Notice(t("exportCsvFailed").replace("{msg}", msg));
    return null;
  }
}

// src/obsidian/insert.ts
var import_obsidian2 = require("obsidian");

// src/core/text-table.ts
function splitTextRows(text) {
  const raw = text.replace(/\r\n?/g, "\n").trim();
  if (!raw) return [];
  if (raw.includes("	")) return fromTSV(raw);
  const lines = raw.split("\n").filter((l) => l.trim());
  if (lines.every((l) => l.includes("|"))) {
    return lines.filter((l) => !/^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/.test(l)).map((l) => splitPipes(l.trim()));
  }
  const even = (rows2) => rows2.every((r) => r.length >= 2) && new Set(rows2.map((r) => r.length)).size === 1;
  const csv = lines.map(splitCSV);
  if (even(csv)) return csv;
  const wide = lines.map((l) => l.trim().split(/ {2,}|\u3000+/));
  if (even(wide)) return wide;
  const single = lines.map((l) => l.trim().split(/\s+/));
  if (even(single)) return single;
  return csv;
}
function splitPipes(line) {
  const out = [];
  let cur = "";
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === "\\" && line[i + 1] === "|") {
      cur += "|";
      i++;
    } else if (ch === "|") {
      out.push(cur);
      cur = "";
    } else cur += ch;
  }
  out.push(cur);
  if (line.startsWith("|")) out.shift();
  if (line.endsWith("|") && !line.endsWith("\\|")) out.pop();
  return out;
}
function splitCSV(line) {
  const out = [];
  let cur = "";
  let q = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (q) {
      if (ch === '"' && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else if (ch === '"') q = false;
      else cur += ch;
    } else if (ch === '"' && !cur.trim()) q = true;
    else if (ch === "," || ch === "\uFF0C") {
      out.push(cur);
      cur = "";
    } else cur += ch;
  }
  out.push(cur);
  return out;
}

// src/obsidian/insert.ts
var MAX_R = 10;
var MAX_C = 8;
function insertTableText(editor, lines, cur = editor.getCursor()) {
  const line = editor.getLine(cur.line);
  const prevBlank = cur.line === 0 || editor.getLine(cur.line - 1).trim() === "";
  if (line.trim() === "") {
    const text = (prevBlank ? "" : "\n") + lines.join("\n") + "\n";
    editor.replaceRange(text, { line: cur.line, ch: 0 }, { line: cur.line, ch: line.length });
    editor.setCursor({ line: cur.line + (prevBlank ? 0 : 1) + lines.length, ch: 0 });
  } else {
    const text = "\n\n" + lines.join("\n") + "\n";
    editor.replaceRange(text, { line: cur.line, ch: line.length });
    editor.setCursor({ line: cur.line + 2 + lines.length, ch: 0 });
  }
}
function openTableGrid(app, insert) {
  new GridModal(app, (r, c) => insert(serializeTable(emptyTable(r, c)))).open();
}
var GridModal = class extends import_obsidian2.Modal {
  constructor(app, pick) {
    super(app);
    this.pick = pick;
  }
  onOpen() {
    this.titleEl.setText(t("gridTitle"));
    this.modalEl.addClass("ggt-grid-modal");
    const grid = this.contentEl.createDiv({ cls: "ggt-grid" });
    const hint = this.contentEl.createDiv({ cls: "ggt-grid-hint" });
    const cells = [];
    let cur = { r: 2, c: 2 };
    const mark = (r, c) => {
      cur = { r, c };
      cells.forEach((row, i) => row.forEach((el, j) => el.toggleClass("is-on", i <= r && j <= c)));
      hint.setText(t("gridHint").replace("{r}", String(r + 1)).replace("{c}", String(c + 1)));
    };
    const insert = () => {
      this.close();
      this.pick(Math.max(2, cur.r + 1), cur.c + 1);
    };
    this.scope.register([], "Enter", (ev) => {
      ev.preventDefault();
      insert();
      return false;
    });
    const step = (dr, dc) => (ev) => {
      ev.preventDefault();
      mark(Math.min(MAX_R - 1, Math.max(1, cur.r + dr)), Math.min(MAX_C - 1, Math.max(0, cur.c + dc)));
      return false;
    };
    this.scope.register([], "ArrowUp", step(-1, 0));
    this.scope.register([], "ArrowDown", step(1, 0));
    this.scope.register([], "ArrowLeft", step(0, -1));
    this.scope.register([], "ArrowRight", step(0, 1));
    for (let r = 0; r < MAX_R; r++) {
      const row = [];
      for (let c = 0; c < MAX_C; c++) {
        const el = grid.createDiv({ cls: "ggt-grid-cell" });
        el.addEventListener("pointerenter", () => mark(r, c));
        el.addEventListener("click", () => {
          mark(r, c);
          insert();
        });
        row.push(el);
      }
      cells.push(row);
    }
    mark(2, 2);
  }
  onClose() {
    this.contentEl.empty();
  }
};
function textToTable(text) {
  const rows2 = splitTextRows(text);
  if (!rows2.length) return null;
  const width2 = Math.max(...rows2.map((r) => r.length));
  const t2 = emptyTable(Math.max(2, rows2.length), width2);
  rows2.forEach((row, i) => row.forEach((v, j) => t2.cells[i][j] = v.trim()));
  return t2;
}

// src/obsidian/insert-menu.ts
var import_view3 = require("@codemirror/view");
var import_obsidian3 = require("obsidian");

// src/obsidian/paste.ts
var import_language = require("@codemirror/language");
var squash = (s) => s.replace(/\s+/g, "");
function isTsvTable(text) {
  if (!text.includes("	")) return false;
  const rows2 = fromTSV(text.replace(/[\r\n]+$/, ""));
  if (rows2.length < 2 || rows2[0].length < 2 || !rows2.every((r) => r.length === rows2[0].length)) return false;
  return !rows2.every((r) => r[0] === "");
}
function pastedGrid(data, doc) {
  const html = data.getData("text/html");
  const text = data.getData("text/plain");
  let ok = isTsvTable(text);
  if (!ok && html && /<table/i.test(html)) {
    const body = new (doc.defaultView ?? window).DOMParser().parseFromString(html, "text/html").body;
    const tables = body.querySelectorAll("table");
    ok = tables.length === 1 && squash(body.textContent ?? "") === squash(tables[0].textContent ?? "");
  }
  if (!ok) return null;
  const clip = tableFromClipboard(data, doc, true);
  const grid = clip?.grid;
  if (!grid || grid.length < 2) return null;
  const width2 = Math.max(...grid.map((r) => r.length));
  return width2 >= 2 ? clip : null;
}
function clipToTable(clip) {
  let t2 = gridToTable(clip.grid);
  for (const m of clip.merges) t2 = mergeCells(t2, m);
  return t2;
}
function pastedSource(data) {
  const html = data.getData("text/html");
  if (!html || !/data-ggt="1"/.test(html)) return null;
  const lines = sourceFromHTML(html);
  if (!lines) return null;
  const last = lines[lines.length - 1];
  const meta = parseMetaLine(last);
  const body = meta ? lines.slice(0, -1) : lines;
  const t2 = parseTable(body, meta);
  return t2 && t2.cells.length >= 2 ? lines : null;
}
function gridToTable(grid) {
  const width2 = Math.max(...grid.map((r) => r.length));
  const t2 = emptyTable(grid.length, width2);
  grid.forEach((row, i) => row.forEach((v, j) => t2.cells[i][j] = v.trim()));
  return t2;
}
function inFence(lines, line) {
  if (lines[0]?.trim() === "---") {
    const end = lines.findIndex((l, i) => i > 0 && /^(---|\.\.\.)\s*$/.test(l));
    if (end < 0 || line <= end) return true;
  }
  let fence = null;
  for (let i = 0; i < line; i++) {
    const m = /^\s*(`{3,}|~{3,}|\$\$)/.exec(lines[i]);
    if (!m) continue;
    const mark = m[1].startsWith("$") ? "$$" : m[1];
    if (fence === null) fence = mark;
    else if (mark[0] === fence[0] && mark.length >= fence.length) fence = null;
  }
  return fence !== null;
}
function canPlaceTableAt(editor, from = editor.getCursor("from")) {
  const lines = Array.from({ length: editor.lineCount() }, (_, i) => editor.getLine(i));
  if (findTables(lines, { quotes: true }).some((b) => b.start <= from.line && from.line < b.stop)) return false;
  if (inFence(lines, from.line)) return false;
  const cm = editor.cm;
  if (!cm) return true;
  const pos = editor.posToOffset(from);
  for (let n = (0, import_language.syntaxTree)(cm.state).resolveInner(pos, -1); n; n = n.parent) {
    if (/code|math|frontmatter|table/i.test(n.name)) return false;
  }
  const line = cm.state.doc.lineAt(pos);
  const head = line.text.slice(0, pos - line.from);
  if ((head.match(/`/g)?.length ?? 0) % 2 === 1 || (head.match(/\$/g)?.length ?? 0) % 2 === 1) return false;
  return true;
}
function insertTableAtSelection(editor, lines) {
  const from = editor.getCursor("from");
  const to = editor.getCursor("to");
  const before = editor.getRange({ line: from.line, ch: 0 }, from).replace(/\s+$/, "");
  const after = editor.getRange(to, { line: to.line, ch: editor.getLine(to.line).length }).replace(/^\s+/, "");
  const prevBlank = from.line === 0 || editor.getLine(from.line - 1).trim() === "";
  const nextBlank = to.line + 1 >= editor.lineCount() || editor.getLine(to.line + 1).trim() === "";
  const lead = before ? `${before}

` : prevBlank ? "" : "\n";
  const tail = after ? `

${after}` : nextBlank ? "" : "\n";
  editor.replaceRange(lead + lines.join("\n") + tail, { line: from.line, ch: 0 }, { line: to.line, ch: editor.getLine(to.line).length });
  const end = from.line + (lead.match(/\n/g)?.length ?? 0) + lines.length - 1;
  editor.setCursor({ line: Math.min(editor.lineCount() - 1, end + (after ? 2 : 1)), ch: 0 });
}

// src/obsidian/insert-menu.ts
function registerInsertTableMenu(plugin) {
  const { app } = plugin;
  let context;
  const listen = (doc) => {
    const win = doc.defaultView;
    if (!win) return;
    plugin.registerDomEvent(win, "contextmenu", (evt) => {
      context = void 0;
      const target = evt.target;
      const editorEl = target?.closest?.(".cm-content");
      const cm = editorEl && import_view3.EditorView.findFromDOM(editorEl);
      if (!cm || cm.contentDOM !== editorEl || !evt.clientX && !evt.clientY) return;
      const offset = target?.closest(".ggt, .cm-table-widget") ? null : cm.posAtCoords({ x: evt.clientX, y: evt.clientY }, false);
      const current = { cm, doc: cm.state.doc, offset };
      context = current;
      win.setTimeout(() => {
        if (context === current) context = void 0;
      }, 1e3);
    }, { capture: true });
  };
  const documents = /* @__PURE__ */ new Set([app.workspace.containerEl.ownerDocument]);
  app.workspace.iterateAllLeaves((leaf) => documents.add(leaf.view.containerEl.ownerDocument));
  documents.forEach(listen);
  plugin.registerEvent(app.workspace.on("window-open", (_workspace, win) => listen(win.document)));
  plugin.registerEvent(app.workspace.on("editor-menu", (menu, editor, info) => {
    if (!(info instanceof import_obsidian3.MarkdownView)) return;
    const file = info.file;
    const cm = editor.cm;
    if (!file || !cm) return;
    const doc = cm.state.doc;
    const hit = context?.cm === cm ? context : void 0;
    if (hit) context = void 0;
    if (hit && (hit.offset === null || hit.doc !== doc)) return;
    const canWrite = () => info.file === file && info.editor === editor && info.getMode() === "source" && cm.contentDOM.isConnected && cm.contentDOM.isContentEditable && !cm.state.readOnly && cm.state.doc === doc;
    if (!canWrite()) return;
    const cursor = hit?.offset == null ? editor.getCursor() : editor.offsetToPos(hit.offset);
    if (!canPlaceTableAt(editor, cursor)) return;
    menu.addItem((item) => item.setTitle(t("cmd_insertTable")).setIcon("table").onClick(() => {
      if (!canWrite()) return;
      openTableGrid(app, (lines) => {
        if (canWrite()) insertTableText(editor, lines, cursor);
      });
    }));
  }));
}

// src/obsidian/host.ts
var import_obsidian9 = require("obsidian");

// src/obsidian/footnote.ts
var DEF_RE = /^ {0,3}\[\^([^\]\s]+)\]:[ \t]?(.*)$/;
var MARK_RE = /\[\^([^\]\s]+)\](?!:)|\^\[((?:[^[\]\n]|\[\[[^\]\n]*\]\]|\[[^\]\n]*\])*)\]/g;
var FENCE_RE2 = /^ {0,3}(`{3,}|~{3,})/;
function blankCode(line) {
  return line.replace(/(`+)([\s\S]*?)\1/g, (m) => " ".repeat(m.length));
}
function hasFootnote(md) {
  return md.includes("[^") || md.includes("^[");
}
function footnoteIndex(doc) {
  const lines = doc.split("\n");
  const def = /* @__PURE__ */ new Map();
  const defLine = /* @__PURE__ */ new Map();
  const body = [];
  let fence = null;
  lines.forEach((line, i) => {
    const f = FENCE_RE2.exec(line);
    if (fence) {
      if (f && f[1][0] === fence[0] && f[1].length >= fence.length) fence = null;
      return;
    }
    if (f) {
      fence = f[1];
      return;
    }
    const d = DEF_RE.exec(line);
    if (d) {
      if (!def.has(d[1])) {
        def.set(d[1], d[2].trim());
        defLine.set(d[1], i);
      }
      return;
    }
    body.push([i, blankCode(line)]);
  });
  const ref = /* @__PURE__ */ new Map();
  const occ = /* @__PURE__ */ new Map();
  const inline = [];
  let n = 0;
  for (const [i, line] of body) {
    for (const m of line.matchAll(MARK_RE)) {
      if (m[1] !== void 0) {
        if (!def.has(m[1])) continue;
        if (!ref.has(m[1])) ref.set(m[1], ++n);
        const list = occ.get(m[1]) ?? [];
        list.push(i);
        occ.set(m[1], list);
      } else inline.push({ text: m[2], n: ++n });
    }
  }
  return { ref, inline, def, defLine, occ };
}
function esc2(s) {
  return s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function sup(n, attrs) {
  return `<sup class="footnote-ref ggt-fn" data-fn="${n}"${attrs}><a class="footnote-link">[${n}]</a></sup>`;
}
function footnoteDef(doc, id) {
  const line = footnoteIndex(doc).defLine.get(id);
  if (line === void 0) return null;
  const lines = doc.split("\n");
  const out = [DEF_RE.exec(lines[line])?.[2] ?? ""];
  for (let i = line + 1; i < lines.length; i++) {
    const l = lines[i];
    if (/^(?: {4}|\t)/.test(l)) out.push(l.replace(/^(?: {4}|\t)/, ""));
    else if (!l.trim() && /^(?: {4}|\t)\S/.test(lines.slice(i + 1).find((x) => x.trim()) ?? "")) out.push("");
    else break;
  }
  return out.join("\n").trim();
}
function markFootnotes(md, idx) {
  const code = blankCode(md);
  const used = /* @__PURE__ */ new Set();
  let out = "";
  let last = 0;
  for (const m of code.matchAll(MARK_RE)) {
    const at = m.index ?? 0;
    let html = null;
    if (m[1] !== void 0) {
      const n = idx.ref.get(m[1]);
      if (n !== void 0) html = sup(n, ` data-fn-id="${esc2(m[1])}"`);
    } else {
      const hit = idx.inline.find((x) => x.text === m[2] && !used.has(x.n));
      if (hit) used.add(hit.n);
      html = sup(hit ? hit.n : "*", ` data-fn-text="${esc2(m[2])}"`);
    }
    if (html === null) continue;
    out += md.slice(last, at) + html;
    last = at + m[0].length;
  }
  return last === 0 ? md : out + md.slice(last);
}
function nextFootnoteId(doc) {
  const idx = footnoteIndex(doc);
  let max = 0;
  for (const id of [...idx.def.keys(), ...idx.ref.keys()]) if (/^\d+$/.test(id)) max = Math.max(max, Number(id));
  for (const m of doc.matchAll(/\[\^(\d+)\]/g)) max = Math.max(max, Number(m[1]));
  return String(max + 1);
}
function anchorFootnotes(el, idx, start, docId) {
  const seen = /* @__PURE__ */ new Map();
  for (const sup2 of Array.from(el.querySelectorAll(".ggt-cell .ggt-fn"))) {
    const n = Number(sup2.dataset.fn);
    if (!Number.isFinite(n)) continue;
    const id = sup2.dataset.fnId;
    let k = 0;
    if (id !== void 0) {
      if (!seen.has(id)) seen.set(id, (idx.occ.get(id) ?? []).filter((l) => l < start).length);
      k = seen.get(id);
      seen.set(id, k + 1);
    }
    const ref = `fnref-${n}${k ? `-${k}` : ""}-${docId}`;
    sup2.id = ref;
    sup2.setAttribute("data-footnote-id", ref);
    sup2.querySelector("a.footnote-link")?.setAttribute("href", `#fn-${n}-${docId}`);
  }
}

// src/obsidian/keys.ts
var import_obsidian6 = require("obsidian");

// src/obsidian/insert-footnote.ts
var import_obsidian5 = require("obsidian");

// src/obsidian/insert-footnote-patch.ts
function patchCommandCallbacks(cmd, handlers) {
  if (!cmd) return () => {
  };
  const origEditorCheck = typeof cmd.editorCheckCallback === "function" ? cmd.editorCheckCallback : void 0;
  const origCheck = typeof cmd.checkCallback === "function" ? cmd.checkCallback : void 0;
  const origEditor = typeof cmd.editorCallback === "function" ? cmd.editorCallback : void 0;
  if (!origEditorCheck && !origCheck && !origEditor) return () => {
  };
  let depth = 0;
  const delegate = (fn) => {
    depth++;
    try {
      return fn();
    } finally {
      depth--;
    }
  };
  const restores = [];
  if (origEditorCheck) {
    const wrappedEditorCheck = (checking, editor, ctx) => {
      if (depth === 0) {
        if (checking) {
          if (handlers.canHandle(editor, ctx)) return true;
        } else if (handlers.canHandle(editor, ctx) && handlers.handle(editor, ctx)) {
          return true;
        }
      }
      return delegate(() => origEditorCheck.call(cmd, checking, editor, ctx));
    };
    cmd.editorCheckCallback = wrappedEditorCheck;
    restores.push(() => {
      if (cmd.editorCheckCallback === wrappedEditorCheck) cmd.editorCheckCallback = origEditorCheck;
    });
  }
  if (origCheck) {
    const wrappedCheck = (checking) => {
      if (depth === 0) {
        const resolved = handlers.resolveContext();
        if (resolved) {
          if (checking) {
            if (handlers.canHandle(resolved.editor, resolved.ctx)) return true;
          } else if (handlers.canHandle(resolved.editor, resolved.ctx) && handlers.handle(resolved.editor, resolved.ctx)) {
            return true;
          }
          return delegate(() => origCheck.call(cmd, checking));
        }
        return origCheck.call(cmd, checking);
      }
      return delegate(() => origCheck.call(cmd, checking));
    };
    cmd.checkCallback = wrappedCheck;
    restores.push(() => {
      if (cmd.checkCallback === wrappedCheck) cmd.checkCallback = origCheck;
    });
  }
  if (origEditor) {
    const wrappedEditor = (editor, ctx) => {
      if (depth === 0 && handlers.canHandle(editor, ctx) && handlers.handle(editor, ctx)) return;
      return delegate(() => origEditor.call(cmd, editor, ctx));
    };
    cmd.editorCallback = wrappedEditor;
    restores.push(() => {
      if (cmd.editorCallback === wrappedEditor) cmd.editorCallback = origEditor;
    });
  }
  return () => {
    for (const restore of restores) restore();
  };
}

// src/obsidian/live-preview.ts
var import_state4 = require("@codemirror/state");
var import_view5 = require("@codemirror/view");
var import_commands2 = require("@codemirror/commands");
var import_obsidian4 = require("obsidian");

// src/core/diff.ts
var isHigh = (s, i) => {
  const c = s.charCodeAt(i);
  return c >= 55296 && c <= 56319;
};
var isLow = (s, i) => {
  const c = s.charCodeAt(i);
  return c >= 56320 && c <= 57343;
};
function diffOne(a, b) {
  if (a === b) return null;
  const max = Math.min(a.length, b.length);
  let p = 0;
  while (p < max && a.charCodeAt(p) === b.charCodeAt(p)) p++;
  if (p > 0 && isHigh(a, p - 1)) p--;
  let s = 0;
  while (s < max - p && a.charCodeAt(a.length - 1 - s) === b.charCodeAt(b.length - 1 - s)) s++;
  if (s > 0 && isLow(a, a.length - s)) s--;
  return { from: p, to: a.length - s, insert: b.slice(p, b.length - s) };
}
function diffText(oldText, newText, base = 0) {
  if (oldText === newText) return [];
  const a = oldText.split("\n");
  const b = newText.split("\n");
  if (a.length !== b.length) {
    const d = diffOne(oldText, newText);
    return [{ from: base + d.from, to: base + d.to, insert: d.insert }];
  }
  const out = [];
  let at = base;
  for (let i = 0; i < a.length; i++) {
    const d = diffOne(a[i], b[i]);
    if (d) out.push({ from: at + d.from, to: at + d.to, insert: d.insert });
    at += a[i].length + 1;
  }
  return out;
}

// src/core/indent.ts
var LIST_RE2 = /^([ \t]*)((?:[-*+]|\d{1,9}[.)])(?:[ \t]+|$))/;
function indentOf2(line) {
  return /^[ \t]*/.exec(line)[0];
}
function width(ws) {
  let w = 0;
  for (const ch of ws) w += ch === "	" ? 4 : 1;
  return w;
}
function itemAbove(lines, start) {
  let j = start - 1;
  while (j >= 0 && !lines[j].trim()) j--;
  if (j < 0) return null;
  for (let k = j; k >= 0; k--) {
    const l = lines[k];
    if (!l.trim()) continue;
    if (LIST_RE2.test(l)) return k;
    if (!width(indentOf2(l))) return null;
  }
  return null;
}
function unitFor(lines, item) {
  const own = indentOf2(item);
  if (own.includes("	")) return "	";
  let spaces = 0;
  for (const l of lines) {
    const m = LIST_RE2.exec(l);
    if (!m || !m[1]) continue;
    if (m[1].includes("	")) return "	";
    if (!spaces || m[1].length < spaces) spaces = m[1].length;
  }
  return spaces ? " ".repeat(spaces) : "	";
}
function canIndent(lines, block, dir) {
  if (block.quote) return false;
  if (dir < 0) return block.owner !== null;
  const item = itemAbove(lines, block.start);
  return item !== null && item !== block.owner;
}
function indentTable(lines, block, dir) {
  if (!canIndent(lines, block, dir)) return null;
  const table = blockTable(lines, block);
  if (!table) return null;
  if (dir > 0) {
    const item = itemAbove(lines, block.start);
    const indent = indentOf2(lines[item]) + unitFor(lines, lines[item]);
    const body2 = writeBlock(table, { tail: block.tail, indent });
    let from = block.start;
    while (from - 1 > item && !lines[from - 1].trim()) from--;
    const out = [...lines.slice(0, from), ...body2, ...lines.slice(block.stop)];
    const next = from + body2.length;
    if (next < out.length && out[next].trim() && !width(indentOf2(out[next])) && !LIST_RE2.test(out[next])) out.splice(next, 0, "");
    return out;
  }
  const body = writeBlock(table, { tail: block.tail, indent: "" });
  const rest = [...lines.slice(0, block.start), ...lines.slice(block.stop)];
  let at = block.start;
  if (at > 0 && at < rest.length && !rest[at - 1].trim() && !rest[at].trim()) rest.splice(at, 1);
  let end = at;
  for (; end < rest.length; end++) {
    const l = rest[end];
    if (l.trim() && !width(indentOf2(l)) && !LIST_RE2.test(l)) break;
  }
  while (end > 0 && !rest[end - 1].trim()) end--;
  at = end;
  const ins = [...body];
  if (at > 0) ins.unshift("");
  if (at < rest.length && rest[at].trim()) ins.push("");
  rest.splice(at, 0, ...ins);
  return rest;
}

// src/obsidian/cap-align.ts
var import_state3 = require("@codemirror/state");
var import_view4 = require("@codemirror/view");

// src/core/caption.ts
function capHash(s) {
  let h = 2166136261;
  for (const ch of s.split("\n").map((l) => l.trim()).join("\n").trim()) {
    h ^= ch.codePointAt(0);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h.toString(36);
}
function hangPrefixLength(text) {
  const m = /^\s*(?:注|notes?)\s*[:：]\s*/i.exec(text);
  return m && m[0].length < text.length ? m[0].length : 0;
}
function canCaption(b) {
  return b.indent === "" && b.quote === 0 && b.owner === null && !b.callout;
}
var blank = (l) => l === void 0 || l.trim() === "";
var capHashLines = (ls) => capHash(ls.join("\n"));
function captionLines(lines, b) {
  const out = { title: null, note: null, noteEnd: null };
  if (!canCaption(b) || !b.meta) return out;
  const { title, note } = b.meta;
  const i = b.start - 2;
  if (typeof title === "string" && i >= 0 && blank(lines[b.start - 1]) && (i === 0 || blank(lines[i - 1])) && capHash(lines[i]) === title) {
    if (lines[i].trim() !== "" || title === capHash("")) out.title = i;
  }
  const j = b.metaLine === null ? -1 : b.metaLine + 1;
  if (typeof note === "string" && j > 0 && j < lines.length) {
    let end = j;
    while (end + 1 < lines.length && !blank(lines[end + 1])) end++;
    for (let e = blank(lines[j]) ? j : end; e >= j; e--) {
      if (capHashLines(lines.slice(j, e + 1)) !== note) continue;
      if (e > j || lines[j].trim() !== "" || note === capHash("")) {
        out.note = j;
        out.noteEnd = e;
      }
      break;
    }
  }
  return out;
}
function setCaption(lines, b, kind, on, text) {
  if (!canCaption(b)) return null;
  const table = blockTable(lines, b);
  if (!table) return null;
  const cap = captionLines(lines, b);
  const at = kind === "title" ? cap.title : cap.note;
  if (on === (at !== null)) return null;
  const meta = { ...table.meta };
  if (on) meta[kind] = capHash(text);
  else delete meta[kind];
  const block = writeBlock({ ...table, meta }, b);
  const before = lines.slice(0, b.start);
  const after = lines.slice(b.stop);
  if (kind === "title") {
    if (on) {
      const lead = before.length && !blank(before[before.length - 1]) ? [""] : [];
      return { lines: [...before, ...lead, text, "", ...block, ...after], select: before.length + lead.length };
    }
    return { lines: [...before.slice(0, at), ...before.slice(at + 2), ...block, ...after], select: null };
  }
  if (on) {
    const gap = after.length && !blank(after[0]) ? [""] : [];
    const metaAt = before.length + block.length;
    return { lines: [...before, ...block, text, ...gap, ...after], select: metaAt };
  }
  return { lines: [...before, ...block, ...after.slice(cap.noteEnd - at + 1)], select: null };
}

// src/obsidian/cap-align.ts
var CAP = ".ggt-cap-title, .ggt-cap-note";
var HOLDER = ".ggt-lp, .ggt-reading";
var CAP_NOTE_SCALE = 0.875;
function parsePx(raw) {
  const s = (raw ?? "").trim();
  if (!s.endsWith("px")) return 0;
  const v = parseFloat(s);
  return Number.isFinite(v) && v > 0 ? v : 0;
}
function capNoteFontSize(rawTsize, rawFs, fallbackTableFontSize = "") {
  const tsize = parsePx(rawTsize) || parsePx(fallbackTableFontSize);
  if (!tsize) return 0;
  const parsedFs = parseFloat((rawFs ?? "").trim());
  const fs = Number.isFinite(parsedFs) && parsedFs > 0 ? parsedFs : 1;
  const base = tsize * fs;
  const note = Math.round(base * CAP_NOTE_SCALE * 100) / 100;
  return note < base ? note : Math.max(0.01, Math.floor(base * 100 - 1) / 100);
}
function blockOf(e, scope) {
  if (e.matches(".cm-line")) return e;
  let b = e;
  while (b && b.parentElement !== scope && !b.parentElement?.matches(".markdown-preview-section, .markdown-rendered")) b = b.parentElement;
  return b;
}
function holderIn(b) {
  return b.matches(HOLDER) ? b : b.querySelector(HOLDER);
}
function tableFor(e, scope) {
  const b = blockOf(e, scope);
  if (!b) return null;
  const down = e.matches(".ggt-cap-title");
  let n = down ? b.nextElementSibling : b.previousElementSibling;
  for (let i = 0; n && i < 60; i++) {
    const h = holderIn(n);
    if (h) return h;
    const skip = !n.textContent?.trim() || !down && n.matches(CAP) || !down && n.querySelector(CAP);
    if (!skip) return null;
    n = down ? n.nextElementSibling : n.previousElementSibling;
  }
  return null;
}
function noteSizeOf(holder) {
  const root = holder.querySelector(".ggt");
  if (!root || !root.isConnected) return 0;
  const win = root.win;
  const cs = win.getComputedStyle(root);
  const rawTsize = cs.getPropertyValue("--ggt-tsize");
  const rawFs = cs.getPropertyValue("--ggt-fs");
  let fallback = "";
  if (!parsePx(rawTsize)) {
    const tableEl = root.querySelector(".ggt-table");
    if (tableEl) fallback = win.getComputedStyle(tableEl).fontSize;
  }
  return capNoteFontSize(rawTsize, rawFs, fallback);
}
function prefixWidth(e, n) {
  const w = e.doc.createTreeWalker(e, NodeFilter.SHOW_TEXT);
  const r = e.doc.createRange();
  let first = null;
  let seen = 0;
  for (let t2 = w.nextNode(); t2; t2 = w.nextNode()) {
    for (let i = 0; i < t2.data.length; i++, seen++) {
      if (seen !== 0 && seen !== n) continue;
      r.setStart(t2, i);
      r.setEnd(t2, i + 1);
      const b = r.getClientRects()[0];
      if (!b) return 0;
      if (seen === 0) first = b;
      else return first && Math.abs(b.top - first.top) < b.height / 2 ? Math.max(0, Math.round((b.left - first.left) * 100) / 100) : 0;
    }
  }
  return 0;
}
var paraOf = (e) => e.matches("p") ? e : e.querySelector(":scope > p");
function lpHang(first) {
  if (!first.nextElementSibling?.matches(".ggt-cap-note")) return 0;
  const n = hangPrefixLength(first.textContent ?? "");
  return n ? prefixWidth(first, n) : 0;
}
function readingHang(e) {
  const p = paraOf(e);
  if (!p || !p.querySelector("br")) return 0;
  const n = hangPrefixLength(p.textContent ?? "");
  return n ? prefixWidth(p, n) : 0;
}
function insets(e, holder) {
  const root = holder.querySelector(".ggt");
  const t2 = root?.querySelector("table");
  const capCenter = e.matches(".ggt-cap-title") && e.doc.body.classList.contains("ggt-cap-title-center");
  if (!holder.classList.contains("ggt-center-host") && !capCenter || !root || !t2 || root.classList.contains("is-full")) return [0, 0];
  const er = e.getBoundingClientRect(), tr = t2.getBoundingClientRect();
  if (!er.width || !tr.width) return [0, 0];
  const left = er.left, right = er.right;
  return [Math.max(0, Math.round(tr.left - left)), Math.max(0, Math.round(right - tr.right))];
}
var setInsets = import_state3.StateEffect.define();
function insetDeco(it) {
  const style = [];
  if (it.l || it.r) style.push(`--ggt-cap-l: ${it.l}px; --ggt-cap-r: ${it.r}px`);
  if (it.sz) style.push(`--ggt-cap-size: ${it.sz}px`);
  if (it.h) style.push(`--ggt-cap-base: ${it.base}px; --ggt-cap-hang: ${it.h}px`);
  return import_view4.Decoration.line({ attributes: { style: style.join("; "), ...it.h && it.first ? { class: "ggt-cap-hang-first" } : {} } });
}
var insetField = import_state3.StateField.define({
  create: () => ({ list: [], deco: import_view4.Decoration.none }),
  update(v, tr) {
    for (const e of tr.effects) {
      if (!e.is(setInsets)) continue;
      const list2 = [...e.value].sort((a, b2) => a.pos - b2.pos);
      const b = new import_state3.RangeSetBuilder();
      for (const it of list2) b.add(it.pos, it.pos, insetDeco(it));
      return { list: list2, deco: b.finish() };
    }
    if (!tr.docChanged || !v.list.length) return v;
    const list = v.list.map((it) => ({ ...it, pos: tr.changes.mapPos(it.pos) }));
    return { list, deco: v.deco.map(tr.changes) };
  },
  provide: (f) => import_view4.EditorView.decorations.from(f, (v) => v.deco)
});
var capInsetField = insetField;
function alignCaptionsIn(scope, pass = 0) {
  if (!scope) return;
  const caps = Array.from(scope.querySelectorAll(CAP));
  const view = scope.matches(".cm-content") ? import_view4.EditorView.findFromDOM(scope) : null;
  if (view) {
    if (!view.state.field(insetField, false)) return;
    const list = [];
    const plain = scope.querySelector(":scope > .cm-line:not(.ggt-cap-note):not(.ggt-cap-title)");
    const base = plain ? parseFloat(plain.win.getComputedStyle(plain).paddingInlineStart) || 0 : 0;
    let hang = 0;
    let sz = 0;
    let remeasureHang = false;
    for (const e of caps) {
      const h = tableFor(e, scope);
      const [l, r] = h ? insets(e, h) : [0, 0];
      const note = e.matches(".ggt-cap-note");
      const first = note && !e.previousElementSibling?.matches(".ggt-cap-note");
      if (!note) {
        hang = 0;
        sz = 0;
      } else if (first) {
        sz = h ? noteSizeOf(h) : 0;
        const hasHang = !!e.nextElementSibling?.matches(".ggt-cap-note") && hangPrefixLength(e.textContent ?? "") > 0;
        hang = hasHang ? lpHang(e) : 0;
        if (hasHang && parsePx(e.style.getPropertyValue("--ggt-cap-size")) !== sz) remeasureHang = true;
      }
      if (!l && !r && !hang && !sz) continue;
      let pos;
      try {
        pos = view.state.doc.lineAt(view.posAtDOM(e)).from;
      } catch {
        continue;
      }
      list.push({ pos, l, r, h: note ? hang : 0, sz: note ? sz : 0, first, base });
    }
    list.sort((a, b) => a.pos - b.pos);
    const cur = view.state.field(insetField).list;
    const same = cur.length === list.length && cur.every(
      (c, i) => c.pos === list[i].pos && c.l === list[i].l && c.r === list[i].r && c.sz === list[i].sz && (c.h === list[i].h || c.h > 0 && list[i].h > 0 && Math.abs(c.h - list[i].h) < 0.1) && c.first === list[i].first && c.base === list[i].base
    );
    if (!same) {
      view.dispatch({ effects: setInsets.of(list) });
      if (pass === 0 && remeasureHang) alignCaptionsIn(scope, 1);
    }
    return;
  }
  if (!caps.length) return;
  const todo = caps.map((e) => {
    const h = tableFor(e, scope);
    const note = e.matches(".ggt-cap-note");
    return [e, h ? insets(e, h) : [0, 0], note && h ? noteSizeOf(h) : 0, note];
  });
  for (const [e, [l, r], sz] of todo) {
    if (sz) {
      const val = `${sz}px`;
      if (e.style.getPropertyValue("--ggt-cap-size") !== val) e.style.setProperty("--ggt-cap-size", val);
    } else if (e.style.getPropertyValue("--ggt-cap-size")) e.style.removeProperty("--ggt-cap-size");
    if (l || r) {
      const lv = `${l}px`, rv = `${r}px`;
      if (e.style.getPropertyValue("--ggt-cap-l") !== lv) e.style.setProperty("--ggt-cap-l", lv);
      if (e.style.getPropertyValue("--ggt-cap-r") !== rv) e.style.setProperty("--ggt-cap-r", rv);
    } else {
      if (e.style.getPropertyValue("--ggt-cap-l")) e.style.removeProperty("--ggt-cap-l");
      if (e.style.getPropertyValue("--ggt-cap-r")) e.style.removeProperty("--ggt-cap-r");
    }
  }
  const hangs = todo.map(([e, , , note]) => [e, note ? readingHang(e) : 0]);
  for (const [e, hang] of hangs) {
    if (hang) {
      const cur = parsePx(e.style.getPropertyValue("--ggt-cap-hang"));
      if (!cur || Math.abs(cur - hang) >= 0.1) e.style.setProperty("--ggt-cap-hang", `${hang}px`);
    } else if (e.style.getPropertyValue("--ggt-cap-hang")) e.style.removeProperty("--ggt-cap-hang");
  }
}
var scopeOf = (el) => el.closest(".cm-content, .markdown-preview-sizer, .markdown-rendered");
var pending = /* @__PURE__ */ new Set();
function queueAlign(el) {
  const s = el && scopeOf(el);
  if (!s || pending.has(s)) return;
  pending.add(s);
  window.requestAnimationFrame(() => {
    pending.delete(s);
    alignCaptionsIn(s);
  });
}
function queueAlignAttached(el, tries = 10) {
  if (el.isConnected) queueAlign(el);
  else if (tries > 0) window.requestAnimationFrame(() => queueAlignAttached(el, tries - 1));
}
var ro = null;
var watched = /* @__PURE__ */ new WeakSet();
var shown = /* @__PURE__ */ new WeakSet();
function watchTable(holder) {
  queueAlign(holder);
  const root = holder.querySelector(".ggt");
  ro ?? (ro = new ResizeObserver((entries) => {
    for (const en2 of entries) {
      if (en2.target.isConnected) {
        shown.add(en2.target);
        queueAlign(en2.target);
      } else if (shown.has(en2.target)) ro.unobserve(en2.target);
    }
  }));
  for (const el of [holder, root]) {
    if (el && !watched.has(el)) {
      watched.add(el);
      ro.observe(el);
    }
  }
}

// src/obsidian/diag-ref.ts
var diagRef = { diag: null };

// src/obsidian/widget-coords.ts
var DEFAULT_LINE_HEIGHT = 24;
var MAX_LINE_HEIGHT = 48;
function parseLineHeight(raw) {
  const n = typeof raw === "number" ? raw : typeof raw === "string" ? parseFloat(raw) : NaN;
  if (!Number.isFinite(n) || n <= 0) return DEFAULT_LINE_HEIGHT;
  return Math.min(n, MAX_LINE_HEIGHT);
}
function tableWidgetCoords(rect, pos, lineHeight) {
  if (!Number.isFinite(rect.left) || !Number.isFinite(rect.top) || !Number.isFinite(rect.bottom) || !Number.isFinite(rect.width) || !Number.isFinite(rect.height)) {
    return null;
  }
  if (rect.width <= 0 || rect.height <= 0 || rect.bottom <= rect.top) return null;
  const lineH = parseLineHeight(lineHeight);
  if (pos <= 0) {
    return {
      left: rect.left,
      right: rect.left,
      top: rect.top,
      bottom: Math.min(rect.bottom, rect.top + lineH)
    };
  }
  return {
    left: rect.left,
    right: rect.left,
    top: Math.max(rect.top, rect.bottom - lineH),
    bottom: rect.bottom
  };
}

// src/obsidian/live-preview.ts
var HOLD = "obsidian-search-match-highlight";
function holdCallout(view, wrap) {
  if (!wrap.ggtCallout) return;
  const editor = view.state.field(import_obsidian4.editorInfoField, false)?.editor;
  if (!editor?.addHighlights || !editor.removeHighlights) return;
  if (wrap.ggtRelease) {
    if (editor.hasHighlight?.(HOLD) ?? true) return;
    wrap.ggtRelease();
  }
  let line;
  try {
    line = view.state.doc.lineAt(view.posAtDOM(wrap));
  } catch {
    return;
  }
  if (line.to <= line.from) return;
  const theirs = editor.hasHighlight?.(HOLD) ?? false;
  const n = line.number - 1;
  try {
    editor.addHighlights([{ from: { line: n, ch: 0 }, to: { line: n, ch: 1 } }], HOLD, false, false);
  } catch {
    return;
  }
  const doc = wrap.ownerDocument;
  const onFocus = (e) => {
    const t2 = e.target;
    if (!t2 || !t2.closest || wrap.contains(t2)) return;
    const away = t2.classList.contains("cm-content") || !!t2.closest(".ggt-lp, .ggt-reading") || !!t2.closest("input, textarea, [contenteditable='true']") && !t2.closest(".ggt-menu, .menu, .modal-container, .popover, .suggestion-container");
    if (away) wrap.ggtRelease?.();
  };
  doc.addEventListener("focusin", onFocus, true);
  wrap.ggtRelease = () => {
    wrap.ggtRelease = null;
    doc.removeEventListener("focusin", onFocus, true);
    if (!theirs) editor.removeHighlights?.(HOLD);
  };
}
function docLines(doc) {
  const out = [];
  for (let i = 1; i <= doc.lines; i++) out.push(doc.line(i).text);
  return out;
}
var TableWidget = class extends import_view5.WidgetType {
  constructor(table, source, factory, depth = 0, quote = 0, lastHeight = -1, callout = false, noted = false) {
    super();
    this.table = table;
    this.source = source;
    this.factory = factory;
    this.depth = depth;
    this.quote = quote;
    this.lastHeight = lastHeight;
    this.callout = callout;
    this.noted = noted;
    this.editor = null;
    /** 画出来的元素（toDOM 新建或 updateDOM 沿用的那个） */
    this.dom = null;
  }
  eq(other) {
    return other.source === this.source && other.depth === this.depth && other.quote === this.quote && other.callout === this.callout && other.noted === this.noted;
  }
  toDOM(view) {
    const wrap = document.createElement("div");
    wrap.className = "ggt-lp";
    this.dom = wrap;
    this.place(wrap);
    wrap.addEventListener("pointerdown", closeMenus, true);
    for (const type of ["pointerdown", "pointerup", "mousedown", "mouseup", "click", "dblclick", "contextmenu", "keydown", "keyup", "keypress", "beforeinput", "input", "compositionstart", "compositionupdate", "compositionend", "focusin", "focusout", "paste", "copy", "cut", "dragstart", "drop"]) {
      wrap.addEventListener(type, (ev) => ev.stopPropagation());
    }
    wrap.addEventListener("focusin", () => holdCallout(view, wrap));
    const owner = new import_obsidian4.Component();
    owner.load();
    wrap.ggtOwner = owner;
    const editor = new TableEditor(wrap, this.table, this.factory.host(() => view.state.field(import_obsidian4.editorInfoField, false)?.file?.path ?? "", owner, {
      onChange: (next) => writeBack(view, wrap, next),
      undo: () => historyKeepingPlace(view, wrap, import_commands2.undo),
      redo: () => historyKeepingPlace(view, wrap, import_commands2.redo),
      onLeave: (where) => leave(view, wrap, where),
      onDeleteTable: () => removeTable(view, wrap),
      indentTable: (dir) => indentAt(view, wrap, dir),
      canIndentTable: (dir) => {
        const at = blockAt(view, wrap);
        return !!at && canIndent(docLines(view.state.doc), at.block, dir);
      },
      captions: () => {
        const at = blockAt(view, wrap);
        if (!at || !canCaption(at.block)) return null;
        const c = captionLines(docLines(view.state.doc), at.block);
        return { title: c.title !== null, note: c.note !== null };
      },
      setCaption: (kind, on, text) => captionAt(view, wrap, kind, on, text)
    }));
    this.factory.style(editor.root);
    wrap.ggtCleanup = this.factory.attach(editor);
    this.editor = editor;
    wrap.ggtEditor = editor;
    return wrap;
  }
  /** 内容变了但还是这张表：沿用原来的编辑器，只换数据（不丢焦点、不闪） */
  updateDOM(dom) {
    const editor = dom.ggtEditor;
    if (!editor) return false;
    this.place(dom);
    editor.update(this.table);
    queueAlign(dom);
    this.editor = editor;
    this.dom = dom;
    return true;
  }
  /** 列表里的往右挪，引用里的画竖线 */
  place(dom) {
    dom.classList.toggle("is-in-list", this.depth > 0);
    if (this.depth) dom.style.setProperty("--ggt-depth", String(this.depth));
    else dom.style.removeProperty("--ggt-depth");
    dom.classList.toggle("is-noted", this.noted);
    dom.classList.toggle("is-in-quote", this.quote > 0);
    dom.querySelectorAll(":scope > .ggt-quote-bar").forEach((x) => x.remove());
    for (let i = 0; i < this.quote; i++) {
      const bar = dom.createDiv({ cls: "ggt-quote-bar", prepend: true });
      bar.style.setProperty("--ggt-bar", String(i));
    }
    if (this.quote) dom.style.setProperty("--ggt-quote", String(this.quote));
    else dom.style.removeProperty("--ggt-quote");
    dom.ggtCallout = this.callout;
  }
  destroy(dom) {
    const d = dom;
    const release = d.ggtRelease;
    if (release) window.setTimeout(release, 0);
    d.ggtCleanup?.();
    d.ggtEditor?.destroy();
    d.ggtOwner?.unload();
  }
  ignoreEvent() {
    return true;
  }
  /**
   * 块级表格未覆写 coordsAt 时，CM6 会回退到整张表的包围盒：文首超屏表格在打开笔记时收到 scrollIntoView(0)，
   * 会因空选区 side=+1 把表底对齐视口底边，导致标题滚出屏幕。这里统一折到左边界的单行高度上
   */
  coordsAt(dom, pos) {
    return tableWidgetCoords(dom.getBoundingClientRect(), pos, dom.win.getComputedStyle(dom).lineHeight);
  }
  /** 现在画出来多高；还没画、已经拿下来的话用改动前量到的 */
  measuredHeight() {
    const h = this.dom?.isConnected ? this.dom.offsetHeight : 0;
    return h > 0 ? h : this.lastHeight;
  }
  /**
   * 编辑器按这个高度先排版，量到真实高度前都用它。改格子、勾选时表格会换成新的部件：只按行数估，多行格子的大表格会估得矮很多，
   * 这时再来一次更新，编辑器按估矮的高度找滚动锚点，就锚到了表格下面的行，量完把那一行挪回原处，画面一下跳到笔记底部
   * （群友反馈：表格在笔记最后、底下有反向链接时，改字、点勾选后跳到底部）。所以沿用改动前量到的高度
   */
  get estimatedHeight() {
    return this.lastHeight > 0 ? this.lastHeight : 38 * this.table.cells.length + 40;
  }
};
var revealEffect = import_state4.StateEffect.define();
var rowEffect = import_state4.StateEffect.define();
function scrollRowIntoView(view, tableFrom, r) {
  let node = null;
  try {
    node = view.domAtPos(tableFrom + 1).node;
  } catch {
    return false;
  }
  const el = node.instanceOf(HTMLElement) ? node : node.parentElement;
  const wrap = el?.closest(".ggt-lp") ?? el?.querySelector(".ggt-lp") ?? null;
  const cell = wrap?.querySelector(`.ggt-cell[data-r="${r}"]`) ?? wrap?.querySelector(".ggt-cell");
  if (!cell) return false;
  const box = view.scrollDOM.getBoundingClientRect();
  const c = cell.getBoundingClientRect();
  const head = r > 0 ? wrap?.querySelector("thead")?.getBoundingClientRect().height ?? 0 : 0;
  if (c.top < box.top + head) view.scrollDOM.scrollTop -= box.top + head - c.top + 8;
  else if (c.bottom > box.bottom) view.scrollDOM.scrollTop += c.bottom - box.bottom + 8;
  return true;
}
function cellOfRange(doc, tableFrom, from, to) {
  const first = doc.lineAt(tableFrom).number;
  const line = doc.lineAt(from);
  if (to > line.to) return null;
  const idx = line.number - first;
  if (idx === 1) return null;
  const r = idx === 0 ? 0 : idx - 1;
  const t2 = line.text;
  const off = from - line.from;
  const lead = linePrefix(t2).length;
  let pipes = 0;
  let cellStart = lead;
  for (let i = lead; i < off; i++) {
    if (t2[i] === "\\") {
      i++;
      continue;
    }
    if (t2[i] === "|") {
      pipes++;
      cellStart = i + 1;
    }
  }
  for (let i = off; i < to - line.from; i++) if (t2[i] === "|" && t2[i - 1] !== "\\") return null;
  const c = t2.startsWith("|", lead) ? pipes - 1 : pipes;
  if (c < 0) return null;
  const text = doc.sliceString(from, to);
  const before = t2.slice(cellStart, off);
  let k = 0;
  for (let i = before.indexOf(text); i >= 0; i = before.indexOf(text, i + text.length)) k++;
  return { r, c, text, k };
}
function findBarOpen(view) {
  const box = view.dom.closest(".workspace-leaf-content")?.querySelector(".document-search-container");
  return !!box && box.offsetParent !== null;
}
function findBarMatch(view, tables) {
  if (!tables || tables.size === 0) return null;
  const want = findBarOpen(view) ? ["obsidian-search-match-highlight", "is-flashing"] : ["is-flashing"];
  const sources = view.state.facet(import_view5.EditorView.decorations).map((d) => typeof d === "function" ? d(view) : d);
  let out = null;
  tables.between(0, view.state.doc.length, (tFrom, tTo, value) => {
    if (!value.spec.widget) return void 0;
    for (const set of sources) {
      set.between(tFrom, tTo, (from, to, d) => {
        const cls = d.spec.class ?? "";
        if (from >= tFrom && to <= tTo && to > from && want.some((w) => cls.split(/\s+/).includes(w))) {
          out = { tableFrom: tFrom, from, to };
          return false;
        }
        return void 0;
      });
      if (out) return false;
    }
    return void 0;
  });
  return out;
}
function noteTableWrite(view, kind, changes) {
  const d = diagRef.diag;
  if (!d?.on) return;
  d.log("table-write", { file: view.state.field(import_obsidian4.editorInfoField, false)?.file?.path, kind, changes, len: view.state.doc.length });
}
function writeDoc(view, spec) {
  const info = view.state.field(import_obsidian4.editorInfoField, false);
  const native = info?.editor?.editorComponent;
  if (native?.tableCell) {
    try {
      native.destroyTableCell?.();
    } catch (e) {
      console.error("gogoga-table: close native table cell failed", e);
    }
  }
  view.dispatch(native?.tableCell ? { ...spec, filter: false } : spec);
}
function appendToDoc(view, text) {
  writeDoc(view, { changes: { from: view.state.doc.length, insert: text } });
}
function blockAt(view, dom) {
  let pos;
  try {
    pos = view.posAtDOM(dom);
  } catch {
    return null;
  }
  const doc = view.state.doc;
  const line = doc.lineAt(Math.min(pos, doc.length)).number - 1;
  const block = findTables(docLines(doc), { quotes: true }).find((b) => b.start <= line && line < b.end);
  if (!block) return null;
  const from = doc.line(block.start + 1).from;
  const to = doc.line(block.stop).to;
  return { block, from, to };
}
function writeBack(view, dom, table) {
  const at = blockAt(view, dom);
  if (!at) return;
  const text = writeBlock(table, at.block).join("\n");
  const old = view.state.sliceDoc(at.from, at.to);
  if (old === text) return;
  cursorBesideTable(view, at);
  const changes = diffText(old, text, at.from);
  writeDoc(view, { changes, userEvent: "input.table" });
  noteTableWrite(view, "cell", changes.length);
}
function stayInCallout(doc, tableFrom, pos, callout) {
  if (!callout || tableFrom === 0) return null;
  const depth = (l) => linePrefix(l).split(">").length - 1;
  const below = pos <= doc.length ? doc.lineAt(pos).text : "";
  return depth(below) < depth(doc.lineAt(tableFrom).text) ? tableFrom - 1 : null;
}
function besideTable(doc, tableFrom, pos) {
  const line = doc.lineAt(pos);
  if (!linePrefix(doc.lineAt(tableFrom).text).includes(">")) return line.from;
  const p = linePrefix(line.text);
  return p.includes(">") ? line.from + p.length : line.from;
}
function cursorBesideTable(view, at) {
  const doc = view.state.doc;
  const head = view.state.selection.main.head;
  if (view.state.selection.ranges.length === 1 && head >= at.from - 1 && head <= at.to + 1) return;
  const below = at.to < doc.length ? besideTable(doc, at.from, at.to + 1) : at.from > 0 ? at.from - 1 : -1;
  const pos = below >= 0 ? stayInCallout(doc, at.from, below, !!at.block?.callout) ?? below : -1;
  if (pos < 0) return;
  view.dispatch({ selection: { anchor: pos }, annotations: import_state4.Transaction.addToHistory.of(false) });
}
function historyKeepingPlace(view, dom, cmd) {
  const snap = typeof view.scrollSnapshot === "function" ? view.scrollSnapshot() : null;
  if (!cmd(view) || !snap) return;
  const at = blockAt(view, dom);
  const head = view.state.selection.main.head;
  if (at && head >= at.from - 1 && head <= at.to + 1) view.dispatch({ effects: snap });
}
function indentAt(view, dom, dir) {
  const at = blockAt(view, dom);
  if (!at) return;
  const doc = view.state.doc;
  const next = indentTable(docLines(doc), at.block, dir);
  if (!next) return;
  cursorBesideTable(view, at);
  const changes = diffText(doc.toString(), next.join("\n"));
  writeDoc(view, { changes, userEvent: "input.table" });
  noteTableWrite(view, dir > 0 ? "indent" : "outdent", changes.length);
}
function captionAt(view, dom, kind, on, text) {
  const at = blockAt(view, dom);
  if (!at) return;
  const doc = view.state.doc;
  const next = setCaption(docLines(doc), at.block, kind, on, text);
  if (!next) return;
  const newText = next.lines.join("\n");
  const changes = diffText(doc.toString(), newText);
  let selection;
  if (next.select !== null) {
    let off = 0;
    for (let i = 0; i < next.select; i++) off += next.lines[i].length + 1;
    selection = { anchor: off, head: off + next.lines[next.select].length };
  } else cursorBesideTable(view, at);
  writeDoc(view, { changes, selection, scrollIntoView: !!selection, userEvent: "input.table" });
  noteTableWrite(view, `caption-${kind}-${on ? "on" : "off"}`, changes.length);
  if (selection) view.focus();
}
function syncCaptions(tr) {
  if (!tr.docChanged || tr.isUserEvent("input.table") || tr.isUserEvent("delete.table")) return tr;
  const old = tr.startState.doc;
  const lines = docLines(old);
  const touches = (from, to) => {
    let hit = false;
    tr.changes.iterChangedRanges((fa, ta) => {
      if (fa <= to && ta >= from) hit = true;
    });
    return hit;
  };
  const extra = [];
  for (const b of findTables(lines)) {
    if (!b.meta || b.metaLine === null || b.meta.title === void 0 && b.meta.note === void 0) continue;
    const cap = captionLines(lines, b);
    const meta = { ...b.meta };
    let changed = false;
    for (const kind of ["title", "note"]) {
      const at = cap[kind];
      if (at === null) continue;
      const l = old.line(at + 1);
      let lTo = l.to;
      if (kind === "note") {
        lTo = old.line(cap.noteEnd + 1).to;
        if (cap.noteEnd + 2 <= old.lines && old.line(cap.noteEnd + 2).text.trim() === "") lTo = old.line(cap.noteEnd + 2).to;
      }
      if (!touches(l.from, lTo)) continue;
      const nl = tr.newDoc.lineAt(tr.changes.mapPos(l.from, -1));
      const last = tr.newDoc.lineAt(tr.changes.mapPos(lTo, 1)).number;
      let h;
      if (kind === "title") {
        if (last !== nl.number) continue;
        h = capHash(nl.text);
      } else {
        const ls = [nl.text];
        for (let n = nl.number + 1; n <= last; n++) {
          const t2 = tr.newDoc.line(n).text;
          if (t2.trim() === "") break;
          ls.push(t2);
        }
        h = capHashLines(ls);
      }
      if (h !== meta[kind]) {
        meta[kind] = h;
        changed = true;
      }
    }
    if (!changed) continue;
    const ml = old.line(b.metaLine + 1);
    if (touches(ml.from, ml.to)) continue;
    extra.push({ from: tr.changes.mapPos(ml.from, 1), to: tr.changes.mapPos(ml.to, -1), insert: metaLine(meta) });
  }
  return extra.length ? [tr, { changes: extra, sequential: true }] : tr;
}
function emptyBeside(block, line) {
  return block.quote ? blankLine(line) && line.includes(">") : line.trim() === "";
}
function removeTable(view, dom) {
  const at = blockAt(view, dom);
  if (!at) return;
  const doc = view.state.doc;
  let from = at.from;
  let to = at.to;
  if (to < doc.length) to += 1;
  else if (from > 0) from -= 1;
  const before = from > 0 ? doc.lineAt(from - 1) : null;
  const after = to < doc.length ? doc.lineAt(to) : null;
  if (before && after && emptyBeside(at.block, before.text) && emptyBeside(at.block, after.text)) to = Math.min(doc.length, after.to + 1);
  writeDoc(view, { changes: { from, to, insert: "" }, selection: { anchor: from }, userEvent: "delete.table" });
  noteTableWrite(view, "remove", 1);
  view.focus();
}
function leave(view, dom, where) {
  const at = blockAt(view, dom);
  if (!at) return;
  const doc = view.state.doc;
  if (where === "above" && at.from === 0) {
    writeDoc(view, { changes: { from: 0, insert: "\n\n" }, selection: { anchor: 0 }, scrollIntoView: true, userEvent: "input.table" });
    view.focus();
    return;
  }
  const pos = where === "above" ? Math.max(0, at.from - 1) : Math.min(doc.length, at.to + 1);
  const stay = where === "escape" ? stayInCallout(doc, at.from, pos, !!at.block.callout) : null;
  const anchor = stay ?? (where === "above" || at.block.quote && at.to < doc.length ? besideTable(doc, at.from, pos) : pos);
  view.dispatch({ selection: { anchor }, scrollIntoView: true });
  view.focus();
}
function depthOf(indent) {
  let w = 0;
  for (const ch of indent) w += ch === "	" ? 4 : 1;
  return Math.round(w / 4);
}
function build2(state, factory, prev) {
  if (!factory.enabled() || !state.field(import_obsidian4.editorLivePreviewField, false)) return import_view5.Decoration.none;
  const doc = state.doc;
  const lines = docLines(doc);
  const builder = new import_state4.RangeSetBuilder();
  for (const b of findTables(lines, { quotes: true })) {
    const table = blockTable(lines, b);
    if (!table) continue;
    const from = doc.line(b.start + 1).from;
    const to = doc.line(b.end).to;
    const source = lines.slice(b.start, b.stop).join("\n");
    let lastHeight = -1;
    prev?.between(from, to, (_f, _t, value) => {
      const w = value.spec.widget;
      if (w instanceof TableWidget) {
        lastHeight = w.measuredHeight();
        return false;
      }
      return void 0;
    });
    const cap = canCaption(b) ? captionLines(lines, b) : { title: null, note: null, noteEnd: null };
    if (cap.title !== null) builder.add(doc.line(cap.title + 1).from, doc.line(cap.title + 1).from, import_view5.Decoration.line({ class: "ggt-cap-title" }));
    builder.add(from, to, import_view5.Decoration.replace({ block: true, widget: new TableWidget(table, source, factory, depthOf(/^[ \t]*/.exec(b.indent)[0]), b.quote, lastHeight, !!b.callout, cap.note !== null) }));
    if (b.metaLine !== null) {
      const m = doc.line(b.metaLine + 1);
      builder.add(m.from, m.to, import_view5.Decoration.replace({ block: true }));
    }
    if (cap.note !== null) for (let n = cap.note; n <= cap.noteEnd; n++) builder.add(doc.line(n + 1).from, doc.line(n + 1).from, import_view5.Decoration.line({ class: "ggt-cap-note" }));
  }
  return builder.finish();
}
function livePreviewTables(factory) {
  const field = import_state4.StateField.define({
    create: (state) => build2(state, factory),
    update(deco, tr) {
      const lpChanged = tr.startState.field(import_obsidian4.editorLivePreviewField, false) !== tr.state.field(import_obsidian4.editorLivePreviewField, false);
      if (tr.docChanged || lpChanged) return build2(tr.state, factory, lpChanged ? void 0 : deco.map(tr.changes));
      return deco;
    },
    provide: (f) => import_state4.Prec.highest(import_view5.EditorView.decorations.from(f))
  });
  const keepCursorOut = import_state4.Prec.highest(
    import_state4.EditorState.transactionFilter.of((tr) => {
      if (!tr.selection && !tr.docChanged) return tr;
      const deco = tr.state.field(field, false);
      if (!deco || deco.size === 0) return tr;
      const doc = tr.state.doc;
      let moved = false;
      let append = false;
      const pointer = !tr.docChanged && tr.isUserEvent("select.pointer");
      let reveal = null;
      const main = tr.state.selection.main;
      if (!tr.docChanged && !main.empty && !tr.annotation(import_state4.Transaction.userEvent)) {
        deco.between(main.from, main.from, (from, to, value) => {
          if (value.spec.widget && main.from >= from && main.to <= to) {
            reveal = { tableFrom: from, from: main.from, to: main.to };
            return false;
          }
          return void 0;
        });
      }
      const ranges = tr.state.selection.ranges.map((r) => {
        let head = r.head;
        let anchor = r.anchor;
        const out = (pos) => {
          let res = pos;
          let back = false;
          let callout = false;
          for (let guard = 0; guard < 8; guard++) {
            let hit = null;
            deco.between(res, res, (from, to, value) => {
              if (res >= from && res <= to) {
                const w = value.spec.widget;
                hit = { from, to, callout: w instanceof TableWidget && w.callout };
                return false;
              }
              return void 0;
            });
            if (!hit) break;
            const h = hit;
            moved = true;
            callout || (callout = h.callout);
            const inside = !back && h.to < doc.length ? stayInCallout(doc, h.from, h.to + 1, callout) : null;
            if (inside !== null) {
              back = true;
              res = inside;
            } else if (!back && h.to < doc.length) res = besideTable(doc, h.from, h.to + 1);
            else {
              if (!back && pointer && r.empty && pos >= h.from && !callout) {
                append = true;
                return doc.length + 1;
              }
              back = true;
              if (h.from === 0) return 0;
              res = h.from - 1;
            }
          }
          return res;
        };
        head = out(head);
        anchor = r.empty ? head : out(anchor);
        return import_state4.EditorSelection.range(anchor, head);
      });
      if (!moved) return tr;
      const scroll = [];
      if (append || tr.scrollIntoView) {
        deco.between(main.head, main.head, (from, to, value) => {
          if (value.spec.widget && main.head >= from && main.head <= to) {
            scroll.push(rowEffect.of({ tableFrom: from, pos: main.head }));
            return false;
          }
          return void 0;
        });
      }
      if (append) {
        return {
          changes: { from: doc.length, insert: "\n" },
          selection: import_state4.EditorSelection.create(ranges, tr.state.selection.mainIndex),
          effects: [...tr.effects, ...scroll],
          annotations: [import_state4.Transaction.userEvent.of("input.table")]
        };
      }
      return {
        changes: tr.changes,
        selection: import_state4.EditorSelection.create(ranges, tr.state.selection.mainIndex),
        effects: reveal ? [...tr.effects, revealEffect.of(reveal), ...scroll] : [...tr.effects, ...scroll],
        annotations: tr.annotation(import_state4.Transaction.userEvent) ? [import_state4.Transaction.userEvent.of(tr.annotation(import_state4.Transaction.userEvent))] : []
      };
    })
  );
  const blockReformat = import_state4.Prec.highest(
    import_state4.EditorState.transactionFilter.of((tr) => {
      if (!tr.docChanged || tr.isUserEvent("input.table") || tr.isUserEvent("undo") || tr.isUserEvent("redo")) return tr;
      const deco = tr.startState.field(field, false);
      if (!deco || deco.size === 0) return tr;
      const oldDoc = tr.startState.doc;
      const newDoc = tr.newDoc;
      let reformat = false;
      let other = false;
      tr.changes.iterChangedRanges((fromA, toA) => {
        let inTable = false;
        deco.between(fromA, toA, (from, to, value) => {
          if (!(value.spec.widget instanceof TableWidget)) return;
          if (toA < from || fromA > to) return;
          inTable = true;
          if (fromA < from || toA > to) {
            other = true;
            return;
          }
          const before = parseAt(oldDoc, from, to);
          const nf = tr.changes.mapPos(from, -1);
          const nt = tr.changes.mapPos(to, 1);
          const after = parseAt(newDoc, nf, nt);
          if (before && after && before.prefix === after.prefix && sameTable(before.table, after.table)) reformat = true;
          else other = true;
        });
        if (!inTable) other = true;
      });
      if (reformat && !other) return [];
      return tr;
    })
  );
  let shown2 = "";
  let fromBar = false;
  clearSearchMark();
  const revealListener = import_view5.EditorView.updateListener.of((u) => {
    let hit = null;
    for (const tr of u.transactions) for (const e of tr.effects) if (e.is(revealEffect)) hit = e.value;
    const bar = findBarOpen(u.view);
    if (!hit) hit = findBarMatch(u.view, u.state.field(field, false));
    if (!hit) {
      if (shown2 && (u.selectionSet || u.docChanged || bar || fromBar)) {
        shown2 = "";
        clearSearchMark();
      }
      return;
    }
    const key = `${hit.from}:${hit.to}`;
    if (key === shown2 && !u.docChanged) return;
    shown2 = key;
    fromBar = bar;
    const where = cellOfRange(u.state.doc, hit.tableFrom, hit.from, hit.to);
    if (!where) return;
    const view = u.view;
    const at = hit.tableFrom;
    view.dom.win.requestAnimationFrame(() => {
      let node = null;
      try {
        node = view.domAtPos(at + 1).node;
      } catch {
        return;
      }
      const el = node.instanceOf(HTMLElement) ? node : node.parentElement;
      const wrap = el?.closest(".ggt-lp") ?? el?.querySelector(".ggt-lp") ?? null;
      wrap?.ggtEditor?.showMatch(where.r, where.c, where.text, where.k);
    });
  });
  const rowListener = import_view5.EditorView.updateListener.of((u) => {
    let hit = null;
    for (const tr of u.transactions) for (const e of tr.effects) if (e.is(rowEffect)) hit = e.value;
    if (!hit) return;
    const { tableFrom, pos } = hit;
    const doc = u.state.doc;
    const idx = doc.lineAt(pos).number - doc.lineAt(tableFrom).number;
    const r = idx <= 1 ? 0 : idx - 1;
    const view = u.view;
    view.dom.win.requestAnimationFrame(() => {
      if (scrollRowIntoView(view, tableFrom, r)) return;
      view.dispatch({ effects: import_view5.EditorView.scrollIntoView(tableFrom, { y: "start" }) });
      view.dom.win.requestAnimationFrame(() => view.dom.win.requestAnimationFrame(() => scrollRowIntoView(view, tableFrom, r)));
    });
  });
  const nativeCellListener = import_view5.EditorView.updateListener.of((u) => {
    const deco = u.state.field(field, false);
    if (!deco || deco.size === 0) return;
    const native = u.state.field(import_obsidian4.editorInfoField, false)?.editor?.editorComponent;
    if (!native?.tableCell) return;
    const view = u.view;
    queueMicrotask(() => {
      if (!native.tableCell || view.dom.querySelector(".cm-table-widget")) return;
      try {
        native.destroyTableCell?.();
      } catch (e) {
        console.error("gogoga-table: close native table cell failed", e);
      }
    });
  });
  const captionSync = import_state4.EditorState.transactionFilter.of((tr) => factory.enabled() ? syncCaptions(tr) : tr);
  const capAlign = import_view5.EditorView.updateListener.of((u) => {
    if (factory.enabled() && (u.docChanged || u.geometryChanged || u.viewportChanged)) queueAlign(u.view.contentDOM);
  });
  const selectTableBeside = (view, back) => {
    if (!factory.enabled() || !view.state.field(import_obsidian4.editorLivePreviewField, false)) return false;
    const sel = view.state.selection;
    if (sel.ranges.length !== 1 || !sel.main.empty) return false;
    const doc = view.state.doc;
    const line = doc.lineAt(sel.main.head);
    if (sel.main.head !== (back ? line.from : line.to)) return false;
    const n = line.number - 1;
    const block = findTables(docLines(doc), { quotes: true }).find((b) => back ? b.stop === n : b.start === n + 1);
    if (!block) return false;
    const tableFrom = doc.line(block.start + 1).from;
    for (const el of Array.from(view.contentDOM.querySelectorAll(".ggt-lp"))) {
      const at = blockAt(view, el);
      if (!at || at.from !== tableFrom) continue;
      el.ggtEditor?.selectWhole(true);
      return true;
    }
    return true;
  };
  const deleteBeside = import_state4.Prec.highest(
    import_view5.keymap.of([
      { key: "Backspace", run: (view) => selectTableBeside(view, true) },
      { key: "Delete", run: (view) => selectTableBeside(view, false) }
    ])
  );
  return [field, keepCursorOut, blockReformat, revealListener, rowListener, nativeCellListener, captionSync, capInsetField, capAlign, deleteBeside];
}
function parseAt(doc, from, to) {
  const a = doc.lineAt(Math.max(0, Math.min(from, doc.length))).number;
  const b = doc.lineAt(Math.max(0, Math.min(to, doc.length))).number;
  const lines = [];
  const prefixes = [];
  for (let i = a; i <= b; i++) {
    const text = doc.line(i).text;
    const prefix = linePrefix(text);
    prefixes.push(prefix);
    lines.push(text.slice(prefix.length));
  }
  const table = parseTable(lines, null);
  return table && { table, prefix: prefixes.join("\n") };
}

// src/obsidian/insert-footnote.ts
var COMMAND = "editor:insert-footnote";
function isInTitleOrProperties(view) {
  const ae = view.containerEl.ownerDocument?.activeElement;
  if (!ae) return false;
  const v = view;
  if (ae === v.inlineTitleEl || ae === v.titleEl) return true;
  return Boolean(ae.closest?.(".inline-title, .view-header-title, .metadata-container"));
}
function resolveActiveContext(app) {
  const ws = app.workspace;
  const candidate = ws.activeEditor !== void 0 ? ws.activeEditor : ws.getActiveViewOfType?.(import_obsidian5.MarkdownView);
  if (!(candidate instanceof import_obsidian5.MarkdownView)) return null;
  if (candidate.getMode() !== "source" || isInTitleOrProperties(candidate)) return null;
  if (!candidate.editor) return null;
  return { editor: candidate.editor, ctx: candidate };
}
function matchTableEditor(editor, ctx) {
  if (!(ctx instanceof import_obsidian5.MarkdownView)) return null;
  if (ctx.getMode() !== "source" || isInTitleOrProperties(ctx)) return null;
  const ed = activeTableEditor();
  if (!ed || !ctx.containerEl.contains(ed.root)) return null;
  if (!editor.cm) return null;
  return { view: ctx, ed };
}
function patchInsertFootnote(app) {
  const cmd = app.commands?.commands?.[COMMAND];
  return patchCommandCallbacks(cmd, {
    canHandle: (editor, ctx) => matchTableEditor(editor, ctx) !== null,
    handle: (editor, ctx) => {
      const hit = matchTableEditor(editor, ctx);
      return hit ? insertInTable(app, editor, hit.view, hit.ed) : false;
    },
    resolveContext: () => resolveActiveContext(app)
  });
}
function isInsertFootnote(command) {
  return command === COMMAND;
}
function insertInTable(app, editor, view, ed) {
  const cm = editor.cm;
  if (!cm) return false;
  const id = nextFootnoteId(editor.getValue());
  const mark = `[^${id}]`;
  const cell = ed.insertText(mark);
  if (!cell) return false;
  const tail = /\n*$/.exec(cm.state.doc.toString())?.[0].length ?? 0;
  appendToDoc(cm, "\n".repeat(2 - Math.min(tail, 2)) + `${mark}: 
`);
  void showDefinition(app, view, cell, id);
  return true;
}
async function showDefinition(app, view, cell, id) {
  const file = view.file;
  if (!file) return;
  try {
    await view.save();
    const mc = app.metadataCache;
    await mc.computeFileMetadataAsync?.(file);
  } catch {
    return;
  }
  const sup2 = Array.from(cell.querySelectorAll(".ggt-fn")).find((e) => e.dataset.fnId === id);
  const target = sup2 ?? cell;
  if (!target.isConnected) return;
  const r = target.getBoundingClientRect();
  const win = target.ownerDocument.defaultView ?? window;
  const event = new win.MouseEvent("mouseover", { clientX: r.left, clientY: (r.top + r.bottom) / 2, bubbles: false });
  const hoverParent = { hoverPopover: null };
  app.workspace.trigger("hover-link", { event, source: "preview", hoverParent, targetEl: target, linktext: `#[^${id}]`, sourcePath: file.path, state: { mode: "source" } });
  for (let i = 0; i < 20; i++) {
    await new Promise((r2) => window.setTimeout(r2, 50));
    const pop = hoverParent.hoverPopover?.hoverEl;
    const cm = pop?.querySelector(".cm-content");
    if (!cm) continue;
    cm.focus();
    return;
  }
}

// src/obsidian/keys.ts
var FORMAT_COMMANDS = {
  "editor:toggle-bold": "bold",
  "editor:toggle-italics": "italic",
  "editor:toggle-strikethrough": "strike",
  "editor:toggle-highlight": "highlight",
  "editor:insert-link": "link"
};
function editorHotkeys(app) {
  const a = app;
  const hm = a.hotkeyManager;
  const cmds = Object.values(a.commands?.commands ?? {});
  const out = [];
  for (const c of cmds) {
    if (!c.editorCallback && !c.editorCheckCallback) continue;
    const keys = hm?.getHotkeys(c.id) ?? hm?.getDefaultHotkeys(c.id) ?? [];
    out.push(...keys.map((k) => ({ ...k, command: c.id })));
  }
  return out;
}
var OWN = [
  { modifiers: ["Mod"], key: "B" },
  { modifiers: ["Mod"], key: "I" },
  { modifiers: ["Mod"], key: "K" },
  { modifiers: ["Mod", "Shift"], key: "X" },
  { modifiers: ["Mod", "Shift"], key: "H" }
];
function searchHotkeys(app) {
  const hm = app.hotkeyManager;
  const keys = hm?.getHotkeys("editor:open-search") ?? hm?.getDefaultHotkeys("editor:open-search");
  return keys?.length ? keys : [{ modifiers: ["Mod"], key: "F" }];
}
var FALLBACK = ["B", "I", "K", "/", "L", "Enter", "]", "["].map((key) => ({ modifiers: ["Mod"], key }));
function guardEditorHotkeys(app, editor) {
  let scope = null;
  const onIn = () => {
    if (scope) return;
    scope = new import_obsidian6.Scope(app.scope);
    const list = editorHotkeys(app);
    const keys = [...list.length ? list : FALLBACK, ...OWN];
    const seen = /* @__PURE__ */ new Set();
    for (const hk of keys) {
      const id = [...hk.modifiers].sort().join("+") + "+" + hk.key.toLowerCase();
      if (seen.has(id)) continue;
      seen.add(id);
      const format = hk.command ? FORMAT_COMMANDS[hk.command] : void 0;
      scope.register(hk.modifiers, hk.key, (ev) => {
        if (isInsertFootnote(hk.command)) {
          app.commands.executeCommandById(hk.command);
          return false;
        }
        if (!editor.formatKey(ev) && format) editor.formatCommand(format);
        return false;
      });
    }
    for (const hk of searchHotkeys(app)) {
      const id = [...hk.modifiers].sort().join("+") + "+" + hk.key.toLowerCase();
      if (seen.has(id)) continue;
      seen.add(id);
      scope.register(hk.modifiers, hk.key, () => {
        editor.runCommand("search-rows");
        return false;
      });
    }
    app.keymap.pushScope(scope);
  };
  const onOut = () => {
    if (!scope) return;
    app.keymap.popScope(scope);
    scope = null;
  };
  const root = editor.root;
  root.addEventListener("focusin", onIn);
  root.addEventListener("focusout", onOut);
  return () => {
    onOut();
    root.removeEventListener("focusin", onIn);
    root.removeEventListener("focusout", onOut);
  };
}

// src/obsidian/daily.ts
var import_obsidian7 = require("obsidian");
var mo = import_obsidian7.moment;
function noteFormat(app) {
  const internal = app.internalPlugins;
  const daily = internal?.getPluginById?.("daily-notes");
  const fmt2 = daily?.enabled !== false && daily?.instance?.options?.format || "YYYY-MM-DD";
  return fmt2.split("/").pop() || "YYYY-MM-DD";
}
function dailyNote(app) {
  return {
    name: (v) => mo({ year: v.y, month: v.m - 1, date: v.d }).format(noteFormat(app)),
    parse: (name) => {
      const m = mo(name, noteFormat(app), true);
      return m.isValid() ? { y: m.year(), m: m.month() + 1, d: m.date() } : null;
    }
  };
}

// src/obsidian/secret.ts
var import_obsidian8 = require("obsidian");

// src/core/secret-box.ts
var CHECK_TEXT = "gogoga-table";
var SecretBox = class {
  constructor(io) {
    this.io = io;
    this.password = null;
    /** 主 salt（校验密文的）：新加密的格子都用它 */
    this.salt = null;
    /** salt+迭代次数 → 密钥（当前主密码派生的） */
    this.keys = /* @__PURE__ */ new Map();
    /** 一段密文（base64）→ 明文；null 是这个主密码解不开 */
    this.plain = /* @__PURE__ */ new Map();
    /** 取消自动锁定的定时器 */
    this.timer = null;
    this.asking = null;
    this.listeners = /* @__PURE__ */ new Set();
  }
  /**
   * 锁上、解锁、换了主密码时通知（编辑器据此重画加密格子）。返回取消订阅的函数。
   * 脑图里复制的表格编辑器也订阅这个（用表格插件的会话），所以不能靠编辑器模块里的全局变量
   */
  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }
  notify() {
    this.io.changed?.();
    for (const fn of [...this.listeners]) fn();
  }
  get unlocked() {
    return this.password !== null;
  }
  /**
   * 解锁（已经开着直接 true）。samples 是要解的格子：设置里没有校验密文时拿它核对密码。
   * 同时好几处要解锁时只弹一次
   */
  unlock(samples = []) {
    if (this.unlocked) {
      this.touch();
      return Promise.resolve(true);
    }
    this.asking ?? (this.asking = this.doUnlock(samples).finally(() => this.asking = null));
    return this.asking;
  }
  async doUnlock(samples) {
    const check = this.io.loadCheck();
    const checkEnv = check ? envelopeOf(check) : null;
    let pool = check && checkEnv ? [check] : [...samples];
    let targets = this.targetsOf(pool);
    if (!targets.length && !checkEnv && this.io.findSamples) {
      pool = await this.io.findSamples();
      targets = this.targetsOf(pool);
    }
    const verify = async (pw) => {
      for (const t2 of targets) if (await decryptData(await deriveKey(pw, t2.salt, t2.iterations), t2) !== null) return true;
      return false;
    };
    const target = targets.length ? targets : null;
    let password = null;
    let hint = "";
    const kept = this.io.remembered?.();
    if (kept && (!target || await verify(kept))) password = kept;
    else if (!target) {
      const r = await this.io.ask("setup", "", () => Promise.resolve(true));
      if (!r) return false;
      password = r.password;
      hint = r.hint;
    } else {
      const shownHint = check && checkEnv ? parseSecret(check)?.hint ?? "" : pool.map(parseSecret).find((p) => p?.hint)?.hint ?? "";
      const r = await this.io.ask("unlock", shownHint, verify, !!kept);
      if (!r) return false;
      password = r.password;
      hint = shownHint;
    }
    this.password = password;
    if (checkEnv) this.salt = checkEnv.salt;
    else {
      this.salt = newSalt();
      const key = await this.keyFor(this.salt, ITERATIONS);
      this.io.saveCheck(writeSecret(await encryptData(key, this.salt, ITERATIONS, CHECK_TEXT), hint));
    }
    this.touch();
    this.notify();
    return true;
  }
  /** 拿来核对的几段：认得出的密文，salt 相同的只留一段（派生一次密钥 35ms 起，手机上更慢），最多 8 段 */
  targetsOf(texts) {
    const out = [];
    const seen = /* @__PURE__ */ new Set();
    for (const x of texts) {
      const e = envelopeOf(x) ?? secretParts(x)?.map((p) => openData(p.data, p.v)).find((v) => v) ?? null;
      if (!e) continue;
      const id = `${toBase64(e.salt)}:${e.iterations}`;
      if (seen.has(id)) continue;
      seen.add(id);
      out.push(e);
      if (out.length >= 8) break;
    }
    return out;
  }
  /** 锁上：忘掉密码、密钥、明文 */
  lock() {
    this.timer?.();
    this.timer = null;
    const was = this.unlocked;
    this.password = null;
    this.salt = null;
    this.keys.clear();
    this.plain.clear();
    if (was) this.notify();
  }
  /** 用了一下：自动锁定重新计时 */
  touch() {
    this.timer?.();
    this.timer = null;
    const ms = this.io.lockAfter();
    if (this.unlocked && ms > 0) this.timer = this.io.later(() => this.lock(), ms);
  }
  keyFor(salt, iterations) {
    const id = `${toBase64(salt)}:${iterations}`;
    let k = this.keys.get(id);
    if (!k) {
      k = deriveKey(this.password ?? "", salt, iterations);
      this.keys.set(id, k);
    }
    return k;
  }
  /**
   * 已经解开的格子的明文（同步，画格子用）：undefined 是还没解过（或锁着）、null 是解不开（不是这个主密码），
   * 空格子是 ""。几段密文（合并的格子）用换行连起来
   */
  peek(cell) {
    const parts = secretParts(cell);
    if (!parts) return void 0;
    if (!parts.length) return "";
    if (!this.unlocked) return void 0;
    const out = [];
    for (const p of parts) {
      const v = this.plain.get(p.data);
      if (v === void 0 || v === null) return v;
      out.push(v);
    }
    return out.join("\n");
  }
  /** 解开一格（要先解锁）；解不开返回 null */
  async open(cell) {
    await this.openAll([cell]);
    return this.peek(cell) ?? null;
  }
  /** 把这些格子都解开放进缓存；返回有没有新解开的（画格子的据此决定要不要重画） */
  async openAll(cells) {
    if (!this.unlocked) return false;
    this.touch();
    let fresh = false;
    const jobs = [];
    const seen = /* @__PURE__ */ new Set();
    for (const cell of cells)
      for (const p of secretParts(cell) ?? []) {
        if (this.plain.has(p.data) || seen.has(p.data)) continue;
        seen.add(p.data);
        const e = openData(p.data, p.v);
        const pw = this.password;
        jobs.push(
          (async () => {
            const v = e ? await decryptData(await this.keyFor(e.salt, e.iterations), e) : null;
            if (this.password !== pw) return;
            this.plain.set(p.data, v);
            fresh = true;
          })()
        );
      }
    await Promise.all(jobs);
    return fresh;
  }
  /**
   * 换主密码（要先解锁）：问新密码，返回换的工具。reseal 把一段旧密码的密文换成新密码的（写法、提示照旧；解不开的返回 null），
   * 全部写好后 commit 才换成新密码、存新的校验密文。中途放弃就不调 commit，旧密码照常能用
   */
  async beginRekey() {
    if (!this.unlocked) return null;
    const r = await this.io.ask("change", "", () => Promise.resolve(true));
    if (!r || !this.unlocked) return null;
    const salt = newSalt();
    const key = await deriveKey(r.password, salt, ITERATIONS);
    const check = writeSecret(await encryptData(key, salt, ITERATIONS, CHECK_TEXT), r.hint);
    return {
      reseal: async (segment) => {
        const p = parseSecret(segment);
        const e = p && openData(p.data, p.v);
        if (!p || !e || !this.unlocked) return null;
        const plain = await decryptData(await this.keyFor(e.salt, e.iterations), e);
        if (plain === null) return null;
        const data = await encryptData(key, salt, ITERATIONS, plain);
        const back = openData(data);
        if (!back || await decryptData(key, back) !== plain) return null;
        return writeSecret(data, p.hint, p.shown);
      },
      commit: () => {
        this.password = r.password;
        this.salt = salt;
        this.keys.clear();
        this.keys.set(`${toBase64(salt)}:${ITERATIONS}`, Promise.resolve(key));
        this.plain.clear();
        this.io.saveCheck(check);
        this.touch();
        this.notify();
      }
    };
  }
  /**
   * 忘了主密码：不用旧密码，直接设一个新的（输两遍 + 提示），换掉校验密文并用新密码解锁。
   * 笔记里旧密码加密的内容原样不动，新密码解不开（peek 是 null）。取消返回 false，什么都不变
   */
  async reset() {
    const r = await this.io.ask("setup", "", () => Promise.resolve(true));
    if (!r) return false;
    this.lock();
    this.password = r.password;
    this.salt = newSalt();
    const key = await this.keyFor(this.salt, ITERATIONS);
    this.io.saveCheck(writeSecret(await encryptData(key, this.salt, ITERATIONS, CHECK_TEXT), r.hint));
    this.touch();
    this.notify();
    return true;
  }
  /** 加密一格（要先解锁）：空的还是空的。顺手记下明文，画的时候不用再解 */
  async seal(text) {
    if (!text.trim()) return "";
    if (!this.unlocked || !this.salt) throw new Error("locked");
    this.touch();
    const data = await encryptData(await this.keyFor(this.salt, ITERATIONS), this.salt, ITERATIONS, text);
    this.plain.set(data, text);
    return writeSecret(data);
  }
};

// src/obsidian/secret.ts
var PasswordModal = class extends import_obsidian8.Modal {
  constructor(app, mode, hint, verify, done, keychainWrong = false, onForgot) {
    super(app);
    this.mode = mode;
    this.hint = hint;
    this.verify = verify;
    this.done = done;
    this.keychainWrong = keychainWrong;
    this.onForgot = onForgot;
    this.result = null;
  }
  onOpen() {
    const setup = this.mode !== "unlock";
    this.titleEl.setText(t(this.mode === "setup" ? "encSetupTitle" : this.mode === "change" ? "encRekeyTitle" : "encUnlockTitle"));
    this.modalEl.addClass("ggt-secret-modal");
    const { contentEl } = this;
    if (setup) contentEl.createEl("p", { text: t("encSetupDesc"), cls: "setting-item-description" });
    else if (this.hint) contentEl.createEl("p", { text: t("encHintIs").replace("{v}", this.hint), cls: "setting-item-description" });
    if (!setup && this.keychainWrong) contentEl.createEl("p", { text: t("encKeychainWrong"), cls: "ggt-secret-keychain-wrong" });
    const field = (label, type) => {
      const input = contentEl.createEl("input", { type, cls: "ggt-secret-input" });
      input.placeholder = label;
      input.setAttribute("aria-label", label);
      return input;
    };
    const pw = field(t("encPassword"), "password");
    const pw2 = setup ? field(t("encPassword2"), "password") : null;
    const hint = setup ? field(t("encHint"), "text") : null;
    const error = contentEl.createDiv({ cls: "ggt-secret-error" });
    if (!setup && this.onForgot) {
      const forgot = this.onForgot;
      const link = contentEl.createEl("a", { text: t("encForgotLink"), cls: "ggt-secret-forgot", href: "#" });
      link.addEventListener("click", (ev) => {
        ev.preventDefault();
        this.close();
        window.setTimeout(forgot, 0);
      });
    }
    let busy = false;
    const submit = async () => {
      if (busy) return;
      error.setText("");
      if (!pw.value) return error.setText(t("encEmpty"));
      if (pw2 && pw2.value !== pw.value) return error.setText(t("encMismatch"));
      busy = true;
      const ok = await this.verify(pw.value);
      busy = false;
      if (!ok) {
        error.setText(t("encWrong"));
        pw.select();
        return;
      }
      this.result = { password: pw.value, hint: hint?.value.trim() ?? "" };
      this.close();
    };
    for (const el of [pw, pw2, hint])
      el?.addEventListener("keydown", (ev) => {
        if (ev.key !== "Enter" || ev.isComposing) return;
        ev.preventDefault();
        void submit();
      });
    new import_obsidian8.Setting(contentEl).addButton((b) => b.setButtonText(t("encCancel")).onClick(() => this.close())).addButton((b) => b.setButtonText(t("encOk")).setCta().onClick(() => void submit()));
    window.setTimeout(() => pw.focus(), 0);
  }
  onClose() {
    this.contentEl.empty();
    this.done(this.result);
  }
};
function confirmBox(app, message, ok) {
  return new Promise((resolve) => {
    let yes = false;
    const m = new import_obsidian8.Modal(app);
    m.contentEl.createEl("p", { text: message });
    new import_obsidian8.Setting(m.contentEl).addButton((b) => b.setButtonText(t("encCancel")).onClick(() => m.close())).addButton((b) => {
      b.setButtonText(ok).onClick(() => {
        yes = true;
        m.close();
      });
      const btn = b;
      if (btn.setDestructive) btn.setDestructive();
      else btn.setWarning();
    });
    m.onClose = () => resolve(yes);
    m.open();
  });
}
function keychain(app) {
  const s = app.secretStorage;
  return s && typeof s.getSecret === "function" ? s : null;
}
function makeSecretBox(app, settings, persist) {
  const box = new SecretBox({
    ask: (mode, hint, verify, keychainWrong) => new Promise(
      (resolve) => new PasswordModal(app, mode, hint, verify, resolve, keychainWrong, () => void forgetMasterPassword(app, box, !!settings().secretKeychain)).open()
    ),
    findSamples: async () => {
      const out = [];
      for (const f of app.vault.getMarkdownFiles()) {
        const text = await app.vault.cachedRead(f);
        if (!text.includes("\u{1F510}")) continue;
        out.push(...findSecrets(text));
        if (out.length >= 50) break;
      }
      return out;
    },
    loadCheck: () => settings().secretCheck ?? null,
    saveCheck: (check) => {
      settings().secretCheck = check;
      persist();
    },
    remembered: () => {
      const id = settings().secretKeychain;
      if (!id) return null;
      try {
        return keychain(app)?.getSecret(id) || null;
      } catch {
        return null;
      }
    },
    lockAfter: () => Math.max(0, settings().secretLock) * 6e4,
    later: (fn, ms) => {
      const id = window.setTimeout(fn, ms);
      return () => window.clearTimeout(id);
    }
  });
  return box;
}
async function forgetMasterPassword(app, box, keychainUsed) {
  await saveOpenNotes(app);
  let n = 0;
  let files = 0;
  for (const f of app.vault.getMarkdownFiles()) {
    const text = await app.vault.read(f);
    if (!text.includes("\u{1F510}")) continue;
    const segs = new Set(findSecrets(text)).size;
    if (segs) {
      n += segs;
      files++;
    }
  }
  const msg = n ? t("encForgetConfirm").replace("{n}", String(n)).replace("{f}", String(files)) : t("encForgetConfirmEmpty");
  if (!await confirmBox(app, msg, t("encForgetGo"))) return;
  if (!await box.reset()) return;
  new import_obsidian8.Notice(t("encForgetDone") + (keychainUsed ? " " + t("encRekeyKeychain") : ""), 1e4);
}
async function changeMasterPassword(app, box, keychainUsed) {
  await saveOpenNotes(app);
  const scan2 = async () => {
    const out = [];
    for (const f of app.vault.getMarkdownFiles()) {
      const text = await app.vault.read(f);
      if (!text.includes("\u{1F510}")) continue;
      const segs = [...new Set(findSecrets(text))];
      if (segs.length) out.push({ path: f.path, text, segs });
    }
    return out;
  };
  const found = await scan2();
  const all = found.flatMap((x) => x.segs);
  if (!await box.unlock(all)) return;
  await box.openAll(all);
  const mineOf = (segs) => segs.filter((s) => typeof box.peek(s) === "string");
  const mine = found.filter((x) => mineOf(x.segs).length);
  const n = mine.reduce((a, x) => a + mineOf(x.segs).length, 0);
  const other = all.length - n;
  const msg = t("encRekeyConfirm").replace("{n}", String(n)).replace("{f}", String(mine.length)) + (other ? " " + t("encRekeyOther").replace("{n}", String(other)) : "");
  if (!await confirmBox(app, msg, t("encRekeyGo"))) return;
  const rk = await box.beginRekey();
  if (!rk) return;
  const resealAll = async (text) => {
    const segs = [...new Set(findSecrets(text))];
    await box.openAll(segs);
    const pairs2 = [];
    for (const seg of mineOf(segs)) {
      const next = await rk.reseal(seg);
      if (next === null) return null;
      pairs2.push([seg, next]);
    }
    return pairs2;
  };
  const plan = [];
  await saveOpenNotes(app);
  for (const x of await scan2()) {
    const pairs2 = await resealAll(x.text);
    if (!pairs2) {
      new import_obsidian8.Notice(t("encRekeyFailed"));
      return;
    }
    if (pairs2.length) plan.push({ path: x.path, text: x.text, pairs: pairs2 });
  }
  const apply = (data, pairs2) => pairs2.reduce((out, [a, b]) => out.split(a).join(b), data);
  let files = 0;
  for (const x of plan) {
    const f = app.vault.getFileByPath(x.path);
    if (!f) continue;
    let text = x.text;
    let pairs2 = x.pairs;
    for (let tries = 0; tries < 5; tries++) {
      let stale = false;
      await app.vault.process(f, (data) => {
        if (data !== text) {
          stale = true;
          return data;
        }
        return apply(data, pairs2);
      });
      if (!stale) break;
      text = await app.vault.read(f);
      const again = await resealAll(text);
      if (!again) break;
      pairs2 = again;
    }
    files++;
  }
  rk.commit();
  const done = plan.reduce((a, x) => a + x.pairs.length, 0);
  new import_obsidian8.Notice(t("encRekeyDone").replace("{n}", String(done)).replace("{f}", String(files)) + (keychainUsed ? " " + t("encRekeyKeychain") : ""), 1e4);
}
async function saveOpenNotes(app) {
  const jobs = [];
  app.workspace.iterateAllLeaves((leaf) => {
    if (leaf.view instanceof import_obsidian8.TextFileView && leaf.view.file) jobs.push(leaf.view.save());
  });
  await Promise.all(jobs);
}

// src/obsidian/open-link.ts
function openLinkIfNonEmpty(href, ev, openLinkText, sourcePath, isModEvent) {
  const target = href.trim();
  if (!target) return false;
  void openLinkText(target, sourcePath(), isModEvent(ev));
  return true;
}

// src/obsidian/host.ts
var FORMAT_TEXT_COLORS = ["#e03e3e", "#2f80ed", "#27ae60"];
var FORMAT_HIGHLIGHT_COLORS = ["#ffd43b99", "#69db7c99", "#ff8fab99"];
var DEFAULT_SETTINGS = {
  enabled: true,
  preset: "default",
  zebra: false,
  density: "comfortable",
  crosshair: "off",
  formatBar: false,
  richEdit: false,
  smartDate: true,
  clickEdit: false,
  readingReadonly: true,
  fullWidth: false,
  fitCols: true,
  center: false,
  capAlign: "left",
  hideBlankAbove: false,
  strictStyle: true,
  headBold: true,
  ...PIN_DEFAULTS,
  showHiddenColMarks: true,
  addTop: true,
  addBottom: true,
  addLeft: true,
  addRight: true,
  showFullscreenBtn: true,
  cellPadX: 10,
  fontSize: 1,
  align: "left",
  whatsNew: true,
  optionPresets: [],
  secretLock: 15,
  secretKeychain: ""
};
function livePath(app, sourcePath) {
  const file = app.vault.getAbstractFileByPath(sourcePath);
  return file instanceof import_obsidian9.TFile ? () => file.path : () => sourcePath;
}
function linkContextMenu(app, menu, linktext, sourcePath) {
  const ws = app.workspace;
  ws.handleLinkContextMenu?.(menu, linktext, sourcePath);
}
function foreignMenuItems(menu) {
  const raw = menu.items;
  if (!Array.isArray(raw)) return [];
  const out = [];
  for (const r of raw) {
    const title = r?.titleEl?.textContent?.trim();
    if (!title || r.submenu || typeof r.handleEvent !== "function" || r.dom?.hasClass("is-label")) continue;
    out.push({
      title,
      iconNode: r.iconEl?.firstElementChild ?? void 0,
      disabled: !!r.disabled,
      checked: !!r.checked,
      danger: !!r.dom?.hasClass("is-warning"),
      run: () => r.handleEvent?.(new MouseEvent("click"))
    });
  }
  return out;
}
async function copyImage(app, img, file) {
  try {
    const doc = img.ownerDocument;
    const win = doc.defaultView ?? window;
    const src = img.currentSrc || img.src;
    const toPng = (source, w, h) => {
      const canvas = doc.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      canvas.getContext("2d")?.drawImage(source, 0, 0);
      return new Promise((ok, fail) => canvas.toBlob((b) => b ? ok(b) : fail(new Error("toBlob")), "image/png"));
    };
    let blob = null;
    if (file) blob = new Blob([await app.vault.readBinary(file)], { type: file.extension.toLowerCase() === "png" ? "image/png" : "" });
    else if (/^https?:/i.test(src)) {
      const res = await (0, import_obsidian9.requestUrl)({ url: src });
      blob = new Blob([res.arrayBuffer], { type: res.headers["content-type"] ?? "" });
    }
    let png;
    if (blob?.type === "image/png") png = blob;
    else if (blob) {
      const bmp = await win.createImageBitmap(blob);
      png = await toPng(bmp, bmp.width, bmp.height);
    } else {
      await img.decode();
      png = await toPng(img, img.naturalWidth, img.naturalHeight);
    }
    await win.navigator.clipboard.write([new win.ClipboardItem({ "image/png": png })]);
    return true;
  } catch (e) {
    new import_obsidian9.Notice(e.message);
    return false;
  }
}
var shownMenu = null;
function keepMenu(menu) {
  shownMenu = menu;
  menu.onHide(() => {
    if (shownMenu === menu) shownMenu = null;
  });
}
function viewOf(app, sourcePath) {
  const active = app.workspace.getActiveViewOfType(import_obsidian9.MarkdownView);
  if (active?.file?.path === sourcePath) return active;
  for (const leaf of app.workspace.getLeavesOfType("markdown")) {
    const v = leaf.view;
    if (v instanceof import_obsidian9.MarkdownView && v.file?.path === sourcePath) return v;
  }
  return null;
}
var lastIndex = null;
function withFootnotes(app, sourcePath, md) {
  if (!hasFootnote(md)) return md;
  const v = viewOf(app, sourcePath);
  const text = v ? v.getMode() === "source" ? v.editor.getValue() : v.data : null;
  if (typeof text !== "string") return md;
  if (lastIndex?.text !== text) lastIndex = { text, idx: footnoteIndex(text) };
  return markFootnotes(md, lastIndex.idx);
}
function openFootnote(app, sourcePath, n, id) {
  const v = viewOf(app, sourcePath);
  if (!v) return;
  if (v.getMode() === "preview") {
    const item = () => v.containerEl.querySelectorAll(".markdown-reading-view .footnotes li")[n - 1];
    const hit = item();
    if (hit) {
      hit.scrollIntoView({ block: "center" });
      return;
    }
    const text2 = v.data;
    const line2 = (id ? footnoteIndex(text2).defLine.get(id) : void 0) ?? text2.split("\n").length - 1;
    v.previewMode.applyScroll?.(line2);
    let tries = 0;
    const again = () => {
      const el = item();
      if (el) el.scrollIntoView({ block: "center" });
      else if (++tries < 20) window.setTimeout(again, 50);
    };
    window.setTimeout(again, 50);
    return;
  }
  if (!id) return;
  const text = v.editor.getValue();
  const line = (lastIndex?.text === text ? lastIndex.idx : footnoteIndex(text)).defLine.get(id);
  if (line === void 0) return;
  v.editor.setCursor({ line, ch: 0 });
  v.editor.scrollIntoView({ from: { line, ch: 0 }, to: { line, ch: 0 } }, true);
  v.editor.focus();
}
function pagePreviewOn(app) {
  const ip = app.internalPlugins;
  return !!ip?.getEnabledPluginById?.("page-preview");
}
var fnPop = null;
function hideFootnote() {
  if (!fnPop) return;
  window.clearTimeout(fnPop.timer);
  fnPop.comp.unload();
  fnPop.el.remove();
  fnPop = null;
}
function footnotePopover(app, sourcePath, sup2, ev, hoverParent) {
  const id = sup2?.dataset.fnId;
  if (sup2 && id && ev && hoverParent && pagePreviewOn(app)) {
    hideFootnote();
    ev.stopPropagation();
    app.workspace.trigger("hover-link", { event: ev, source: "preview", hoverParent, targetEl: sup2, linktext: `#[^${id}]`, sourcePath });
    return;
  }
  if (!sup2) {
    if (fnPop) {
      const p2 = fnPop;
      window.clearTimeout(p2.timer);
      p2.timer = window.setTimeout(() => fnPop === p2 && hideFootnote(), 300);
    }
    return;
  }
  if (fnPop?.anchor === sup2) {
    window.clearTimeout(fnPop.timer);
    return;
  }
  hideFootnote();
  const n = Number(sup2.dataset.fn);
  const v = viewOf(app, sourcePath);
  const doc = sup2.ownerDocument;
  const el = doc.body.createDiv({ cls: "popover hover-popover ggt-fn-pop" });
  const body = el.createDiv({ cls: "markdown-preview-view markdown-rendered ggt-fn-pop-body" });
  const comp = new import_obsidian9.Component();
  comp.load();
  const li = v && v.getMode() === "preview" && Number.isFinite(n) ? v.containerEl.querySelectorAll(".markdown-reading-view .footnotes li")[n - 1] : void 0;
  if (li) {
    const copy = li.cloneNode(true);
    copy.querySelectorAll(".footnote-backref").forEach((b) => b.remove());
    body.append(...Array.from(copy.childNodes));
  } else {
    const text = v ? v.getMode() === "source" ? v.editor.getValue() : v.data : "";
    const md = id ? footnoteDef(text, id) : sup2.dataset.fnText ?? null;
    if (!md) {
      comp.unload();
      el.remove();
      return;
    }
    void import_obsidian9.MarkdownRenderer.render(app, md, body, sourcePath, comp);
  }
  const p = { el, anchor: sup2, comp, timer: 0 };
  fnPop = p;
  el.addEventListener("mouseenter", () => window.clearTimeout(p.timer));
  el.addEventListener("mouseleave", () => footnotePopover(app, sourcePath, null));
  const place = () => {
    const r = sup2.getBoundingClientRect();
    const vw = doc.documentElement.clientWidth;
    const vh = doc.documentElement.clientHeight;
    const pr = el.getBoundingClientRect();
    el.style.left = `${Math.max(8, Math.min(r.left, vw - pr.width - 8))}px`;
    el.style.top = `${r.bottom + 6 + pr.height > vh - 8 ? Math.max(8, r.top - 6 - pr.height) : r.bottom + 6}px`;
  };
  place();
  window.setTimeout(() => fnPop === p && place(), 60);
}
function footnoteBackref(ev) {
  const a = ev.target?.closest?.("a.footnote-backref");
  const href = a?.getAttribute("href") ?? "";
  const m = /^#fnref-(\d+)[-:]/.exec(href);
  if (!a || !m) return;
  const scope = a.closest(".markdown-reading-view, .markdown-preview-view") ?? a.ownerDocument.body;
  if (scope.querySelector(`[id="${CSS.escape(href.slice(1))}"]`)) return;
  const sup2 = Array.from(scope.querySelectorAll(`.ggt .ggt-fn[data-fn="${m[1]}"]`)).find((e) => e.offsetParent !== null);
  if (!sup2) return;
  ev.preventDefault();
  ev.stopPropagation();
  sup2.scrollIntoView({ block: "center" });
  sup2.classList.remove("is-flash");
  void sup2.offsetWidth;
  sup2.classList.add("is-flash");
  window.setTimeout(() => sup2.classList.remove("is-flash"), 1600);
}
async function saveClipImage(app, file, sourcePath) {
  const image = app.plugins?.plugins?.["gogoga-image"];
  const viaImage = await image?.api?.savePasted?.(file, sourcePath).catch(() => null);
  if (viaImage) return viaImage;
  try {
    const ext = (file.type.split("/")[1] || "png").replace("jpeg", "jpg").replace(/\+.*$/, "");
    const name = file.name && file.name !== "image.png" ? file.name : `Pasted image ${stamp()}.${ext}`;
    const path = await app.fileManager.getAvailablePathForAttachment(name, sourcePath);
    const saved = await app.vault.createBinary(path, await file.arrayBuffer());
    return `![[${app.metadataCache.fileToLinktext(saved, sourcePath)}]]`;
  } catch (e) {
    new import_obsidian9.Notice(e.message);
    return null;
  }
}
function localUrl(fileUrl) {
  if (!import_obsidian9.Platform.isDesktopApp) return null;
  let path;
  try {
    path = decodeURIComponent(new URL(fileUrl).pathname);
  } catch {
    return null;
  }
  if (/^\/[A-Za-z]:\//.test(path)) path = path.slice(1);
  const enc = encodeURI(path).replace(/#/g, "%23").replace(/\?/g, "%3F");
  const prefix = import_obsidian9.Platform.resourcePathPrefix;
  return prefix.endsWith("/") && enc.startsWith("/") ? prefix + enc.slice(1) : prefix + enc;
}
function stamp(d = /* @__PURE__ */ new Date()) {
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}`;
}
function makeFactory(app, settings, persist = () => {
}) {
  const secrets = makeSecretBox(app, settings, persist);
  const colorMemory = {
    last: (k) => settings().colorMemory?.last?.[k] ?? null,
    recent: (k) => settings().colorMemory?.recent?.[k] ?? [],
    remember: (k, c) => {
      var _a;
      const m = (_a = settings()).colorMemory ?? (_a.colorMemory = {});
      m.last = { ...m.last ?? {}, [k]: c };
      m.recent = { ...m.recent ?? {}, [k]: pushRecent(m.recent?.[k] ?? [], c) };
      persist();
    }
  };
  const factory = {
    secrets,
    enabled: () => settings().enabled,
    readingReadonly: () => settings().readingReadonly,
    host: (note, owner, own) => {
      const src = typeof note === "function" ? note : livePath(app, note);
      const hoverParent = { hoverPopover: null };
      return {
        // 卡片视图（#33）：笔记里的表格都认注释里的 view
        cards: true,
        stickyHeader: () => settings().stickyHeader,
        freezeFirstCol: () => settings().freezeFirstCol,
        // 撑满的表（fit:1）按正文宽度铺满：正文、阅读视图的外层宽度不随表格变
        fill: true,
        renderMarkdown: (el, md) => import_obsidian9.MarkdownRenderer.render(app, withFootnotes(app, src(), md), el, src(), owner),
        openFootnote: (n, id) => {
          hideFootnote();
          openFootnote(app, src(), n, id);
        },
        hoverFootnote: (el, ev) => footnotePopover(app, src(), el, ev, hoverParent),
        setIcon: (el, name) => (0, import_obsidian9.setIcon)(el, name),
        notice: (message) => new import_obsidian9.Notice(message),
        exportCsv: (csv) => void saveCsvFile(app, src(), csv),
        // 格子里的双链：照 Obsidian 的习惯，⌘/Ctrl 点在新标签打开，⌘⌥ 点在右侧分屏
        openLink: (href, ev) => {
          openLinkIfNonEmpty(
            href,
            ev,
            (linktext, sourcePath, newLeaf) => app.workspace.openLinkText(linktext, sourcePath, newLeaf),
            src,
            (e) => import_obsidian9.Keymap.isModEvent(e)
          );
        },
        // 悬停预览：和 Obsidian 自己的表格一样，格子里的链接按「预览模式」算（默认不用按 ⌘/Ctrl，按「页面预览」设置）。
        // Obsidian 在外层也会给渲染出来的链接弹一次，不拦住就弹出两个叠在一起
        hoverLink: (event, linktext, targetEl) => {
          event.stopPropagation();
          app.workspace.trigger("hover-link", {
            event,
            source: "preview",
            hoverParent,
            targetEl,
            linktext,
            sourcePath: src()
          });
        },
        // 右键格子里的双链：和笔记里一样的原生菜单（新标签页打开、重命名、移动、在访达中显示……，别的插件加的项也在）
        // 用 Menu.forEvent：这次右键只有一个菜单，别的插件（比如 adjustable-media）往同一个右键事件里加的项也进这个菜单。
        // 自己 new Menu() 的话，别的插件会另弹一个菜单把这个顶掉，开着「原生菜单」时就什么都看不到（#9）。它会在下一刻自己弹出来
        linkMenu: (ev, href) => {
          const menu = import_obsidian9.Menu.forEvent(ev);
          keepMenu(menu);
          linkContextMenu(app, menu, href, src());
        },
        // 右键格子里的图片：复制图片 + 原生的文件菜单 + 删除图片（删文件前用 Obsidian 自己的确认框，删了再把格子里的嵌入去掉）
        imageMenu: (ev, img, link, remove) => {
          const menu = import_obsidian9.Menu.forEvent(ev);
          keepMenu(menu);
          const file = link ? app.metadataCache.getFirstLinkpathDest(link, src()) : null;
          menu.addItem(
            (item) => item.setSection("action").setTitle(t("copyImage")).setIcon("copy").onClick(() => void copyImage(app, img, file).then((ok) => ok && new import_obsidian9.Notice(t("copiedImage"))))
          );
          if (link && file) linkContextMenu(app, menu, link, src());
          if (file && remove)
            menu.addItem(
              (item) => item.setSection("danger").setTitle(t("deleteImage")).setIcon("trash-2").setWarning(true).onClick(async () => {
                if (await app.fileManager.promptForDeletion(file)) remove();
              })
            );
        },
        dismissMenus: () => shownMenu?.hide(),
        // 右键普通格子：表格弹的是自己画的菜单。别的插件用 Menu.forEvent 往这次右键里加项，Obsidian 会另弹一个只有那几项的菜单
        // （开着「原生菜单」时还盖在表格菜单上面，#9）。这里先认领这次右键的菜单，不让它弹，把里面的项交给表格菜单
        eventMenuItems: (ev, take) => {
          const menu = import_obsidian9.Menu.forEvent(ev);
          menu.showAtMouseEvent = () => {
            take(foreignMenuItems(menu));
            return menu;
          };
        },
        // 粘贴的图片：见 saveClipImage
        saveImage: (file) => saveClipImage(app, file, src()),
        localUrl,
        richEdit: () => settings().richEdit,
        smartDate: () => settings().smartDate,
        secrets: () => secrets,
        confirm: (message, ok) => confirmBox(app, message, ok),
        // 设置「编辑格子时选中文字显示格式栏」打开才出；在 gogoga Mind Map 的备注编辑框里不看设置，一直出：
        // 那里正文选中文字一直有格式栏，表格里没有就像是坏了（群友反馈「备注表格里的高亮还是不行」）
        formatColors: (root) => settings().formatBar || root?.closest(".mm-note-live") ? { text: FORMAT_TEXT_COLORS, highlight: FORMAT_HIGHLIGHT_COLORS } : null,
        colorMemory: () => colorMemory,
        optionPresets: () => cleanPresets(settings().optionPresets),
        saveOptionPreset: (pr) => {
          settings().optionPresets = [...cleanPresets(settings().optionPresets), pr];
          persist();
        },
        dailyNote: () => dailyNote(app),
        // [[ 补全：排序和脑图一样（core/link-rank.ts），笔记排在图片等附件前面；插的是 Obsidian 生成的最短链接
        suggestLinks: (query) => {
          const files = app.vault.getFiles().sort((a, b) => b.stat.mtime - a.stat.mtime).map((f) => ({ file: f, name: f.extension === "md" ? f.basename : f.name, folder: f.parent && f.parent.path !== "/" ? f.parent.path : "", isNote: f.extension === "md" }));
          return rankLinkTargets(files, query, 12).map((x) => app.metadataCache.fileToLinktext(x.file, src(), true));
        },
        // [[笔记# 补全：标题从 Obsidian 的缓存里取，链接用它自己的方法生成，和正文里补全出来的一样
        suggestHeadings: (path) => {
          const file = app.metadataCache.getFirstLinkpathDest(path, src());
          return headingCandidates((file && app.metadataCache.getFileCache(file)?.headings) ?? [], import_obsidian9.stripHeadingForLink);
        },
        // # 补全：库里已有的标签
        suggestTags: (query) => {
          const q = query.toLowerCase();
          const all = Object.keys(
            app.metadataCache.getTags?.() ?? {}
          ).map((x) => x.replace(/^#/, ""));
          return all.filter((x) => x.toLowerCase().includes(q)).sort((a, b) => Number(b.toLowerCase().startsWith(q)) - Number(a.toLowerCase().startsWith(q)) || a.length - b.length).slice(0, 12);
        },
        docTitle: () => (src().split("/").pop() ?? "").replace(/\.md$/i, ""),
        // 全屏层里那一张：样式、快捷键和笔记里的一样
        fullscreen: (twin) => {
          factory.style(twin.root);
          return factory.attach(twin);
        },
        ...own
      };
    },
    attach: (editor) => guardEditorHotkeys(app, editor),
    // 设置里的是默认值：表格自己在注释里定了样式就用表格的（编辑器收到 ggt-restyle 后重新套）
    style: (root) => {
      root.addClass("ggt-table-plugin");
      root.dataset.defPreset = settings().preset;
      root.dataset.defZebra = settings().zebra ? "1" : "";
      root.dataset.defDensity = settings().density;
      root.dataset.defFs = String(settings().fontSize);
      root.dataset.defAlign = settings().align;
      root.dataset.cross = settings().crosshair;
      root.dataset.clickEdit = settings().clickEdit ? "1" : "";
      root.dataset.defFull = settings().fullWidth ? "1" : "";
      root.dataset.defFit = settings().fitCols ? "1" : "";
      root.dataset.defStrict = settings().strictStyle ? "1" : "";
      root.toggleClass("is-head-plain", !settings().headBold);
      root.toggleClass("is-no-add-top", !settings().addTop);
      root.toggleClass("is-no-add-bottom", !settings().addBottom);
      root.toggleClass("is-no-add-left", !settings().addLeft);
      root.toggleClass("is-no-add-right", !settings().addRight);
      root.toggleClass("is-no-fs-btn", settings().showFullscreenBtn === false);
      const holder = root.parentElement;
      if (holder?.matches(".ggt-lp, .ggt-reading")) {
        holder.toggleClass("ggt-center-host", settings().center);
        watchTable(holder);
      }
      if (holder?.matches(".ggt-lp")) holder.toggleClass("ggt-hide-blank-above", settings().hideBlankAbove);
      const pad2 = settings().cellPadX;
      if (pad2 !== 10 && [4, 6, 8].includes(pad2)) root.style.setProperty("--ggt-pad-user", `${pad2}px`);
      else root.style.removeProperty("--ggt-pad-user");
      root.dispatchEvent(new Event("ggt-restyle"));
    }
  };
  return factory;
}

// src/obsidian/reading.ts
var import_obsidian10 = require("obsidian");
var TableChild = class extends import_obsidian10.MarkdownRenderChild {
  constructor() {
    super(...arguments);
    this.editor = null;
    /** 换下来的原生表格（或列表项那一段）：卸载时（关掉插件、重新加载）放回去，缓存着的段落不会变成空白 */
    this.original = null;
    /** 列表项那一段被拆成了「前半段、表格、后半段」：卸载时这几块一起换回原来的一段 */
    this.extra = [];
    /** 包着表格的 .el-table：接管期间加 ggt-el-table（样式里放开它的横向滚动，见 styles.css），卸载时去掉 */
    this.wrap = null;
  }
  onunload() {
    this.editor?.destroy();
    if (this.original) {
      for (const e of this.extra) e.remove();
      this.containerEl.replaceWith(this.original);
    }
    if (this.wrap && !this.wrap.querySelector(":scope > .ggt-reading")) this.wrap.removeClass("ggt-el-table");
  }
};
function markWrap(child, holder) {
  const wrap = holder.parentElement;
  if (!wrap?.hasClass("el-table")) return;
  wrap.addClass("ggt-el-table");
  child.wrap = wrap;
}
function spliceLines(p, first, count, holder) {
  const nodes = Array.from(p.childNodes);
  const rows2 = [[]];
  for (const n of nodes) {
    if (n.nodeName === "BR") rows2.push([]);
    else rows2[rows2.length - 1].push(n);
  }
  if (rows2.length < first + count) return null;
  const original = p.cloneNode(true);
  const after = p.ownerDocument.createElement("p");
  const rest = rows2.slice(first + count);
  rest.forEach((row, i) => {
    if (i > 0) after.appendChild(p.ownerDocument.createElement("br"));
    for (const n of row) after.appendChild(n);
  });
  p.replaceChildren();
  rows2.slice(0, first).forEach((row, i) => {
    if (i > 0) p.appendChild(p.ownerDocument.createElement("br"));
    for (const n of row) p.appendChild(n);
  });
  p.after(holder);
  const hasRest = Array.from(after.childNodes).some((n) => n.nodeName !== "#comment" && (n.textContent ?? "").trim() !== "");
  if (hasRest) holder.after(after);
  holder.ggtSplit = [p, ...hasRest ? [after] : []];
  return original;
}
function leadText(li) {
  const p = Array.from(li.children).find((c) => c.tagName === "P");
  if (p) return p;
  const lead = [];
  for (const n of Array.from(li.childNodes)) {
    if (n.nodeName === "UL" || n.nodeName === "OL") break;
    lead.push(n);
  }
  if (!lead.some((n) => n.nodeName === "BR")) return null;
  const span = li.ownerDocument.createElement("span");
  span.className = "ggt-li-text";
  lead[0].before(span);
  span.append(...lead);
  return span;
}
function locate(lines, base, near, quote) {
  return findTables(lines, { quotes: true }).filter((b) => {
    if (b.quote !== quote) return false;
    const t2 = blockTable(lines, b);
    return t2 && sameTable(t2, base);
  }).map((b) => ({ from: b.start, to: b.stop, block: b, dist: Math.abs(b.start - near) })).sort((a, b) => a.dist - b.dist);
}
async function sectionText(app, ctx, text) {
  if (text) return text;
  let found = "";
  app.workspace.iterateAllLeaves((leaf) => {
    if (!found && leaf.view instanceof import_obsidian10.MarkdownView && leaf.view.file?.path === ctx.sourcePath) found = leaf.view.data;
  });
  if (found) return found;
  const file = app.vault.getAbstractFileByPath(ctx.sourcePath);
  return file instanceof import_obsidian10.TFile ? app.vault.cachedRead(file) : "";
}
async function embedSource(app, ctx, lines, blocks) {
  const file = app.vault.getAbstractFileByPath(ctx.sourcePath);
  if (!(file instanceof import_obsidian10.TFile)) return null;
  const sections = app.metadataCache.getFileCache(file)?.sections;
  const last = sections?.length ? sections[sections.length - 1].position.end.line : -1;
  if (last < lines.length) return null;
  const full = (await app.vault.cachedRead(file)).split("\n");
  const all = findTables(full, { quotes: true });
  const key = (ls, b) => ls.slice(b.start, b.end).join("\n");
  const mapped = [];
  for (const b of blocks) {
    const k = key(lines, b);
    const same = all.filter((a) => key(full, a) === k);
    const hit = same.find((a) => a.meta) ?? same[0];
    if (hit && !mapped.includes(hit)) mapped.push(hit);
  }
  return mapped.length ? { lines: full, blocks: mapped } : null;
}
var mayHaveCaption = (text) => text.includes('"title":"') || text.includes('"note":"');
function markCaption(el, lines, lineStart) {
  for (const b of findTables(lines)) {
    if (!canCaption(b) || b.start - 2 > lineStart + 1) continue;
    const c = captionLines(lines, b);
    if (c.title === lineStart) el.addClass("ggt-cap-title");
    if (c.note === lineStart) el.addClass("ggt-cap-note");
    if (c.title === lineStart || c.note === lineStart) queueAlignAttached(el);
  }
}
function markExportCaption(root, tableEl, lines, block) {
  if (!canCaption(block)) return;
  const c = captionLines(lines, block);
  if (c.title === null && c.note === null) return;
  let top = tableEl;
  while (top.parentElement && top.parentElement !== root) top = top.parentElement;
  const same = (e, line, end = line) => !!e && squash2(e.textContent ?? "") === plainText(lines.slice(line, end + 1).join(""));
  if (c.title !== null && same(top.previousElementSibling, c.title)) top.previousElementSibling.addClass("ggt-cap-title");
  if (c.note !== null) {
    let n = top.nextElementSibling;
    while (n && !n.textContent?.trim() && !n.querySelector("img, table")) n = n.nextElementSibling;
    if (same(n, c.note, c.noteEnd)) n.addClass("ggt-cap-note");
  }
}
function domSize(tableEl) {
  const rows2 = Array.from(tableEl.rows);
  return [rows2.length, rows2[0]?.cells.length ?? 0];
}
async function exportProcessor(app, factory, el, ctx, strict = false) {
  const file = app.vault.getAbstractFileByPath(ctx.sourcePath);
  if (!(file instanceof import_obsidian10.TFile)) return;
  const tables = Array.from(el.querySelectorAll("table")).filter((t2) => !t2.closest(`blockquote, .callout, ${OTHERS}`));
  if (!el.querySelector("table")) return;
  const lines = (await app.vault.cachedRead(file)).split("\n");
  const quoted = pairQuotes(el, lines, findTables(lines, { quotes: true }));
  const blocks = findTables(lines).filter((b) => !b.indent || lines[b.start - 1]?.trim() === "");
  const promises = ctx.promises;
  const local = [];
  const sized = [];
  const pairs2 = [];
  const noted = /* @__PURE__ */ new Set();
  const caps = mayHaveCaption(lines.join("\n"));
  let bi = 0;
  for (const tableEl of tables) {
    const [rows2, cols] = domSize(tableEl);
    let hit = -1;
    for (let j = bi; j < blocks.length; j++) {
      const t2 = blockTable(lines, blocks[j]);
      if (t2 && t2.cells.length === rows2 && (t2.cells[0]?.length ?? 0) === cols && (!strict || headerLooksSame(tableEl, t2))) {
        hit = j;
        break;
      }
    }
    const table = hit < 0 ? null : blockTable(lines, blocks[hit]);
    if (!table) {
      if (strict) return;
      continue;
    }
    bi = hit + 1;
    if (caps) markExportCaption(el, tableEl, lines, blocks[hit]);
    if (caps && captionLines(lines, blocks[hit]).note !== null) noted.add(blocks[hit].start);
    pairs2.push([tableEl, table, blocks[hit].start]);
  }
  for (const [tableEl, block] of quoted) pairs2.push([tableEl, blockTable(lines, block), block.start]);
  const docId = ctx.docId;
  let fnIdx = null;
  for (const [tableEl, table, start] of pairs2) {
    const holder = createDiv({ cls: "ggt-reading" });
    holder.toggleClass("is-noted", noted.has(start));
    tableEl.replaceWith(holder);
    const child = new TableChild(holder);
    child.original = tableEl;
    markWrap(child, holder);
    ctx.addChild(child);
    const host = factory.host(ctx.sourcePath, child, { onChange: () => {
    }, readonly: true });
    if (host.renderMarkdown) {
      host.renderMarkdown = (cell, md) => {
        let p = import_obsidian10.MarkdownRenderer.render(app, withFootnotes(app, ctx.sourcePath, md), cell, ctx.sourcePath, child);
        if (docId && hasFootnote(md)) p = p.then(() => anchorFootnotes(holder, fnIdx ?? (fnIdx = footnoteIndex(lines.join("\n"))), start, docId));
        local.push(p);
        promises?.push(p);
        return p;
      };
    }
    const editor = new TableEditor(holder, table, host);
    child.editor = editor;
    factory.style(editor.root);
    if (table.meta.w?.some((w) => w)) {
      if (strict) fitStoredWidths(editor.root, table.meta.w, table.meta.fit === 1);
      else sized.push([editor, table.meta.fit === 1]);
    }
  }
  if (sized.length || caps && local.length) await Promise.all(local);
  for (const [editor, full] of sized) fitWidths(editor.root, full);
  if (caps) alignCaptionsIn(el);
}
function fitWidths(root, full) {
  const tableEl = root.querySelector("table.ggt-table");
  const cols = tableEl ? Array.from(tableEl.querySelectorAll("colgroup > col")) : [];
  if (!tableEl || !cols.length) return;
  const hidden = cols.map((col) => col.classList.contains("ggt-hidden-col"));
  const widths2 = cols.map((_, c) => {
    let w = 0;
    if (hidden[c]) return 0;
    tableEl.querySelectorAll(`.ggt-cell[data-c="${c}"]`).forEach((cell) => {
      if (cell.colSpan === 1) w = Math.max(w, cell.getBoundingClientRect().width);
    });
    return w;
  });
  const total = widths2.reduce((a, b) => a + b, 0);
  if (!total || widths2.some((w, c) => !w && !hidden[c])) return;
  applyFit(tableEl, cols, widths2, total, full);
}
function applyFit(tableEl, cols, widths2, total, full) {
  cols.forEach((col, c) => col.setCssProps({ "--ggt-fit-col": `${(widths2[c] / total * 100).toFixed(3)}%` }));
  tableEl.setCssProps({ "--ggt-fit-w": full ? "100%" : `${Math.ceil(total)}px` });
  tableEl.addClass("ggt-fitted");
}
var squash2 = (s) => s.replace(/\s+/g, "");
function headerLooksSame(tableEl, table) {
  const head = tableEl.rows[0];
  if (!head) return false;
  return Array.from(head.cells).every((cell, c) => {
    const shown2 = squash2(cell.textContent ?? "");
    if (!shown2 || cell.querySelector(".math, img, .internal-embed, a")) return true;
    return squash2(table.cells[0]?.[c] ?? "").includes(shown2);
  });
}
function plainText(s) {
  return squash2(s.replace(/<[^>]*>/g, "").replace(/[*_~=`\\]/g, ""));
}
function looksSame(tableEl, table) {
  const [rows2, cols] = domSize(tableEl);
  if (rows2 !== table.cells.length || cols !== (table.cells[0]?.length ?? 0)) return false;
  return table.cells.every(
    (row, r) => row.every((src, c) => {
      if (/\[|\]|\$|%%|https?:|&[#\w]+;|#\S|:\w+:/.test(src)) return true;
      return plainText(tableEl.rows[r]?.cells[c]?.textContent ?? "") === plainText(src);
    })
  );
}
function quoteDepthOf(tableEl, root) {
  let n = 0;
  for (let p = tableEl.parentElement; p && p !== root.parentElement; p = p.parentElement) if (p.tagName === "BLOCKQUOTE" || p.classList.contains("callout")) n++;
  return n;
}
var OTHERS = ".ggt, .internal-embed, .markdown-embed";
function pairQuotes(root, lines, blocks) {
  const tables = Array.from(root.querySelectorAll("blockquote table, .callout table")).filter((t2) => !t2.closest(OTHERS));
  if (!tables.length) return [];
  const depths = new Map(tables.map((t2) => [t2, quoteDepthOf(t2, root)]));
  const found = blocks.flatMap((block) => {
    const table = block.quote ? blockTable(lines, block) : null;
    return table ? [{ block, els: tables.filter((t2) => depths.get(t2) === block.quote && looksSame(t2, table)) }] : [];
  });
  return found.flatMap(({ block, els }) => {
    const twins = found.filter((f) => f.els.some((t2) => els.includes(t2)));
    if (twins.length !== els.length || twins.some((f) => f.els.length !== els.length)) return [];
    return [[els[twins.findIndex((f) => f.block === block)], block]];
  });
}
var pendingDetached = /* @__PURE__ */ new Map();
var detachedTimer = 0;
var detachedDone = null;
function queueDetached(app, factory, el, ctx) {
  pendingDetached.set(el, ctx);
  if (detachedTimer && detachedDone) return detachedDone;
  detachedDone = new Promise((resolve) => {
    detachedTimer = window.setTimeout(() => {
      detachedTimer = 0;
      const roots = /* @__PURE__ */ new Map();
      const hosts = /* @__PURE__ */ new Map();
      for (const [sec, c] of pendingDetached) {
        let root = sec;
        while (root.parentElement) root = root.parentElement;
        if (!root.isConnected) {
          if (!roots.has(root)) roots.set(root, c);
          continue;
        }
        if (sec.closest(".cm-callout")) {
          liveCallout(app, factory, sec, c);
          continue;
        }
        const host = offPageHost(sec);
        if (host && !hosts.has(host)) hosts.set(host, c);
      }
      pendingDetached.clear();
      const jobs = [];
      for (const [root, c] of roots) jobs.push(exportProcessor(app, factory, root, c, true));
      for (const [host, c] of hosts) jobs.push(patchOffPage(app, host, c));
      void Promise.all(jobs).finally(() => resolve());
    }, 0);
  });
  return detachedDone;
}
function liveCallout(app, factory, sec, ctx) {
  const box = sec.closest(".cm-callout");
  let view = null;
  app.workspace.iterateAllLeaves((leaf) => {
    const cm = leaf.view instanceof import_obsidian10.MarkdownView ? leaf.view.editor.cm : void 0;
    if (box && cm?.contentDOM.contains(box)) view = cm;
  });
  const ev = view;
  if (!box || !ev) return;
  const doc = ev.state.doc;
  let start;
  try {
    start = doc.lineAt(ev.posAtDOM(box)).number - 1;
  } catch {
    return;
  }
  const lines = doc.toString().split("\n");
  let end = start + 1;
  while (end < lines.length && linePrefix(lines[end]).includes(">")) end++;
  const blocks = findTables(lines, { quotes: true }).filter((b) => b.callout && b.start > start && b.start < end);
  for (const [tableEl, block] of pairQuotes(sec, lines, blocks)) {
    const table = blockTable(lines, block);
    if (!table) continue;
    const holder = createDiv({ cls: "ggt-reading" });
    tableEl.replaceWith(holder);
    const child = new TableChild(holder);
    child.original = tableEl;
    markWrap(child, holder);
    ctx.addChild(child);
    const editor = new TableEditor(holder, table, factory.host(ctx.sourcePath, child, { onChange: () => {
    }, readonly: true }));
    child.editor = editor;
    factory.style(editor.root);
    holder.addEventListener(
      "mousedown",
      (e) => {
        if (e.button !== 0) return;
        const at = doc.line(block.start).to;
        if (at > ev.state.doc.length) return;
        e.preventDefault();
        ev.dispatch({ selection: { anchor: at } });
        ev.focus();
      },
      true
    );
  }
}
function offPageHost(el) {
  const body = el.doc.body;
  let top = el;
  while (top.parentElement && top.parentElement !== body) top = top.parentElement;
  if (top.parentElement !== body) return null;
  if (top.matches(".app-container, .popover, .hover-popover, .modal-container, .menu, .print, .tooltip, .notice-container, .workspace")) return null;
  return top;
}
var BG_ALPHA = { gray: 0.07, red: 0.14, orange: 0.15, yellow: 0.18, green: 0.14, blue: 0.13, purple: 0.13 };
async function patchOffPage(app, host, ctx) {
  const file = app.vault.getAbstractFileByPath(ctx.sourcePath);
  if (!(file instanceof import_obsidian10.TFile)) return;
  const tables = Array.from(host.querySelectorAll("table")).filter(
    (t2) => !t2.closest(`blockquote, .callout, ${OTHERS}`) && !t2.dataset.ggtPatched
  );
  if (!host.querySelector("table")) return;
  const lines = (await app.vault.cachedRead(file)).split("\n");
  const quoted = pairQuotes(host, lines, findTables(lines, { quotes: true })).filter(([t2]) => !t2.dataset.ggtPatched);
  const blocks = findTables(lines).filter((b) => !b.indent || lines[b.start - 1]?.trim() === "");
  const pairs2 = [];
  let bi = 0;
  for (const tableEl of tables) {
    const [rows2, cols] = domSize(tableEl);
    let hit = -1;
    for (let j = bi; j < blocks.length; j++) {
      const t2 = blockTable(lines, blocks[j]);
      if (t2 && t2.cells.length === rows2 && (t2.cells[0]?.length ?? 0) === cols && headerLooksSame(tableEl, t2)) {
        hit = j;
        break;
      }
    }
    if (hit < 0) return;
    bi = hit + 1;
    pairs2.push([tableEl, blockTable(lines, blocks[hit])]);
  }
  for (const [tableEl, block] of quoted) pairs2.push([tableEl, blockTable(lines, block)]);
  const css = getComputedStyle(host.doc.body);
  const v = (name) => css.getPropertyValue(name).trim();
  for (const [tableEl, table] of pairs2) {
    tableEl.dataset.ggtPatched = "1";
    const grid = Array.from(tableEl.rows).map((row) => Array.from(row.cells));
    const paint = (ref, color, kind) => {
      const at = parseRef(ref);
      const cell = at && grid[at.r]?.[at.c];
      if (!cell) return;
      if (kind === "bg") {
        const rgb = color === "gray" ? v("--mono-rgb-100") : v(`--color-${color}-rgb`);
        if (rgb) cell.style.setProperty("background-color", `rgba(${rgb}, ${BG_ALPHA[color] ?? 0.14})`);
      } else {
        const c = color === "gray" ? v("--text-muted") : v(`--color-${color}`);
        if (c) cell.style.setProperty("color", c);
      }
    };
    for (const [ref, color] of Object.entries(table.meta.bg ?? {})) paint(ref, color, "bg");
    for (const [ref, color] of Object.entries(table.meta.fg ?? {})) paint(ref, color, "fg");
    for (const m of merges(table)) {
      const first = grid[m.r1]?.[m.c1];
      if (!first) continue;
      first.rowSpan = m.r2 - m.r1 + 1;
      first.colSpan = m.c2 - m.c1 + 1;
      for (let r = m.r1; r <= m.r2; r++) for (let c = m.c1; c <= m.c2; c++) if (r !== m.r1 || c !== m.c1) grid[r]?.[c]?.remove();
    }
  }
}
function fitStoredWidths(root, stored, full) {
  const tableEl = root.querySelector("table.ggt-table");
  const cols = tableEl ? Array.from(tableEl.querySelectorAll("colgroup > col")) : [];
  if (!tableEl || !cols.length) return;
  const hidden = cols.map((col) => col.classList.contains("ggt-hidden-col"));
  const set = stored.filter((w, c) => !!w && w > 0 && !hidden[c]);
  if (!set.length) return;
  const avg = set.reduce((a, b) => a + b, 0) / set.length;
  const widths2 = cols.map((_, c) => hidden[c] ? 0 : stored[c] || avg);
  const total = widths2.reduce((a, b) => a + b, 0);
  applyFit(tableEl, cols, widths2, total, full);
}
var mounted = /* @__PURE__ */ new WeakMap();
var sameCells = (a, b) => JSON.stringify([a.cells, a.align]) === JSON.stringify([b.cells, b.align]);
function refreshAbove(el, lines, lineStart, lineEnd) {
  const block = findTables(lines, { quotes: true }).find((b) => b.metaLine !== null && b.metaLine >= lineStart && b.metaLine <= lineEnd && b.start < lineStart);
  const table = block && blockTable(lines, block);
  if (!table) return;
  const run = (tries) => {
    if (!el.isConnected) {
      if (tries > 0) window.requestAnimationFrame(() => run(tries - 1));
      return;
    }
    for (let s = el.previousElementSibling; s; s = s.previousElementSibling) {
      const holders = Array.from(s.querySelectorAll(".ggt-reading")).reverse();
      for (const h of holders) {
        const editor = mounted.get(h);
        if (editor && sameCells(editor.getTable(), table)) {
          editor.update(table);
          h.toggleClass("is-noted", captionLines(lines, block).note !== null);
          queueAlign(h);
          return;
        }
      }
      if (holders.length || s.querySelector("table")) return;
    }
  };
  run(10);
}
function anchored(host, holder, lines, start, ctx) {
  const docId = ctx.docId;
  const render = host.renderMarkdown?.bind(host);
  if (!docId || !render) return host;
  let idx = null;
  let queued = false;
  const run = () => {
    queued = false;
    anchorFootnotes(holder, idx ?? (idx = footnoteIndex(lines.join("\n"))), start, docId);
  };
  host.renderMarkdown = (cell, md) => {
    const p = render(cell, md);
    if (hasFootnote(md))
      void Promise.resolve(p).then(() => {
        if (queued) return;
        queued = true;
        queueMicrotask(run);
      });
    return p;
  };
  return host;
}
function readingProcessor(app, factory) {
  return async (el, ctx) => {
    if (!factory.enabled()) return;
    const info = ctx.getSectionInfo(el);
    if (!info) {
      if (el.closest(".print")) await exportProcessor(app, factory, el, ctx);
      else if (el.querySelector("table") && (!el.isConnected || offPageHost(el))) {
        const p = queueDetached(app, factory, el, ctx);
        ctx.promises?.push(p);
        await p;
      }
      return;
    }
    const text = info.text || await sectionText(app, ctx, info.text);
    if (!text) return;
    const src = livePath(app, ctx.sourcePath);
    let lines = text.split("\n");
    if (mayHaveCaption(text)) markCaption(el, lines, info.lineStart);
    let blocks = findTables(lines, { quotes: true }).filter((b) => b.start >= info.lineStart && b.start <= info.lineEnd);
    const embed = blocks.length && info.lineStart === 0 ? await embedSource(app, ctx, lines, blocks) : null;
    if (embed) ({ lines, blocks } = embed);
    if (!blocks.length) {
      if (text.includes("gogoga-table")) refreshAbove(el, lines, info.lineStart, info.lineEnd);
      return;
    }
    const native = blocks.filter((b) => !b.quote && (!b.indent || lines[b.start - 1]?.trim() === ""));
    const tables = Array.from(el.querySelectorAll("table")).filter((t2) => !t2.closest("blockquote, .callout"));
    const slots = [];
    const swap = (tableEl, block) => slots.push({
      block,
      mount: (holder) => {
        tableEl.replaceWith(holder);
        return tableEl;
      }
    });
    native.forEach((block, i) => {
      const tableEl = tables[i];
      if (tableEl && !tableEl.closest(".ggt")) swap(tableEl, block);
    });
    for (const [tableEl, block] of pairQuotes(el, lines, blocks)) swap(tableEl, block);
    for (const block of blocks) {
      if (embed || native.includes(block) || block.quote || block.owner === null) continue;
      const li = el.querySelector(`li[data-line="${block.owner - info.lineStart}"]`);
      if (!li || li.closest(".ggt")) continue;
      const owner = block.owner;
      slots.push({
        block,
        mount: (holder) => {
          const p = leadText(li);
          return p ? spliceLines(p, block.start - owner, block.end - block.start, holder) : null;
        }
      });
    }
    for (const { block, mount } of slots) {
      const table = blockTable(lines, block);
      if (!table) continue;
      const holder = createDiv({ cls: "ggt-reading" });
      holder.toggleClass("is-noted", captionLines(lines, block).note !== null);
      const original = mount(holder);
      if (!original) continue;
      const child = new TableChild(holder);
      child.original = original;
      markWrap(child, holder);
      child.extra = holder.ggtSplit ?? [];
      ctx.addChild(child);
      const editor = new TableEditor(holder, table, anchored(factory.host(src, child, {
        // 设置「阅读视图里表格只读」（默认开）：和 Obsidian 的阅读视图一致，点格子不进编辑、没有手柄和加号
        readonly: factory.readingReadonly(),
        onChange: (next, prev) => {
          queueAlign(holder);
          const file = app.vault.getAbstractFileByPath(src());
          if (!(file instanceof import_obsidian10.TFile)) return;
          const near = embed ? block.start : ctx.getSectionInfo(el)?.lineStart ?? block.start;
          let written = false;
          void app.vault.process(file, (data) => {
            const all = data.split("\n");
            const at = locate(all, prev, near, block.quote)[0];
            if (!at) return data;
            all.splice(at.from, at.to - at.from, ...writeBlock(next, at.block));
            written = true;
            return all.join("\n");
          }).then(() => {
            if (!written) {
              editor.update(prev);
              queueAlign(holder);
              return;
            }
            window.setTimeout(() => {
              if (!holder.isConnected) editor.update(prev);
            }, 800);
          });
        },
        // 往里缩 / 移出列表：按现在显示的这张在文件里找到，算出新文件
        indentTable: (dir) => {
          const file = app.vault.getAbstractFileByPath(src());
          if (!(file instanceof import_obsidian10.TFile)) return;
          const near = embed ? block.start : ctx.getSectionInfo(el)?.lineStart ?? block.start;
          const base = editor.getTable();
          void app.vault.process(file, (data) => {
            const all = data.split("\n");
            const at = locate(all, base, near, block.quote)[0];
            const next = at && indentTable(all, at.block, dir);
            return next ? next.join("\n") : data;
          });
        },
        canIndentTable: (dir) => canIndent(lines, block, dir),
        // 删除整张表：按现在显示的这张在文件里找到，连同注释删掉；前后都是空行时多删一个
        onDeleteTable: () => {
          const file = app.vault.getAbstractFileByPath(src());
          if (!(file instanceof import_obsidian10.TFile)) return;
          const near = embed ? block.start : ctx.getSectionInfo(el)?.lineStart ?? block.start;
          const base = editor.getTable();
          void app.vault.process(file, (data) => {
            const all = data.split("\n");
            const at = locate(all, base, near, block.quote)[0];
            if (!at) return data;
            let { from, to } = at;
            const empty = (l) => block.quote ? !!l?.includes(">") && blankLine(l) : (l ?? "").trim() === "";
            if (empty(all[from - 1]) && empty(all[to]) && to < all.length) to += 1;
            all.splice(from, to - from);
            return all.join("\n");
          });
        }
      }), holder, lines, block.start, ctx));
      child.editor = editor;
      mounted.set(holder, editor);
      factory.style(editor.root);
      child.register(factory.attach(editor));
    }
  };
}

// src/core/diag-host.ts
var import_obsidian11 = require("obsidian");

// src/core/diag.ts
var DIAG_DEFAULTS = { blackbox: true, detailedUntil: 0, saveContent: true, notify: true };
var DETAILED_DAYS = 7;
var RING = 500;
var MAX_INCIDENTS = 30;
var MAX_INCIDENT_BYTES = 20 * 1024 * 1024;
var MAX_LOG_BYTES = 5 * 1024 * 1024;
var truthy = (v) => v === true || v === "true" || typeof v === "string" && v.length > 0 && v !== "false";
function isMindmapFrontmatter(fm) {
  return !!fm && (truthy(fm["mindmap"]) || truthy(fm["mindmap-plugin"]));
}
function watchesNote(fm, detailed) {
  return detailed || isMindmapFrontmatter(fm);
}
function hashText(s) {
  let h1 = 3735928559;
  let h2 = 1103547991;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 2654435761);
    h2 = Math.imul(h2 ^ c, 1597334677);
  }
  h1 = Math.imul(h1 ^ h1 >>> 16, 2246822507) ^ Math.imul(h2 ^ h2 >>> 13, 3266489909);
  h2 = Math.imul(h2 ^ h2 >>> 16, 2246822507) ^ Math.imul(h1 ^ h1 >>> 13, 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36).padStart(8, "0").slice(-8);
}
function damageScore(s) {
  const n = (re) => s.match(re)?.length ?? 0;
  return Math.abs(n(/<span\b/g) - n(/<\/span>/g)) + Math.abs(n(/<mark\b/g) - n(/<\/mark>/g)) + n(/[^\s]\t+- /g);
}
var TEMPLATER_RE = /<%[\s\S]*?%>/g;
function anomalyOf(before, after) {
  if (before === null || before === after) return null;
  if (before.trim() !== "" && after.trim() === "") return "empty";
  if (before.length >= 200 && after.length < before.length * 0.7) {
    const tags = before.match(TEMPLATER_RE)?.length ?? 0;
    const expanded = tags > (after.match(TEMPLATER_RE)?.length ?? 0);
    const plain = before.replace(TEMPLATER_RE, "").length;
    if (!expanded || after.length < plain * 0.7) return "shrink";
  }
  if (damageScore(after) - damageScore(before) >= 3) return "damage";
  return null;
}
function lineDelta(before, after) {
  const count = /* @__PURE__ */ new Map();
  for (const l of before.split("\n")) count.set(l, (count.get(l) ?? 0) + 1);
  let add = 0;
  for (const l of after.split("\n")) {
    const c = count.get(l) ?? 0;
    if (c > 0) count.set(l, c - 1);
    else add++;
  }
  let del = 0;
  for (const c of count.values()) del += c;
  return { add, del };
}
function nodeApi() {
  try {
    const req = window.require;
    if (!req) return null;
    const proc = window.process;
    if (!proc) return null;
    const os = req("os");
    return { fs: req("fs"), path: req("path"), home: os.homedir(), platform: proc.platform, env: proc.env };
  } catch {
    return null;
  }
}
function diagRoot(n) {
  const { path, home, platform, env } = n;
  const appData = platform === "darwin" ? path.join(home, "Library", "Application Support", "obsidian") : platform === "win32" ? path.join(env.APPDATA ?? path.join(home, "AppData", "Roaming"), "obsidian") : path.join(env.XDG_CONFIG_HOME ?? path.join(home, ".config"), "obsidian");
  return path.join(appData, "gogoga-diagnostics");
}
var stamp2 = (t2) => {
  const d = new Date(t2);
  const p = (x, w = 2) => String(x).padStart(w, "0");
  return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}`;
};
var Diag = class {
  constructor(src, vaultKey, env, onIncident) {
    this.src = src;
    this.env = env;
    this.onIncident = onIncident;
    this.ring = [];
    this.queue = [];
    this.timer = null;
    this.cfg = null;
    /** 刚留过底的（文件 + 内容摘要）：同一次异常脑图和 Markdown 两边都会看到，只留一份 */
    this.recent = /* @__PURE__ */ new Map();
    this.n = nodeApi();
    this.base = this.n ? this.n.path.join(diagRoot(this.n), vaultKey) : null;
  }
  config() {
    const now = Date.now();
    if (this.cfg && now - this.cfg.at < 2e3) return this.cfg.v;
    let v = { ...DIAG_DEFAULTS };
    try {
      if (this.n && this.base) {
        const p = this.n.path.join(this.base, "config.json");
        if (this.n.fs.existsSync(p)) v = { ...v, ...JSON.parse(this.n.fs.readFileSync(p, "utf8")) };
      }
    } catch {
    }
    this.cfg = { at: now, v };
    return v;
  }
  setConfig(patch) {
    if (!this.n || !this.base) return;
    const v = { ...this.config(), ...patch };
    try {
      this.n.fs.mkdirSync(this.base, { recursive: true });
      this.n.fs.writeFileSync(this.n.path.join(this.base, "config.json"), JSON.stringify(v, null, 2));
    } catch {
    }
    this.cfg = { at: Date.now(), v };
    this.log("config", { ...v });
  }
  /** 黑匣子开着（电脑端、没关） */
  get on() {
    return !!this.base && this.config().blackbox;
  }
  detailed() {
    if (!this.on) return false;
    const until = this.config().detailedUntil;
    return until > Date.now();
  }
  /** 最近的事件（导出时用） */
  events() {
    return this.ring.slice();
  }
  log(ev, data = {}) {
    if (!this.on) return;
    try {
      const e = { t: Date.now(), src: this.src, ev, ...data };
      this.ring.push(e);
      if (this.ring.length > RING) this.ring.splice(0, this.ring.length - RING);
      if (this.detailed()) {
        this.queue.push(JSON.stringify(e));
        if (this.timer === null) this.timer = window.setTimeout(() => this.flush(), 2e3);
      }
    } catch {
    }
  }
  /**
   * 一篇笔记的内容从 before 变成 after：记一条，异常就留底。
   * origin：谁让它变的（脑图写盘、表格写回、Markdown 编辑器存盘、外部改了文件、脑图跟随编辑器）
   */
  change(file, before, after, origin, extra = {}) {
    if (!this.on) return null;
    try {
      const d = before === null ? null : lineDelta(before, after);
      this.log("change", { file, origin, len: after.length, h: hashText(after), prev: before === null ? null : hashText(before), prevLen: before?.length, add: d?.add, del: d?.del, ...extra });
      const reason = anomalyOf(before, after);
      if (reason && before !== null) return this.incident(file, reason, origin, before, after);
    } catch {
    }
    return null;
  }
  /** 脑图按行合并时两边改到同一处：三份都留下 */
  conflict(file, base, ours, theirs) {
    if (!this.on) return null;
    try {
      this.log("conflict", { file, base: hashText(base), ours: hashText(ours), theirs: hashText(theirs) });
      return this.incident(file, "conflict", "external", ours, theirs, { "base.md": base });
    } catch {
      return null;
    }
  }
  incident(file, reason, origin, before, after, extra = {}) {
    const n = this.n;
    if (!n || !this.base) return null;
    const now = Date.now();
    const key = hashText(file + "\n" + after).slice(0, 6);
    for (const [k, t2] of this.recent) if (now - t2 > 6e4) this.recent.delete(k);
    if (this.recent.has(key)) return null;
    this.recent.set(key, now);
    const root = n.path.join(this.base, "incidents");
    n.fs.mkdirSync(root, { recursive: true });
    if (n.fs.readdirSync(root).some((d) => d.endsWith("-" + key))) return null;
    const id = `${stamp2(now)}-${this.src}-${key}`;
    const dir = n.path.join(root, id);
    n.fs.mkdirSync(dir, { recursive: true });
    const save = this.config().saveContent;
    n.fs.writeFileSync(
      n.path.join(dir, "info.json"),
      JSON.stringify(
        { id, time: new Date(now).toISOString(), src: this.src, file, reason, origin, before: { len: before.length, h: hashText(before), damage: damageScore(before) }, after: { len: after.length, h: hashText(after), damage: damageScore(after) }, content: save, env: this.env(), events: this.ring },
        null,
        1
      )
    );
    if (save) {
      n.fs.writeFileSync(n.path.join(dir, "before.md"), before);
      n.fs.writeFileSync(n.path.join(dir, "after.md"), after);
      for (const [name, text] of Object.entries(extra)) n.fs.writeFileSync(n.path.join(dir, name), text);
    }
    this.prune(root);
    const inc = { id, dir, file, reason, origin, time: now };
    this.log("incident", { file, reason, origin, id });
    this.flush();
    try {
      this.onIncident?.(inc, before);
    } catch {
    }
    return inc;
  }
  /** 事故最多留 30 份、20 MB，多了删最旧的 */
  prune(root) {
    const n = this.n;
    const dirs = n.fs.readdirSync(root).sort();
    const size = (d) => {
      let s = 0;
      for (const f of n.fs.readdirSync(n.path.join(root, d))) s += n.fs.statSync(n.path.join(root, d, f)).size;
      return s;
    };
    let total = 0;
    const sizes = dirs.map((d) => {
      const s = size(d);
      total += s;
      return s;
    });
    for (let i = 0; i < dirs.length && (dirs.length - i > MAX_INCIDENTS || total > MAX_INCIDENT_BYTES); i++) {
      n.fs.rmSync(n.path.join(root, dirs[i]), { recursive: true, force: true });
      total -= sizes[i];
    }
  }
  /** 详细诊断：攒着的事件追加进记录文件，满 5 MB 轮换一次 */
  flush() {
    if (this.timer !== null) {
      window.clearTimeout(this.timer);
      this.timer = null;
    }
    const n = this.n;
    if (!n || !this.base || !this.queue.length) return;
    const lines = this.queue.splice(0).join("\n") + "\n";
    try {
      n.fs.mkdirSync(this.base, { recursive: true });
      const p = n.path.join(this.base, `${this.src}.jsonl`);
      if (n.fs.existsSync(p) && n.fs.statSync(p).size > MAX_LOG_BYTES) n.fs.renameSync(p, n.path.join(this.base, `${this.src}.1.jsonl`));
      n.fs.appendFileSync(p, lines);
    } catch {
    }
  }
  /** 已经存下的：事故份数、记录文件里的事件条数、占用空间 */
  stats() {
    const n = this.n;
    const out = { incidents: 0, events: this.ring.length, bytes: 0 };
    if (!n || !this.base || !n.fs.existsSync(this.base)) return out;
    try {
      const walk = (p) => {
        for (const f of n.fs.readdirSync(p)) {
          const q = n.path.join(p, f);
          const st = n.fs.statSync(q);
          if (st.isDirectory()) walk(q);
          else out.bytes += st.size;
        }
      };
      walk(this.base);
      const inc = n.path.join(this.base, "incidents");
      if (n.fs.existsSync(inc)) out.incidents = n.fs.readdirSync(inc).length;
      for (const f of n.fs.readdirSync(this.base)) if (f.endsWith(".jsonl")) out.events += n.fs.readFileSync(n.path.join(this.base, f), "utf8").split("\n").filter(Boolean).length;
    } catch {
    }
    return out;
  }
  /**
   * 导出诊断包：环境、两个插件内存里的事件、记录文件、全部事故，合成一个 JSON 放进 exports/，返回路径。
   * content=false 不带笔记全文；hideNames 把文件路径换成摘要
   */
  exportBundle(opts, others = []) {
    const n = this.n;
    if (!n || !this.base) return null;
    this.flush();
    const name = (p) => opts.hideNames && typeof p === "string" ? "f-" + hashText(p) : p;
    const clean = (e) => "file" in e ? { ...e, file: name(e.file) } : e;
    const events = [...this.ring, ...others].sort((a, b) => a.t - b.t).map(clean);
    const logs = [];
    const incidents = [];
    try {
      if (n.fs.existsSync(this.base)) {
        for (const f of n.fs.readdirSync(this.base).filter((x) => x.endsWith(".jsonl")).sort())
          for (const l of n.fs.readFileSync(n.path.join(this.base, f), "utf8").split("\n").filter(Boolean)) {
            try {
              logs.push(clean(JSON.parse(l)));
            } catch {
            }
          }
        const root = n.path.join(this.base, "incidents");
        if (n.fs.existsSync(root))
          for (const d of n.fs.readdirSync(root).sort()) {
            const dir = n.path.join(root, d);
            const info = JSON.parse(n.fs.readFileSync(n.path.join(dir, "info.json"), "utf8"));
            const item = { ...info, file: name(info.file), events: (info.events ?? []).map(clean) };
            if (opts.content) for (const f of n.fs.readdirSync(dir).filter((x) => x.endsWith(".md"))) item[f] = n.fs.readFileSync(n.path.join(dir, f), "utf8");
            incidents.push(item);
          }
      }
      const out = n.path.join(this.base, "exports");
      n.fs.mkdirSync(out, { recursive: true });
      const p = n.path.join(out, `gogoga-diagnostics-${stamp2(Date.now())}.json`);
      n.fs.writeFileSync(p, JSON.stringify({ generated: (/* @__PURE__ */ new Date()).toISOString(), options: opts, config: this.config(), env: this.env(), events, logs, incidents }, null, 1));
      return p;
    } catch {
      return null;
    }
  }
  /** 清空记录和事故（开关设置留着） */
  clear() {
    const n = this.n;
    this.ring = [];
    this.queue = [];
    this.recent.clear();
    if (!n || !this.base || !n.fs.existsSync(this.base)) return;
    try {
      for (const f of n.fs.readdirSync(this.base)) if (f !== "config.json") n.fs.rmSync(n.path.join(this.base, f), { recursive: true, force: true });
    } catch {
    }
  }
};

// src/core/diag-host.ts
var zh2 = () => (0, import_obsidian11.getLanguage)().toLowerCase().startsWith("zh");
var L = (c, e) => zh2() ? c : e;
var REASON = {
  empty: ["\u53D8\u6210\u4E86\u7A7A\u7684", "became empty"],
  shrink: ["\u4E00\u6B21\u5C11\u4E86\u4E09\u6210\u4EE5\u4E0A", "lost over 30% at once"],
  damage: ["\u7591\u4F3C\u88AB\u62FC\u574F\uFF08\u6807\u7B7E\u4E0D\u914D\u5BF9\u3001\u884C\u88AB\u62FC\u5728\u4E00\u8D77\uFF09", "looks garbled (unpaired tags, lines spliced together)"],
  conflict: ["\u548C\u5916\u90E8\u7684\u6539\u52A8\u51B2\u7A81", "conflicted with an outside change"]
};
var pluginsOf = (app) => app.plugins;
function peerDiags(app, self) {
  const out = [];
  for (const id of ["gogoga-mindmap", "gogoga-table"]) {
    const d = pluginsOf(app).plugins[id]?.diag;
    if (d && d !== self) out.push(d);
  }
  return out;
}
function createDiag(app, plugin, src) {
  if (!import_obsidian11.Platform.isDesktopApp) return null;
  const basePath = app.vault.adapter.basePath ?? app.vault.getName();
  const key = `${app.vault.getName().replace(/[^\p{L}\p{N}_-]+/gu, "_").slice(0, 40)}-${hashText(basePath).slice(0, 6)}`;
  const env = () => {
    const ps = pluginsOf(app);
    let installer;
    try {
      const req = window.require;
      const v = req?.("electron")?.ipcRenderer?.sendSync("version");
      installer = typeof v === "string" ? v : void 0;
    } catch {
      installer = void 0;
    }
    const sync = app.internalPlugins?.getPluginById?.("sync");
    return {
      plugin: src,
      version: plugin.manifest.version,
      obsidian: import_obsidian11.apiVersion,
      installer,
      platform: window.process?.platform,
      obsidianSync: !!sync?.enabled,
      plugins: [...ps?.enabledPlugins ?? []].sort().map((id) => `${id}@${ps.manifests[id]?.version ?? "?"}`)
    };
  };
  let diag = null;
  const shown2 = /* @__PURE__ */ new Map();
  diag = new Diag(src, key, env, (inc, before) => {
    const loud = inc.reason === "damage" || inc.reason === "conflict" || inc.origin === "external" && (inc.reason === "empty" || inc.reason === "shrink");
    if (!loud || !diag?.config().notify) return;
    const last = shown2.get(inc.file) ?? 0;
    if (Date.now() - last < 6e4) return;
    shown2.set(inc.file, Date.now());
    incidentNotice(app, plugin, inc, before, diag);
  });
  const mine = (stack) => !!stack && stack.includes(`plugin:${plugin.manifest.id}`);
  plugin.registerDomEvent(window, "error", (ev) => {
    const err = ev.error;
    if (mine(err?.stack)) diag?.log("error", { message: String(ev.message).slice(0, 300), stack: err?.stack?.slice(0, 1500) });
  });
  plugin.registerDomEvent(window, "unhandledrejection", (ev) => {
    const err = ev.reason;
    if (mine(err?.stack)) diag?.log("error", { message: String(err?.message ?? ev.reason).slice(0, 300), stack: err?.stack?.slice(0, 1500), rejection: true });
  });
  diag.log("session", env());
  plugin.register(() => {
    diag?.log("unload", { version: plugin.manifest.version });
    diag?.flush();
  });
  return diag;
}
function incidentNotice(app, plugin, inc, before, diag) {
  const name = inc.file.split("/").pop() ?? inc.file;
  let notice = null;
  const frag = createFragment((f) => {
    f.createDiv({ text: L(`\u300C${name}\u300D\u7684\u5185\u5BB9${REASON[inc.reason]?.[0] ?? inc.reason}\u3002\u5DF2\u5728\u672C\u673A\u4FDD\u5B58\u4E00\u4EFD\u53D8\u5316\u524D\u7684\u526F\u672C\u3002`, `"${name}" ${REASON[inc.reason]?.[1] ?? inc.reason}. A copy from before the change was saved on this computer.`) });
    f.createDiv({
      cls: "gg-diag-notice-hint",
      text: L("\u5982\u679C\u662F\u4F60\u81EA\u5DF1\u6216\u522B\u7684\u63D2\u4EF6\u6539\u7684\uFF0C\u53EF\u4EE5\u5FFD\u7565\u3002", "If you or another plugin made this change, you can ignore this.")
    });
    const row = f.createDiv({ cls: "gg-diag-notice-actions" });
    if (diag.config().saveContent) {
      const b = row.createEl("button", { text: L("\u6062\u590D\u4E3A\u65B0\u7B14\u8BB0", "Restore as a new note") });
      b.addEventListener("click", () => void restoreAsNote(app, inc.file, before));
    }
    const o = row.createEl("button", { text: L("\u6253\u5F00\u8BCA\u65AD\u6587\u4EF6\u5939", "Open diagnostics folder") });
    o.addEventListener("click", () => openFolder(inc.dir));
    const mute = row.createEl("button", { text: L("\u4E0D\u518D\u63D0\u793A", "Don't show again") });
    mute.addEventListener("click", (ev) => {
      ev.stopPropagation();
      diag.setConfig({ notify: false });
      notice?.hide();
      new import_obsidian11.Notice(L("\u4EE5\u540E\u4E0D\u518D\u5F39\u51FA\u8FD9\u7C7B\u63D0\u793A\uFF0C\u526F\u672C\u7167\u6837\u4FDD\u5B58\u3002\u53EF\u4EE5\u5728\u8BBE\u7F6E\u7684\u300C\u8BCA\u65AD\u300D\u91CC\u91CD\u65B0\u6253\u5F00\u3002", "These notices won't show again; copies are still saved. You can turn them back on under Diagnostics in settings."), 8e3);
    });
    const set = row.createEl("button", { text: L("\u8BCA\u65AD\u8BBE\u7F6E", "Diagnostics settings") });
    set.addEventListener("click", (ev) => {
      ev.stopPropagation();
      notice?.hide();
      openDiagSettings(app, plugin);
    });
  });
  notice = new import_obsidian11.Notice(frag, 0);
}
function openDiagSettings(app, plugin) {
  const setting = app.setting;
  if (!setting) return;
  setting.open();
  setting.openTabById(plugin.manifest.id);
  const want = L("\u8BB0\u5F55\u5F02\u5E38\u65F6\u7684\u8BCA\u65AD\u4FE1\u606F", "Keep diagnostics when a note goes wrong");
  const group2 = L("\u8BCA\u65AD", "Diagnostics");
  const named = (name) => [...activeDocument.querySelectorAll(".modal.mod-settings .setting-item-name")].find((e) => e.offsetParent && e.textContent?.trim() === name);
  let tries = 0;
  let entered = false;
  const find = () => {
    const el = named(want);
    if (el) {
      el.closest(".setting-item")?.scrollIntoView({ block: "start" });
      return;
    }
    const entry = entered ? null : named(group2)?.closest(".setting-item");
    if (entry && !entry.classList.contains("setting-item-heading")) {
      entered = true;
      entry.click();
    }
    if (++tries < 30) window.setTimeout(find, 60);
  };
  window.setTimeout(find, 60);
}
async function restoreAsNote(app, path, text) {
  const dot = path.lastIndexOf(".");
  const stem = dot > 0 ? path.slice(0, dot) : path;
  const ext = dot > 0 ? path.slice(dot) : ".md";
  const d = /* @__PURE__ */ new Date();
  const p = (x) => String(x).padStart(2, "0");
  let target = `${stem} (${L("\u6062\u590D", "restored")} ${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())})${ext}`;
  for (let i = 2; app.vault.getAbstractFileByPath(target); i++) target = target.replace(/( \d+)?\)(\.[^.]+)$/, ` ${i})$2`);
  const f = await app.vault.create(target, text);
  await app.workspace.getLeaf("tab").openFile(f);
}
function openFolder(dir) {
  if (!dir) return;
  try {
    const req = window.require;
    const electron = req?.("electron");
    void electron?.shell?.openPath(dir);
  } catch {
    new import_obsidian11.Notice(dir);
  }
}
function watchMarkdown(app, plugin, diag, enabled) {
  const last = /* @__PURE__ */ new Map();
  const openPaths = () => {
    const s = /* @__PURE__ */ new Set();
    for (const l of app.workspace.getLeavesOfType("markdown")) {
      const f = l.view.file;
      if (f) s.add(f.path);
    }
    return s;
  };
  const inScope = (p) => watchesNote(app.metadataCache.getCache(p)?.frontmatter, diag.detailed());
  const refresh = () => {
    if (!enabled() || !diag.on) {
      last.clear();
      return;
    }
    const open = openPaths();
    for (const p of [...last.keys()]) if (!open.has(p) || !inScope(p)) last.delete(p);
    for (const p of open) {
      if (last.has(p) || !inScope(p)) continue;
      const f = app.vault.getAbstractFileByPath(p);
      if (!(f instanceof import_obsidian11.TFile)) continue;
      last.set(p, "");
      void app.vault.read(f).then((text) => {
        if (last.get(p) === "") last.set(p, text);
      });
    }
  };
  plugin.registerEvent(app.workspace.on("layout-change", refresh));
  plugin.registerEvent(app.workspace.on("file-open", refresh));
  plugin.registerEvent(
    app.metadataCache.on("changed", (f) => {
      if (!last.has(f.path) && openPaths().has(f.path)) refresh();
    })
  );
  app.workspace.onLayoutReady(refresh);
  plugin.registerEvent(
    app.vault.on("rename", (f, old) => {
      const t2 = last.get(old);
      if (t2 === void 0) return;
      last.delete(old);
      last.set(f.path, t2);
    })
  );
  plugin.registerEvent(
    app.vault.on("modify", (f) => {
      if (!(f instanceof import_obsidian11.TFile) || !enabled() || !diag.on) return;
      const path = f.path;
      if (!inScope(path)) {
        last.delete(path);
        return;
      }
      if (!last.has(path)) {
        if (openPaths().has(path)) void app.vault.read(f).then((now) => last.set(path, now));
        return;
      }
      const editorValues = [];
      for (const l of app.workspace.getLeavesOfType("markdown")) {
        const v = l.view;
        if (v.file?.path === path && v.editor) editorValues.push(v.editor.getValue());
      }
      void app.vault.read(f).then((now) => {
        const prev = last.get(path) ?? null;
        last.set(path, now);
        if (prev === now) return;
        diag.change(path, prev === "" ? null : prev, now, originOf(app, diag, path, now, editorValues));
      });
    })
  );
}
function originOf(app, diag, path, text, editorValues) {
  const h = hashText(text);
  for (const d of [diag, ...peerDiags(app, diag)]) {
    const ev = d.events().reverse().find((e) => e.ev === "change" && e.file === path && e.h === h && (e.origin === "mindmap" || e.origin === "table"));
    if (ev) return ev.origin;
  }
  return editorValues.includes(text) ? "editor" : "external";
}
var ExportModal = class extends import_obsidian11.Modal {
  constructor(app, diag) {
    super(app);
    this.diag = diag;
    this.content = true;
    this.hide = false;
  }
  onOpen() {
    this.setTitle(L("\u5BFC\u51FA\u8BCA\u65AD\u5305", "Export diagnostics"));
    this.contentEl.createEl("p", {
      text: L(
        "\u628A\u672C\u673A\u8BB0\u4E0B\u7684\u8BCA\u65AD\u4FE1\u606F\u5408\u6210\u4E00\u4E2A\u6587\u4EF6\uFF08\u5728\u8BCA\u65AD\u6587\u4EF6\u5939\u7684 exports \u91CC\uFF09\uFF0C\u53D1\u7ED9\u5F00\u53D1\u8005\u6392\u67E5\u3002\u91CC\u9762\u6709\u63D2\u4EF6\u7248\u672C\u3001\u542F\u7528\u7684\u63D2\u4EF6\u5217\u8868\u3001\u8BFB\u5199\u4E8B\u4EF6\uFF0C\u4EE5\u53CA\u51FA\u8FC7\u5F02\u5E38\u7684\u7B14\u8BB0\u526F\u672C\u3002\u53D1\u9001\u524D\u53EF\u4EE5\u81EA\u5DF1\u6253\u5F00\u770B\u3002",
        "Bundles the diagnostics saved on this computer into one file (in the exports folder) to send to the developer. It contains plugin versions, the list of enabled plugins, read/write events and copies of notes that had a problem. You can open it to check before sending."
      )
    });
    new import_obsidian11.Setting(this.contentEl).setName(L("\u5305\u542B\u7B14\u8BB0\u5185\u5BB9", "Include note content")).setDesc(L("\u51FA\u8FC7\u5F02\u5E38\u7684\u7B14\u8BB0\uFF0C\u53D8\u5316\u524D\u540E\u7684\u5168\u6587\u3002\u4E0D\u5E26\u7684\u8BDD\u53EA\u6709\u957F\u5EA6\u548C\u6458\u8981\uFF0C\u80FD\u770B\u51FA\u662F\u8C01\u6539\u7684\uFF0C\u4F46\u6CA1\u6CD5\u91CD\u653E\u3002", "Full text of affected notes before and after. Without it only lengths and hashes are included: enough to see who changed what, not to replay it.")).addToggle((t2) => t2.setValue(this.content).onChange((v) => this.content = v));
    new import_obsidian11.Setting(this.contentEl).setName(L("\u9690\u85CF\u6587\u4EF6\u540D", "Hide file names")).setDesc(L("\u7B14\u8BB0\u8DEF\u5F84\u6362\u6210\u4E00\u4E32\u6458\u8981\u3002", "Replace note paths with hashes.")).addToggle((t2) => t2.setValue(this.hide).onChange((v) => this.hide = v));
    new import_obsidian11.Setting(this.contentEl).addButton(
      (b) => b.setButtonText(L("\u5BFC\u51FA\u5E76\u6253\u5F00\u6587\u4EF6\u5939", "Export and open folder")).setCta().onClick(() => {
        const others = peerDiags(this.app, this.diag).flatMap((d) => d.events());
        const p = this.diag.exportBundle({ content: this.content, hideNames: this.hide }, others);
        this.close();
        if (!p) {
          new import_obsidian11.Notice(L("\u5BFC\u51FA\u5931\u8D25", "Export failed"));
          return;
        }
        new import_obsidian11.Notice(L(`\u5DF2\u5BFC\u51FA\uFF1A${p}`, `Exported: ${p}`), 8e3);
        openFolder(p.replace(/[\\/][^\\/]+$/, ""));
      })
    );
  }
  onClose() {
    this.contentEl.empty();
  }
};
function diagSettingDefinitions(app, diag) {
  if (!diag) return [];
  return diagRows(app, diag).map((r) => ({ name: r.name, desc: r.desc, render: (s) => r.render(s) }));
}
function renderDiagSettings(app, diag, el) {
  if (!diag) return;
  for (const r of diagRows(app, diag)) r.render(new import_obsidian11.Setting(el).setName(r.name).setDesc(r.desc));
}
function diagRows(app, diag) {
  const day = 24 * 3600 * 1e3;
  const untilText = () => {
    const u = diag.config().detailedUntil;
    return u > Date.now() ? L(`\u5F00\u7740\uFF0C${new Date(u).toLocaleDateString()} \u81EA\u52A8\u5173\u95ED`, `On until ${new Date(u).toLocaleDateString()}`) : "";
  };
  return [
    {
      name: L("\u8BB0\u5F55\u5F02\u5E38\u65F6\u7684\u8BCA\u65AD\u4FE1\u606F", "Keep diagnostics when a note goes wrong"),
      desc: L(
        "\u53EA\u770B\u8111\u56FE\u7B14\u8BB0\uFF08\u5E26 mindmap: true \u7684\uFF09\uFF0C\u5728\u5185\u5B58\u91CC\u8BB0\u4E0B\u6700\u8FD1\u7684\u8BFB\u5199\u4E8B\u4EF6\uFF08\u4E0D\u542B\u7B14\u8BB0\u5185\u5BB9\uFF09\u3002\u8111\u56FE\u7B14\u8BB0\u7A81\u7136\u53D8\u7A7A\u3001\u88AB\u5927\u91CF\u5220\u51CF\u6216\u7591\u4F3C\u88AB\u62FC\u574F\u65F6\uFF0C\u81EA\u52A8\u5728\u672C\u673A\u4FDD\u5B58\u53D8\u5316\u524D\u540E\u7684\u526F\u672C\u548C\u8FD9\u4E9B\u4E8B\u4EF6\uFF0C\u65B9\u4FBF\u6062\u590D\u548C\u6392\u67E5\u3002\u5176\u4ED6\u7B14\u8BB0\u4E0D\u8BFB\u4E5F\u4E0D\u8BB0\u3002\u53EA\u5B58\u5728\u672C\u673A Obsidian \u7684\u5E94\u7528\u6570\u636E\u76EE\u5F55\u91CC\uFF0C\u4E0D\u5728\u5E93\u91CC\uFF0C\u4E0D\u4F1A\u4E0A\u4F20\uFF0C\u4E5F\u4E0D\u4F1A\u88AB git\u3001\u7F51\u76D8\u540C\u6B65\u3002",
        "Watches mind map notes only (with mindmap: true) and keeps their recent read/write events in memory (no note content). If a mind map note suddenly becomes empty, loses a large part or looks garbled, a copy from before and after plus those events is saved on this computer, so you can recover it and we can find the cause. Other notes are not read or recorded. Stored only in Obsidian's app data folder outside your vault: never uploaded and not touched by git or cloud sync."
      ),
      render: (s) => {
        s.addToggle(
          (t2) => t2.setValue(diag.config().blackbox).onChange((v) => {
            diag.setConfig({ blackbox: v });
          })
        );
      }
    },
    {
      name: L("\u8BE6\u7EC6\u8BCA\u65AD", "Detailed diagnostics"),
      desc: L(
        `\u628A\u6240\u6709\u8BFB\u5199\u4E8B\u4EF6\u6301\u7EED\u5199\u8FDB\u672C\u673A\u7684\u8BB0\u5F55\u6587\u4EF6\uFF0C\u8303\u56F4\u4E5F\u653E\u5230\u6240\u6709\u6253\u5F00\u7740\u7684\u7B14\u8BB0\uFF08\u4E0D\u53EA\u662F\u8111\u56FE\u7B14\u8BB0\uFF09\u3002\u6392\u67E5\u95EE\u9898\u65F6\u6309\u5F00\u53D1\u8005\u7684\u8981\u6C42\u6253\u5F00\uFF0C${DETAILED_DAYS} \u5929\u540E\u81EA\u52A8\u5173\u95ED\u3002`,
        `Writes every read/write event to a log file on this computer, and covers every open note, not just mind map notes. Turn on when the developer asks; it turns itself off after ${DETAILED_DAYS} days.`
      ),
      render: (s) => {
        const info = s.descEl.createDiv({ text: untilText() });
        s.addToggle(
          (t2) => t2.setValue(diag.detailed()).onChange((v) => {
            diag.setConfig({ detailedUntil: v ? Date.now() + DETAILED_DAYS * day : 0, ...v ? { blackbox: true } : {} });
            info.setText(untilText());
          })
        );
      }
    },
    {
      name: L("\u7B14\u8BB0\u51FA\u5F02\u5E38\u65F6\u5F39\u51FA\u63D0\u793A", "Show a notice when a note goes wrong"),
      desc: L("\u5173\u6389\u540E\u7167\u6837\u5728\u672C\u673A\u4FDD\u5B58\u526F\u672C\uFF0C\u53EA\u662F\u4E0D\u5F39\u51FA\u63D0\u793A\u3002", "When off, copies are still saved; you just won't see a notice."),
      render: (s) => {
        s.addToggle(
          (t2) => t2.setValue(diag.config().notify).onChange((v) => {
            diag.setConfig({ notify: v });
          })
        );
      }
    },
    {
      name: L("\u526F\u672C\u91CC\u4FDD\u5B58\u7B14\u8BB0\u5168\u6587", "Save note text in copies"),
      desc: L("\u5173\u6389\u540E\u53EA\u8BB0\u957F\u5EA6\u548C\u6458\u8981\uFF0C\u9690\u79C1\u66F4\u597D\uFF0C\u4F46\u51FA\u4E8B\u540E\u6CA1\u6CD5\u7528\u526F\u672C\u6062\u590D\u3002", "Off: only lengths and hashes are kept. More private, but the copies can't be used to recover a note."),
      render: (s) => {
        s.addToggle(
          (t2) => t2.setValue(diag.config().saveContent).onChange((v) => {
            diag.setConfig({ saveContent: v });
          })
        );
      }
    },
    {
      name: L("\u8BCA\u65AD\u8BB0\u5F55", "Diagnostics"),
      desc: "",
      render: (s) => {
        const show = () => {
          const st = diag.stats();
          s.setDesc(L(`\u5DF2\u4FDD\u5B58 ${st.incidents} \u4EFD\u5F02\u5E38\u526F\u672C\uFF0C\u6700\u8FD1 ${st.events} \u6761\u4E8B\u4EF6\uFF0C\u5360\u7528 ${(st.bytes / 1024).toFixed(0)} KB\u3002`, `${st.incidents} saved copies, ${st.events} recent events, ${(st.bytes / 1024).toFixed(0)} KB used.`));
        };
        show();
        s.addButton((b) => b.setButtonText(L("\u6253\u5F00\u6587\u4EF6\u5939", "Open folder")).onClick(() => openFolder(diag.base)));
        s.addButton((b) => b.setButtonText(L("\u5BFC\u51FA\u8BCA\u65AD\u5305", "Export")).onClick(() => new ExportModal(app, diag).open()));
        s.addButton((b) => {
          b.buttonEl.addClass("mod-warning");
          b.setButtonText(L("\u6E05\u7A7A", "Clear")).onClick(() => {
            diag.clear();
            show();
          });
        });
      }
    }
  ];
}

// src/core/whatsnew.ts
var import_obsidian12 = require("obsidian");

// src/core/whatsnew-core.ts
function cmpVersion(a, b) {
  const pa = a.split(".").map((x) => Number.parseInt(x, 10) || 0);
  const pb = b.split(".").map((x) => Number.parseInt(x, 10) || 0);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const d = (pa[i] ?? 0) - (pb[i] ?? 0);
    if (d) return d;
  }
  return 0;
}
function pendingNotes(all, last, current, fresh) {
  if (last === current) return [];
  if (last === void 0) return fresh ? [] : all.filter((n) => n.version === current);
  if (cmpVersion(current, last) <= 0) return [];
  return all.filter((n) => cmpVersion(n.version, last) > 0 && cmpVersion(n.version, current) <= 0);
}
function highlights(notes, lang2) {
  if (!notes.length) return "";
  if (notes.length > 1) return lang2 === "zh" ? `\u5305\u542B ${notes.length} \u4E2A\u7248\u672C\u7684\u66F4\u65B0` : `${notes.length} versions of changes`;
  const body = lang2 === "zh" ? notes[0].zh : notes[0].en;
  const groups = /* @__PURE__ */ new Map();
  let cur = "";
  for (const line of body.split("\n")) {
    const h = /^###\s+(.+?)\s*$/.exec(line);
    if (h) {
      cur = h[1];
      groups.set(cur, []);
    } else if (cur && /^- /.test(line)) groups.get(cur).push(line.slice(2));
  }
  const order = lang2 === "zh" ? ["\u65B0\u589E", "\u6539\u8FDB", "\u4FEE\u590D"] : ["Added", "Changed", "Fixed"];
  const label = order.find((k) => groups.get(k)?.length);
  if (!label) return "";
  const max = lang2 === "zh" ? 14 : 30;
  const leads = groups.get(label).slice(0, 3).map((item) => {
    const cut = lang2 === "zh" ? item.indexOf("\uFF1A") : item.search(/:\s/);
    let lead = (cut > 0 ? item.slice(0, cut) : item).replace(/（[^）]*）|\([^)]*\)/g, "").replace(/\*\*/g, "").trim();
    if (lead.length > max) lead = lead.slice(0, max - 1).trimEnd() + "\u2026";
    return lead;
  }).filter(Boolean);
  return lang2 === "zh" ? `${label}\uFF1A${leads.join("\u3001")}` : `${label}: ${leads.join(", ")}`;
}

// src/core/whatsnew.ts
var zh3 = () => (0, import_obsidian12.getLanguage)().toLowerCase().startsWith("zh");
var L2 = (c, e) => zh3() ? c : e;
var WhatsNewModal = class extends import_obsidian12.Modal {
  constructor(plugin, opts, notes) {
    super(plugin.app);
    this.opts = opts;
    this.notes = notes;
    this.comp = new import_obsidian12.Component();
  }
  onOpen() {
    this.comp.load();
    this.modalEl.addClass("gg-whatsnew-modal");
    this.setTitle(L2(`${this.opts.name} \u66F4\u65B0\u5185\u5BB9`, `What's new in ${this.opts.name}`));
    const body = this.contentEl.createDiv({ cls: "gg-whatsnew" });
    for (const n of this.notes) {
      const sec = body.createDiv({ cls: "gg-whatsnew-version" });
      sec.createEl("h2", { text: n.version }).createSpan({ cls: "gg-whatsnew-date", text: n.date });
      const md = sec.createDiv({ cls: "gg-whatsnew-body markdown-rendered" });
      void import_obsidian12.MarkdownRenderer.render(this.app, zh3() ? n.zh : n.en, md, "", this.comp);
    }
    const foot = this.contentEl.createDiv({ cls: "gg-whatsnew-foot" });
    const link = foot.createEl("a", { text: L2("\u5B8C\u6574\u66F4\u65B0\u65E5\u5FD7", "Full changelog"), href: zh3() ? this.opts.changelogUrl.zh : this.opts.changelogUrl.en });
    link.setAttr("target", "_blank");
    const fund = this.fundingUrl();
    const support = this.contentEl.createDiv({ cls: "gg-whatsnew-support" });
    if (fund) {
      support.createDiv({
        cls: "gg-whatsnew-support-text",
        text: L2(`gogoga \u7CFB\u5217\u5168\u90E8\u514D\u8D39\u5F00\u6E90\u3002\u5982\u679C ${this.opts.name} \u5E2E\u5230\u4E86\u4F60\uFF0C\u6B22\u8FCE\u652F\u6301\u4E00\u4E0B\u3002`, `gogoga is free and open source. If ${this.opts.name} helps you, consider supporting its development.`)
      });
    }
    const row = support.createDiv({ cls: "gg-whatsnew-support-actions" });
    if (fund) {
      const btn = row.createEl("button", { cls: "gg-whatsnew-fund" });
      (0, import_obsidian12.setIcon)(btn.createSpan({ cls: "gg-whatsnew-fund-icon" }), "coffee");
      btn.createSpan({ text: L2("\u8BF7\u6211\u559D\u676F\u5496\u5561", "Buy me a coffee") });
      btn.addEventListener("click", () => window.open(fund));
    }
    const ok = row.createEl("button", { cls: "mod-cta", text: L2("\u597D\u7684", "Got it") });
    ok.addEventListener("click", () => this.close());
  }
  fundingUrl() {
    const f = this.opts.manifest.fundingUrl;
    if (typeof f === "string") return f || void 0;
    return f ? Object.values(f)[0] : void 0;
  }
  onClose() {
    this.comp.unload();
    this.contentEl.empty();
  }
};
function initWhatsNew(plugin, opts) {
  const current = plugin.manifest.version;
  plugin.addCommand({
    id: "show-whats-new",
    name: L2("\u67E5\u770B\u66F4\u65B0\u5185\u5BB9", "Show what's new"),
    callback: () => new WhatsNewModal(plugin, { ...opts, manifest: plugin.manifest }, opts.notes.slice(0, 5)).open()
  });
  plugin.app.workspace.onLayoutReady(() => {
    const timer = window.setTimeout(() => void run(), 3e3);
    plugin.register(() => window.clearTimeout(timer));
  });
  const run = async () => {
    const last = opts.lastSeen();
    if (last === current) return;
    const notes = pendingNotes(opts.notes, last, current, opts.fresh);
    await opts.setLastSeen(current);
    if (!notes.length || !opts.enabled()) return;
    showUpdateNotice(plugin, opts, current, notes);
  };
}
var NOTICE_MS = 2e4;
function showUpdateNotice(plugin, opts, version, notes) {
  let notice = null;
  const frag = createFragment((f) => {
    const head = f.createDiv({ cls: "gg-update-notice-head" });
    (0, import_obsidian12.setIcon)(head.createSpan({ cls: "gg-update-notice-icon" }), opts.icon);
    head.createSpan({ cls: "gg-update-notice-name", text: opts.name });
    head.createSpan({ cls: "gg-update-notice-version", text: version });
    const line = highlights(notes, zh3() ? "zh" : "en");
    f.createDiv({ cls: "gg-update-notice-text", text: line || L2(`\u5DF2\u66F4\u65B0\u5230 ${version}`, `Updated to ${version}`) });
    const row = f.createDiv({ cls: "gg-update-notice-actions" });
    const open = row.createEl("button", { cls: "mod-cta", text: L2("\u67E5\u770B\u66F4\u65B0\u5185\u5BB9", "What's new") });
    open.addEventListener("click", (ev) => {
      ev.stopPropagation();
      notice?.hide();
      new WhatsNewModal(plugin, { ...opts, manifest: plugin.manifest }, notes).open();
    });
    const close = row.createEl("button", { text: L2("\u5173\u95ED", "Close") });
    close.addEventListener("click", (ev) => {
      ev.stopPropagation();
      notice?.hide();
    });
  });
  notice = new import_obsidian12.Notice(frag, 0);
  const el = notice.containerEl;
  el.addClass("gg-update-notice");
  let timer = window.setTimeout(() => notice?.hide(), NOTICE_MS);
  el.addEventListener("mouseenter", () => window.clearTimeout(timer));
  el.addEventListener("mouseleave", () => {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => notice?.hide(), NOTICE_MS / 2);
  });
  plugin.register(() => window.clearTimeout(timer));
}

// src/whatsnew-data.ts
var WHATS_NEW = [
  {
    "version": "0.68.0",
    "date": "2026-12-28",
    "zh": "### \u6539\u8FDB\n- \u8868\u6CE8\u5B57\u53F7\u73B0\u5728\u8DDF\u968F\u5BF9\u5E94\u8868\u683C\u7684\u57FA\u7840\u5B57\u53F7\uFF08\u4E3B\u9898\u8868\u683C\u5B57\u53F7 \xD7 \u6574\u8868\u6587\u5B57\u5927\u5C0F\u6216\u5168\u5C40\u9ED8\u8BA4\u6587\u5B57\u5927\u5C0F\uFF09\u6309 87.5% \u7B49\u6BD4\u7F29\u653E\uFF0C\u5728\u5B9E\u65F6\u9884\u89C8\u3001\u9605\u8BFB\u89C6\u56FE\u548C\u5BFC\u51FA PDF \u4E2D\u59CB\u7EC8\u5C0F\u4E8E\u8868\u683C\u57FA\u7840\u6587\u5B57\uFF0C\u4E14\u4E0D\u53D7\u5355\u4E2A\u5355\u5143\u683C\u5B57\u53F7\u5F71\u54CD\uFF1B\u4FEE\u6539\u6574\u8868\u6216\u5168\u5C40\u6587\u5B57\u5927\u5C0F\u65F6\uFF0C\u591A\u884C\u8868\u6CE8\uFF08\u5982\u300C\u6CE8:\u300D\u300CNote:\u300D\uFF09\u7684\u60AC\u6302\u7F29\u8FDB\u4E5F\u4F1A\u6309\u65B0\u5B57\u53F7\u81EA\u52A8\u91CD\u65B0\u5BF9\u9F50\u3002",
    "en": "### Improved\n- Table note font size now scales with the table's base text size (table theme size \xD7 whole-table text size or global default text size) at 87.5%, keeping notes strictly smaller than table text across Live Preview, Reading view, and PDF export without being affected by per-cell text sizes. Multi-line hanging indents (for notes starting with `\u6CE8:` / `Note:`) also re-measure cleanly when the text size changes."
  },
  {
    "version": "0.67.2",
    "date": "2026-12-28",
    "zh": "### \u4FEE\u590D\n- \u4FEE\u590D\u8868\u683C\u5355\u5143\u683C\u4E0E\u5361\u7247\u89C6\u56FE\u4E2D\u70B9\u51FB\u7F3A\u5C11 `href` \u7684\u7B2C\u4E09\u65B9\u63D2\u4EF6\u5185\u90E8\u94FE\u63A5\uFF08\u4F8B\u5982 Tasks \u63D2\u4EF6\u7684\u4EFB\u52A1\u6765\u6E90\u94FE\u63A5\uFF09\u65F6\uFF0C\u70B9\u51FB\u4E8B\u4EF6\u88AB\u8BEF\u62E6\u622A\u5E76\u62C9\u56DE\u5F53\u524D\u7B14\u8BB0\u5BFC\u81F4\u65E0\u6CD5\u8DF3\u8F6C\u7684\u95EE\u9898\uFF1B\u6B63\u5E38\u53CC\u94FE\u548C\u9875\u5185\u951A\u70B9\u4ECD\u7167\u5E38\u6253\u5F00\u3002",
    "en": "### Fixed\n- Fixed an issue where clicking plugin-rendered internal links without an `href` (such as Tasks backlinks) inside table cells or card view was intercepted and redirected back to the current note instead of navigating; regular wikilinks and in-note anchors continue to open as expected."
  },
  {
    "version": "0.67.1",
    "date": "2026-12-28",
    "zh": "### \u4FEE\u590D\n- \u4FEE\u590D\u5728 Obsidian 1.16 \u53CA\u4EE5\u4E0A\u7248\u672C\u4E2D\u5168\u5C4F\u67E5\u770B\u8868\u683C\u65F6\uFF0C\u9876\u90E8\u6807\u9898\u680F\u4E0E\u5173\u95ED\u6309\u94AE\u53EF\u80FD\u88AB\u5B98\u65B9\u754C\u9762\u906E\u6321\u7684\u95EE\u9898\uFF1A\u624B\u673A\u7AEF\u6253\u5F00\u5168\u5C4F\u8868\u683C\u65F6\u81EA\u52A8\u9690\u85CF\u539F\u751F\u9876\u90E8\u548C\u5E95\u90E8\u680F\u3001\u6536\u8D77\u8F93\u5165\u6CD5\u4E0E\u7F16\u8F91\u5DE5\u5177\u680F\u5E76\u7981\u6B62\u8BEF\u89E6\u4FA7\u680F\u6ED1\u52A8\uFF0C\u5168\u5C4F\u9876\u680F\u4E0E\u5361\u7247\u4E5F\u4F1A\u81EA\u52A8\u907F\u5F00\u72B6\u6001\u680F\u3001\u5218\u6D77\u5B89\u5168\u533A\u4E0E\u7A97\u53E3\u60AC\u6D6E\u63A7\u4EF6\u3002",
    "en": "### Fixed\n- Fixed an issue where fullscreen tables could be covered by Obsidian 1.16+ UI: mobile native top and bottom bars now hide automatically, active editors blur to dismiss the soft keyboard and toolbar, sidebar edge-swipe gestures are suppressed, and the fullscreen header and close button stay clear of status bars, screen cutouts, and window overlay controls."
  },
  {
    "version": "0.67.0",
    "date": "2026-12-28",
    "zh": "### \u6539\u8FDB\n- \u652F\u6301 4 \u884C\u53CA\u66F4\u591A\u8868\u5934\uFF1A\u6574\u8868\u83DC\u5355\u7684\u300C\u8868\u5934\u884C\u6570\u300D\u73B0\u63D0\u4F9B `0`\uFF5E`5`\uFF08\u8D85\u8FC7 5 \u884C\u65F6\u989D\u5916\u663E\u793A\u5F53\u524D\u884C\u6570\uFF09\uFF0C\u6CE8\u91CA\u652F\u6301 `0` \u6216 \u2265 2 \u7684\u4EFB\u610F\u6574\u6570\uFF08\u81F3\u5C11\u7559\u4E00\u884C\u6570\u636E\uFF09\u3002\u5728 5 \u884C\u8868\u5934\u5185\u7EE7\u7EED\u63D2\u884C\u65F6\uFF0C\u8868\u5934\u884C\u6570\u548C\u5408\u5E76\u533A\u57DF\u80FD\u6B63\u5E38\u4FDD\u5B58\u5E76\u56DE\u8BFB\uFF0C\u4E0D\u518D\u9000\u56DE 1 \u884C\u3002",
    "en": "### Improved\n- Support 4 or more header rows: the **Header rows** row in the table menu now offers `0`\u2013`5` (and shows the current count when a table has more than 5), and comments accept any integer `head >= 2` (or `0` for no header) while leaving at least one data row. Inserting rows inside a 5-row header now preserves the header count and merges cleanly instead of reverting to 1 on reload."
  },
  {
    "version": "0.66.0",
    "date": "2026-12-27",
    "zh": "### \u65B0\u589E\n- \u652F\u6301\u9009\u4E2D\u8FDE\u7EED\u591A\u884C\u540E\u6574\u4F53\u4E0A\u4E0B\u62D6\u52A8\u8C03\u6574\u987A\u5E8F\uFF08#41\uFF09\uFF1A\u9009\u4E2D\u591A\u884C\u6570\u636E\u884C\u540E\uFF0C\u6309\u4F4F\u4EFB\u610F\u9009\u4E2D\u884C\u7684\u884C\u624B\u67C4\u5373\u53EF\u6574\u4F53\u62D6\u52A8\uFF08\u684C\u9762\u7AEF\u4E0E\u89E6\u5C4F\u5747\u53EF\u7528\uFF09\uFF0C\u5355\u5143\u683C\u6837\u5F0F\u3001\u884C\u9AD8\u4E0E\u5757\u5185\u5408\u5E76\u5355\u5143\u683C\u968F\u884C\u79FB\u52A8\uFF0C\u653E\u4E0B\u540E\u4FDD\u7559\u591A\u884C\u9009\u533A\uFF0C\u4E14\u652F\u6301\u5355\u6B21\u64A4\u9500\u4E0E\u91CD\u505A\u3002\n\n### \u4FEE\u590D\n- \u4FEE\u6B63\u591A\u884C\u8868\u5934\u548C\u5408\u8BA1\u884C\u7684\u62D6\u52A8\u8FB9\u754C\uFF0C\u8868\u5934\u548C\u5408\u8BA1\u884C\u4E0D\u518D\u88AB\u8BEF\u62D6\u6216\u8D8A\u754C\u62D6\u5165\uFF1B\u5F53\u8868\u683C\u5904\u4E8E\u641C\u7D22\u7B5B\u9009\u72B6\u6001\uFF0C\u6216\u79FB\u52A8\u4F1A\u62C6\u5F00\u8DE8\u754C\u5408\u5E76\u5355\u5143\u683C\u65F6\uFF0C\u4F1A\u963B\u6B62\u79FB\u52A8\u5E76\u63D0\u793A\u539F\u56E0\uFF0C\u62D6\u8FC7\u5176\u4ED6\u7EB5\u5411\u5408\u5E76\u5355\u5143\u683C\u65F6\u4F1A\u81EA\u52A8\u5438\u9644\u5230\u5408\u5E76\u533A\u57DF\u5916\u6CBF\u3002",
    "en": "### Added\n- Move multiple selected rows together (#41): after selecting consecutive data rows, drag the row handle of any selected row up or down to reorder the whole block at once (works with mouse and touch). Cell styles, row heights, and merged cells inside the selection move with their rows, the multi-row selection stays intact after dropping, and the whole move can be undone or redone in one step.\n\n### Fixed\n- Fixed row-drag boundaries for tables with multi-row headers or a total row so header and total rows cannot be dragged or crossed, and protected active row search and vertical merges that cross the selection boundary with a notice (dropping over other vertical merges snaps cleanly to their outer edge)."
  },
  {
    "version": "0.65.0",
    "date": "2026-12-27",
    "zh": "### \u65B0\u589E\n- \u8BBE\u7F6E\u9875\u65B0\u589E\u300C\u663E\u793A\u53F3\u4E0A\u89D2\u300E\u5168\u5C4F\u67E5\u770B\u300F\u6309\u94AE\u300D\u5F00\u5173\uFF08\u9ED8\u8BA4\u5F00\u542F\uFF0C#42\uFF09\uFF1A\u5173\u6389\u540E\u4E0D\u518D\u5728\u8868\u683C\u53F3\u4E0A\u89D2\u663E\u793A\u300C\u5168\u5C4F\u67E5\u770B\u300D\u6309\u94AE\uFF08\u684C\u9762\u7AEF\u548C\u624B\u673A\u7AEF\u5747\u751F\u6548\uFF09\uFF0C\u4ECD\u53EF\u4ECE\u8868\u683C\u5DE6\u4E0A\u89D2\u83DC\u5355\u9876\u90E8\u7684\u300C\u5168\u5C4F\u67E5\u770B\u300D\u6253\u5F00\u3002\u53EA\u6539\u663E\u793A\uFF0C\u4E0D\u5F80\u7B14\u8BB0\u5199\u5165\u4EFB\u4F55\u5185\u5BB9\u3002\n\n### \u4FEE\u590D\n- \u4FEE\u590D\u516C\u5F0F\u5217\u548C\u6C47\u603B\u884C\u5355\u5143\u683C\u65E0\u6CD5\u4FDD\u7559\u5916\u5C42\u884C\u5185\u683C\u5F0F\uFF08\u5982 `Ctrl/\u2318B` \u52A0\u7C97\uFF0C#43\uFF09\u7684\u95EE\u9898\u3002\n- \u517C\u5BB9\u65B0\u7248 Obsidian\uFF081.16+\uFF09\uFF0C\u4FEE\u590D\u8868\u683C\u5185\u6267\u884C\u300C\u63D2\u5165\u811A\u6CE8\u300D\u672A\u88AB\u63A5\u7BA1\u5BFC\u81F4\u811A\u6CE8\u63D2\u5230\u8868\u683C\u5916\u6B63\u6587\u7684\u95EE\u9898\u3002",
    "en": "### Added\n- Added a **Show top-right full-screen button** setting (on by default, #42): turn it off to hide the top-right full-screen button on tables (on both desktop and mobile) while keeping **View full screen** in the top-left table menu. Display only \u2014 nothing is written to your notes.\n\n### Fixed\n- Formula columns and total row cells now preserve outer inline formatting (such as bold via `Ctrl/\u2318B`, #43).\n- Adapted to newer Obsidian versions (1.16+) so running **Insert footnote** inside a table inserts the footnote in the cell instead of outside the table in the note body."
  },
  {
    "version": "0.64.3",
    "date": "2026-12-24",
    "zh": "### \u4FEE\u590D\n- \u4FEE\u590D\u6587\u6863\u53EA\u6709\u4E00\u5F20\u8D85\u5C4F\u8868\u683C\u4E14\u4F4D\u4E8E\u9996\u884C\u65F6\uFF0C\u6253\u5F00\u6216\u91CD\u65B0\u6253\u5F00\u7B14\u8BB0\u89C6\u53E3\u4F1A\u76F4\u63A5\u8DF3\u5230\u8868\u683C\u4E2D\u540E\u90E8\u800C\u975E\u505C\u5728\u9876\u90E8\u6807\u9898\u4F4D\u7F6E\u7684\u95EE\u9898\uFF1B\u957F\u8868\u548C\u5BBD\u8868\u6253\u5F00\u65F6\u5747\u505C\u7559\u5728\u6807\u9898\u4E0E\u8868\u683C\u9876\u90E8\uFF0C\u4E0D\u518D\u51FA\u73B0\u7AD6\u5411\u8BEF\u8DF3\u6216\u6A2A\u5411\u8BEF\u53F3\u6EDA\u3002",
    "en": "### Fixed\n- Fixed an issue where opening or reopening a note that starts on the first line with a single table taller than the viewport jumped straight to the lower part of the table instead of staying at the note title. Both tall and wide tables now open cleanly at the top without unwanted vertical or horizontal scrolling."
  },
  {
    "version": "0.64.2",
    "date": "2026-12-24",
    "zh": "### \u4FEE\u590D\n- \u4FEE\u590D\u624B\u673A\u7AEF\u5F00\u542F\u3010\u754C\u9762\u3011\u2192\u3010\u60AC\u6D6E\u5BFC\u822A\u3011\uFF08\u4EE5\u53CA\u56FA\u5B9A\u9876\u680F\u81EA\u52A8\u9690\u85CF\u540E\u6062\u590D\u663E\u793A\uFF09\u65F6\uFF0C\u5BBD\u8868\u4E0E\u7A84\u8868\u7684\u8868\u5934\u5438\u9876\u4E0E\u9876\u90E8\u5BFC\u822A\u6309\u94AE\u91CD\u53E0\u7684\u95EE\u9898\uFF0C\u517C\u5BB9\u5B9E\u65F6\u9884\u89C8\u4E0E\u9605\u8BFB\u89C6\u56FE\u3002\n- \u4FEE\u590D\u5728 Obsidian 1.16 \u53CA\u4EE5\u4E0A\u7248\u672C\u4E2D\u770B\u5927\u56FE\u65F6\uFF0C\u6309\u94AE\u53EF\u80FD\u88AB\u5B98\u65B9\u754C\u9762\u906E\u6321\u7684\u95EE\u9898\uFF1A\u624B\u673A\u7AEF\u5F00\u542F\u539F\u751F\u754C\u9762\u65F6\u81EA\u52A8\u9690\u85CF\u9876\u90E8\u548C\u5E95\u90E8\u539F\u751F\u680F\uFF0CWindows/Linux \u4E0B\u5173\u95ED\u548C\u65CB\u8F6C\u6309\u94AE\u4F1A\u81EA\u52A8\u907F\u5F00\u6807\u9898\u680F\u4E0E\u7A97\u53E3\u63A7\u5236\u6309\u94AE\uFF0C\u5E76\u4FEE\u6B63\u6807\u9898\u680F\u504F\u79FB\u4E0B\u7684\u7F29\u653E\u5B9A\u4F4D\u3002",
    "en": "### Fixed\n- Fixed an issue where sticky table headers overlapped the top navigation buttons on mobile when floating navigation (or auto-hide fixed navigation) was enabled, for both wide and narrow tables in Live Preview and Reading view.\n- Fixed an issue where image viewer buttons could be covered by Obsidian 1.16+ UI: native top and bottom bars now hide automatically on mobile when native interface is enabled, close and rotate buttons clear the titlebar and window controls on Windows and Linux, and zoom/double-click positioning stays aligned when offset below the titlebar."
  },
  {
    "version": "0.64.1",
    "date": "2026-12-23",
    "zh": "### \u4FEE\u590D\n- \u4FEE\u590D\u624B\u673A\u7AEF\u5BBD\u8868\u683C\u4E0A\u4E0B\u6EDA\u52A8\u65F6\u8868\u5934\u5438\u9876\u53EF\u80FD\u5931\u6548\u6216\u88AB\u72B6\u6001\u680F\u906E\u6321\u7684\u95EE\u9898\uFF1B\u6A2A\u5411\u51BB\u7ED3\u5217\u3001\u5B9E\u65F6\u9884\u89C8\u4E0E\u9605\u8BFB\u89C6\u56FE\u5747\u4FDD\u6301\u6B63\u5E38\u3002",
    "en": "### Fixed\n- Fixed an issue where sticky table headers on wide tables could fail to stick or sit behind the status bar when scrolling vertically on mobile, while keeping frozen columns working in both Live Preview and Reading view."
  },
  {
    "version": "0.64.0",
    "date": "2026-12-23",
    "zh": "### \u65B0\u589E\n- \u652F\u6301\u5BFC\u51FA\u8868\u683C\u4E3A CSV \u6587\u4EF6\uFF1A\u5728\u6574\u8868\u83DC\u5355\u70B9\u300C\u5BFC\u51FA\u4E3A CSV\u300D\uFF0C\u6216\u4ECE\u547D\u4EE4\u9762\u677F\u6267\u884C\u300C\u5BFC\u51FA\u5F53\u524D\u8868\u683C\u4E3A CSV\u300D\uFF0C\u4F1A\u5728\u7B14\u8BB0\u540C\u76EE\u5F55\u4FDD\u5B58\u5E26 UTF-8 BOM \u7684 `.csv` \u6587\u4EF6\uFF08\u91CD\u540D\u81EA\u52A8\u9012\u589E\uFF0C\u684C\u9762\u7AEF\u548C\u624B\u673A\u7AEF\u90FD\u53EF\u7528\uFF09\u3002\u4FDD\u7559\u5168\u90E8\u884C\u5217\u4EE5\u53CA\u5408\u5E76\u3001\u516C\u5F0F\u548C\u5408\u8BA1\u7684\u663E\u793A\u503C\uFF0C\u52A0\u5BC6\u683C\u5B50\u7EDF\u4E00\u5BFC\u51FA\u4E3A `\u2022\u2022\u2022\u2022\u2022\u2022`\uFF0C\u4E0D\u4F1A\u6CC4\u9732\u660E\u6587\u3002\n- \u8BBE\u7F6E\u9875\u65B0\u589E\u300C\u8868\u5934\u5438\u9876\u300D\uFF08\u9ED8\u8BA4\u5F00\u542F\uFF09\u548C\u300C\u9ED8\u8BA4\u51BB\u7ED3\u7B2C\u4E00\u5217\u300D\uFF08\u9ED8\u8BA4\u5173\u95ED\uFF09\u4E24\u4E2A\u7EAF\u663E\u793A\u5F00\u5173\uFF0C\u4E0D\u5F80\u7B14\u8BB0\u5199\u5165\u4EFB\u4F55\u6807\u8BB0\uFF1B\u5355\u5F20\u8868\u663E\u5F0F\u8BBE\u7F6E\u8FC7\u51BB\u7ED3\u5217\u65F6\uFF0C\u4EE5\u8BE5\u8868\u4E3A\u51C6\u3002\n\n### \u6539\u8FDB\n- \u5728\u624B\u673A\u548C\u5E73\u677F\u4E0A\uFF0C\u957F\u6309\u5355\u5143\u683C\u91CC\u7684\u94FE\u63A5\u53EF\u6253\u5F00\u5355\u5143\u683C\u83DC\u5355\uFF08\u9876\u90E8\u63D0\u4F9B\u300C\u7F16\u8F91\u5355\u5143\u683C\u300D\uFF09\uFF0C\u4E5F\u53EF\u4EE5\u6309\u4F4F\u7EE7\u7EED\u62D6\u52A8\u6846\u9009\u591A\u4E2A\u683C\u5B50\uFF0C\u4E0D\u518D\u8BEF\u89E6\u8DF3\u8F6C\u6216\u5F39\u51FA\u7CFB\u7EDF\u94FE\u63A5\u83DC\u5355\uFF1B\u8F7B\u70B9\u94FE\u63A5\u4ECD\u7167\u5E38\u6253\u5F00\u3002\n\n### \u4FEE\u590D\n- \u4FEE\u590D\u89E6\u5C4F\u4E0A\u8F7B\u70B9\u5217\u624B\u67C4\u6216\u884C\u624B\u67C4\u6253\u5F00\u83DC\u5355\u65F6\uFF0C\u540C\u4E00\u6B21\u70B9\u51FB\u53EF\u80FD\u8BEF\u89E6\u53D1\u83DC\u5355\u547D\u4EE4\u7684\u95EE\u9898\uFF0C\u5E76\u8BA9\u83DC\u5355\u907F\u5F00\u624B\u67C4\u4F4D\u7F6E\u5F39\u51FA\u3002\n- \u4FEE\u590D\u624B\u52A8\u8C03\u8FC7\u884C\u9AD8\u7684\u8868\u683C\uFF08\u5305\u62EC\u591A\u56FE\u8868\u683C\u548C\u7B2C 1 \u5217\uFF09\u62D6\u52A8\u5217\u5BBD\u8FB9\u7EBF\u65F6\u65E0\u6CD5\u6B63\u5E38\u7F29\u7A84\u7684\u95EE\u9898\uFF1B\u56FE\u7247\u4ECD\u968F\u884C\u9AD8\u548C\u5217\u5BBD\u7B49\u6BD4\u7F29\u5C0F\uFF0C\u672A\u8C03\u5217\u5BBD\u65F6\u7EE7\u7EED\u4FDD\u6301\u81EA\u52A8\u5217\u5BBD\uFF0C\u4E14\u4E0E\u9605\u8BFB\u89C6\u56FE\u4E00\u81F4\u3002",
    "en": "### Added\n- Export tables to CSV: choose **Export as CSV** from the table menu or run **Export table as CSV** from the command palette to save a UTF-8 BOM `.csv` file next to the note (numbered automatically if the name already exists; works on desktop and mobile). All rows and columns are exported with displayed values for merged, formula and total cells, while encrypted cells are exported as `\u2022\u2022\u2022\u2022\u2022\u2022` without exposing plaintext.\n- Added **Sticky table header** (on by default) and **Freeze first column by default** (off by default) display settings. Nothing is written to your notes, and per-table freeze settings take priority.\n\n### Improved\n- On phones and tablets, long-pressing a link in a cell now opens the cell menu (with **Edit cell** at the top) and lets you drag to select multiple cells, without opening the link or the system link menu. A short tap still opens the link as before.\n\n### Fixed\n- Tapping a column or row handle on touch screens no longer triggers a command in the newly opened menu during the same tap, and the menu opens clear of the handle.\n- Fixed an issue where dragging column borders could not narrow columns in tables with manually resized rows (including tables with multiple images and the first column). Images still scale down proportionally, automatic widths stay intact until resized, and Live Preview matches Reading view."
  }
];

// src/obsidian/presets.ts
var import_obsidian13 = require("obsidian");
var PresetModal = class extends import_obsidian13.Modal {
  constructor(app, initial, save) {
    super(app);
    this.save = save;
    this.presets = cleanPresets(initial);
  }
  onOpen() {
    this.titleEl.setText(t("presetTitle"));
    this.modalEl.addClass("ggt-preset-modal");
    this.draw();
  }
  onClose() {
    this.contentEl.empty();
  }
  commit(redraw = true) {
    this.save(this.presets.map((p) => ({ match: p.match, text: p.text, opts: p.opts.map((o) => ({ ...o })) })));
    if (redraw) this.draw();
  }
  iconButton(parent, icon, label, run, cls = "") {
    const b = parent.createEl("button", { cls: `clickable-icon ggt-preset-icon ${cls}`.trim(), attr: { type: "button", "aria-label": label } });
    (0, import_obsidian13.setIcon)(b, icon);
    b.addEventListener("click", run);
    return b;
  }
  draw() {
    const { contentEl } = this;
    const focused = contentEl.querySelector("input.ggt-preset-add-input:focus")?.dataset.i;
    contentEl.empty();
    contentEl.createDiv({ cls: "ggt-preset-intro", text: t("presetIntro") });
    if (!this.presets.length) contentEl.createDiv({ cls: "ggt-preset-empty", text: t("presetEmpty") });
    this.presets.forEach((p, i) => {
      const card = contentEl.createDiv({ cls: "ggt-preset" });
      const head = card.createDiv({ cls: "ggt-preset-head" });
      const mode = head.createEl("select", { cls: "dropdown ggt-preset-mode" });
      for (const m of ["eq", "has"]) mode.createEl("option", { value: m, text: t(m === "eq" ? "presetEq" : "presetHas") });
      mode.value = p.match;
      mode.addEventListener("change", () => {
        p.match = mode.value === "has" ? "has" : "eq";
        this.commit(false);
      });
      const text = head.createEl("input", { cls: "ggt-preset-text", attr: { type: "text", placeholder: t("presetTextPlaceholder"), spellcheck: "false" } });
      text.value = p.text;
      text.addEventListener("change", () => {
        p.text = text.value.trim();
        this.commit(false);
      });
      this.iconButton(head, "trash-2", t("presetDelete"), () => {
        this.presets.splice(i, 1);
        this.commit();
      });
      const list = card.createDiv({ cls: "ggt-preset-opts" });
      p.opts.forEach((o, k) => {
        const row = list.createDiv({ cls: "ggt-preset-opt" });
        const color = row.createEl("select", { cls: "dropdown ggt-preset-color", attr: { "aria-label": t("optColor") } });
        for (const c of CELL_COLORS) color.createEl("option", { value: c, text: t(c) });
        color.value = o.color;
        color.dataset.c = o.color;
        color.addEventListener("change", () => {
          o.color = color.value;
          color.dataset.c = o.color;
          this.commit(false);
        });
        const name = row.createEl("input", { cls: "ggt-preset-name", attr: { type: "text", spellcheck: "false" } });
        name.value = o.v;
        name.dataset.c = o.color;
        name.addEventListener("change", () => {
          const v = cleanOptionName(name.value);
          if (!v || p.opts.some((x, j) => j !== k && x.v === v)) {
            name.value = o.v;
            return;
          }
          o.v = v;
          name.value = v;
          this.commit(false);
        });
        const up = this.iconButton(row, "arrow-up", t("presetUp"), () => {
          [p.opts[k - 1], p.opts[k]] = [p.opts[k], p.opts[k - 1]];
          this.commit();
        });
        up.disabled = k === 0;
        const down = this.iconButton(row, "arrow-down", t("presetDown"), () => {
          [p.opts[k + 1], p.opts[k]] = [p.opts[k], p.opts[k + 1]];
          this.commit();
        });
        down.disabled = k === p.opts.length - 1;
        this.iconButton(row, "x", t("optDelete"), () => {
          p.opts.splice(k, 1);
          this.commit();
        });
      });
      const add = card.createDiv({ cls: "ggt-preset-add" });
      const input = add.createEl("input", { cls: "ggt-preset-add-input", attr: { type: "text", placeholder: t("optAddPlaceholder"), spellcheck: "false" } });
      input.dataset.i = String(i);
      const addOpt = () => {
        const v = cleanOptionName(input.value);
        if (!v || p.opts.some((x) => x.v === v)) return;
        const used = new Set(p.opts.map((x) => x.color));
        p.opts.push({ v, color: OPT_COLORS.find((x) => !used.has(x)) ?? OPT_COLORS[p.opts.length % OPT_COLORS.length] });
        input.value = "";
        this.commit();
      };
      input.addEventListener("keydown", (ev) => {
        if (ev.isComposing || ev.key !== "Enter") return;
        ev.preventDefault();
        addOpt();
      });
      add.createEl("button", { text: t("optAddBtn"), attr: { type: "button" } }).addEventListener("click", addOpt);
      if (focused === String(i)) input.focus();
    });
    const foot = contentEl.createDiv({ cls: "ggt-preset-foot" });
    const b = foot.createEl("button", { cls: "mod-cta", text: t("presetAdd"), attr: { type: "button" } });
    b.addEventListener("click", () => {
      this.presets.push({ match: "eq", text: "", opts: [] });
      this.commit();
      contentEl.querySelectorAll("input.ggt-preset-text").item(this.presets.length - 1)?.focus();
    });
  }
};

// src/main.ts
var TablePlugin = class extends import_obsidian14.Plugin {
  constructor() {
    super(...arguments);
    this.settings = { ...DEFAULT_SETTINGS };
    /** 诊断记录（只在电脑端，见 core/diag.ts）；手机上为 null。gogoga Mind Map 会来看它在不在 */
    this.diag = null;
    /** 注册给编辑器的扩展：关掉接管时清空，再 updateOptions，Obsidian 会整个重建（原生表格也回来） */
    this.extensions = [];
    this.livePreview = null;
    this.factory = null;
    this.unloaded = false;
    this.persistTimer = null;
  }
  /** 加密列的主密码会话：gogoga Mind Map 的节点表格也用这一个（两边共用主密码、一起锁定） */
  get secrets() {
    return this.factory?.secrets ?? null;
  }
  /** 按设置里的默认值（文字大小、对齐、样式……）给一张表格套样式：gogoga Mind Map 查看备注时画的表格也调这个，和编辑备注时（这里画的）一样 */
  styleTable(root) {
    this.factory?.style(root);
  }
  /** 状态列、多选列的选项预设（#31）：gogoga Mind Map 的节点表格也读这里 */
  get optionPresets() {
    return cleanPresets(this.settings.optionPresets);
  }
  /** 把一组选项存成预设（「编辑选项」面板里的「存为预设」；脑图的节点表格也用） */
  saveOptionPreset(preset) {
    this.settings.optionPresets = [...this.optionPresets, preset];
    void this.saveData(this.settings);
  }
  /** 设置页「状态列预设」的编辑窗口 */
  openPresets() {
    new PresetModal(this.app, this.optionPresets, (presets) => {
      this.settings.optionPresets = presets;
      void this.saveData(this.settings);
    }).open();
  }
  /** 更改主密码（命令和设置页共用） */
  changeMasterPassword() {
    if (this.factory) void changeMasterPassword(this.app, this.factory.secrets, !!this.settings.secretKeychain);
  }
  /** 忘了主密码，重新设置（命令和设置页共用） */
  forgetMasterPassword() {
    if (this.factory) void forgetMasterPassword(this.app, this.factory.secrets, !!this.settings.secretKeychain);
  }
  /** 导出当前表格为 CSV：优先当前选中/最近选中的表格编辑器，其次光标所在表格或单表笔记 */
  runExportCsv(checking) {
    const active = activeTableEditor();
    if (active?.canExportCsv()) {
      if (!checking) active.runCommand("export-csv");
      return true;
    }
    const view = this.app.workspace.getActiveViewOfType(import_obsidian14.MarkdownView);
    if (!view) return false;
    const sourceMode = view.getMode() === "source";
    const text = sourceMode ? view.editor.getValue() : view.data;
    const lines = text.split("\n");
    const blocks = findTables(lines, { quotes: true });
    if (sourceMode) {
      const line = view.editor.getCursor().line;
      const at = blocks.find((b) => b.start <= line && line < b.stop);
      const table = at ? blockTable(lines, at) : null;
      if (table) {
        if (!checking) void saveCsvFile(this.app, view.file?.path ?? "", tableToCSV(table, true));
        return true;
      }
    }
    const recent = recentTableEditor(view.containerEl);
    if (recent) {
      if (!checking) recent.runCommand("export-csv");
      return true;
    }
    if (blocks.length === 1) {
      const table = blockTable(lines, blocks[0]);
      if (table) {
        if (!checking) void saveCsvFile(this.app, view.file?.path ?? "", tableToCSV(table, true));
        return true;
      }
    }
    return false;
  }
  async onload() {
    setLanguage((0, import_obsidian14.getLanguage)());
    this.diag = createDiag(this.app, this, "table");
    diagRef.diag = this.diag;
    this.register(() => diagRef.diag = null);
    if (this.diag) watchMarkdown(this.app, this, this.diag, () => true);
    const saved = await this.loadData();
    this.settings = { ...DEFAULT_SETTINGS, ...saved };
    const legacyAdd = saved?.addButtons;
    if (legacyAdd !== void 0) {
      if (legacyAdd === false) Object.assign(this.settings, { addTop: false, addBottom: false, addLeft: false, addRight: false });
      delete this.settings.addButtons;
      await this.saveData(this.settings);
    }
    if (this.settings.preset === "zebra") {
      this.settings.preset = "default";
      this.settings.zebra = true;
      await this.saveData(this.settings);
    }
    this.registerDomEvent(activeDocument, "click", footnoteBackref, { capture: true });
    this.registerEvent(this.app.workspace.on("window-open", (_w, win) => {
      this.registerDomEvent(win.document, "click", footnoteBackref, { capture: true });
      this.styleHiddenColMarks(win.document);
    }));
    initWhatsNew(this, {
      name: "gogoga Table",
      icon: "table",
      notes: WHATS_NEW,
      changelogUrl: {
        zh: "https://github.com/JackWeiGogoga/gogoga-table/blob/main/CHANGELOG.zh-CN.md",
        en: "https://github.com/JackWeiGogoga/gogoga-table/blob/main/CHANGELOG.md"
      },
      enabled: () => this.settings.whatsNew,
      lastSeen: () => this.settings.lastSeenVersion,
      setLastSeen: async (v) => {
        this.settings.lastSeenVersion = v;
        await this.saveData(this.settings);
      },
      // 之前没存过设置 = 新装：只记版本不弹
      fresh: saved == null
    });
    const factory = makeFactory(this.app, () => this.settings, () => {
      if (this.persistTimer !== null) window.clearTimeout(this.persistTimer);
      this.persistTimer = window.setTimeout(() => {
        this.persistTimer = null;
        void this.saveData(this.settings);
      }, 1e3);
    });
    this.factory = factory;
    this.livePreview = livePreviewTables(factory);
    if (this.settings.enabled) this.extensions.push(this.livePreview);
    this.registerEditorExtension(this.extensions);
    this.registerMarkdownPostProcessor(readingProcessor(this.app, factory));
    this.addSettingTab(new TableSettingTab(this.app, this));
    this.addCommand({
      id: "insert-table",
      name: t("cmd_insertTable"),
      icon: "table",
      editorCallback: (editor) => openTableGrid(this.app, (lines) => insertTableText(editor, lines))
    });
    registerInsertTableMenu(this);
    this.addCommand({
      id: "text-to-table",
      name: t("cmd_textToTable"),
      editorCheckCallback: (checking, editor) => {
        const table = textToTable(editor.getSelection());
        if (!table) return false;
        if (!checking) editor.replaceSelection(serializeTable(table).join("\n"));
        return true;
      }
    });
    this.registerEvent(
      this.app.workspace.on("editor-paste", (evt, editor, info) => {
        if (evt.defaultPrevented || !this.settings.enabled || !evt.clipboardData) return;
        const source = pastedSource(evt.clipboardData);
        const clip = source ? null : pastedGrid(evt.clipboardData, activeDocument);
        if (!(source ?? clip) || !canPlaceTableAt(editor)) return;
        evt.preventDefault();
        if (source) return insertTableAtSelection(editor, source);
        if (!clip) return;
        if (!clip.images.length) return insertTableAtSelection(editor, serializeTable(clipToTable(clip)));
        const sourcePath = info.file?.path ?? "";
        void (async () => {
          const links = [];
          for (const src of clip.images) {
            const file = await imageSrcToFile(src, localUrl);
            links.push(file && sourcePath ? await saveClipImage(this.app, file, sourcePath) : null);
          }
          insertTableAtSelection(editor, serializeTable(clipToTable({ ...clip, grid: fillImages(clip.grid, clip.images, links) })));
        })();
      })
    );
    this.addCommand({
      id: "lock-encrypted",
      name: t("encLock"),
      icon: "lock",
      checkCallback: (checking) => {
        if (!factory.secrets.unlocked) return false;
        if (!checking) factory.secrets.lock();
        return true;
      }
    });
    this.addCommand({
      id: "change-master-password",
      name: t("encRekey"),
      icon: "key-round",
      callback: () => this.changeMasterPassword()
    });
    this.addCommand({
      id: "forget-master-password",
      name: t("encForget"),
      icon: "key-square",
      checkCallback: (checking) => {
        if (!this.settings.secretCheck) return false;
        if (!checking) this.forgetMasterPassword();
        return true;
      }
    });
    for (const id of TABLE_COMMANDS) {
      if (id === "export-csv") continue;
      this.addCommand({
        id,
        name: t(`cmd_${id.replace(/-/g, "_")}`),
        checkCallback: (checking) => {
          const ed = activeTableEditor();
          if (!ed) return false;
          if (!checking) ed.runCommand(id);
          return true;
        }
      });
    }
    this.addCommand({
      id: "export-csv",
      name: t("cmd_export_csv"),
      icon: "download",
      checkCallback: (checking) => this.runExportCsv(checking)
    });
    this.registerEvent(this.app.workspace.on("css-change", () => {
      if (!this.settings.enabled || this.unloaded) return;
      this.app.workspace.iterateAllLeaves((leaf) => {
        if (!(leaf.view instanceof import_obsidian14.MarkdownView)) return;
        leaf.view.containerEl.querySelectorAll(".cm-content, .markdown-preview-sizer").forEach((scope) => queueAlign(scope));
      });
    }));
    this.app.workspace.onLayoutReady(() => {
      this.register(patchInsertFootnote(this.app));
      this.refresh();
      const timer = window.setTimeout(() => {
        if (!getComputedStyle(document.body).getPropertyValue("--ggt-styles-loaded").trim()) new import_obsidian14.Notice(t("stylesMissing").replace("{dir}", this.manifest.dir ?? ""), 0);
      }, 3e3);
      this.register(() => window.clearTimeout(timer));
    });
  }
  onunload() {
    this.unloaded = true;
    this.factory?.secrets.lock();
    window.setTimeout(() => this.refresh(), 0);
  }
  async saveSettings() {
    await this.saveData(this.settings);
    this.refresh();
  }
  styleHiddenColMarks(doc) {
    doc.body.toggleClass("ggt-no-hidden-col-marks", this.settings.enabled && !this.settings.showHiddenColMarks && !this.unloaded);
  }
  /** 设置改了：打开着的笔记重新画一遍表格（阅读视图只重画正在显示的，藏着的重画会变成空白） */
  refresh() {
    this.extensions.length = 0;
    if (this.settings.enabled && this.livePreview) this.extensions.push(this.livePreview);
    this.app.workspace.updateOptions();
    const capCenter = this.settings.enabled && this.settings.capAlign === "center" && !this.unloaded;
    document.body.toggleClass("ggt-cap-title-center", capCenter);
    this.styleHiddenColMarks(this.app.workspace.containerEl.ownerDocument);
    this.app.workspace.iterateAllLeaves((leaf) => {
      leaf.view.containerEl.doc.body.toggleClass("ggt-cap-title-center", capCenter);
      this.styleHiddenColMarks(leaf.view.containerEl.doc);
      if (!(leaf.view instanceof import_obsidian14.MarkdownView)) return;
      leaf.view.containerEl.querySelectorAll(".ggt").forEach((root) => this.factory?.style(root));
      if (leaf.view.getMode() === "preview") leaf.view.previewMode.rerender(true);
    });
  }
};
var ADD_EDGES = ["addTop", "addBottom", "addLeft", "addRight"];
function settingSpecs(hasKeychain) {
  const zh4 = (0, import_obsidian14.getLanguage)().startsWith("zh");
  return [
    {
      key: "enabled",
      name: zh4 ? "\u63A5\u7BA1 Markdown \u8868\u683C" : "Enhance Markdown tables",
      desc: zh4 ? "\u5173\u6389\u540E\u5B8C\u5168\u6062\u590D Obsidian \u539F\u751F\u8868\u683C\uFF1B\u6587\u4EF6\u91CC\u7684\u6CE8\u91CA\u7559\u7740\uFF0C\u4E0D\u5F71\u54CD\u663E\u793A\u3002" : "Turn off to go back to Obsidian's own tables. Comments already in your notes stay and do no harm.",
      type: "toggle"
    },
    {
      key: "preset",
      name: zh4 ? "\u6837\u5F0F" : "Style",
      desc: zh4 ? "\u7F51\u683C\uFF1A\u6A2A\u7AD6\u7EBF\u90FD\u6709\u3002\u6781\u7B80\uFF1A\u53EA\u6709\u6A2A\u7EBF\u3002\u4E09\u7EBF\u8868\uFF1A\u9876\u7EBF\u3001\u8868\u5934\u4E0B\u7684\u7EBF\u3001\u5E95\u7EBF\u3002\u65E0\u8FB9\u6846\uFF1A\u4E00\u6761\u7EBF\u90FD\u6CA1\u6709\uFF0C\u9002\u5408\u591A\u680F\u6392\u7248\uFF0C\u7F16\u8F91\u65F6\u9F20\u6807\u79FB\u4E0A\u53BB\u663E\u793A\u6DE1\u6DE1\u7684\u865A\u7EBF\u3002\u4E3B\u9898\uFF1A\u8868\u5934\u5E95\u8272\u3001\u6587\u5B57\u989C\u8272\u3001\u8868\u5934\u4E0B\u7684\u7EBF\u548C\u8FB9\u6846\u7528\u4E3B\u9898\uFF08\u6216 CSS \u7247\u6BB5\u3001Style Settings\uFF09\u7ED9 Obsidian \u8868\u683C\u8BBE\u7684\u6837\u5F0F\u3002\u5355\u5F20\u8868\u53EF\u4EE5\u5728\u8868\u683C\u5DE6\u4E0A\u89D2\u83DC\u5355\u91CC\u53E6\u9009\u3002" : "Grid: lines between all cells. Minimal: horizontal lines only. 3-line: top rule, a rule under the header, bottom rule. None: no lines at all, handy for side-by-side columns; faint dashed lines show while you hover to edit. Theme: the header background, text color and lines come from what your theme (or a CSS snippet, or Style Settings) sets for Obsidian tables. Pick a different one for a single table from its table menu.",
      type: "dropdown",
      options: zh4 ? { default: "\u7F51\u683C", minimal: "\u6781\u7B80", academic: "\u4E09\u7EBF\u8868", borderless: "\u65E0\u8FB9\u6846", theme: "\u4E3B\u9898" } : { default: "Grid", minimal: "Minimal", academic: "3-line", borderless: "None", theme: "Theme" }
    },
    {
      key: "zebra",
      name: zh4 ? "\u6591\u9A6C\u7EB9" : "Zebra stripes",
      desc: zh4 ? "\u9694\u884C\u6362\u4E00\u79CD\u6DE1\u5E95\u8272\uFF0C\u54EA\u79CD\u6837\u5F0F\u90FD\u80FD\u52A0\u3002\u5355\u5F20\u8868\u53EF\u4EE5\u5728\u8868\u683C\u5DE6\u4E0A\u89D2\u83DC\u5355\u91CC\u53E6\u5916\u5F00\u5173\u3002" : "Shade every other row, on top of any style. Turn it on or off for a single table from its table menu.",
      type: "toggle"
    },
    {
      key: "cellPadX",
      name: zh4 ? "\u683C\u5B50\u5DE6\u53F3\u5185\u8FB9\u8DDD" : "Cell side padding",
      desc: zh4 ? "\u683C\u5B50\u91CC\u6587\u5B57\u79BB\u5DE6\u53F3\u8FB9\u6846\u591A\u8FDC\u3002\u5ACC\u683C\u5B50\u4E24\u8FB9\u7A7A\u5F97\u591A\u53EF\u4EE5\u8C03\u5C0F\uFF1B\u884C\u8DDD\u9009\u300C\u7D27\u51D1\u300D\u7684\u8868\u683C\u6700\u591A 8\u3002" : "How far text sits from a cell's left and right borders. Lower it if cells feel too roomy; Compact tables use at most 8.",
      type: "dropdown",
      options: zh4 ? { "4": "4\uFF08\u5F88\u7A84\uFF09", "6": "6", "8": "8", "10": "10\uFF08\u9ED8\u8BA4\uFF09" } : { "4": "4 (tight)", "6": "6", "8": "8", "10": "10 (default)" }
    },
    {
      key: "density",
      name: zh4 ? "\u884C\u8DDD" : "Row spacing",
      type: "dropdown",
      options: zh4 ? { comfortable: "\u8212\u9002", compact: "\u7D27\u51D1" } : { comfortable: "Comfortable", compact: "Compact" }
    },
    {
      key: "fontSize",
      name: zh4 ? "\u6587\u5B57\u5927\u5C0F" : "Text size",
      desc: zh4 ? "\u8868\u683C\u9ED8\u8BA4\u7684\u6587\u5B57\u5927\u5C0F\u3002\u5728\u8868\u683C\u5DE6\u4E0A\u89D2\u83DC\u5355\u91CC\u5355\u72EC\u8BBE\u8FC7\u300C\u6574\u8868\u6587\u5B57\u5927\u5C0F\u300D\u7684\u8868\u683C\u4E0D\u53D7\u5F71\u54CD\u3002\u53EA\u6539\u663E\u793A\uFF0C\u4E0D\u5F80\u7B14\u8BB0\u91CC\u5199\u4E1C\u897F\u3002" : "Default text size for tables. Tables with their own Table text size (set from the table menu) keep it. Display only \u2014 nothing is written to your notes.",
      type: "dropdown",
      options: zh4 ? { "0.75": "\u5F88\u5C0F", "0.85": "\u5C0F", "1": "\u6B63\u5E38", "1.15": "\u5927", "1.3": "\u5F88\u5927" } : { "0.75": "Smallest", "0.85": "Small", "1": "Normal", "1.15": "Large", "1.3": "Largest" }
    },
    {
      key: "align",
      name: zh4 ? "\u5BF9\u9F50\u65B9\u5F0F" : "Alignment",
      desc: zh4 ? "\u6CA1\u8BBE\u8FC7\u5BF9\u9F50\u7684\u5217\u9ED8\u8BA4\u600E\u4E48\u5BF9\u9F50\u3002\u5355\u72EC\u8BBE\u8FC7\u5BF9\u9F50\u7684\u5217\u4E0D\u53D7\u5F71\u54CD\u3002\u53EA\u6539\u663E\u793A\uFF0C\u4E0D\u5F80\u7B14\u8BB0\u91CC\u5199\u4E1C\u897F\uFF1B\u6CA1\u88C5\u63D2\u4EF6\u65F6\u8FD9\u4E9B\u5217\u8FD8\u662F\u5DE6\u5BF9\u9F50\u3002" : "How columns without their own alignment are aligned. Columns you've aligned keep their alignment. Display only \u2014 nothing is written to your notes, so without the plugin these columns are left-aligned.",
      type: "dropdown",
      options: zh4 ? { left: "\u5DE6\u5BF9\u9F50", center: "\u5C45\u4E2D", right: "\u53F3\u5BF9\u9F50" } : { left: "Left", center: "Center", right: "Right" }
    },
    {
      key: "headBold",
      name: zh4 ? "\u8868\u5934\u6587\u5B57\u52A0\u7C97" : "Bold header text",
      desc: zh4 ? "\u8868\u5934\u884C\uFF08\u548C\u8BBE\u6210\u8868\u5934\u7684\u7B2C\u4E00\u5217\uFF09\u7684\u6587\u5B57\u52A0\u7C97\u3002\u5173\u6389\u5C31\u662F\u5E38\u89C4\u5B57\u91CD\uFF0C\u8868\u5934\u5E95\u8272\u7167\u65E7\uFF1B\u5728\u8868\u5934\u91CC\u81EA\u5DF1\u52A0\u4E86 **\u7C97\u4F53** \u7684\u5B57\u8FD8\u662F\u7C97\u7684\u3002\u53EA\u6539\u663E\u793A\uFF0C\u4E0D\u5F80\u7B14\u8BB0\u91CC\u5199\u4E1C\u897F\u3002" : "Header rows (and a first column set as a header) use bold text. Turn off for regular weight; the header background stays, and text you made **bold** yourself stays bold. Display only \u2014 nothing is written to your notes.",
      type: "toggle"
    },
    {
      key: "stickyHeader",
      name: zh4 ? "\u8868\u5934\u5438\u9876" : "Sticky table header",
      desc: zh4 ? "\u8868\u683C\u8F83\u957F\u5411\u4E0B\u6EDA\u52A8\u65F6\uFF0C\u8868\u5934\u884C\u56FA\u5B9A\u5728\u9876\u90E8\u3002\u5173\u6389\u540E\u8868\u5934\u968F\u6B63\u6587\u4E00\u8D77\u6EDA\u8D70\u3002\u53EA\u6539\u663E\u793A\uFF0C\u4E0D\u5F80\u7B14\u8BB0\u91CC\u5199\u4E1C\u897F\u3002" : "Keep header rows pinned to the top while scrolling tall tables. When off, headers scroll away with the note. Display only \u2014 nothing is written to your notes.",
      type: "toggle"
    },
    {
      key: "freezeFirstCol",
      name: zh4 ? "\u9ED8\u8BA4\u51BB\u7ED3\u7B2C\u4E00\u5217" : "Freeze first column by default",
      desc: zh4 ? "\u8868\u683C\u9700\u8981\u6A2A\u5411\u6EDA\u52A8\u65F6\uFF0C\u9ED8\u8BA4\u628A\u7B2C\u4E00\u5217\u56FA\u5B9A\u5728\u5DE6\u8FB9\u3002\u53EA\u6539\u663E\u793A\uFF0C\u4E0D\u5F80\u7B14\u8BB0\u91CC\u5199\u4E1C\u897F\uFF1B\u5355\u5F20\u8868\u7528\u5217\u83DC\u5355\u8BBE\u8FC7\u300C\u51BB\u7ED3\u5230\u6B64\u5217\u300D\u65F6\u4EE5\u8BE5\u8868\u4E3A\u51C6\u3002" : 'Keep the first column pinned on the left when tables scroll sideways. Display only \u2014 nothing is written to your notes; per-table "Freeze up to this column" settings take priority.',
      type: "toggle"
    },
    {
      key: "showHiddenColMarks",
      name: zh4 ? "\u663E\u793A\u9690\u85CF\u5217\u7AD6\u7EBF" : "Show hidden column markers",
      desc: zh4 ? "\u5728\u9690\u85CF\u5217\u539F\u6765\u7684\u4F4D\u7F6E\u753B\u4E00\u6761\u5C0F\u7AD6\u7EBF\uFF0C\u70B9\u4E00\u4E0B\u5C31\u6062\u590D\u3002\u5173\u6389\u540E\uFF0C\u53EF\u4EE5\u4ECE\u8868\u683C\u83DC\u5355\u7684\u300C\u663E\u793A\u5217\u300D\u6062\u590D\u3002" : "Show a small line where columns are hidden. Click it to restore those columns. With markers off, restore them from Visible columns in the table menu.",
      type: "toggle"
    },
    {
      key: "fullWidth",
      name: zh4 ? "\u8868\u683C\u9ED8\u8BA4\u6491\u6EE1\u6B63\u6587\u5BBD\u5EA6" : "Tables fill the note width by default",
      desc: zh4 ? "\u5F00\u542F\u540E\uFF0C\u672A\u624B\u52A8\u8BBE\u7F6E\u5217\u5BBD\u7684\u8868\u683C\u9ED8\u8BA4\u94FA\u6EE1\u6B63\u6587\u53EF\u7528\u5BBD\u5EA6\u3002\u6491\u6EE1\u65F6\uFF0C\u62D6\u52A8\u4E24\u5217\u4E4B\u95F4\u7684\u5206\u9694\u7EBF\u53EF\u8C03\u6574\u5BBD\u5EA6\u6BD4\u4F8B\uFF0C\u5217\u5BBD\u4F1A\u968F\u6B63\u6587\u5BBD\u5EA6\u7F29\u653E\u3002\u62D6\u52A8\u8868\u683C\u5916\u4FA7\u7684\u5BBD\u5EA6\u624B\u67C4\u4F1A\u8C03\u6574\u6574\u5F20\u8868\u7684\u5BBD\u5EA6\uFF0C\u5E76\u9000\u51FA\u6491\u6EE1\u6A21\u5F0F\u3002" : "When enabled, tables without manually set column widths fill the available note width by default. While a table fills that width, drag the divider between two columns to adjust their relative widths. The columns scale as the note width changes. Drag the table's outer width handle to resize the whole table and exit fill mode.",
      type: "toggle"
    },
    {
      key: "center",
      name: zh4 ? "\u8868\u683C\u5C45\u4E2D" : "Center tables",
      desc: zh4 ? "\u6BD4\u6B63\u6587\u7A84\u7684\u8868\u683C\u653E\u5728\u9875\u9762\u6B63\u4E2D\u95F4\uFF08\u9605\u8BFB\u89C6\u56FE\u548C\u5B9E\u65F6\u9884\u89C8\u90FD\u662F\uFF09\uFF0C\u9ED8\u8BA4\u9760\u5DE6\u3002\u6BD4\u6B63\u6587\u8FD8\u5BBD\u3001\u8981\u5DE6\u53F3\u6ED1\u52A8\u7684\u8868\u683C\u548C\u6491\u6EE1\u9875\u9762\u5BBD\u5EA6\u7684\u8868\u683C\u7167\u65E7\u3002\u53EA\u6539\u663E\u793A\uFF0C\u4E0D\u5F80\u7B14\u8BB0\u91CC\u5199\u4E1C\u897F\u3002" : "Tables narrower than the page sit in the middle of it, in Reading view and Live Preview, instead of on the left. Tables wider than the page (which scroll sideways) and tables that fill the page width stay as they are. Display only \u2014 nothing is written to your notes.",
      type: "toggle"
    },
    {
      key: "capAlign",
      name: zh4 ? "\u8868\u6807\u9898\u5BF9\u9F50" : "Table title alignment",
      desc: zh4 ? "\u7528\u8868\u683C\u83DC\u5355\u300C\u8868\u6807\u9898\u300D\u52A0\u7684\u6807\u9898\u653E\u5728\u54EA\uFF1A\u9760\u5DE6\uFF0C\u6216\u5728\u8868\u683C\u5DE6\u53F3\u8FB9\u6846\u4E4B\u95F4\u5C45\u4E2D\u3002\u8868\u6CE8\u4E0D\u53D8\u3002\u53EA\u6539\u663E\u793A\uFF0C\u4E0D\u5F80\u7B14\u8BB0\u91CC\u5199\u4E1C\u897F\u3002" : "Where a title added with Table title in the table menu sits: on the left, or centered between the table's left and right edges. Table notes are unchanged. Display only \u2014 nothing is written to your notes.",
      type: "dropdown",
      options: zh4 ? { left: "\u9760\u5DE6", center: "\u5C45\u4E2D" } : { left: "Left", center: "Center" }
    },
    {
      key: "addTop",
      name: zh4 ? "\u52A0\u884C\u3001\u52A0\u5217\u7684\u300C+\u300D" : "+ buttons for adding rows and columns",
      desc: zh4 ? "\u8868\u683C\u56DB\u8FB9\u7684\u52A0\u884C\u3001\u52A0\u5217\u6309\u94AE\uFF0C\u4EAE\u7740\u7684\u90A3\u8FB9\u663E\u793A\uFF0C\u70B9\u4E00\u4E0B\u5207\u6362\u3002\u5ACC\u4E0B\u9762\u90A3\u6761\u5BB9\u6613\u8BEF\u70B9\uFF0C\u5C31\u53EA\u5173\u300C\u4E0B\u300D\uFF1B\u5173\u6389\u540E\u8FD8\u80FD\u7528\u884C\u5217\u83DC\u5355\u52A0\uFF0C\u6216\u5728\u6700\u540E\u4E00\u683C\u6309 Tab \u52A0\u4E00\u884C\u3002" : "The add row / add column buttons along a table's edges. Highlighted edges show them; click to switch. Turn off just Bottom if you keep hitting it by accident; you can still add from the row and column menus, or press Tab in the last cell.",
      type: "edges"
    },
    {
      key: "showFullscreenBtn",
      name: zh4 ? "\u663E\u793A\u53F3\u4E0A\u89D2\u300C\u5168\u5C4F\u67E5\u770B\u300D\u6309\u94AE" : "Show top-right full-screen button",
      desc: zh4 ? "\u5728\u8868\u683C\u53F3\u4E0A\u89D2\u663E\u793A\u300C\u5168\u5C4F\u67E5\u770B\u300D\u6309\u94AE\u3002\u5173\u6389\u540E\uFF0C\u4ECD\u53EF\u4ECE\u8868\u683C\u5DE6\u4E0A\u89D2\u83DC\u5355\u91CC\u7684\u300C\u5168\u5C4F\u67E5\u770B\u300D\u6253\u5F00\u3002\u53EA\u6539\u663E\u793A\uFF0C\u4E0D\u5F80\u7B14\u8BB0\u91CC\u5199\u4E1C\u897F\u3002" : "Show the View full screen button at the top-right corner of tables. When off, you can still open it from View full screen in the top-left table menu. Display only \u2014 nothing is written to your notes.",
      type: "toggle"
    },
    {
      key: "hideBlankAbove",
      name: zh4 ? "\u9690\u85CF\u8868\u683C\u4E0A\u65B9\u7684\u7A7A\u884C" : "Hide the blank line above tables",
      desc: zh4 ? "Markdown \u89C4\u5B9A\u8868\u683C\u524D\u9762\u8981\u7A7A\u4E00\u884C\uFF0C\u5B9E\u65F6\u9884\u89C8\u91CC\u8FD9\u4E00\u884C\u4F1A\u7559\u51FA\u4E00\u622A\u7A7A\u767D\u3002\u6253\u5F00\u540E\u85CF\u8D77\u6765\uFF0C\u8868\u683C\u7D27\u8D34\u7740\u4E0A\u9762\u7684\u6587\u5B57\uFF1B\u5149\u6807\u79FB\u5230\u8FD9\u4E00\u884C\u65F6\u7167\u5E38\u663E\u793A\u3002\u53EA\u6539\u663E\u793A\uFF0C\u7B14\u8BB0\u91CC\u7684\u7A7A\u884C\u8FD8\u5728\u3002" : "Markdown needs a blank line before a table, which leaves a gap in Live Preview. On: that line is hidden so the table sits right under the text above; it shows again when the cursor is on it. Display only \u2014 the blank line stays in your notes.",
      type: "toggle"
    },
    {
      key: "strictStyle",
      name: zh4 ? "\u8868\u683C\u6837\u5F0F\u4F18\u5148\u4E8E\u4E3B\u9898" : "Table style over theme",
      desc: zh4 ? "\u6709\u7684\u4E3B\u9898\uFF08OnePage\u3001Minimal\u3001Blue Topaz\u3001Border\u3001phycat \u7B49\uFF09\u4F1A\u7528 !important \u6539\u8868\u683C\u7684\u8FB9\u6846\u3001\u8868\u5934\u5E95\u8272\u548C\u6587\u5B57\u989C\u8272\uFF0C\u628A\u8868\u683C\u63D2\u4EF6\u7684\u6837\u5F0F\u76D6\u6389\u3002\u6253\u5F00\u540E\u8868\u683C\u6309\u63D2\u4EF6\u81EA\u5DF1\u7684\u6837\u5F0F\u753B\uFF08\u8FB9\u6846\u3001\u8868\u5934\u3001\u6781\u7B80\u7EBF\u548C\u4E09\u7EBF\u8868\u8FD9\u4E9B\u6837\u5F0F\uFF09\uFF0C\u5173\u6389\u5C31\u8BA9\u4E3B\u9898\u7684\u8868\u683C\u6837\u5F0F\u751F\u6548\u3002" : "Some themes (OnePage, Minimal, Blue Topaz, Border, phycat and others) restyle table borders, header backgrounds and text colors with !important, overriding this plugin. On: tables keep this plugin's look (borders, header, the Minimal and Three-line styles). Off: the theme's table style wins.",
      type: "toggle"
    },
    {
      key: "fitCols",
      name: zh4 ? "\u5217\u5BBD\u6309\u6BD4\u4F8B\u7F29\u653E" : "Scale column widths to fit",
      desc: zh4 ? "\u62D6\u8FC7\u5217\u5BBD\u7684\u8868\u683C\u6BD4\u6B63\u6587\u5BBD\u65F6\uFF08\u6BD4\u5982\u6253\u5F00\u4E86\u4FA7\u680F\uFF09\uFF0C\u5404\u5217\u6309\u6BD4\u4F8B\u7F29\u5C0F\u5230\u6B63\u597D\u653E\u4E0B\uFF0C\u4E0D\u51FA\u6A2A\u5411\u6EDA\u52A8\u6761\uFF1B\u6B63\u6587\u53D8\u5BBD\u540E\u6062\u590D\u539F\u6765\u7684\u5BBD\u5EA6\u3002\u53EA\u6539\u663E\u793A\uFF0C\u7B14\u8BB0\u91CC\u8FD8\u662F\u539F\u6765\u7684\u5217\u5BBD\u3002\u5217\u592A\u591A\u3001\u7F29\u5230\u5F88\u7A84\u65F6\u7167\u6837\u6A2A\u5411\u6EDA\u52A8\u3002\u70B9\u8FC7\u300C\u6491\u6EE1\u9875\u9762\u5BBD\u5EA6\u300D\u7684\u8868\u683C\u4E0D\u7BA1\u8FD9\u4E00\u9879\uFF0C\u4E00\u76F4\u6309\u6BD4\u4F8B\u653E\u5927\u7F29\u5C0F\u94FA\u6EE1\u3002" : "When a table with set column widths is wider than the page (say, with a sidebar open), its columns shrink proportionally to fit instead of scrolling sideways, and grow back when there's room. Display only \u2014 your notes keep the original widths. Tables with too many columns still scroll. Tables set to Fit to page width ignore this and always scale to fill the page.",
      type: "toggle"
    },
    {
      key: "readingReadonly",
      name: zh4 ? "\u9605\u8BFB\u89C6\u56FE\u91CC\u8868\u683C\u53EA\u8BFB" : "Read-only tables in Reading view",
      desc: zh4 ? "\u548C Obsidian \u7684\u9605\u8BFB\u89C6\u56FE\u4E00\u81F4\uFF1A\u8868\u683C\u53EA\u770B\u4E0D\u6539\uFF0C\u70B9\u683C\u5B50\u4E0D\u4F1A\u8FDB\u5165\u7F16\u8F91\uFF0C\u6CA1\u6709\u624B\u67C4\u548C\u52A0\u53F7\uFF0C\u94FE\u63A5\u7167\u5E38\u80FD\u70B9\u3002\u5173\u6389\u540E\u5728\u9605\u8BFB\u89C6\u56FE\u91CC\u4E5F\u80FD\u76F4\u63A5\u6539\u8868\u683C\u3002" : "Like the rest of Reading view: tables are view-only, clicking a cell doesn't start editing, and there are no handles or add buttons; links still work. Turn off to edit tables directly in Reading view.",
      type: "toggle"
    },
    {
      key: "clickEdit",
      name: zh4 ? "\u5355\u51FB\u683C\u5B50\u76F4\u63A5\u7F16\u8F91" : "Edit a cell with a single click",
      desc: zh4 ? "\u7528\u9F20\u6807\u70B9\u4E00\u4E0B\u683C\u5B50\u5C31\u8FDB\u5165\u7F16\u8F91\uFF0C\u4E0D\u7528\u53CC\u51FB\u3002\u70B9\u94FE\u63A5\u3001\u52FE\u9009\u6846\u3001\u56FE\u7247\u7167\u5E38\uFF1B\u62D6\u52A8\u9009\u4E00\u7247\u3001\u6309\u4F4F Shift \u6216 \u2318 \u70B9\u7167\u5E38\u662F\u9009\u683C\u5B50\u3002\u624B\u673A\u3001\u5E73\u677F\u4E0A\u672C\u6765\u5C31\u662F\u8F7B\u70B9\u8FDB\u7F16\u8F91\u3002" : "Clicking a cell with the mouse starts editing it, no double-click needed. Links, checkboxes and images work as before; dragging, or clicking with Shift or \u2318 held, still selects cells. On phones and tablets a tap already starts editing.",
      type: "toggle"
    },
    {
      key: "crosshair",
      name: zh4 ? "\u5341\u5B57\u9AD8\u4EAE" : "Crosshair highlight",
      desc: zh4 ? "\u9009\u4E2D\u683C\u5B50\u65F6\uFF0C\u628A\u5B83\u6240\u5728\u7684\u6574\u884C\u548C\u6574\u5217\u94FA\u4E00\u5C42\u6DE1\u8272\uFF0C\u770B\u5927\u8868\u683C\u4E0D\u5BB9\u6613\u4E32\u884C\u3002\u300C\u60AC\u505C\u65F6\u300D\u8DDF\u7740\u9F20\u6807\u8D70\uFF0C\u9F20\u6807\u79BB\u5F00\u8868\u683C\u540E\u56DE\u5230\u9009\u4E2D\u7684\u683C\u5B50\u3002" : "Tint the whole row and column of the selected cell so large tables are easier to follow. On hover follows the mouse, falling back to the selected cell when the mouse leaves the table.",
      type: "dropdown",
      options: zh4 ? { off: "\u5173", select: "\u9009\u4E2D\u683C\u5B50\u65F6", hover: "\u9009\u4E2D\u548C\u60AC\u505C\u65F6" } : { off: "Off", select: "On the selected cell", hover: "On selected and hovered cells" }
    },
    {
      key: "richEdit",
      name: zh4 ? "\u7F16\u8F91\u683C\u5B50\u65F6\u76F4\u63A5\u663E\u793A\u683C\u5F0F" : "Show formatting while editing a cell",
      desc: zh4 ? "\u7F16\u8F91\u683C\u5B50\u65F6\uFF0C\u52A0\u7C97\u3001\u659C\u4F53\u3001\u6587\u5B57\u989C\u8272\u3001\u8367\u5149\u7B14\u3001\u4E0B\u5212\u7EBF\u76F4\u63A5\u663E\u793A\u6548\u679C\uFF0C<span style=\u2026> \u8FD9\u7C7B\u6807\u7B7E\u85CF\u8D77\u6765\uFF0C\u5220\u5B57\u65F6\u6807\u7B7E\u4FDD\u6301\u6210\u5BF9\uFF0C\u548C gogoga Mind Map \u7684\u8282\u70B9\u7F16\u8F91\u4E00\u6837\u3002\u5173\u6389\u65F6\u663E\u793A\u539F\u59CB\u7684 Markdown \u548C HTML\u3002" : "While editing a cell, bold, italic, text colors, highlighter colors and underline show as formatted, with tags like <span style=\u2026> hidden and kept paired when you delete text, as in gogoga Mind Map's node editor. When off, the raw Markdown and HTML are shown.",
      type: "toggle"
    },
    {
      key: "formatBar",
      name: zh4 ? "\u7F16\u8F91\u683C\u5B50\u65F6\u9009\u4E2D\u6587\u5B57\u663E\u793A\u683C\u5F0F\u680F" : "Format bar when selecting text in a cell",
      desc: zh4 ? "\u7F16\u8F91\u683C\u5B50\u65F6\u9009\u4E2D\u4E00\u6BB5\u6587\u5B57\uFF0C\u4E0A\u65B9\u6D6E\u51FA\u4E00\u6392\u6309\u94AE\uFF1A\u52A0\u7C97\u3001\u659C\u4F53\u3001\u5220\u9664\u7EBF\u3001\u4E0B\u5212\u7EBF\u3001\u9AD8\u4EAE\u3001\u6587\u5B57\u989C\u8272\u3001\u8367\u5149\u7B14\u548C\u6E05\u9664\uFF0C\u548C gogoga Mind Map \u7684\u683C\u5F0F\u680F\u4E00\u6837\u3002\u4E0D\u6253\u5F00\u4E5F\u80FD\u7528\u5FEB\u6377\u952E\uFF1A\u2318B\u3001\u2318I\u3001\u2318U\u3001\u2318\u21E7X\u3001\u2318\u21E7H\u3002" : "While editing a cell, selecting text shows a bar above it: bold, italic, strikethrough, underline, highlight, text colors, highlighter colors and clear, the same as in gogoga Mind Map. Without it, use the shortcuts: Mod+B, Mod+I, Mod+U, Mod+Shift+X, Mod+Shift+H.",
      type: "toggle"
    },
    {
      key: "smartDate",
      name: zh4 ? "\u65E5\u671F\u5217\u81EA\u52A8\u8BC6\u522B\u65E5\u671F\u5199\u6CD5" : "Recognize dates typed in date columns",
      desc: zh4 ? "\u5728\u65E5\u671F\u5217\u91CC\u6253 1/5\u300111-17\u30012026\u5E741\u67085\u65E5\u300120260105\u3001\u4ECA\u5929\u3001\u660E\u5929\u3001\u6628\u5929\uFF0C\u6309 Enter \u540E\u6362\u6210\u8FD9\u4E00\u5217\u7684\u5199\u6CD5\uFF08\u6BD4\u5982 2026-01-05\uFF0C\u6216\u65E5\u8BB0\u94FE\u63A5 [[2026-01-05]]\uFF09\uFF1B\u6CA1\u5199\u5E74\u7684\u7B97\u4ECA\u5E74\u3002\u5173\u6389\u65F6\u53EA\u7EDF\u4E00 2026-1-5 \u8FD9\u79CD\u5199\u6CD5\uFF0C\u522B\u7684\u539F\u6837\u4FDD\u5B58\u3002" : "In date columns, typing 1/5, 11-17, 2026\u5E741\u67085\u65E5, 20260105, today, tomorrow or yesterday becomes the column's date style when you press Enter (such as 2026-01-05, or a daily note link [[2026-01-05]]). Dates without a year use the current year. When off, only dates like 2026-1-5 are tidied and everything else is kept as typed.",
      type: "toggle"
    },
    {
      key: "whatsNew",
      name: zh4 ? "\u66F4\u65B0\u540E\u663E\u793A\u66F4\u65B0\u5185\u5BB9" : "Show what's new after updating",
      desc: zh4 ? "\u63D2\u4EF6\u66F4\u65B0\u540E\uFF0C\u53F3\u4E0B\u89D2\u63D0\u793A\u4E00\u4E0B\u66F4\u65B0\u5230\u4E86\u54EA\u4E2A\u7248\u672C\uFF0C\u5E26\u300C\u67E5\u770B\u66F4\u65B0\u5185\u5BB9\u300D\u6309\u94AE\uFF0C\u70B9\u4E86\u624D\u6253\u5F00\uFF0C\u4E0D\u6253\u65AD\u624B\u4E0A\u7684\u4E8B\u3002\u547D\u4EE4\u9762\u677F\u91CC\u7684\u300C\u67E5\u770B\u66F4\u65B0\u5185\u5BB9\u300D\u968F\u65F6\u80FD\u770B\u3002" : `After the plugin updates, a notice in the bottom right says which version it is now, with a button to see what changed. It won't interrupt you. You can also run "Show what's new" from the command palette at any time.`,
      type: "toggle"
    },
    {
      key: "secretLock",
      name: zh4 ? "\u52A0\u5BC6\u5217\u81EA\u52A8\u9501\u5B9A" : "Lock encrypted columns after",
      desc: zh4 ? "\u8F93\u5165\u4E3B\u5BC6\u7801\u540E\uFF0C\u591A\u4E45\u4E0D\u7528\u5C31\u81EA\u52A8\u9501\u4E0A\uFF0C\u5FD8\u6389\u4E3B\u5BC6\u7801\u548C\u89E3\u5F00\u7684\u5185\u5BB9\u3002\u4E5F\u53EF\u4EE5\u7528\u547D\u4EE4\u300C\u9501\u5B9A\u52A0\u5BC6\u5185\u5BB9\u300D\u9A6C\u4E0A\u9501\u3002" : "How long encrypted columns stay unlocked when not in use. Locking forgets the master password and anything decrypted. You can also lock right away with the Lock encrypted content command.",
      type: "dropdown",
      options: zh4 ? { "5": "5 \u5206\u949F", "15": "15 \u5206\u949F", "60": "1 \u5C0F\u65F6", "0": "\u4E0D\u81EA\u52A8\u9501\uFF08\u5173\u6389 Obsidian \u65F6\u5FD8\u6389\uFF09" } : { "5": "5 minutes", "15": "15 minutes", "60": "1 hour", "0": "Never (forgotten when Obsidian closes)" }
    },
    ...hasKeychain ? [
      {
        key: "secretKeychain",
        name: zh4 ? "\u4E3B\u5BC6\u7801\u5B58\u5728\u94A5\u5319\u4E32\u91CC" : "Master password from the keychain",
        desc: zh4 ? "\u94A5\u5319\u4E32\u53EA\u662F\u66FF\u4F60\u8BB0\u4F4F\u4E3B\u5BC6\u7801\uFF0C\u4E0D\u4F1A\u8BBE\u7F6E\u6216\u6539\u6389\u4E3B\u5BC6\u7801\uFF1A\u4E3B\u5BC6\u7801\u662F\u7B2C\u4E00\u6B21\u52A0\u5BC6\u65F6\u8BBE\u7684\u90A3\u4E2A\uFF0C\u6240\u6709\u8868\u683C\u5171\u7528\u4E00\u4E2A\u3002\u5728 Obsidian \u94A5\u5319\u4E32\u91CC\u5B58\u4E00\u9879\u548C\u5B83\u4E00\u6837\u7684\u5BC6\u7801\u518D\u9009\u4E0A\uFF0C\u52A0\u5BC6\u3001\u67E5\u770B\u65F6\u5C31\u4E0D\u7528\u518D\u8F93\uFF08\u6BCF\u53F0\u8BBE\u5907\u5404\u81EA\u8BBE\u7F6E\uFF09\uFF1B\u5B58\u7684\u4E0D\u4E00\u6837\u5C31\u7528\u4E0D\u4E0A\u3002\u548C Meld Encrypt \u9009\u540C\u4E00\u9879\uFF0C\u6574\u7BC7\u52A0\u5BC6\u3001\u884C\u5185\u52A0\u5BC6\u548C\u8868\u683C\u7684\u52A0\u5BC6\u5217\u5C31\u5171\u7528\u4E00\u4E2A\u4E3B\u5BC6\u7801\u3002\u4E0D\u9009\u5C31\u6BCF\u6B21\u624B\u52A8\u8F93\u5165\u3002" : "The keychain only remembers your master password; it doesn't set or change it. The master password is the one you set when you first encrypted something, shared by every table. Save the same password as an entry in the Obsidian keychain and pick it here, so encrypting and viewing don't ask for it (set this on each device). A different password won't be used. Pick the same entry in Meld Encrypt to share one master password between whole-note encryption, inline encryption and encrypted columns. Leave empty to type it each time.",
        type: "secret"
      }
    ] : []
  ];
}
var TableSettingTab = class extends import_obsidian14.PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }
  getSettingDefinitions() {
    const items = settingSpecs(!!keychain(this.app) && (0, import_obsidian14.requireApiVersion)("1.13.2")).map((x) => ({
      name: x.name,
      desc: x.desc,
      ...x.type === "edges" ? { aliases: ["+", "add row", "add column", "\u52A0\u53F7", "\u52A0\u884C", "\u52A0\u5217", "\u8BEF\u89E6"], render: (row) => this.renderEdges(row) } : { control: x.type === "toggle" ? { type: "toggle", key: x.key } : x.type === "secret" ? { type: "secret", key: x.key } : { type: "dropdown", key: x.key, options: x.options ?? {} } }
    }));
    const at = items.findIndex((x) => "control" in x && x.control?.key === "secretLock");
    items.splice(at < 0 ? items.length : at, 0, { name: t("presetSetting"), desc: t("presetSettingDesc"), action: () => this.plugin.openPresets() });
    const r = this.rekeyRow();
    items.push({ name: r.name, desc: r.desc, action: () => r.run(), disabled: () => !r.ready() });
    const f = this.forgetRow();
    items.push({ name: f.name, desc: f.desc, action: () => f.run(), disabled: () => !f.ready() });
    const diag = diagSettingDefinitions(this.app, this.plugin.diag);
    if (diag.length) items.push({ type: "group", heading: (0, import_obsidian14.getLanguage)().toLowerCase().startsWith("zh") ? "\u8BCA\u65AD" : "Diagnostics", items: diag });
    return items;
  }
  /** 「更改主密码」：命令面板里有，设置页也放一行（群友找不到）。还没设过主密码时不能点 */
  rekeyRow() {
    const zh4 = t("encRekey") !== "Change master password";
    return {
      name: t("encRekey"),
      desc: zh4 ? "\u7528\u65B0\u7684\u4E3B\u5BC6\u7801\u91CD\u65B0\u52A0\u5BC6\u6240\u6709\u8868\u683C\u7684\u52A0\u5BC6\u683C\u5B50\uFF08\u548C Meld Encrypt \u7528\u540C\u4E00\u4E2A\u5BC6\u7801\u52A0\u5BC6\u7684\u884C\u5185\u5185\u5BB9\uFF09\u3002\u8981\u5148\u8F93\u4E00\u6B21\u73B0\u5728\u7684\u4E3B\u5BC6\u7801\u3002\u8FD8\u6CA1\u52A0\u5BC6\u8FC7\u4EFB\u4F55\u5185\u5BB9\u65F6\u4E0D\u80FD\u7528\u3002" : "Re-encrypt every encrypted table cell (and Meld Encrypt inline text using the same password) with a new master password. You'll be asked for the current one first. Not available until something has been encrypted.",
      ready: () => !!this.plugin.settings.secretCheck,
      run: () => this.plugin.changeMasterPassword()
    };
  }
  /** 「忘记主密码，重新设置」：同样还没设过主密码时不能点 */
  forgetRow() {
    const zh4 = t("encRekey") !== "Change master password";
    return {
      name: t("encForget"),
      desc: zh4 ? "\u60F3\u4E0D\u8D77\u73B0\u5728\u7684\u4E3B\u5BC6\u7801\u65F6\u7528\uFF1A\u4E0D\u7528\u8F93\u65E7\u5BC6\u7801\uFF0C\u76F4\u63A5\u8BBE\u4E00\u4E2A\u65B0\u7684\u3002\u7528\u65E7\u4E3B\u5BC6\u7801\u52A0\u5BC6\u7684\u5185\u5BB9\u4F1A\u539F\u6837\u7559\u5728\u7B14\u8BB0\u91CC\uFF0C\u4F46\u518D\u4E5F\u89E3\u4E0D\u5F00\u3002" : "If you can't remember the current master password, set a new one without it. Anything encrypted with the old password stays in your notes but can't be decrypted anymore.",
      ready: () => !!this.plugin.settings.secretCheck,
      run: () => this.plugin.forgetMasterPassword()
    };
  }
  /** 「上 下 左 右」四个按钮：亮着（mod-cta）的那边显示加号，点一下切换、马上存 */
  renderEdges(row) {
    const zh4 = (0, import_obsidian14.getLanguage)().startsWith("zh");
    const label = zh4 ? { addTop: "\u4E0A", addBottom: "\u4E0B", addLeft: "\u5DE6", addRight: "\u53F3" } : { addTop: "Top", addBottom: "Bottom", addLeft: "Left", addRight: "Right" };
    const seg = row.controlEl.createDiv({ cls: "ggt-edge-seg" });
    for (const key of ADD_EDGES) {
      const b = seg.createEl("button", { text: label[key], attr: { type: "button", "data-edge": key } });
      const paint = () => {
        const on = this.plugin.settings[key];
        b.toggleClass("is-on", on);
        b.setAttr("aria-pressed", String(on));
      };
      paint();
      b.addEventListener("click", () => {
        this.plugin.settings[key] = !this.plugin.settings[key];
        paint();
        void this.plugin.saveSettings();
      });
    }
  }
  getControlValue(key) {
    const v = this.plugin.settings[key];
    return typeof v === "number" ? String(v) : v;
  }
  async setControlValue(key, value) {
    const k = key;
    const s = this.plugin.settings;
    s[k] = typeof DEFAULT_SETTINGS[k] === "number" ? Number(value) : value;
    await this.plugin.saveSettings();
  }
  /** Obsidian 1.13 以前没有声明式设置：照同一份清单画 */
  display() {
    const { containerEl } = this;
    containerEl.empty();
    for (const x of settingSpecs(!!keychain(this.app))) {
      if (x.key === "secretLock")
        new import_obsidian14.Setting(containerEl).setName(t("presetSetting")).setDesc(t("presetSettingDesc")).addButton((b) => b.setButtonText(t("presetManage")).onClick(() => this.plugin.openPresets()));
      const row = new import_obsidian14.Setting(containerEl).setName(x.name);
      if (x.desc) row.setDesc(x.desc);
      if (x.type === "edges") this.renderEdges(row);
      else if (x.type === "secret") row.addText((tx) => tx.setValue(this.getControlValue(x.key)).onChange((v) => this.setControlValue(x.key, v.trim())));
      else if (x.type === "toggle") row.addToggle((tg) => tg.setValue(this.getControlValue(x.key)).onChange((v) => this.setControlValue(x.key, v)));
      else row.addDropdown((dd) => dd.addOptions(x.options ?? {}).setValue(this.getControlValue(x.key)).onChange((v) => this.setControlValue(x.key, v)));
    }
    const r = this.rekeyRow();
    new import_obsidian14.Setting(containerEl).setName(r.name).setDesc(r.desc).addButton((b) => b.setButtonText(r.name).setDisabled(!r.ready()).onClick(() => r.run()));
    const f = this.forgetRow();
    new import_obsidian14.Setting(containerEl).setName(f.name).setDesc(f.desc).addButton((b) => b.setButtonText(t("encForgetGo")).setDisabled(!f.ready()).onClick(() => f.run()));
    if (this.plugin.diag) {
      new import_obsidian14.Setting(containerEl).setName((0, import_obsidian14.getLanguage)().toLowerCase().startsWith("zh") ? "\u8BCA\u65AD" : "Diagnostics").setHeading();
      renderDiagSettings(this.app, this.plugin.diag, containerEl);
    }
  }
};

/* nosourcemap */