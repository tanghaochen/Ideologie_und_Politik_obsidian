"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __export = (target2, all) => {
  for (var name in all)
    __defProp(target2, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target2) => (target2 = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target2, "default", { value: mod, enumerable: true }) : target2,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// node_modules/.pnpm/pako@1.0.11/node_modules/pako/lib/utils/common.js
var require_common = __commonJS({
  "node_modules/.pnpm/pako@1.0.11/node_modules/pako/lib/utils/common.js"(exports) {
    "use strict";
    var TYPED_OK = typeof Uint8Array !== "undefined" && typeof Uint16Array !== "undefined" && typeof Int32Array !== "undefined";
    function _has(obj, key) {
      return Object.prototype.hasOwnProperty.call(obj, key);
    }
    exports.assign = function(obj) {
      var sources = Array.prototype.slice.call(arguments, 1);
      while (sources.length) {
        var source = sources.shift();
        if (!source) {
          continue;
        }
        if (typeof source !== "object") {
          throw new TypeError(source + "must be non-object");
        }
        for (var p in source) {
          if (_has(source, p)) {
            obj[p] = source[p];
          }
        }
      }
      return obj;
    };
    exports.shrinkBuf = function(buf2, size) {
      if (buf2.length === size) {
        return buf2;
      }
      if (buf2.subarray) {
        return buf2.subarray(0, size);
      }
      buf2.length = size;
      return buf2;
    };
    var fnTyped = {
      arraySet: function(dest, src, src_offs, len, dest_offs) {
        if (src.subarray && dest.subarray) {
          dest.set(src.subarray(src_offs, src_offs + len), dest_offs);
          return;
        }
        for (var i = 0; i < len; i++) {
          dest[dest_offs + i] = src[src_offs + i];
        }
      },
      // Join array of chunks to single array.
      flattenChunks: function(chunks2) {
        var i, l, len, pos, chunk, result;
        len = 0;
        for (i = 0, l = chunks2.length; i < l; i++) {
          len += chunks2[i].length;
        }
        result = new Uint8Array(len);
        pos = 0;
        for (i = 0, l = chunks2.length; i < l; i++) {
          chunk = chunks2[i];
          result.set(chunk, pos);
          pos += chunk.length;
        }
        return result;
      }
    };
    var fnUntyped = {
      arraySet: function(dest, src, src_offs, len, dest_offs) {
        for (var i = 0; i < len; i++) {
          dest[dest_offs + i] = src[src_offs + i];
        }
      },
      // Join array of chunks to single array.
      flattenChunks: function(chunks2) {
        return [].concat.apply([], chunks2);
      }
    };
    exports.setTyped = function(on) {
      if (on) {
        exports.Buf8 = Uint8Array;
        exports.Buf16 = Uint16Array;
        exports.Buf32 = Int32Array;
        exports.assign(exports, fnTyped);
      } else {
        exports.Buf8 = Array;
        exports.Buf16 = Array;
        exports.Buf32 = Array;
        exports.assign(exports, fnUntyped);
      }
    };
    exports.setTyped(TYPED_OK);
  }
});

// node_modules/.pnpm/pako@1.0.11/node_modules/pako/lib/zlib/trees.js
var require_trees = __commonJS({
  "node_modules/.pnpm/pako@1.0.11/node_modules/pako/lib/zlib/trees.js"(exports) {
    "use strict";
    var utils = require_common();
    var Z_FIXED = 4;
    var Z_BINARY = 0;
    var Z_TEXT = 1;
    var Z_UNKNOWN = 2;
    function zero(buf2) {
      var len = buf2.length;
      while (--len >= 0) {
        buf2[len] = 0;
      }
    }
    var STORED_BLOCK = 0;
    var STATIC_TREES = 1;
    var DYN_TREES = 2;
    var MIN_MATCH = 3;
    var MAX_MATCH = 258;
    var LENGTH_CODES = 29;
    var LITERALS = 256;
    var L_CODES = LITERALS + 1 + LENGTH_CODES;
    var D_CODES = 30;
    var BL_CODES = 19;
    var HEAP_SIZE = 2 * L_CODES + 1;
    var MAX_BITS = 15;
    var Buf_size = 16;
    var MAX_BL_BITS = 7;
    var END_BLOCK = 256;
    var REP_3_6 = 16;
    var REPZ_3_10 = 17;
    var REPZ_11_138 = 18;
    var extra_lbits = (
      /* extra bits for each length code */
      [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0]
    );
    var extra_dbits = (
      /* extra bits for each distance code */
      [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13]
    );
    var extra_blbits = (
      /* extra bits for each bit length code */
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 7]
    );
    var bl_order = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
    var DIST_CODE_LEN = 512;
    var static_ltree = new Array((L_CODES + 2) * 2);
    zero(static_ltree);
    var static_dtree = new Array(D_CODES * 2);
    zero(static_dtree);
    var _dist_code = new Array(DIST_CODE_LEN);
    zero(_dist_code);
    var _length_code = new Array(MAX_MATCH - MIN_MATCH + 1);
    zero(_length_code);
    var base_length = new Array(LENGTH_CODES);
    zero(base_length);
    var base_dist = new Array(D_CODES);
    zero(base_dist);
    function StaticTreeDesc(static_tree, extra_bits, extra_base, elems, max_length) {
      this.static_tree = static_tree;
      this.extra_bits = extra_bits;
      this.extra_base = extra_base;
      this.elems = elems;
      this.max_length = max_length;
      this.has_stree = static_tree && static_tree.length;
    }
    var static_l_desc;
    var static_d_desc;
    var static_bl_desc;
    function TreeDesc(dyn_tree, stat_desc) {
      this.dyn_tree = dyn_tree;
      this.max_code = 0;
      this.stat_desc = stat_desc;
    }
    function d_code(dist2) {
      return dist2 < 256 ? _dist_code[dist2] : _dist_code[256 + (dist2 >>> 7)];
    }
    function put_short(s, w) {
      s.pending_buf[s.pending++] = w & 255;
      s.pending_buf[s.pending++] = w >>> 8 & 255;
    }
    function send_bits(s, value, length) {
      if (s.bi_valid > Buf_size - length) {
        s.bi_buf |= value << s.bi_valid & 65535;
        put_short(s, s.bi_buf);
        s.bi_buf = value >> Buf_size - s.bi_valid;
        s.bi_valid += length - Buf_size;
      } else {
        s.bi_buf |= value << s.bi_valid & 65535;
        s.bi_valid += length;
      }
    }
    function send_code(s, c, tree) {
      send_bits(
        s,
        tree[c * 2],
        tree[c * 2 + 1]
        /*.Len*/
      );
    }
    function bi_reverse(code, len) {
      var res = 0;
      do {
        res |= code & 1;
        code >>>= 1;
        res <<= 1;
      } while (--len > 0);
      return res >>> 1;
    }
    function bi_flush(s) {
      if (s.bi_valid === 16) {
        put_short(s, s.bi_buf);
        s.bi_buf = 0;
        s.bi_valid = 0;
      } else if (s.bi_valid >= 8) {
        s.pending_buf[s.pending++] = s.bi_buf & 255;
        s.bi_buf >>= 8;
        s.bi_valid -= 8;
      }
    }
    function gen_bitlen(s, desc) {
      var tree = desc.dyn_tree;
      var max_code = desc.max_code;
      var stree = desc.stat_desc.static_tree;
      var has_stree = desc.stat_desc.has_stree;
      var extra = desc.stat_desc.extra_bits;
      var base = desc.stat_desc.extra_base;
      var max_length = desc.stat_desc.max_length;
      var h;
      var n, m;
      var bits;
      var xbits;
      var f;
      var overflow2 = 0;
      for (bits = 0; bits <= MAX_BITS; bits++) {
        s.bl_count[bits] = 0;
      }
      tree[s.heap[s.heap_max] * 2 + 1] = 0;
      for (h = s.heap_max + 1; h < HEAP_SIZE; h++) {
        n = s.heap[h];
        bits = tree[tree[n * 2 + 1] * 2 + 1] + 1;
        if (bits > max_length) {
          bits = max_length;
          overflow2++;
        }
        tree[n * 2 + 1] = bits;
        if (n > max_code) {
          continue;
        }
        s.bl_count[bits]++;
        xbits = 0;
        if (n >= base) {
          xbits = extra[n - base];
        }
        f = tree[n * 2];
        s.opt_len += f * (bits + xbits);
        if (has_stree) {
          s.static_len += f * (stree[n * 2 + 1] + xbits);
        }
      }
      if (overflow2 === 0) {
        return;
      }
      do {
        bits = max_length - 1;
        while (s.bl_count[bits] === 0) {
          bits--;
        }
        s.bl_count[bits]--;
        s.bl_count[bits + 1] += 2;
        s.bl_count[max_length]--;
        overflow2 -= 2;
      } while (overflow2 > 0);
      for (bits = max_length; bits !== 0; bits--) {
        n = s.bl_count[bits];
        while (n !== 0) {
          m = s.heap[--h];
          if (m > max_code) {
            continue;
          }
          if (tree[m * 2 + 1] !== bits) {
            s.opt_len += (bits - tree[m * 2 + 1]) * tree[m * 2];
            tree[m * 2 + 1] = bits;
          }
          n--;
        }
      }
    }
    function gen_codes(tree, max_code, bl_count) {
      var next_code = new Array(MAX_BITS + 1);
      var code = 0;
      var bits;
      var n;
      for (bits = 1; bits <= MAX_BITS; bits++) {
        next_code[bits] = code = code + bl_count[bits - 1] << 1;
      }
      for (n = 0; n <= max_code; n++) {
        var len = tree[n * 2 + 1];
        if (len === 0) {
          continue;
        }
        tree[n * 2] = bi_reverse(next_code[len]++, len);
      }
    }
    function tr_static_init() {
      var n;
      var bits;
      var length;
      var code;
      var dist2;
      var bl_count = new Array(MAX_BITS + 1);
      length = 0;
      for (code = 0; code < LENGTH_CODES - 1; code++) {
        base_length[code] = length;
        for (n = 0; n < 1 << extra_lbits[code]; n++) {
          _length_code[length++] = code;
        }
      }
      _length_code[length - 1] = code;
      dist2 = 0;
      for (code = 0; code < 16; code++) {
        base_dist[code] = dist2;
        for (n = 0; n < 1 << extra_dbits[code]; n++) {
          _dist_code[dist2++] = code;
        }
      }
      dist2 >>= 7;
      for (; code < D_CODES; code++) {
        base_dist[code] = dist2 << 7;
        for (n = 0; n < 1 << extra_dbits[code] - 7; n++) {
          _dist_code[256 + dist2++] = code;
        }
      }
      for (bits = 0; bits <= MAX_BITS; bits++) {
        bl_count[bits] = 0;
      }
      n = 0;
      while (n <= 143) {
        static_ltree[n * 2 + 1] = 8;
        n++;
        bl_count[8]++;
      }
      while (n <= 255) {
        static_ltree[n * 2 + 1] = 9;
        n++;
        bl_count[9]++;
      }
      while (n <= 279) {
        static_ltree[n * 2 + 1] = 7;
        n++;
        bl_count[7]++;
      }
      while (n <= 287) {
        static_ltree[n * 2 + 1] = 8;
        n++;
        bl_count[8]++;
      }
      gen_codes(static_ltree, L_CODES + 1, bl_count);
      for (n = 0; n < D_CODES; n++) {
        static_dtree[n * 2 + 1] = 5;
        static_dtree[n * 2] = bi_reverse(n, 5);
      }
      static_l_desc = new StaticTreeDesc(static_ltree, extra_lbits, LITERALS + 1, L_CODES, MAX_BITS);
      static_d_desc = new StaticTreeDesc(static_dtree, extra_dbits, 0, D_CODES, MAX_BITS);
      static_bl_desc = new StaticTreeDesc(new Array(0), extra_blbits, 0, BL_CODES, MAX_BL_BITS);
    }
    function init_block(s) {
      var n;
      for (n = 0; n < L_CODES; n++) {
        s.dyn_ltree[n * 2] = 0;
      }
      for (n = 0; n < D_CODES; n++) {
        s.dyn_dtree[n * 2] = 0;
      }
      for (n = 0; n < BL_CODES; n++) {
        s.bl_tree[n * 2] = 0;
      }
      s.dyn_ltree[END_BLOCK * 2] = 1;
      s.opt_len = s.static_len = 0;
      s.last_lit = s.matches = 0;
    }
    function bi_windup(s) {
      if (s.bi_valid > 8) {
        put_short(s, s.bi_buf);
      } else if (s.bi_valid > 0) {
        s.pending_buf[s.pending++] = s.bi_buf;
      }
      s.bi_buf = 0;
      s.bi_valid = 0;
    }
    function copy_block(s, buf2, len, header) {
      bi_windup(s);
      if (header) {
        put_short(s, len);
        put_short(s, ~len);
      }
      utils.arraySet(s.pending_buf, s.window, buf2, len, s.pending);
      s.pending += len;
    }
    function smaller(tree, n, m, depth) {
      var _n2 = n * 2;
      var _m2 = m * 2;
      return tree[_n2] < tree[_m2] || tree[_n2] === tree[_m2] && depth[n] <= depth[m];
    }
    function pqdownheap(s, tree, k) {
      var v = s.heap[k];
      var j = k << 1;
      while (j <= s.heap_len) {
        if (j < s.heap_len && smaller(tree, s.heap[j + 1], s.heap[j], s.depth)) {
          j++;
        }
        if (smaller(tree, v, s.heap[j], s.depth)) {
          break;
        }
        s.heap[k] = s.heap[j];
        k = j;
        j <<= 1;
      }
      s.heap[k] = v;
    }
    function compress_block(s, ltree, dtree) {
      var dist2;
      var lc;
      var lx = 0;
      var code;
      var extra;
      if (s.last_lit !== 0) {
        do {
          dist2 = s.pending_buf[s.d_buf + lx * 2] << 8 | s.pending_buf[s.d_buf + lx * 2 + 1];
          lc = s.pending_buf[s.l_buf + lx];
          lx++;
          if (dist2 === 0) {
            send_code(s, lc, ltree);
          } else {
            code = _length_code[lc];
            send_code(s, code + LITERALS + 1, ltree);
            extra = extra_lbits[code];
            if (extra !== 0) {
              lc -= base_length[code];
              send_bits(s, lc, extra);
            }
            dist2--;
            code = d_code(dist2);
            send_code(s, code, dtree);
            extra = extra_dbits[code];
            if (extra !== 0) {
              dist2 -= base_dist[code];
              send_bits(s, dist2, extra);
            }
          }
        } while (lx < s.last_lit);
      }
      send_code(s, END_BLOCK, ltree);
    }
    function build_tree(s, desc) {
      var tree = desc.dyn_tree;
      var stree = desc.stat_desc.static_tree;
      var has_stree = desc.stat_desc.has_stree;
      var elems = desc.stat_desc.elems;
      var n, m;
      var max_code = -1;
      var node;
      s.heap_len = 0;
      s.heap_max = HEAP_SIZE;
      for (n = 0; n < elems; n++) {
        if (tree[n * 2] !== 0) {
          s.heap[++s.heap_len] = max_code = n;
          s.depth[n] = 0;
        } else {
          tree[n * 2 + 1] = 0;
        }
      }
      while (s.heap_len < 2) {
        node = s.heap[++s.heap_len] = max_code < 2 ? ++max_code : 0;
        tree[node * 2] = 1;
        s.depth[node] = 0;
        s.opt_len--;
        if (has_stree) {
          s.static_len -= stree[node * 2 + 1];
        }
      }
      desc.max_code = max_code;
      for (n = s.heap_len >> 1; n >= 1; n--) {
        pqdownheap(s, tree, n);
      }
      node = elems;
      do {
        n = s.heap[
          1
          /*SMALLEST*/
        ];
        s.heap[
          1
          /*SMALLEST*/
        ] = s.heap[s.heap_len--];
        pqdownheap(
          s,
          tree,
          1
          /*SMALLEST*/
        );
        m = s.heap[
          1
          /*SMALLEST*/
        ];
        s.heap[--s.heap_max] = n;
        s.heap[--s.heap_max] = m;
        tree[node * 2] = tree[n * 2] + tree[m * 2];
        s.depth[node] = (s.depth[n] >= s.depth[m] ? s.depth[n] : s.depth[m]) + 1;
        tree[n * 2 + 1] = tree[m * 2 + 1] = node;
        s.heap[
          1
          /*SMALLEST*/
        ] = node++;
        pqdownheap(
          s,
          tree,
          1
          /*SMALLEST*/
        );
      } while (s.heap_len >= 2);
      s.heap[--s.heap_max] = s.heap[
        1
        /*SMALLEST*/
      ];
      gen_bitlen(s, desc);
      gen_codes(tree, max_code, s.bl_count);
    }
    function scan_tree(s, tree, max_code) {
      var n;
      var prevlen = -1;
      var curlen;
      var nextlen = tree[0 * 2 + 1];
      var count = 0;
      var max_count = 7;
      var min_count = 4;
      if (nextlen === 0) {
        max_count = 138;
        min_count = 3;
      }
      tree[(max_code + 1) * 2 + 1] = 65535;
      for (n = 0; n <= max_code; n++) {
        curlen = nextlen;
        nextlen = tree[(n + 1) * 2 + 1];
        if (++count < max_count && curlen === nextlen) {
          continue;
        } else if (count < min_count) {
          s.bl_tree[curlen * 2] += count;
        } else if (curlen !== 0) {
          if (curlen !== prevlen) {
            s.bl_tree[curlen * 2]++;
          }
          s.bl_tree[REP_3_6 * 2]++;
        } else if (count <= 10) {
          s.bl_tree[REPZ_3_10 * 2]++;
        } else {
          s.bl_tree[REPZ_11_138 * 2]++;
        }
        count = 0;
        prevlen = curlen;
        if (nextlen === 0) {
          max_count = 138;
          min_count = 3;
        } else if (curlen === nextlen) {
          max_count = 6;
          min_count = 3;
        } else {
          max_count = 7;
          min_count = 4;
        }
      }
    }
    function send_tree(s, tree, max_code) {
      var n;
      var prevlen = -1;
      var curlen;
      var nextlen = tree[0 * 2 + 1];
      var count = 0;
      var max_count = 7;
      var min_count = 4;
      if (nextlen === 0) {
        max_count = 138;
        min_count = 3;
      }
      for (n = 0; n <= max_code; n++) {
        curlen = nextlen;
        nextlen = tree[(n + 1) * 2 + 1];
        if (++count < max_count && curlen === nextlen) {
          continue;
        } else if (count < min_count) {
          do {
            send_code(s, curlen, s.bl_tree);
          } while (--count !== 0);
        } else if (curlen !== 0) {
          if (curlen !== prevlen) {
            send_code(s, curlen, s.bl_tree);
            count--;
          }
          send_code(s, REP_3_6, s.bl_tree);
          send_bits(s, count - 3, 2);
        } else if (count <= 10) {
          send_code(s, REPZ_3_10, s.bl_tree);
          send_bits(s, count - 3, 3);
        } else {
          send_code(s, REPZ_11_138, s.bl_tree);
          send_bits(s, count - 11, 7);
        }
        count = 0;
        prevlen = curlen;
        if (nextlen === 0) {
          max_count = 138;
          min_count = 3;
        } else if (curlen === nextlen) {
          max_count = 6;
          min_count = 3;
        } else {
          max_count = 7;
          min_count = 4;
        }
      }
    }
    function build_bl_tree(s) {
      var max_blindex;
      scan_tree(s, s.dyn_ltree, s.l_desc.max_code);
      scan_tree(s, s.dyn_dtree, s.d_desc.max_code);
      build_tree(s, s.bl_desc);
      for (max_blindex = BL_CODES - 1; max_blindex >= 3; max_blindex--) {
        if (s.bl_tree[bl_order[max_blindex] * 2 + 1] !== 0) {
          break;
        }
      }
      s.opt_len += 3 * (max_blindex + 1) + 5 + 5 + 4;
      return max_blindex;
    }
    function send_all_trees(s, lcodes, dcodes, blcodes) {
      var rank;
      send_bits(s, lcodes - 257, 5);
      send_bits(s, dcodes - 1, 5);
      send_bits(s, blcodes - 4, 4);
      for (rank = 0; rank < blcodes; rank++) {
        send_bits(s, s.bl_tree[bl_order[rank] * 2 + 1], 3);
      }
      send_tree(s, s.dyn_ltree, lcodes - 1);
      send_tree(s, s.dyn_dtree, dcodes - 1);
    }
    function detect_data_type(s) {
      var black_mask = 4093624447;
      var n;
      for (n = 0; n <= 31; n++, black_mask >>>= 1) {
        if (black_mask & 1 && s.dyn_ltree[n * 2] !== 0) {
          return Z_BINARY;
        }
      }
      if (s.dyn_ltree[9 * 2] !== 0 || s.dyn_ltree[10 * 2] !== 0 || s.dyn_ltree[13 * 2] !== 0) {
        return Z_TEXT;
      }
      for (n = 32; n < LITERALS; n++) {
        if (s.dyn_ltree[n * 2] !== 0) {
          return Z_TEXT;
        }
      }
      return Z_BINARY;
    }
    var static_init_done = false;
    function _tr_init(s) {
      if (!static_init_done) {
        tr_static_init();
        static_init_done = true;
      }
      s.l_desc = new TreeDesc(s.dyn_ltree, static_l_desc);
      s.d_desc = new TreeDesc(s.dyn_dtree, static_d_desc);
      s.bl_desc = new TreeDesc(s.bl_tree, static_bl_desc);
      s.bi_buf = 0;
      s.bi_valid = 0;
      init_block(s);
    }
    function _tr_stored_block(s, buf2, stored_len, last2) {
      send_bits(s, (STORED_BLOCK << 1) + (last2 ? 1 : 0), 3);
      copy_block(s, buf2, stored_len, true);
    }
    function _tr_align(s) {
      send_bits(s, STATIC_TREES << 1, 3);
      send_code(s, END_BLOCK, static_ltree);
      bi_flush(s);
    }
    function _tr_flush_block(s, buf2, stored_len, last2) {
      var opt_lenb, static_lenb;
      var max_blindex = 0;
      if (s.level > 0) {
        if (s.strm.data_type === Z_UNKNOWN) {
          s.strm.data_type = detect_data_type(s);
        }
        build_tree(s, s.l_desc);
        build_tree(s, s.d_desc);
        max_blindex = build_bl_tree(s);
        opt_lenb = s.opt_len + 3 + 7 >>> 3;
        static_lenb = s.static_len + 3 + 7 >>> 3;
        if (static_lenb <= opt_lenb) {
          opt_lenb = static_lenb;
        }
      } else {
        opt_lenb = static_lenb = stored_len + 5;
      }
      if (stored_len + 4 <= opt_lenb && buf2 !== -1) {
        _tr_stored_block(s, buf2, stored_len, last2);
      } else if (s.strategy === Z_FIXED || static_lenb === opt_lenb) {
        send_bits(s, (STATIC_TREES << 1) + (last2 ? 1 : 0), 3);
        compress_block(s, static_ltree, static_dtree);
      } else {
        send_bits(s, (DYN_TREES << 1) + (last2 ? 1 : 0), 3);
        send_all_trees(s, s.l_desc.max_code + 1, s.d_desc.max_code + 1, max_blindex + 1);
        compress_block(s, s.dyn_ltree, s.dyn_dtree);
      }
      init_block(s);
      if (last2) {
        bi_windup(s);
      }
    }
    function _tr_tally(s, dist2, lc) {
      s.pending_buf[s.d_buf + s.last_lit * 2] = dist2 >>> 8 & 255;
      s.pending_buf[s.d_buf + s.last_lit * 2 + 1] = dist2 & 255;
      s.pending_buf[s.l_buf + s.last_lit] = lc & 255;
      s.last_lit++;
      if (dist2 === 0) {
        s.dyn_ltree[lc * 2]++;
      } else {
        s.matches++;
        dist2--;
        s.dyn_ltree[(_length_code[lc] + LITERALS + 1) * 2]++;
        s.dyn_dtree[d_code(dist2) * 2]++;
      }
      return s.last_lit === s.lit_bufsize - 1;
    }
    exports._tr_init = _tr_init;
    exports._tr_stored_block = _tr_stored_block;
    exports._tr_flush_block = _tr_flush_block;
    exports._tr_tally = _tr_tally;
    exports._tr_align = _tr_align;
  }
});

// node_modules/.pnpm/pako@1.0.11/node_modules/pako/lib/zlib/adler32.js
var require_adler32 = __commonJS({
  "node_modules/.pnpm/pako@1.0.11/node_modules/pako/lib/zlib/adler32.js"(exports, module2) {
    "use strict";
    function adler32(adler, buf2, len, pos) {
      var s1 = adler & 65535 | 0, s2 = adler >>> 16 & 65535 | 0, n = 0;
      while (len !== 0) {
        n = len > 2e3 ? 2e3 : len;
        len -= n;
        do {
          s1 = s1 + buf2[pos++] | 0;
          s2 = s2 + s1 | 0;
        } while (--n);
        s1 %= 65521;
        s2 %= 65521;
      }
      return s1 | s2 << 16 | 0;
    }
    module2.exports = adler32;
  }
});

// node_modules/.pnpm/pako@1.0.11/node_modules/pako/lib/zlib/crc32.js
var require_crc32 = __commonJS({
  "node_modules/.pnpm/pako@1.0.11/node_modules/pako/lib/zlib/crc32.js"(exports, module2) {
    "use strict";
    function makeTable() {
      var c, table2 = [];
      for (var n = 0; n < 256; n++) {
        c = n;
        for (var k = 0; k < 8; k++) {
          c = c & 1 ? 3988292384 ^ c >>> 1 : c >>> 1;
        }
        table2[n] = c;
      }
      return table2;
    }
    var crcTable = makeTable();
    function crc322(crc, buf2, len, pos) {
      var t2 = crcTable, end = pos + len;
      crc ^= -1;
      for (var i = pos; i < end; i++) {
        crc = crc >>> 8 ^ t2[(crc ^ buf2[i]) & 255];
      }
      return crc ^ -1;
    }
    module2.exports = crc322;
  }
});

// node_modules/.pnpm/pako@1.0.11/node_modules/pako/lib/zlib/messages.js
var require_messages = __commonJS({
  "node_modules/.pnpm/pako@1.0.11/node_modules/pako/lib/zlib/messages.js"(exports, module2) {
    "use strict";
    module2.exports = {
      2: "need dictionary",
      /* Z_NEED_DICT       2  */
      1: "stream end",
      /* Z_STREAM_END      1  */
      0: "",
      /* Z_OK              0  */
      "-1": "file error",
      /* Z_ERRNO         (-1) */
      "-2": "stream error",
      /* Z_STREAM_ERROR  (-2) */
      "-3": "data error",
      /* Z_DATA_ERROR    (-3) */
      "-4": "insufficient memory",
      /* Z_MEM_ERROR     (-4) */
      "-5": "buffer error",
      /* Z_BUF_ERROR     (-5) */
      "-6": "incompatible version"
      /* Z_VERSION_ERROR (-6) */
    };
  }
});

// node_modules/.pnpm/pako@1.0.11/node_modules/pako/lib/zlib/deflate.js
var require_deflate = __commonJS({
  "node_modules/.pnpm/pako@1.0.11/node_modules/pako/lib/zlib/deflate.js"(exports) {
    "use strict";
    var utils = require_common();
    var trees = require_trees();
    var adler32 = require_adler32();
    var crc322 = require_crc32();
    var msg = require_messages();
    var Z_NO_FLUSH = 0;
    var Z_PARTIAL_FLUSH = 1;
    var Z_FULL_FLUSH = 3;
    var Z_FINISH = 4;
    var Z_BLOCK = 5;
    var Z_OK = 0;
    var Z_STREAM_END = 1;
    var Z_STREAM_ERROR = -2;
    var Z_DATA_ERROR = -3;
    var Z_BUF_ERROR = -5;
    var Z_DEFAULT_COMPRESSION = -1;
    var Z_FILTERED = 1;
    var Z_HUFFMAN_ONLY = 2;
    var Z_RLE = 3;
    var Z_FIXED = 4;
    var Z_DEFAULT_STRATEGY = 0;
    var Z_UNKNOWN = 2;
    var Z_DEFLATED = 8;
    var MAX_MEM_LEVEL = 9;
    var MAX_WBITS = 15;
    var DEF_MEM_LEVEL = 8;
    var LENGTH_CODES = 29;
    var LITERALS = 256;
    var L_CODES = LITERALS + 1 + LENGTH_CODES;
    var D_CODES = 30;
    var BL_CODES = 19;
    var HEAP_SIZE = 2 * L_CODES + 1;
    var MAX_BITS = 15;
    var MIN_MATCH = 3;
    var MAX_MATCH = 258;
    var MIN_LOOKAHEAD = MAX_MATCH + MIN_MATCH + 1;
    var PRESET_DICT = 32;
    var INIT_STATE = 42;
    var EXTRA_STATE = 69;
    var NAME_STATE = 73;
    var COMMENT_STATE = 91;
    var HCRC_STATE = 103;
    var BUSY_STATE = 113;
    var FINISH_STATE = 666;
    var BS_NEED_MORE = 1;
    var BS_BLOCK_DONE = 2;
    var BS_FINISH_STARTED = 3;
    var BS_FINISH_DONE = 4;
    var OS_CODE = 3;
    function err(strm, errorCode) {
      strm.msg = msg[errorCode];
      return errorCode;
    }
    function rank(f) {
      return (f << 1) - (f > 4 ? 9 : 0);
    }
    function zero(buf2) {
      var len = buf2.length;
      while (--len >= 0) {
        buf2[len] = 0;
      }
    }
    function flush_pending(strm) {
      var s = strm.state;
      var len = s.pending;
      if (len > strm.avail_out) {
        len = strm.avail_out;
      }
      if (len === 0) {
        return;
      }
      utils.arraySet(strm.output, s.pending_buf, s.pending_out, len, strm.next_out);
      strm.next_out += len;
      s.pending_out += len;
      strm.total_out += len;
      strm.avail_out -= len;
      s.pending -= len;
      if (s.pending === 0) {
        s.pending_out = 0;
      }
    }
    function flush_block_only(s, last2) {
      trees._tr_flush_block(s, s.block_start >= 0 ? s.block_start : -1, s.strstart - s.block_start, last2);
      s.block_start = s.strstart;
      flush_pending(s.strm);
    }
    function put_byte(s, b) {
      s.pending_buf[s.pending++] = b;
    }
    function putShortMSB(s, b) {
      s.pending_buf[s.pending++] = b >>> 8 & 255;
      s.pending_buf[s.pending++] = b & 255;
    }
    function read_buf(strm, buf2, start, size) {
      var len = strm.avail_in;
      if (len > size) {
        len = size;
      }
      if (len === 0) {
        return 0;
      }
      strm.avail_in -= len;
      utils.arraySet(buf2, strm.input, strm.next_in, len, start);
      if (strm.state.wrap === 1) {
        strm.adler = adler32(strm.adler, buf2, len, start);
      } else if (strm.state.wrap === 2) {
        strm.adler = crc322(strm.adler, buf2, len, start);
      }
      strm.next_in += len;
      strm.total_in += len;
      return len;
    }
    function longest_match(s, cur_match) {
      var chain_length = s.max_chain_length;
      var scan2 = s.strstart;
      var match;
      var len;
      var best_len = s.prev_length;
      var nice_match = s.nice_match;
      var limit = s.strstart > s.w_size - MIN_LOOKAHEAD ? s.strstart - (s.w_size - MIN_LOOKAHEAD) : 0;
      var _win = s.window;
      var wmask = s.w_mask;
      var prev = s.prev;
      var strend = s.strstart + MAX_MATCH;
      var scan_end1 = _win[scan2 + best_len - 1];
      var scan_end = _win[scan2 + best_len];
      if (s.prev_length >= s.good_match) {
        chain_length >>= 2;
      }
      if (nice_match > s.lookahead) {
        nice_match = s.lookahead;
      }
      do {
        match = cur_match;
        if (_win[match + best_len] !== scan_end || _win[match + best_len - 1] !== scan_end1 || _win[match] !== _win[scan2] || _win[++match] !== _win[scan2 + 1]) {
          continue;
        }
        scan2 += 2;
        match++;
        do {
        } while (_win[++scan2] === _win[++match] && _win[++scan2] === _win[++match] && _win[++scan2] === _win[++match] && _win[++scan2] === _win[++match] && _win[++scan2] === _win[++match] && _win[++scan2] === _win[++match] && _win[++scan2] === _win[++match] && _win[++scan2] === _win[++match] && scan2 < strend);
        len = MAX_MATCH - (strend - scan2);
        scan2 = strend - MAX_MATCH;
        if (len > best_len) {
          s.match_start = cur_match;
          best_len = len;
          if (len >= nice_match) {
            break;
          }
          scan_end1 = _win[scan2 + best_len - 1];
          scan_end = _win[scan2 + best_len];
        }
      } while ((cur_match = prev[cur_match & wmask]) > limit && --chain_length !== 0);
      if (best_len <= s.lookahead) {
        return best_len;
      }
      return s.lookahead;
    }
    function fill_window(s) {
      var _w_size = s.w_size;
      var p, n, m, more, str;
      do {
        more = s.window_size - s.lookahead - s.strstart;
        if (s.strstart >= _w_size + (_w_size - MIN_LOOKAHEAD)) {
          utils.arraySet(s.window, s.window, _w_size, _w_size, 0);
          s.match_start -= _w_size;
          s.strstart -= _w_size;
          s.block_start -= _w_size;
          n = s.hash_size;
          p = n;
          do {
            m = s.head[--p];
            s.head[p] = m >= _w_size ? m - _w_size : 0;
          } while (--n);
          n = _w_size;
          p = n;
          do {
            m = s.prev[--p];
            s.prev[p] = m >= _w_size ? m - _w_size : 0;
          } while (--n);
          more += _w_size;
        }
        if (s.strm.avail_in === 0) {
          break;
        }
        n = read_buf(s.strm, s.window, s.strstart + s.lookahead, more);
        s.lookahead += n;
        if (s.lookahead + s.insert >= MIN_MATCH) {
          str = s.strstart - s.insert;
          s.ins_h = s.window[str];
          s.ins_h = (s.ins_h << s.hash_shift ^ s.window[str + 1]) & s.hash_mask;
          while (s.insert) {
            s.ins_h = (s.ins_h << s.hash_shift ^ s.window[str + MIN_MATCH - 1]) & s.hash_mask;
            s.prev[str & s.w_mask] = s.head[s.ins_h];
            s.head[s.ins_h] = str;
            str++;
            s.insert--;
            if (s.lookahead + s.insert < MIN_MATCH) {
              break;
            }
          }
        }
      } while (s.lookahead < MIN_LOOKAHEAD && s.strm.avail_in !== 0);
    }
    function deflate_stored(s, flush) {
      var max_block_size = 65535;
      if (max_block_size > s.pending_buf_size - 5) {
        max_block_size = s.pending_buf_size - 5;
      }
      for (; ; ) {
        if (s.lookahead <= 1) {
          fill_window(s);
          if (s.lookahead === 0 && flush === Z_NO_FLUSH) {
            return BS_NEED_MORE;
          }
          if (s.lookahead === 0) {
            break;
          }
        }
        s.strstart += s.lookahead;
        s.lookahead = 0;
        var max_start = s.block_start + max_block_size;
        if (s.strstart === 0 || s.strstart >= max_start) {
          s.lookahead = s.strstart - max_start;
          s.strstart = max_start;
          flush_block_only(s, false);
          if (s.strm.avail_out === 0) {
            return BS_NEED_MORE;
          }
        }
        if (s.strstart - s.block_start >= s.w_size - MIN_LOOKAHEAD) {
          flush_block_only(s, false);
          if (s.strm.avail_out === 0) {
            return BS_NEED_MORE;
          }
        }
      }
      s.insert = 0;
      if (flush === Z_FINISH) {
        flush_block_only(s, true);
        if (s.strm.avail_out === 0) {
          return BS_FINISH_STARTED;
        }
        return BS_FINISH_DONE;
      }
      if (s.strstart > s.block_start) {
        flush_block_only(s, false);
        if (s.strm.avail_out === 0) {
          return BS_NEED_MORE;
        }
      }
      return BS_NEED_MORE;
    }
    function deflate_fast(s, flush) {
      var hash_head;
      var bflush;
      for (; ; ) {
        if (s.lookahead < MIN_LOOKAHEAD) {
          fill_window(s);
          if (s.lookahead < MIN_LOOKAHEAD && flush === Z_NO_FLUSH) {
            return BS_NEED_MORE;
          }
          if (s.lookahead === 0) {
            break;
          }
        }
        hash_head = 0;
        if (s.lookahead >= MIN_MATCH) {
          s.ins_h = (s.ins_h << s.hash_shift ^ s.window[s.strstart + MIN_MATCH - 1]) & s.hash_mask;
          hash_head = s.prev[s.strstart & s.w_mask] = s.head[s.ins_h];
          s.head[s.ins_h] = s.strstart;
        }
        if (hash_head !== 0 && s.strstart - hash_head <= s.w_size - MIN_LOOKAHEAD) {
          s.match_length = longest_match(s, hash_head);
        }
        if (s.match_length >= MIN_MATCH) {
          bflush = trees._tr_tally(s, s.strstart - s.match_start, s.match_length - MIN_MATCH);
          s.lookahead -= s.match_length;
          if (s.match_length <= s.max_lazy_match && s.lookahead >= MIN_MATCH) {
            s.match_length--;
            do {
              s.strstart++;
              s.ins_h = (s.ins_h << s.hash_shift ^ s.window[s.strstart + MIN_MATCH - 1]) & s.hash_mask;
              hash_head = s.prev[s.strstart & s.w_mask] = s.head[s.ins_h];
              s.head[s.ins_h] = s.strstart;
            } while (--s.match_length !== 0);
            s.strstart++;
          } else {
            s.strstart += s.match_length;
            s.match_length = 0;
            s.ins_h = s.window[s.strstart];
            s.ins_h = (s.ins_h << s.hash_shift ^ s.window[s.strstart + 1]) & s.hash_mask;
          }
        } else {
          bflush = trees._tr_tally(s, 0, s.window[s.strstart]);
          s.lookahead--;
          s.strstart++;
        }
        if (bflush) {
          flush_block_only(s, false);
          if (s.strm.avail_out === 0) {
            return BS_NEED_MORE;
          }
        }
      }
      s.insert = s.strstart < MIN_MATCH - 1 ? s.strstart : MIN_MATCH - 1;
      if (flush === Z_FINISH) {
        flush_block_only(s, true);
        if (s.strm.avail_out === 0) {
          return BS_FINISH_STARTED;
        }
        return BS_FINISH_DONE;
      }
      if (s.last_lit) {
        flush_block_only(s, false);
        if (s.strm.avail_out === 0) {
          return BS_NEED_MORE;
        }
      }
      return BS_BLOCK_DONE;
    }
    function deflate_slow(s, flush) {
      var hash_head;
      var bflush;
      var max_insert;
      for (; ; ) {
        if (s.lookahead < MIN_LOOKAHEAD) {
          fill_window(s);
          if (s.lookahead < MIN_LOOKAHEAD && flush === Z_NO_FLUSH) {
            return BS_NEED_MORE;
          }
          if (s.lookahead === 0) {
            break;
          }
        }
        hash_head = 0;
        if (s.lookahead >= MIN_MATCH) {
          s.ins_h = (s.ins_h << s.hash_shift ^ s.window[s.strstart + MIN_MATCH - 1]) & s.hash_mask;
          hash_head = s.prev[s.strstart & s.w_mask] = s.head[s.ins_h];
          s.head[s.ins_h] = s.strstart;
        }
        s.prev_length = s.match_length;
        s.prev_match = s.match_start;
        s.match_length = MIN_MATCH - 1;
        if (hash_head !== 0 && s.prev_length < s.max_lazy_match && s.strstart - hash_head <= s.w_size - MIN_LOOKAHEAD) {
          s.match_length = longest_match(s, hash_head);
          if (s.match_length <= 5 && (s.strategy === Z_FILTERED || s.match_length === MIN_MATCH && s.strstart - s.match_start > 4096)) {
            s.match_length = MIN_MATCH - 1;
          }
        }
        if (s.prev_length >= MIN_MATCH && s.match_length <= s.prev_length) {
          max_insert = s.strstart + s.lookahead - MIN_MATCH;
          bflush = trees._tr_tally(s, s.strstart - 1 - s.prev_match, s.prev_length - MIN_MATCH);
          s.lookahead -= s.prev_length - 1;
          s.prev_length -= 2;
          do {
            if (++s.strstart <= max_insert) {
              s.ins_h = (s.ins_h << s.hash_shift ^ s.window[s.strstart + MIN_MATCH - 1]) & s.hash_mask;
              hash_head = s.prev[s.strstart & s.w_mask] = s.head[s.ins_h];
              s.head[s.ins_h] = s.strstart;
            }
          } while (--s.prev_length !== 0);
          s.match_available = 0;
          s.match_length = MIN_MATCH - 1;
          s.strstart++;
          if (bflush) {
            flush_block_only(s, false);
            if (s.strm.avail_out === 0) {
              return BS_NEED_MORE;
            }
          }
        } else if (s.match_available) {
          bflush = trees._tr_tally(s, 0, s.window[s.strstart - 1]);
          if (bflush) {
            flush_block_only(s, false);
          }
          s.strstart++;
          s.lookahead--;
          if (s.strm.avail_out === 0) {
            return BS_NEED_MORE;
          }
        } else {
          s.match_available = 1;
          s.strstart++;
          s.lookahead--;
        }
      }
      if (s.match_available) {
        bflush = trees._tr_tally(s, 0, s.window[s.strstart - 1]);
        s.match_available = 0;
      }
      s.insert = s.strstart < MIN_MATCH - 1 ? s.strstart : MIN_MATCH - 1;
      if (flush === Z_FINISH) {
        flush_block_only(s, true);
        if (s.strm.avail_out === 0) {
          return BS_FINISH_STARTED;
        }
        return BS_FINISH_DONE;
      }
      if (s.last_lit) {
        flush_block_only(s, false);
        if (s.strm.avail_out === 0) {
          return BS_NEED_MORE;
        }
      }
      return BS_BLOCK_DONE;
    }
    function deflate_rle(s, flush) {
      var bflush;
      var prev;
      var scan2, strend;
      var _win = s.window;
      for (; ; ) {
        if (s.lookahead <= MAX_MATCH) {
          fill_window(s);
          if (s.lookahead <= MAX_MATCH && flush === Z_NO_FLUSH) {
            return BS_NEED_MORE;
          }
          if (s.lookahead === 0) {
            break;
          }
        }
        s.match_length = 0;
        if (s.lookahead >= MIN_MATCH && s.strstart > 0) {
          scan2 = s.strstart - 1;
          prev = _win[scan2];
          if (prev === _win[++scan2] && prev === _win[++scan2] && prev === _win[++scan2]) {
            strend = s.strstart + MAX_MATCH;
            do {
            } while (prev === _win[++scan2] && prev === _win[++scan2] && prev === _win[++scan2] && prev === _win[++scan2] && prev === _win[++scan2] && prev === _win[++scan2] && prev === _win[++scan2] && prev === _win[++scan2] && scan2 < strend);
            s.match_length = MAX_MATCH - (strend - scan2);
            if (s.match_length > s.lookahead) {
              s.match_length = s.lookahead;
            }
          }
        }
        if (s.match_length >= MIN_MATCH) {
          bflush = trees._tr_tally(s, 1, s.match_length - MIN_MATCH);
          s.lookahead -= s.match_length;
          s.strstart += s.match_length;
          s.match_length = 0;
        } else {
          bflush = trees._tr_tally(s, 0, s.window[s.strstart]);
          s.lookahead--;
          s.strstart++;
        }
        if (bflush) {
          flush_block_only(s, false);
          if (s.strm.avail_out === 0) {
            return BS_NEED_MORE;
          }
        }
      }
      s.insert = 0;
      if (flush === Z_FINISH) {
        flush_block_only(s, true);
        if (s.strm.avail_out === 0) {
          return BS_FINISH_STARTED;
        }
        return BS_FINISH_DONE;
      }
      if (s.last_lit) {
        flush_block_only(s, false);
        if (s.strm.avail_out === 0) {
          return BS_NEED_MORE;
        }
      }
      return BS_BLOCK_DONE;
    }
    function deflate_huff(s, flush) {
      var bflush;
      for (; ; ) {
        if (s.lookahead === 0) {
          fill_window(s);
          if (s.lookahead === 0) {
            if (flush === Z_NO_FLUSH) {
              return BS_NEED_MORE;
            }
            break;
          }
        }
        s.match_length = 0;
        bflush = trees._tr_tally(s, 0, s.window[s.strstart]);
        s.lookahead--;
        s.strstart++;
        if (bflush) {
          flush_block_only(s, false);
          if (s.strm.avail_out === 0) {
            return BS_NEED_MORE;
          }
        }
      }
      s.insert = 0;
      if (flush === Z_FINISH) {
        flush_block_only(s, true);
        if (s.strm.avail_out === 0) {
          return BS_FINISH_STARTED;
        }
        return BS_FINISH_DONE;
      }
      if (s.last_lit) {
        flush_block_only(s, false);
        if (s.strm.avail_out === 0) {
          return BS_NEED_MORE;
        }
      }
      return BS_BLOCK_DONE;
    }
    function Config(good_length, max_lazy, nice_length, max_chain, func) {
      this.good_length = good_length;
      this.max_lazy = max_lazy;
      this.nice_length = nice_length;
      this.max_chain = max_chain;
      this.func = func;
    }
    var configuration_table;
    configuration_table = [
      /*      good lazy nice chain */
      new Config(0, 0, 0, 0, deflate_stored),
      /* 0 store only */
      new Config(4, 4, 8, 4, deflate_fast),
      /* 1 max speed, no lazy matches */
      new Config(4, 5, 16, 8, deflate_fast),
      /* 2 */
      new Config(4, 6, 32, 32, deflate_fast),
      /* 3 */
      new Config(4, 4, 16, 16, deflate_slow),
      /* 4 lazy matches */
      new Config(8, 16, 32, 32, deflate_slow),
      /* 5 */
      new Config(8, 16, 128, 128, deflate_slow),
      /* 6 */
      new Config(8, 32, 128, 256, deflate_slow),
      /* 7 */
      new Config(32, 128, 258, 1024, deflate_slow),
      /* 8 */
      new Config(32, 258, 258, 4096, deflate_slow)
      /* 9 max compression */
    ];
    function lm_init(s) {
      s.window_size = 2 * s.w_size;
      zero(s.head);
      s.max_lazy_match = configuration_table[s.level].max_lazy;
      s.good_match = configuration_table[s.level].good_length;
      s.nice_match = configuration_table[s.level].nice_length;
      s.max_chain_length = configuration_table[s.level].max_chain;
      s.strstart = 0;
      s.block_start = 0;
      s.lookahead = 0;
      s.insert = 0;
      s.match_length = s.prev_length = MIN_MATCH - 1;
      s.match_available = 0;
      s.ins_h = 0;
    }
    function DeflateState() {
      this.strm = null;
      this.status = 0;
      this.pending_buf = null;
      this.pending_buf_size = 0;
      this.pending_out = 0;
      this.pending = 0;
      this.wrap = 0;
      this.gzhead = null;
      this.gzindex = 0;
      this.method = Z_DEFLATED;
      this.last_flush = -1;
      this.w_size = 0;
      this.w_bits = 0;
      this.w_mask = 0;
      this.window = null;
      this.window_size = 0;
      this.prev = null;
      this.head = null;
      this.ins_h = 0;
      this.hash_size = 0;
      this.hash_bits = 0;
      this.hash_mask = 0;
      this.hash_shift = 0;
      this.block_start = 0;
      this.match_length = 0;
      this.prev_match = 0;
      this.match_available = 0;
      this.strstart = 0;
      this.match_start = 0;
      this.lookahead = 0;
      this.prev_length = 0;
      this.max_chain_length = 0;
      this.max_lazy_match = 0;
      this.level = 0;
      this.strategy = 0;
      this.good_match = 0;
      this.nice_match = 0;
      this.dyn_ltree = new utils.Buf16(HEAP_SIZE * 2);
      this.dyn_dtree = new utils.Buf16((2 * D_CODES + 1) * 2);
      this.bl_tree = new utils.Buf16((2 * BL_CODES + 1) * 2);
      zero(this.dyn_ltree);
      zero(this.dyn_dtree);
      zero(this.bl_tree);
      this.l_desc = null;
      this.d_desc = null;
      this.bl_desc = null;
      this.bl_count = new utils.Buf16(MAX_BITS + 1);
      this.heap = new utils.Buf16(2 * L_CODES + 1);
      zero(this.heap);
      this.heap_len = 0;
      this.heap_max = 0;
      this.depth = new utils.Buf16(2 * L_CODES + 1);
      zero(this.depth);
      this.l_buf = 0;
      this.lit_bufsize = 0;
      this.last_lit = 0;
      this.d_buf = 0;
      this.opt_len = 0;
      this.static_len = 0;
      this.matches = 0;
      this.insert = 0;
      this.bi_buf = 0;
      this.bi_valid = 0;
    }
    function deflateResetKeep(strm) {
      var s;
      if (!strm || !strm.state) {
        return err(strm, Z_STREAM_ERROR);
      }
      strm.total_in = strm.total_out = 0;
      strm.data_type = Z_UNKNOWN;
      s = strm.state;
      s.pending = 0;
      s.pending_out = 0;
      if (s.wrap < 0) {
        s.wrap = -s.wrap;
      }
      s.status = s.wrap ? INIT_STATE : BUSY_STATE;
      strm.adler = s.wrap === 2 ? 0 : 1;
      s.last_flush = Z_NO_FLUSH;
      trees._tr_init(s);
      return Z_OK;
    }
    function deflateReset(strm) {
      var ret = deflateResetKeep(strm);
      if (ret === Z_OK) {
        lm_init(strm.state);
      }
      return ret;
    }
    function deflateSetHeader(strm, head) {
      if (!strm || !strm.state) {
        return Z_STREAM_ERROR;
      }
      if (strm.state.wrap !== 2) {
        return Z_STREAM_ERROR;
      }
      strm.state.gzhead = head;
      return Z_OK;
    }
    function deflateInit2(strm, level, method, windowBits, memLevel, strategy) {
      if (!strm) {
        return Z_STREAM_ERROR;
      }
      var wrap = 1;
      if (level === Z_DEFAULT_COMPRESSION) {
        level = 6;
      }
      if (windowBits < 0) {
        wrap = 0;
        windowBits = -windowBits;
      } else if (windowBits > 15) {
        wrap = 2;
        windowBits -= 16;
      }
      if (memLevel < 1 || memLevel > MAX_MEM_LEVEL || method !== Z_DEFLATED || windowBits < 8 || windowBits > 15 || level < 0 || level > 9 || strategy < 0 || strategy > Z_FIXED) {
        return err(strm, Z_STREAM_ERROR);
      }
      if (windowBits === 8) {
        windowBits = 9;
      }
      var s = new DeflateState();
      strm.state = s;
      s.strm = strm;
      s.wrap = wrap;
      s.gzhead = null;
      s.w_bits = windowBits;
      s.w_size = 1 << s.w_bits;
      s.w_mask = s.w_size - 1;
      s.hash_bits = memLevel + 7;
      s.hash_size = 1 << s.hash_bits;
      s.hash_mask = s.hash_size - 1;
      s.hash_shift = ~~((s.hash_bits + MIN_MATCH - 1) / MIN_MATCH);
      s.window = new utils.Buf8(s.w_size * 2);
      s.head = new utils.Buf16(s.hash_size);
      s.prev = new utils.Buf16(s.w_size);
      s.lit_bufsize = 1 << memLevel + 6;
      s.pending_buf_size = s.lit_bufsize * 4;
      s.pending_buf = new utils.Buf8(s.pending_buf_size);
      s.d_buf = 1 * s.lit_bufsize;
      s.l_buf = (1 + 2) * s.lit_bufsize;
      s.level = level;
      s.strategy = strategy;
      s.method = method;
      return deflateReset(strm);
    }
    function deflateInit(strm, level) {
      return deflateInit2(strm, level, Z_DEFLATED, MAX_WBITS, DEF_MEM_LEVEL, Z_DEFAULT_STRATEGY);
    }
    function deflate(strm, flush) {
      var old_flush, s;
      var beg, val;
      if (!strm || !strm.state || flush > Z_BLOCK || flush < 0) {
        return strm ? err(strm, Z_STREAM_ERROR) : Z_STREAM_ERROR;
      }
      s = strm.state;
      if (!strm.output || !strm.input && strm.avail_in !== 0 || s.status === FINISH_STATE && flush !== Z_FINISH) {
        return err(strm, strm.avail_out === 0 ? Z_BUF_ERROR : Z_STREAM_ERROR);
      }
      s.strm = strm;
      old_flush = s.last_flush;
      s.last_flush = flush;
      if (s.status === INIT_STATE) {
        if (s.wrap === 2) {
          strm.adler = 0;
          put_byte(s, 31);
          put_byte(s, 139);
          put_byte(s, 8);
          if (!s.gzhead) {
            put_byte(s, 0);
            put_byte(s, 0);
            put_byte(s, 0);
            put_byte(s, 0);
            put_byte(s, 0);
            put_byte(s, s.level === 9 ? 2 : s.strategy >= Z_HUFFMAN_ONLY || s.level < 2 ? 4 : 0);
            put_byte(s, OS_CODE);
            s.status = BUSY_STATE;
          } else {
            put_byte(
              s,
              (s.gzhead.text ? 1 : 0) + (s.gzhead.hcrc ? 2 : 0) + (!s.gzhead.extra ? 0 : 4) + (!s.gzhead.name ? 0 : 8) + (!s.gzhead.comment ? 0 : 16)
            );
            put_byte(s, s.gzhead.time & 255);
            put_byte(s, s.gzhead.time >> 8 & 255);
            put_byte(s, s.gzhead.time >> 16 & 255);
            put_byte(s, s.gzhead.time >> 24 & 255);
            put_byte(s, s.level === 9 ? 2 : s.strategy >= Z_HUFFMAN_ONLY || s.level < 2 ? 4 : 0);
            put_byte(s, s.gzhead.os & 255);
            if (s.gzhead.extra && s.gzhead.extra.length) {
              put_byte(s, s.gzhead.extra.length & 255);
              put_byte(s, s.gzhead.extra.length >> 8 & 255);
            }
            if (s.gzhead.hcrc) {
              strm.adler = crc322(strm.adler, s.pending_buf, s.pending, 0);
            }
            s.gzindex = 0;
            s.status = EXTRA_STATE;
          }
        } else {
          var header = Z_DEFLATED + (s.w_bits - 8 << 4) << 8;
          var level_flags = -1;
          if (s.strategy >= Z_HUFFMAN_ONLY || s.level < 2) {
            level_flags = 0;
          } else if (s.level < 6) {
            level_flags = 1;
          } else if (s.level === 6) {
            level_flags = 2;
          } else {
            level_flags = 3;
          }
          header |= level_flags << 6;
          if (s.strstart !== 0) {
            header |= PRESET_DICT;
          }
          header += 31 - header % 31;
          s.status = BUSY_STATE;
          putShortMSB(s, header);
          if (s.strstart !== 0) {
            putShortMSB(s, strm.adler >>> 16);
            putShortMSB(s, strm.adler & 65535);
          }
          strm.adler = 1;
        }
      }
      if (s.status === EXTRA_STATE) {
        if (s.gzhead.extra) {
          beg = s.pending;
          while (s.gzindex < (s.gzhead.extra.length & 65535)) {
            if (s.pending === s.pending_buf_size) {
              if (s.gzhead.hcrc && s.pending > beg) {
                strm.adler = crc322(strm.adler, s.pending_buf, s.pending - beg, beg);
              }
              flush_pending(strm);
              beg = s.pending;
              if (s.pending === s.pending_buf_size) {
                break;
              }
            }
            put_byte(s, s.gzhead.extra[s.gzindex] & 255);
            s.gzindex++;
          }
          if (s.gzhead.hcrc && s.pending > beg) {
            strm.adler = crc322(strm.adler, s.pending_buf, s.pending - beg, beg);
          }
          if (s.gzindex === s.gzhead.extra.length) {
            s.gzindex = 0;
            s.status = NAME_STATE;
          }
        } else {
          s.status = NAME_STATE;
        }
      }
      if (s.status === NAME_STATE) {
        if (s.gzhead.name) {
          beg = s.pending;
          do {
            if (s.pending === s.pending_buf_size) {
              if (s.gzhead.hcrc && s.pending > beg) {
                strm.adler = crc322(strm.adler, s.pending_buf, s.pending - beg, beg);
              }
              flush_pending(strm);
              beg = s.pending;
              if (s.pending === s.pending_buf_size) {
                val = 1;
                break;
              }
            }
            if (s.gzindex < s.gzhead.name.length) {
              val = s.gzhead.name.charCodeAt(s.gzindex++) & 255;
            } else {
              val = 0;
            }
            put_byte(s, val);
          } while (val !== 0);
          if (s.gzhead.hcrc && s.pending > beg) {
            strm.adler = crc322(strm.adler, s.pending_buf, s.pending - beg, beg);
          }
          if (val === 0) {
            s.gzindex = 0;
            s.status = COMMENT_STATE;
          }
        } else {
          s.status = COMMENT_STATE;
        }
      }
      if (s.status === COMMENT_STATE) {
        if (s.gzhead.comment) {
          beg = s.pending;
          do {
            if (s.pending === s.pending_buf_size) {
              if (s.gzhead.hcrc && s.pending > beg) {
                strm.adler = crc322(strm.adler, s.pending_buf, s.pending - beg, beg);
              }
              flush_pending(strm);
              beg = s.pending;
              if (s.pending === s.pending_buf_size) {
                val = 1;
                break;
              }
            }
            if (s.gzindex < s.gzhead.comment.length) {
              val = s.gzhead.comment.charCodeAt(s.gzindex++) & 255;
            } else {
              val = 0;
            }
            put_byte(s, val);
          } while (val !== 0);
          if (s.gzhead.hcrc && s.pending > beg) {
            strm.adler = crc322(strm.adler, s.pending_buf, s.pending - beg, beg);
          }
          if (val === 0) {
            s.status = HCRC_STATE;
          }
        } else {
          s.status = HCRC_STATE;
        }
      }
      if (s.status === HCRC_STATE) {
        if (s.gzhead.hcrc) {
          if (s.pending + 2 > s.pending_buf_size) {
            flush_pending(strm);
          }
          if (s.pending + 2 <= s.pending_buf_size) {
            put_byte(s, strm.adler & 255);
            put_byte(s, strm.adler >> 8 & 255);
            strm.adler = 0;
            s.status = BUSY_STATE;
          }
        } else {
          s.status = BUSY_STATE;
        }
      }
      if (s.pending !== 0) {
        flush_pending(strm);
        if (strm.avail_out === 0) {
          s.last_flush = -1;
          return Z_OK;
        }
      } else if (strm.avail_in === 0 && rank(flush) <= rank(old_flush) && flush !== Z_FINISH) {
        return err(strm, Z_BUF_ERROR);
      }
      if (s.status === FINISH_STATE && strm.avail_in !== 0) {
        return err(strm, Z_BUF_ERROR);
      }
      if (strm.avail_in !== 0 || s.lookahead !== 0 || flush !== Z_NO_FLUSH && s.status !== FINISH_STATE) {
        var bstate = s.strategy === Z_HUFFMAN_ONLY ? deflate_huff(s, flush) : s.strategy === Z_RLE ? deflate_rle(s, flush) : configuration_table[s.level].func(s, flush);
        if (bstate === BS_FINISH_STARTED || bstate === BS_FINISH_DONE) {
          s.status = FINISH_STATE;
        }
        if (bstate === BS_NEED_MORE || bstate === BS_FINISH_STARTED) {
          if (strm.avail_out === 0) {
            s.last_flush = -1;
          }
          return Z_OK;
        }
        if (bstate === BS_BLOCK_DONE) {
          if (flush === Z_PARTIAL_FLUSH) {
            trees._tr_align(s);
          } else if (flush !== Z_BLOCK) {
            trees._tr_stored_block(s, 0, 0, false);
            if (flush === Z_FULL_FLUSH) {
              zero(s.head);
              if (s.lookahead === 0) {
                s.strstart = 0;
                s.block_start = 0;
                s.insert = 0;
              }
            }
          }
          flush_pending(strm);
          if (strm.avail_out === 0) {
            s.last_flush = -1;
            return Z_OK;
          }
        }
      }
      if (flush !== Z_FINISH) {
        return Z_OK;
      }
      if (s.wrap <= 0) {
        return Z_STREAM_END;
      }
      if (s.wrap === 2) {
        put_byte(s, strm.adler & 255);
        put_byte(s, strm.adler >> 8 & 255);
        put_byte(s, strm.adler >> 16 & 255);
        put_byte(s, strm.adler >> 24 & 255);
        put_byte(s, strm.total_in & 255);
        put_byte(s, strm.total_in >> 8 & 255);
        put_byte(s, strm.total_in >> 16 & 255);
        put_byte(s, strm.total_in >> 24 & 255);
      } else {
        putShortMSB(s, strm.adler >>> 16);
        putShortMSB(s, strm.adler & 65535);
      }
      flush_pending(strm);
      if (s.wrap > 0) {
        s.wrap = -s.wrap;
      }
      return s.pending !== 0 ? Z_OK : Z_STREAM_END;
    }
    function deflateEnd(strm) {
      var status;
      if (!strm || !strm.state) {
        return Z_STREAM_ERROR;
      }
      status = strm.state.status;
      if (status !== INIT_STATE && status !== EXTRA_STATE && status !== NAME_STATE && status !== COMMENT_STATE && status !== HCRC_STATE && status !== BUSY_STATE && status !== FINISH_STATE) {
        return err(strm, Z_STREAM_ERROR);
      }
      strm.state = null;
      return status === BUSY_STATE ? err(strm, Z_DATA_ERROR) : Z_OK;
    }
    function deflateSetDictionary(strm, dictionary) {
      var dictLength = dictionary.length;
      var s;
      var str, n;
      var wrap;
      var avail;
      var next2;
      var input;
      var tmpDict;
      if (!strm || !strm.state) {
        return Z_STREAM_ERROR;
      }
      s = strm.state;
      wrap = s.wrap;
      if (wrap === 2 || wrap === 1 && s.status !== INIT_STATE || s.lookahead) {
        return Z_STREAM_ERROR;
      }
      if (wrap === 1) {
        strm.adler = adler32(strm.adler, dictionary, dictLength, 0);
      }
      s.wrap = 0;
      if (dictLength >= s.w_size) {
        if (wrap === 0) {
          zero(s.head);
          s.strstart = 0;
          s.block_start = 0;
          s.insert = 0;
        }
        tmpDict = new utils.Buf8(s.w_size);
        utils.arraySet(tmpDict, dictionary, dictLength - s.w_size, s.w_size, 0);
        dictionary = tmpDict;
        dictLength = s.w_size;
      }
      avail = strm.avail_in;
      next2 = strm.next_in;
      input = strm.input;
      strm.avail_in = dictLength;
      strm.next_in = 0;
      strm.input = dictionary;
      fill_window(s);
      while (s.lookahead >= MIN_MATCH) {
        str = s.strstart;
        n = s.lookahead - (MIN_MATCH - 1);
        do {
          s.ins_h = (s.ins_h << s.hash_shift ^ s.window[str + MIN_MATCH - 1]) & s.hash_mask;
          s.prev[str & s.w_mask] = s.head[s.ins_h];
          s.head[s.ins_h] = str;
          str++;
        } while (--n);
        s.strstart = str;
        s.lookahead = MIN_MATCH - 1;
        fill_window(s);
      }
      s.strstart += s.lookahead;
      s.block_start = s.strstart;
      s.insert = s.lookahead;
      s.lookahead = 0;
      s.match_length = s.prev_length = MIN_MATCH - 1;
      s.match_available = 0;
      strm.next_in = next2;
      strm.input = input;
      strm.avail_in = avail;
      s.wrap = wrap;
      return Z_OK;
    }
    exports.deflateInit = deflateInit;
    exports.deflateInit2 = deflateInit2;
    exports.deflateReset = deflateReset;
    exports.deflateResetKeep = deflateResetKeep;
    exports.deflateSetHeader = deflateSetHeader;
    exports.deflate = deflate;
    exports.deflateEnd = deflateEnd;
    exports.deflateSetDictionary = deflateSetDictionary;
    exports.deflateInfo = "pako deflate (from Nodeca project)";
  }
});

// node_modules/.pnpm/pako@1.0.11/node_modules/pako/lib/utils/strings.js
var require_strings = __commonJS({
  "node_modules/.pnpm/pako@1.0.11/node_modules/pako/lib/utils/strings.js"(exports) {
    "use strict";
    var utils = require_common();
    var STR_APPLY_OK = true;
    var STR_APPLY_UIA_OK = true;
    try {
      String.fromCharCode.apply(null, [0]);
    } catch (__) {
      STR_APPLY_OK = false;
    }
    try {
      String.fromCharCode.apply(null, new Uint8Array(1));
    } catch (__) {
      STR_APPLY_UIA_OK = false;
    }
    var _utf8len = new utils.Buf8(256);
    for (q = 0; q < 256; q++) {
      _utf8len[q] = q >= 252 ? 6 : q >= 248 ? 5 : q >= 240 ? 4 : q >= 224 ? 3 : q >= 192 ? 2 : 1;
    }
    var q;
    _utf8len[254] = _utf8len[254] = 1;
    exports.string2buf = function(str) {
      var buf2, c, c2, m_pos, i, str_len = str.length, buf_len = 0;
      for (m_pos = 0; m_pos < str_len; m_pos++) {
        c = str.charCodeAt(m_pos);
        if ((c & 64512) === 55296 && m_pos + 1 < str_len) {
          c2 = str.charCodeAt(m_pos + 1);
          if ((c2 & 64512) === 56320) {
            c = 65536 + (c - 55296 << 10) + (c2 - 56320);
            m_pos++;
          }
        }
        buf_len += c < 128 ? 1 : c < 2048 ? 2 : c < 65536 ? 3 : 4;
      }
      buf2 = new utils.Buf8(buf_len);
      for (i = 0, m_pos = 0; i < buf_len; m_pos++) {
        c = str.charCodeAt(m_pos);
        if ((c & 64512) === 55296 && m_pos + 1 < str_len) {
          c2 = str.charCodeAt(m_pos + 1);
          if ((c2 & 64512) === 56320) {
            c = 65536 + (c - 55296 << 10) + (c2 - 56320);
            m_pos++;
          }
        }
        if (c < 128) {
          buf2[i++] = c;
        } else if (c < 2048) {
          buf2[i++] = 192 | c >>> 6;
          buf2[i++] = 128 | c & 63;
        } else if (c < 65536) {
          buf2[i++] = 224 | c >>> 12;
          buf2[i++] = 128 | c >>> 6 & 63;
          buf2[i++] = 128 | c & 63;
        } else {
          buf2[i++] = 240 | c >>> 18;
          buf2[i++] = 128 | c >>> 12 & 63;
          buf2[i++] = 128 | c >>> 6 & 63;
          buf2[i++] = 128 | c & 63;
        }
      }
      return buf2;
    };
    function buf2binstring(buf2, len) {
      if (len < 65534) {
        if (buf2.subarray && STR_APPLY_UIA_OK || !buf2.subarray && STR_APPLY_OK) {
          return String.fromCharCode.apply(null, utils.shrinkBuf(buf2, len));
        }
      }
      var result = "";
      for (var i = 0; i < len; i++) {
        result += String.fromCharCode(buf2[i]);
      }
      return result;
    }
    exports.buf2binstring = function(buf2) {
      return buf2binstring(buf2, buf2.length);
    };
    exports.binstring2buf = function(str) {
      var buf2 = new utils.Buf8(str.length);
      for (var i = 0, len = buf2.length; i < len; i++) {
        buf2[i] = str.charCodeAt(i);
      }
      return buf2;
    };
    exports.buf2string = function(buf2, max) {
      var i, out, c, c_len;
      var len = max || buf2.length;
      var utf16buf = new Array(len * 2);
      for (out = 0, i = 0; i < len; ) {
        c = buf2[i++];
        if (c < 128) {
          utf16buf[out++] = c;
          continue;
        }
        c_len = _utf8len[c];
        if (c_len > 4) {
          utf16buf[out++] = 65533;
          i += c_len - 1;
          continue;
        }
        c &= c_len === 2 ? 31 : c_len === 3 ? 15 : 7;
        while (c_len > 1 && i < len) {
          c = c << 6 | buf2[i++] & 63;
          c_len--;
        }
        if (c_len > 1) {
          utf16buf[out++] = 65533;
          continue;
        }
        if (c < 65536) {
          utf16buf[out++] = c;
        } else {
          c -= 65536;
          utf16buf[out++] = 55296 | c >> 10 & 1023;
          utf16buf[out++] = 56320 | c & 1023;
        }
      }
      return buf2binstring(utf16buf, out);
    };
    exports.utf8border = function(buf2, max) {
      var pos;
      max = max || buf2.length;
      if (max > buf2.length) {
        max = buf2.length;
      }
      pos = max - 1;
      while (pos >= 0 && (buf2[pos] & 192) === 128) {
        pos--;
      }
      if (pos < 0) {
        return max;
      }
      if (pos === 0) {
        return max;
      }
      return pos + _utf8len[buf2[pos]] > max ? pos : max;
    };
  }
});

// node_modules/.pnpm/pako@1.0.11/node_modules/pako/lib/zlib/zstream.js
var require_zstream = __commonJS({
  "node_modules/.pnpm/pako@1.0.11/node_modules/pako/lib/zlib/zstream.js"(exports, module2) {
    "use strict";
    function ZStream() {
      this.input = null;
      this.next_in = 0;
      this.avail_in = 0;
      this.total_in = 0;
      this.output = null;
      this.next_out = 0;
      this.avail_out = 0;
      this.total_out = 0;
      this.msg = "";
      this.state = null;
      this.data_type = 2;
      this.adler = 0;
    }
    module2.exports = ZStream;
  }
});

// node_modules/.pnpm/pako@1.0.11/node_modules/pako/lib/deflate.js
var require_deflate2 = __commonJS({
  "node_modules/.pnpm/pako@1.0.11/node_modules/pako/lib/deflate.js"(exports) {
    "use strict";
    var zlib_deflate = require_deflate();
    var utils = require_common();
    var strings = require_strings();
    var msg = require_messages();
    var ZStream = require_zstream();
    var toString = Object.prototype.toString;
    var Z_NO_FLUSH = 0;
    var Z_FINISH = 4;
    var Z_OK = 0;
    var Z_STREAM_END = 1;
    var Z_SYNC_FLUSH = 2;
    var Z_DEFAULT_COMPRESSION = -1;
    var Z_DEFAULT_STRATEGY = 0;
    var Z_DEFLATED = 8;
    function Deflate(options) {
      if (!(this instanceof Deflate)) return new Deflate(options);
      this.options = utils.assign({
        level: Z_DEFAULT_COMPRESSION,
        method: Z_DEFLATED,
        chunkSize: 16384,
        windowBits: 15,
        memLevel: 8,
        strategy: Z_DEFAULT_STRATEGY,
        to: ""
      }, options || {});
      var opt = this.options;
      if (opt.raw && opt.windowBits > 0) {
        opt.windowBits = -opt.windowBits;
      } else if (opt.gzip && opt.windowBits > 0 && opt.windowBits < 16) {
        opt.windowBits += 16;
      }
      this.err = 0;
      this.msg = "";
      this.ended = false;
      this.chunks = [];
      this.strm = new ZStream();
      this.strm.avail_out = 0;
      var status = zlib_deflate.deflateInit2(
        this.strm,
        opt.level,
        opt.method,
        opt.windowBits,
        opt.memLevel,
        opt.strategy
      );
      if (status !== Z_OK) {
        throw new Error(msg[status]);
      }
      if (opt.header) {
        zlib_deflate.deflateSetHeader(this.strm, opt.header);
      }
      if (opt.dictionary) {
        var dict;
        if (typeof opt.dictionary === "string") {
          dict = strings.string2buf(opt.dictionary);
        } else if (toString.call(opt.dictionary) === "[object ArrayBuffer]") {
          dict = new Uint8Array(opt.dictionary);
        } else {
          dict = opt.dictionary;
        }
        status = zlib_deflate.deflateSetDictionary(this.strm, dict);
        if (status !== Z_OK) {
          throw new Error(msg[status]);
        }
        this._dict_set = true;
      }
    }
    Deflate.prototype.push = function(data, mode) {
      var strm = this.strm;
      var chunkSize = this.options.chunkSize;
      var status, _mode;
      if (this.ended) {
        return false;
      }
      _mode = mode === ~~mode ? mode : mode === true ? Z_FINISH : Z_NO_FLUSH;
      if (typeof data === "string") {
        strm.input = strings.string2buf(data);
      } else if (toString.call(data) === "[object ArrayBuffer]") {
        strm.input = new Uint8Array(data);
      } else {
        strm.input = data;
      }
      strm.next_in = 0;
      strm.avail_in = strm.input.length;
      do {
        if (strm.avail_out === 0) {
          strm.output = new utils.Buf8(chunkSize);
          strm.next_out = 0;
          strm.avail_out = chunkSize;
        }
        status = zlib_deflate.deflate(strm, _mode);
        if (status !== Z_STREAM_END && status !== Z_OK) {
          this.onEnd(status);
          this.ended = true;
          return false;
        }
        if (strm.avail_out === 0 || strm.avail_in === 0 && (_mode === Z_FINISH || _mode === Z_SYNC_FLUSH)) {
          if (this.options.to === "string") {
            this.onData(strings.buf2binstring(utils.shrinkBuf(strm.output, strm.next_out)));
          } else {
            this.onData(utils.shrinkBuf(strm.output, strm.next_out));
          }
        }
      } while ((strm.avail_in > 0 || strm.avail_out === 0) && status !== Z_STREAM_END);
      if (_mode === Z_FINISH) {
        status = zlib_deflate.deflateEnd(this.strm);
        this.onEnd(status);
        this.ended = true;
        return status === Z_OK;
      }
      if (_mode === Z_SYNC_FLUSH) {
        this.onEnd(Z_OK);
        strm.avail_out = 0;
        return true;
      }
      return true;
    };
    Deflate.prototype.onData = function(chunk) {
      this.chunks.push(chunk);
    };
    Deflate.prototype.onEnd = function(status) {
      if (status === Z_OK) {
        if (this.options.to === "string") {
          this.result = this.chunks.join("");
        } else {
          this.result = utils.flattenChunks(this.chunks);
        }
      }
      this.chunks = [];
      this.err = status;
      this.msg = this.strm.msg;
    };
    function deflate(input, options) {
      var deflator = new Deflate(options);
      deflator.push(input, true);
      if (deflator.err) {
        throw deflator.msg || msg[deflator.err];
      }
      return deflator.result;
    }
    function deflateRaw(input, options) {
      options = options || {};
      options.raw = true;
      return deflate(input, options);
    }
    function gzip(input, options) {
      options = options || {};
      options.gzip = true;
      return deflate(input, options);
    }
    exports.Deflate = Deflate;
    exports.deflate = deflate;
    exports.deflateRaw = deflateRaw;
    exports.gzip = gzip;
  }
});

// node_modules/.pnpm/pako@1.0.11/node_modules/pako/lib/zlib/inffast.js
var require_inffast = __commonJS({
  "node_modules/.pnpm/pako@1.0.11/node_modules/pako/lib/zlib/inffast.js"(exports, module2) {
    "use strict";
    var BAD = 30;
    var TYPE = 12;
    module2.exports = function inflate_fast(strm, start) {
      var state;
      var _in;
      var last2;
      var _out;
      var beg;
      var end;
      var dmax;
      var wsize;
      var whave;
      var wnext;
      var s_window;
      var hold;
      var bits;
      var lcode;
      var dcode;
      var lmask;
      var dmask;
      var here;
      var op;
      var len;
      var dist2;
      var from;
      var from_source;
      var input, output;
      state = strm.state;
      _in = strm.next_in;
      input = strm.input;
      last2 = _in + (strm.avail_in - 5);
      _out = strm.next_out;
      output = strm.output;
      beg = _out - (start - strm.avail_out);
      end = _out + (strm.avail_out - 257);
      dmax = state.dmax;
      wsize = state.wsize;
      whave = state.whave;
      wnext = state.wnext;
      s_window = state.window;
      hold = state.hold;
      bits = state.bits;
      lcode = state.lencode;
      dcode = state.distcode;
      lmask = (1 << state.lenbits) - 1;
      dmask = (1 << state.distbits) - 1;
      top:
        do {
          if (bits < 15) {
            hold += input[_in++] << bits;
            bits += 8;
            hold += input[_in++] << bits;
            bits += 8;
          }
          here = lcode[hold & lmask];
          dolen:
            for (; ; ) {
              op = here >>> 24;
              hold >>>= op;
              bits -= op;
              op = here >>> 16 & 255;
              if (op === 0) {
                output[_out++] = here & 65535;
              } else if (op & 16) {
                len = here & 65535;
                op &= 15;
                if (op) {
                  if (bits < op) {
                    hold += input[_in++] << bits;
                    bits += 8;
                  }
                  len += hold & (1 << op) - 1;
                  hold >>>= op;
                  bits -= op;
                }
                if (bits < 15) {
                  hold += input[_in++] << bits;
                  bits += 8;
                  hold += input[_in++] << bits;
                  bits += 8;
                }
                here = dcode[hold & dmask];
                dodist:
                  for (; ; ) {
                    op = here >>> 24;
                    hold >>>= op;
                    bits -= op;
                    op = here >>> 16 & 255;
                    if (op & 16) {
                      dist2 = here & 65535;
                      op &= 15;
                      if (bits < op) {
                        hold += input[_in++] << bits;
                        bits += 8;
                        if (bits < op) {
                          hold += input[_in++] << bits;
                          bits += 8;
                        }
                      }
                      dist2 += hold & (1 << op) - 1;
                      if (dist2 > dmax) {
                        strm.msg = "invalid distance too far back";
                        state.mode = BAD;
                        break top;
                      }
                      hold >>>= op;
                      bits -= op;
                      op = _out - beg;
                      if (dist2 > op) {
                        op = dist2 - op;
                        if (op > whave) {
                          if (state.sane) {
                            strm.msg = "invalid distance too far back";
                            state.mode = BAD;
                            break top;
                          }
                        }
                        from = 0;
                        from_source = s_window;
                        if (wnext === 0) {
                          from += wsize - op;
                          if (op < len) {
                            len -= op;
                            do {
                              output[_out++] = s_window[from++];
                            } while (--op);
                            from = _out - dist2;
                            from_source = output;
                          }
                        } else if (wnext < op) {
                          from += wsize + wnext - op;
                          op -= wnext;
                          if (op < len) {
                            len -= op;
                            do {
                              output[_out++] = s_window[from++];
                            } while (--op);
                            from = 0;
                            if (wnext < len) {
                              op = wnext;
                              len -= op;
                              do {
                                output[_out++] = s_window[from++];
                              } while (--op);
                              from = _out - dist2;
                              from_source = output;
                            }
                          }
                        } else {
                          from += wnext - op;
                          if (op < len) {
                            len -= op;
                            do {
                              output[_out++] = s_window[from++];
                            } while (--op);
                            from = _out - dist2;
                            from_source = output;
                          }
                        }
                        while (len > 2) {
                          output[_out++] = from_source[from++];
                          output[_out++] = from_source[from++];
                          output[_out++] = from_source[from++];
                          len -= 3;
                        }
                        if (len) {
                          output[_out++] = from_source[from++];
                          if (len > 1) {
                            output[_out++] = from_source[from++];
                          }
                        }
                      } else {
                        from = _out - dist2;
                        do {
                          output[_out++] = output[from++];
                          output[_out++] = output[from++];
                          output[_out++] = output[from++];
                          len -= 3;
                        } while (len > 2);
                        if (len) {
                          output[_out++] = output[from++];
                          if (len > 1) {
                            output[_out++] = output[from++];
                          }
                        }
                      }
                    } else if ((op & 64) === 0) {
                      here = dcode[(here & 65535) + (hold & (1 << op) - 1)];
                      continue dodist;
                    } else {
                      strm.msg = "invalid distance code";
                      state.mode = BAD;
                      break top;
                    }
                    break;
                  }
              } else if ((op & 64) === 0) {
                here = lcode[(here & 65535) + (hold & (1 << op) - 1)];
                continue dolen;
              } else if (op & 32) {
                state.mode = TYPE;
                break top;
              } else {
                strm.msg = "invalid literal/length code";
                state.mode = BAD;
                break top;
              }
              break;
            }
        } while (_in < last2 && _out < end);
      len = bits >> 3;
      _in -= len;
      bits -= len << 3;
      hold &= (1 << bits) - 1;
      strm.next_in = _in;
      strm.next_out = _out;
      strm.avail_in = _in < last2 ? 5 + (last2 - _in) : 5 - (_in - last2);
      strm.avail_out = _out < end ? 257 + (end - _out) : 257 - (_out - end);
      state.hold = hold;
      state.bits = bits;
      return;
    };
  }
});

// node_modules/.pnpm/pako@1.0.11/node_modules/pako/lib/zlib/inftrees.js
var require_inftrees = __commonJS({
  "node_modules/.pnpm/pako@1.0.11/node_modules/pako/lib/zlib/inftrees.js"(exports, module2) {
    "use strict";
    var utils = require_common();
    var MAXBITS = 15;
    var ENOUGH_LENS = 852;
    var ENOUGH_DISTS = 592;
    var CODES = 0;
    var LENS = 1;
    var DISTS = 2;
    var lbase = [
      /* Length codes 257..285 base */
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11,
      13,
      15,
      17,
      19,
      23,
      27,
      31,
      35,
      43,
      51,
      59,
      67,
      83,
      99,
      115,
      131,
      163,
      195,
      227,
      258,
      0,
      0
    ];
    var lext = [
      /* Length codes 257..285 extra */
      16,
      16,
      16,
      16,
      16,
      16,
      16,
      16,
      17,
      17,
      17,
      17,
      18,
      18,
      18,
      18,
      19,
      19,
      19,
      19,
      20,
      20,
      20,
      20,
      21,
      21,
      21,
      21,
      16,
      72,
      78
    ];
    var dbase = [
      /* Distance codes 0..29 base */
      1,
      2,
      3,
      4,
      5,
      7,
      9,
      13,
      17,
      25,
      33,
      49,
      65,
      97,
      129,
      193,
      257,
      385,
      513,
      769,
      1025,
      1537,
      2049,
      3073,
      4097,
      6145,
      8193,
      12289,
      16385,
      24577,
      0,
      0
    ];
    var dext = [
      /* Distance codes 0..29 extra */
      16,
      16,
      16,
      16,
      17,
      17,
      18,
      18,
      19,
      19,
      20,
      20,
      21,
      21,
      22,
      22,
      23,
      23,
      24,
      24,
      25,
      25,
      26,
      26,
      27,
      27,
      28,
      28,
      29,
      29,
      64,
      64
    ];
    module2.exports = function inflate_table(type, lens, lens_index, codes, table2, table_index, work, opts) {
      var bits = opts.bits;
      var len = 0;
      var sym = 0;
      var min = 0, max = 0;
      var root = 0;
      var curr = 0;
      var drop = 0;
      var left = 0;
      var used = 0;
      var huff = 0;
      var incr;
      var fill2;
      var low;
      var mask;
      var next2;
      var base = null;
      var base_index = 0;
      var end;
      var count = new utils.Buf16(MAXBITS + 1);
      var offs = new utils.Buf16(MAXBITS + 1);
      var extra = null;
      var extra_index = 0;
      var here_bits, here_op, here_val;
      for (len = 0; len <= MAXBITS; len++) {
        count[len] = 0;
      }
      for (sym = 0; sym < codes; sym++) {
        count[lens[lens_index + sym]]++;
      }
      root = bits;
      for (max = MAXBITS; max >= 1; max--) {
        if (count[max] !== 0) {
          break;
        }
      }
      if (root > max) {
        root = max;
      }
      if (max === 0) {
        table2[table_index++] = 1 << 24 | 64 << 16 | 0;
        table2[table_index++] = 1 << 24 | 64 << 16 | 0;
        opts.bits = 1;
        return 0;
      }
      for (min = 1; min < max; min++) {
        if (count[min] !== 0) {
          break;
        }
      }
      if (root < min) {
        root = min;
      }
      left = 1;
      for (len = 1; len <= MAXBITS; len++) {
        left <<= 1;
        left -= count[len];
        if (left < 0) {
          return -1;
        }
      }
      if (left > 0 && (type === CODES || max !== 1)) {
        return -1;
      }
      offs[1] = 0;
      for (len = 1; len < MAXBITS; len++) {
        offs[len + 1] = offs[len] + count[len];
      }
      for (sym = 0; sym < codes; sym++) {
        if (lens[lens_index + sym] !== 0) {
          work[offs[lens[lens_index + sym]]++] = sym;
        }
      }
      if (type === CODES) {
        base = extra = work;
        end = 19;
      } else if (type === LENS) {
        base = lbase;
        base_index -= 257;
        extra = lext;
        extra_index -= 257;
        end = 256;
      } else {
        base = dbase;
        extra = dext;
        end = -1;
      }
      huff = 0;
      sym = 0;
      len = min;
      next2 = table_index;
      curr = root;
      drop = 0;
      low = -1;
      used = 1 << root;
      mask = used - 1;
      if (type === LENS && used > ENOUGH_LENS || type === DISTS && used > ENOUGH_DISTS) {
        return 1;
      }
      for (; ; ) {
        here_bits = len - drop;
        if (work[sym] < end) {
          here_op = 0;
          here_val = work[sym];
        } else if (work[sym] > end) {
          here_op = extra[extra_index + work[sym]];
          here_val = base[base_index + work[sym]];
        } else {
          here_op = 32 + 64;
          here_val = 0;
        }
        incr = 1 << len - drop;
        fill2 = 1 << curr;
        min = fill2;
        do {
          fill2 -= incr;
          table2[next2 + (huff >> drop) + fill2] = here_bits << 24 | here_op << 16 | here_val | 0;
        } while (fill2 !== 0);
        incr = 1 << len - 1;
        while (huff & incr) {
          incr >>= 1;
        }
        if (incr !== 0) {
          huff &= incr - 1;
          huff += incr;
        } else {
          huff = 0;
        }
        sym++;
        if (--count[len] === 0) {
          if (len === max) {
            break;
          }
          len = lens[lens_index + work[sym]];
        }
        if (len > root && (huff & mask) !== low) {
          if (drop === 0) {
            drop = root;
          }
          next2 += min;
          curr = len - drop;
          left = 1 << curr;
          while (curr + drop < max) {
            left -= count[curr + drop];
            if (left <= 0) {
              break;
            }
            curr++;
            left <<= 1;
          }
          used += 1 << curr;
          if (type === LENS && used > ENOUGH_LENS || type === DISTS && used > ENOUGH_DISTS) {
            return 1;
          }
          low = huff & mask;
          table2[low] = root << 24 | curr << 16 | next2 - table_index | 0;
        }
      }
      if (huff !== 0) {
        table2[next2 + huff] = len - drop << 24 | 64 << 16 | 0;
      }
      opts.bits = root;
      return 0;
    };
  }
});

// node_modules/.pnpm/pako@1.0.11/node_modules/pako/lib/zlib/inflate.js
var require_inflate = __commonJS({
  "node_modules/.pnpm/pako@1.0.11/node_modules/pako/lib/zlib/inflate.js"(exports) {
    "use strict";
    var utils = require_common();
    var adler32 = require_adler32();
    var crc322 = require_crc32();
    var inflate_fast = require_inffast();
    var inflate_table = require_inftrees();
    var CODES = 0;
    var LENS = 1;
    var DISTS = 2;
    var Z_FINISH = 4;
    var Z_BLOCK = 5;
    var Z_TREES = 6;
    var Z_OK = 0;
    var Z_STREAM_END = 1;
    var Z_NEED_DICT = 2;
    var Z_STREAM_ERROR = -2;
    var Z_DATA_ERROR = -3;
    var Z_MEM_ERROR = -4;
    var Z_BUF_ERROR = -5;
    var Z_DEFLATED = 8;
    var HEAD2 = 1;
    var FLAGS = 2;
    var TIME = 3;
    var OS = 4;
    var EXLEN = 5;
    var EXTRA = 6;
    var NAME = 7;
    var COMMENT = 8;
    var HCRC = 9;
    var DICTID = 10;
    var DICT = 11;
    var TYPE = 12;
    var TYPEDO = 13;
    var STORED = 14;
    var COPY_ = 15;
    var COPY = 16;
    var TABLE = 17;
    var LENLENS = 18;
    var CODELENS = 19;
    var LEN_ = 20;
    var LEN = 21;
    var LENEXT = 22;
    var DIST = 23;
    var DISTEXT = 24;
    var MATCH = 25;
    var LIT = 26;
    var CHECK = 27;
    var LENGTH = 28;
    var DONE = 29;
    var BAD = 30;
    var MEM = 31;
    var SYNC = 32;
    var ENOUGH_LENS = 852;
    var ENOUGH_DISTS = 592;
    var MAX_WBITS = 15;
    var DEF_WBITS = MAX_WBITS;
    function zswap32(q) {
      return (q >>> 24 & 255) + (q >>> 8 & 65280) + ((q & 65280) << 8) + ((q & 255) << 24);
    }
    function InflateState() {
      this.mode = 0;
      this.last = false;
      this.wrap = 0;
      this.havedict = false;
      this.flags = 0;
      this.dmax = 0;
      this.check = 0;
      this.total = 0;
      this.head = null;
      this.wbits = 0;
      this.wsize = 0;
      this.whave = 0;
      this.wnext = 0;
      this.window = null;
      this.hold = 0;
      this.bits = 0;
      this.length = 0;
      this.offset = 0;
      this.extra = 0;
      this.lencode = null;
      this.distcode = null;
      this.lenbits = 0;
      this.distbits = 0;
      this.ncode = 0;
      this.nlen = 0;
      this.ndist = 0;
      this.have = 0;
      this.next = null;
      this.lens = new utils.Buf16(320);
      this.work = new utils.Buf16(288);
      this.lendyn = null;
      this.distdyn = null;
      this.sane = 0;
      this.back = 0;
      this.was = 0;
    }
    function inflateResetKeep(strm) {
      var state;
      if (!strm || !strm.state) {
        return Z_STREAM_ERROR;
      }
      state = strm.state;
      strm.total_in = strm.total_out = state.total = 0;
      strm.msg = "";
      if (state.wrap) {
        strm.adler = state.wrap & 1;
      }
      state.mode = HEAD2;
      state.last = 0;
      state.havedict = 0;
      state.dmax = 32768;
      state.head = null;
      state.hold = 0;
      state.bits = 0;
      state.lencode = state.lendyn = new utils.Buf32(ENOUGH_LENS);
      state.distcode = state.distdyn = new utils.Buf32(ENOUGH_DISTS);
      state.sane = 1;
      state.back = -1;
      return Z_OK;
    }
    function inflateReset(strm) {
      var state;
      if (!strm || !strm.state) {
        return Z_STREAM_ERROR;
      }
      state = strm.state;
      state.wsize = 0;
      state.whave = 0;
      state.wnext = 0;
      return inflateResetKeep(strm);
    }
    function inflateReset2(strm, windowBits) {
      var wrap;
      var state;
      if (!strm || !strm.state) {
        return Z_STREAM_ERROR;
      }
      state = strm.state;
      if (windowBits < 0) {
        wrap = 0;
        windowBits = -windowBits;
      } else {
        wrap = (windowBits >> 4) + 1;
        if (windowBits < 48) {
          windowBits &= 15;
        }
      }
      if (windowBits && (windowBits < 8 || windowBits > 15)) {
        return Z_STREAM_ERROR;
      }
      if (state.window !== null && state.wbits !== windowBits) {
        state.window = null;
      }
      state.wrap = wrap;
      state.wbits = windowBits;
      return inflateReset(strm);
    }
    function inflateInit2(strm, windowBits) {
      var ret;
      var state;
      if (!strm) {
        return Z_STREAM_ERROR;
      }
      state = new InflateState();
      strm.state = state;
      state.window = null;
      ret = inflateReset2(strm, windowBits);
      if (ret !== Z_OK) {
        strm.state = null;
      }
      return ret;
    }
    function inflateInit(strm) {
      return inflateInit2(strm, DEF_WBITS);
    }
    var virgin = true;
    var lenfix;
    var distfix;
    function fixedtables(state) {
      if (virgin) {
        var sym;
        lenfix = new utils.Buf32(512);
        distfix = new utils.Buf32(32);
        sym = 0;
        while (sym < 144) {
          state.lens[sym++] = 8;
        }
        while (sym < 256) {
          state.lens[sym++] = 9;
        }
        while (sym < 280) {
          state.lens[sym++] = 7;
        }
        while (sym < 288) {
          state.lens[sym++] = 8;
        }
        inflate_table(LENS, state.lens, 0, 288, lenfix, 0, state.work, { bits: 9 });
        sym = 0;
        while (sym < 32) {
          state.lens[sym++] = 5;
        }
        inflate_table(DISTS, state.lens, 0, 32, distfix, 0, state.work, { bits: 5 });
        virgin = false;
      }
      state.lencode = lenfix;
      state.lenbits = 9;
      state.distcode = distfix;
      state.distbits = 5;
    }
    function updatewindow(strm, src, end, copy) {
      var dist2;
      var state = strm.state;
      if (state.window === null) {
        state.wsize = 1 << state.wbits;
        state.wnext = 0;
        state.whave = 0;
        state.window = new utils.Buf8(state.wsize);
      }
      if (copy >= state.wsize) {
        utils.arraySet(state.window, src, end - state.wsize, state.wsize, 0);
        state.wnext = 0;
        state.whave = state.wsize;
      } else {
        dist2 = state.wsize - state.wnext;
        if (dist2 > copy) {
          dist2 = copy;
        }
        utils.arraySet(state.window, src, end - copy, dist2, state.wnext);
        copy -= dist2;
        if (copy) {
          utils.arraySet(state.window, src, end - copy, copy, 0);
          state.wnext = copy;
          state.whave = state.wsize;
        } else {
          state.wnext += dist2;
          if (state.wnext === state.wsize) {
            state.wnext = 0;
          }
          if (state.whave < state.wsize) {
            state.whave += dist2;
          }
        }
      }
      return 0;
    }
    function inflate(strm, flush) {
      var state;
      var input, output;
      var next2;
      var put;
      var have, left;
      var hold;
      var bits;
      var _in, _out;
      var copy;
      var from;
      var from_source;
      var here = 0;
      var here_bits, here_op, here_val;
      var last_bits, last_op, last_val;
      var len;
      var ret;
      var hbuf = new utils.Buf8(4);
      var opts;
      var n;
      var order = (
        /* permutation of code lengths */
        [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]
      );
      if (!strm || !strm.state || !strm.output || !strm.input && strm.avail_in !== 0) {
        return Z_STREAM_ERROR;
      }
      state = strm.state;
      if (state.mode === TYPE) {
        state.mode = TYPEDO;
      }
      put = strm.next_out;
      output = strm.output;
      left = strm.avail_out;
      next2 = strm.next_in;
      input = strm.input;
      have = strm.avail_in;
      hold = state.hold;
      bits = state.bits;
      _in = have;
      _out = left;
      ret = Z_OK;
      inf_leave:
        for (; ; ) {
          switch (state.mode) {
            case HEAD2:
              if (state.wrap === 0) {
                state.mode = TYPEDO;
                break;
              }
              while (bits < 16) {
                if (have === 0) {
                  break inf_leave;
                }
                have--;
                hold += input[next2++] << bits;
                bits += 8;
              }
              if (state.wrap & 2 && hold === 35615) {
                state.check = 0;
                hbuf[0] = hold & 255;
                hbuf[1] = hold >>> 8 & 255;
                state.check = crc322(state.check, hbuf, 2, 0);
                hold = 0;
                bits = 0;
                state.mode = FLAGS;
                break;
              }
              state.flags = 0;
              if (state.head) {
                state.head.done = false;
              }
              if (!(state.wrap & 1) || /* check if zlib header allowed */
              (((hold & 255) << 8) + (hold >> 8)) % 31) {
                strm.msg = "incorrect header check";
                state.mode = BAD;
                break;
              }
              if ((hold & 15) !== Z_DEFLATED) {
                strm.msg = "unknown compression method";
                state.mode = BAD;
                break;
              }
              hold >>>= 4;
              bits -= 4;
              len = (hold & 15) + 8;
              if (state.wbits === 0) {
                state.wbits = len;
              } else if (len > state.wbits) {
                strm.msg = "invalid window size";
                state.mode = BAD;
                break;
              }
              state.dmax = 1 << len;
              strm.adler = state.check = 1;
              state.mode = hold & 512 ? DICTID : TYPE;
              hold = 0;
              bits = 0;
              break;
            case FLAGS:
              while (bits < 16) {
                if (have === 0) {
                  break inf_leave;
                }
                have--;
                hold += input[next2++] << bits;
                bits += 8;
              }
              state.flags = hold;
              if ((state.flags & 255) !== Z_DEFLATED) {
                strm.msg = "unknown compression method";
                state.mode = BAD;
                break;
              }
              if (state.flags & 57344) {
                strm.msg = "unknown header flags set";
                state.mode = BAD;
                break;
              }
              if (state.head) {
                state.head.text = hold >> 8 & 1;
              }
              if (state.flags & 512) {
                hbuf[0] = hold & 255;
                hbuf[1] = hold >>> 8 & 255;
                state.check = crc322(state.check, hbuf, 2, 0);
              }
              hold = 0;
              bits = 0;
              state.mode = TIME;
            /* falls through */
            case TIME:
              while (bits < 32) {
                if (have === 0) {
                  break inf_leave;
                }
                have--;
                hold += input[next2++] << bits;
                bits += 8;
              }
              if (state.head) {
                state.head.time = hold;
              }
              if (state.flags & 512) {
                hbuf[0] = hold & 255;
                hbuf[1] = hold >>> 8 & 255;
                hbuf[2] = hold >>> 16 & 255;
                hbuf[3] = hold >>> 24 & 255;
                state.check = crc322(state.check, hbuf, 4, 0);
              }
              hold = 0;
              bits = 0;
              state.mode = OS;
            /* falls through */
            case OS:
              while (bits < 16) {
                if (have === 0) {
                  break inf_leave;
                }
                have--;
                hold += input[next2++] << bits;
                bits += 8;
              }
              if (state.head) {
                state.head.xflags = hold & 255;
                state.head.os = hold >> 8;
              }
              if (state.flags & 512) {
                hbuf[0] = hold & 255;
                hbuf[1] = hold >>> 8 & 255;
                state.check = crc322(state.check, hbuf, 2, 0);
              }
              hold = 0;
              bits = 0;
              state.mode = EXLEN;
            /* falls through */
            case EXLEN:
              if (state.flags & 1024) {
                while (bits < 16) {
                  if (have === 0) {
                    break inf_leave;
                  }
                  have--;
                  hold += input[next2++] << bits;
                  bits += 8;
                }
                state.length = hold;
                if (state.head) {
                  state.head.extra_len = hold;
                }
                if (state.flags & 512) {
                  hbuf[0] = hold & 255;
                  hbuf[1] = hold >>> 8 & 255;
                  state.check = crc322(state.check, hbuf, 2, 0);
                }
                hold = 0;
                bits = 0;
              } else if (state.head) {
                state.head.extra = null;
              }
              state.mode = EXTRA;
            /* falls through */
            case EXTRA:
              if (state.flags & 1024) {
                copy = state.length;
                if (copy > have) {
                  copy = have;
                }
                if (copy) {
                  if (state.head) {
                    len = state.head.extra_len - state.length;
                    if (!state.head.extra) {
                      state.head.extra = new Array(state.head.extra_len);
                    }
                    utils.arraySet(
                      state.head.extra,
                      input,
                      next2,
                      // extra field is limited to 65536 bytes
                      // - no need for additional size check
                      copy,
                      /*len + copy > state.head.extra_max - len ? state.head.extra_max : copy,*/
                      len
                    );
                  }
                  if (state.flags & 512) {
                    state.check = crc322(state.check, input, copy, next2);
                  }
                  have -= copy;
                  next2 += copy;
                  state.length -= copy;
                }
                if (state.length) {
                  break inf_leave;
                }
              }
              state.length = 0;
              state.mode = NAME;
            /* falls through */
            case NAME:
              if (state.flags & 2048) {
                if (have === 0) {
                  break inf_leave;
                }
                copy = 0;
                do {
                  len = input[next2 + copy++];
                  if (state.head && len && state.length < 65536) {
                    state.head.name += String.fromCharCode(len);
                  }
                } while (len && copy < have);
                if (state.flags & 512) {
                  state.check = crc322(state.check, input, copy, next2);
                }
                have -= copy;
                next2 += copy;
                if (len) {
                  break inf_leave;
                }
              } else if (state.head) {
                state.head.name = null;
              }
              state.length = 0;
              state.mode = COMMENT;
            /* falls through */
            case COMMENT:
              if (state.flags & 4096) {
                if (have === 0) {
                  break inf_leave;
                }
                copy = 0;
                do {
                  len = input[next2 + copy++];
                  if (state.head && len && state.length < 65536) {
                    state.head.comment += String.fromCharCode(len);
                  }
                } while (len && copy < have);
                if (state.flags & 512) {
                  state.check = crc322(state.check, input, copy, next2);
                }
                have -= copy;
                next2 += copy;
                if (len) {
                  break inf_leave;
                }
              } else if (state.head) {
                state.head.comment = null;
              }
              state.mode = HCRC;
            /* falls through */
            case HCRC:
              if (state.flags & 512) {
                while (bits < 16) {
                  if (have === 0) {
                    break inf_leave;
                  }
                  have--;
                  hold += input[next2++] << bits;
                  bits += 8;
                }
                if (hold !== (state.check & 65535)) {
                  strm.msg = "header crc mismatch";
                  state.mode = BAD;
                  break;
                }
                hold = 0;
                bits = 0;
              }
              if (state.head) {
                state.head.hcrc = state.flags >> 9 & 1;
                state.head.done = true;
              }
              strm.adler = state.check = 0;
              state.mode = TYPE;
              break;
            case DICTID:
              while (bits < 32) {
                if (have === 0) {
                  break inf_leave;
                }
                have--;
                hold += input[next2++] << bits;
                bits += 8;
              }
              strm.adler = state.check = zswap32(hold);
              hold = 0;
              bits = 0;
              state.mode = DICT;
            /* falls through */
            case DICT:
              if (state.havedict === 0) {
                strm.next_out = put;
                strm.avail_out = left;
                strm.next_in = next2;
                strm.avail_in = have;
                state.hold = hold;
                state.bits = bits;
                return Z_NEED_DICT;
              }
              strm.adler = state.check = 1;
              state.mode = TYPE;
            /* falls through */
            case TYPE:
              if (flush === Z_BLOCK || flush === Z_TREES) {
                break inf_leave;
              }
            /* falls through */
            case TYPEDO:
              if (state.last) {
                hold >>>= bits & 7;
                bits -= bits & 7;
                state.mode = CHECK;
                break;
              }
              while (bits < 3) {
                if (have === 0) {
                  break inf_leave;
                }
                have--;
                hold += input[next2++] << bits;
                bits += 8;
              }
              state.last = hold & 1;
              hold >>>= 1;
              bits -= 1;
              switch (hold & 3) {
                case 0:
                  state.mode = STORED;
                  break;
                case 1:
                  fixedtables(state);
                  state.mode = LEN_;
                  if (flush === Z_TREES) {
                    hold >>>= 2;
                    bits -= 2;
                    break inf_leave;
                  }
                  break;
                case 2:
                  state.mode = TABLE;
                  break;
                case 3:
                  strm.msg = "invalid block type";
                  state.mode = BAD;
              }
              hold >>>= 2;
              bits -= 2;
              break;
            case STORED:
              hold >>>= bits & 7;
              bits -= bits & 7;
              while (bits < 32) {
                if (have === 0) {
                  break inf_leave;
                }
                have--;
                hold += input[next2++] << bits;
                bits += 8;
              }
              if ((hold & 65535) !== (hold >>> 16 ^ 65535)) {
                strm.msg = "invalid stored block lengths";
                state.mode = BAD;
                break;
              }
              state.length = hold & 65535;
              hold = 0;
              bits = 0;
              state.mode = COPY_;
              if (flush === Z_TREES) {
                break inf_leave;
              }
            /* falls through */
            case COPY_:
              state.mode = COPY;
            /* falls through */
            case COPY:
              copy = state.length;
              if (copy) {
                if (copy > have) {
                  copy = have;
                }
                if (copy > left) {
                  copy = left;
                }
                if (copy === 0) {
                  break inf_leave;
                }
                utils.arraySet(output, input, next2, copy, put);
                have -= copy;
                next2 += copy;
                left -= copy;
                put += copy;
                state.length -= copy;
                break;
              }
              state.mode = TYPE;
              break;
            case TABLE:
              while (bits < 14) {
                if (have === 0) {
                  break inf_leave;
                }
                have--;
                hold += input[next2++] << bits;
                bits += 8;
              }
              state.nlen = (hold & 31) + 257;
              hold >>>= 5;
              bits -= 5;
              state.ndist = (hold & 31) + 1;
              hold >>>= 5;
              bits -= 5;
              state.ncode = (hold & 15) + 4;
              hold >>>= 4;
              bits -= 4;
              if (state.nlen > 286 || state.ndist > 30) {
                strm.msg = "too many length or distance symbols";
                state.mode = BAD;
                break;
              }
              state.have = 0;
              state.mode = LENLENS;
            /* falls through */
            case LENLENS:
              while (state.have < state.ncode) {
                while (bits < 3) {
                  if (have === 0) {
                    break inf_leave;
                  }
                  have--;
                  hold += input[next2++] << bits;
                  bits += 8;
                }
                state.lens[order[state.have++]] = hold & 7;
                hold >>>= 3;
                bits -= 3;
              }
              while (state.have < 19) {
                state.lens[order[state.have++]] = 0;
              }
              state.lencode = state.lendyn;
              state.lenbits = 7;
              opts = { bits: state.lenbits };
              ret = inflate_table(CODES, state.lens, 0, 19, state.lencode, 0, state.work, opts);
              state.lenbits = opts.bits;
              if (ret) {
                strm.msg = "invalid code lengths set";
                state.mode = BAD;
                break;
              }
              state.have = 0;
              state.mode = CODELENS;
            /* falls through */
            case CODELENS:
              while (state.have < state.nlen + state.ndist) {
                for (; ; ) {
                  here = state.lencode[hold & (1 << state.lenbits) - 1];
                  here_bits = here >>> 24;
                  here_op = here >>> 16 & 255;
                  here_val = here & 65535;
                  if (here_bits <= bits) {
                    break;
                  }
                  if (have === 0) {
                    break inf_leave;
                  }
                  have--;
                  hold += input[next2++] << bits;
                  bits += 8;
                }
                if (here_val < 16) {
                  hold >>>= here_bits;
                  bits -= here_bits;
                  state.lens[state.have++] = here_val;
                } else {
                  if (here_val === 16) {
                    n = here_bits + 2;
                    while (bits < n) {
                      if (have === 0) {
                        break inf_leave;
                      }
                      have--;
                      hold += input[next2++] << bits;
                      bits += 8;
                    }
                    hold >>>= here_bits;
                    bits -= here_bits;
                    if (state.have === 0) {
                      strm.msg = "invalid bit length repeat";
                      state.mode = BAD;
                      break;
                    }
                    len = state.lens[state.have - 1];
                    copy = 3 + (hold & 3);
                    hold >>>= 2;
                    bits -= 2;
                  } else if (here_val === 17) {
                    n = here_bits + 3;
                    while (bits < n) {
                      if (have === 0) {
                        break inf_leave;
                      }
                      have--;
                      hold += input[next2++] << bits;
                      bits += 8;
                    }
                    hold >>>= here_bits;
                    bits -= here_bits;
                    len = 0;
                    copy = 3 + (hold & 7);
                    hold >>>= 3;
                    bits -= 3;
                  } else {
                    n = here_bits + 7;
                    while (bits < n) {
                      if (have === 0) {
                        break inf_leave;
                      }
                      have--;
                      hold += input[next2++] << bits;
                      bits += 8;
                    }
                    hold >>>= here_bits;
                    bits -= here_bits;
                    len = 0;
                    copy = 11 + (hold & 127);
                    hold >>>= 7;
                    bits -= 7;
                  }
                  if (state.have + copy > state.nlen + state.ndist) {
                    strm.msg = "invalid bit length repeat";
                    state.mode = BAD;
                    break;
                  }
                  while (copy--) {
                    state.lens[state.have++] = len;
                  }
                }
              }
              if (state.mode === BAD) {
                break;
              }
              if (state.lens[256] === 0) {
                strm.msg = "invalid code -- missing end-of-block";
                state.mode = BAD;
                break;
              }
              state.lenbits = 9;
              opts = { bits: state.lenbits };
              ret = inflate_table(LENS, state.lens, 0, state.nlen, state.lencode, 0, state.work, opts);
              state.lenbits = opts.bits;
              if (ret) {
                strm.msg = "invalid literal/lengths set";
                state.mode = BAD;
                break;
              }
              state.distbits = 6;
              state.distcode = state.distdyn;
              opts = { bits: state.distbits };
              ret = inflate_table(DISTS, state.lens, state.nlen, state.ndist, state.distcode, 0, state.work, opts);
              state.distbits = opts.bits;
              if (ret) {
                strm.msg = "invalid distances set";
                state.mode = BAD;
                break;
              }
              state.mode = LEN_;
              if (flush === Z_TREES) {
                break inf_leave;
              }
            /* falls through */
            case LEN_:
              state.mode = LEN;
            /* falls through */
            case LEN:
              if (have >= 6 && left >= 258) {
                strm.next_out = put;
                strm.avail_out = left;
                strm.next_in = next2;
                strm.avail_in = have;
                state.hold = hold;
                state.bits = bits;
                inflate_fast(strm, _out);
                put = strm.next_out;
                output = strm.output;
                left = strm.avail_out;
                next2 = strm.next_in;
                input = strm.input;
                have = strm.avail_in;
                hold = state.hold;
                bits = state.bits;
                if (state.mode === TYPE) {
                  state.back = -1;
                }
                break;
              }
              state.back = 0;
              for (; ; ) {
                here = state.lencode[hold & (1 << state.lenbits) - 1];
                here_bits = here >>> 24;
                here_op = here >>> 16 & 255;
                here_val = here & 65535;
                if (here_bits <= bits) {
                  break;
                }
                if (have === 0) {
                  break inf_leave;
                }
                have--;
                hold += input[next2++] << bits;
                bits += 8;
              }
              if (here_op && (here_op & 240) === 0) {
                last_bits = here_bits;
                last_op = here_op;
                last_val = here_val;
                for (; ; ) {
                  here = state.lencode[last_val + ((hold & (1 << last_bits + last_op) - 1) >> last_bits)];
                  here_bits = here >>> 24;
                  here_op = here >>> 16 & 255;
                  here_val = here & 65535;
                  if (last_bits + here_bits <= bits) {
                    break;
                  }
                  if (have === 0) {
                    break inf_leave;
                  }
                  have--;
                  hold += input[next2++] << bits;
                  bits += 8;
                }
                hold >>>= last_bits;
                bits -= last_bits;
                state.back += last_bits;
              }
              hold >>>= here_bits;
              bits -= here_bits;
              state.back += here_bits;
              state.length = here_val;
              if (here_op === 0) {
                state.mode = LIT;
                break;
              }
              if (here_op & 32) {
                state.back = -1;
                state.mode = TYPE;
                break;
              }
              if (here_op & 64) {
                strm.msg = "invalid literal/length code";
                state.mode = BAD;
                break;
              }
              state.extra = here_op & 15;
              state.mode = LENEXT;
            /* falls through */
            case LENEXT:
              if (state.extra) {
                n = state.extra;
                while (bits < n) {
                  if (have === 0) {
                    break inf_leave;
                  }
                  have--;
                  hold += input[next2++] << bits;
                  bits += 8;
                }
                state.length += hold & (1 << state.extra) - 1;
                hold >>>= state.extra;
                bits -= state.extra;
                state.back += state.extra;
              }
              state.was = state.length;
              state.mode = DIST;
            /* falls through */
            case DIST:
              for (; ; ) {
                here = state.distcode[hold & (1 << state.distbits) - 1];
                here_bits = here >>> 24;
                here_op = here >>> 16 & 255;
                here_val = here & 65535;
                if (here_bits <= bits) {
                  break;
                }
                if (have === 0) {
                  break inf_leave;
                }
                have--;
                hold += input[next2++] << bits;
                bits += 8;
              }
              if ((here_op & 240) === 0) {
                last_bits = here_bits;
                last_op = here_op;
                last_val = here_val;
                for (; ; ) {
                  here = state.distcode[last_val + ((hold & (1 << last_bits + last_op) - 1) >> last_bits)];
                  here_bits = here >>> 24;
                  here_op = here >>> 16 & 255;
                  here_val = here & 65535;
                  if (last_bits + here_bits <= bits) {
                    break;
                  }
                  if (have === 0) {
                    break inf_leave;
                  }
                  have--;
                  hold += input[next2++] << bits;
                  bits += 8;
                }
                hold >>>= last_bits;
                bits -= last_bits;
                state.back += last_bits;
              }
              hold >>>= here_bits;
              bits -= here_bits;
              state.back += here_bits;
              if (here_op & 64) {
                strm.msg = "invalid distance code";
                state.mode = BAD;
                break;
              }
              state.offset = here_val;
              state.extra = here_op & 15;
              state.mode = DISTEXT;
            /* falls through */
            case DISTEXT:
              if (state.extra) {
                n = state.extra;
                while (bits < n) {
                  if (have === 0) {
                    break inf_leave;
                  }
                  have--;
                  hold += input[next2++] << bits;
                  bits += 8;
                }
                state.offset += hold & (1 << state.extra) - 1;
                hold >>>= state.extra;
                bits -= state.extra;
                state.back += state.extra;
              }
              if (state.offset > state.dmax) {
                strm.msg = "invalid distance too far back";
                state.mode = BAD;
                break;
              }
              state.mode = MATCH;
            /* falls through */
            case MATCH:
              if (left === 0) {
                break inf_leave;
              }
              copy = _out - left;
              if (state.offset > copy) {
                copy = state.offset - copy;
                if (copy > state.whave) {
                  if (state.sane) {
                    strm.msg = "invalid distance too far back";
                    state.mode = BAD;
                    break;
                  }
                }
                if (copy > state.wnext) {
                  copy -= state.wnext;
                  from = state.wsize - copy;
                } else {
                  from = state.wnext - copy;
                }
                if (copy > state.length) {
                  copy = state.length;
                }
                from_source = state.window;
              } else {
                from_source = output;
                from = put - state.offset;
                copy = state.length;
              }
              if (copy > left) {
                copy = left;
              }
              left -= copy;
              state.length -= copy;
              do {
                output[put++] = from_source[from++];
              } while (--copy);
              if (state.length === 0) {
                state.mode = LEN;
              }
              break;
            case LIT:
              if (left === 0) {
                break inf_leave;
              }
              output[put++] = state.length;
              left--;
              state.mode = LEN;
              break;
            case CHECK:
              if (state.wrap) {
                while (bits < 32) {
                  if (have === 0) {
                    break inf_leave;
                  }
                  have--;
                  hold |= input[next2++] << bits;
                  bits += 8;
                }
                _out -= left;
                strm.total_out += _out;
                state.total += _out;
                if (_out) {
                  strm.adler = state.check = /*UPDATE(state.check, put - _out, _out);*/
                  state.flags ? crc322(state.check, output, _out, put - _out) : adler32(state.check, output, _out, put - _out);
                }
                _out = left;
                if ((state.flags ? hold : zswap32(hold)) !== state.check) {
                  strm.msg = "incorrect data check";
                  state.mode = BAD;
                  break;
                }
                hold = 0;
                bits = 0;
              }
              state.mode = LENGTH;
            /* falls through */
            case LENGTH:
              if (state.wrap && state.flags) {
                while (bits < 32) {
                  if (have === 0) {
                    break inf_leave;
                  }
                  have--;
                  hold += input[next2++] << bits;
                  bits += 8;
                }
                if (hold !== (state.total & 4294967295)) {
                  strm.msg = "incorrect length check";
                  state.mode = BAD;
                  break;
                }
                hold = 0;
                bits = 0;
              }
              state.mode = DONE;
            /* falls through */
            case DONE:
              ret = Z_STREAM_END;
              break inf_leave;
            case BAD:
              ret = Z_DATA_ERROR;
              break inf_leave;
            case MEM:
              return Z_MEM_ERROR;
            case SYNC:
            /* falls through */
            default:
              return Z_STREAM_ERROR;
          }
        }
      strm.next_out = put;
      strm.avail_out = left;
      strm.next_in = next2;
      strm.avail_in = have;
      state.hold = hold;
      state.bits = bits;
      if (state.wsize || _out !== strm.avail_out && state.mode < BAD && (state.mode < CHECK || flush !== Z_FINISH)) {
        if (updatewindow(strm, strm.output, strm.next_out, _out - strm.avail_out)) {
          state.mode = MEM;
          return Z_MEM_ERROR;
        }
      }
      _in -= strm.avail_in;
      _out -= strm.avail_out;
      strm.total_in += _in;
      strm.total_out += _out;
      state.total += _out;
      if (state.wrap && _out) {
        strm.adler = state.check = /*UPDATE(state.check, strm.next_out - _out, _out);*/
        state.flags ? crc322(state.check, output, _out, strm.next_out - _out) : adler32(state.check, output, _out, strm.next_out - _out);
      }
      strm.data_type = state.bits + (state.last ? 64 : 0) + (state.mode === TYPE ? 128 : 0) + (state.mode === LEN_ || state.mode === COPY_ ? 256 : 0);
      if ((_in === 0 && _out === 0 || flush === Z_FINISH) && ret === Z_OK) {
        ret = Z_BUF_ERROR;
      }
      return ret;
    }
    function inflateEnd(strm) {
      if (!strm || !strm.state) {
        return Z_STREAM_ERROR;
      }
      var state = strm.state;
      if (state.window) {
        state.window = null;
      }
      strm.state = null;
      return Z_OK;
    }
    function inflateGetHeader(strm, head) {
      var state;
      if (!strm || !strm.state) {
        return Z_STREAM_ERROR;
      }
      state = strm.state;
      if ((state.wrap & 2) === 0) {
        return Z_STREAM_ERROR;
      }
      state.head = head;
      head.done = false;
      return Z_OK;
    }
    function inflateSetDictionary(strm, dictionary) {
      var dictLength = dictionary.length;
      var state;
      var dictid;
      var ret;
      if (!strm || !strm.state) {
        return Z_STREAM_ERROR;
      }
      state = strm.state;
      if (state.wrap !== 0 && state.mode !== DICT) {
        return Z_STREAM_ERROR;
      }
      if (state.mode === DICT) {
        dictid = 1;
        dictid = adler32(dictid, dictionary, dictLength, 0);
        if (dictid !== state.check) {
          return Z_DATA_ERROR;
        }
      }
      ret = updatewindow(strm, dictionary, dictLength, dictLength);
      if (ret) {
        state.mode = MEM;
        return Z_MEM_ERROR;
      }
      state.havedict = 1;
      return Z_OK;
    }
    exports.inflateReset = inflateReset;
    exports.inflateReset2 = inflateReset2;
    exports.inflateResetKeep = inflateResetKeep;
    exports.inflateInit = inflateInit;
    exports.inflateInit2 = inflateInit2;
    exports.inflate = inflate;
    exports.inflateEnd = inflateEnd;
    exports.inflateGetHeader = inflateGetHeader;
    exports.inflateSetDictionary = inflateSetDictionary;
    exports.inflateInfo = "pako inflate (from Nodeca project)";
  }
});

// node_modules/.pnpm/pako@1.0.11/node_modules/pako/lib/zlib/constants.js
var require_constants = __commonJS({
  "node_modules/.pnpm/pako@1.0.11/node_modules/pako/lib/zlib/constants.js"(exports, module2) {
    "use strict";
    module2.exports = {
      /* Allowed flush values; see deflate() and inflate() below for details */
      Z_NO_FLUSH: 0,
      Z_PARTIAL_FLUSH: 1,
      Z_SYNC_FLUSH: 2,
      Z_FULL_FLUSH: 3,
      Z_FINISH: 4,
      Z_BLOCK: 5,
      Z_TREES: 6,
      /* Return codes for the compression/decompression functions. Negative values
      * are errors, positive values are used for special but normal events.
      */
      Z_OK: 0,
      Z_STREAM_END: 1,
      Z_NEED_DICT: 2,
      Z_ERRNO: -1,
      Z_STREAM_ERROR: -2,
      Z_DATA_ERROR: -3,
      //Z_MEM_ERROR:     -4,
      Z_BUF_ERROR: -5,
      //Z_VERSION_ERROR: -6,
      /* compression levels */
      Z_NO_COMPRESSION: 0,
      Z_BEST_SPEED: 1,
      Z_BEST_COMPRESSION: 9,
      Z_DEFAULT_COMPRESSION: -1,
      Z_FILTERED: 1,
      Z_HUFFMAN_ONLY: 2,
      Z_RLE: 3,
      Z_FIXED: 4,
      Z_DEFAULT_STRATEGY: 0,
      /* Possible values of the data_type field (though see inflate()) */
      Z_BINARY: 0,
      Z_TEXT: 1,
      //Z_ASCII:                1, // = Z_TEXT (deprecated)
      Z_UNKNOWN: 2,
      /* The deflate compression method */
      Z_DEFLATED: 8
      //Z_NULL:                 null // Use -1 or null inline, depending on var type
    };
  }
});

// node_modules/.pnpm/pako@1.0.11/node_modules/pako/lib/zlib/gzheader.js
var require_gzheader = __commonJS({
  "node_modules/.pnpm/pako@1.0.11/node_modules/pako/lib/zlib/gzheader.js"(exports, module2) {
    "use strict";
    function GZheader() {
      this.text = 0;
      this.time = 0;
      this.xflags = 0;
      this.os = 0;
      this.extra = null;
      this.extra_len = 0;
      this.name = "";
      this.comment = "";
      this.hcrc = 0;
      this.done = false;
    }
    module2.exports = GZheader;
  }
});

// node_modules/.pnpm/pako@1.0.11/node_modules/pako/lib/inflate.js
var require_inflate2 = __commonJS({
  "node_modules/.pnpm/pako@1.0.11/node_modules/pako/lib/inflate.js"(exports) {
    "use strict";
    var zlib_inflate = require_inflate();
    var utils = require_common();
    var strings = require_strings();
    var c = require_constants();
    var msg = require_messages();
    var ZStream = require_zstream();
    var GZheader = require_gzheader();
    var toString = Object.prototype.toString;
    function Inflate(options) {
      if (!(this instanceof Inflate)) return new Inflate(options);
      this.options = utils.assign({
        chunkSize: 16384,
        windowBits: 0,
        to: ""
      }, options || {});
      var opt = this.options;
      if (opt.raw && opt.windowBits >= 0 && opt.windowBits < 16) {
        opt.windowBits = -opt.windowBits;
        if (opt.windowBits === 0) {
          opt.windowBits = -15;
        }
      }
      if (opt.windowBits >= 0 && opt.windowBits < 16 && !(options && options.windowBits)) {
        opt.windowBits += 32;
      }
      if (opt.windowBits > 15 && opt.windowBits < 48) {
        if ((opt.windowBits & 15) === 0) {
          opt.windowBits |= 15;
        }
      }
      this.err = 0;
      this.msg = "";
      this.ended = false;
      this.chunks = [];
      this.strm = new ZStream();
      this.strm.avail_out = 0;
      var status = zlib_inflate.inflateInit2(
        this.strm,
        opt.windowBits
      );
      if (status !== c.Z_OK) {
        throw new Error(msg[status]);
      }
      this.header = new GZheader();
      zlib_inflate.inflateGetHeader(this.strm, this.header);
      if (opt.dictionary) {
        if (typeof opt.dictionary === "string") {
          opt.dictionary = strings.string2buf(opt.dictionary);
        } else if (toString.call(opt.dictionary) === "[object ArrayBuffer]") {
          opt.dictionary = new Uint8Array(opt.dictionary);
        }
        if (opt.raw) {
          status = zlib_inflate.inflateSetDictionary(this.strm, opt.dictionary);
          if (status !== c.Z_OK) {
            throw new Error(msg[status]);
          }
        }
      }
    }
    Inflate.prototype.push = function(data, mode) {
      var strm = this.strm;
      var chunkSize = this.options.chunkSize;
      var dictionary = this.options.dictionary;
      var status, _mode;
      var next_out_utf8, tail, utf8str;
      var allowBufError = false;
      if (this.ended) {
        return false;
      }
      _mode = mode === ~~mode ? mode : mode === true ? c.Z_FINISH : c.Z_NO_FLUSH;
      if (typeof data === "string") {
        strm.input = strings.binstring2buf(data);
      } else if (toString.call(data) === "[object ArrayBuffer]") {
        strm.input = new Uint8Array(data);
      } else {
        strm.input = data;
      }
      strm.next_in = 0;
      strm.avail_in = strm.input.length;
      do {
        if (strm.avail_out === 0) {
          strm.output = new utils.Buf8(chunkSize);
          strm.next_out = 0;
          strm.avail_out = chunkSize;
        }
        status = zlib_inflate.inflate(strm, c.Z_NO_FLUSH);
        if (status === c.Z_NEED_DICT && dictionary) {
          status = zlib_inflate.inflateSetDictionary(this.strm, dictionary);
        }
        if (status === c.Z_BUF_ERROR && allowBufError === true) {
          status = c.Z_OK;
          allowBufError = false;
        }
        if (status !== c.Z_STREAM_END && status !== c.Z_OK) {
          this.onEnd(status);
          this.ended = true;
          return false;
        }
        if (strm.next_out) {
          if (strm.avail_out === 0 || status === c.Z_STREAM_END || strm.avail_in === 0 && (_mode === c.Z_FINISH || _mode === c.Z_SYNC_FLUSH)) {
            if (this.options.to === "string") {
              next_out_utf8 = strings.utf8border(strm.output, strm.next_out);
              tail = strm.next_out - next_out_utf8;
              utf8str = strings.buf2string(strm.output, next_out_utf8);
              strm.next_out = tail;
              strm.avail_out = chunkSize - tail;
              if (tail) {
                utils.arraySet(strm.output, strm.output, next_out_utf8, tail, 0);
              }
              this.onData(utf8str);
            } else {
              this.onData(utils.shrinkBuf(strm.output, strm.next_out));
            }
          }
        }
        if (strm.avail_in === 0 && strm.avail_out === 0) {
          allowBufError = true;
        }
      } while ((strm.avail_in > 0 || strm.avail_out === 0) && status !== c.Z_STREAM_END);
      if (status === c.Z_STREAM_END) {
        _mode = c.Z_FINISH;
      }
      if (_mode === c.Z_FINISH) {
        status = zlib_inflate.inflateEnd(this.strm);
        this.onEnd(status);
        this.ended = true;
        return status === c.Z_OK;
      }
      if (_mode === c.Z_SYNC_FLUSH) {
        this.onEnd(c.Z_OK);
        strm.avail_out = 0;
        return true;
      }
      return true;
    };
    Inflate.prototype.onData = function(chunk) {
      this.chunks.push(chunk);
    };
    Inflate.prototype.onEnd = function(status) {
      if (status === c.Z_OK) {
        if (this.options.to === "string") {
          this.result = this.chunks.join("");
        } else {
          this.result = utils.flattenChunks(this.chunks);
        }
      }
      this.chunks = [];
      this.err = status;
      this.msg = this.strm.msg;
    };
    function inflate(input, options) {
      var inflator = new Inflate(options);
      inflator.push(input, true);
      if (inflator.err) {
        throw inflator.msg || msg[inflator.err];
      }
      return inflator.result;
    }
    function inflateRaw(input, options) {
      options = options || {};
      options.raw = true;
      return inflate(input, options);
    }
    exports.Inflate = Inflate;
    exports.inflate = inflate;
    exports.inflateRaw = inflateRaw;
    exports.ungzip = inflate;
  }
});

// node_modules/.pnpm/pako@1.0.11/node_modules/pako/index.js
var require_pako = __commonJS({
  "node_modules/.pnpm/pako@1.0.11/node_modules/pako/index.js"(exports, module2) {
    "use strict";
    var assign = require_common().assign;
    var deflate = require_deflate2();
    var inflate = require_inflate2();
    var constants = require_constants();
    var pako = {};
    assign(pako, deflate, inflate, constants);
    module2.exports = pako;
  }
});

// node_modules/.pnpm/utif@3.1.0/node_modules/utif/UTIF.js
var require_UTIF = __commonJS({
  "node_modules/.pnpm/utif@3.1.0/node_modules/utif/UTIF.js"(exports, module2) {
    (function() {
      var UTIF2 = {};
      if (typeof module2 == "object") {
        module2.exports = UTIF2;
      } else {
        self.UTIF = UTIF2;
      }
      var pako;
      if (typeof require == "function") {
        pako = require_pako();
      } else {
        pako = self.pako;
      }
      function log() {
        if (typeof process == "undefined" || true) console.log.apply(console, arguments);
      }
      (function(UTIF3, pako2) {
        (function() {
          var V = "function" === typeof Symbol && "symbol" === typeof Symbol.iterator ? function(g) {
            return typeof g;
          } : function(g) {
            return g && "function" === typeof Symbol && g.constructor === Symbol && g !== Symbol.prototype ? "symbol" : typeof g;
          }, D = function() {
            function g(g2) {
              this.message = "JPEG error: " + g2;
            }
            g.prototype = Error();
            g.prototype.name = "JpegError";
            return g.constructor = g;
          }(), P = function() {
            function g(g2, D2) {
              this.message = g2;
              this.g = D2;
            }
            g.prototype = Error();
            g.prototype.name = "DNLMarkerError";
            return g.constructor = g;
          }();
          (function() {
            function g() {
              this.M = null;
              this.B = -1;
            }
            function W(a, d) {
              for (var f = 0, e = [], b, B, k = 16; 0 < k && !a[k - 1]; ) k--;
              e.push({ children: [], index: 0 });
              var l = e[0], r;
              for (b = 0; b < k; b++) {
                for (B = 0; B < a[b]; B++) {
                  l = e.pop();
                  for (l.children[l.index] = d[f]; 0 < l.index; ) l = e.pop();
                  l.index++;
                  for (e.push(l); e.length <= b; ) e.push(r = { children: [], index: 0 }), l.children[l.index] = r.children, l = r;
                  f++;
                }
                b + 1 < k && (e.push(r = { children: [], index: 0 }), l.children[l.index] = r.children, l = r);
              }
              return e[0].children;
            }
            function X(a, d, f, e, b, B, k, l, r) {
              function n() {
                if (0 < x) return x--, z >> x & 1;
                z = a[d++];
                if (255 === z) {
                  var c2 = a[d++];
                  if (c2) {
                    if (220 === c2 && g2) {
                      d += 2;
                      var b2 = a[d++] << 8 | a[d++];
                      if (0 < b2 && b2 !== f.g) throw new P("Found DNL marker (0xFFDC) while parsing scan data", b2);
                    }
                    throw new D("unexpected marker " + (z << 8 | c2).toString(16));
                  }
                }
                x = 7;
                return z >>> 7;
              }
              function q(a2) {
                for (; ; ) {
                  a2 = a2[n()];
                  if ("number" === typeof a2) return a2;
                  if ("object" !== ("undefined" === typeof a2 ? "undefined" : V(a2))) throw new D("invalid huffman sequence");
                }
              }
              function h(a2) {
                for (var c2 = 0; 0 < a2; ) c2 = c2 << 1 | n(), a2--;
                return c2;
              }
              function c(a2) {
                if (1 === a2) return 1 === n() ? 1 : -1;
                var c2 = h(a2);
                return c2 >= 1 << a2 - 1 ? c2 : c2 + (-1 << a2) + 1;
              }
              function C(a2, b2) {
                var d2 = q(a2.D);
                d2 = 0 === d2 ? 0 : c(d2);
                a2.a[b2] = a2.m += d2;
                for (d2 = 1; 64 > d2; ) {
                  var h2 = q(a2.o), k2 = h2 & 15;
                  h2 >>= 4;
                  if (0 === k2) {
                    if (15 > h2) break;
                    d2 += 16;
                  } else d2 += h2, a2.a[b2 + J[d2]] = c(k2), d2++;
                }
              }
              function w(a2, d2) {
                var b2 = q(a2.D);
                b2 = 0 === b2 ? 0 : c(b2) << r;
                a2.a[d2] = a2.m += b2;
              }
              function p(a2, c2) {
                a2.a[c2] |= n() << r;
              }
              function m(a2, b2) {
                if (0 < A) A--;
                else for (var d2 = B; d2 <= k; ) {
                  var e2 = q(a2.o), f2 = e2 & 15;
                  e2 >>= 4;
                  if (0 === f2) {
                    if (15 > e2) {
                      A = h(e2) + (1 << e2) - 1;
                      break;
                    }
                    d2 += 16;
                  } else d2 += e2, a2.a[b2 + J[d2]] = c(f2) * (1 << r), d2++;
                }
              }
              function t2(a2, d2) {
                for (var b2 = B, e2 = 0, f2; b2 <= k; ) {
                  f2 = d2 + J[b2];
                  var l2 = 0 > a2.a[f2] ? -1 : 1;
                  switch (E) {
                    case 0:
                      e2 = q(a2.o);
                      f2 = e2 & 15;
                      e2 >>= 4;
                      if (0 === f2) 15 > e2 ? (A = h(e2) + (1 << e2), E = 4) : (e2 = 16, E = 1);
                      else {
                        if (1 !== f2) throw new D("invalid ACn encoding");
                        Q = c(f2);
                        E = e2 ? 2 : 3;
                      }
                      continue;
                    case 1:
                    case 2:
                      a2.a[f2] ? a2.a[f2] += l2 * (n() << r) : (e2--, 0 === e2 && (E = 2 === E ? 3 : 0));
                      break;
                    case 3:
                      a2.a[f2] ? a2.a[f2] += l2 * (n() << r) : (a2.a[f2] = Q << r, E = 0);
                      break;
                    case 4:
                      a2.a[f2] && (a2.a[f2] += l2 * (n() << r));
                  }
                  b2++;
                }
                4 === E && (A--, 0 === A && (E = 0));
              }
              var g2 = 9 < arguments.length && void 0 !== arguments[9] ? arguments[9] : false, u = f.P, v = d, z = 0, x = 0, A = 0, E = 0, Q, K2 = e.length, F, L2, M, I;
              var R = f.S ? 0 === B ? 0 === l ? w : p : 0 === l ? m : t2 : C;
              var G = 0;
              var O = 1 === K2 ? e[0].c * e[0].l : u * f.O;
              for (var S6, T; G < O; ) {
                var U = b ? Math.min(O - G, b) : O;
                for (F = 0; F < K2; F++) e[F].m = 0;
                A = 0;
                if (1 === K2) {
                  var y = e[0];
                  for (I = 0; I < U; I++) R(y, 64 * ((y.c + 1) * (G / y.c | 0) + G % y.c)), G++;
                } else for (I = 0; I < U; I++) {
                  for (F = 0; F < K2; F++) for (y = e[F], S6 = y.h, T = y.j, L2 = 0; L2 < T; L2++) for (M = 0; M < S6; M++) R(y, 64 * ((y.c + 1) * ((G / u | 0) * y.j + L2) + (G % u * y.h + M)));
                  G++;
                }
                x = 0;
                (y = N(a, d)) && y.f && ((0, _util.warn)("decodeScan - unexpected MCU data, current marker is: " + y.f), d = y.offset);
                y = y && y.F;
                if (!y || 65280 >= y) throw new D("marker was not found");
                if (65488 <= y && 65495 >= y) d += 2;
                else break;
              }
              (y = N(a, d)) && y.f && ((0, _util.warn)("decodeScan - unexpected Scan data, current marker is: " + y.f), d = y.offset);
              return d - v;
            }
            function Y(a, d) {
              for (var f = d.c, e = d.l, b = new Int16Array(64), B = 0; B < e; B++) for (var k = 0; k < f; k++) {
                var l = 64 * ((d.c + 1) * B + k), r = b, n = d.G, q = d.a;
                if (!n) throw new D("missing required Quantization Table.");
                for (var h = 0; 64 > h; h += 8) {
                  var c = q[l + h];
                  var C = q[l + h + 1];
                  var w = q[l + h + 2];
                  var p = q[l + h + 3];
                  var m = q[l + h + 4];
                  var t2 = q[l + h + 5];
                  var g2 = q[l + h + 6];
                  var u = q[l + h + 7];
                  c *= n[h];
                  if (0 === (C | w | p | m | t2 | g2 | u)) c = 5793 * c + 512 >> 10, r[h] = c, r[h + 1] = c, r[h + 2] = c, r[h + 3] = c, r[h + 4] = c, r[h + 5] = c, r[h + 6] = c, r[h + 7] = c;
                  else {
                    C *= n[h + 1];
                    w *= n[h + 2];
                    p *= n[h + 3];
                    m *= n[h + 4];
                    t2 *= n[h + 5];
                    g2 *= n[h + 6];
                    u *= n[h + 7];
                    var v = 5793 * c + 128 >> 8;
                    var z = 5793 * m + 128 >> 8;
                    var x = w;
                    var A = g2;
                    m = 2896 * (C - u) + 128 >> 8;
                    u = 2896 * (C + u) + 128 >> 8;
                    p <<= 4;
                    t2 <<= 4;
                    v = v + z + 1 >> 1;
                    z = v - z;
                    c = 3784 * x + 1567 * A + 128 >> 8;
                    x = 1567 * x - 3784 * A + 128 >> 8;
                    A = c;
                    m = m + t2 + 1 >> 1;
                    t2 = m - t2;
                    u = u + p + 1 >> 1;
                    p = u - p;
                    v = v + A + 1 >> 1;
                    A = v - A;
                    z = z + x + 1 >> 1;
                    x = z - x;
                    c = 2276 * m + 3406 * u + 2048 >> 12;
                    m = 3406 * m - 2276 * u + 2048 >> 12;
                    u = c;
                    c = 799 * p + 4017 * t2 + 2048 >> 12;
                    p = 4017 * p - 799 * t2 + 2048 >> 12;
                    t2 = c;
                    r[h] = v + u;
                    r[h + 7] = v - u;
                    r[h + 1] = z + t2;
                    r[h + 6] = z - t2;
                    r[h + 2] = x + p;
                    r[h + 5] = x - p;
                    r[h + 3] = A + m;
                    r[h + 4] = A - m;
                  }
                }
                for (n = 0; 8 > n; ++n) c = r[n], C = r[n + 8], w = r[n + 16], p = r[n + 24], m = r[n + 32], t2 = r[n + 40], g2 = r[n + 48], u = r[n + 56], 0 === (C | w | p | m | t2 | g2 | u) ? (c = 5793 * c + 8192 >> 14, c = -2040 > c ? 0 : 2024 <= c ? 255 : c + 2056 >> 4, q[l + n] = c, q[l + n + 8] = c, q[l + n + 16] = c, q[l + n + 24] = c, q[l + n + 32] = c, q[l + n + 40] = c, q[l + n + 48] = c, q[l + n + 56] = c) : (v = 5793 * c + 2048 >> 12, z = 5793 * m + 2048 >> 12, x = w, A = g2, m = 2896 * (C - u) + 2048 >> 12, u = 2896 * (C + u) + 2048 >> 12, v = (v + z + 1 >> 1) + 4112, z = v - z, c = 3784 * x + 1567 * A + 2048 >> 12, x = 1567 * x - 3784 * A + 2048 >> 12, A = c, m = m + t2 + 1 >> 1, t2 = m - t2, u = u + p + 1 >> 1, p = u - p, v = v + A + 1 >> 1, A = v - A, z = z + x + 1 >> 1, x = z - x, c = 2276 * m + 3406 * u + 2048 >> 12, m = 3406 * m - 2276 * u + 2048 >> 12, u = c, c = 799 * p + 4017 * t2 + 2048 >> 12, p = 4017 * p - 799 * t2 + 2048 >> 12, t2 = c, c = v + u, u = v - u, C = z + t2, g2 = z - t2, w = x + p, t2 = x - p, p = A + m, m = A - m, c = 16 > c ? 0 : 4080 <= c ? 255 : c >> 4, C = 16 > C ? 0 : 4080 <= C ? 255 : C >> 4, w = 16 > w ? 0 : 4080 <= w ? 255 : w >> 4, p = 16 > p ? 0 : 4080 <= p ? 255 : p >> 4, m = 16 > m ? 0 : 4080 <= m ? 255 : m >> 4, t2 = 16 > t2 ? 0 : 4080 <= t2 ? 255 : t2 >> 4, g2 = 16 > g2 ? 0 : 4080 <= g2 ? 255 : g2 >> 4, u = 16 > u ? 0 : 4080 <= u ? 255 : u >> 4, q[l + n] = c, q[l + n + 8] = C, q[l + n + 16] = w, q[l + n + 24] = p, q[l + n + 32] = m, q[l + n + 40] = t2, q[l + n + 48] = g2, q[l + n + 56] = u);
              }
              return d.a;
            }
            function N(a, d) {
              var f = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : d, e = a.length - 1;
              f = f < d ? f : d;
              if (d >= e) return null;
              var b = a[d] << 8 | a[d + 1];
              if (65472 <= b && 65534 >= b) return { f: null, F: b, offset: d };
              for (var B = a[f] << 8 | a[f + 1]; !(65472 <= B && 65534 >= B); ) {
                if (++f >= e) return null;
                B = a[f] << 8 | a[f + 1];
              }
              return { f: b.toString(16), F: B, offset: f };
            }
            var J = new Uint8Array([
              0,
              1,
              8,
              16,
              9,
              2,
              3,
              10,
              17,
              24,
              32,
              25,
              18,
              11,
              4,
              5,
              12,
              19,
              26,
              33,
              40,
              48,
              41,
              34,
              27,
              20,
              13,
              6,
              7,
              14,
              21,
              28,
              35,
              42,
              49,
              56,
              57,
              50,
              43,
              36,
              29,
              22,
              15,
              23,
              30,
              37,
              44,
              51,
              58,
              59,
              52,
              45,
              38,
              31,
              39,
              46,
              53,
              60,
              61,
              54,
              47,
              55,
              62,
              63
            ]);
            g.prototype = { parse: function(a) {
              function d() {
                var d2 = a[k] << 8 | a[k + 1];
                k += 2;
                return d2;
              }
              function f() {
                var b2 = d();
                b2 = k + b2 - 2;
                var c2 = N(a, b2, k);
                c2 && c2.f && ((0, _util.warn)("readDataBlock - incorrect length, current marker is: " + c2.f), b2 = c2.offset);
                b2 = a.subarray(k, b2);
                k += b2.length;
                return b2;
              }
              function e(a2) {
                for (var b2 = Math.ceil(a2.v / 8 / a2.s), c2 = Math.ceil(a2.g / 8 / a2.u), d2 = 0; d2 < a2.b.length; d2++) {
                  v = a2.b[d2];
                  var e2 = Math.ceil(Math.ceil(a2.v / 8) * v.h / a2.s), f2 = Math.ceil(Math.ceil(a2.g / 8) * v.j / a2.u);
                  v.a = new Int16Array(64 * c2 * v.j * (b2 * v.h + 1));
                  v.c = e2;
                  v.l = f2;
                }
                a2.P = b2;
                a2.O = c2;
              }
              var b = (1 < arguments.length && void 0 !== arguments[1] ? arguments[1] : {}).N, B = void 0 === b ? null : b, k = 0, l = null, r = 0;
              b = [];
              var n = [], q = [], h = d();
              if (65496 !== h) throw new D("SOI not found");
              for (h = d(); 65497 !== h; ) {
                switch (h) {
                  case 65504:
                  case 65505:
                  case 65506:
                  case 65507:
                  case 65508:
                  case 65509:
                  case 65510:
                  case 65511:
                  case 65512:
                  case 65513:
                  case 65514:
                  case 65515:
                  case 65516:
                  case 65517:
                  case 65518:
                  case 65519:
                  case 65534:
                    var c = f();
                    65518 === h && 65 === c[0] && 100 === c[1] && 111 === c[2] && 98 === c[3] && 101 === c[4] && (l = { version: c[5] << 8 | c[6], Y: c[7] << 8 | c[8], Z: c[9] << 8 | c[10], W: c[11] });
                    break;
                  case 65499:
                    h = d() + k - 2;
                    for (var g2; k < h; ) {
                      var w = a[k++], p = new Uint16Array(64);
                      if (0 === w >> 4) for (c = 0; 64 > c; c++) g2 = J[c], p[g2] = a[k++];
                      else if (1 === w >> 4) for (c = 0; 64 > c; c++) g2 = J[c], p[g2] = d();
                      else throw new D("DQT - invalid table spec");
                      b[w & 15] = p;
                    }
                    break;
                  case 65472:
                  case 65473:
                  case 65474:
                    if (m) throw new D("Only single frame JPEGs supported");
                    d();
                    var m = {};
                    m.X = 65473 === h;
                    m.S = 65474 === h;
                    m.precision = a[k++];
                    h = d();
                    m.g = B || h;
                    m.v = d();
                    m.b = [];
                    m.C = {};
                    c = a[k++];
                    for (h = p = w = 0; h < c; h++) {
                      g2 = a[k];
                      var t2 = a[k + 1] >> 4;
                      var H = a[k + 1] & 15;
                      w < t2 && (w = t2);
                      p < H && (p = H);
                      t2 = m.b.push({ h: t2, j: H, T: a[k + 2], G: null });
                      m.C[g2] = t2 - 1;
                      k += 3;
                    }
                    m.s = w;
                    m.u = p;
                    e(m);
                    break;
                  case 65476:
                    g2 = d();
                    for (h = 2; h < g2; ) {
                      w = a[k++];
                      p = new Uint8Array(16);
                      for (c = t2 = 0; 16 > c; c++, k++) t2 += p[c] = a[k];
                      H = new Uint8Array(t2);
                      for (c = 0; c < t2; c++, k++) H[c] = a[k];
                      h += 17 + t2;
                      (0 === w >> 4 ? q : n)[w & 15] = W(p, H);
                    }
                    break;
                  case 65501:
                    d();
                    var u = d();
                    break;
                  case 65498:
                    c = 1 === ++r && !B;
                    d();
                    w = a[k++];
                    g2 = [];
                    for (h = 0; h < w; h++) {
                      p = m.C[a[k++]];
                      var v = m.b[p];
                      p = a[k++];
                      v.D = q[p >> 4];
                      v.o = n[p & 15];
                      g2.push(v);
                    }
                    h = a[k++];
                    w = a[k++];
                    p = a[k++];
                    try {
                      var z = X(a, k, m, g2, u, h, w, p >> 4, p & 15, c);
                      k += z;
                    } catch (x) {
                      if (x instanceof P) return (0, _util.warn)('Attempting to re-parse JPEG image using "scanLines" parameter found in DNL marker (0xFFDC) segment.'), this.parse(a, { N: x.g });
                      throw x;
                    }
                    break;
                  case 65500:
                    k += 4;
                    break;
                  case 65535:
                    255 !== a[k] && k--;
                    break;
                  default:
                    if (255 === a[k - 3] && 192 <= a[k - 2] && 254 >= a[k - 2]) k -= 3;
                    else if ((c = N(a, k - 2)) && c.f) (0, _util.warn)("JpegImage.parse - unexpected data, current marker is: " + c.f), k = c.offset;
                    else throw new D("unknown marker " + h.toString(16));
                }
                h = d();
              }
              this.width = m.v;
              this.height = m.g;
              this.A = l;
              this.b = [];
              for (h = 0; h < m.b.length; h++) {
                v = m.b[h];
                if (u = b[v.T]) v.G = u;
                this.b.push({ R: Y(m, v), U: v.h / m.s, V: v.j / m.u, c: v.c, l: v.l });
              }
              this.i = this.b.length;
            }, L: function(a, d) {
              var f = this.width / a, e = this.height / d, b, g2, k = this.b.length, l = a * d * k, r = new Uint8ClampedArray(l), n = new Uint32Array(a);
              for (g2 = 0; g2 < k; g2++) {
                var q = this.b[g2];
                var h = q.U * f;
                var c = q.V * e;
                var C = g2;
                var w = q.R;
                var p = q.c + 1 << 3;
                for (b = 0; b < a; b++) q = 0 | b * h, n[b] = (q & 4294967288) << 3 | q & 7;
                for (h = 0; h < d; h++) for (q = 0 | h * c, q = p * (q & 4294967288) | (q & 7) << 3, b = 0; b < a; b++) r[C] = w[q + n[b]], C += k;
              }
              if (e = this.M) for (g2 = 0; g2 < l; ) for (f = q = 0; q < k; q++, g2++, f += 2) r[g2] = (r[g2] * e[f] >> 8) + e[f + 1];
              return r;
            }, w: function() {
              return this.A ? !!this.A.W : 3 === this.i ? 0 === this.B ? false : true : 1 === this.B ? true : false;
            }, I: function(a) {
              for (var d, f, e, b = 0, g2 = a.length; b < g2; b += 3) d = a[b], f = a[b + 1], e = a[b + 2], a[b] = d - 179.456 + 1.402 * e, a[b + 1] = d + 135.459 - 0.344 * f - 0.714 * e, a[b + 2] = d - 226.816 + 1.772 * f;
              return a;
            }, K: function(a) {
              for (var d, f, e, b, g2 = 0, k = 0, l = a.length; k < l; k += 4) d = a[k], f = a[k + 1], e = a[k + 2], b = a[k + 3], a[g2++] = -122.67195406894 + f * (-660635669420364e-19 * f + 437130475926232e-18 * e - 54080610064599e-18 * d + 48449797120281e-17 * b - 0.154362151871126) + e * (-957964378445773e-18 * e + 817076911346625e-18 * d - 0.00477271405408747 * b + 1.53380253221734) + d * (961250184130688e-18 * d - 0.00266257332283933 * b + 0.48357088451265) + b * (-336197177618394e-18 * b + 0.484791561490776), a[g2++] = 107.268039397724 + f * (219927104525741e-19 * f - 640992018297945e-18 * e + 659397001245577e-18 * d + 426105652938837e-18 * b - 0.176491792462875) + e * (-778269941513683e-18 * e + 0.00130872261408275 * d + 770482631801132e-18 * b - 0.151051492775562) + d * (0.00126935368114843 * d - 0.00265090189010898 * b + 0.25802910206845) + b * (-318913117588328e-18 * b - 0.213742400323665), a[g2++] = -20.810012546947 + f * (-570115196973677e-18 * f - 263409051004589e-19 * e + 0.0020741088115012 * d - 0.00288260236853442 * b + 0.814272968359295) + e * (-153496057440975e-19 * e - 132689043961446e-18 * d + 560833691242812e-18 * b - 0.195152027534049) + d * (0.00174418132927582 * d - 0.00255243321439347 * b + 0.116935020465145) + b * (-343531996510555e-18 * b + 0.24165260232407);
              return a.subarray(
                0,
                g2
              );
            }, J: function(a) {
              for (var d, f, e, b = 0, g2 = a.length; b < g2; b += 4) d = a[b], f = a[b + 1], e = a[b + 2], a[b] = 434.456 - d - 1.402 * e, a[b + 1] = 119.541 - d + 0.344 * f + 0.714 * e, a[b + 2] = 481.816 - d - 1.772 * f;
              return a;
            }, H: function(a) {
              for (var d, f, e, b, g2 = 0, k = 1 / 255, l = 0, r = a.length; l < r; l += 4) d = a[l] * k, f = a[l + 1] * k, e = a[l + 2] * k, b = a[l + 3] * k, a[g2++] = 255 + d * (-4.387332384609988 * d + 54.48615194189176 * f + 18.82290502165302 * e + 212.25662451639585 * b - 285.2331026137004) + f * (1.7149763477362134 * f - 5.6096736904047315 * e - 17.873870861415444 * b - 5.497006427196366) + e * (-2.5217340131683033 * e - 21.248923337353073 * b + 17.5119270841813) - b * (21.86122147463605 * b + 189.48180835922747), a[g2++] = 255 + d * (8.841041422036149 * d + 60.118027045597366 * f + 6.871425592049007 * e + 31.159100130055922 * b - 79.2970844816548) + f * (-15.310361306967817 * f + 17.575251261109482 * e + 131.35250912493976 * b - 190.9453302588951) + e * (4.444339102852739 * e + 9.8632861493405 * b - 24.86741582555878) - b * (20.737325471181034 * b + 187.80453709719578), a[g2++] = 255 + d * (0.8842522430003296 * d + 8.078677503112928 * f + 30.89978309703729 * e - 0.23883238689178934 * b - 14.183576799673286) + f * (10.49593273432072 * f + 63.02378494754052 * e + 50.606957656360734 * b - 112.23884253719248) + e * (0.03296041114873217 * e + 115.60384449646641 * b - 193.58209356861505) - b * (22.33816807309886 * b + 180.12613974708367);
              return a.subarray(0, g2);
            }, getData: function(a, d, f) {
              if (4 < this.i) throw new D("Unsupported color mode");
              a = this.L(a, d);
              if (1 === this.i && f) {
                f = a.length;
                d = new Uint8ClampedArray(3 * f);
                for (var e = 0, b = 0; b < f; b++) {
                  var g2 = a[b];
                  d[e++] = g2;
                  d[e++] = g2;
                  d[e++] = g2;
                }
                return d;
              }
              if (3 === this.i && this.w()) return this.I(a);
              if (4 === this.i) {
                if (this.w()) return f ? this.K(a) : this.J(a);
                if (f) return this.H(a);
              }
              return a;
            } };
            UTIF3.JpegDecoder = g;
          })();
        })();
        UTIF3.encodeImage = function(rgba, w, h, metadata) {
          var idf = {
            "t256": [w],
            "t257": [h],
            "t258": [8, 8, 8, 8],
            "t259": [1],
            "t262": [2],
            "t273": [1e3],
            // strips offset
            "t277": [4],
            "t278": [h],
            /* rows per strip */
            "t279": [w * h * 4],
            // strip byte counts
            "t282": [1],
            "t283": [1],
            "t284": [1],
            "t286": [0],
            "t287": [0],
            "t296": [1],
            "t305": ["Photopea (UTIF.js)"],
            "t338": [1]
          };
          if (metadata) for (var i in metadata) idf[i] = metadata[i];
          var prfx = new Uint8Array(UTIF3.encode([idf]));
          var img = new Uint8Array(rgba);
          var data = new Uint8Array(1e3 + w * h * 4);
          for (var i = 0; i < prfx.length; i++) data[i] = prfx[i];
          for (var i = 0; i < img.length; i++) data[1e3 + i] = img[i];
          return data.buffer;
        };
        UTIF3.encode = function(ifds) {
          var data = new Uint8Array(2e4), offset = 4, bin = UTIF3._binBE;
          data[0] = 77;
          data[1] = 77;
          data[3] = 42;
          var ifdo = 8;
          bin.writeUint(data, offset, ifdo);
          offset += 4;
          for (var i = 0; i < ifds.length; i++) {
            var noffs = UTIF3._writeIFD(bin, data, ifdo, ifds[i]);
            ifdo = noffs[1];
            if (i < ifds.length - 1) bin.writeUint(data, noffs[0], ifdo);
          }
          return data.slice(0, ifdo).buffer;
        };
        UTIF3.decode = function(buff) {
          UTIF3.decode._decodeG3.allow2D = null;
          var data = new Uint8Array(buff), offset = 0;
          var id = UTIF3._binBE.readASCII(data, offset, 2);
          offset += 2;
          var bin = id == "II" ? UTIF3._binLE : UTIF3._binBE;
          var num2 = bin.readUshort(data, offset);
          offset += 2;
          var ifdo = bin.readUint(data, offset);
          offset += 4;
          var ifds = [];
          while (true) {
            var noff = UTIF3._readIFD(bin, data, ifdo, ifds, 0, false);
            ifdo = bin.readUint(data, noff);
            if (ifdo == 0) break;
          }
          return ifds;
        };
        UTIF3.decodeImage = function(buff, img, ifds) {
          var data = new Uint8Array(buff);
          var id = UTIF3._binBE.readASCII(data, 0, 2);
          if (img["t256"] == null) return;
          img.isLE = id == "II";
          img.width = img["t256"][0];
          img.height = img["t257"][0];
          var cmpr = img["t259"] ? img["t259"][0] : 1;
          var fo = img["t266"] ? img["t266"][0] : 1;
          if (img["t284"] && img["t284"][0] == 2) log("PlanarConfiguration 2 should not be used!");
          var bipp;
          if (img["t258"]) bipp = Math.min(32, img["t258"][0]) * img["t258"].length;
          else bipp = img["t277"] ? img["t277"][0] : 1;
          if (cmpr == 1 && img["t279"] != null && img["t278"] && img["t262"][0] == 32803) {
            bipp = Math.round(img["t279"][0] * 8 / (img.width * img["t278"][0]));
          }
          var bipl = Math.ceil(img.width * bipp / 8) * 8;
          var soff = img["t273"];
          if (soff == null) soff = img["t324"];
          var bcnt = img["t279"];
          if (cmpr == 1 && soff.length == 1) bcnt = [img.height * (bipl >>> 3)];
          if (bcnt == null) bcnt = img["t325"];
          var bytes = new Uint8Array(img.height * (bipl >>> 3)), bilen = 0;
          if (img["t322"] != null) {
            var tw = img["t322"][0], th = img["t323"][0];
            var tx = Math.floor((img.width + tw - 1) / tw);
            var ty = Math.floor((img.height + th - 1) / th);
            var tbuff = new Uint8Array(Math.ceil(tw * th * bipp / 8) | 0);
            for (var y = 0; y < ty; y++)
              for (var x = 0; x < tx; x++) {
                var i = y * tx + x;
                for (var j = 0; j < tbuff.length; j++) tbuff[j] = 0;
                UTIF3.decode._decompress(img, ifds, data, soff[i], bcnt[i], cmpr, tbuff, 0, fo);
                if (cmpr == 6) bytes = tbuff;
                else UTIF3._copyTile(tbuff, Math.ceil(tw * bipp / 8) | 0, th, bytes, Math.ceil(img.width * bipp / 8) | 0, img.height, Math.ceil(x * tw * bipp / 8) | 0, y * th);
              }
            bilen = bytes.length * 8;
          } else {
            var rps = img["t278"] ? img["t278"][0] : img.height;
            rps = Math.min(rps, img.height);
            for (var i = 0; i < soff.length; i++) {
              UTIF3.decode._decompress(img, ifds, data, soff[i], bcnt[i], cmpr, bytes, Math.ceil(bilen / 8) | 0, fo);
              bilen += bipl * rps;
            }
            bilen = Math.min(bilen, bytes.length * 8);
          }
          img.data = new Uint8Array(bytes.buffer, 0, Math.ceil(bilen / 8) | 0);
        };
        UTIF3.decode._decompress = function(img, ifds, data, off, len, cmpr, tgt, toff, fo) {
          if (false) {
          } else if (cmpr == 1 || len == tgt.length && cmpr != 32767) for (var j = 0; j < len; j++) tgt[toff + j] = data[off + j];
          else if (cmpr == 3) UTIF3.decode._decodeG3(data, off, len, tgt, toff, img.width, fo);
          else if (cmpr == 4) UTIF3.decode._decodeG4(data, off, len, tgt, toff, img.width, fo);
          else if (cmpr == 5) UTIF3.decode._decodeLZW(data, off, tgt, toff);
          else if (cmpr == 6) UTIF3.decode._decodeOldJPEG(img, data, off, len, tgt, toff);
          else if (cmpr == 7) UTIF3.decode._decodeNewJPEG(img, data, off, len, tgt, toff);
          else if (cmpr == 8) {
            var src = new Uint8Array(data.buffer, off, len);
            var bin = pako2["inflate"](src);
            for (var i = 0; i < bin.length; i++) tgt[toff + i] = bin[i];
          } else if (cmpr == 32767) UTIF3.decode._decodeARW(img, data, off, len, tgt, toff);
          else if (cmpr == 32773) UTIF3.decode._decodePackBits(data, off, len, tgt, toff);
          else if (cmpr == 32809) UTIF3.decode._decodeThunder(data, off, len, tgt, toff);
          else if (cmpr == 34713)
            UTIF3.decode._decodeNikon(img, ifds, data, off, len, tgt, toff);
          else log("Unknown compression", cmpr);
          var bps = img["t258"] ? Math.min(32, img["t258"][0]) : 1;
          var noc = img["t277"] ? img["t277"][0] : 1, bpp = bps * noc >>> 3, h = img["t278"] ? img["t278"][0] : img.height, bpl = Math.ceil(bps * noc * img.width / 8);
          if (bps == 16 && !img.isLE && img["t33422"] == null)
            for (var y = 0; y < h; y++) {
              var roff = toff + y * bpl;
              for (var x = 1; x < bpl; x += 2) {
                var t2 = tgt[roff + x];
                tgt[roff + x] = tgt[roff + x - 1];
                tgt[roff + x - 1] = t2;
              }
            }
          if (img["t317"] && img["t317"][0] == 2) {
            for (var y = 0; y < h; y++) {
              var ntoff = toff + y * bpl;
              if (bps == 16) for (var j = bpp; j < bpl; j += 2) {
                var nv = (tgt[ntoff + j + 1] << 8 | tgt[ntoff + j]) + (tgt[ntoff + j - bpp + 1] << 8 | tgt[ntoff + j - bpp]);
                tgt[ntoff + j] = nv & 255;
                tgt[ntoff + j + 1] = nv >>> 8 & 255;
              }
              else if (noc == 3) for (var j = 3; j < bpl; j += 3) {
                tgt[ntoff + j] = tgt[ntoff + j] + tgt[ntoff + j - 3] & 255;
                tgt[ntoff + j + 1] = tgt[ntoff + j + 1] + tgt[ntoff + j - 2] & 255;
                tgt[ntoff + j + 2] = tgt[ntoff + j + 2] + tgt[ntoff + j - 1] & 255;
              }
              else for (var j = bpp; j < bpl; j++) tgt[ntoff + j] = tgt[ntoff + j] + tgt[ntoff + j - bpp] & 255;
            }
          }
        };
        UTIF3.decode._ljpeg_diff = function(data, prm, huff) {
          var getbithuff = UTIF3.decode._getbithuff;
          var len, diff;
          len = getbithuff(data, prm, huff[0], huff);
          diff = getbithuff(data, prm, len, 0);
          if ((diff & 1 << len - 1) == 0) diff -= (1 << len) - 1;
          return diff;
        };
        UTIF3.decode._decodeARW = function(img, inp, off, src_length, tgt, toff) {
          var raw_width = img["t256"][0], height = img["t257"][0], tiff_bps = img["t258"][0];
          var bin = img.isLE ? UTIF3._binLE : UTIF3._binBE;
          var arw2 = raw_width * height == src_length || raw_width * height * 1.5 == src_length;
          if (!arw2) {
            height += 8;
            var prm = [off, 0, 0, 0];
            var huff = new Uint16Array(32770);
            var tab = [
              3857,
              3856,
              3599,
              3342,
              3085,
              2828,
              2571,
              2314,
              2057,
              1800,
              1543,
              1286,
              1029,
              772,
              771,
              768,
              514,
              513
            ];
            var i, c, n, col, row, sum = 0;
            var ljpeg_diff = UTIF3.decode._ljpeg_diff;
            huff[0] = 15;
            for (n = i = 0; i < 18; i++) {
              var lim = 32768 >>> (tab[i] >>> 8);
              for (var c = 0; c < lim; c++) huff[++n] = tab[i];
            }
            for (col = raw_width; col--; )
              for (row = 0; row < height + 1; row += 2) {
                if (row == height) row = 1;
                sum += ljpeg_diff(inp, prm, huff);
                if (row < height) {
                  var clr = sum & 4095;
                  UTIF3.decode._putsF(tgt, (row * raw_width + col) * tiff_bps, clr << 16 - tiff_bps);
                }
              }
            return;
          }
          if (raw_width * height * 1.5 == src_length) {
            for (var i = 0; i < src_length; i += 3) {
              var b0 = inp[off + i + 0], b1 = inp[off + i + 1], b2 = inp[off + i + 2];
              tgt[toff + i] = b1 << 4 | b0 >>> 4;
              tgt[toff + i + 1] = b0 << 4 | b2 >>> 4;
              tgt[toff + i + 2] = b2 << 4 | b1 >>> 4;
            }
            return;
          }
          var pix = new Uint16Array(16);
          var row, col, val, max, min, imax, imin, sh, bit, i, dp;
          var data = new Uint8Array(raw_width + 1);
          for (row = 0; row < height; row++) {
            for (var j = 0; j < raw_width; j++) data[j] = inp[off++];
            for (dp = 0, col = 0; col < raw_width - 30; dp += 16) {
              max = 2047 & (val = bin.readUint(data, dp));
              min = 2047 & val >>> 11;
              imax = 15 & val >>> 22;
              imin = 15 & val >>> 26;
              for (sh = 0; sh < 4 && 128 << sh <= max - min; sh++) ;
              for (bit = 30, i = 0; i < 16; i++)
                if (i == imax) pix[i] = max;
                else if (i == imin) pix[i] = min;
                else {
                  pix[i] = ((bin.readUshort(data, dp + (bit >> 3)) >>> (bit & 7) & 127) << sh) + min;
                  if (pix[i] > 2047) pix[i] = 2047;
                  bit += 7;
                }
              for (i = 0; i < 16; i++, col += 2) {
                var clr = pix[i] << 1;
                UTIF3.decode._putsF(tgt, (row * raw_width + col) * tiff_bps, clr << 16 - tiff_bps);
              }
              col -= col & 1 ? 1 : 31;
            }
          }
        };
        UTIF3.decode._decodeNikon = function(img, imgs, data, off, src_length, tgt, toff) {
          var nikon_tree = [
            [
              0,
              0,
              1,
              5,
              1,
              1,
              1,
              1,
              1,
              1,
              2,
              0,
              0,
              0,
              0,
              0,
              0,
              /* 12-bit lossy */
              5,
              4,
              3,
              6,
              2,
              7,
              1,
              0,
              8,
              9,
              11,
              10,
              12
            ],
            [
              0,
              0,
              1,
              5,
              1,
              1,
              1,
              1,
              1,
              1,
              2,
              0,
              0,
              0,
              0,
              0,
              0,
              /* 12-bit lossy after split */
              57,
              90,
              56,
              39,
              22,
              5,
              4,
              3,
              2,
              1,
              0,
              11,
              12,
              12
            ],
            [
              0,
              0,
              1,
              4,
              2,
              3,
              1,
              2,
              0,
              0,
              0,
              0,
              0,
              0,
              0,
              0,
              0,
              /* 12-bit lossless */
              5,
              4,
              6,
              3,
              7,
              2,
              8,
              1,
              9,
              0,
              10,
              11,
              12
            ],
            [
              0,
              0,
              1,
              4,
              3,
              1,
              1,
              1,
              1,
              1,
              2,
              0,
              0,
              0,
              0,
              0,
              0,
              /* 14-bit lossy */
              5,
              6,
              4,
              7,
              8,
              3,
              9,
              2,
              1,
              0,
              10,
              11,
              12,
              13,
              14
            ],
            [
              0,
              0,
              1,
              5,
              1,
              1,
              1,
              1,
              1,
              1,
              1,
              2,
              0,
              0,
              0,
              0,
              0,
              /* 14-bit lossy after split */
              8,
              92,
              75,
              58,
              41,
              7,
              6,
              5,
              4,
              3,
              2,
              1,
              0,
              13,
              14
            ],
            [
              0,
              0,
              1,
              4,
              2,
              2,
              3,
              1,
              2,
              0,
              0,
              0,
              0,
              0,
              0,
              0,
              0,
              /* 14-bit lossless */
              7,
              6,
              8,
              5,
              9,
              4,
              10,
              3,
              11,
              12,
              2,
              0,
              1,
              13,
              14
            ]
          ];
          var raw_width = img["t256"][0], height = img["t257"][0], tiff_bps = img["t258"][0];
          var tree = 0, split = 0;
          var make_decoder = UTIF3.decode._make_decoder;
          var getbithuff = UTIF3.decode._getbithuff;
          var mn = imgs[0].exifIFD.makerNote, md = mn["t150"] ? mn["t150"] : mn["t140"], mdo = 0;
          var ver0 = md[mdo++], ver1 = md[mdo++];
          if (ver0 == 73 || ver1 == 88) mdo += 2110;
          if (ver0 == 70) tree = 2;
          if (tiff_bps == 14) tree += 3;
          var vpred = [[0, 0], [0, 0]], bin = img.isLE ? UTIF3._binLE : UTIF3._binBE;
          for (var i = 0; i < 2; i++) for (var j = 0; j < 2; j++) {
            vpred[i][j] = bin.readShort(md, mdo);
            mdo += 2;
          }
          var max = 1 << tiff_bps & 32767, step = 0;
          var csize = bin.readShort(md, mdo);
          mdo += 2;
          if (csize > 1) step = Math.floor(max / (csize - 1));
          if (ver0 == 68 && ver1 == 32 && step > 0) split = bin.readShort(md, 562);
          var i;
          var row, col;
          var len, shl, diff;
          var min_v = 0;
          var hpred = [0, 0];
          var huff = make_decoder(nikon_tree[tree]);
          var prm = [off, 0, 0, 0];
          for (min_v = row = 0; row < height; row++) {
            if (split && row == split) {
              huff = make_decoder(nikon_tree[tree + 1]);
            }
            for (col = 0; col < raw_width; col++) {
              i = getbithuff(data, prm, huff[0], huff);
              len = i & 15;
              shl = i >>> 4;
              diff = (getbithuff(data, prm, len - shl, 0) << 1) + 1 << shl >>> 1;
              if ((diff & 1 << len - 1) == 0)
                diff -= (1 << len) - (shl == 0 ? 1 : 0);
              if (col < 2) hpred[col] = vpred[row & 1][col] += diff;
              else hpred[col & 1] += diff;
              var clr = Math.min(Math.max(hpred[col & 1], 0), (1 << tiff_bps) - 1);
              var bti = (row * raw_width + col) * tiff_bps;
              UTIF3.decode._putsF(tgt, bti, clr << 16 - tiff_bps);
            }
          }
        };
        UTIF3.decode._putsF = function(dt, pos, val) {
          val = val << 8 - (pos & 7);
          var o = pos >>> 3;
          dt[o] |= val >>> 16;
          dt[o + 1] |= val >>> 8;
          dt[o + 2] |= val;
        };
        UTIF3.decode._getbithuff = function(data, prm, nbits, huff) {
          var zero_after_ff = 0;
          var get_byte = UTIF3.decode._get_byte;
          var c;
          var off = prm[0], bitbuf = prm[1], vbits = prm[2], reset = prm[3];
          if (nbits == 0 || vbits < 0) return 0;
          while (!reset && vbits < nbits && (c = data[off++]) != -1 && !(reset = zero_after_ff && c == 255 && data[off++])) {
            bitbuf = (bitbuf << 8) + c;
            vbits += 8;
          }
          c = bitbuf << 32 - vbits >>> 32 - nbits;
          if (huff) {
            vbits -= huff[c + 1] >>> 8;
            c = huff[c + 1] & 255;
          } else
            vbits -= nbits;
          if (vbits < 0) throw "e";
          prm[0] = off;
          prm[1] = bitbuf;
          prm[2] = vbits;
          prm[3] = reset;
          return c;
        };
        UTIF3.decode._make_decoder = function(source) {
          var max, len, h, i, j;
          var huff = [];
          for (max = 16; max != 0 && !source[max]; max--) ;
          var si = 17;
          huff[0] = max;
          for (h = len = 1; len <= max; len++)
            for (i = 0; i < source[len]; i++, ++si)
              for (j = 0; j < 1 << max - len; j++)
                if (h <= 1 << max)
                  huff[h++] = len << 8 | source[si];
          return huff;
        };
        UTIF3.decode._decodeNewJPEG = function(img, data, off, len, tgt, toff) {
          var tables = img["t347"], tlen = tables ? tables.length : 0, buff = new Uint8Array(tlen + len);
          if (tables) {
            var SOI = 216, EOI2 = 217, boff = 0;
            for (var i = 0; i < tlen - 1; i++) {
              if (tables[i] == 255 && tables[i + 1] == EOI2) break;
              buff[boff++] = tables[i];
            }
            var byte1 = data[off], byte2 = data[off + 1];
            if (byte1 != 255 || byte2 != SOI) {
              buff[boff++] = byte1;
              buff[boff++] = byte2;
            }
            for (var i = 2; i < len; i++) buff[boff++] = data[off + i];
          } else for (var i = 0; i < len; i++) buff[i] = data[off + i];
          if (img["t262"][0] == 32803 || img["t262"][0] == 34892) {
            var bps = img["t258"][0];
            var out = UTIF3.LosslessJpegDecode(buff), olen = out.length;
            if (false) {
            } else if (bps == 16) {
              if (img.isLE) for (var i = 0; i < olen; i++) {
                tgt[toff + (i << 1)] = out[i] & 255;
                tgt[toff + (i << 1) + 1] = out[i] >>> 8;
              }
              else for (var i = 0; i < olen; i++) {
                tgt[toff + (i << 1)] = out[i] >>> 8;
                tgt[toff + (i << 1) + 1] = out[i] & 255;
              }
            } else if (bps == 14 || bps == 12) {
              var rst = 16 - bps;
              for (var i = 0; i < olen; i++) UTIF3.decode._putsF(tgt, i * bps, out[i] << rst);
            } else throw new Error("unsupported bit depth " + bps);
          } else {
            var parser = new UTIF3.JpegDecoder();
            parser.parse(buff);
            var decoded = parser.getData(parser.width, parser.height);
            for (var i = 0; i < decoded.length; i++) tgt[toff + i] = decoded[i];
          }
          if (img["t262"][0] == 6) img["t262"][0] = 2;
        };
        UTIF3.decode._decodeOldJPEGInit = function(img, data, off, len) {
          var SOI = 216, EOI2 = 217, DQT = 219, DHT = 196, DRI = 221, SOF0 = 192, SOS2 = 218;
          var joff = 0, soff = 0, tables, sosMarker2, isTiled = false, i, j, k;
          var jpgIchgFmt = img["t513"], jifoff = jpgIchgFmt ? jpgIchgFmt[0] : 0;
          var jpgIchgFmtLen = img["t514"], jiflen = jpgIchgFmtLen ? jpgIchgFmtLen[0] : 0;
          var soffTag = img["t324"] || img["t273"] || jpgIchgFmt;
          var ycbcrss = img["t530"], ssx = 0, ssy = 0;
          var spp = img["t277"] ? img["t277"][0] : 1;
          var jpgresint = img["t515"];
          if (soffTag) {
            soff = soffTag[0];
            isTiled = soffTag.length > 1;
          }
          if (!isTiled) {
            if (data[off] == 255 && data[off + 1] == SOI) return { jpegOffset: off };
            if (jpgIchgFmt != null) {
              if (data[off + jifoff] == 255 && data[off + jifoff + 1] == SOI) joff = off + jifoff;
              else log("JPEGInterchangeFormat does not point to SOI");
              if (jpgIchgFmtLen == null) log("JPEGInterchangeFormatLength field is missing");
              else if (jifoff >= soff || jifoff + jiflen <= soff) log("JPEGInterchangeFormatLength field value is invalid");
              if (joff != null) return { jpegOffset: joff };
            }
          }
          if (ycbcrss != null) {
            ssx = ycbcrss[0];
            ssy = ycbcrss[1];
          }
          if (jpgIchgFmt != null) {
            if (jpgIchgFmtLen != null)
              if (jiflen >= 2 && jifoff + jiflen <= soff) {
                if (data[off + jifoff + jiflen - 2] == 255 && data[off + jifoff + jiflen - 1] == SOI) tables = new Uint8Array(jiflen - 2);
                else tables = new Uint8Array(jiflen);
                for (i = 0; i < tables.length; i++) tables[i] = data[off + jifoff + i];
                log("Incorrect JPEG interchange format: using JPEGInterchangeFormat offset to derive tables");
              } else log("JPEGInterchangeFormat+JPEGInterchangeFormatLength > offset to first strip or tile");
          }
          if (tables == null) {
            var ooff = 0, out = [];
            out[ooff++] = 255;
            out[ooff++] = SOI;
            var qtables = img["t519"];
            if (qtables == null) throw new Error("JPEGQTables tag is missing");
            for (i = 0; i < qtables.length; i++) {
              out[ooff++] = 255;
              out[ooff++] = DQT;
              out[ooff++] = 0;
              out[ooff++] = 67;
              out[ooff++] = i;
              for (j = 0; j < 64; j++) out[ooff++] = data[off + qtables[i] + j];
            }
            for (k = 0; k < 2; k++) {
              var htables = img[k == 0 ? "t520" : "t521"];
              if (htables == null) throw new Error((k == 0 ? "JPEGDCTables" : "JPEGACTables") + " tag is missing");
              for (i = 0; i < htables.length; i++) {
                out[ooff++] = 255;
                out[ooff++] = DHT;
                var nc = 19;
                for (j = 0; j < 16; j++) nc += data[off + htables[i] + j];
                out[ooff++] = nc >>> 8;
                out[ooff++] = nc & 255;
                out[ooff++] = i | k << 4;
                for (j = 0; j < 16; j++) out[ooff++] = data[off + htables[i] + j];
                for (j = 0; j < nc; j++) out[ooff++] = data[off + htables[i] + 16 + j];
              }
            }
            out[ooff++] = 255;
            out[ooff++] = SOF0;
            out[ooff++] = 0;
            out[ooff++] = 8 + 3 * spp;
            out[ooff++] = 8;
            out[ooff++] = img.height >>> 8 & 255;
            out[ooff++] = img.height & 255;
            out[ooff++] = img.width >>> 8 & 255;
            out[ooff++] = img.width & 255;
            out[ooff++] = spp;
            if (spp == 1) {
              out[ooff++] = 1;
              out[ooff++] = 17;
              out[ooff++] = 0;
            } else for (i = 0; i < 3; i++) {
              out[ooff++] = i + 1;
              out[ooff++] = i != 0 ? 17 : (ssx & 15) << 4 | ssy & 15;
              out[ooff++] = i;
            }
            if (jpgresint != null && jpgresint[0] != 0) {
              out[ooff++] = 255;
              out[ooff++] = DRI;
              out[ooff++] = 0;
              out[ooff++] = 4;
              out[ooff++] = jpgresint[0] >>> 8 & 255;
              out[ooff++] = jpgresint[0] & 255;
            }
            tables = new Uint8Array(out);
          }
          var sofpos = -1;
          i = 0;
          while (i < tables.length - 1) {
            if (tables[i] == 255 && tables[i + 1] == SOF0) {
              sofpos = i;
              break;
            }
            i++;
          }
          if (sofpos == -1) {
            var tmptab = new Uint8Array(tables.length + 10 + 3 * spp);
            tmptab.set(tables);
            var tmpoff = tables.length;
            sofpos = tables.length;
            tables = tmptab;
            tables[tmpoff++] = 255;
            tables[tmpoff++] = SOF0;
            tables[tmpoff++] = 0;
            tables[tmpoff++] = 8 + 3 * spp;
            tables[tmpoff++] = 8;
            tables[tmpoff++] = img.height >>> 8 & 255;
            tables[tmpoff++] = img.height & 255;
            tables[tmpoff++] = img.width >>> 8 & 255;
            tables[tmpoff++] = img.width & 255;
            tables[tmpoff++] = spp;
            if (spp == 1) {
              tables[tmpoff++] = 1;
              tables[tmpoff++] = 17;
              tables[tmpoff++] = 0;
            } else for (i = 0; i < 3; i++) {
              tables[tmpoff++] = i + 1;
              tables[tmpoff++] = i != 0 ? 17 : (ssx & 15) << 4 | ssy & 15;
              tables[tmpoff++] = i;
            }
          }
          if (data[soff] == 255 && data[soff + 1] == SOS2) {
            var soslen = data[soff + 2] << 8 | data[soff + 3];
            sosMarker2 = new Uint8Array(soslen + 2);
            sosMarker2[0] = data[soff];
            sosMarker2[1] = data[soff + 1];
            sosMarker2[2] = data[soff + 2];
            sosMarker2[3] = data[soff + 3];
            for (i = 0; i < soslen - 2; i++) sosMarker2[i + 4] = data[soff + i + 4];
          } else {
            sosMarker2 = new Uint8Array(2 + 6 + 2 * spp);
            var sosoff = 0;
            sosMarker2[sosoff++] = 255;
            sosMarker2[sosoff++] = SOS2;
            sosMarker2[sosoff++] = 0;
            sosMarker2[sosoff++] = 6 + 2 * spp;
            sosMarker2[sosoff++] = spp;
            if (spp == 1) {
              sosMarker2[sosoff++] = 1;
              sosMarker2[sosoff++] = 0;
            } else for (i = 0; i < 3; i++) {
              sosMarker2[sosoff++] = i + 1;
              sosMarker2[sosoff++] = i << 4 | i;
            }
            sosMarker2[sosoff++] = 0;
            sosMarker2[sosoff++] = 63;
            sosMarker2[sosoff++] = 0;
          }
          return { jpegOffset: off, tables, sosMarker: sosMarker2, sofPosition: sofpos };
        };
        UTIF3.decode._decodeOldJPEG = function(img, data, off, len, tgt, toff) {
          var i, dlen, tlen, buff, buffoff;
          var jpegData = UTIF3.decode._decodeOldJPEGInit(img, data, off, len);
          if (jpegData.jpegOffset != null) {
            dlen = off + len - jpegData.jpegOffset;
            buff = new Uint8Array(dlen);
            for (i = 0; i < dlen; i++) buff[i] = data[jpegData.jpegOffset + i];
          } else {
            tlen = jpegData.tables.length;
            buff = new Uint8Array(tlen + jpegData.sosMarker.length + len + 2);
            buff.set(jpegData.tables);
            buffoff = tlen;
            buff[jpegData.sofPosition + 5] = img.height >>> 8 & 255;
            buff[jpegData.sofPosition + 6] = img.height & 255;
            buff[jpegData.sofPosition + 7] = img.width >>> 8 & 255;
            buff[jpegData.sofPosition + 8] = img.width & 255;
            if (data[off] != 255 || data[off + 1] != SOS) {
              buff.set(jpegData.sosMarker, buffoff);
              buffoff += sosMarker.length;
            }
            for (i = 0; i < len; i++) buff[buffoff++] = data[off + i];
            buff[buffoff++] = 255;
            buff[buffoff++] = EOI;
          }
          var parser = new UTIF3.JpegDecoder();
          parser.parse(buff);
          var decoded = parser.getData(parser.width, parser.height);
          for (var i = 0; i < decoded.length; i++) tgt[toff + i] = decoded[i];
          if (img["t262"] && img["t262"][0] == 6) img["t262"][0] = 2;
        };
        UTIF3.decode._decodePackBits = function(data, off, len, tgt, toff) {
          var sa = new Int8Array(data.buffer), ta = new Int8Array(tgt.buffer), lim = off + len;
          while (off < lim) {
            var n = sa[off];
            off++;
            if (n >= 0 && n < 128) for (var i = 0; i < n + 1; i++) {
              ta[toff] = sa[off];
              toff++;
              off++;
            }
            if (n >= -127 && n < 0) {
              for (var i = 0; i < -n + 1; i++) {
                ta[toff] = sa[off];
                toff++;
              }
              off++;
            }
          }
        };
        UTIF3.decode._decodeThunder = function(data, off, len, tgt, toff) {
          var d2 = [0, 1, 0, -1], d3 = [0, 1, 2, 3, 0, -3, -2, -1];
          var lim = off + len, qoff = toff * 2, px = 0;
          while (off < lim) {
            var b = data[off], msk = b >>> 6, n = b & 63;
            off++;
            if (msk == 3) {
              px = n & 15;
              tgt[qoff >>> 1] |= px << 4 * (1 - qoff & 1);
              qoff++;
            }
            if (msk == 0) for (var i = 0; i < n; i++) {
              tgt[qoff >>> 1] |= px << 4 * (1 - qoff & 1);
              qoff++;
            }
            if (msk == 2) for (var i = 0; i < 2; i++) {
              var d = n >>> 3 * (1 - i) & 7;
              if (d != 4) {
                px += d3[d];
                tgt[qoff >>> 1] |= px << 4 * (1 - qoff & 1);
                qoff++;
              }
            }
            if (msk == 1) for (var i = 0; i < 3; i++) {
              var d = n >>> 2 * (2 - i) & 3;
              if (d != 2) {
                px += d2[d];
                tgt[qoff >>> 1] |= px << 4 * (1 - qoff & 1);
                qoff++;
              }
            }
          }
        };
        UTIF3.decode._dmap = { "1": 0, "011": 1, "000011": 2, "0000011": 3, "010": -1, "000010": -2, "0000010": -3 };
        UTIF3.decode._lens = function() {
          var addKeys = function(lens, arr, i0, inc) {
            for (var i = 0; i < arr.length; i++) lens[arr[i]] = i0 + i * inc;
          };
          var termW = "00110101,000111,0111,1000,1011,1100,1110,1111,10011,10100,00111,01000,001000,000011,110100,110101,101010,101011,0100111,0001100,0001000,0010111,0000011,0000100,0101000,0101011,0010011,0100100,0011000,00000010,00000011,00011010,00011011,00010010,00010011,00010100,00010101,00010110,00010111,00101000,00101001,00101010,00101011,00101100,00101101,00000100,00000101,00001010,00001011,01010010,01010011,01010100,01010101,00100100,00100101,01011000,01011001,01011010,01011011,01001010,01001011,00110010,00110011,00110100";
          var termB = "0000110111,010,11,10,011,0011,0010,00011,000101,000100,0000100,0000101,0000111,00000100,00000111,000011000,0000010111,0000011000,0000001000,00001100111,00001101000,00001101100,00000110111,00000101000,00000010111,00000011000,000011001010,000011001011,000011001100,000011001101,000001101000,000001101001,000001101010,000001101011,000011010010,000011010011,000011010100,000011010101,000011010110,000011010111,000001101100,000001101101,000011011010,000011011011,000001010100,000001010101,000001010110,000001010111,000001100100,000001100101,000001010010,000001010011,000000100100,000000110111,000000111000,000000100111,000000101000,000001011000,000001011001,000000101011,000000101100,000001011010,000001100110,000001100111";
          var makeW = "11011,10010,010111,0110111,00110110,00110111,01100100,01100101,01101000,01100111,011001100,011001101,011010010,011010011,011010100,011010101,011010110,011010111,011011000,011011001,011011010,011011011,010011000,010011001,010011010,011000,010011011";
          var makeB = "0000001111,000011001000,000011001001,000001011011,000000110011,000000110100,000000110101,0000001101100,0000001101101,0000001001010,0000001001011,0000001001100,0000001001101,0000001110010,0000001110011,0000001110100,0000001110101,0000001110110,0000001110111,0000001010010,0000001010011,0000001010100,0000001010101,0000001011010,0000001011011,0000001100100,0000001100101";
          var makeA = "00000001000,00000001100,00000001101,000000010010,000000010011,000000010100,000000010101,000000010110,000000010111,000000011100,000000011101,000000011110,000000011111";
          termW = termW.split(",");
          termB = termB.split(",");
          makeW = makeW.split(",");
          makeB = makeB.split(",");
          makeA = makeA.split(",");
          var lensW = {}, lensB = {};
          addKeys(lensW, termW, 0, 1);
          addKeys(lensW, makeW, 64, 64);
          addKeys(lensW, makeA, 1792, 64);
          addKeys(lensB, termB, 0, 1);
          addKeys(lensB, makeB, 64, 64);
          addKeys(lensB, makeA, 1792, 64);
          return [lensW, lensB];
        }();
        UTIF3.decode._decodeG4 = function(data, off, slen, tgt, toff, w, fo) {
          var U = UTIF3.decode, boff = off << 3, len = 0, wrd = "";
          var line = [], pline = [];
          for (var i = 0; i < w; i++) pline.push(0);
          pline = U._makeDiff(pline);
          var a0 = 0, a1 = 0, a2 = 0, b1 = 0, b2 = 0, clr = 0;
          var y = 0, mode = "", toRead = 0;
          var bipl = Math.ceil(w / 8) * 8;
          while (boff >>> 3 < off + slen) {
            b1 = U._findDiff(pline, a0 + (a0 == 0 ? 0 : 1), 1 - clr), b2 = U._findDiff(pline, b1, clr);
            var bit = 0;
            if (fo == 1) bit = data[boff >>> 3] >>> 7 - (boff & 7) & 1;
            if (fo == 2) bit = data[boff >>> 3] >>> (boff & 7) & 1;
            boff++;
            wrd += bit;
            if (mode == "H") {
              if (U._lens[clr][wrd] != null) {
                var dl = U._lens[clr][wrd];
                wrd = "";
                len += dl;
                if (dl < 64) {
                  U._addNtimes(line, len, clr);
                  a0 += len;
                  clr = 1 - clr;
                  len = 0;
                  toRead--;
                  if (toRead == 0) mode = "";
                }
              }
            } else {
              if (wrd == "0001") {
                wrd = "";
                U._addNtimes(line, b2 - a0, clr);
                a0 = b2;
              }
              if (wrd == "001") {
                wrd = "";
                mode = "H";
                toRead = 2;
              }
              if (U._dmap[wrd] != null) {
                a1 = b1 + U._dmap[wrd];
                U._addNtimes(line, a1 - a0, clr);
                a0 = a1;
                wrd = "";
                clr = 1 - clr;
              }
            }
            if (line.length == w && mode == "") {
              U._writeBits(line, tgt, toff * 8 + y * bipl);
              clr = 0;
              y++;
              a0 = 0;
              pline = U._makeDiff(line);
              line = [];
            }
          }
        };
        UTIF3.decode._findDiff = function(line, x, clr) {
          for (var i = 0; i < line.length; i += 2) if (line[i] >= x && line[i + 1] == clr) return line[i];
        };
        UTIF3.decode._makeDiff = function(line) {
          var out = [];
          if (line[0] == 1) out.push(0, 1);
          for (var i = 1; i < line.length; i++) if (line[i - 1] != line[i]) out.push(i, line[i]);
          out.push(line.length, 0, line.length, 1);
          return out;
        };
        UTIF3.decode._decodeG3 = function(data, off, slen, tgt, toff, w, fo) {
          var U = UTIF3.decode, boff = off << 3, len = 0, wrd = "";
          var line = [], pline = [];
          for (var i = 0; i < w; i++) line.push(0);
          var a0 = 0, a1 = 0, a2 = 0, b1 = 0, b2 = 0, clr = 0;
          var y = -1, mode = "", toRead = 0, is1D = false;
          var bipl = Math.ceil(w / 8) * 8;
          while (boff >>> 3 < off + slen) {
            b1 = U._findDiff(pline, a0 + (a0 == 0 ? 0 : 1), 1 - clr), b2 = U._findDiff(pline, b1, clr);
            var bit = 0;
            if (fo == 1) bit = data[boff >>> 3] >>> 7 - (boff & 7) & 1;
            if (fo == 2) bit = data[boff >>> 3] >>> (boff & 7) & 1;
            boff++;
            wrd += bit;
            if (is1D) {
              if (U._lens[clr][wrd] != null) {
                var dl = U._lens[clr][wrd];
                wrd = "";
                len += dl;
                if (dl < 64) {
                  U._addNtimes(line, len, clr);
                  clr = 1 - clr;
                  len = 0;
                }
              }
            } else {
              if (mode == "H") {
                if (U._lens[clr][wrd] != null) {
                  var dl = U._lens[clr][wrd];
                  wrd = "";
                  len += dl;
                  if (dl < 64) {
                    U._addNtimes(line, len, clr);
                    a0 += len;
                    clr = 1 - clr;
                    len = 0;
                    toRead--;
                    if (toRead == 0) mode = "";
                  }
                }
              } else {
                if (wrd == "0001") {
                  wrd = "";
                  U._addNtimes(line, b2 - a0, clr);
                  a0 = b2;
                }
                if (wrd == "001") {
                  wrd = "";
                  mode = "H";
                  toRead = 2;
                }
                if (U._dmap[wrd] != null) {
                  a1 = b1 + U._dmap[wrd];
                  U._addNtimes(line, a1 - a0, clr);
                  a0 = a1;
                  wrd = "";
                  clr = 1 - clr;
                }
              }
            }
            if (wrd.endsWith("000000000001")) {
              if (y >= 0) U._writeBits(line, tgt, toff * 8 + y * bipl);
              if (fo == 1) is1D = (data[boff >>> 3] >>> 7 - (boff & 7) & 1) == 1;
              if (fo == 2) is1D = (data[boff >>> 3] >>> (boff & 7) & 1) == 1;
              boff++;
              if (U._decodeG3.allow2D == null) U._decodeG3.allow2D = is1D;
              if (!U._decodeG3.allow2D) {
                is1D = true;
                boff--;
              }
              wrd = "";
              clr = 0;
              y++;
              a0 = 0;
              pline = U._makeDiff(line);
              line = [];
            }
          }
          if (line.length == w) U._writeBits(line, tgt, toff * 8 + y * bipl);
        };
        UTIF3.decode._addNtimes = function(arr, n, val) {
          for (var i = 0; i < n; i++) arr.push(val);
        };
        UTIF3.decode._writeBits = function(bits, tgt, boff) {
          for (var i = 0; i < bits.length; i++) tgt[boff + i >>> 3] |= bits[i] << 7 - (boff + i & 7);
        };
        UTIF3.decode._decodeLZW = function(data, off, tgt, toff) {
          if (UTIF3.decode._lzwTab == null) {
            var tb = new Uint32Array(65535), tn = new Uint16Array(65535), chr = new Uint8Array(2e6);
            for (var i = 0; i < 256; i++) {
              chr[i << 2] = i;
              tb[i] = i << 2;
              tn[i] = 1;
            }
            UTIF3.decode._lzwTab = [tb, tn, chr];
          }
          var copy = UTIF3.decode._copyData;
          var tab = UTIF3.decode._lzwTab[0], tln = UTIF3.decode._lzwTab[1], chr = UTIF3.decode._lzwTab[2], totl = 258, chrl = 258 << 2;
          var bits = 9, boff = off << 3;
          var ClearCode = 256, EoiCode = 257;
          var v = 0, Code = 0, OldCode = 0;
          while (true) {
            v = data[boff >>> 3] << 16 | data[boff + 8 >>> 3] << 8 | data[boff + 16 >>> 3];
            Code = v >> 24 - (boff & 7) - bits & (1 << bits) - 1;
            boff += bits;
            if (Code == EoiCode) break;
            if (Code == ClearCode) {
              bits = 9;
              totl = 258;
              chrl = 258 << 2;
              v = data[boff >>> 3] << 16 | data[boff + 8 >>> 3] << 8 | data[boff + 16 >>> 3];
              Code = v >> 24 - (boff & 7) - bits & (1 << bits) - 1;
              boff += bits;
              if (Code == EoiCode) break;
              tgt[toff] = Code;
              toff++;
            } else if (Code < totl) {
              var cd = tab[Code], cl = tln[Code];
              copy(chr, cd, tgt, toff, cl);
              toff += cl;
              if (OldCode >= totl) {
                tab[totl] = chrl;
                chr[tab[totl]] = cd[0];
                tln[totl] = 1;
                chrl = chrl + 1 + 3 & ~3;
                totl++;
              } else {
                tab[totl] = chrl;
                var nit = tab[OldCode], nil = tln[OldCode];
                copy(chr, nit, chr, chrl, nil);
                chr[chrl + nil] = chr[cd];
                nil++;
                tln[totl] = nil;
                totl++;
                chrl = chrl + nil + 3 & ~3;
              }
              if (totl + 1 == 1 << bits) bits++;
            } else {
              if (OldCode >= totl) {
                tab[totl] = chrl;
                tln[totl] = 0;
                totl++;
              } else {
                tab[totl] = chrl;
                var nit = tab[OldCode], nil = tln[OldCode];
                copy(chr, nit, chr, chrl, nil);
                chr[chrl + nil] = chr[chrl];
                nil++;
                tln[totl] = nil;
                totl++;
                copy(chr, chrl, tgt, toff, nil);
                toff += nil;
                chrl = chrl + nil + 3 & ~3;
              }
              if (totl + 1 == 1 << bits) bits++;
            }
            OldCode = Code;
          }
        };
        UTIF3.decode._copyData = function(s, so, t2, to, l) {
          for (var i = 0; i < l; i += 4) {
            t2[to + i] = s[so + i];
            t2[to + i + 1] = s[so + i + 1];
            t2[to + i + 2] = s[so + i + 2];
            t2[to + i + 3] = s[so + i + 3];
          }
        };
        UTIF3.tags = {};
        UTIF3.ttypes = { 256: 3, 257: 3, 258: 3, 259: 3, 262: 3, 273: 4, 274: 3, 277: 3, 278: 4, 279: 4, 282: 5, 283: 5, 284: 3, 286: 5, 287: 5, 296: 3, 305: 2, 306: 2, 338: 3, 513: 4, 514: 4, 34665: 4 };
        UTIF3._readIFD = function(bin, data, offset, ifds, depth, debug) {
          var cnt = bin.readUshort(data, offset);
          offset += 2;
          var ifd = {};
          ifds.push(ifd);
          if (debug) log("   ".repeat(depth), ifds.length - 1, ">>>----------------");
          for (var i = 0; i < cnt; i++) {
            var tag = bin.readUshort(data, offset);
            offset += 2;
            var type = bin.readUshort(data, offset);
            offset += 2;
            var num2 = bin.readUint(data, offset);
            offset += 4;
            var voff = bin.readUint(data, offset);
            offset += 4;
            var arr = [];
            if (type == 1 || type == 7) {
              arr = new Uint8Array(data.buffer, num2 < 5 ? offset - 4 : voff, num2);
            }
            if (type == 2) {
              var o0 = num2 < 5 ? offset - 4 : voff, c = data[o0];
              if (c < 128) arr.push(bin.readASCII(data, o0, num2 - 1));
              else arr = new Uint8Array(data.buffer, o0, num2 - 1);
            }
            if (type == 3) {
              for (var j = 0; j < num2; j++) arr.push(bin.readUshort(data, (num2 < 3 ? offset - 4 : voff) + 2 * j));
            }
            if (type == 4) {
              for (var j = 0; j < num2; j++) arr.push(bin.readUint(data, (num2 < 2 ? offset - 4 : voff) + 4 * j));
            }
            if (type == 5) {
              for (var j = 0; j < num2; j++) arr.push(bin.readUint(data, voff + j * 8) / bin.readUint(data, voff + j * 8 + 4));
            }
            if (type == 8) {
              for (var j = 0; j < num2; j++) arr.push(bin.readShort(data, (num2 < 3 ? offset - 4 : voff) + 2 * j));
            }
            if (type == 9) {
              for (var j = 0; j < num2; j++) arr.push(bin.readInt(data, (num2 < 2 ? offset - 4 : voff) + 4 * j));
            }
            if (type == 10) {
              for (var j = 0; j < num2; j++) arr.push(bin.readInt(data, voff + j * 8) / bin.readInt(data, voff + j * 8 + 4));
            }
            if (type == 11) {
              for (var j = 0; j < num2; j++) arr.push(bin.readFloat(data, voff + j * 4));
            }
            if (type == 12) {
              for (var j = 0; j < num2; j++) arr.push(bin.readDouble(data, voff + j * 8));
            }
            ifd["t" + tag] = arr;
            if (num2 != 0 && arr.length == 0) {
              log("unknown TIFF tag type: ", type, "num:", num2);
            }
            if (debug) log("   ".repeat(depth), tag, type, UTIF3.tags[tag], arr);
            if (tag == 330 && ifd["t272"] && ifd["t272"][0] == "DSLR-A100") {
            } else if (tag == 330 || tag == 34665 || tag == 50740 && bin.readUshort(data, bin.readUint(arr, 0)) < 300) {
              var oarr = tag == 50740 ? [bin.readUint(arr, 0)] : arr;
              var subfd = [];
              for (var j = 0; j < oarr.length; j++) UTIF3._readIFD(bin, data, oarr[j], subfd, depth + 1, debug);
              if (tag == 330) ifd.subIFD = subfd;
              if (tag == 34665) ifd.exifIFD = subfd[0];
              if (tag == 50740) ifd.dngPrvt = subfd[0];
            }
            if (tag == 37500) {
              var mn = arr;
              if (bin.readASCII(mn, 0, 5) == "Nikon") ifd.makerNote = UTIF3["decode"](mn.slice(10).buffer)[0];
              else if (bin.readUshort(data, voff) < 300) {
                var subsub = [];
                UTIF3._readIFD(bin, data, voff, subsub, depth + 1, debug);
                ifd.makerNote = subsub[0];
              }
            }
          }
          if (debug) log("   ".repeat(depth), "<<<---------------");
          return offset;
        };
        UTIF3._writeIFD = function(bin, data, offset, ifd) {
          var keys = Object.keys(ifd);
          bin.writeUshort(data, offset, keys.length);
          offset += 2;
          var eoff = offset + keys.length * 12 + 4;
          for (var ki = 0; ki < keys.length; ki++) {
            var key = keys[ki];
            var tag = parseInt(key.slice(1)), type = UTIF3.ttypes[tag];
            if (type == null) throw new Error("unknown type of tag: " + tag);
            var val = ifd[key];
            if (type == 2) val = val[0] + "\0";
            var num2 = val.length;
            bin.writeUshort(data, offset, tag);
            offset += 2;
            bin.writeUshort(data, offset, type);
            offset += 2;
            bin.writeUint(data, offset, num2);
            offset += 4;
            var dlen = [-1, 1, 1, 2, 4, 8, 0, 0, 0, 0, 0, 0, 8][type] * num2;
            var toff = offset;
            if (dlen > 4) {
              bin.writeUint(data, offset, eoff);
              toff = eoff;
            }
            if (type == 2) {
              bin.writeASCII(data, toff, val);
            }
            if (type == 3) {
              for (var i = 0; i < num2; i++) bin.writeUshort(data, toff + 2 * i, val[i]);
            }
            if (type == 4) {
              for (var i = 0; i < num2; i++) bin.writeUint(data, toff + 4 * i, val[i]);
            }
            if (type == 5) {
              for (var i = 0; i < num2; i++) {
                bin.writeUint(data, toff + 8 * i, Math.round(val[i] * 1e4));
                bin.writeUint(data, toff + 8 * i + 4, 1e4);
              }
            }
            if (type == 12) {
              for (var i = 0; i < num2; i++) bin.writeDouble(data, toff + 8 * i, val[i]);
            }
            if (dlen > 4) {
              dlen += dlen & 1;
              eoff += dlen;
            }
            offset += 4;
          }
          return [offset, eoff];
        };
        UTIF3.toRGBA8 = function(out) {
          var w = out.width, h = out.height, area = w * h, qarea = area * 4, data = out.data;
          var img = new Uint8Array(area * 4);
          var intp = out["t262"] ? out["t262"][0] : 2, bps = out["t258"] ? Math.min(32, out["t258"][0]) : 1;
          if (false) {
          } else if (intp == 0) {
            var bpl = Math.ceil(bps * w / 8);
            for (var y = 0; y < h; y++) {
              var off = y * bpl, io = y * w;
              if (bps == 1) for (var i = 0; i < w; i++) {
                var qi = io + i << 2, px = data[off + (i >> 3)] >> 7 - (i & 7) & 1;
                img[qi] = img[qi + 1] = img[qi + 2] = (1 - px) * 255;
                img[qi + 3] = 255;
              }
              if (bps == 4) for (var i = 0; i < w; i++) {
                var qi = io + i << 2, px = data[off + (i >> 1)] >> 4 - 4 * (i & 1) & 15;
                img[qi] = img[qi + 1] = img[qi + 2] = (15 - px) * 17;
                img[qi + 3] = 255;
              }
              if (bps == 8) for (var i = 0; i < w; i++) {
                var qi = io + i << 2, px = data[off + i];
                img[qi] = img[qi + 1] = img[qi + 2] = 255 - px;
                img[qi + 3] = 255;
              }
            }
          } else if (intp == 1) {
            var bpl = Math.ceil(bps * w / 8);
            for (var y = 0; y < h; y++) {
              var off = y * bpl, io = y * w;
              if (bps == 1) for (var i = 0; i < w; i++) {
                var qi = io + i << 2, px = data[off + (i >> 3)] >> 7 - (i & 7) & 1;
                img[qi] = img[qi + 1] = img[qi + 2] = px * 255;
                img[qi + 3] = 255;
              }
              if (bps == 2) for (var i = 0; i < w; i++) {
                var qi = io + i << 2, px = data[off + (i >> 2)] >> 6 - 2 * (i & 3) & 3;
                img[qi] = img[qi + 1] = img[qi + 2] = px * 85;
                img[qi + 3] = 255;
              }
              if (bps == 8) for (var i = 0; i < w; i++) {
                var qi = io + i << 2, px = data[off + i];
                img[qi] = img[qi + 1] = img[qi + 2] = px;
                img[qi + 3] = 255;
              }
              if (bps == 16) for (var i = 0; i < w; i++) {
                var qi = io + i << 2, px = data[off + (2 * i + 1)];
                img[qi] = img[qi + 1] = img[qi + 2] = Math.min(255, px);
                img[qi + 3] = 255;
              }
            }
          } else if (intp == 2) {
            var smpls = out["t258"] ? out["t258"].length : 3;
            if (bps == 8) {
              if (smpls == 4) for (var i = 0; i < qarea; i++) img[i] = data[i];
              if (smpls == 3) for (var i = 0; i < area; i++) {
                var qi = i << 2, ti = i * 3;
                img[qi] = data[ti];
                img[qi + 1] = data[ti + 1];
                img[qi + 2] = data[ti + 2];
                img[qi + 3] = 255;
              }
            } else {
              if (smpls == 4) for (var i = 0; i < area; i++) {
                var qi = i << 2, ti = i * 8 + 1;
                img[qi] = data[ti];
                img[qi + 1] = data[ti + 2];
                img[qi + 2] = data[ti + 4];
                img[qi + 3] = data[ti + 6];
              }
              if (smpls == 3) for (var i = 0; i < area; i++) {
                var qi = i << 2, ti = i * 6 + 1;
                img[qi] = data[ti];
                img[qi + 1] = data[ti + 2];
                img[qi + 2] = data[ti + 4];
                img[qi + 3] = 255;
              }
            }
          } else if (intp == 3) {
            var map = out["t320"];
            for (var i = 0; i < area; i++) {
              var qi = i << 2, mi = data[i];
              img[qi] = map[mi] >> 8;
              img[qi + 1] = map[256 + mi] >> 8;
              img[qi + 2] = map[512 + mi] >> 8;
              img[qi + 3] = 255;
            }
          } else if (intp == 5) {
            var smpls = out["t258"] ? out["t258"].length : 4;
            var gotAlpha = smpls > 4 ? 1 : 0;
            for (var i = 0; i < area; i++) {
              var qi = i << 2, si = i * smpls;
              var C = 255 - data[si], M = 255 - data[si + 1], Y = 255 - data[si + 2], K2 = (255 - data[si + 3]) * (1 / 255);
              img[qi] = ~~(C * K2 + 0.5);
              img[qi + 1] = ~~(M * K2 + 0.5);
              img[qi + 2] = ~~(Y * K2 + 0.5);
              img[qi + 3] = 255 * (1 - gotAlpha) + data[si + 4] * gotAlpha;
            }
          } else log("Unknown Photometric interpretation: " + intp);
          return img;
        };
        UTIF3.replaceIMG = function(imgs) {
          if (imgs == null) imgs = document.getElementsByTagName("img");
          var sufs = ["tif", "tiff", "dng", "cr2", "nef"];
          for (var i = 0; i < imgs.length; i++) {
            var img = imgs[i], src = img.getAttribute("src");
            if (src == null) continue;
            var suff = src.split(".").pop().toLowerCase();
            if (sufs.indexOf(suff) == -1) continue;
            var xhr = new XMLHttpRequest();
            UTIF3._xhrs.push(xhr);
            UTIF3._imgs.push(img);
            xhr.open("GET", src);
            xhr.responseType = "arraybuffer";
            xhr.onload = UTIF3._imgLoaded;
            xhr.send();
          }
        };
        UTIF3._xhrs = [];
        UTIF3._imgs = [];
        UTIF3._imgLoaded = function(e) {
          var buff = e.target.response;
          var ifds = UTIF3.decode(buff);
          var vsns = ifds, ma = 0, page = vsns[0];
          if (ifds[0].subIFD) vsns = vsns.concat(ifds[0].subIFD);
          for (var i = 0; i < vsns.length; i++) {
            var img = vsns[i];
            if (img["t258"] == null || img["t258"].length < 3) continue;
            var ar = img["t256"] * img["t257"];
            if (ar > ma) {
              ma = ar;
              page = img;
            }
          }
          UTIF3.decodeImage(buff, page, ifds);
          var rgba = UTIF3.toRGBA8(page), w = page.width, h = page.height;
          var ind = UTIF3._xhrs.indexOf(e.target), img = UTIF3._imgs[ind];
          UTIF3._xhrs.splice(ind, 1);
          UTIF3._imgs.splice(ind, 1);
          var cnv = document.createElement("canvas");
          cnv.width = w;
          cnv.height = h;
          var ctx = cnv.getContext("2d"), imgd = ctx.createImageData(w, h);
          for (var i = 0; i < rgba.length; i++) imgd.data[i] = rgba[i];
          ctx.putImageData(imgd, 0, 0);
          img.setAttribute("src", cnv.toDataURL());
        };
        UTIF3._binBE = {
          nextZero: function(data, o) {
            while (data[o] != 0) o++;
            return o;
          },
          readUshort: function(buff, p) {
            return buff[p] << 8 | buff[p + 1];
          },
          readShort: function(buff, p) {
            var a = UTIF3._binBE.ui8;
            a[0] = buff[p + 1];
            a[1] = buff[p + 0];
            return UTIF3._binBE.i16[0];
          },
          readInt: function(buff, p) {
            var a = UTIF3._binBE.ui8;
            a[0] = buff[p + 3];
            a[1] = buff[p + 2];
            a[2] = buff[p + 1];
            a[3] = buff[p + 0];
            return UTIF3._binBE.i32[0];
          },
          readUint: function(buff, p) {
            var a = UTIF3._binBE.ui8;
            a[0] = buff[p + 3];
            a[1] = buff[p + 2];
            a[2] = buff[p + 1];
            a[3] = buff[p + 0];
            return UTIF3._binBE.ui32[0];
          },
          readASCII: function(buff, p, l) {
            var s = "";
            for (var i = 0; i < l; i++) s += String.fromCharCode(buff[p + i]);
            return s;
          },
          readFloat: function(buff, p) {
            var a = UTIF3._binBE.ui8;
            for (var i = 0; i < 4; i++) a[i] = buff[p + 3 - i];
            return UTIF3._binBE.fl32[0];
          },
          readDouble: function(buff, p) {
            var a = UTIF3._binBE.ui8;
            for (var i = 0; i < 8; i++) a[i] = buff[p + 7 - i];
            return UTIF3._binBE.fl64[0];
          },
          writeUshort: function(buff, p, n) {
            buff[p] = n >> 8 & 255;
            buff[p + 1] = n & 255;
          },
          writeUint: function(buff, p, n) {
            buff[p] = n >> 24 & 255;
            buff[p + 1] = n >> 16 & 255;
            buff[p + 2] = n >> 8 & 255;
            buff[p + 3] = n >> 0 & 255;
          },
          writeASCII: function(buff, p, s) {
            for (var i = 0; i < s.length; i++) buff[p + i] = s.charCodeAt(i);
          },
          writeDouble: function(buff, p, n) {
            UTIF3._binBE.fl64[0] = n;
            for (var i = 0; i < 8; i++) buff[p + i] = UTIF3._binBE.ui8[7 - i];
          }
        };
        UTIF3._binBE.ui8 = new Uint8Array(8);
        UTIF3._binBE.i16 = new Int16Array(UTIF3._binBE.ui8.buffer);
        UTIF3._binBE.i32 = new Int32Array(UTIF3._binBE.ui8.buffer);
        UTIF3._binBE.ui32 = new Uint32Array(UTIF3._binBE.ui8.buffer);
        UTIF3._binBE.fl32 = new Float32Array(UTIF3._binBE.ui8.buffer);
        UTIF3._binBE.fl64 = new Float64Array(UTIF3._binBE.ui8.buffer);
        UTIF3._binLE = {
          nextZero: UTIF3._binBE.nextZero,
          readUshort: function(buff, p) {
            return buff[p + 1] << 8 | buff[p];
          },
          readShort: function(buff, p) {
            var a = UTIF3._binBE.ui8;
            a[0] = buff[p + 0];
            a[1] = buff[p + 1];
            return UTIF3._binBE.i16[0];
          },
          readInt: function(buff, p) {
            var a = UTIF3._binBE.ui8;
            a[0] = buff[p + 0];
            a[1] = buff[p + 1];
            a[2] = buff[p + 2];
            a[3] = buff[p + 3];
            return UTIF3._binBE.i32[0];
          },
          readUint: function(buff, p) {
            var a = UTIF3._binBE.ui8;
            a[0] = buff[p + 0];
            a[1] = buff[p + 1];
            a[2] = buff[p + 2];
            a[3] = buff[p + 3];
            return UTIF3._binBE.ui32[0];
          },
          readASCII: UTIF3._binBE.readASCII,
          readFloat: function(buff, p) {
            var a = UTIF3._binBE.ui8;
            for (var i = 0; i < 4; i++) a[i] = buff[p + i];
            return UTIF3._binBE.fl32[0];
          },
          readDouble: function(buff, p) {
            var a = UTIF3._binBE.ui8;
            for (var i = 0; i < 8; i++) a[i] = buff[p + i];
            return UTIF3._binBE.fl64[0];
          }
        };
        UTIF3._copyTile = function(tb, tw, th, b, w, h, xoff, yoff) {
          var xlim = Math.min(tw, w - xoff);
          var ylim = Math.min(th, h - yoff);
          for (var y = 0; y < ylim; y++) {
            var tof = (yoff + y) * w + xoff;
            var sof = y * tw;
            for (var x = 0; x < xlim; x++) b[tof + x] = tb[sof + x];
          }
        };
        UTIF3.LosslessJpegDecode = function() {
          function t2(Z) {
            this.w = Z;
            this.N = 0;
            this._ = 0;
            this.G = 0;
          }
          t2.prototype = { t: function(Z) {
            this.N = Math.max(0, Math.min(this.w.length, Z));
          }, i: function() {
            return this.w[this.N++];
          }, l: function() {
            var Z = this.N;
            this.N += 2;
            return this.w[Z] << 8 | this.w[Z + 1];
          }, J: function() {
            if (this._ == 0) {
              this.G = this.w[this.N];
              this.N += 1 + (this.G + 1 >>> 8);
              this._ = 8;
            }
            return this.G >>> --this._ & 1;
          }, Z: function(Z) {
            var X = this._, s = this.G, E = Math.min(X, Z);
            Z -= E;
            X -= E;
            var Y = s >>> X & (1 << E) - 1;
            while (Z > 0) {
              s = this.w[this.N];
              this.N += 1 + (s + 1 >>> 8);
              E = Math.min(8, Z);
              Z -= E;
              X = 8 - E;
              Y <<= E;
              Y |= s >>> X & (1 << E) - 1;
            }
            this._ = X;
            this.G = s;
            return Y;
          } };
          var i = {};
          i.X = function() {
            return [0, 0, -1];
          };
          i.s = function(Z, X, s) {
            Z[i.Y(Z, 0, s) + 2] = X;
          };
          i.Y = function(Z, X, s) {
            if (Z[X + 2] != -1) return 0;
            if (s == 0) return X;
            for (var E = 0; E < 2; E++) {
              if (Z[X + E] == 0) {
                Z[X + E] = Z.length;
                Z.push(0);
                Z.push(0);
                Z.push(-1);
              }
              var Y = i.Y(Z, Z[X + E], s - 1);
              if (Y != 0) return Y;
            }
            return 0;
          };
          i.B = function(Z, X) {
            var s = 0, E = 0, Y = 0, B = X._, $ = X.G, e = X.N;
            while (true) {
              if (B == 0) {
                $ = X.w[e];
                e += 1 + ($ + 1 >>> 8);
                B = 8;
              }
              Y = $ >>> --B & 1;
              s = Z[s + Y];
              E = Z[s + 2];
              if (E != -1) {
                X._ = B;
                X.G = $;
                X.N = e;
                return E;
              }
            }
            return -1;
          };
          function l(Z) {
            this.z = new t2(Z);
            this.D(this.z);
          }
          l.prototype = { $: function(Z, X) {
            this.Q = Z.i();
            this.F = Z.l();
            this.o = Z.l();
            var s = this.O = Z.i();
            this.L = [];
            for (var E = 0; E < s; E++) {
              var Y = Z.i(), B = Z.i();
              Z.i();
              this.L[Y] = E;
            }
            Z.t(Z.N + X - (6 + s * 3));
          }, e: function() {
            var Z = 0, X = this.z.i();
            if (this.H == null) this.H = {};
            var s = this.H[X] = i.X(), E = [];
            for (var Y = 0; Y < 16; Y++) {
              E[Y] = this.z.i();
              Z += E[Y];
            }
            for (var Y = 0; Y < 16; Y++) for (var B = 0; B < E[Y]; B++) i.s(s, this.z.i(), Y + 1);
            return Z + 17;
          }, W: function(Z) {
            while (Z > 0) Z -= this.e();
          }, p: function(Z, X) {
            var s = Z.i();
            if (!this.U) {
              this.U = [];
            }
            for (var E = 0; E < s; E++) {
              var Y = Z.i(), B = Z.i();
              this.U[this.L[Y]] = this.H[B >>> 4];
            }
            this.g = Z.i();
            Z.t(Z.N + X - (2 + s * 2));
          }, D: function(Z) {
            var X = false, s = Z.l();
            if (s !== l.q) return;
            do {
              var s = Z.l(), E = Z.l() - 2;
              switch (s) {
                case l.m:
                  this.$(Z, E);
                  break;
                case l.K:
                  this.W(E);
                  break;
                case l.V:
                  this.p(Z, E);
                  X = true;
                  break;
                default:
                  Z.t(Z.N + E);
                  break;
              }
            } while (!X);
          }, I: function(Z, X) {
            var s = i.B(X, Z);
            if (s == 16) return -32768;
            var E = Z.Z(s);
            if ((E & 1 << s - 1) == 0) E -= (1 << s) - 1;
            return E;
          }, B: function(Z, X) {
            var s = this.z, E = this.O, Y = this.F, B = this.I, $ = this.g, e = this.o * E, W = this.U;
            for (var p = 0; p < E; p++) {
              Z[p] = B(s, W[p]) + (1 << this.Q - 1);
            }
            for (var D = E; D < e; D += E) {
              for (var p = 0; p < E; p++) Z[D + p] = B(s, W[p]) + Z[D + p - E];
            }
            var I = X;
            for (var m = 1; m < Y; m++) {
              for (var p = 0; p < E; p++) {
                Z[I + p] = B(s, W[p]) + Z[I + p - X];
              }
              for (var D = E; D < e; D += E) {
                for (var p = 0; p < E; p++) {
                  var K2 = I + D + p, q = Z[K2 - E];
                  if ($ == 6) q = Z[K2 - X] + (q - Z[K2 - E - X] >>> 1);
                  Z[K2] = q + B(s, W[p]);
                }
              }
              I += X;
            }
          } };
          l.m = 65475;
          l.K = 65476;
          l.q = 65496;
          l.V = 65498;
          function J(Z) {
            var X = new l(Z), s = X.Q > 8 ? Uint16Array : Uint8Array, E = new s(X.o * X.F * X.O), Y = X.o * X.O;
            X.B(E, Y);
            return E;
          }
          return J;
        }();
      })(UTIF2, pako);
    })();
  }
});

// src/main.ts
var main_exports = {};
__export(main_exports, {
  default: () => GogogaImage
});
module.exports = __toCommonJS(main_exports);
var import_obsidian33 = require("obsidian");

// src/shared/whatsnew.ts
var import_obsidian = require("obsidian");

// src/shared/whatsnew-core.ts
function cmpVersion(a, b) {
  const pa = a.split(".").map((x) => Number.parseInt(x, 10) || 0);
  const pb = b.split(".").map((x) => Number.parseInt(x, 10) || 0);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const d = (pa[i] ?? 0) - (pb[i] ?? 0);
    if (d) return d;
  }
  return 0;
}
function pendingNotes(all, last2, current, fresh) {
  if (last2 === current) return [];
  if (last2 === void 0) return fresh ? [] : all.filter((n) => n.version === current);
  if (cmpVersion(current, last2) <= 0) return [];
  return all.filter((n) => cmpVersion(n.version, last2) > 0 && cmpVersion(n.version, current) <= 0);
}
function highlights(notes, lang) {
  if (!notes.length) return "";
  if (notes.length > 1) return lang === "zh" ? `\u5305\u542B ${notes.length} \u4E2A\u7248\u672C\u7684\u66F4\u65B0` : `${notes.length} versions of changes`;
  const body = lang === "zh" ? notes[0].zh : notes[0].en;
  const groups = /* @__PURE__ */ new Map();
  let cur = "";
  for (const line of body.split("\n")) {
    const h = /^###\s+(.+?)\s*$/.exec(line);
    if (h) {
      cur = h[1];
      groups.set(cur, []);
    } else if (cur && /^- /.test(line)) groups.get(cur).push(line.slice(2));
  }
  const order = lang === "zh" ? ["\u65B0\u589E", "\u6539\u8FDB", "\u4FEE\u590D"] : ["Added", "Changed", "Fixed"];
  const label = order.find((k) => groups.get(k)?.length);
  if (!label) return "";
  const max = lang === "zh" ? 14 : 30;
  const leads = groups.get(label).slice(0, 3).map((item) => {
    const cut = lang === "zh" ? item.indexOf("\uFF1A") : item.search(/:\s/);
    let lead = (cut > 0 ? item.slice(0, cut) : item).replace(/（[^）]*）|\([^)]*\)/g, "").replace(/\*\*/g, "").trim();
    if (lead.length > max) lead = lead.slice(0, max - 1).trimEnd() + "\u2026";
    return lead;
  }).filter(Boolean);
  return lang === "zh" ? `${label}\uFF1A${leads.join("\u3001")}` : `${label}: ${leads.join(", ")}`;
}

// src/shared/whatsnew.ts
var zh = () => (0, import_obsidian.getLanguage)().toLowerCase().startsWith("zh");
var L = (c, e) => zh() ? c : e;
var WhatsNewModal = class extends import_obsidian.Modal {
  constructor(plugin, opts, notes) {
    super(plugin.app);
    this.opts = opts;
    this.notes = notes;
    this.comp = new import_obsidian.Component();
  }
  onOpen() {
    this.comp.load();
    this.modalEl.addClass("gg-whatsnew-modal");
    this.setTitle(L(`${this.opts.name} \u66F4\u65B0\u5185\u5BB9`, `What's new in ${this.opts.name}`));
    const body = this.contentEl.createDiv({ cls: "gg-whatsnew" });
    for (const n of this.notes) {
      const sec = body.createDiv({ cls: "gg-whatsnew-version" });
      sec.createEl("h2", { text: n.version }).createSpan({ cls: "gg-whatsnew-date", text: n.date });
      const md = sec.createDiv({ cls: "gg-whatsnew-body markdown-rendered" });
      void import_obsidian.MarkdownRenderer.render(this.app, zh() ? n.zh : n.en, md, "", this.comp);
    }
    const foot = this.contentEl.createDiv({ cls: "gg-whatsnew-foot" });
    const link = foot.createEl("a", { text: L("\u5B8C\u6574\u66F4\u65B0\u65E5\u5FD7", "Full changelog"), href: zh() ? this.opts.changelogUrl.zh : this.opts.changelogUrl.en });
    link.setAttr("target", "_blank");
    const fund = this.fundingUrl();
    const support = this.contentEl.createDiv({ cls: "gg-whatsnew-support" });
    if (fund) {
      support.createDiv({
        cls: "gg-whatsnew-support-text",
        text: L(`gogoga \u7CFB\u5217\u5168\u90E8\u514D\u8D39\u5F00\u6E90\u3002\u5982\u679C ${this.opts.name} \u5E2E\u5230\u4E86\u4F60\uFF0C\u6B22\u8FCE\u652F\u6301\u4E00\u4E0B\u3002`, `gogoga is free and open source. If ${this.opts.name} helps you, consider supporting its development.`)
      });
    }
    const row = support.createDiv({ cls: "gg-whatsnew-support-actions" });
    if (fund) {
      const btn = row.createEl("button", { cls: "gg-whatsnew-fund" });
      (0, import_obsidian.setIcon)(btn.createSpan({ cls: "gg-whatsnew-fund-icon" }), "coffee");
      btn.createSpan({ text: L("\u8BF7\u6211\u559D\u676F\u5496\u5561", "Buy me a coffee") });
      btn.addEventListener("click", () => window.open(fund));
    }
    const ok = row.createEl("button", { cls: "mod-cta", text: L("\u597D\u7684", "Got it") });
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
    name: L("\u67E5\u770B\u66F4\u65B0\u5185\u5BB9", "Show what's new"),
    callback: () => new WhatsNewModal(plugin, { ...opts, manifest: plugin.manifest }, opts.notes.slice(0, 5)).open()
  });
  plugin.app.workspace.onLayoutReady(() => {
    const timer = window.setTimeout(() => void run(), 3e3);
    plugin.register(() => window.clearTimeout(timer));
  });
  const run = async () => {
    const last2 = opts.lastSeen();
    if (last2 === current) return;
    const notes = pendingNotes(opts.notes, last2, current, opts.fresh);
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
    (0, import_obsidian.setIcon)(head.createSpan({ cls: "gg-update-notice-icon" }), opts.icon);
    head.createSpan({ cls: "gg-update-notice-name", text: opts.name });
    head.createSpan({ cls: "gg-update-notice-version", text: version });
    const line = highlights(notes, zh() ? "zh" : "en");
    f.createDiv({ cls: "gg-update-notice-text", text: line || L(`\u5DF2\u66F4\u65B0\u5230 ${version}`, `Updated to ${version}`) });
    const row = f.createDiv({ cls: "gg-update-notice-actions" });
    const open = row.createEl("button", { cls: "mod-cta", text: L("\u67E5\u770B\u66F4\u65B0\u5185\u5BB9", "What's new") });
    open.addEventListener("click", (ev) => {
      ev.stopPropagation();
      notice?.hide();
      new WhatsNewModal(plugin, { ...opts, manifest: plugin.manifest }, notes).open();
    });
    const close = row.createEl("button", { text: L("\u5173\u95ED", "Close") });
    close.addEventListener("click", (ev) => {
      ev.stopPropagation();
      notice?.hide();
    });
  });
  notice = new import_obsidian.Notice(frag, 0);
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
    "version": "0.36.0",
    "date": "2026-12-29",
    "zh": "### \u65B0\u589E\n- \u5B9E\u65F6\u9884\u89C8\u4E2D\u9009\u4E2D\u56FE\u7247\u6216\u62D6\u52A8\u7F29\u653E\u65F6\uFF0C\u663E\u793A\u5F53\u524D\u7684\u5BBD\u9AD8\u5C3A\u5BF8\u89D2\u6807\uFF08\u5982 `420 \xD7 280`\uFF09\uFF1A\u652F\u6301\u5355\u56FE\u62D6\u5DE6\u53F3\u8FB9\u548C\u56DB\u89D2\u3001`\u2318/Ctrl + \u6EDA\u8F6E` \u7F29\u653E\u3001\u5E76\u6392/\u62FC\u56FE\u9009\u4E2D\u5355\u683C\u4E0E\u62D6\u5217\u7F1D\uFF0C\u4EE5\u53CA\u62D6\u52A8\u5E76\u6392/\u62FC\u56FE\u6574\u7EC4\u56DB\u89D2\u65F6\u5B9E\u65F6\u663E\u793A\u6574\u7EC4\u5BBD\u9AD8\uFF1B\u89D2\u6807\u4E0D\u54CD\u5E94\u70B9\u51FB\u3001\u4E0D\u6321\u624B\u67C4\u548C\u5DE5\u5177\u6761\uFF0C\u5C0F\u56FE\u65F6\u4F1A\u81EA\u52A8\u79FB\u5230\u56FE\u5916\u5E76\u907F\u8BA9\u7FFB\u5230\u4E0B\u65B9\u7684\u5DE5\u5177\u6761\u3002\n\n### \u4FEE\u590D\n- \u4FEE\u590D\u5728\u5305\u542B\u5927\u91CF\u6587\u5B57\u73AF\u7ED5\u56FE\u7247\u7684\u957F\u7B14\u8BB0\u4E2D\uFF0C\u5B9E\u65F6\u9884\u89C8\u4E0B\u7F16\u8F91\u548C\u6EDA\u52A8\u5361\u987F\u7684\u95EE\u9898\u3002",
    "en": "### Added\n- Show live display dimensions (`width \xD7 height`) in a subtle, non-blocking corner badge when selecting an image or dragging to resize it in Live Preview (including single-image edges/corners, `\u2318/Ctrl` + scroll wheel, side-by-side column dividers, and whole-group corners for rows and grids). On small images, the badge moves outside the image and clears the toolbar when it flips below.\n\n### Fixed\n- Fixed lag when editing or scrolling in Live Preview on long notes with many wrapped images."
  },
  {
    "version": "0.35.0",
    "date": "2026-12-25",
    "zh": "### \u65B0\u589E\n- \u56FE\u7247\u5E93\u652F\u6301\u4E0A\u4F20\u548C\u7C98\u8D34\u56FE\u7247\uFF08#23\uFF09\uFF1A\u5728\u56FE\u7247\u5E93\u5DE5\u5177\u680F\u70B9\u300C\u4E0A\u4F20\u56FE\u7247\u300D\u9009\u62E9\u4E00\u5F20\u6216\u591A\u5F20\u672C\u673A\u56FE\u7247\uFF0C\u6216\u76F4\u63A5\u5728\u56FE\u7247\u5E93\u91CC\u7C98\u8D34\u56FE\u7247\uFF0C\u5C31\u80FD\u628A\u56FE\u7247\u76F4\u63A5\u5B58\u8FDB\u5E93\u91CC\u800C\u4E0D\u7528\u5148\u63D2\u5165\u7B14\u8BB0\u3002\u4FDD\u5B58\u65F6\u4F1A\u6309\u5F53\u524D\u7684\u6587\u4EF6\u540D\u6A21\u677F\u547D\u540D\uFF08\u6CA1\u6709\u5BF9\u5E94\u7B14\u8BB0\u65F6\u4F1A\u81EA\u52A8\u53BB\u6389\u7A7A\u7684 `{\u7B14\u8BB0\u540D}` \u548C\u591A\u4F59\u5206\u9694\u7B26\uFF1B\u6A21\u677F\u542B `{\u8F93\u5165}` \u65F6\u4F1A\u5F39\u6846\u8BE2\u95EE\uFF09\u5E76\u6309\u8BBE\u7F6E\u8F6C\u6362\u683C\u5F0F\u3001\u538B\u7F29\u548C\u7F29\u5C0F\uFF1B\u5F53\u524D\u7B5B\u9009\u4E86\u5177\u4F53\u6587\u4EF6\u5939\u65F6\u4F18\u5148\u5B58\u5230\u8BE5\u6587\u4EF6\u5939\uFF0C\u5426\u5219\u6309\u4FDD\u5B58\u4F4D\u7F6E\u6A21\u677F\u6216 Obsidian \u9644\u4EF6\u4F4D\u7F6E\u4FDD\u5B58\u3002\u4FDD\u5B58\u540E\u65B0\u56FE\u4F1A\u7ACB\u5373\u663E\u793A\u5E76\u9009\u4E2D\uFF0C\u7B5B\u300C\u672A\u5F15\u7528\u300D\u65F6\u4E5F\u80FD\u76F4\u63A5\u770B\u5230\uFF1B\u5728\u300C\u5176\u4ED6\u9644\u4EF6\u300D\u89C6\u56FE\u91CC\u7C98\u8D34\u56FE\u7247\u4F1A\u81EA\u52A8\u5207\u56DE\u300C\u56FE\u7247\u300D\u3002\u5373\u4F7F\u5173\u6389\u4E86\u7B14\u8BB0\u91CC\u7684\u300C\u7C98\u8D34\u3001\u62D6\u5165\u56FE\u7247\u65F6\u6309\u6A21\u677F\u547D\u540D\u300D\uFF0C\u56FE\u7247\u5E93\u91CC\u7684\u4E0A\u4F20\u548C\u7C98\u8D34\u4F9D\u7136\u53EF\u7528\uFF1B\u805A\u7126\u641C\u7D22\u6846\u6216\u770B\u5927\u56FE\u65F6\u7C98\u8D34\u4E0D\u4F1A\u88AB\u62E6\u622A\u3002\n\n### \u4FEE\u590D\n- \u4FEE\u590D\u5728 Obsidian 1.16 \u53CA\u4EE5\u4E0A\u7248\u672C\u4E2D\uFF0C\u5F53 Excalidraw \u665A\u4E8E\u672C\u63D2\u4EF6\u52A0\u8F7D\u6216\u91CD\u65B0\u542F\u7528\u65F6\uFF0C\u5B9E\u65F6\u9884\u89C8\u9009\u4E2D\u56FE\u7247\u65E0\u6CD5\u8C03\u7528 Excalidraw \u7684\u300C\u6807\u6CE8\u56FE\u7247\u300D\u300C\u88C1\u526A\u56FE\u7247\u300D\u547D\u4EE4\uFF0C\u4EE5\u53CA\u5728\u6E90\u7801\u6A21\u5F0F\u8C03\u7528\u540E\u56FE\u7247\u6392\u7248\u6CE8\u91CA\u6B8B\u7559\u7684\u95EE\u9898\u3002",
    "en": '### Added\n- Upload and paste images directly in the image library (#23): click "Upload images" in the library toolbar to pick one or more local images, or paste images directly into the library to save them into your vault without inserting them into a note. Saved images follow your current file name template (empty `{note}` placeholders and extra separators are removed automatically; if the template uses `{prompt}`, you are asked once) as well as your format conversion, compression, and resize settings. When a specific folder is selected in the library filter, images are saved to that folder first; otherwise they follow your save location template or Obsidian\'s attachment folder setting. Newly added images appear and are selected right away (including under the "Unused" filter), and pasting images while viewing "Other attachments" switches back to "Images" automatically. Uploading and pasting in the library still work even when "Name pasted and dropped images with a template" is turned off, and pasting is left alone while typing in the search box or viewing an image full screen.\n\n### Fixed\n- Fixed an issue on Obsidian 1.16+ where, when Excalidraw loaded or was re-enabled after gogoga Image, Excalidraw\'s "Annotate image" and "Crop image" commands were unavailable for a selected image in Live Preview, and the layout comment remained in the note after running them in Source mode.'
  },
  {
    "version": "0.34.1",
    "date": "2026-12-24",
    "zh": "### \u4FEE\u590D\n- \u4FEE\u590D\u5728 Obsidian 1.16 \u53CA\u4EE5\u4E0A\u7248\u672C\u4E2D\u770B\u5927\u56FE\u65F6\uFF0C\u6309\u94AE\u53EF\u80FD\u88AB\u5B98\u65B9\u754C\u9762\u906E\u6321\u7684\u95EE\u9898\uFF08#22\uFF09\uFF1A\u624B\u673A\u7AEF\u5F00\u542F\u539F\u751F\u754C\u9762\u65F6\u81EA\u52A8\u9690\u85CF\u9876\u90E8\u548C\u5E95\u90E8\u539F\u751F\u680F\uFF0CWindows/Linux \u4E0B\u5173\u95ED\u548C\u65CB\u8F6C\u6309\u94AE\u4F1A\u81EA\u52A8\u907F\u5F00\u6807\u9898\u680F\u4E0E\u7A97\u53E3\u63A7\u5236\u6309\u94AE\uFF0C\u5E76\u4FEE\u6B63\u6807\u9898\u680F\u504F\u79FB\u4E0B\u7684\u7F29\u653E\u5B9A\u4F4D\u3002",
    "en": "### Fixed\n- Fixed an issue where image viewer buttons could be covered by Obsidian 1.16+ UI (#22): native top and bottom bars now hide automatically on mobile when native interface is enabled, close and rotate buttons clear the titlebar and window controls on Windows and Linux, and zoom/double-click positioning stays aligned when offset below the titlebar."
  },
  {
    "version": "0.34.0",
    "date": "2026-12-22",
    "zh": "### \u65B0\u589E\n- \u56FE\u7247\u5E93\u652F\u6301\u300C\u6E05\u7406\u65F6\u5FFD\u7565\u300D\uFF1A\u5728\u8BE6\u60C5\u533A\u6216\u53F3\u952E\u83DC\u5355\u53EF\u4EE5\u628A\u672A\u5F15\u7528\u7684\u56FE\u7247\u6216\u5176\u4ED6\u9644\u4EF6\u8BBE\u4E3A\u5FFD\u7565\uFF08\u652F\u6301\u5355\u9009\u548C\u591A\u9009\uFF09\u3002\u7B5B\u300C\u672A\u5F15\u7528\u300D\u65F6\u4F1A\u81EA\u52A8\u8DF3\u8FC7\u5DF2\u5FFD\u7565\u7684\u6587\u4EF6\uFF0C\u9876\u90E8\u4E00\u952E\u6E05\u7406\u548C\u5168\u9009\u4E5F\u4E0D\u4F1A\u5220\u5230\u5B83\u4EEC\uFF1B\u6A2A\u5E45\u91CC\u4F1A\u663E\u793A\u5DF2\u5FFD\u7565\u7684\u6570\u91CF\uFF0C\u7B5B\u9009\u4E0B\u62C9\u91CC\u4E5F\u4F1A\u51FA\u73B0\u300C\u5DF2\u5FFD\u7565\u300D\uFF0C\u968F\u65F6\u53EF\u4EE5\u67E5\u770B\u5E76\u53D6\u6D88\u5FFD\u7565\u3002\u6587\u4EF6\u6539\u540D\u3001\u79FB\u6587\u4EF6\u5939\u6216\u5220\u9664\u65F6\u5FFD\u7565\u8BB0\u5F55\u4F1A\u81EA\u52A8\u8DDF\u7740\u66F4\u65B0\u3002",
    "en": "### Added\n- In the image library, select one or more unused images or other attachments and choose \u201CIgnore during cleanup\u201D in the details pane or right-click menu. The \u201CUnused\u201D filter skips these files, so neither Select All nor the cleanup button at the top will include them. The banner shows how many files were skipped. Choose \u201CIgnored\u201D in the filter menu to review them and use \u201CStop ignoring\u201D to include them in cleanup again. The ignore list updates automatically when you rename, move, or delete files."
  },
  {
    "version": "0.33.2",
    "date": "2026-12-21",
    "zh": "### \u4FEE\u590D\n- \u5B9E\u65F6\u9884\u89C8\u91CC\u5F00\u542F\u56FE\u7247\u6587\u5B57\u73AF\u7ED5\u540E\uFF0C\u53EF\u4EE5\u6B63\u5E38\u70B9\u51FB\u56FE\u4E0B\u6B63\u6587\u653E\u7F6E\u5149\u6807\uFF0C\u4E5F\u53EF\u4EE5\u62D6\u52A8\u9F20\u6807\u8DE8\u884C\u9009\u62E9\u6587\u5B57\u3002",
    "en": "### Fixed\n- In Live Preview, you can now click to place the cursor in text below a wrapped image and drag to select it across lines."
  },
  {
    "version": "0.33.1",
    "date": "2026-12-19",
    "zh": "### \u6539\u8FDB\n- \u8C03\u5927\u4E86\u56FE\u7247\u6807\u6CE8\u7684\u6587\u5B57\u5B57\u53F7\u4E0A\u9650\u3002\u4ECD\u6709\u4E09\u6863\u53EF\u9009\uFF0C\u5C0F\u56FE\u7684\u6700\u5927\u6863\u4ECE 28 \u50CF\u7D20\u589E\u5230 40 \u50CF\u7D20\uFF0C\u7EA6\u589E\u5927 43%\u3002",
    "en": "### Improved\n- Text annotations now have a larger maximum font size. On small images, the largest of the three sizes is about 43% larger, going from 28 px to 40 px."
  },
  {
    "version": "0.33.0",
    "date": "2026-12-18",
    "zh": "### \u65B0\u589E\n- \u9898\u6CE8\u6A21\u677F\uFF08#17\uFF09\uFF1A\u8BBE\u7F6E\u91CC\u586B\u4E0A\u300C\u9898\u6CE8\u6A21\u677F\u300D\uFF0C\u7C98\u8D34\u3001\u62D6\u5165\u56FE\u7247\u65F6\u81EA\u52A8\u5199\u4E0A\u9898\u6CE8\uFF0C\u6BD4\u5982 `{\u65E5\u671F:YYYY-MM-DD HH:mm} {\u8F93\u5165}`\u3002\u53D8\u91CF\u548C\u6587\u4EF6\u540D\u6A21\u677F\u4E00\u6837\uFF0C\u5192\u53F7\u3001\u659C\u6760\u539F\u6837\u4FDD\u7559\uFF1B`{\u5E8F\u53F7}` \u548C\u6587\u4EF6\u540D\u91CC\u7684\u4E00\u81F4\uFF0C\u6587\u4EF6\u540D\u6CA1\u6709 `{\u5E8F\u53F7}` \u65F6\u662F\u8FD9\u6B21\u7C98\u8D34\u7684\u7B2C\u51E0\u5F20\uFF1B\u4E24\u4E2A\u6A21\u677F\u90FD\u6709 `{\u8F93\u5165}` \u65F6\u53EA\u5F39\u4E00\u6B21\u6846\u3002\u51E0\u5F20\u5E76\u6392\u65F6\u6BCF\u5F20\u5404\u5199\u5404\u7684\uFF1B\u8DDF\u5728\u5217\u8868\u7B26\u53F7\u300C- \u300D\u540E\u9762\u7684\u56FE\u7247\u3001\u8868\u683C\u91CC\u7684\u56FE\u7247\u4E0D\u5199\u9898\u6CE8\uFF1B\u300C\u628A\u66FF\u4EE3\u6587\u5B57\u5F53\u9898\u6CE8\u300D\u5F00\u7740\u65F6\uFF0C\u5355\u5F20\u56FE\u7684\u9898\u6CE8\u5199\u8FDB\u66FF\u4EE3\u6587\u5B57\u3002\u9ED8\u8BA4\u7559\u7A7A\uFF0C\u4E0D\u5199\u9898\u6CE8\u3002\n\n### \u6539\u8FDB\n- \u56FE\u7247\u5E93\u8BB0\u4F4F\u4E0A\u6B21\u7684\u7B5B\u9009\u6761\u4EF6\uFF08#19\uFF09\uFF1A\u56FE\u7247 / \u5176\u4ED6\u9644\u4EF6\u3001\u6587\u4EF6\u5939\u3001\u6392\u5E8F\u3001\u5206\u7EC4\uFF0C\u5173\u6389\u518D\u5F00\u3001\u91CD\u542F Obsidian \u90FD\u7167\u65E7\u3002\u300C\u6E05\u7406\u672A\u5F15\u7528\u7684\u56FE\u7247\u300D\u7167\u6837\u7B5B\u672A\u5F15\u7528\uFF0C\u7C7B\u578B\u548C\u6587\u4EF6\u5939\u6CBF\u7528\u8BB0\u4F4F\u7684\u3002\u641C\u7D22\u6587\u5B57\u3001\u300C\u672C\u7BC7\u7B14\u8BB0\u300D\u8303\u56F4\u3001\u5168\u90E8 / \u672A\u5F15\u7528 / \u5DF2\u5F15\u7528\u4E0D\u8BB0\uFF1B\u8BB0\u4F4F\u7684\u6587\u4EF6\u5939\u6CA1\u4E86\u5C31\u56DE\u5230\u5168\u90E8\u6587\u4EF6\u5939\u3002\n- \u8C03\u6574\u539F\u56FE\u5C3A\u5BF8\u65F6\uFF0C\u5982\u679C\u7F29\u5230\u6BD4\u7B14\u8BB0\u91CC\u5199\u7684\u663E\u793A\u5BBD\u5EA6\u8FD8\u5C0F\uFF0C\u4F1A\u53BB\u6389\u94FE\u63A5\u91CC\u7684\u5BBD\u5EA6\uFF0C\u6309\u65B0\u5C3A\u5BF8\u663E\u793A\uFF0C\u4E0D\u518D\u88AB\u653E\u5927\u53D1\u7CCA\uFF08#18\uFF09\u3002\n\n### \u4FEE\u590D\n- \u8F6C\u683C\u5F0F\u65F6\u56FE\u7247\u5076\u5C14\u8BFB\u4E0D\u51FA\u6765\u3001\u6216\u8005\u8F6C\u6362\u51FA\u9519\uFF1A\u4EE5\u524D\u7C98\u8D34\u3001\u62D6\u5165\u7684\u56FE\u4F1A\u76F4\u63A5\u5B58\u4E0D\u4E0B\u6765\uFF0C\u300C\u63D2\u5165\u9644\u4EF6\u300D\u7684\u56FE\u4F1A\u6084\u6084\u7559\u6210\u539F\u6765\u7684\u683C\u5F0F\u3002\u73B0\u5728\u90FD\u4F1A\u5B58\u4E0B\u539F\u56FE\uFF0C\u5E76\u63D0\u793A\u300C\u6CA1\u8F6C\u6210\u683C\u5F0F\uFF08\u8BFB\u53D6\u6216\u8F6C\u6362\u65F6\u51FA\u9519\uFF09\uFF0C\u7559\u4E86\u539F\u56FE\u300D\uFF1B\u5173\u6389\u300C\u538B\u7F29\u540E\u63D0\u793A\u7701\u4E86\u591A\u5C11\u300D\u4E5F\u7167\u6837\u63D0\u793A\u3002\n- \u5728\u5F15\u7528\u3001callout \u91CC\u7C98\u8D34\u3001\u62D6\u5165\u56FE\u7247\uFF0C\u6216\u8005\u7528\u300C\u4ECE\u56FE\u7247\u5E93\u63D2\u5165\u56FE\u7247\u300D\u65F6\uFF0C\u56FE\u7247\u4E0D\u518D\u6389\u5230\u5F15\u7528\u5916\u9762\uFF1A\u65B0\u52A0\u7684\u6BCF\u4E00\u884C\u90FD\u5E26\u4E0A\u548C\u5F53\u524D\u884C\u4E00\u6837\u7684\u300C> \u300D\uFF0C\u4E24\u5C42\u5F15\u7528\u3001\u5F15\u7528\u91CC\u7684\u5217\u8868\u4E5F\u4E00\u6837\u3002\u5149\u6807\u5728\u53EA\u6709\u300C> \u300D\u7684\u7A7A\u884C\u4E0A\u65F6\uFF0C\u56FE\u7247\u76F4\u63A5\u653E\u5728\u8FD9\u4E00\u884C\uFF1B\u5728 callout \u6807\u9898\u4E0A\u65F6\uFF0C\u6807\u9898\u7559\u7740\u4E0D\u52A8\uFF0C\u56FE\u7247\u653E\u5230\u4E0B\u4E00\u884C\u3002\n- \u5F15\u7528\u91CC\u3001\u5217\u8868\u91CC\u7684\u4EE3\u7801\u5757\u4E2D\u7C98\u8D34\u56FE\u7247\uFF0C\u4EE3\u7801\u5757\u4E0D\u518D\u4ECE\u90A3\u91CC\u65AD\u5F00\u3002",
    "en": '### Added\n- Caption template (#17): fill in **Caption template** in settings and pasted or dropped images get a caption automatically, e.g. `{date:YYYY-MM-DD HH:mm} {prompt}`. It takes the same variables as the file name template, and colons and slashes stay as they are. `{seq}` is the number in the file name, or the image\'s position in this paste if the file name has no `{seq}`. With `{prompt}` in both templates you\'re asked once. Images side by side each get their own caption; images right after a list marker (`- `) and images in tables get none. With **Use alt text as caption** on, a single image\'s caption goes into its alt text. Empty by default: no caption.\n\n### Improved\n- The image library remembers your last choices (#19): images / other attachments, folder, sort and grouping are restored when you open it again, also after restarting Obsidian. "Clean up unused images" still shows unused files, now within the remembered type and folder. The search text, the "This note" scope and All / Unused / Used aren\'t remembered; if the remembered folder no longer exists, it goes back to all folders.\n- Resizing an original below the width set in its link now removes that width, so the image shows at its new size instead of being blown up and blurry (#18).\n\n### Fixed\n- When an image occasionally can\'t be read or encoded during format conversion, pasted and dropped images were not saved at all, and images from "Insert attachment" silently stayed in their original format. Now the original is always saved, with a notice that it couldn\'t be converted and the original was kept. The notice shows even when "Show how much was saved" is turned off.\n- Images you paste, drop or insert from the image library inside a quote or callout no longer fall out of it: every new line gets the same `> ` prefix as the current line, including in nested quotes and in lists inside quotes. On an empty `> ` line the image goes on that line; on a callout\'s title line the title stays whole and the image goes on the next line.\n- Pasting an image into a code block inside a quote or a list no longer splits the code block.'
  },
  {
    "version": "0.32.0",
    "date": "2026-12-17",
    "zh": "### \u65B0\u589E\n- \u770B\u5927\u56FE\u65F6\u80FD\u4E34\u65F6\u65CB\u8F6C\uFF08#16\uFF09\uFF1A\u53F3\u4E0A\u89D2\u5173\u95ED\u6309\u94AE\u5DE6\u8FB9\u591A\u4E86\u65CB\u8F6C\u6309\u94AE\uFF0C\u70B9\u4E00\u4E0B\u987A\u65F6\u9488\u8F6C 90\xB0\uFF0C\u8F6C\u8FC7\u4EE5\u540E\u7167\u6837\u80FD\u7F29\u653E\u3001\u62D6\u52A8\u3002\u53EA\u662F\u770B\u7684\u65F6\u5019\u8F6C\uFF0C\u4E0D\u6539\u56FE\u7247\u6587\u4EF6\uFF1B\u5207\u5230\u522B\u7684\u56FE\u6216\u5173\u6389\u5C31\u6062\u590D\u3002\n- \u5728 Excalidraw \u753B\u677F\u91CC\u6DFB\u52A0\u56FE\u7247\u65F6\uFF0C\u4E5F\u6309\u8FD9\u91CC\u7684\u8BBE\u7F6E\u81EA\u52A8\u6539\u540D\u3001\u8F6C\u683C\u5F0F\u3001\u7F29\u5C0F\u3001\u653E\u8FDB\u4FDD\u5B58\u6587\u4EF6\u5939\uFF08B \u7AD9\u7528\u6237\u53CD\u9988\uFF09\uFF1A\u7C98\u8D34\u3001\u4ECE\u8BBF\u8FBE / \u8D44\u6E90\u7BA1\u7406\u5668\u62D6\u5165\u90FD\u884C\uFF0C\u4E00\u6B21\u51E0\u5F20\u4E5F\u884C\u3002`{\u7B14\u8BB0\u540D}` \u7528\u753B\u677F\u7684\u540D\u5B57\uFF0C\u4E0D\u5E26 `.excalidraw`\uFF1B\u753B\u677F\u6539\u540D\u65F6\uFF0C\u6309\u5B83\u8D77\u540D\u7684\u56FE\u7247\u4E5F\u8DDF\u7740\u6539\u3002\u6A21\u677F\u91CC\u7684 `{\u8F93\u5165}` \u5728\u753B\u677F\u91CC\u4E0D\u5F39\u6846\uFF0C\u5F53\u6CA1\u586B\u3002\u5173\u6389\u300C\u7C98\u8D34\u3001\u62D6\u5165\u56FE\u7247\u65F6\u6309\u6A21\u677F\u547D\u540D\u300D\uFF0C\u6216\u8005\u4F60\u5728 Excalidraw \u91CC\u81EA\u5DF1\u8BBE\u4E86\u56FE\u7247\u4FDD\u5B58\u811A\u672C\uFF08`onImageFilePathHook`\uFF09\uFF0C\u5C31\u7167 Excalidraw \u539F\u6765\u7684\u65B9\u5F0F\u5B58\u3002\n  - \u53EA\u62D6\u4E00\u5F20\u56FE\u8FDB\u753B\u677F\u3001\u5B58\u6210\u4E86 WebP \u65F6\uFF0CExcalidraw \u4F1A\u5F39\u51FA\u300C\u4ECE\u4ED3\u5E93\u4E2D\u5D4C\u5165\u6587\u4EF6\u300D\u6846\uFF08WebP\u3001GIF \u53EF\u80FD\u662F\u52A8\u56FE\uFF0C\u5B83\u8981\u95EE\u4E00\u4E0B\uFF09\uFF0C\u9009\u300C\u4EE5\u56FE\u50CF\u5F62\u5F0F\u300D\u5C31\u63D2\u8FDB\u753B\u677F\uFF1B\u6309 Esc \u7684\u8BDD\u56FE\u5DF2\u7ECF\u5B58\u8FDB\u5E93\u91CC\uFF0C\u4F46\u753B\u677F\u4E0A\u6CA1\u6709\u3002\u7C98\u8D34\u3001\u4E00\u6B21\u62D6\u5165\u51E0\u5F20\u4E0D\u5F39\u8FD9\u4E2A\u6846\u3002\n  - \u65E7\u683C\u5F0F\u7684\u753B\u677F\uFF08`.excalidraw` \u6587\u4EF6\uFF09\u91CC\u62D6\u5165\u7684\u56FE\u53EA\u6539\u540D\u3001\u7F29\u5C0F\uFF0C\u4E0D\u8F6C\u683C\u5F0F\u3002\n\n### \u6539\u8FDB\n- \u624B\u673A\u548C\u5E73\u677F\u4E0A\u770B\u5927\u56FE\uFF08#16\uFF09\uFF1A\u5DE6\u53F3\u5207\u6362\u7684\u7BAD\u5934\u79FB\u5230\u5E95\u90E8\u3001\u300C3 / 7\u300D\u7684\u4E24\u8FB9\uFF0C\u4E0D\u518D\u538B\u5728\u56FE\u7247\u4E0A\uFF1B\u56FE\u7247\u4F1A\u8BA9\u5F00\u5E95\u90E8\u8FD9\u4E00\u6761\u3002\u6B63\u5728\u6253\u5B57\u65F6\u6253\u5F00\u5927\u56FE\uFF0C\u4F1A\u5148\u6536\u8D77\u952E\u76D8\u548C\u7F16\u8F91\u5DE5\u5177\u6761\uFF0C\u514D\u5F97\u76D6\u4F4F\u7BAD\u5934\u3002\n- \u770B\u5927\u56FE\u65F6\uFF0C\u5728\u6309\u94AE\u4E0A\u6309\u4E0B\u3001\u632A\u5230\u6309\u94AE\u5916\u9762\u518D\u677E\u624B\uFF0C\u4E0D\u4F1A\u518D\u628A\u5927\u56FE\u5173\u6389\u3002\n- \u624B\u673A\u4E0A\u770B\u5927\u56FE\u7684\u5173\u95ED\u6309\u94AE\u5927\u4E86\u4E00\u5708\uFF0C\u66F4\u597D\u70B9\u3002",
    "en": "### Added\n- Rotate an image while viewing it large (#16): a new button to the left of the close button turns it 90\xB0 clockwise per click, and you can still zoom and drag it afterwards. This only affects the current view: the image file isn't changed, and the rotation resets when you switch images or close the viewer.\n- Images added to an Excalidraw drawing now follow your settings here too (Bilibili feedback): they are renamed, converted, shrunk and put in the save location. This works for pasting and for dragging in from Finder / Explorer, one or several at a time. `{note}` is the drawing's name without `.excalidraw`, and renaming the drawing renames the images named after it. `{prompt}` doesn't ask inside a drawing and counts as left empty. With **Name pasted and dropped images with a template** off, or with your own image path script set in Excalidraw (`onImageFilePathHook`), Excalidraw saves images its own way as before.\n  - When you drag a single image into a drawing and it is saved as WebP, Excalidraw shows its \"Insert File From Vault\" dialog (WebP and GIF files may be animated, so it asks): choose **as Image** to place it. If you press Esc, the image is already saved in the vault but isn't on the drawing. Pasting, or dragging in several at once, doesn't show the dialog.\n  - In old-format drawings (`.excalidraw` files), dropped images are renamed and shrunk but not converted.\n\n### Improved\n- Viewing images large on phones and tablets (#16): the previous / next arrows are now at the bottom, on either side of \"3 / 7\", so they no longer sit on top of the image, and the image stays clear of that strip. If you were typing when you opened the image, the keyboard and editing toolbar are put away first so they don't cover the arrows.\n- Pressing a button in the image viewer and releasing outside it no longer closes the viewer.\n- The viewer's close button is larger on phones and tablets, so it's easier to tap."
  },
  {
    "version": "0.31.0",
    "date": "2026-12-16",
    "zh": "### \u6539\u8FDB\n- \u9605\u8BFB\u89C6\u56FE\u91CC\u5355\u51FB\u56FE\u7247\u7528\u300C\u770B\u5927\u56FE\u300D\u6253\u5F00\uFF08#15\uFF09\uFF1A\u80FD\u7F29\u653E\u3001\u62D6\u52A8\uFF0C\u5DE6\u53F3\u5207\u5230\u8FD9\u7BC7\u7B14\u8BB0\u91CC\u7684\u5176\u5B83\u56FE\uFF0C\u66FF\u4EE3 Obsidian \u81EA\u5E26\u7684\u70B9\u56FE\u653E\u5927\u3002\u8DDF\u7740\u8BBE\u7F6E\u300C\u9605\u8BFB\u89C6\u56FE\u3001\u5BFC\u51FA PDF \u65F6\u663E\u793A\u6392\u7248\u300D\u8D70\uFF0C\u5173\u6389\u5C31\u6062\u590D Obsidian \u539F\u6837\u3002\u56FE\u7247\u5305\u5728\u94FE\u63A5\u91CC\u65F6\u7167\u65E7\u6253\u5F00\u94FE\u63A5\uFF1B\u6309\u7740 \u2318/Ctrl \u7B49\u4FEE\u9970\u952E\u70B9\u3001\u767D\u677F\u91CC\u7684\u5D4C\u5165\u3001\u8868\u683C\u548C\u8111\u56FE\u91CC\u7684\u56FE\u4E0D\u53D7\u5F71\u54CD\u3002",
    "en": "### Improved\n- Clicking an image in Reading view now opens it in View image (#15): zoom, drag, and step through the note's other images with the arrows, instead of Obsidian's built-in zoom. It follows the **Show layout in Reading view and PDF export** setting; turn that off to get Obsidian's default back. Images inside links still follow the link, and clicks with \u2318/Ctrl or other modifier keys, embeds in canvases, and images in tables and mind maps are left alone."
  },
  {
    "version": "0.30.0",
    "date": "2026-12-15",
    "zh": "### \u65B0\u589E\n- \u89C6\u9891\u4E5F\u80FD\u50CF\u56FE\u7247\u4E00\u6837\u6392\u7248\uFF08\u7FA4\u53CB\u53CD\u9988\uFF09\uFF1A`![[\u89C6\u9891.mp4]]` \u62D6\u56DB\u4E2A\u89D2\u8C03\u5927\u5C0F\uFF0C\u5BBD\u5EA6\u5199\u8FDB\u94FE\u63A5\uFF08`|300`\uFF09\uFF1B\u5BF9\u9F50\u3001\u6587\u5B57\u73AF\u7ED5\u3001\u9898\u6CE8\u3001\u5E76\u6392\u90FD\u548C\u56FE\u7247\u4E00\u6837\uFF0C\u89C6\u9891\u548C\u56FE\u7247\u4E5F\u80FD\u6392\u5728\u540C\u4E00\u884C\u3002\u652F\u6301 mp4\u3001webm\u3001mov\u3001mkv\u3001ogv\u3002\u70B9\u753B\u9762\u7167\u5E38\u64AD\u653E\u3001\u6682\u505C\u3001\u62D6\u8FDB\u5EA6\u6761\uFF1B\u8981\u9009\u4E2D\u6216\u632A\u4F4D\u7F6E\uFF0C\u6309\u4F4F\u53F3\u4E0A\u89D2\u7684\u5C0F\u628A\u624B\u3002\u624B\u673A\u4E0A\u8FD9\u4E2A\u628A\u624B\u5728\u89C6\u9891\u505C\u7740\u65F6\u6DE1\u6DE1\u5730\u663E\u793A\uFF0C\u64AD\u653E\u65F6\u6536\u8D77\u6765\uFF0C\u4E0D\u6321\u753B\u9762\u3002\u9605\u8BFB\u89C6\u56FE\u91CC\u4E5F\u6309\u8BBE\u597D\u7684\u5BBD\u5EA6\u663E\u793A\u3002\u88C1\u526A\u3001\u6807\u6CE8\u8FD9\u4E9B\u53EA\u5BF9\u56FE\u7247\u7684\u529F\u80FD\uFF0C\u89C6\u9891\u4E0A\u4E0D\u51FA\u73B0\u3002\u5F00\u7740 Media Extended \u65F6\uFF0C\u89C6\u9891\u7167\u65E7\u7531\u5B83\u7684\u64AD\u653E\u5668\u663E\u793A\uFF0C\u56FE\u7247\u7167\u5E38\u6392\u7248\u3002",
    "en": "### Added\n- Videos can be laid out like images (user feedback). Drag the four corners of `![[video.mp4]]` to resize it; the width goes into the link (`|300`). Alignment, text wrap, captions and side by side work the same as for images, and a video can share a row with images. Supported formats: mp4, webm, mov, mkv and ogv. Clicking the picture still plays, pauses and seeks as usual; to select or move a video, use the small grip in its top-right corner. On phones the grip shows faintly while the video is stopped and hides while it plays, so it never covers the picture. Reading view uses the width you set, too. Image-only tools such as crop and annotate don't appear on videos. With Media Extended turned on, videos keep its player and only images are laid out here."
  }
];

// src/i18n.ts
var import_obsidian2 = require("obsidian");
var zh2 = {
  alignLeft: "\u5DE6\u5BF9\u9F50",
  alignCenter: "\u5C45\u4E2D",
  alignRight: "\u53F3\u5BF9\u9F50",
  wrapLeft: "\u6587\u5B57\u73AF\u7ED5\uFF1A\u56FE\u7247\u5728\u5DE6",
  wrapRight: "\u6587\u5B57\u73AF\u7ED5\uFF1A\u56FE\u7247\u5728\u53F3",
  caption: "\u9898\u6CE8",
  captionPlaceholder: "\u5199\u9898\u6CE8\uFF0C\u56DE\u8F66\u4FDD\u5B58\uFF0CShift+Enter \u6362\u884C",
  captionCell: "\u8FD9\u5F20\u56FE\u7684\u9898\u6CE8",
  captionCellPlaceholder: (n) => `\u7B2C ${n} \u5F20\u7684\u9898\u6CE8\uFF0C\u56DE\u8F66\u4FDD\u5B58\uFF0CShift+Enter \u6362\u884C`,
  captionRow: "\u6574\u884C\u9898\u6CE8",
  resetCols: "\u5217\u5BBD\u6062\u590D\u7B49\u9AD8",
  more: "\u66F4\u591A",
  dragMove: "\u62D6\u52A8",
  dragMoveHint: "\u6309\u4F4F\u8FD9\u91CC\u62D6\uFF1A\u62D6\u5230\u53E6\u4E00\u5F20\u56FE\u5DE6\u8FB9\u6216\u53F3\u8FB9\u5C31\u5E76\u6392\uFF0C\u62D6\u5230\u4E24\u6BB5\u6587\u5B57\u4E4B\u95F4\u5C31\u632A\u8FC7\u53BB",
  videoGrip: "\u70B9\u8FD9\u91CC\u9009\u4E2D\u89C6\u9891\uFF0C\u6309\u4F4F\u62D6\u52A8\u632A\u4F4D\u7F6E",
  removeVideo: "\u79FB\u9664\u89C6\u9891",
  copyImage: "\u590D\u5236\u56FE\u7247",
  copyMarkdown: "\u590D\u5236 Markdown",
  copyGroupRef: "\u590D\u5236\u6574\u7EC4\u7684\u5F15\u7528",
  copyBlockRef: "\u590D\u5236\u56FE\u7247\u5757\u7684\u5F15\u7528",
  refCopied: "\u5DF2\u590D\u5236\u5F15\u7528\uFF0C\u7C98\u5230\u522B\u7684\u7B14\u8BB0\u91CC\u5C31\u663E\u793A\u8FD9\u4E00\u7EC4\u56FE\uFF0C\u6392\u7248\u8DDF\u7740\u8FD9\u91CC\u8D70",
  view: "\u770B\u5927\u56FE",
  remove: "\u79FB\u9664\u56FE\u7247",
  deleteImage: "\u5220\u9664\u56FE\u7247",
  resetSize: "\u91CD\u7F6E\u5927\u5C0F",
  swapImage: "\u66FF\u6362\u56FE\u7247\u2026",
  swapPlaceholder: "\u9009\u4E00\u5F20\u56FE\u7247\u66FF\u6362",
  unwrap: "\u53D6\u6D88\u73AF\u7ED5",
  splitOut: "\u4ECE\u5E76\u6392\u91CC\u62C6\u51FA\u6765",
  gridPer: (n) => `\u6392\u6210\u62FC\u56FE\uFF1A\u6BCF\u884C ${n} \u5F20`,
  gridOneRow: "\u6392\u6210\u4E00\u884C",
  mergeBelow: "\u548C\u4E0B\u9762\u7684\u56FE\u7247\u5408\u6210\u62FC\u56FE",
  mergeBelowRow: "\u548C\u4E0B\u9762\u7684\u56FE\u7247\u5E76\u6392",
  gridFull: "\u62FC\u56FE\u6700\u591A 40 \u5F20",
  wrapParas: "\u73AF\u7ED5\u6BB5\u6570",
  wrapToHeading: "\u7ED5\u5230\u4E0B\u4E00\u4E2A\u6807\u9898",
  wrapN: (n) => `\u53EA\u7ED5 ${n} \u6BB5`,
  closeImage: "\u5173\u95ED",
  rotateView: "\u65CB\u8F6C 90\xB0\uFF08\u4E0D\u6539\u56FE\u7247\uFF09",
  listNoLayout: "\u5217\u8868\u91CC\u7684\u56FE\u7247\u4E0D\u80FD\u8BBE\u5BF9\u9F50\u3001\u73AF\u7ED5\u3001\u9898\u6CE8\uFF08\u8FD9\u4E9B\u8981\u5728\u56FE\u7247\u4E0B\u9762\u5199\u4E00\u884C\uFF0C\u4F1A\u628A\u5217\u8868\u65AD\u5F00\uFF09\u3002\u8981\u7528\u7684\u8BDD\u628A\u56FE\u7247\u79FB\u51FA\u5217\u8868",
  rowFull: "\u4E00\u884C\u6700\u591A 4 \u5F20",
  copied: "\u5DF2\u590D\u5236",
  copyFailed: "\u590D\u5236\u5931\u8D25",
  settingsLive: "\u5B9E\u65F6\u9884\u89C8\u91CC\u63A5\u7BA1\u56FE\u7247",
  settingsLiveDesc: "\u5173\u6389\u540E\u5B9E\u65F6\u9884\u89C8\u91CC\u7684\u56FE\u7247\u6062\u590D Obsidian \u539F\u6837\uFF08\u9605\u8BFB\u89C6\u56FE\u91CC\u7684\u6392\u7248\u8FD8\u5728\uFF09\u3002",
  settingsReading: "\u9605\u8BFB\u89C6\u56FE\u3001\u5BFC\u51FA PDF \u65F6\u663E\u793A\u6392\u7248",
  settingsReadingDesc: "\u5F00\u7740\u65F6\uFF0C\u9605\u8BFB\u89C6\u56FE\u91CC\u5355\u51FB\u56FE\u7247\u7528\u300C\u770B\u5927\u56FE\u300D\u6253\u5F00\uFF08\u80FD\u5DE6\u53F3\u5207\u5230\u8FD9\u7BC7\u7684\u5176\u5B83\u56FE\uFF09\uFF0C\u53F3\u952E\u51FA\u672C\u63D2\u4EF6\u7684\u83DC\u5355\u3002\u5173\u6389\u540E\u9605\u8BFB\u89C6\u56FE\u91CC\u7684\u56FE\u7247\u6062\u590D Obsidian \u539F\u6837\u3002",
  settingsCaptionAlt: "\u628A\u66FF\u4EE3\u6587\u5B57\u5F53\u9898\u6CE8",
  settingsCaptionAltDesc: "\u517C\u5BB9 Image Captions\uFF1A![[\u56FE.png|\u8FD9\u662F\u9898\u6CE8]] \u91CC\u7684\u6587\u5B57\u663E\u793A\u6210\u9898\u6CE8\uFF0C\u70B9\u5DE5\u5177\u6761\u4E0A\u7684\u300C\u9898\u6CE8\u300D\u6539\u7684\u4E5F\u662F\u8FD9\u6BB5\u6587\u5B57\u3002",
  settingsCenterDefault: "\u56FE\u7247\u9ED8\u8BA4\u5C45\u4E2D",
  settingsCenterDefaultDesc: "\u5355\u72EC\u4E00\u884C\u3001\u6CA1\u8BBE\u8FC7\u5BF9\u9F50\u7684\u56FE\u7247\u5C45\u4E2D\u663E\u793A\uFF0C\u7F16\u8F91\u548C\u9605\u8BFB\u89C6\u56FE\u90FD\u751F\u6548\uFF1B\u70B9\u8FC7\u5DE6\u5BF9\u9F50\u3001\u53F3\u5BF9\u9F50\u7684\u56FE\u7247\u4E0D\u53D8\uFF0C\u5217\u8868\u548C\u5F15\u7528\u91CC\u7684\u56FE\u7247\u4E5F\u4E0D\u52A8\u3002\u7B14\u8BB0\u5185\u5BB9\u4E0D\u4F1A\u6539\uFF0C\u5173\u6389\u5C31\u6062\u590D\u9760\u5DE6\u3002",
  settingsCaptionItalic: "\u9898\u6CE8\u7528\u659C\u4F53",
  settingsCaptionItalicDesc: "\u56FE\u7247\u4E0B\u9762\u7684\u9898\u6CE8\u6587\u5B57\u663E\u793A\u6210\u659C\u4F53\u3002",
  settingsCaptionSize: "\u9898\u6CE8\u5B57\u53F7",
  settingsCaptionSizeDesc: "\u56FE\u7247\u4E0B\u9762\u9898\u6CE8\u6587\u5B57\u7684\u5927\u5C0F\uFF0C\u5B9E\u65F6\u9884\u89C8\u3001\u9605\u8BFB\u89C6\u56FE\u3001\u5BFC\u51FA PDF \u90FD\u8DDF\u7740\u53D8\u3002",
  captionSizeSmall: "\u6BD4\u6B63\u6587\u5C0F\u4E00\u53F7\uFF08\u9ED8\u8BA4\uFF09",
  captionSizeNormal: "\u548C\u6B63\u6587\u4E00\u6837",
  captionSizeLarge: "\u6BD4\u6B63\u6587\u5927\u4E00\u53F7",
  captionSizeXlarge: "\u6BD4\u6B63\u6587\u5927\u4E24\u53F7",
  editImage: "\u7F16\u8F91\u56FE\u7247\uFF08\u88C1\u526A\u3001\u65CB\u8F6C\u3001\u7FFB\u8F6C\uFF09",
  annotate: "\u6807\u6CE8",
  ratioFree: "\u81EA\u7531",
  cropWidth: "\u88C1\u526A\u5BBD\u5EA6\uFF08\u50CF\u7D20\uFF09",
  cropHeight: "\u88C1\u526A\u9AD8\u5EA6\uFF08\u50CF\u7D20\uFF09",
  ratioOrig: "\u539F\u6BD4\u4F8B",
  rotateLeft: "\u5411\u5DE6\u8F6C 90\xB0",
  rotateRight: "\u5411\u53F3\u8F6C 90\xB0",
  invert: "\u53CD\u8272\uFF08\u9ED1\u5E95\u53D8\u767D\u5E95\uFF09",
  grayscale: "\u8F6C\u7070\u5EA6",
  flipH: "\u6C34\u5E73\u7FFB\u8F6C",
  flipV: "\u5782\u76F4\u7FFB\u8F6C",
  reset: "\u8FD8\u539F",
  cancel: "\u53D6\u6D88",
  save: "\u4FDD\u5B58",
  loadFailed: "\u8BFB\u4E0D\u51FA\u8FD9\u5F20\u56FE\u7247",
  saveFailed: "\u4FDD\u5B58\u5931\u8D25\uFF0C\u539F\u56FE\u6CA1\u6709\u6539\u52A8",
  notEditable: "\u8FD9\u79CD\u683C\u5F0F\u4E0D\u80FD\u7F16\u8F91\uFF0C\u53EA\u652F\u6301 PNG\u3001JPG\u3001WebP",
  toolSelect: "\u9009\u62E9\u3001\u632A\u52A8\uFF0C\u6309\u4F4F Shift \u9009\u591A\u4E2A",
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
  annotHint: "\u6807\u6CE8\u53E6\u5B58\u4E3A\u65B0\u56FE\u7247\uFF0C\u539F\u56FE\u4E0D\u52A8\uFF1B\u4EE5\u540E\u70B9\u8FD9\u5F20\u56FE\u7684\u300C\u6807\u6CE8\u300D\u8FD8\u80FD\u63A5\u7740\u6539\u3002\u2318 / Ctrl + \u6EDA\u8F6E\u6216\u53CC\u6307\u634F\u5408\u653E\u5927\uFF0C\u6309\u4F4F\u7A7A\u683C\u62D6\u52A8\u753B\u9762\u3002",
  zoomIn: "\u653E\u5927",
  zoomOut: "\u7F29\u5C0F",
  zoomFit: "\u9002\u5408\u7A97\u53E3",
  annotOrigMissing: "\u627E\u4E0D\u5230\u6807\u6CE8\u524D\u7684\u539F\u56FE\uFF0C\u53EA\u80FD\u5728\u8FD9\u5F20\u56FE\u4E0A\u63A5\u7740\u753B",
  annotSuffix: "\u6807\u6CE8",
  toOrigin: "\u6062\u590D\u6210\u539F\u56FE",
  toOriginDesc: (orig, gone, permanent) => `\u6807\u6CE8\u4F1A\u53BB\u6389\uFF1A\u7528\u5230 ${gone} \u7684\u5730\u65B9\u90FD\u6539\u56DE ${orig}\uFF0C${gone} ${permanent ? "\u6C38\u4E45\u5220\u9664\uFF0C\u627E\u4E0D\u56DE\u6765\uFF08\u4F60\u5728\u300C\u6587\u4EF6\u4E0E\u94FE\u63A5\u300D\u91CC\u8BBE\u7F6E\u7684\uFF09" : "\u79FB\u8FDB\u56DE\u6536\u7AD9"}\u3002`,
  toOriginOk: "\u6062\u590D",
  toOriginMissing: "\u6CA1\u627E\u5230\u8FD9\u5F20\u56FE\u6807\u6CE8\u524D\u7684\u539F\u56FE",
  toOriginDone: (orig) => `\u5DF2\u6539\u56DE\u539F\u56FE ${orig}`,
  annotCleared: (gone, orig) => `\u6807\u6CE8\u90FD\u5220\u4E86\uFF1A\u5DF2\u6539\u56DE\u539F\u56FE ${orig}\uFF0C${gone} \u79FB\u8FDB\u56DE\u6536\u7AD9`,
  settingsPaste: "\u7C98\u8D34\u3001\u62D6\u5165\u56FE\u7247\u65F6\u6309\u6A21\u677F\u547D\u540D",
  settingsPasteDesc: "\u56FE\u7247\u5355\u72EC\u5360\u4E00\u884C\u3002\u5B58\u5230\u54EA\u91CC\u770B\u4E0B\u9762\u7684\u300C\u4FDD\u5B58\u4F4D\u7F6E\u300D\u3002",
  settingsTemplate: "\u6587\u4EF6\u540D\u6A21\u677F",
  settingsTemplateDesc: "\u53EF\u7528 {\u7B14\u8BB0\u540D} {\u65E5\u671F} {\u65F6\u95F4} {\u539F\u540D} {\u5E8F\u53F7} {\u968F\u673A\u6570} {md5:8}\u3002\u6709 {\u5E8F\u53F7} \u65F6\u4ECE 01 \u5F80\u4E0A\u627E\u7A7A\u4F4D\uFF0C\u6CA1\u6709\u65F6\u91CD\u540D\u52A0 -2\uFF1B{\u968F\u673A\u6570} \u662F 6 \u4F4D\u5B57\u6BCD\u6570\u5B57\uFF0C{\u968F\u673A\u6570:8} \u6307\u5B9A\u4F4D\u6570\uFF1B{\u7B14\u8BB0\u540D:20}\u3001{\u539F\u540D:20} \u53EA\u53D6\u524D 20 \u4E2A\u5B57\uFF0C\u514D\u5F97\u6587\u4EF6\u540D\u592A\u957F\uFF1B{\u65E5\u671F:YYYYMMDDHHmmss} \u81EA\u5B9A\u4E49\u65E5\u671F\u65F6\u95F4\u683C\u5F0F\uFF08\u5199\u6CD5\u540C moment\uFF0C\u522B\u7684\u63D2\u4EF6\u7684 {YYYYMMDDHHmmssSS} \u4E5F\u8BA4\uFF09\u3002\u7528\u4E86 {md5} \u65F6\uFF0C\u5185\u5BB9\u5B8C\u5168\u76F8\u540C\u7684\u56FE\u7247\u53EA\u5B58\u4E00\u4EFD\uFF1A\u649E\u540D\u7684\u90A3\u5F20\u4E00\u6837\u5C31\u76F4\u63A5\u7528\u5B83\u3002\u6709 {\u8F93\u5165} \u65F6\uFF0C\u7C98\u8D34\u3001\u62D6\u5165\u540E\u5148\u5F39\u6846\u8BA9\u4F60\u586B\u4E00\u6BB5\u6587\u5B57\u653E\u8FDB\u6587\u4EF6\u540D\uFF08\u4E00\u6B21\u51E0\u5F20\u53EA\u95EE\u4E00\u6B21\uFF09\uFF0C\u4E0D\u586B\u5C31\u53BB\u6389\u8FD9\u4E00\u6BB5\u3002",
  settingsCaptionTemplate: "\u9898\u6CE8\u6A21\u677F",
  settingsCaptionTemplateDesc: "\u7C98\u8D34\u3001\u62D6\u5165\u56FE\u7247\u65F6\u81EA\u52A8\u5199\u4E0A\u9898\u6CE8\uFF0C\u53D8\u91CF\u548C\u6587\u4EF6\u540D\u6A21\u677F\u4E00\u6837\uFF0C\u5192\u53F7\u3001\u659C\u6760\u539F\u6837\u4FDD\u7559\uFF0C\u6BD4\u5982 {\u65E5\u671F:YYYY-MM-DD HH:mm} {\u8F93\u5165}\u3002{\u5E8F\u53F7} \u548C\u6587\u4EF6\u540D\u91CC\u7684\u4E00\u81F4\uFF0C\u6587\u4EF6\u540D\u6CA1\u6709 {\u5E8F\u53F7} \u65F6\u662F\u8FD9\u6B21\u7C98\u8D34\u7684\u7B2C\u51E0\u5F20\u3002\u4E24\u4E2A\u6A21\u677F\u90FD\u6709 {\u8F93\u5165} \u65F6\u53EA\u95EE\u4E00\u6B21\u3002\u8DDF\u5728\u5217\u8868\u7B26\u53F7\u300C- \u300D\u540E\u9762\u7684\u56FE\u7247\u3001\u8868\u683C\u91CC\u7684\u56FE\u7247\u4E0D\u5199\u9898\u6CE8\u3002",
  settingsCaptionTemplatePlaceholder: "\u7559\u7A7A\uFF1A\u4E0D\u5199\u9898\u6CE8",
  settingsConflict: "\u68C0\u6D4B\u4F1A\u51B2\u7A81\u7684\u56FE\u7247\u63D2\u4EF6",
  settingsConflictDesc: "\u542F\u52A8\u65F6\u53D1\u73B0\u4E5F\u5728\u5904\u7406\u7C98\u8D34\u56FE\u7247\u3001\u56FE\u7247\u6392\u7248\u7684\u63D2\u4EF6\uFF0C\u63D0\u793A\u4F60\u505C\u7528\u5B83\u4EEC\uFF0C\u6216\u8005\u628A\u7C98\u8D34\u4EA4\u7ED9\u5B83\u4EEC\u3002",
  conflictTitle: "gogoga Image\uFF1A\u53D1\u73B0\u4F1A\u51B2\u7A81\u7684\u56FE\u7247\u63D2\u4EF6",
  conflictPaste: "\u4E5F\u4F1A\u5904\u7406\u7C98\u8D34\u3001\u62D6\u5165\u7684\u56FE\u7247\uFF08\u4E24\u8FB9\u90FD\u4F1A\u6539\u540D\uFF0C\u6700\u540E\u7684\u540D\u5B57\u3001\u4F4D\u7F6E\u4E0D\u4E00\u5B9A\u6309\u4F60\u60F3\u7684\u89C4\u5219\uFF09",
  conflictLayout: "\u4E5F\u4F1A\u6539\u56FE\u7247\u7684\u663E\u793A\u3001\u6392\u7248\u6216\u70B9\u51FB\uFF08\u548C\u56FE\u7247\u5757\u7684\u9009\u4E2D\u3001\u5DE5\u5177\u6761\u6253\u67B6\uFF09",
  conflictAdvice: "\u5EFA\u8BAE\u505C\u7528\u6539\u56FE\u7247\u663E\u793A\u7684\u63D2\u4EF6\uFF0C\u514D\u5F97\u4E24\u8FB9\u6253\u67B6\u3002",
  conflictPasteAdvice: "\u7C98\u8D34\u7684\u56FE\u7247\u7559\u4E00\u8FB9\u7BA1\u5C31\u884C\uFF1A\u505C\u7528\u5B83\uFF1B\u6216\u8005\u7EE7\u7EED\u7528\u5B83\uFF0C\u5173\u6389\u672C\u63D2\u4EF6\u7684\u300C\u7C98\u8D34\u3001\u62D6\u5165\u56FE\u7247\u65F6\u6309\u6A21\u677F\u547D\u540D\u300D\uFF0C\u5BF9\u9F50\u3001\u5E76\u6392\u3001\u9898\u6CE8\u3001\u6807\u6CE8\u8FD9\u4E9B\u7167\u5E38\u7528\u3002",
  conflictKeepPaste: "\u7EE7\u7EED\u7528\u5B83\uFF0C\u5173\u6389\u7C98\u8D34\u547D\u540D",
  conflictKeepDone: "\u5DF2\u5173\u6389\u7C98\u8D34\u547D\u540D\uFF0C\u7C98\u8D34\u7684\u56FE\u7247\u4EA4\u7ED9\u53E6\u4E00\u4E2A\u63D2\u4EF6\u5904\u7406\u3002\u60F3\u6539\u56DE\u6765\uFF0C\u5728 gogoga Image \u8BBE\u7F6E\u91CC\u6253\u5F00\u300C\u7C98\u8D34\u3001\u62D6\u5165\u56FE\u7247\u65F6\u6309\u6A21\u677F\u547D\u540D\u300D\u3002",
  conflictKeepDoneBoth: "\u5DF2\u5173\u6389\u7C98\u8D34\u547D\u540D\u548C\u8F6C\u5B58\u7F51\u7EDC\u56FE\u7247\uFF0C\u7C98\u8D34\u7684\u56FE\u7247\u4EA4\u7ED9\u53E6\u4E00\u4E2A\u63D2\u4EF6\u5904\u7406\u3002\u60F3\u6539\u56DE\u6765\uFF0C\u5728 gogoga Image \u8BBE\u7F6E\u91CC\u6253\u5F00\u8FD9\u4E24\u9879\u3002",
  conflictHost: "\u4F1A\u628A\u7C98\u8D34\u7684\u56FE\u7247\u4F20\u5230\u56FE\u5E8A\uFF08\u672C\u63D2\u4EF6\u7684\u7C98\u8D34\u547D\u540D\u3001\u8F6C\u5B58\u7F51\u7EDC\u56FE\u7247\u4E5F\u5F00\u7740\u65F6\uFF0C\u540C\u4E00\u5F20\u56FE\u53EF\u80FD\u65E2\u4F20\u56FE\u5E8A\u53C8\u5B58\u4E00\u4EFD\u5728\u672C\u5730\uFF09",
  conflictHostAdvice: "\u8981\u7528\u56FE\u5E8A\uFF1A\u5173\u6389\u672C\u63D2\u4EF6\u7684\u300C\u7C98\u8D34\u3001\u62D6\u5165\u56FE\u7247\u65F6\u6309\u6A21\u677F\u547D\u540D\u300D\u548C\u300C\u7C98\u8D34\u65F6\u8F6C\u5B58\u7F51\u7EDC\u56FE\u7247\u300D\u5C31\u884C\uFF0C\u5BF9\u9F50\u3001\u5E76\u6392\u3001\u9898\u6CE8\u8FD9\u4E9B\u6392\u7248\u7167\u6837\u80FD\u7528\u5728\u56FE\u5E8A\u7684\u56FE\u7247\u4E0A\u3002\u4E0D\u7528\u56FE\u5E8A\u5C31\u505C\u7528\u5B83\u3002",
  conflictUseHost: "\u7528\u56FE\u5E8A\uFF0C\u5173\u6389\u8FD9\u4E24\u9879",
  conflictHostDone: "\u5DF2\u5173\u6389\u7C98\u8D34\u547D\u540D\u548C\u8F6C\u5B58\u7F51\u7EDC\u56FE\u7247\uFF0C\u7C98\u8D34\u7684\u56FE\u7247\u4EA4\u7ED9\u56FE\u5E8A\u63D2\u4EF6\u5904\u7406\u3002",
  conflictOpen: "\u6253\u5F00\u7B2C\u4E09\u65B9\u63D2\u4EF6\u8BBE\u7F6E",
  conflictIgnore: "\u4E0D\u518D\u63D0\u793A",
  conflictNone: "\u6CA1\u53D1\u73B0\u4F1A\u51B2\u7A81\u7684\u63D2\u4EF6\u3002",
  pasteFailed: "\u56FE\u7247\u6CA1\u80FD\u5B58\u4E0B\u6765\uFF1A",
  drawingFallback: "\u56FE\u7247\u5DF2\u6309 Excalidraw \u7684\u65B9\u5F0F\u5B58\u597D\uFF0C\u6CA1\u80FD\u6539\u540D\u3001\u8F6C\u683C\u5F0F\uFF1A",
  localizeNone: "\u8FD9\u7BC7\u7B14\u8BB0\u91CC\u6CA1\u6709\u7F51\u7EDC\u56FE\u7247",
  localizing: (n) => `\u6B63\u5728\u4E0B\u8F7D ${n} \u5F20\u7F51\u7EDC\u56FE\u7247\u2026`,
  localizeDone: (n) => `\u5DF2\u8F6C\u5B58 ${n} \u5F20\u7F51\u7EDC\u56FE\u7247`,
  localizeFailed: (n) => `${n} \u5F20\u7F51\u7EDC\u56FE\u7247\u6CA1\u4E0B\u8F7D\u4E0B\u6765\uFF0C\u4FDD\u7559\u4E86\u539F\u94FE\u63A5\uFF1A`,
  cmdLocalize: "\u8F6C\u5B58\u5F53\u524D\u7B14\u8BB0\u91CC\u7684\u7F51\u7EDC\u56FE\u7247",
  menuLocalize: "\u8F6C\u5B58\u7F51\u7EDC\u56FE\u7247\u5230\u672C\u5730",
  menuBatchNote: "\u6279\u91CF\u5904\u7406\u672C\u7BC7\u56FE\u7247\uFF08\u6539\u540D\u3001\u8F6C\u683C\u5F0F\uFF09",
  cmdCleanup: "\u6E05\u7406\u672A\u5F15\u7528\u7684\u56FE\u7247",
  cleanupTitle: "\u6E05\u7406\u672A\u5F15\u7528\u7684\u56FE\u7247",
  cleanupScanning: "\u6B63\u5728\u67E5\u627E\u2026",
  cleanupNone: "\u6CA1\u6709\u672A\u5F15\u7528\u7684\u56FE\u7247\u3002",
  cleanupFound: (n, size) => `${n} \u5F20\u56FE\u7247\u6CA1\u6709\u88AB\u4EFB\u4F55\u7B14\u8BB0\u3001\u767D\u677F\u5F15\u7528\uFF0C\u5171 ${size}`,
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
  settingsWhatsNew: "\u66F4\u65B0\u540E\u663E\u793A\u66F4\u65B0\u5185\u5BB9",
  settingsWhatsNewDesc: "\u63D2\u4EF6\u66F4\u65B0\u540E\uFF0C\u53F3\u4E0B\u89D2\u63D0\u793A\u4E00\u4E0B\u66F4\u65B0\u5230\u4E86\u54EA\u4E2A\u7248\u672C\uFF0C\u5E26\u300C\u67E5\u770B\u66F4\u65B0\u5185\u5BB9\u300D\u6309\u94AE\uFF0C\u70B9\u4E86\u624D\u6253\u5F00\uFF0C\u4E0D\u6253\u65AD\u624B\u4E0A\u7684\u4E8B\u3002\u547D\u4EE4\u9762\u677F\u91CC\u7684\u300C\u67E5\u770B\u66F4\u65B0\u5185\u5BB9\u300D\u968F\u65F6\u80FD\u770B\u3002",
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
  settingsCompress: "\u4FDD\u5B58\u65F6\u8F6C\u6362\u683C\u5F0F",
  settingsCompressDesc: "\u7C98\u8D34\u3001\u62D6\u5165\u7684 PNG\u3001BMP \u622A\u56FE\u8F6C\u6210 JPEG\u3001WebP \u6216 PNG\uFF0C\u4F53\u79EF\u4E00\u822C\u5C0F\u5F88\u591A\uFF1B\u8F6C\u5B8C\u66F4\u5927\u5C31\u4FDD\u7559\u539F\u56FE\u3002HEIC\uFF08iPhone \u7167\u7247\uFF09\u3001TIFF \u4E00\u5F8B\u8F6C\u6210\u80FD\u663E\u793A\u7684\u683C\u5F0F\u3002JPEG \u6CA1\u6709\u900F\u660E\uFF0C\u900F\u660E\u5904\u57AB\u767D\u5E95\u3002",
  compressOff: "\u4E0D\u8F6C\u6362",
  compressJpeg: "\u8F6C JPEG",
  compressWebp: "\u8F6C WebP",
  settingsQuality: "\u8D28\u91CF",
  settingsThumbs: "\u5927\u56FE\u5148\u663E\u793A\u7F29\u7565\u56FE",
  settingsThumbsDesc: "\u5B9E\u65F6\u9884\u89C8\u91CC\u79BB\u5C4F\u5E55\u8FDC\u7684\u5927\u56FE\u5148\u7528\u7F29\u7565\u56FE\uFF0C\u6EDA\u5230\u9644\u8FD1\u518D\u6362\u539F\u56FE\uFF0C\u957F\u6587\u6863\u4E0D\u5361\u3002\u7F29\u7565\u56FE\u5B58\u5728\u63D2\u4EF6\u81EA\u5DF1\u7684\u7F13\u5B58\u76EE\u5F55\uFF0C\u4E0D\u8FDB\u7B14\u8BB0\u548C\u9644\u4EF6\u5939\u3002",
  thumbsClear: (n) => `\u6E05\u7A7A\u7F13\u5B58\uFF08${n}\uFF09`,
  thumbsCleared: (n) => `\u5DF2\u6E05\u6389 ${n} \u5F20\u7F29\u7565\u56FE`,
  settingsCleanup: "\u6E05\u7406\u672A\u5F15\u7528\u7684\u56FE\u7247",
  settingsCleanupDesc: "\u5728\u56FE\u7247\u5E93\u91CC\u5217\u51FA\u6CA1\u88AB\u4EFB\u4F55\u7B14\u8BB0\u3001\u767D\u677F\u5F15\u7528\u7684\u56FE\u7247\uFF0C\u6311\u597D\u4E86\u79FB\u5230\u56DE\u6536\u7AD9\u3002",
  cleanupOpen: "\u67E5\u627E",
  compressPng: "\u8F6C PNG",
  settingsQualityDesc: "JPEG\u3001WebP \u7528\u300292 \u51E0\u4E4E\u770B\u4E0D\u51FA\u5DEE\u522B\uFF0C80 \u5DE6\u53F3\u66F4\u5C0F\u3002",
  settingsLossy: "JPG\u3001WebP \u4E5F\u91CD\u65B0\u538B\u7F29",
  settingsLossyDesc: "\u9ED8\u8BA4\u53EA\u8F6C\u622A\u56FE\u8FD9\u7C7B\u65E0\u635F\u56FE\uFF08\u7167\u7247\u518D\u538B\u4E00\u904D\u4F1A\u66F4\u7CCA\uFF09\u3002\u6253\u5F00\u540E\u7167\u7247\u4E5F\u6309\u4E0A\u9762\u7684\u683C\u5F0F\u548C\u8D28\u91CF\u91CD\u65B0\u538B\u7F29\u3002",
  settingsPasteWidth: "\u7C98\u8D34\u540E\u7684\u663E\u793A\u5BBD\u5EA6",
  settingsPasteWidthDesc: "\u7C98\u8D34\u3001\u62D6\u5165\u7684\u56FE\u5728\u7B14\u8BB0\u91CC\u663E\u793A\u6210\u591A\u5BBD\uFF08\u50CF\u7D20\uFF0C\u5199\u6210 |\u5BBD\u5EA6\uFF0C\u539F\u56FE\u4E0D\u53D8\uFF09\u3002\u6BD4\u8FD9\u4E2A\u7A84\u7684\u56FE\u6309\u539F\u5C3A\u5BF8\uFF0C\u4E0D\u653E\u5927\u3002\u7559\u7A7A\u90FD\u6309\u539F\u5C3A\u5BF8\u663E\u793A\u3002",
  settingsPasteWidthPlaceholder: "\u4E0D\u8BBE",
  settingsPasteRow: "\u4E00\u6B21\u7C98\u8D34\u51E0\u5F20\u65F6\u6392\u6210\u5E76\u6392",
  settingsPasteRowDesc: "\u4E00\u6B21\u7C98\u8D34\u3001\u62D6\u5165\u4E24\u5F20\u4EE5\u4E0A\u65F6\u5E76\u6392\u653E\uFF08\u8D85\u8FC7 4 \u5F20\u6392\u6210\u4E00\u5757\u591A\u884C\u62FC\u56FE\uFF09\uFF0C\u4E0D\u7528\u4E00\u5F20\u5F20\u62D6\u5230\u4E00\u8D77\uFF1B\u521A\u7C98\u5B8C\u4E00\u5F20\u3001\u5149\u6807\u8FD8\u5728\u56FE\u7247\u4E0B\u9762\u65F6\uFF0C\u63A5\u7740\u7C98\u7684\u4E5F\u5E76\u8FDB\u53BB\u3002\u5173\u6389\u5C31\u6BCF\u5F20\u4E00\u884C\u3002",
  settingsLimit: "\u7F29\u5C0F\u539F\u56FE",
  settingsLimitDesc: "\u8D85\u8FC7\u8FD9\u4E2A\u5C3A\u5BF8\u7684\u56FE\u4FDD\u5B58\u65F6\u7F29\u5C0F\uFF08\u53EA\u7F29\u4E0D\u653E\uFF09\u3002\u624B\u673A\u7167\u7247\u30014K \u622A\u56FE\u5B58\u4E0B\u6765\u80FD\u5C0F\u5F88\u591A\u3002",
  limitOff: "\u4E0D\u7F29\u5C0F",
  limitLong: "\u957F\u8FB9\u4E0D\u8D85\u8FC7",
  limitWidth: "\u5BBD\u4E0D\u8D85\u8FC7",
  limitHeight: "\u9AD8\u4E0D\u8D85\u8FC7",
  settingsLimitPx: "\u50CF\u7D20",
  settingsFolder: "\u4FDD\u5B58\u4F4D\u7F6E",
  settingsFolderDesc: "\u53EF\u7528 {\u7B14\u8BB0\u540D} {\u7B14\u8BB0\u6587\u4EF6\u5939} {\u65E5\u671F} {\u5E74} {\u6708} {\u65E5}\uFF08{\u7B14\u8BB0\u540D:20} \u53EA\u53D6\u524D 20 \u4E2A\u5B57\uFF0C{\u65E5\u671F:YYYY-MM} \u81EA\u5B9A\u4E49\u65E5\u671F\u683C\u5F0F\uFF09\uFF1B\u4EE5 ./ \u5F00\u5934\u8868\u793A\u76F8\u5BF9\u7B14\u8BB0\u6240\u5728\u6587\u4EF6\u5939\uFF0C\u4F8B\u5982 ./assets/{\u7B14\u8BB0\u540D}\u3002\u7559\u7A7A\u5C31\u7528 Obsidian \u7684\u9644\u4EF6\u4F4D\u7F6E\uFF08\u8BBE\u7F6E \u2192 \u6587\u4EF6\u4E0E\u94FE\u63A5\uFF09\u3002",
  settingsFolderPlaceholder: "\u7559\u7A7A\uFF1A\u8DDF\u7740 Obsidian \u7684\u9644\u4EF6\u4F4D\u7F6E",
  heicUnsupported: "\u8FD9\u53F0\u8BBE\u5907\u8BFB\u4E0D\u51FA HEIC \u56FE\u7247",
  loading: "\u6B63\u5728\u8BFB\u53D6\u2026",
  processing: "\u5904\u7406\u4E2D\u2026",
  ok: "\u786E\u5B9A",
  copyBase64: "\u590D\u5236\u4E3A Base64",
  copyImageLink: "\u590D\u5236\u56FE\u7247\u94FE\u63A5",
  downloadImage: "\u4E0B\u8F7D\u5230\u672C\u5730",
  downloaded: "\u5DF2\u4E0B\u8F7D\u5230\u5E93\u91CC\uFF0C\u94FE\u63A5\u6362\u6210\u4E86\u672C\u5730\u56FE\u7247",
  invertDark: "\u6DF1\u8272\u4E3B\u9898\u4E0B\u53CD\u8272",
  resizeTitle: "\u8C03\u6574\u539F\u56FE\u5C3A\u5BF8",
  resizeSize: "\u65B0\u5C3A\u5BF8\uFF08\u50CF\u7D20\uFF09",
  resizePercent: "\u6309\u6BD4\u4F8B",
  resizeOriginal: (w, h) => `\u539F\u56FE ${w} \xD7 ${h}\u3002\u53EA\u80FD\u7F29\u5C0F\uFF0C\u6587\u4EF6\u53D8\u5C0F\u3002\u7B14\u8BB0\u91CC\u5199\u7684\u663E\u793A\u5BBD\u5EA6\u4E0D\u53D8\uFF1B\u5728\u7F16\u8F91\u89C6\u56FE\u91CC\u7F29\u5230\u6BD4\u5B83\u8FD8\u5C0F\u65F6\uFF0C\u4F1A\u53BB\u6389\u94FE\u63A5\u91CC\u7684\u5BBD\u5EA6\uFF0C\u6309\u65B0\u5C3A\u5BF8\u663E\u793A\uFF08\u4E0D\u4F1A\u88AB\u653E\u5927\u53D1\u7CCA\uFF09\u3002`,
  perspective: "\u900F\u89C6\u6821\u6B63",
  perspectiveHint: "\u62D6\u56DB\u4E2A\u89D2\u5BF9\u51C6\u8981\u62C9\u6B63\u7684\u90A3\u5757\uFF08\u5E7B\u706F\u7247\u3001\u767D\u677F\u3001\u7EB8\uFF09\uFF0C\u4FDD\u5B58\u540E\u62C9\u6210\u6B63\u7684\u77E9\u5F62\u3002",
  perspectiveInvalid: "\u56DB\u4E2A\u70B9\u8981\u56F4\u6210\u4E00\u4E2A\u51F8\u56DB\u8FB9\u5F62",
  batchOpen: "\u6279\u91CF\u5904\u7406\u2026",
  batchTitle: "\u6279\u91CF\u5904\u7406\u56FE\u7247",
  batchScope: "\u5904\u7406\u54EA\u4E9B\u56FE",
  batchScopeNote: (name) => `\u5F53\u524D\u7B14\u8BB0\u300C${name}\u300D\u91CC\u7684`,
  batchScopeFolder: "\u67D0\u4E2A\u6587\u4EF6\u5939\u91CC\u7684",
  batchScopeVault: "\u5168\u5E93",
  batchScopeFiles: (n) => `\u56FE\u7247\u5E93\u91CC\u9009\u4E2D\u7684 ${n} \u5F20`,
  batchFolder: "\u6587\u4EF6\u5939",
  batchTarget: "\u8F6C\u6210",
  batchKeepFormat: "\u4E0D\u6362\u683C\u5F0F",
  batchHint: "\u6362\u4E86\u683C\u5F0F\u7684\u56FE\u6587\u4EF6\u540D\u540E\u7F00\u4F1A\u53D8\uFF0C\u7B14\u8BB0\u3001\u767D\u677F\u91CC\u7684\u94FE\u63A5\u8DDF\u7740\u6539\u3002\u539F\u56FE\u8FDB\u56DE\u6536\u7AD9\u3002\u6807\u6CE8\u56FE\uFF08\u80FD\u63A5\u7740\u6539\u6807\u6CE8\u7684\uFF09\u3001GIF\u3001SVG \u4E0D\u5904\u7406\u3002",
  batchCount: (n) => `${n} \u5F20\u56FE`,
  batchGo: "\u5F00\u59CB",
  batchStop: "\u505C\u4E0B",
  batchProgress: (i, n) => `\u6B63\u5728\u5904\u7406 ${i} / ${n}\u2026`,
  batchNothing: "\u6CA1\u9009\u8981\u505A\u4EC0\u4E48\uFF1A\u6362\u683C\u5F0F\u3001\u7F29\u5C0F\u3001\u6539\u989C\u8272\u3001\u6539\u540D\u81F3\u5C11\u9009\u4E00\u4E2A",
  batchRecolor: "\u6539\u989C\u8272",
  batchRecolorOff: "\u4E0D\u6539",
  batchRename: "\u6539\u540D",
  batchRenameDesc: "\u6309\u6587\u4EF6\u540D\u6A21\u677F\u7ED9\u56FE\u6539\u540D\uFF0C\u7B14\u8BB0\u3001\u767D\u677F\u91CC\u7684\u94FE\u63A5\u8DDF\u7740\u6539\u3002{\u7B14\u8BB0\u540D} \u7528\u5F15\u7528\u8FD9\u5F20\u56FE\u7684\u7B14\u8BB0\uFF0C{\u65E5\u671F} {\u65F6\u95F4} \u7528\u56FE\u7247\u7684\u521B\u5EFA\u65F6\u95F4\u3002\u540D\u5B57\u5DF2\u7ECF\u7B26\u5408\u6A21\u677F\u7684\u4E0D\u6539\uFF1B\u6A21\u677F\u91CC\u6709 {\u7B14\u8BB0\u540D}\u3001\u4F46\u6CA1\u6709\u7B14\u8BB0\u7528\u5230\u7684\u56FE\u4E5F\u4E0D\u6539\u3002",
  batchRenamed: (n) => `\u6539\u540D ${n} \u5F20`,
  batchNameKept: (n) => `${n} \u5F20\u540D\u5B57\u5DF2\u7B26\u5408\u6A21\u677F\uFF08\u6216\u6CA1\u6709\u7B14\u8BB0\u7528\u5230\uFF09\uFF0C\u6CA1\u6539`,
  batchDupsFound: (n) => `${n} \u5F20\u548C\u540C\u6587\u4EF6\u5939\u91CC\u5DF2\u6709\u7684\u56FE\u7247\u5185\u5BB9\u5B8C\u5168\u76F8\u540C\uFF0C\u6CA1\u6539\u540D`,
  batchDupsTitle: "\u5408\u5E76\u91CD\u590D\u7684\u56FE\u7247",
  batchDupsDesc: (n) => `\u6709 ${n} \u5F20\u56FE\u7247\u548C\u540C\u4E00\u6587\u4EF6\u5939\u91CC\u5DF2\u6709\u7684\u56FE\u7247\u5185\u5BB9\u5B8C\u5168\u76F8\u540C\uFF08\u6309 md5 \u547D\u540D\u4F1A\u649E\u540D\uFF09\u3002\u5408\u5E76\u540E\uFF0C\u7B14\u8BB0\u548C\u767D\u677F\u91CC\u6307\u5411\u5B83\u4EEC\u7684\u94FE\u63A5\u6539\u6210\u6307\u5411\u5DF2\u6709\u7684\u90A3\u5F20\uFF0C\u91CD\u590D\u7684\u79FB\u8FDB\u56DE\u6536\u7AD9\uFF08\u6309 Obsidian \u7684\u5220\u9664\u8BBE\u7F6E\uFF0C\u53EF\u4EE5\u627E\u56DE\uFF09\u3002`,
  batchDupsOk: (n) => `\u5408\u5E76 ${n} \u5F20`,
  batchDupsMerged: (n, notes) => `\u5408\u5E76\u4E86 ${n} \u5F20\u91CD\u590D\u7684\u56FE\u7247\uFF0C\u6539\u4E86 ${notes} \u7BC7\u7B14\u8BB0\u6216\u767D\u677F\u91CC\u7684\u94FE\u63A5`,
  batchDone: (n, size) => `\u5904\u7406\u4E86 ${n} \u5F20\uFF0C\u7701\u4E0B ${size}`,
  pasteShrunk: (n, before, after, pct) => `${n > 1 ? `${n} \u5F20` : ""}\u56FE\u7247\u5DF2\u538B\u7F29\uFF1A${before} \u2192 ${after}\uFF08\u7701 ${pct}%\uFF09`,
  settingsPasteNotice: "\u538B\u7F29\u540E\u63D0\u793A\u7701\u4E86\u591A\u5C11",
  pasteKeptLossy: (n) => `${n > 1 ? `${n} \u5F20 ` : ""}JPG\u3001WebP \u6CA1\u8F6C\u683C\u5F0F\uFF1A\u7167\u7247\u518D\u538B\u4E00\u904D\u4F1A\u66F4\u7CCA\uFF0C\u9ED8\u8BA4\u4E0D\u8F6C\u3002\u8981\u8F6C\u5728\u8BBE\u7F6E\u91CC\u6253\u5F00\u300CJPG\u3001WebP \u4E5F\u91CD\u65B0\u538B\u7F29\u300D`,
  pasteKeptBigger: (n) => `${n > 1 ? `${n} \u5F20\u56FE` : "\u8FD9\u5F20\u56FE"}\u8F6C\u5B8C\u683C\u5F0F\u53CD\u800C\u66F4\u5927\uFF0C\u7559\u4E86\u539F\u56FE`,
  pasteKeptFailed: (n) => `${n > 1 ? `${n} \u5F20\u56FE` : "\u8FD9\u5F20\u56FE"}\u6CA1\u8F6C\u6210\u683C\u5F0F\uFF08\u8BFB\u53D6\u6216\u8F6C\u6362\u65F6\u51FA\u9519\uFF09\uFF0C\u7559\u4E86\u539F\u56FE`,
  followMoved: (n) => `\u7B14\u8BB0\u6539\u4E86\u540D\u5B57\u6216\u4F4D\u7F6E\uFF0C${n} \u4E2A\u9644\u4EF6\u8DDF\u7740\u6539\u4E86`,
  inputTitle: "\u7ED9\u56FE\u7247\u8D77\u4E2A\u540D\u5B57",
  inputTitleMany: (n) => `\u7ED9\u8FD9 ${n} \u5F20\u56FE\u7247\u8D77\u4E2A\u540D\u5B57`,
  inputPlaceholder: "\u6587\u4EF6\u540D\u91CC {\u8F93\u5165} \u7684\u90E8\u5206",
  inputPreview: (name) => `\u6587\u4EF6\u540D\uFF1A${name}`,
  inputCapTitle: "\u7ED9\u56FE\u7247\u5199\u9898\u6CE8",
  inputCapTitleMany: (n) => `\u7ED9\u8FD9 ${n} \u5F20\u56FE\u7247\u5199\u9898\u6CE8`,
  inputCapPlaceholder: "\u9898\u6CE8\u91CC {\u8F93\u5165} \u7684\u90E8\u5206",
  inputCapPreview: (cap) => `\u9898\u6CE8\uFF1A${cap || "\uFF08\u4E0D\u5199\uFF09"}`,
  inputBothTitle: "\u7ED9\u56FE\u7247\u8D77\u540D\u5B57\u3001\u5199\u9898\u6CE8",
  inputBothTitleMany: (n) => `\u7ED9\u8FD9 ${n} \u5F20\u56FE\u7247\u8D77\u540D\u5B57\u3001\u5199\u9898\u6CE8`,
  inputBothPlaceholder: "\u6587\u4EF6\u540D\u548C\u9898\u6CE8\u91CC {\u8F93\u5165} \u7684\u90E8\u5206",
  inputSkip: "\u8DF3\u8FC7",
  inputOk: "\u786E\u5B9A",
  settingsPasteNoticeDesc: "\u7C98\u8D34\u3001\u62D6\u5165\u7684\u56FE\u7247\u8F6C\u4E86\u683C\u5F0F\u6216\u7F29\u5C0F\u540E\uFF0C\u53F3\u4E0A\u89D2\u63D0\u793A\u524D\u540E\u5927\u5C0F\uFF0C\u6BD4\u5982\u300C1.2 MB \u2192 180 KB\uFF08\u7701 85%\uFF09\u300D\uFF1B\u8BBE\u4E86\u8F6C\u683C\u5F0F\u5374\u6CA1\u8F6C\u7684\uFF08JPG\u3001WebP \u9ED8\u8BA4\u4E0D\u8F6C\uFF0C\u8F6C\u5B8C\u66F4\u5927\u7559\u539F\u56FE\uFF09\u4E5F\u8BF4\u4E00\u58F0\u4E3A\u4EC0\u4E48\u3002\u4E00\u6B21\u51E0\u5F20\u5408\u6210\u4E00\u6761\u3002\u8BFB\u53D6\u6216\u8F6C\u6362\u51FA\u9519\u3001\u7559\u4E86\u539F\u56FE\u65F6\uFF0C\u5173\u6389\u8FD9\u91CC\u4E5F\u4F1A\u63D0\u793A\u3002",
  batchSkipped: (n) => `${n} \u5F20\u4E0D\u7528\u5904\u7406\uFF08\u5DF2\u7ECF\u591F\u5C0F\uFF0C\u6216\u662F\u6807\u6CE8\u56FE\uFF09`,
  batchFailed: (n) => `${n} \u5F20\u5904\u7406\u5931\u8D25\uFF1A`,
  cmdLibrary: "\u6253\u5F00\u56FE\u7247\u5E93",
  cmdNoteImages: "\u67E5\u770B\u672C\u7BC7\u7B14\u8BB0\u7684\u56FE\u7247",
  cmdBatch: "\u6279\u91CF\u5904\u7406\u56FE\u7247",
  cmdUniform: "\u7EDF\u4E00\u56FE\u7247\u5C3A\u5BF8\u548C\u5BF9\u9F50",
  menuUniform: "\u7EDF\u4E00\u672C\u7BC7\u56FE\u7247\u5C3A\u5BF8\u548C\u5BF9\u9F50",
  menuUniformSel: "\u7EDF\u4E00\u9009\u4E2D\u56FE\u7247\u7684\u5C3A\u5BF8\u548C\u5BF9\u9F50",
  uniformTitle: "\u7EDF\u4E00\u672C\u7BC7\u56FE\u7247\u7684\u5C3A\u5BF8\u548C\u5BF9\u9F50",
  uniformTitleSel: "\u7EDF\u4E00\u9009\u4E2D\u56FE\u7247\u7684\u5C3A\u5BF8\u548C\u5BF9\u9F50",
  uniformSize: "\u5C3A\u5BF8",
  uniformKeep: "\u4E0D\u6539",
  uniformWidth: "\u7B49\u5BBD",
  uniformHeight: "\u7B49\u9AD8",
  uniformWidthPx: "\u5BBD\u5EA6\uFF08\u50CF\u7D20\uFF09",
  uniformHeightPx: "\u9AD8\u5EA6\uFF08\u50CF\u7D20\uFF09",
  uniformAlign: "\u5BF9\u9F50",
  uniformApply: "\u5E94\u7528",
  uniformSep: "",
  uniformSummary: (total, changed) => `\u8303\u56F4\u91CC\u6709 ${total} \u5F20\u56FE\uFF0C\u4F1A\u6539\u52A8 ${changed} \u5F20\u3002`,
  uniformInRow: (n) => `\u5E76\u6392\u3001\u62FC\u56FE\u91CC\u7684 ${n} \u5F20\u672C\u6765\u5C31\u7B49\u9AD8\u94FA\u6EE1\uFF0C\u4E0D\u6539\u5BBD\u5EA6\u3002`,
  uniformKeptAlign: (n) => `\u6587\u5B57\u73AF\u7ED5\u3001\u5217\u8868\u91CC\u7684 ${n} \u5F20\u4E0D\u6539\u5BF9\u9F50\u3002`,
  uniformNoRatio: (n) => `${n} \u5F20\u8BFB\u4E0D\u5230\u539F\u59CB\u5C3A\u5BF8\uFF0C\u4E0D\u6539\u9AD8\u5EA6\u3002`,
  uniformDone: (n) => `\u5DF2\u6539\u52A8 ${n} \u5F20\u56FE\u7247\uFF08\u2318Z \u64A4\u56DE\uFF09`,
  cmdInsert: "\u4ECE\u56FE\u7247\u5E93\u63D2\u5165\u56FE\u7247",
  libraryTitle: "\u56FE\u7247\u5E93",
  libraryOpen: "\u6253\u5F00",
  settingsLibraryDesc: "\u5168\u5E93\u7684\u56FE\u4E00\u9875\u770B\u5B8C\uFF1A\u641C\u7D22\u3001\u7B5B\u9009\u3001\u6392\u5E8F\u5206\u7EC4\uFF0C\u770B\u88AB\u54EA\u4E9B\u7B14\u8BB0\u5F15\u7528\uFF0C\u6539\u540D\u3001\u632A\u6587\u4EF6\u5939\uFF08\u94FE\u63A5\u8DDF\u7740\u6539\uFF09\u3001\u6279\u91CF\u5904\u7406\u3001\u63D2\u5165\u5230\u7B14\u8BB0\u3002",
  librarySearch: "\u641C\u6587\u4EF6\u540D\u3001\u8DEF\u5F84",
  libraryAllFolders: "\u5168\u90E8\u6587\u4EF6\u5939",
  libraryThisNote: (name) => `\u672C\u7BC7\u7B14\u8BB0\uFF1A${name}`,
  libraryAll: "\u5168\u90E8",
  libraryUnused: "\u672A\u5F15\u7528",
  libraryUsed: "\u6709\u5F15\u7528",
  libraryIgnored: "\u5DF2\u5FFD\u7565",
  libraryIgnore: "\u6E05\u7406\u65F6\u5FFD\u7565",
  libraryUnignore: "\u53D6\u6D88\u5FFD\u7565",
  libraryIgnoredNoRefs: "\u6CA1\u6709\u88AB\u5F15\u7528\uFF08\u6E05\u7406\u65F6\u5DF2\u5FFD\u7565\uFF09",
  libraryIgnoredCount: (n, other) => `\u5DF2\u5FFD\u7565 ${n} ${other ? "\u4E2A" : "\u5F20"}`,
  libraryIgnoreDone: "\u6E05\u7406\u65F6\u5C06\u8DF3\u8FC7\u6240\u9009\u6587\u4EF6",
  libraryUnignoreDone: "\u5DF2\u53D6\u6D88\u5FFD\u7565",
  libraryUnusedMark: "\u672A\u5F15\u7528",
  sortNew: "\u6700\u8FD1\u4FEE\u6539",
  sortOld: "\u6700\u65E9\u4FEE\u6539",
  sortBig: "\u6700\u5927",
  sortSmall: "\u6700\u5C0F",
  sortName: "\u6587\u4EF6\u540D",
  sortRefs: "\u5F15\u7528\u6700\u591A",
  groupNone: "\u4E0D\u5206\u7EC4",
  groupFolder: "\u6309\u6587\u4EF6\u5939",
  groupMonth: "\u6309\u6708\u4EFD",
  groupType: "\u6309\u683C\u5F0F",
  libraryCount: (n, size) => `${n} \u5F20 \xB7 ${size}`,
  libraryPickHint: "\u70B9\u9009\u56FE\u7247\u770B\u8BE6\u60C5\uFF1B\u2318 / Ctrl \u70B9\u591A\u9009\uFF0CShift \u70B9\u8FDE\u9009\uFF0C\u2318A \u5168\u9009\u3002\u53CC\u51FB\u770B\u5927\u56FE\u3002",
  libraryPickHintTouch: "\u70B9\u4E00\u4E0B\u770B\u8BE6\u60C5\uFF0C\u957F\u6309\u8FDB\u5165\u591A\u9009\uFF0C\u70B9\u4E24\u4E0B\u770B\u5927\u56FE\u3002",
  librarySelected: (n, size) => `\u5DF2\u9009 ${n} \u5F20\uFF0C\u5171 ${size}`,
  libraryClear: "\u53D6\u6D88\u9009\u62E9",
  libraryInsert: "\u63D2\u5165\u5230\u7B14\u8BB0",
  libraryRename: "\u6539\u540D",
  libraryRenameMany: "\u6279\u91CF\u6539\u540D",
  libraryRenameDesc: "\u53EF\u7528 {\u539F\u540D} {\u5E8F\u53F7} {\u65E5\u671F}\uFF08\u6587\u4EF6\u4FEE\u6539\u65E5\u671F\uFF09\u3002\u6309\u70B9\u9009\u7684\u5148\u540E\u7F16\u53F7\uFF0C\u94FE\u63A5\u8DDF\u7740\u6539\u3002",
  libraryRenameDefault: "{\u539F\u540D}",
  libraryRenamed: (n) => `\u5DF2\u6539\u540D ${n} \u5F20`,
  libraryExists: "\u5DF2\u7ECF\u6709\u540C\u540D\u7684\u6587\u4EF6\u4E86",
  libraryMove: "\u79FB\u5230\u6587\u4EF6\u5939",
  libraryMoveDesc: "\u586B\u6587\u4EF6\u5939\u8DEF\u5F84\uFF0C\u6CA1\u6709\u5C31\u65B0\u5EFA\u3002\u7B14\u8BB0\u3001\u767D\u677F\u91CC\u7684\u94FE\u63A5\u8DDF\u7740\u6539\u3002",
  libraryMoved: (n, dir) => `\u5DF2\u628A ${n} \u5F20\u79FB\u5230 ${dir}`,
  libraryTrash: "\u79FB\u5230\u56DE\u6536\u7AD9",
  libraryDelete: "\u6C38\u4E45\u5220\u9664",
  libraryTrashConfirm: (n) => `\u628A ${n} \u5F20\u56FE\u79FB\u5230\u56DE\u6536\u7AD9\uFF1F`,
  libraryDeleteConfirm: (n) => `\u6C38\u4E45\u5220\u9664 ${n} \u5F20\u56FE\uFF1F`,
  libraryTrashUsed: (n) => `\u5176\u4E2D ${n} \u5F20\u8FD8\u88AB\u7B14\u8BB0\u5F15\u7528\uFF0C\u5220\u4E86\u90A3\u4E9B\u7B14\u8BB0\u91CC\u4F1A\u663E\u793A\u6210\u65AD\u6389\u7684\u94FE\u63A5\u3002`,
  libraryRefs: (n) => `\u88AB ${n} \u7BC7\u7B14\u8BB0\u5F15\u7528`,
  libraryNoRefs: "\u6CA1\u6709\u88AB\u5F15\u7528",
  libraryMentioned: "\u6CA1\u6709\u94FE\u63A5\uFF0C\u4F46\u6709\u7B14\u8BB0\u3001\u767D\u677F\u7684\u539F\u6587\u63D0\u5230\u4E86\u5B83\uFF08\u6E05\u7406\u65F6\u4F1A\u7559\u7740\uFF09",
  libraryLine: (n) => `\u7B2C ${n} \u884C`,
  libraryNoNote: "\u5148\u6253\u5F00\u4E00\u7BC7\u7B14\u8BB0",
  libraryUpload: "\u4E0A\u4F20\u56FE\u7247",
  libraryAdded: (n) => `\u5DF2\u6DFB\u52A0 ${n} \u5F20\u56FE\u7247`,
  libraryAddedSkipped: (n, skipped) => `\u5DF2\u6DFB\u52A0 ${n} \u5F20\u56FE\u7247\uFF08\u8DF3\u8FC7 ${skipped} \u4E2A\u4E0D\u652F\u6301\u7684\u6587\u4EF6\uFF09`,
  libraryUploadUnsupported: "\u6CA1\u6709\u652F\u6301\u7684\u56FE\u7247\u6587\u4EF6",
  kindImages: "\u56FE\u7247",
  kindOther: "\u5176\u4ED6\u9644\u4EF6",
  otherCount: (n, size) => `${n} \u4E2A \xB7 ${size}`,
  otherSelected: (n, size) => `\u5DF2\u9009 ${n} \u4E2A\uFF0C\u5171 ${size}`,
  otherPickHint: "\u70B9\u9009\u6587\u4EF6\u770B\u8BE6\u60C5\uFF1B\u2318 / Ctrl \u70B9\u591A\u9009\uFF0CShift \u70B9\u8FDE\u9009\uFF0C\u2318A \u5168\u9009\u3002\u53CC\u51FB\u6253\u5F00\u3002",
  otherPickHintTouch: "\u70B9\u4E00\u4E0B\u770B\u8BE6\u60C5\uFF0C\u957F\u6309\u8FDB\u5165\u591A\u9009\uFF0C\u70B9\u4E24\u4E0B\u6253\u5F00\u3002",
  otherNone: "\u6CA1\u6709\u672A\u5F15\u7528\u7684\u9644\u4EF6\u3002",
  otherFound: (n, size) => `${n} \u4E2A\u9644\u4EF6\u6CA1\u6709\u88AB\u4EFB\u4F55\u7B14\u8BB0\u3001\u767D\u677F\u5F15\u7528\uFF0C\u5171 ${size}`,
  otherTrashed: (n) => `\u5DF2\u628A ${n} \u4E2A\u9644\u4EF6\u79FB\u5230\u56DE\u6536\u7AD9`,
  otherDeleted: (n) => `\u5DF2\u5220\u9664 ${n} \u4E2A\u9644\u4EF6`,
  otherTrashConfirm: (n) => `\u628A ${n} \u4E2A\u9644\u4EF6\u79FB\u5230\u56DE\u6536\u7AD9\uFF1F`,
  otherDeleteConfirm: (n) => `\u6C38\u4E45\u5220\u9664 ${n} \u4E2A\u9644\u4EF6\uFF1F`,
  otherTrashUsed: (n) => `\u5176\u4E2D ${n} \u4E2A\u8FD8\u88AB\u7B14\u8BB0\u5F15\u7528\uFF0C\u5220\u4E86\u90A3\u4E9B\u7B14\u8BB0\u91CC\u4F1A\u663E\u793A\u6210\u65AD\u6389\u7684\u94FE\u63A5\u3002`,
  otherRenamed: (n) => `\u5DF2\u6539\u540D ${n} \u4E2A`,
  otherMoved: (n, dir) => `\u5DF2\u628A ${n} \u4E2A\u79FB\u5230 ${dir}`,
  insertTitle: "\u63D2\u5165\u56FE\u7247",
  insertAlign: "\u5BF9\u9F50",
  insertWrap: "\u6587\u5B57\u73AF\u7ED5",
  insertCapPlaceholder: "\u53EF\u4E0D\u5199",
  insertHint: (n) => `\u70B9\u9009\u591A\u5F20\u4F1A\u5E76\u6392\uFF08\u4E00\u884C\u6700\u591A ${n} \u5F20\uFF0C\u66F4\u591A\u7684\u6392\u6210\u591A\u884C\u62FC\u56FE\uFF09\uFF0C\u6309\u70B9\u7684\u5148\u540E\u6392\u3002`,
  insertGo: "\u63D2\u5165",
  insertGoN: (n) => `\u63D2\u5165 ${n} \u5F20`
};
var en = {
  alignLeft: "Align left",
  alignCenter: "Center",
  alignRight: "Align right",
  wrapLeft: "Wrap text: image on the left",
  wrapRight: "Wrap text: image on the right",
  caption: "Caption",
  captionPlaceholder: "Type a caption, Enter to save, Shift+Enter for a new line",
  captionCell: "Caption for this image",
  captionCellPlaceholder: (n) => `Caption for image ${n}, Enter to save, Shift+Enter for a new line`,
  captionRow: "Row caption",
  resetCols: "Reset column widths",
  more: "More",
  dragMove: "Drag",
  dragMoveHint: "Press and drag from here: drop beside another image to put them side by side, or between paragraphs to move it",
  videoGrip: "Click to select the video, press and drag to move it",
  removeVideo: "Remove video",
  copyImage: "Copy image",
  copyMarkdown: "Copy Markdown",
  copyGroupRef: "Copy link to the whole group",
  copyBlockRef: "Copy link to this image block",
  refCopied: "Link copied. Paste it into another note to show this group there, laid out the same way.",
  view: "View image",
  remove: "Remove image",
  deleteImage: "Delete image",
  resetSize: "Reset size",
  swapImage: "Swap file...",
  swapPlaceholder: "Choose an image to swap in",
  unwrap: "Don't wrap text",
  splitOut: "Take out of the row",
  gridPer: (n) => `Arrange as grid: ${n} per row`,
  gridOneRow: "Put in one row",
  mergeBelow: "Join with images below",
  mergeBelowRow: "Put side by side with images below",
  gridFull: "Up to 40 images in a grid",
  wrapParas: "Wrap length",
  wrapToHeading: "Until next heading",
  wrapN: (n) => `Only ${n} paragraph${n > 1 ? "s" : ""}`,
  closeImage: "Close",
  rotateView: "Rotate 90\xB0 (view only)",
  listNoLayout: "Images inside a list can't be aligned, wrapped or captioned (that needs a line under the image, which would break the list). Move the image out of the list to use them",
  rowFull: "Up to 4 images per row",
  copied: "Copied",
  copyFailed: "Copy failed",
  settingsLive: "Lay out images in Live Preview",
  settingsLiveDesc: "Turn off to show images the Obsidian way in Live Preview (layout still shows in Reading view).",
  settingsReading: "Show layout in Reading view and PDF export",
  settingsReadingDesc: "When on, clicking an image in Reading view opens it in View image (switch to the note's other images with the arrows), and right-click shows this plugin's menu. Turn off to get Obsidian's default images in Reading view.",
  settingsCaptionAlt: "Use alt text as caption",
  settingsCaptionAltDesc: "Image Captions compatible: the text in ![[img.png|a caption]] shows as a caption, and the Caption button on the toolbar edits that text.",
  settingsCenterDefault: "Center images by default",
  settingsCenterDefaultDesc: "Images on their own line that you haven't aligned are centered, in both editing and reading views. Images you set to left or right keep their alignment, and images in lists and quotes stay where they are. Your notes don't change: turn it off and they're left-aligned again.",
  settingsCaptionItalic: "Italic captions",
  settingsCaptionItalicDesc: "Show the caption text under images in italics.",
  settingsCaptionSize: "Caption size",
  settingsCaptionSizeDesc: "Size of the caption text under images, in Live Preview, Reading view and PDF export.",
  captionSizeSmall: "A size smaller than body text (default)",
  captionSizeNormal: "Same as body text",
  captionSizeLarge: "A size larger than body text",
  captionSizeXlarge: "Two sizes larger than body text",
  editImage: "Edit image (crop, rotate, flip)",
  annotate: "Annotate",
  ratioFree: "Free",
  cropWidth: "Crop width (px)",
  cropHeight: "Crop height (px)",
  ratioOrig: "Original",
  rotateLeft: "Rotate left 90\xB0",
  rotateRight: "Rotate right 90\xB0",
  invert: "Invert colors (black background to white)",
  grayscale: "Grayscale",
  flipH: "Flip horizontally",
  flipV: "Flip vertically",
  reset: "Reset",
  cancel: "Cancel",
  save: "Save",
  loadFailed: "Couldn't read this image",
  saveFailed: "Save failed; the original is unchanged",
  notEditable: "This format can't be edited; only PNG, JPG and WebP",
  toolSelect: "Select and move, hold Shift to select several",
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
  annotHint: "Annotations are saved as a new image and the original stays as it is; click Annotate on that image later to keep editing. Zoom with \u2318 / Ctrl + scroll or a pinch, hold Space and drag to move around.",
  zoomIn: "Zoom in",
  zoomOut: "Zoom out",
  zoomFit: "Fit to window",
  annotOrigMissing: "The original before annotation is missing; you can only draw on top of this image",
  annotSuffix: "annotated",
  toOrigin: "Revert to original",
  toOriginDesc: (orig, gone, permanent) => `This removes the annotations: every link to ${gone} goes back to ${orig}, and ${gone} is ${permanent ? "deleted permanently and can't be recovered (your Files and links setting)" : "moved to the trash"}.`,
  toOriginOk: "Revert",
  toOriginMissing: "Could not find the original of this image",
  toOriginDone: (orig) => `Reverted to ${orig}`,
  annotCleared: (gone, orig) => `All annotations removed: links point back to ${orig}, and ${gone} was moved to the trash`,
  settingsPaste: "Name pasted and dropped images with a template",
  settingsPasteDesc: "Each image goes on its own line. Where it's saved is set under \u201CSave location\u201D below.",
  settingsTemplate: "File name template",
  settingsTemplateDesc: "Use {note} {date} {time} {name} {seq} {random} {md5:8} (or the Chinese names). With {seq} the first free number from 01 is used; without it, -2 is added to duplicates. {random} is 6 random letters and digits; {random:8} sets the length. {note:20} and {name:20} keep only the first 20 characters, so long note names don't make long file names. {date:YYYYMMDDHHmmss} sets your own date and time format (moment style; {YYYYMMDDHHmmssSS} from other plugins works too). With {md5}, identical images are stored once: if the image with that name has the same content, it's reused. With {prompt}, you're asked for some text when pasting or dropping (once per paste) and it goes into the file name; leave it empty to drop that part.",
  settingsCaptionTemplate: "Caption template",
  settingsCaptionTemplateDesc: "Adds a caption to pasted and dropped images. Takes the same variables as the file name template, and colons and slashes stay as they are, e.g. {date:YYYY-MM-DD HH:mm} {prompt}. {seq} is the number in the file name, or the image's position in this paste if the file name has no {seq}. With {prompt} in both templates you're asked once. Images right after a list marker (- ) and images in tables get no caption.",
  settingsCaptionTemplatePlaceholder: "Empty: no caption",
  settingsConflict: "Detect conflicting image plugins",
  settingsConflictDesc: "At startup, list plugins that also handle pasted images or image layout, and suggest turning them off or leaving pasting to them.",
  conflictTitle: "gogoga Image: conflicting image plugins found",
  conflictPaste: "also handle pasted and dropped images (both rename them, so the final name and folder may not follow the rule you want)",
  conflictLayout: "also change how images display, lay out or react to clicks (fighting with image selection and the toolbar)",
  conflictAdvice: "We suggest turning off the plugins that change how images display, so the two don't fight.",
  conflictPasteAdvice: 'Let one side handle pasted images: turn the other plugin off, or keep it and turn off "Name pasted and dropped images with a template" here. Alignment, rows, captions and annotation keep working.',
  conflictKeepPaste: "Keep it, turn off paste naming",
  conflictKeepDone: 'Paste naming is off; pasted images are left to the other plugin. To go back, turn on "Name pasted and dropped images with a template" in gogoga Image settings.',
  conflictKeepDoneBoth: "Paste naming and web image download are off; pasted images are left to the other plugin. To go back, turn both on in gogoga Image settings.",
  conflictHost: "uploads pasted images to an image host (with this plugin's paste naming or remote-image download also on, one image may be both uploaded and saved locally)",
  conflictHostAdvice: 'To keep using the image host, turn off "Name pasted and dropped images with a template" and "Download web images when pasting" here; alignment, rows and captions still work on hosted images. Not using the host? Turn that plugin off.',
  conflictUseHost: "Use the image host, turn these off",
  conflictHostDone: "Paste naming and remote-image download are off; pasted images are left to the image host plugin.",
  conflictOpen: "Open community plugins",
  conflictIgnore: "Don't show again",
  conflictNone: "No conflicting plugins found.",
  pasteFailed: "Couldn't save the image: ",
  drawingFallback: "Image saved the Excalidraw way; couldn't rename or convert it: ",
  localizeNone: "No web images in this note",
  localizing: (n) => `Downloading ${n} web images\u2026`,
  localizeDone: (n) => `Saved ${n} web images locally`,
  localizeFailed: (n) => `${n} web image${n > 1 ? "s" : ""} couldn't be downloaded; the original links are kept:`,
  cmdLocalize: "Download web images in this note",
  menuLocalize: "Download web images",
  menuBatchNote: "Batch process images in this note (rename, convert)",
  cmdCleanup: "Clean up unused images",
  cleanupTitle: "Clean up unused images",
  cleanupScanning: "Looking\u2026",
  cleanupNone: "No unused images.",
  cleanupFound: (n, size) => `${n} image${n > 1 ? "s are" : " is"} not used by any note or canvas, ${size} in total`,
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
  settingsWhatsNew: "Show what's new after updating",
  settingsWhatsNewDesc: `After the plugin updates, a notice in the bottom right says which version it is now, with a button to see what changed. It won't interrupt you. You can also run "Show what's new" from the command palette at any time.`,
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
  settingsCompress: "Convert format when saving",
  settingsCompressDesc: "Pasted and dropped PNG and BMP screenshots become JPEG, WebP or PNG, usually much smaller; if the result is larger, the original is kept. HEIC (iPhone photos) and TIFF are always converted to a format that displays. JPEG has no transparency, so transparent areas become white.",
  compressOff: "Don't convert",
  compressJpeg: "To JPEG",
  compressWebp: "To WebP",
  settingsQuality: "Quality",
  settingsThumbs: "Show thumbnails for large images first",
  settingsThumbsDesc: "In Live Preview, large images far from the screen use a thumbnail and switch to the original as you scroll near, so long notes stay smooth. Thumbnails live in the plugin's own cache folder, never in your notes or attachments.",
  thumbsClear: (n) => `Clear cache (${n})`,
  thumbsCleared: (n) => `Cleared ${n} thumbnail${n > 1 ? "s" : ""}`,
  settingsCleanup: "Clean up unused images",
  settingsCleanupDesc: "Show images not used by any note or canvas in the image library, then move the ones you pick to the trash.",
  cleanupOpen: "Find",
  compressPng: "To PNG",
  settingsQualityDesc: "For JPEG and WebP. 92 is barely distinguishable; around 80 is smaller.",
  settingsLossy: "Recompress JPG and WebP too",
  settingsLossyDesc: "By default only lossless images like screenshots are converted (compressing photos again makes them blurrier). Turn on to recompress photos with the format and quality above too.",
  settingsPasteWidth: "Display width of pasted images",
  settingsPasteWidthDesc: "How wide pasted and dropped images show in the note (pixels, written as |width; the file is unchanged). Narrower images keep their own size. Leave empty for full size.",
  settingsPasteWidthPlaceholder: "Not set",
  settingsPasteRow: "Put several pasted images side by side",
  settingsPasteRowDesc: "When you paste or drop two or more images at once, they go side by side (more than 4 become one multi-row grid) instead of one per line. Images pasted right after an image, with the cursor still below it, join it too.",
  settingsLimit: "Shrink large images",
  settingsLimitDesc: "Images larger than this are scaled down when saved (never up). Phone photos and 4K screenshots get much smaller.",
  limitOff: "Don't shrink",
  limitLong: "Long side at most",
  limitWidth: "Width at most",
  limitHeight: "Height at most",
  settingsLimitPx: "Pixels",
  settingsFolder: "Save location",
  settingsFolderDesc: "Use {note} {notefolder} {date} {year} {month} {day} (or the Chinese names; {note:20} keeps the first 20 characters, {date:YYYY-MM} sets a date format); start with ./ for a folder relative to the note, e.g. ./assets/{note}. Leave empty to use Obsidian's attachment location (Settings \u2192 Files and links).",
  settingsFolderPlaceholder: "Empty: Obsidian's attachment location",
  heicUnsupported: "HEIC images can't be read on this device",
  loading: "Loading\u2026",
  processing: "Working\u2026",
  ok: "OK",
  copyBase64: "Copy as Base64",
  copyImageLink: "Copy image link",
  downloadImage: "Download to vault",
  downloaded: "Downloaded to the vault; the link now points to the local image",
  invertDark: "Invert colors in dark theme",
  resizeTitle: "Resize original",
  resizeSize: "New size (pixels)",
  resizePercent: "Scale",
  resizeOriginal: (w, h) => `Original ${w} \xD7 ${h}. Shrink only; the file gets smaller. The display width in your note stays; in the editor, shrinking below it removes the width from the link so the image shows at its new size instead of being blown up and blurry.`,
  perspective: "Straighten perspective",
  perspectiveHint: "Drag the four corners onto the area to straighten (a slide, whiteboard, sheet of paper); saving turns it into an upright rectangle.",
  perspectiveInvalid: "The four points must form a convex shape",
  batchOpen: "Batch process\u2026",
  batchTitle: "Batch process images",
  batchScope: "Which images",
  batchScopeNote: (name) => `In the current note \u201C${name}\u201D`,
  batchScopeFolder: "In a folder",
  batchScopeVault: "Whole vault",
  batchScopeFiles: (n) => `${n} selected in the image library`,
  batchFolder: "Folder",
  batchTarget: "Convert to",
  batchKeepFormat: "Keep format",
  batchHint: "When the format changes, the file extension changes and links in notes and canvases are updated. Originals go to the trash. Annotated images (still editable), GIF and SVG are skipped.",
  batchCount: (n) => `${n} image${n === 1 ? "" : "s"}`,
  batchGo: "Start",
  batchStop: "Stop",
  batchProgress: (i, n) => `Processing ${i} / ${n}\u2026`,
  batchNothing: "Nothing to do: choose a format, a size limit, a color change or renaming",
  batchRecolor: "Colors",
  batchRecolorOff: "Keep",
  batchRename: "Rename",
  batchRenameDesc: "Rename images with the file name template; links in notes and canvases are updated. {note} is the note that uses the image, {date} {time} are when the image was created. Names that already fit the template are kept, and so are images no note uses when the template has {note}.",
  batchRenamed: (n) => `Renamed ${n}`,
  batchNameKept: (n) => `${n} kept their names (already fit the template, or no note uses them)`,
  batchDupsFound: (n) => `${n} ${n === 1 ? "is" : "are"} identical to an image already in the same folder, not renamed`,
  batchDupsTitle: "Merge duplicate images",
  batchDupsDesc: (n) => `${n} image${n === 1 ? " is" : "s are"} byte-for-byte identical to an image already in the same folder (with md5 naming they'd get the same name). Merging points links in notes and canvases to the existing image and moves the duplicates to the trash (per Obsidian's deletion setting, so you can get them back).`,
  batchDupsOk: (n) => `Merge ${n}`,
  batchDupsMerged: (n, notes) => `Merged ${n} duplicate image${n === 1 ? "" : "s"}, updated links in ${notes} note${notes === 1 ? "" : "s"} or canvas${notes === 1 ? "" : "es"}`,
  batchDone: (n, size) => `Processed ${n} image${n === 1 ? "" : "s"}, saved ${size}`,
  pasteShrunk: (n, before, after, pct) => `${n > 1 ? `${n} images` : "Image"} compressed: ${before} \u2192 ${after} (${pct}% smaller)`,
  settingsPasteNotice: "Show how much was saved",
  pasteKeptLossy: (n) => `${n > 1 ? `${n} JPG/WebP images were` : "JPG/WebP image was"} not converted: recompressing photos makes them blurrier, so it's off by default. Turn on "Recompress JPG and WebP too" in settings to convert them`,
  pasteKeptBigger: (n) => `${n > 1 ? `${n} images` : "The image"} would be bigger after converting, so the original was kept`,
  pasteKeptFailed: (n) => `${n > 1 ? `${n} images` : "The image"} couldn't be converted (reading or encoding failed), so the original was kept`,
  followMoved: (n) => `The note was renamed or moved; ${n} attachment${n > 1 ? "s" : ""} followed it`,
  inputTitle: "Name this image",
  inputTitleMany: (n) => `Name these ${n} images`,
  inputPlaceholder: "Text for {prompt} in the file name",
  inputPreview: (name) => `File name: ${name}`,
  inputCapTitle: "Caption this image",
  inputCapTitleMany: (n) => `Caption these ${n} images`,
  inputCapPlaceholder: "Text for {prompt} in the caption",
  inputCapPreview: (cap) => `Caption: ${cap || "(none)"}`,
  inputBothTitle: "Name and caption this image",
  inputBothTitleMany: (n) => `Name and caption these ${n} images`,
  inputBothPlaceholder: "Text for {prompt} in the file name and caption",
  inputSkip: "Skip",
  inputOk: "OK",
  settingsPasteNoticeDesc: "After a pasted or dropped image is converted or downsized, show its size before and after, e.g. \u201C1.2 MB \u2192 180 KB (85% smaller)\u201D. When a format is set but an image was not converted (JPG and WebP are skipped by default, a bigger result keeps the original), say why. Several images at once share one notice. If an image can't be read or encoded and the original is kept, you're told even when this is off.",
  batchSkipped: (n) => `${n} didn't need it (already small, or annotated)`,
  batchFailed: (n) => `${n} failed:`,
  cmdLibrary: "Open image library",
  cmdNoteImages: "Show images in this note",
  cmdBatch: "Batch process images",
  cmdUniform: "Make image sizes and alignment uniform",
  menuUniform: "Make image sizes and alignment uniform in this note",
  menuUniformSel: "Make selected images uniform in size and alignment",
  uniformTitle: "Uniform image size and alignment in this note",
  uniformTitleSel: "Uniform size and alignment for selected images",
  uniformSize: "Size",
  uniformKeep: "Don't change",
  uniformWidth: "Same width",
  uniformHeight: "Same height",
  uniformWidthPx: "Width (px)",
  uniformHeightPx: "Height (px)",
  uniformAlign: "Alignment",
  uniformApply: "Apply",
  uniformSep: " ",
  uniformSummary: (total, changed) => `${total} image(s) in range, ${changed} will change.`,
  uniformInRow: (n) => `${n} image(s) side by side already share a height and fill the row; their width stays.`,
  uniformKeptAlign: (n) => `${n} wrapped or list image(s) keep their alignment.`,
  uniformNoRatio: (n) => `${n} image(s) have no readable size; their height stays.`,
  uniformDone: (n) => `Changed ${n} image(s) (undo with Cmd/Ctrl+Z)`,
  cmdInsert: "Insert image from library",
  libraryTitle: "Image library",
  libraryOpen: "Open",
  settingsLibraryDesc: "Every image in the vault on one page: search, filter, sort and group, see which notes use it, rename and move (links follow), batch process, insert into a note.",
  librarySearch: "Search name or path",
  libraryAllFolders: "All folders",
  libraryThisNote: (name) => `This note: ${name}`,
  libraryAll: "All",
  libraryUnused: "Unused",
  libraryUsed: "Used",
  libraryIgnored: "Ignored",
  libraryIgnore: "Ignore during cleanup",
  libraryUnignore: "Stop ignoring",
  libraryIgnoredNoRefs: "Not used (ignored during cleanup)",
  libraryIgnoredCount: (n) => `${n} ignored during cleanup`,
  libraryIgnoreDone: "Cleanup will skip the selected files",
  libraryUnignoreDone: "Removed from the ignore list",
  libraryUnusedMark: "Unused",
  sortNew: "Recently modified",
  sortOld: "Oldest modified",
  sortBig: "Largest",
  sortSmall: "Smallest",
  sortName: "Name",
  sortRefs: "Most used",
  groupNone: "No groups",
  groupFolder: "By folder",
  groupMonth: "By month",
  groupType: "By format",
  libraryCount: (n, size) => `${n} \xB7 ${size}`,
  libraryPickHint: "Click an image for details; \u2318/Ctrl-click to add, Shift-click for a range, \u2318A for all. Double-click to view.",
  libraryPickHintTouch: "Tap for details, long-press to select several, double-tap to view.",
  librarySelected: (n, size) => `${n} selected, ${size}`,
  libraryClear: "Clear selection",
  libraryInsert: "Insert into note",
  libraryRename: "Rename",
  libraryRenameMany: "Rename all",
  libraryRenameDesc: "Use {name} {seq} {date} (date modified). Numbered in the order you picked them; links follow.",
  libraryRenameDefault: "{name}",
  libraryRenamed: (n) => `Renamed ${n}`,
  libraryExists: "A file with that name already exists",
  libraryMove: "Move to folder",
  libraryMoveDesc: "Folder path; it's created if missing. Links in notes and canvases follow.",
  libraryMoved: (n, dir) => `Moved ${n} to ${dir}`,
  libraryTrash: "Move to trash",
  libraryDelete: "Delete permanently",
  libraryTrashConfirm: (n) => `Move ${n} image${n === 1 ? "" : "s"} to the trash?`,
  libraryDeleteConfirm: (n) => `Permanently delete ${n} image${n === 1 ? "" : "s"}?`,
  libraryTrashUsed: (n) => `${n} of them ${n === 1 ? "is" : "are"} still used in notes, which will show broken links.`,
  libraryRefs: (n) => `Used in ${n} note${n === 1 ? "" : "s"}`,
  libraryNoRefs: "Not used",
  libraryMentioned: "No links, but a note or canvas mentions it in its text (cleanup keeps it)",
  libraryLine: (n) => `line ${n}`,
  libraryNoNote: "Open a note first",
  libraryUpload: "Upload images",
  libraryAdded: (n) => `Added ${n} image${n === 1 ? "" : "s"}`,
  libraryAddedSkipped: (n, skipped) => `Added ${n} image${n === 1 ? "" : "s"} (skipped ${skipped} unsupported file${skipped === 1 ? "" : "s"})`,
  libraryUploadUnsupported: "No supported image files",
  kindImages: "Images",
  kindOther: "Other attachments",
  otherCount: (n, size) => `${n} \xB7 ${size}`,
  otherSelected: (n, size) => `${n} selected, ${size}`,
  otherPickHint: "Click a file for details; \u2318/Ctrl-click to add, Shift-click for a range, \u2318A for all. Double-click to open.",
  otherPickHintTouch: "Tap for details, long-press to select several, double-tap to open.",
  otherNone: "No unused attachments.",
  otherFound: (n, size) => `${n} attachment${n > 1 ? "s are" : " is"} not used by any note or canvas, ${size} in total`,
  otherTrashed: (n) => `Moved ${n} attachment${n > 1 ? "s" : ""} to the trash`,
  otherDeleted: (n) => `Deleted ${n} attachment${n > 1 ? "s" : ""}`,
  otherTrashConfirm: (n) => `Move ${n} attachment${n === 1 ? "" : "s"} to the trash?`,
  otherDeleteConfirm: (n) => `Permanently delete ${n} attachment${n === 1 ? "" : "s"}?`,
  otherTrashUsed: (n) => `${n} of them ${n === 1 ? "is" : "are"} still used in notes, which will show broken links.`,
  otherRenamed: (n) => `Renamed ${n}`,
  otherMoved: (n, dir) => `Moved ${n} to ${dir}`,
  insertTitle: "Insert images",
  insertAlign: "Align",
  insertWrap: "Wrap text",
  insertCapPlaceholder: "Optional",
  insertHint: (n) => `Pick several to place them side by side (up to ${n} per row; more become a multi-row grid), in the order you click.`,
  insertGo: "Insert",
  insertGoN: (n) => `Insert ${n}`
};
var t = (() => {
  try {
    return (0, import_obsidian2.getLanguage)().toLowerCase().startsWith("zh") ? zh2 : en;
  } catch {
    return zh2;
  }
})();

// src/obsidian/live-preview.ts
var import_state = require("@codemirror/state");
var import_commands = require("@codemirror/commands");
var import_view = require("@codemirror/view");
var import_obsidian5 = require("obsidian");

// src/core/blocks.ts
var META_PREFIX = "<!-- gogoga-image:";
var ROW_MAX = 4;
var MAX_GRID = 40;
function validRows(rows2, n) {
  return Array.isArray(rows2) && rows2.length >= 2 && rows2.every((r) => Number.isInteger(r) && r >= 1 && r <= ROW_MAX) && rows2.reduce((a, b) => a + b, 0) === n;
}
function chunkRows(n, per) {
  if (per) {
    const out = [];
    for (let left = n; left > 0; left -= per) out.push(Math.min(per, left));
    return out;
  }
  const k = Math.ceil(n / ROW_MAX);
  const base = Math.floor(n / k);
  return Array.from({ length: k }, (_v, i) => base + (i < n % k ? 1 : 0));
}
function rowsOf(meta, n) {
  if (validRows(meta.rows, n)) return [...meta.rows];
  return n > ROW_MAX ? chunkRows(n) : [n];
}
function rowOfImg(rows2, i) {
  let first = 0;
  for (let r = 0; r < rows2.length; r++) {
    if (i < first + rows2[r]) return { r, first };
    first += rows2[r];
  }
  return { r: rows2.length - 1, first: first - rows2[rows2.length - 1] };
}
var META_RE = /^<!-- gogoga-image:\s*(\{.*\})\s*-->\s*$/;
var IMG_EXT = /\.(png|jpe?g|gif|webp|svg|bmp|avif|tiff?)$/i;
var VIDEO_EXT = /\.(mp4|webm|ogv|mov|mkv)$/i;
var videos = true;
function setVideos(on) {
  videos = on;
}
function videosOn() {
  return videos;
}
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
function altCaption(text) {
  const v = text.replace(/[[\]]/g, "").replace(/\|/g, "/").replace(/\s+/g, " ").trim();
  if (SIZE_RE.test(v) || ALIGNS.includes(v.toLowerCase())) return null;
  return v;
}
function captionText(s) {
  return s.split(/\r?\n/).map((l) => l.trim()).join("\n").replace(/\n{3,}/g, "\n\n").trim();
}
var WIKI_RE = /^!\[\[([^\]|]+)((?:\|[^\]]*)?)\]\]$/;
var MD_RE = /^!\[([^\]]*)\]\((<[^>]+>|[^\s)]+)(\s+"[^"]*")?\)$/;
var LIST_RE = /^([ \t]*(?:[-*+]|\d{1,9}[.)])[ \t]+|#{1,6}[ \t]+)/;
function parseImgLine(text, line = 0) {
  const li = LIST_RE.exec(text);
  if (!li && /^\s/.test(text)) return null;
  const prefix = li ? li[1] : "";
  let t2 = text.slice(prefix.length).trimEnd();
  const id = prefix ? null : BID_RE.exec(t2);
  if (id) t2 = t2.slice(0, id.index);
  const img = parseLink(t2, text, line);
  if (img && prefix) img.prefix = prefix;
  if (img && id) img.bid = id[1];
  return img;
}
var BID_RE = /\s+\^([A-Za-z0-9-]+)$/;
function stripBid(raw) {
  return raw.replace(BID_RE, "");
}
function blockId(b) {
  return b.imgs.find((i) => i.bid)?.bid;
}
function placeBid(imgLines, bid) {
  const id = bid ?? imgLines.map((l) => BID_RE.exec(l)?.[1]).find((x) => x);
  const out = imgLines.map(stripBid);
  if (id && out.length) out[out.length - 1] += ` ^${id}`;
  return out;
}
function parseLink(t2, text, line) {
  const w = WIKI_RE.exec(t2);
  if (w) {
    const target2 = w[1].trim();
    const path = target2.split("#")[0];
    const video = VIDEO_EXT.test(path);
    if (video ? !videos : !IMG_EXT.test(path)) return null;
    const parts = w[2] ? w[2].slice(1).split("|") : [];
    return { line, raw: text, kind: "wiki", target: target2, ...readParams(parts), ...video ? { video } : {} };
  }
  const m = MD_RE.exec(t2);
  if (m) {
    let url = m[2];
    if (url.startsWith("<")) url = url.slice(1, -1);
    const bare = url.split(/[?#]/)[0];
    const video = VIDEO_EXT.test(decodeSafe(bare));
    if (video && !videos) return null;
    if (!video && !/^https?:\/\//i.test(url) && !IMG_EXT.test(decodeSafe(bare))) return null;
    const [first, ...rest] = m[1].split("|");
    const p = readParams(rest);
    return { line, raw: text, kind: "md", target: url, ...p, alt: [first, p.alt].filter((x) => x).join("|"), ...video ? { video } : {} };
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
  const row = num(r.row, 2, MAX_GRID);
  if (row !== void 0) out.row = Math.round(row);
  if (out.row && validRows(r.rows, out.row)) out.rows = r.rows;
  const w = num(r.w, 16, 9999);
  if (out.row && w !== void 0) out.w = Math.round(w);
  if (Array.isArray(r.cols) && r.cols.length >= 2 && r.cols.every((c) => num(c, 0.01, 1e3) !== void 0)) out.cols = r.cols;
  if (typeof r.cap === "string" && r.cap.trim()) out.cap = r.cap;
  if (Array.isArray(r.caps) && r.caps.length >= 2 && r.caps.every((c) => typeof c === "string") && r.caps.some((c) => c.trim())) out.caps = r.caps;
  if (r.inv === true || r.inv === 1) out.inv = true;
  return out;
}
function writeMeta(meta) {
  const o = {};
  if (meta.a) o.a = meta.a;
  if (meta.wrap) o.wrap = meta.wrap;
  if (meta.wrap && meta.n) o.n = meta.n;
  if (meta.row && meta.row >= 2) {
    o.row = meta.row;
    if (validRows(meta.rows, meta.row)) o.rows = meta.rows;
    if (meta.cols && meta.cols.length === meta.row) o.cols = meta.cols.map((c) => Math.round(c * 100) / 100);
    if (meta.w) o.w = Math.round(meta.w);
    if (meta.caps && meta.caps.length === meta.row && meta.caps.some((c) => c.trim())) o.caps = meta.caps.map((c) => c.trim());
  }
  if (meta.cap?.trim()) o.cap = meta.cap.trim();
  if (meta.inv) o.inv = 1;
  if (Object.keys(o).length === 0) return null;
  const json = JSON.stringify(o).replace(/--/g, "-\\u002d").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
  return `${META_PREFIX} ${json} -->`;
}
function skipMask(lines2) {
  const skip = new Array(lines2.length).fill(false);
  let i = 0;
  if (lines2[0]?.trim() === "---") {
    for (let j = 1; j < lines2.length; j++) {
      if (lines2[j].trim() === "---" || lines2[j].trim() === "...") {
        for (let k = 0; k <= j; k++) skip[k] = true;
        i = j + 1;
        break;
      }
    }
  }
  let fence = null;
  let math = false;
  for (; i < lines2.length; i++) {
    const t2 = lines2[i];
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
function findBlocks(lines2) {
  const skip = skipMask(lines2);
  const imgs = lines2.map((t2, i) => skip[i] ? null : parseImgLine(t2, i));
  const owned = new Array(lines2.length).fill(false);
  const blocks = [];
  for (let i = 0; i < lines2.length; i++) {
    if (skip[i] || !lines2[i].startsWith(META_PREFIX)) continue;
    const meta = parseMeta(lines2[i]);
    if (!meta) continue;
    const want = meta.row ?? 1;
    let s = i;
    while (s > 0 && i - s < want && imgs[s - 1] && !imgs[s - 1].prefix && !owned[s - 1]) s--;
    if (s === i) continue;
    const got = i - s;
    if (got < 2) {
      delete meta.row;
      delete meta.rows;
      delete meta.cols;
      delete meta.caps;
    } else {
      meta.row = got;
      if (meta.cols && meta.cols.length !== got) delete meta.cols;
      if (meta.caps && meta.caps.length !== got) delete meta.caps;
      if (!validRows(meta.rows, got)) {
        delete meta.rows;
        if (got > ROW_MAX) meta.rows = chunkRows(got);
      }
    }
    if (meta.row) {
      delete meta.wrap;
      delete meta.n;
    }
    for (let k = s; k < i; k++) owned[k] = true;
    blocks.push({ start: s, end: i, metaLine: i, imgs: imgs.slice(s, i), meta });
  }
  for (let i = 0; i < lines2.length; i++) {
    const img = imgs[i];
    if (!img || owned[i]) continue;
    if (img.prefix) {
      blocks.push({ start: i, end: i + 1, metaLine: null, imgs: [img], meta: {}, list: true });
      continue;
    }
    blocks.push({ start: i, end: i + 1, metaLine: null, imgs: [img], meta: img.align ? { a: img.align } : {} });
  }
  return blocks.sort((a, b) => a.start - b.start);
}
var WIKI_TOKEN = /^!\[\[[^\]\n]+\]\]/;
var MD_TOKEN = /^!\[[^\]\n]*\]\((?:<[^>\n]+>|[^\s)]+)(?:\s+"[^"\n]*")?\)/;
function splitInline(text) {
  if (/^\s/.test(text)) return null;
  const out = [];
  let s = text.trimEnd();
  while (s) {
    const m = WIKI_TOKEN.exec(s) ?? MD_TOKEN.exec(s);
    if (!m || !parseLink(m[0], m[0], 0)) return null;
    out.push(m[0]);
    s = s.slice(m[0].length).replace(/^[ \t]+/, "");
    if (out.length > 4) return null;
  }
  return out.length >= 2 ? out : null;
}
function looseBlanks(lines2, skip) {
  const drop = /* @__PURE__ */ new Set();
  for (let i = 0; i < lines2.length; i++) {
    if (skip[i] || !lines2[i].startsWith(META_PREFIX)) continue;
    const meta = parseMeta(lines2[i]);
    if (!meta) continue;
    const want = meta.row ?? 1;
    const blanks = [];
    let got = 0;
    let keep = 0;
    for (let j = i - 1; j >= 0 && got < want; j--) {
      if (skip[j]) break;
      if (lines2[j].trim() === "") {
        blanks.push(j);
        continue;
      }
      const img = parseImgLine(lines2[j], j);
      if (!img || img.prefix) break;
      got++;
      keep = blanks.length;
    }
    for (const b of blanks.slice(0, keep)) drop.add(b);
  }
  return drop;
}
function expandInline(lines2) {
  const skip = skipMask(lines2);
  const drop = looseBlanks(lines2, skip);
  const out = [];
  const map = [];
  lines2.forEach((t2, i) => {
    if (drop.has(i)) return;
    const parts = skip[i] ? null : splitInline(t2);
    if (!parts) {
      out.push(t2);
      map.push(i);
      return;
    }
    for (const p of [...parts, writeMeta({ row: parts.length })]) {
      out.push(p);
      map.push(i);
    }
  });
  return { lines: out, map };
}
function toExpanded(ex, real) {
  const k = ex.map.findIndex((r) => r >= real);
  if (k >= 0) return k;
  const last2 = ex.map.length ? ex.map[ex.map.length - 1] : -1;
  return ex.lines.length + (real - last2 - 1);
}
function toReal(ex, k) {
  if (k < ex.map.length) return ex.map[k];
  const last2 = ex.map.length ? ex.map[ex.map.length - 1] : -1;
  return last2 + 1 + (k - ex.map.length);
}
function collapseEdit(real, ex, after) {
  const B = ex.lines;
  const n = B.length;
  const m = after.length;
  let a = 0;
  while (a < n && a < m && B[a] === after[a]) a++;
  if (a === n && a === m) return real.slice();
  let b = 0;
  while (b < n - a && b < m - a && B[n - 1 - b] === after[m - 1 - b]) b++;
  let ca = a;
  let ce = n - b;
  if (ca < n) while (ca > 0 && ex.map[ca - 1] === ex.map[ca]) ca--;
  else ca = n;
  if (ce < ca) ce = ca;
  while (ce > ca && ce < n && ex.map[ce] === ex.map[ce - 1]) ce++;
  const rs = ca < n ? ex.map[ca] : real.length;
  const re = ce > ca ? ex.map[ce - 1] + 1 : rs;
  return [...real.slice(0, rs), ...after.slice(ca, m - (n - ce)), ...real.slice(re)];
}
function lastLine(b) {
  return b.metaLine ?? b.end - 1;
}
function renderImg(img) {
  const pre = img.prefix ?? "";
  const size = img.width !== void 0 ? String(img.width) + (img.height !== void 0 ? "x" + img.height : "") : "";
  if (img.kind === "wiki") {
    const parts = [img.alt, size].filter((x) => x);
    return `${pre}![[${img.target}${parts.map((p) => "|" + p).join("")}]]${bidOf(img)}`;
  }
  const m = MD_RE.exec(linkPart(img));
  const url = m ? m[2] : /[\s()]/.test(img.target) ? `<${img.target}>` : img.target;
  const title = m?.[3] ?? "";
  return `${pre}![${img.alt}${size ? "|" + size : ""}](${url}${title})${bidOf(img)}`;
}
function bidOf(img) {
  return img.bid ? ` ^${img.bid}` : "";
}
function linkPart(img) {
  const raw = img.prefix && img.raw.startsWith(img.prefix) ? img.raw.slice(img.prefix.length) : img.raw;
  return stripBid(raw.trimEnd());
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
  if (next2.row && next2.rows && !validRows(next2.rows, next2.row)) delete next2.rows;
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
    const lines3 = b.imgs.map((i) => relink.find((r) => r.line === i.line)?.text ?? i.raw);
    if (text !== null) lines3.push(text);
    return { from: b.start, to: b.end, lines: lines3 };
  }
  const lines2 = b.imgs.map((i) => relink.find((r) => r.line === i.line)?.text ?? i.raw);
  if (text !== null) lines2.push(text);
  return { from: b.start, to: b.metaLine + 1, lines: lines2 };
}
function applyEdits(lines2, edits2) {
  const sorted = [...edits2].sort((a, b) => b.from - a.from);
  const out = [...lines2];
  for (const e of sorted) out.splice(e.from, e.to - e.from, ...e.lines);
  return out;
}
var HEADING_RE = /^\s{0,3}#{1,6}(\s|$)/;
var HR_RE = /^\s{0,3}([-*_])(\s*\1){2,}\s*$/;
function isWrapBreak(t2) {
  return HEADING_RE.test(t2) || HR_RE.test(t2);
}
function wrapEnd(lines2, b, tail = false) {
  let i = lastLine(b) + 1;
  let paras = 0;
  let inPara = false;
  for (; i < lines2.length; i++) {
    const t2 = lines2[i];
    if (isWrapBreak(t2)) return i;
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
  const k = lines2.length - 1;
  if (tail && b.meta.n && paras >= b.meta.n && k > lastLine(b) + 1 && lines2[k].trim() === "" && lines2[k - 1].trim() === "") return k;
  return -1;
}
function wrapEnds(lines2, blocks, tail = false) {
  const out = /* @__PURE__ */ new Map();
  let scannedFrom = lines2.length;
  let nextBreak = -1;
  for (let idx = blocks.length - 1; idx >= 0; idx--) {
    const b = blocks[idx];
    if (!b.meta.wrap || b.list) continue;
    const start = lastLine(b) + 1;
    if (b.meta.n || start > scannedFrom) {
      out.set(b, wrapEnd(lines2, b, tail));
      continue;
    }
    let found = nextBreak;
    for (let i = start; i < scannedFrom; i++) {
      if (isWrapBreak(lines2[i])) {
        found = i;
        break;
      }
    }
    out.set(b, found);
    nextBreak = found;
    scannedFrom = start;
  }
  return out;
}
function belowWrap(lines2, b) {
  if (!b.meta.wrap || wrapEnd(lines2, b) >= 0) return null;
  let paras = 0;
  let inPara = false;
  for (let i = lastLine(b) + 1; i < lines2.length; i++) {
    if (lines2[i].trim() === "") inPara = false;
    else if (!inPara) {
      paras++;
      inPara = true;
    }
  }
  if (paras === 0) return null;
  const edit = editMeta(b, { n: paras });
  const out = edit ? applyEdits(lines2, [edit]) : [...lines2];
  while (out.length > 0 && out[out.length - 1].trim() === "") out.pop();
  out.push("", "");
  return { lines: out, line: out.length - 1 };
}
function retargetImg(img, newName) {
  if (img.kind === "wiki") {
    const [path, sub] = img.target.split("#");
    const i2 = path.lastIndexOf("/");
    const target2 = (i2 < 0 ? "" : path.slice(0, i2 + 1)) + newName + (sub !== void 0 ? "#" + sub : "");
    return renderImg({ ...img, target: target2 });
  }
  const m = MD_RE.exec(linkPart(img));
  if (!m) return img.raw;
  const angle = m[2].startsWith("<");
  const url = angle ? m[2].slice(1, -1) : m[2];
  const cut = url.search(/[?#]/);
  const bare = cut < 0 ? url : url.slice(0, cut);
  const tail = cut < 0 ? "" : url.slice(cut);
  const i = bare.lastIndexOf("/");
  const encode2 = !angle && (/%[0-9a-f]{2}/i.test(bare) || /[\s()<>]/.test(newName));
  const seg = encode2 ? encodeURIComponent(newName).replace(/%2F/gi, "/") : newName;
  const nu = bare.slice(0, i + 1) + seg + tail;
  const start = img.raw.indexOf("(" + m[2]) + 1;
  return img.raw.slice(0, start) + (angle ? `<${nu}>` : nu) + img.raw.slice(start + m[2].length);
}

// src/core/doc-layout.ts
var LIST_ITEM_RE = /^\s*([-*+]|\d{1,9}[.)])\s/;
var expandedCache = /* @__PURE__ */ new WeakMap();
var layoutCache = /* @__PURE__ */ new WeakMap();
function realLines(doc) {
  const out = [];
  for (const line of doc.iterLines()) out.push(line);
  return out;
}
function expanded(doc) {
  const videos2 = videosOn();
  const cached = expandedCache.get(doc);
  if (cached && cached.videos === videos2) return cached.ex;
  const ex = expandInline(realLines(doc));
  expandedCache.set(doc, { videos: videos2, ex });
  return ex;
}
function docLineFrom(doc, ex, k) {
  return doc.line(Math.min(doc.lines, toReal(ex, k) + 1));
}
function docLine(doc, k) {
  return docLineFrom(doc, expanded(doc), k);
}
function blockPositions(doc) {
  const ex = expanded(doc);
  return findBlocks(ex.lines).map((block) => ({
    block,
    from: doc.line(ex.map[block.start] + 1).from + (block.imgs[0].prefix?.length ?? 0),
    to: doc.line(ex.map[lastLine(block)] + 1).to
  }));
}
function wrapLayout(doc, blocks) {
  const cached = layoutCache.get(blocks);
  if (cached && cached.doc === doc) return cached;
  const ex = expanded(doc);
  const rawEnds = wrapEnds(
    ex.lines,
    blocks.map((b) => b.block),
    true
  );
  const ends = /* @__PURE__ */ new Map();
  const spacerSet = /* @__PURE__ */ new Set();
  for (const [block, end] of rawEnds) {
    if (end < 0) continue;
    const line = docLineFrom(doc, ex, end);
    ends.set(block, { from: line.from, number: line.number });
    spacerSet.add(line.from);
  }
  const wrapLiFroms = [];
  const wrapGapFroms = [];
  const listLines = [];
  let wrapLiCoveredTo = 0;
  let listScannedTo = 0;
  let listHeadingAt = 0;
  for (const b of blocks) {
    if (b.block.list) continue;
    const afterBlock = doc.lineAt(b.to).number + 1;
    if (b.block.meta.wrap) {
      const endLine = ends.get(b.block);
      const stop = endLine ? endLine.number - 1 : doc.lines;
      const liLimit = Math.min(stop, afterBlock + 299);
      for (let n = Math.max(afterBlock, wrapLiCoveredTo + 1); n <= liLimit; n++) {
        const l = doc.line(n);
        if (LIST_ITEM_RE.test(l.text)) wrapLiFroms.push(l.from);
      }
      if (liLimit >= afterBlock && liLimit > wrapLiCoveredTo) wrapLiCoveredTo = liLimit;
      const next2 = [];
      for (let n = afterBlock; n <= doc.lines; n++) {
        const l = doc.line(n);
        if (l.text.trim() !== "") {
          for (const from of next2) wrapGapFroms.push(from);
          break;
        }
        next2.push(l.from);
      }
    }
    const listLimit = Math.min(doc.lines, afterBlock + 299);
    if (afterBlock > listHeadingAt) {
      if (listHeadingAt > 0) listHeadingAt = 0;
      for (let n = Math.max(afterBlock, listScannedTo + 1); n <= listLimit; n++) {
        const line = doc.line(n);
        if (HEADING_RE.test(line.text)) {
          listHeadingAt = n;
          listScannedTo = n;
          break;
        }
        if (LIST_ITEM_RE.test(line.text)) listLines.push({ from: line.from, to: line.to });
        listScannedTo = n;
      }
    }
  }
  const layout = {
    doc,
    wrapEnds: ends,
    wrapSpacerFroms: Array.from(spacerSet),
    wrapLiFroms,
    wrapGapFroms,
    listLines
  };
  layoutCache.set(blocks, layout);
  return layout;
}

// src/core/ops.ts
var MAX_ROW = ROW_MAX;
function blockLines(lines2, b) {
  return lines2.slice(b.start, lastLine(b) + 1);
}
function emit(lines0, meta, bid) {
  const imgLines = placeBid(lines0, bid);
  const m = { ...meta };
  if (imgLines.length >= 2) {
    m.row = imgLines.length;
    if (m.rows) m.rows = m.rows.filter((r) => r > 0);
    if (!validRows(m.rows, imgLines.length)) {
      delete m.rows;
      if (imgLines.length > ROW_MAX) m.rows = chunkRows(imgLines.length);
    }
    if (m.cols && m.cols.length !== imgLines.length) delete m.cols;
    if (m.caps && (m.caps.length !== imgLines.length || !m.caps.some((c) => c.trim()))) delete m.caps;
    delete m.wrap;
    delete m.n;
  } else {
    const own = m.caps?.[0]?.trim();
    if (own) m.cap = m.cap?.trim() ? `${own} \xB7 ${m.cap.trim()}` : own;
    delete m.row;
    delete m.rows;
    delete m.cols;
    delete m.caps;
    delete m.w;
  }
  const text = writeMeta(m);
  return text === null ? imgLines : [...imgLines, text];
}
function capsOf(b) {
  if (b.imgs.length === 1) return [b.meta.cap ?? ""];
  return b.meta.caps && b.meta.caps.length === b.imgs.length ? [...b.meta.caps] : b.imgs.map(() => "");
}
function single(raw, cap) {
  const m = cap.trim() ? writeMeta({ cap: cap.trim() }) : null;
  return m ? [raw, m] : [raw];
}
function find(lines2, start) {
  const b = findBlocks(lines2).find((x) => x.start === start);
  if (!b) throw new Error(`no image block at line ${start}`);
  return b;
}
function replace(lines2, b, next2) {
  return [...lines2.slice(0, b.start), ...next2, ...lines2.slice(lastLine(b) + 1)];
}
function removeImg(lines2, start, idx) {
  const b = find(lines2, start);
  if (b.imgs.length <= 1) {
    let from = b.start;
    let to = lastLine(b) + 1;
    if (from > 0 && to < lines2.length && lines2[from - 1].trim() === "" && lines2[to].trim() === "") to++;
    else if (to === lines2.length && from > 0 && lines2[from - 1].trim() === "") from--;
    return [...lines2.slice(0, from), ...lines2.slice(to)];
  }
  const imgLines = b.imgs.map((i) => i.raw);
  imgLines.splice(idx, 1);
  const meta = { ...b.meta, rows: rowsLess(b, idx) };
  if (meta.cols) meta.cols = meta.cols.filter((_c, i) => i !== idx);
  if (meta.caps) meta.caps = meta.caps.filter((_c, i) => i !== idx);
  return replace(lines2, b, emit(imgLines, meta, blockId(b)));
}
function rowsLess(b, idx) {
  const rows2 = rowsOf(b.meta, b.imgs.length);
  rows2[rowOfImg(rows2, idx).r]--;
  return rows2.filter((r) => r > 0);
}
function joinRow(lines2, srcStart, srcIdx, dstStart, dstIdx, side) {
  const src = find(lines2, srcStart);
  const dst = find(lines2, dstStart);
  const moving = stripBid(src.imgs[srcIdx].raw);
  if (src === dst || src.start === dst.start) return moveInRow(lines2, srcStart, srcIdx, dstIdx, side);
  const rows2 = rowsOf(dst.meta, dst.imgs.length);
  const { r } = rowOfImg(rows2, dstIdx);
  if (rows2[r] >= MAX_ROW || dst.imgs.length >= MAX_GRID) return null;
  rows2[r]++;
  const imgLines = dst.imgs.map((i) => i.raw);
  const at = side === "before" ? dstIdx : dstIdx + 1;
  imgLines.splice(at, 0, moving);
  const caps = capsOf(dst);
  caps.splice(at, 0, capsOf(src)[srcIdx] ?? "");
  const meta = { ...dst.meta, caps, rows: rows2 };
  if (dst.imgs.length === 1) delete meta.cap;
  delete meta.cols;
  const dstNext = emit(imgLines, meta, blockId(dst));
  if (src.start > dst.start) {
    const afterSrc = removeImg(lines2, src.start, srcIdx);
    return replace(afterSrc, dst, dstNext);
  }
  const replaced = replace(lines2, dst, dstNext);
  return removeImg(replaced, src.start, srcIdx);
}
function moveInRow(lines2, start, from, to, side) {
  const b = find(lines2, start);
  const rows2 = rowsOf(b.meta, b.imgs.length);
  const rf = rowOfImg(rows2, from).r;
  const rt = rowOfImg(rows2, to).r;
  if (rf !== rt) {
    if (rows2[rt] >= MAX_ROW) return null;
    rows2[rf]--;
    rows2[rt]++;
  }
  const order = b.imgs.map((_i, k) => k);
  const [moved] = order.splice(from, 1);
  let at = order.indexOf(to);
  if (at < 0) at = order.length;
  order.splice(side === "before" ? at : at + 1, 0, moved);
  if (rf === rt && order.every((v, k) => v === k)) return null;
  const meta = { ...b.meta, rows: rows2 };
  if (meta.cols) meta.cols = rf === rt ? order.map((k) => b.meta.cols[k]) : void 0;
  if (meta.caps) meta.caps = order.map((k) => b.meta.caps[k] ?? "");
  return replace(lines2, b, emit(order.map((k) => b.imgs[k].raw), meta));
}
function splitOut(lines2, start, idx) {
  const b = find(lines2, start);
  if (b.imgs.length < 2) return null;
  const moving = stripBid(b.imgs[idx].raw);
  const imgLines = b.imgs.map((i) => i.raw);
  imgLines.splice(idx, 1);
  const meta = { ...b.meta, rows: rowsLess(b, idx) };
  if (meta.cols) meta.cols = meta.cols.filter((_c, i) => i !== idx);
  const own = capsOf(b)[idx];
  if (meta.caps) meta.caps = meta.caps.filter((_c, i) => i !== idx);
  const next2 = emit(imgLines, meta, blockId(b));
  return replace(lines2, b, [...next2, ...single(moving, own)]);
}
function newRow(lines2, srcStart, srcIdx, dstStart, r, where) {
  const src = find(lines2, srcStart);
  const dst = find(lines2, dstStart);
  const caps = capsOf(dst);
  const items = dst.imgs.map((im, k) => ({ raw: im.raw, cap: caps[k] ?? "" }));
  const rows2 = rowsOf(dst.meta, dst.imgs.length);
  const groups = rows2.map((n, k) => items.slice(rows2.slice(0, k).reduce((a, x) => a + x, 0), rows2.slice(0, k).reduce((a, x) => a + x, 0) + n));
  let at = where === "above" ? r : r + 1;
  const same = src.start === dst.start;
  let moving;
  if (same) {
    const { r: rf, first } = rowOfImg(rows2, srcIdx);
    if (groups[rf].length === 1 && (at === rf || at === rf + 1)) return null;
    [moving] = groups[rf].splice(srcIdx - first, 1);
    if (groups[rf].length === 0) {
      groups.splice(rf, 1);
      if (rf < at) at--;
    }
  } else {
    if (dst.imgs.length >= MAX_GRID) return null;
    moving = { raw: stripBid(src.imgs[srcIdx].raw), cap: capsOf(src)[srcIdx] ?? "" };
  }
  groups.splice(at, 0, [moving]);
  const flat = groups.flat();
  const meta = { ...dst.meta, rows: groups.map((g) => g.length), caps: flat.map((x) => x.cap), cols: void 0 };
  if (dst.imgs.length === 1) delete meta.cap;
  const dstNext = emit(flat.map((x) => x.raw), meta, blockId(dst));
  if (same) return replace(lines2, dst, dstNext);
  if (src.start > dst.start) return replace(removeImg(lines2, src.start, srcIdx), dst, dstNext);
  return removeImg(replace(lines2, dst, dstNext), src.start, srcIdx);
}
function arrange(lines2, start, per) {
  const b = find(lines2, start);
  const n = b.imgs.length;
  if (n < 2) return null;
  const rows2 = per >= n ? [n] : chunkRows(n, per);
  const now = rowsOf(b.meta, n);
  if (rows2.length === now.length && rows2.every((x, k) => x === now[k])) return null;
  return replace(lines2, b, emit(b.imgs.map((i) => i.raw), { ...b.meta, rows: rows2, cols: void 0 }));
}
function nextMergeable(lines2, start) {
  const blocks = findBlocks(lines2);
  const k = blocks.findIndex((x) => x.start === start);
  const a = blocks[k];
  const b = blocks[k + 1];
  if (!a || !b || a.list || b.list || a.meta.wrap || b.meta.wrap) return null;
  for (let i = lastLine(a) + 1; i < b.start; i++) if (lines2[i].trim() !== "") return null;
  if (a.imgs.length + b.imgs.length > MAX_GRID) return null;
  return b;
}
function mergeIsRow(a, b) {
  return rowsOf(a.meta, a.imgs.length).length === 1 && rowsOf(b.meta, b.imgs.length).length === 1 && a.imgs.length + b.imgs.length <= MAX_ROW;
}
function mergeNextIsRow(lines2, start) {
  const b = nextMergeable(lines2, start);
  return !!b && mergeIsRow(find(lines2, start), b);
}
function mergeNext(lines2, start) {
  const a = find(lines2, start);
  const b = nextMergeable(lines2, start);
  if (!b) return null;
  const whole = (x) => x.imgs.length > 1 ? x.meta.cap?.trim() ?? "" : "";
  const cap = [whole(a), whole(b)].filter((c) => c).join(" \xB7 ");
  const rows2 = mergeIsRow(a, b) ? void 0 : [...rowsOf(a.meta, a.imgs.length), ...rowsOf(b.meta, b.imgs.length)];
  const meta = { ...a.meta, rows: rows2, caps: [...capsOf(a), ...capsOf(b)], cols: void 0, cap: cap || void 0 };
  const next2 = emit([...a.imgs, ...b.imgs].map((i) => i.raw), meta);
  return [...lines2.slice(0, a.start), ...next2, ...lines2.slice(lastLine(b) + 1)];
}
function moveTo(lines2, srcStart, srcIdx, line) {
  const src = find(lines2, srcStart);
  const whole = src.imgs.length === 1;
  if (line >= src.start && line <= lastLine(src) + 1) return null;
  const moving = whole ? blockLines(lines2, src) : single(stripBid(src.imgs[srcIdx].raw), capsOf(src)[srcIdx]);
  const removed = removeImg(lines2, src.start, srcIdx);
  const shift = line > src.start ? lines2.length - removed.length : 0;
  const at = line - shift;
  return [...removed.slice(0, at), ...moving, ...removed.slice(at)];
}
function replaceWithEmbed(lines2, start, idx, text) {
  const b = find(lines2, start);
  if (b.imgs.length <= 1) return replace(lines2, b, [b.imgs[0]?.bid ? `${stripBid(text)} ^${b.imgs[0].bid}` : text]);
  const imgLines = b.imgs.map((i) => i.raw);
  imgLines.splice(idx, 1);
  const meta = { ...b.meta, rows: rowsLess(b, idx) };
  if (meta.cols) meta.cols = meta.cols.filter((_c, i) => i !== idx);
  if (meta.caps) meta.caps = meta.caps.filter((_c, i) => i !== idx);
  return replace(lines2, b, [...emit(imgLines, meta, blockId(b)), text]);
}

// src/core/insert.ts
var ROW_MAX2 = 4;
function buildInsert(links, o) {
  if (links.length === 0) return [];
  const cap = o.cap?.trim() || void 0;
  if (links.length === 1) {
    const meta = o.wrap ? { wrap: o.wrap, cap } : { a: o.a, cap };
    const m = writeMeta(meta);
    return m ? [links[0], m] : [links[0]];
  }
  const out = [];
  for (let i = 0; i < links.length; i += MAX_GRID) {
    const chunk = links.slice(i, i + MAX_GRID);
    if (out.length) out.push("");
    out.push(...chunk);
    const n = chunk.length;
    const meta = n >= 2 ? { row: n, a: o.a } : { a: o.a };
    if (n > ROW_MAX2) meta.rows = chunkRows(n);
    if (i + MAX_GRID >= links.length) meta.cap = cap;
    const own = o.caps?.slice(i, i + MAX_GRID);
    if (own && n >= 2) meta.caps = own;
    else if (own) meta.cap = own[0] || meta.cap;
    const m = writeMeta(meta);
    if (m) out.push(m);
  }
  return out;
}
function captioned(link, cap, alt) {
  const v = captionText(cap);
  const img = v ? parseImgLine(link) : null;
  if (!img) return [link];
  const a = alt && !v.includes("\n") ? altCaption(v) : null;
  if (a !== null) return [renderImg({ ...img, alt: a })];
  return [link, writeMeta({ cap: v })];
}
function pastedLines(links, o) {
  const sized = links.map((l, i) => {
    const width = Array.isArray(o.width) ? o.width[i] ?? 0 : o.width;
    if (width <= 0) return l;
    const img = parseImgLine(l);
    return img ? renderImg({ ...img, width, height: void 0 }) : l;
  });
  if (o.row && sized.length >= 2) return buildInsert(sized, { caps: o.caps?.caps });
  const c = o.caps;
  return c ? sized.flatMap((l, i) => captioned(l, c.caps[i] ?? "", c.alt)) : sized;
}
function joinPasted(real, line, ch, links, last2, caps) {
  if (links.length === 0 || line < 0 || line >= real.length) return null;
  const cur = real[line];
  let target2;
  if (last2 !== void 0) target2 = last2;
  else if (cur.trim() === "") target2 = line - 1;
  else if (ch >= cur.length) target2 = line;
  else return null;
  if (target2 < 0 || target2 >= real.length) return null;
  const ex = expandInline(real);
  const b = findBlocks(ex.lines).find((x) => ex.map[lastLine(x)] === target2);
  if (!b || b.list || b.meta.wrap) return null;
  const start = ex.map[b.start];
  for (let k = b.start + 1; k <= lastLine(b); k++) if (ex.map[k] === ex.map[k - 1]) return null;
  const n0 = b.imgs.length;
  const n = n0 + links.length;
  if (n > MAX_GRID) return null;
  const meta = { ...b.meta };
  const rows2 = meta.rows ? [...meta.rows] : [n0];
  for (let i = 0; i < links.length; i++) {
    if (rows2[rows2.length - 1] < ROW_MAX2) rows2[rows2.length - 1]++;
    else rows2.push(1);
  }
  if (n0 === 1 && meta.cap) {
    meta.caps = [meta.cap];
    delete meta.cap;
  } else if (n0 === 1 && caps?.alt && b.imgs[0].alt) {
    meta.caps = [b.imgs[0].alt];
  }
  const added = links.map((_l, i) => captionText(caps?.caps[i] ?? ""));
  if (meta.caps || added.some((c) => c)) meta.caps = [...meta.caps ?? b.imgs.map(() => ""), ...added];
  meta.row = n;
  if (rows2.length > 1) meta.rows = rows2;
  else delete meta.rows;
  delete meta.cols;
  const text = writeMeta(meta);
  if (text === null) return null;
  return { from: start, to: target2, lines: [...placeBid([...b.imgs.map((i) => i.raw), ...links]), text] };
}
function nextListPrefix(prefix) {
  if (prefix.startsWith("#")) return "";
  return prefix.replace(/^([ \t]*)(\d{1,9})([.)])/, (_m, sp, n, d) => `${sp}${Number(n) + 1}${d}`).replace(/\[[xX]\]/, "[ ]");
}
var ONLY_PREFIX = /^(?:[ \t]*(?:[-*+]|\d{1,9}[.)])[ \t]+(?:\[[ xX]\][ \t]+)?|#{1,6}[ \t]+)$/;
function listPasted(before, after, links, width) {
  if (!ONLY_PREFIX.test(before) || after.trim() || !links.length) return null;
  const sized = pastedLines(links, { width, row: false });
  let prefix = before;
  return sized.map((l, i) => {
    if (i === 0) return l;
    prefix = nextListPrefix(prefix);
    return prefix + l;
  }).join("\n");
}

// src/obsidian/render.ts
var import_obsidian4 = require("obsidian");

// src/obsidian/thumbs.ts
var import_obsidian3 = require("obsidian");

// src/core/naming.ts
var DEFAULT_TEMPLATE = "{\u7B14\u8BB0\u540D}-{\u65E5\u671F}-{\u5E8F\u53F7}";
var INPUT_SPAN = /([\s\-_.]*)\{(?:输入|prompt|input)(?::\d+)?\}([\s\-_.]*)/iu;
var INPUT_SPAN_G = /([\s\-_.]*)\{(?:输入|prompt|input)(?::\d+)?\}([\s\-_.]*)/giu;
var NOTE_SPAN = /([\s\-_.]*)\{(?:笔记名|note)(?::\d+)?\}([\s\-_.]*)/iu;
var NOTE_FOLDER_SPAN = /([\s\-_.]*)\{(?:笔记文件夹|notefolder)\}([\s\-_.]*)/iu;
function hasInput(tpl) {
  return /\{(?:输入|prompt|input)(?::\d+)?\}/i.test(tpl);
}
function dropEmptyVar(tpl, span, val) {
  if (val?.trim()) return tpl;
  let out = tpl;
  while (span.test(out)) {
    out = out.replace(span, (all, l, r, off, whole) => {
      const atEdge = off === 0 || off + all.length === whole.length;
      return l && r && !atEdge ? l : "";
    });
  }
  return out;
}
var pad = (n, w = 2) => String(n).padStart(w, "0");
function clip(s, n) {
  if (!n) return s;
  const max = Math.max(1, Number(n));
  const chars = Array.from(s);
  return chars.length <= max ? s : chars.slice(0, max).join("").replace(/[\s\-_.]+$/u, "");
}
function noteTitle(basename) {
  return basename.replace(/(.)\.excalidraw$/i, "$1");
}
function sanitize(name) {
  return name.replace(/[\\/:*?"<>|#^[\]\n\r\t]/g, "-").replace(/-{2,}/g, "-").replace(/^[\s.]+|[\s.]+$/g, "");
}
function hasSeq(tpl) {
  return /\{(序号|seq)\}/i.test(tpl);
}
function renderName(tpl, v, seq) {
  return sanitize(fill(tpl.trim() || DEFAULT_TEMPLATE, v, seq, dateFormatOf)) || sanitize(v.orig) || "image";
}
function renderCaption(tpl, v, seq) {
  return captionText(fill(tpl.trim(), v, seq, captionDateFormat));
}
function captionDateFormat(key, arg) {
  const fmt = dateFormatOf(key, arg);
  if (fmt !== null) return fmt;
  const whole = arg === void 0 ? key : `${key}:${arg}`;
  return dateFormatOf(whole.replace(/[:/]/g, "-")) === null ? null : whole;
}
function fill(tpl, v, seq, formatOf) {
  const d = v.date;
  let hash = null;
  return dropEmptyVar(dropEmptyVar(tpl, NOTE_SPAN, v.note), INPUT_SPAN, v.input).replace(VAR, (all, key, arg) => {
    const fmt = formatOf(key, arg);
    if (fmt !== null) return formatDate(fmt, d);
    if (arg !== void 0 && !/^\d+$/.test(arg)) return all;
    switch (key.toLowerCase()) {
      case "\u7B14\u8BB0\u540D":
      case "note":
        return clip(v.note, arg);
      case "\u65E5\u671F":
      case "date":
        return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
      case "\u65F6\u95F4":
      case "time":
        return `${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}`;
      case "\u539F\u540D":
      case "name":
        return clip(v.orig, arg);
      case "\u5E8F\u53F7":
      case "seq":
        return pad(seq);
      case "\u968F\u673A\u6570":
      case "\u968F\u673A":
      case "random":
        return randomId(arg ? Math.max(1, Math.min(32, Number(arg))) : 6);
      case "md5": {
        hash ?? (hash = md5(v.bytes ?? new Uint8Array()));
        const n = arg ? Math.max(1, Math.min(32, Number(arg))) : 32;
        return hash.slice(0, n);
      }
      case "\u8F93\u5165":
      case "prompt":
      case "input":
        return clip((v.input ?? "").trim(), arg);
      default:
        return all;
    }
  });
}
async function findSame(tpl, v, fileAt, same, got) {
  if (!/\{md5/i.test(tpl)) return null;
  const seq = hasSeq(tpl);
  const base = renderName(tpl, v, 1);
  for (let i = 1; i < 1e4; i++) {
    const name = seq ? renderName(tpl, v, i) : i === 1 ? base : `${base}-${i}`;
    const f = fileAt(name);
    if (f === null) {
      if (seq || i > 1) return null;
      continue;
    }
    if (await same(f)) {
      if (got && seq) got.seq = i;
      return f;
    }
  }
  return null;
}
function pickName(tpl, v, exists, got) {
  if (hasSeq(tpl)) {
    for (let i = 1; i < 1e4; i++) {
      const n = renderName(tpl, v, i);
      if (exists(n)) continue;
      if (got) got.seq = i;
      return n;
    }
  }
  const base = renderName(tpl, v, 1);
  if (!exists(base)) return base;
  for (let i = 2; i < 1e4; i++) if (!exists(`${base}-${i}`)) return `${base}-${i}`;
  return `${base}-${Date.now()}`;
}
function matchesTemplate(tpl, base, note) {
  return nameMatcher(tpl, note).re.test(base);
}
function noteInName(note, arg) {
  return clip(note.replace(/[\\/:*?"<>|#^[\]\n\r\t]/g, "-").replace(/-{2,}/g, "-"), arg);
}
function nameMatcher(tpl, note) {
  const src = tpl.trim() || DEFAULT_TEMPLATE;
  const frags = [];
  const notes = [];
  const withInput = src.replace(INPUT_SPAN_G, (all, l, r, off, whole) => {
    const atEdge = off === 0 || off + all.length === whole.length;
    const lit = (x) => escapeRe(x);
    frags.push(`(?:${lit(l)}.+?${lit(r)}|${l && r && !atEdge ? lit(l) : ""})`);
    return `\uE000${frags.length - 1}\uE000`;
  });
  const marked = withInput.replace(VAR, (all, key, arg) => {
    let f;
    const fmt = dateFormatOf(key, arg);
    if (fmt !== null) {
      frags.push(dateFormatRe(fmt));
      return `\uE000${frags.length - 1}\uE000`;
    }
    if (arg !== void 0 && !/^\d+$/.test(arg)) return all;
    switch (key.toLowerCase()) {
      case "\u7B14\u8BB0\u540D":
      case "note":
        f = escapeRe(noteInName(note, arg));
        notes.push({ g: `g${frags.length}`, arg });
        break;
      case "\u65E5\u671F":
      case "date":
        f = "\\d{8}";
        break;
      case "\u65F6\u95F4":
      case "time":
        f = "\\d{6}";
        break;
      case "\u539F\u540D":
      case "name":
        f = arg ? `.{1,${Math.max(1, Number(arg))}}` : ".+";
        break;
      case "\u5E8F\u53F7":
      case "seq":
        f = "\\d{2,}";
        break;
      case "\u968F\u673A\u6570":
      case "\u968F\u673A":
      case "random":
        f = `[0-9a-z]{${arg ? Math.max(1, Math.min(32, Number(arg))) : 6}}`;
        break;
      case "md5":
        f = `[0-9a-f]{${arg ? Math.max(1, Math.min(32, Number(arg))) : 32}}`;
        break;
      default:
        f = null;
    }
    if (f === null) return all;
    frags.push(f);
    return `\uE000${frags.length - 1}\uE000`;
  });
  const clean = sanitize(marked);
  const re = escapeRe(clean).replace(/\uE000(\d+)\uE000/g, (_a, i) => `(?<g${i}>${frags[Number(i)]})`);
  const dup = hasSeq(src) ? "" : "(?:-\\d+)?";
  return { re: new RegExp(`^${re}${dup}$`, "du"), notes };
}
function renameForNote(tpl, base, oldNote, newNote) {
  if (oldNote === newNote) return null;
  const { re, notes } = nameMatcher(tpl, oldNote);
  if (!notes.length) return null;
  const m = re.exec(base);
  const idx = m?.indices?.groups;
  if (!m || !idx) return null;
  const spans = notes.map((n) => ({ at: idx[n.g], text: noteInName(newNote, n.arg) })).filter((x) => !!x.at).sort((a, b) => b.at[0] - a.at[0]);
  let out = base;
  for (const s of spans) out = out.slice(0, s.at[0]) + s.text + out.slice(s.at[1]);
  out = sanitize(out);
  return out && out !== base ? out : null;
}
function folderForNote(tpl, folder, old, now) {
  const raw = tpl.trim();
  if (!raw) return null;
  const rel = raw.startsWith("./") || raw === ".";
  const body = raw.replace(/^\.\/?/, "");
  const split = (f) => f.split("/").filter((x) => x && x !== "." && x !== "..");
  const segs = [];
  for (const seg of body.split("/")) {
    const t2 = seg.trim();
    if (!t2 || t2 === "." || t2 === "..") continue;
    if (/^\{(笔记文件夹|notefolder)\}$/i.test(t2)) {
      segs.push({ whole: true });
      continue;
    }
    const pieces = [];
    let last2 = 0;
    for (const m2 of seg.matchAll(VAR)) {
      const [all, key, arg] = m2;
      if (m2.index > last2) pieces.push({ lit: seg.slice(last2, m2.index) });
      last2 = m2.index + all.length;
      const fmt = dateFormatOf(key, arg);
      if (fmt !== null) {
        pieces.push({ kind: "keep", re: dateFormatRe(fmt) });
        continue;
      }
      if (arg !== void 0 && !/^\d+$/.test(arg)) {
        pieces.push({ lit: all });
        continue;
      }
      switch (key.toLowerCase()) {
        case "\u7B14\u8BB0\u540D":
        case "note":
          pieces.push({ kind: "note", re: "", arg });
          break;
        case "\u7B14\u8BB0\u6587\u4EF6\u5939":
        case "notefolder":
          pieces.push({ kind: "flat", re: "" });
          break;
        case "\u65E5\u671F":
        case "date":
          pieces.push({ kind: "keep", re: "\\d{8}" });
          break;
        case "\u5E74":
        case "year":
          pieces.push({ kind: "keep", re: "\\d{4}" });
          break;
        case "\u6708":
        case "month":
        case "\u65E5":
        case "day":
          pieces.push({ kind: "keep", re: "\\d{2}" });
          break;
        default:
          pieces.push({ lit: all });
      }
    }
    if (last2 < seg.length) pieces.push({ lit: seg.slice(last2) });
    segs.push(pieces);
  }
  const depends = rel || segs.some((s) => !Array.isArray(s) || s.some((p) => "kind" in p && p.kind !== "keep"));
  if (!depends) return null;
  let g = 0;
  const groups = [];
  const reParts = rel ? split(old.noteFolder).map(escapeRe) : [];
  for (const s of segs) {
    if (!Array.isArray(s)) {
      reParts.push(...split(old.noteFolder).map(escapeRe));
      groups.push([]);
      continue;
    }
    const names = [];
    let marked = "";
    const frags = [];
    for (const p of s) {
      if ("lit" in p) {
        marked += p.lit;
        continue;
      }
      const f = p.kind === "note" ? escapeRe(noteInName(old.note, p.arg)) : p.kind === "flat" ? escapeRe(old.noteFolder.replace(/\//g, "-")) : p.re;
      const name = `f${g++}`;
      names.push(name);
      frags.push(`(?<${name}>${f})`);
      marked += `\uE000${frags.length - 1}\uE000`;
    }
    groups.push(names);
    const clean = sanitize(marked);
    if (!clean) continue;
    reParts.push(escapeRe(clean).replace(/\uE000(\d+)\uE000/g, (_a, i) => frags[Number(i)]));
  }
  const m = new RegExp(`^${reParts.join("/")}$`, "u").exec(folder);
  if (!m) return null;
  const out = rel ? split(now.noteFolder) : [];
  segs.forEach((s, i) => {
    if (!Array.isArray(s)) {
      out.push(...split(now.noteFolder));
      return;
    }
    let k = 0;
    let text = "";
    for (const p of s) {
      if ("lit" in p) {
        text += p.lit;
        continue;
      }
      const name = groups[i][k++];
      text += p.kind === "note" ? noteInName(now.note, p.arg) : p.kind === "flat" ? now.noteFolder.replace(/\//g, "-") : m.groups?.[name] ?? "";
    }
    const clean = sanitize(text);
    if (clean) out.push(clean);
  });
  const next2 = out.join("/");
  return next2 !== folder ? next2 : null;
}
var VAR = /\{([^{}:]+)(?::([^{}]+))?\}/g;
var DATE_TOKEN = /\[[^\]]*\]|YYYY|YY|MM|M|DD|D|HH|H|hh|h|mm|m|ss|s|SSS|SS|S|A|a/g;
var BARE_DATE = /^(?:\[[^\]]*\]|YYYY|YY|MM|M|DD|D|HH|H|hh|h|mm|m|ss|s|SSS|SS|S|A|a|[-_. ])+$/;
function dateFormatOf(key, arg) {
  const k = key.trim();
  if (arg !== void 0 && (k === "\u65E5\u671F" || k.toLowerCase() === "date") && !/^\d+$/.test(arg)) return arg;
  if (arg === void 0 && BARE_DATE.test(key) && /YY|MM|DD|HH|hh|mm|ss/.test(k.replace(/\[[^\]]*\]/g, ""))) return key;
  return null;
}
function formatDate(fmt, d) {
  const h12 = d.getHours() % 12 || 12;
  const ms = d.getMilliseconds();
  return fmt.replace(DATE_TOKEN, (t2) => {
    if (t2.startsWith("[")) return t2.slice(1, -1);
    switch (t2) {
      case "YYYY":
        return String(d.getFullYear()).padStart(4, "0");
      case "YY":
        return pad(d.getFullYear() % 100);
      case "MM":
        return pad(d.getMonth() + 1);
      case "M":
        return String(d.getMonth() + 1);
      case "DD":
        return pad(d.getDate());
      case "D":
        return String(d.getDate());
      case "HH":
        return pad(d.getHours());
      case "H":
        return String(d.getHours());
      case "hh":
        return pad(h12);
      case "h":
        return String(h12);
      case "mm":
        return pad(d.getMinutes());
      case "m":
        return String(d.getMinutes());
      case "ss":
        return pad(d.getSeconds());
      case "s":
        return String(d.getSeconds());
      case "SSS":
        return pad(ms, 3);
      case "SS":
        return pad(Math.floor(ms / 10));
      case "S":
        return String(Math.floor(ms / 100));
      case "A":
        return d.getHours() < 12 ? "AM" : "PM";
      default:
        return d.getHours() < 12 ? "am" : "pm";
    }
  });
}
function dateFormatRe(fmt) {
  const re = {
    YYYY: "\\d{4}",
    YY: "\\d{2}",
    MM: "\\d{2}",
    M: "\\d{1,2}",
    DD: "\\d{2}",
    D: "\\d{1,2}",
    HH: "\\d{2}",
    H: "\\d{1,2}",
    hh: "\\d{2}",
    h: "\\d{1,2}",
    mm: "\\d{2}",
    m: "\\d{1,2}",
    ss: "\\d{2}",
    s: "\\d{1,2}",
    SSS: "\\d{3}",
    SS: "\\d{2}",
    S: "\\d",
    A: "(?:AM|PM)",
    a: "(?:am|pm)"
  };
  const lit = (x) => escapeRe(x.replace(/[\\/:*?"<>|#^[\]\n\r\t]/g, "-"));
  let out = "";
  let last2 = 0;
  for (const m of fmt.matchAll(DATE_TOKEN)) {
    out += lit(fmt.slice(last2, m.index));
    out += m[0].startsWith("[") ? lit(m[0].slice(1, -1)) : re[m[0]];
    last2 = m.index + m[0].length;
  }
  return out + lit(fmt.slice(last2));
}
function randomId(n) {
  const abc = "0123456789abcdefghijklmnopqrstuvwxyz";
  const b = new Uint8Array(n);
  crypto.getRandomValues(b);
  return Array.from(b, (x) => abc[x % 36]).join("");
}
function escapeRe(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function renderFolder(tpl, v) {
  const raw = tpl.trim();
  if (!raw) return null;
  const d = v.date;
  const rel = raw.startsWith("./") || raw === ".";
  const body = raw.replace(/^\.\/?/, "");
  const parts = [];
  for (const seg of body.split("/")) {
    if (!seg.trim() || seg.trim() === "." || seg.trim() === "..") continue;
    if (/^\{(笔记文件夹|notefolder)\}$/i.test(seg.trim())) {
      parts.push(...v.noteFolder.split("/").filter((x) => x && x !== "." && x !== ".."));
      continue;
    }
    const cleanedSeg = dropEmptyVar(dropEmptyVar(seg, NOTE_SPAN, v.note), NOTE_FOLDER_SPAN, v.noteFolder);
    const out = cleanedSeg.replace(VAR, (all, key, arg) => {
      const fmt = dateFormatOf(key, arg);
      if (fmt !== null) return formatDate(fmt, d);
      if (arg !== void 0 && !/^\d+$/.test(arg)) return all;
      switch (key.toLowerCase()) {
        case "\u7B14\u8BB0\u540D":
        case "note":
          return clip(v.note, arg);
        case "\u7B14\u8BB0\u6587\u4EF6\u5939":
        case "notefolder":
          return v.noteFolder.replace(/\//g, "-");
        case "\u65E5\u671F":
        case "date":
          return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
        case "\u5E74":
        case "year":
          return String(d.getFullYear());
        case "\u6708":
        case "month":
          return pad(d.getMonth() + 1);
        case "\u65E5":
        case "day":
          return pad(d.getDate());
        default:
          return all;
      }
    });
    const clean = sanitize(out);
    if (clean) parts.push(clean);
  }
  if (rel) parts.unshift(...v.noteFolder.split("/").filter((x) => x && x !== "." && x !== ".."));
  return parts.join("/");
}
function resolveAttachmentFolder(cfg) {
  if (typeof cfg !== "string") return "";
  const raw = cfg.trim().replace(/\\/g, "/");
  if (!raw || raw === "/" || raw === "." || raw === "./") return "";
  return raw.replace(/^\.\/+/, "").split("/").map((s) => s.trim()).filter((s) => s && s !== "." && s !== "..").join("/");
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
    "image/avif": "avif",
    "image/heic": "heic",
    "image/heif": "heic",
    "image/tiff": "tif"
  };
  return m[mime.toLowerCase()] ?? null;
}
var S = [7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21];
var K = Array.from({ length: 64 }, (_, i) => Math.floor(Math.abs(Math.sin(i + 1)) * 2 ** 32) >>> 0);
function md5(data) {
  const len = data.length;
  const total = (len + 8 >>> 6) + 1 << 6;
  const buf2 = new Uint8Array(total);
  buf2.set(data);
  buf2[len] = 128;
  const dv = new DataView(buf2.buffer);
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
  const dir = (0, import_obsidian3.normalizePath)(`${pluginDir}/cache`);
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
  const make2 = () => {
    const W = im.naturalWidth;
    const H = im.naturalHeight;
    if (!W) return;
    const big = W * H >= MIN_PIXELS || f.stat.size >= MIN_BYTES;
    if (!big || Math.max(W, H) <= THUMB_SIDE) return;
    const run = () => void makeThumb(f, key, W, H);
    if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(run, { timeout: 3e3 });
    else window.setTimeout(run, 200);
  };
  if (im.complete && im.naturalWidth) make2();
  else im.addEventListener("load", make2, { once: true });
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
var widths = /* @__PURE__ */ new Map();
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
function isCaptionAlt() {
  return captionAlt;
}
function defaultAlign(el) {
  return getComputedStyle(el).getPropertyValue("--ggi-default-align").trim() === "center" ? "center" : "left";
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
  return f instanceof import_obsidian4.TFile ? f : null;
}
function imgSrc(app, img, sourcePath) {
  if (img.kind === "md" && /^(https?:|data:)/i.test(img.target)) return img.target;
  if (img.kind === "md" && /^file:\/\//i.test(img.target)) return fileUrlSrc(img.target);
  const f = imgFile(app, img, sourcePath);
  return f ? versioned(f, app.vault.getResourcePath(f)) : null;
}
function fileUrlSrc(url) {
  let path;
  try {
    path = decodeURIComponent(new URL(url).pathname);
  } catch {
    return null;
  }
  if (/^\/[A-Za-z]:\//.test(path)) path = path.slice(1);
  const enc2 = encodeURI(path).replace(/#/g, "%23").replace(/\?/g, "%3F");
  const prefix = import_obsidian4.Platform.resourcePathPrefix;
  return prefix.endsWith("/") && enc2.startsWith("/") ? prefix + enc2.slice(1) : prefix + enc2;
}
function ratioKey(src) {
  return src.replace(/\?\d+$/, "");
}
function applyRow(row, block) {
  const cells = Array.from(row.querySelectorAll(":scope > .ggi-cell"));
  const r = cells.map((c) => Number(c.dataset.ratio) || 1.5);
  const sum = r.reduce((a, b) => a + b, 0);
  const all = block.meta.cols && block.meta.cols.length === block.imgs.length ? block.meta.cols : null;
  const cols = all ? cells.map((c) => all[Number(c.dataset.i) || 0]) : null;
  const cs = cols ? cols.reduce((a, b) => a + b, 0) : 0;
  let cap = Infinity;
  row.toggleClass("has-cols", !!cols);
  const fig = row.parentElement;
  cells.forEach((c, i) => {
    const grow = cols ? cols[i] / cs * sum : r[i];
    c.style.setProperty("--ggi-grow", String(grow));
    fig?.querySelector(`:scope > .ggi-caps > .ggi-cap[data-i="${c.dataset.i}"]`)?.style.setProperty("--ggi-grow", String(grow));
    c.style.setProperty("--ggi-ar", String(cols ? r[i] : grow));
    const nw = Number(c.dataset.nw) || 0;
    cap = nw > 0 && grow > 0 ? Math.min(cap, nw * sum / Math.max(grow, r[i])) : NaN;
  });
  if (!fig) return;
  row.dataset.max = Number.isFinite(cap) && cap > 0 ? String(Math.floor(cap) + (cells.length - 1) * 6) : "";
  const maxes = Array.from(fig.querySelectorAll(":scope > .ggi-imgs")).map((x) => Number(x.dataset.max) || 0);
  if (maxes.every((m) => m > 0)) fig.style.setProperty("--ggi-row-max", `${Math.min(...maxes)}px`);
  else fig.style.removeProperty("--ggi-row-max");
}
function mediaOf(cell) {
  return cell?.querySelector("img, video") ?? null;
}
function natural(m) {
  return m.instanceOf(HTMLVideoElement) ? [m.videoWidth, m.videoHeight] : [m.naturalWidth, m.naturalHeight];
}
function setupVideo(cell, v) {
  cell.addClass("is-video");
  v.controls = true;
  v.preload = "metadata";
  v.playsInline = true;
  if (!cell.querySelector(":scope > .ggi-grip")) cell.createDiv({ cls: "ggi-grip", attr: { "aria-label": t.videoGrip } });
  const sync = () => {
    cell.toggleClass("is-playing", !v.paused && !v.ended);
  };
  for (const ev of ["play", "playing", "pause", "ended", "emptied"]) v.addEventListener(ev, sync);
  sync();
}
function renderBlock(root, block, opts) {
  root.empty();
  root.addClass("ggi-block");
  const { meta } = block;
  const row = block.imgs.length >= 2;
  root.toggleClass("ggi-row", row);
  for (const a of ["left", "center", "right"]) root.toggleClass(`ggi-a-${a}`, !meta.wrap && (meta.a ?? "left") === a);
  root.toggleClass("ggi-a-auto", !meta.wrap && !meta.a);
  root.toggleClass("ggi-wrap-left", meta.wrap === "left");
  root.toggleClass("ggi-wrap-right", meta.wrap === "right");
  root.toggleClass("ggi-inv", !!meta.inv);
  const fig = root.createDiv({ cls: "ggi-figure" });
  const rows2 = row ? rowsOf(meta, block.imgs.length) : [1];
  root.toggleClass("ggi-grid", rows2.length > 1);
  const hasCaps = row && !!meta.caps?.some((c) => c.trim());
  const rowEls = [];
  let k = 0;
  rows2.forEach((n, r) => {
    const el = fig.createDiv({ cls: "ggi-imgs", attr: { "data-r": String(r) } });
    rowEls.push(el);
    if (hasCaps) {
      const caps = fig.createDiv({ cls: "ggi-caps" });
      for (let i = k; i < k + n; i++) caps.createDiv({ cls: "ggi-cap ggi-cell-cap", text: meta.caps?.[i] ?? "", attr: { "data-i": String(i) } });
    }
    k += n;
  });
  const rowOf = (i) => {
    let first = 0;
    for (let r = 0; r < rows2.length; r++) {
      if (i < first + rows2[r]) return rowEls[r];
      first += rows2[r];
    }
    return rowEls[rowEls.length - 1];
  };
  block.imgs.forEach((img, i) => {
    const imgs = rowOf(i);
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
      el = native.instanceOf(HTMLImageElement) ? native : mediaOf(native);
    } else if (img.video) {
      const src = imgSrc(opts.app, img, opts.sourcePath);
      if (!src) {
        missing();
        cell.dataset.ratio = "1.5";
        return;
      }
      el = cell.createEl("video", { attr: { src, draggable: "false" } });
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
      const video = im.instanceOf(HTMLVideoElement);
      if (video) setupVideo(cell, im);
      if (native) {
        const f = imgFile(opts.app, img, opts.sourcePath);
        if (f) {
          const want = versioned(f, opts.app.vault.getResourcePath(f));
          if (want !== im.getAttribute("src") && /[?&]ggi=/.test(want)) im.setAttribute("src", want);
        }
      }
      const key = ratioKey(im.currentSrc || im.src);
      const known2 = ratios.get(key);
      if (known2) cell.dataset.ratio = String(known2);
      const knownW = widths.get(key);
      if (knownW) cell.dataset.nw = String(knownW);
      const onLoad = () => {
        const [nw, nh] = natural(im);
        if (!nw || !nh) return;
        const ratio = nw / nh;
        ratios.set(key, ratio);
        widths.set(key, nw);
        cell.dataset.ratio = String(ratio);
        cell.dataset.nw = String(nw);
        if (row) applyRow(imgs, block);
        root.dispatchEvent(new CustomEvent("ggi-loaded", { bubbles: true }));
      };
      if (video ? im.readyState >= 1 : im.complete && im.naturalWidth) onLoad();
      else im.addEventListener(video ? "loadedmetadata" : "load", onLoad, { once: true });
      if (!native) im.addEventListener("error", missing, { once: true });
    };
    if (el) watch(el);
    else if (native) {
      const mo = new MutationObserver(() => {
        const im = mediaOf(native);
        if (!im) return;
        mo.disconnect();
        watch(im);
      });
      mo.observe(native, { childList: true, subtree: true });
    }
  });
  if (row) rowEls.forEach((el) => applyRow(el, block));
  if (row && meta.w) fig.style.setProperty("--ggi-row-w", `${meta.w}px`);
  const cap = meta.cap ?? (captionAlt && !row && block.imgs[0].alt ? block.imgs[0].alt : "");
  if (cap) fig.createDiv({ cls: "ggi-cap", text: cap });
}

// src/obsidian/live-preview.ts
var selectEffect = import_state.StateEffect.define();
var keepSelected = import_state.StateEffect.define();
function docLines(doc) {
  return expanded(doc).lines;
}
function positions(doc) {
  return blockPositions(doc);
}
function makeBlocksField(enabled) {
  const compute = (state) => enabled() && state.field(import_obsidian5.editorLivePreviewField, false) ? positions(state.doc) : [];
  return import_state.StateField.define({
    create: compute,
    update(v, tr) {
      const lp = tr.startState.field(import_obsidian5.editorLivePreviewField, false) !== tr.state.field(import_obsidian5.editorLivePreviewField, false);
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
function nudged(tr, at) {
  if (tr.docChanged || tr.isUserEvent("select") || tr.startState.selection.main.head !== at) return false;
  const line = tr.state.doc.lineAt(at);
  const head = tr.state.selection.main.head;
  const lead = /^\s*(?:[-*+]|\d+[.)])\s+(?:\[.\]\s+)?/.exec(line.text)?.[0].length ?? 0;
  return at === line.from && head > at && head <= line.from + lead;
}
function blockAt(blocks, pos) {
  return blocks.find((b) => pos >= b.from && pos <= b.to);
}
var BlockWidget = class extends import_view.WidgetType {
  constructor(block, source, path, host, lastHeight, epoch2 = imageEpoch(), list = false) {
    super();
    this.block = block;
    this.source = source;
    this.path = path;
    this.host = host;
    this.lastHeight = lastHeight;
    this.epoch = epoch2;
    this.list = list;
  }
  eq(o) {
    return o.source === this.source && o.path === this.path && o.epoch === this.epoch;
  }
  toDOM(view) {
    const root = createDiv();
    root.className = this.list ? "ggi-lp ggi-lp-list" : "ggi-lp";
    renderBlock(root, this.block, { app: this.host.app, sourcePath: this.path, thumbs: true });
    if (!this.list) root.createDiv({ cls: "ggi-insert" });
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
var WrapSpacer = class extends import_view.WidgetType {
  constructor(height) {
    super();
    this.height = height;
  }
  eq(other) {
    return this.height === other.height;
  }
  toDOM(view) {
    const el = view.dom.ownerDocument.createElement("div");
    el.className = "ggi-wrap-spacer";
    el.style.height = `${this.height}px`;
    el.setAttribute("aria-hidden", "true");
    return el;
  }
  get estimatedHeight() {
    return this.height;
  }
};
var wrapLiDeco = import_view.Decoration.line({ class: "ggi-wrap-li" });
var wrapGapDeco = import_view.Decoration.line({ class: "ggi-wrap-gap" });
function buildDeco(state, blocks, host, pads, prev, lis) {
  if (blocks.length === 0) return import_view.Decoration.none;
  const path = state.field(import_obsidian5.editorInfoField, false)?.file?.path ?? "";
  const doc = state.doc;
  const layout = wrapLayout(doc, blocks);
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
    if (b.block.list) {
      items.push({ from: b.from, to: b.to, deco: import_view.Decoration.replace({ widget: new BlockWidget(b.block, state.sliceDoc(b.from, b.to), path, host, lastHeight, imageEpoch(), true) }) });
      continue;
    }
    items.push({ from: b.from, to: b.to, deco: import_view.Decoration.replace({ block: true, widget: new BlockWidget(b.block, state.sliceDoc(b.from, b.to), path, host, lastHeight) }) });
  }
  for (const from of layout.wrapSpacerFroms) {
    items.push({ from, to: from, deco: import_view.Decoration.widget({ block: true, side: -1, widget: new WrapSpacer(pads.get(from) ?? 0) }) });
  }
  for (const from of layout.wrapLiFroms) {
    items.push({ from, to: from, deco: wrapLiDeco });
  }
  for (const from of layout.wrapGapFroms) {
    items.push({ from, to: from, deco: wrapGapDeco });
  }
  for (const [from, px] of lis ?? []) {
    if (from > state.doc.length) continue;
    const line = state.doc.lineAt(from);
    if (line.from !== from) continue;
    items.push({ from, to: from, deco: import_view.Decoration.line({ class: "ggi-li-fix", attributes: { style: `--ggi-li:${px}px` } }) });
  }
  items.sort((a, b) => a.from - b.from || (a.deco.startSide ?? 0) - (b.deco.startSide ?? 0));
  const builder = new import_state.RangeSetBuilder();
  for (const it of items) builder.add(it.from, it.to, it.deco);
  return builder.finish();
}
var padEffect = import_state.StateEffect.define();
var liEffect = import_state.StateEffect.define();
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
  const lisField = import_state.StateField.define({
    create: () => /* @__PURE__ */ new Map(),
    update(v, tr) {
      for (const e of tr.effects) if (e.is(liEffect)) return e.value;
      if (!tr.docChanged) return v;
      const m = /* @__PURE__ */ new Map();
      for (const [k, px] of v) m.set(tr.changes.mapPos(k), px);
      return m;
    }
  });
  const decoField = import_state.StateField.define({
    create: (state) => buildDeco(state, state.field(blocksField), host, state.field(padsField), void 0, state.field(lisField)),
    update(deco, tr) {
      const blocks = tr.state.field(blocksField);
      if (blocks !== tr.startState.field(blocksField, false) || tr.effects.some((e) => e.is(padEffect) || e.is(liEffect))) {
        return buildDeco(tr.state, blocks, host, tr.state.field(padsField), tr.docChanged ? deco.map(tr.changes) : deco, tr.state.field(lisField));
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
        if (!(p && m.ranges.length === 1 && m.main.empty && (m.main.head === park(tr.state.doc, p) || nudged(tr, park(tr.state.doc, p))))) return null;
      }
      return sel;
    }
  });
  const keepCursorOut = import_state.Prec.highest(
    import_state.EditorState.transactionFilter.of((tr) => {
      if (!tr.selection && !tr.docChanged) return tr;
      const blocks = tr.state.field(blocksField, false)?.filter((b) => !b.block.list);
      if (!blocks || blocks.length === 0) return tr;
      const doc = tr.state.doc;
      const prev = tr.startState.selection;
      let moved = false;
      let append = false;
      const pointer = tr.isUserEvent("select.pointer");
      const out = (pos, was, other) => {
        let res = pos;
        for (let guard = 0; guard < 8; guard++) {
          const b = blockAt(blocks, res);
          if (!b) break;
          if (other !== void 0 && (res === b.from && other >= b.to || res === b.to && other <= b.from)) break;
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
        const head = out(r.head, wasHead, r.empty ? void 0 : r.anchor);
        const anchor = r.empty ? head : out(r.anchor, tr.docChanged ? tr.changes.mapPos(p.anchor) : p.anchor, head);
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
    const lines2 = docLines(view.state.doc);
    const next2 = removeImg(lines2, p.block.start, sel.idx);
    writeLines(view, lines2, next2, { anchor: Math.min(view.state.doc.lineAt(p.from).from, Math.max(0, next2.join("\n").length)) });
    return true;
  };
  const lineAfter = (view, text = "") => {
    const sel = view.state.field(selField);
    if (!sel) return false;
    const p = view.state.field(blocksField).find((b) => b.from === sel.from);
    if (!p) return false;
    const lead = p.block.list ? nextListPrefix(p.block.imgs[0].prefix ?? "") : "";
    view.dispatch({ changes: { from: p.to, insert: "\n" + lead + text }, selection: { anchor: p.to + 1 + lead.length + text.length }, effects: selectEffect.of(null), userEvent: "input.image", scrollIntoView: true });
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
    const start = doc.lineAt(p.from).from;
    const anchor = dir === "up" ? start > 0 ? start - 1 : park(doc, p) : park(doc, p);
    view.dispatch({ selection: { anchor }, effects: selectEffect.of(null), scrollIntoView: true });
    return true;
  };
  const input = import_view.EditorView.inputHandler.of((view, _from, _to, text) => {
    if (!view.state.field(selField)) return false;
    return lineAfter(view, text);
  });
  const clip2 = import_view.EditorView.domEventHandlers({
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
  const below = import_view.EditorView.domEventHandlers({
    mousedown: (e, view) => {
      if (e.button !== 0 || e.shiftKey || e.metaKey || e.ctrlKey || e.altKey || e.detail > 1) return false;
      if (!view.state.field(import_obsidian5.editorLivePreviewField, false)) return false;
      const t2 = e.target;
      if (t2?.closest?.(".ggi-lp, .cm-widgetBuffer, .cm-embed-block")) return false;
      const doc = view.state.doc;
      const end = view.coordsAtPos(doc.length);
      if (!end || e.clientY <= end.bottom) return false;
      const box = view.contentDOM.getBoundingClientRect();
      if (e.clientX < box.left || e.clientX > box.right) return false;
      const lines2 = docLines(doc);
      const blocks = view.state.field(blocksField);
      for (let i = blocks.length - 1; i >= 0; i--) {
        const b = blocks[i];
        if (!b.block.meta.wrap || b.block.list) continue;
        const fig = host.figureOf(view, b.from);
        if (!fig) continue;
        const r = fig.getBoundingClientRect();
        if (e.clientY <= r.bottom || r.bottom <= end.top) return false;
        const res = belowWrap(lines2, b.block);
        if (!res) return false;
        e.preventDefault();
        view.focus();
        writeLines(view, lines2, res.lines, { anchor: Number.MAX_SAFE_INTEGER });
        return true;
      }
      return false;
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
        this.scrollKey = {};
        // 滚动时只在选中图片时更新工具条位置，不重测全篇 spacer 与列表缩进
        this.onScroll = () => {
          if (!this.view.state.field(selField, false)) return;
          this.view.requestMeasure({
            key: this.scrollKey,
            read: () => null,
            write: (_v, view) => {
              host.paint(view, view.state.field(selField), view.state.field(blocksField));
            }
          });
        };
        view.contentDOM.addEventListener("ggi-loaded", this.onLoad);
        view.scrollDOM.addEventListener("scroll", this.onScroll, { passive: true });
        this.schedule();
      }
      destroy() {
        this.view.contentDOM.removeEventListener("ggi-loaded", this.onLoad);
        this.view.scrollDOM.removeEventListener("scroll", this.onScroll);
      }
      update(u) {
        if (u.docChanged || u.selectionSet || u.viewportChanged || u.geometryChanged || u.startState.field(selField, false) !== u.state.field(selField, false)) this.schedule();
      }
      schedule() {
        this.view.requestMeasure({
          key: this,
          read: (view) => ({ pads: measurePads(view), lis: measureLists(view) }),
          write: ({ pads, lis }, view) => {
            host.paint(view, view.state.field(selField), view.state.field(blocksField));
            const differs = (cur, next2) => {
              if (cur.size !== next2.size) return true;
              for (const [k, px] of next2) if (Math.abs((cur.get(k) ?? -99) - px) > 1) return true;
              return false;
            };
            const effects = [...differs(view.state.field(padsField), pads) ? [padEffect.of(pads)] : [], ...differs(view.state.field(lisField), lis) ? [liEffect.of(lis)] : []];
            if (effects.length) {
              const doc = view.state.doc;
              view.dom.win.setTimeout(() => {
                if (view.dom.isConnected && view.state.doc === doc) view.dispatch({ effects });
              }, 0);
            }
          }
        });
      }
    }
  );
  const measurePads = (view) => {
    const pads = /* @__PURE__ */ new Map();
    const blocks = view.state.field(blocksField);
    if (blocks.length === 0) return pads;
    const ends = wrapLayout(view.state.doc, blocks).wrapEnds;
    if (ends.size === 0) return pads;
    const old = view.state.field(padsField);
    const spacers = /* @__PURE__ */ new Map();
    for (const el of view.contentDOM.querySelectorAll(".ggi-wrap-spacer")) {
      if (el.closest(".cm-content") === view.contentDOM) spacers.set(view.posAtDOM(el), el);
    }
    let figures = null;
    for (const b of blocks) {
      const endLine = ends.get(b.block);
      if (!endLine) continue;
      const from = endLine.from;
      const spacer = spacers.get(from);
      let need = old.get(from) ?? 0;
      if (spacer) {
        if (!figures) {
          figures = /* @__PURE__ */ new Map();
          for (const el of view.contentDOM.querySelectorAll(":scope > .ggi-lp")) {
            const figEl = el.querySelector(".ggi-figure");
            if (!figEl) continue;
            try {
              figures.set(view.posAtDOM(el), figEl);
            } catch {
            }
          }
        }
        const fig = figures.get(b.from);
        if (fig) {
          const mb = parseFloat(getComputedStyle(fig).marginBottom) || 0;
          need = Math.ceil(fig.getBoundingClientRect().bottom + mb + 4 - spacer.getBoundingClientRect().top);
        }
      }
      if (need > (pads.get(from) ?? 0)) pads.set(from, need);
    }
    return pads;
  };
  const measureLists = (view) => {
    const out = /* @__PURE__ */ new Map();
    const blocks = view.state.field(blocksField);
    if (blocks.length === 0) return out;
    const listLines = wrapLayout(view.state.doc, blocks).listLines;
    if (listLines.length === 0) return out;
    const old = view.state.field(lisField);
    const vpFrom = view.viewport.from;
    const vpTo = view.viewport.to;
    for (const line of listLines) {
      if (line.to < vpFrom || line.from > vpTo) {
        const keep = old.get(line.from);
        if (keep) out.set(line.from, keep);
        continue;
      }
      let el = null;
      try {
        const node = view.domAtPos(line.from).node;
        el = (node.instanceOf(HTMLElement) ? node : node.parentElement)?.closest(".cm-line") ?? null;
      } catch {
        el = null;
      }
      if (!el) continue;
      let w = 0;
      for (const c of Array.from(el.children)) {
        if (/(^|\s)(cm-fold-indicator|cm-widgetBuffer)(\s|$)/.test(c.className)) continue;
        if (!/(^|\s)(cm-formatting-list|cm-hmd-list-indent)(\s|$)/.test(c.className)) break;
        w += c.getBoundingClientRect().width;
      }
      const theirs = parseFloat(el.style.paddingInlineStart);
      if (!(w > 0) || !Number.isFinite(theirs)) continue;
      if (Math.abs(theirs - w) > 2) out.set(line.from, Math.round(w * 100) / 100);
    }
    return out;
  };
  host.bind({ select, selField, write: writeLines });
  return [blocksField, padsField, lisField, decoField, selField, keepCursorOut, keys, input, clip2, below, viewPlugin, import_view.EditorView.editorAttributes.compute([selField], (s) => s.field(selField) ? { class: "ggi-has-selected" } : {})];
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
function writeLines(view, before, after, selection, select, extra) {
  const real = realLines(view.state.doc);
  if (before.length !== real.length || before.some((l, i) => l !== real[i])) {
    const ex = expanded(view.state.doc);
    after = collapseEdit(real, ex, after);
    before = real;
  }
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
  if (extra) effects.push(...extra);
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
var import_obsidian6 = require("obsidian");
function takesOver(b) {
  return b.metaLine !== null || !b.list && b.imgs.some((i) => i.video && (i.width !== void 0 || i.height !== void 0));
}
function layoutSig(text) {
  const ex = expandInline(text.split("\n"));
  return findBlocks(ex.lines).filter(takesOver).map((b) => b.imgs.map((i) => i.raw).join("") + "" + (b.metaLine !== null ? ex.lines[b.metaLine] : "")).join("");
}
function readingProcessor(host) {
  return (el, ctx) => {
    if (!host.enabled()) return;
    host.drawn?.();
    const info = ctx.getSectionInfo(el);
    if (!info) {
      if (!el.closest(".print")) return embedBlocks(host, el, ctx);
      const p2 = exportBlocks(host, el, ctx);
      ctx.promises?.push(p2);
      return p2;
    }
    const ex = expandInline(info.text.split("\n"));
    const lines2 = ex.lines;
    const blocks = findBlocks(lines2);
    if (blocks.length === 0) return;
    const ls = ex.map.findIndex((r) => r >= info.lineStart);
    if (ls < 0) return;
    let le = ls;
    while (le + 1 < ex.map.length && ex.map[le + 1] <= info.lineEnd) le++;
    for (const b of blocks) {
      if (b.meta.wrap && wrapEnd(lines2, b) === ls) el.addClass("ggi-clear");
    }
    const mine = blocks.filter((b) => takesOver(b) && b.start <= le && b.end - 1 >= ls);
    if (mine.length === 0) return blocks.some((b) => b.imgs.some((i) => i.bid)) ? embedBlocks(host, el, ctx) : void 0;
    const p = el.querySelector(":scope > p");
    if (!p) return listBlocks(host, el, mine.filter((b) => b.start >= ls), ctx.sourcePath);
    const embeds = Array.from(p.querySelectorAll(":scope > .internal-embed, :scope > img"));
    const paraImgLines = lines2.slice(ls, le + 1).map((t2, k) => ({ k: ls + k, t: t2 })).filter(({ k }) => blocks.some((b) => k >= b.start && k < b.end));
    if (embeds.length < paraImgLines.length) return;
    const offset = embeds.length - paraImgLines.length;
    for (const b of mine) {
      const nodes = [];
      let here = 0;
      for (let line = b.start; line < b.end; line++) {
        const idx = paraImgLines.findIndex((x) => x.k === line);
        if (idx >= 0) {
          nodes[line - b.start] = embeds[offset + idx];
          here++;
        }
      }
      if (here !== Math.min(b.end - 1, le) - Math.max(b.start, ls) + 1) continue;
      if (b.start >= ls) replaceIn(p, b, nodes, host.app, ctx.sourcePath);
      else detach(nodes);
    }
    tidyParagraph(p);
  };
}
function listBlocks(host, el, blocks, sourcePath) {
  const cands = Array.from(el.querySelectorAll("li > .internal-embed, li > img")).filter(aloneInLine);
  let j = 0;
  for (const b of blocks) {
    if (b.list) continue;
    let k = j;
    while (k < cands.length && !sameImage(host.app, cands[k], b.imgs[0], sourcePath)) k++;
    const nodes = cands.slice(k, k + b.imgs.length);
    if (nodes.length !== b.imgs.length || !nodes.every((n, i) => n.parentElement === nodes[0].parentElement && sameImage(host.app, n, b.imgs[i], sourcePath))) continue;
    replaceIn(nodes[0].parentElement, b, nodes, host.app, sourcePath);
    j = k + b.imgs.length;
  }
}
function replaceIn(p, b, nodes, app, sourcePath) {
  const mark = p.instanceOf(HTMLLIElement) && nodes[0] ? p.ownerDocument.createComment("") : null;
  if (mark) nodes[0].before(mark);
  detach(nodes);
  const box = createDiv();
  renderBlock(box, b, { app, sourcePath, reuse: nodes });
  if (mark) {
    let prev = mark.previousSibling;
    while (prev && (prev.nodeType === Node.TEXT_NODE ? !prev.textContent?.trim() : prev.instanceOf?.(HTMLBRElement))) {
      const x = prev.previousSibling;
      prev.remove();
      prev = x;
    }
    box.addClass("ggi-placed");
    mark.replaceWith(box);
    return box;
  }
  let at = p;
  while (at.nextElementSibling?.hasClass("ggi-placed")) at = at.nextElementSibling;
  box.addClass("ggi-placed");
  at.after(box);
  return box;
}
function detach(nodes) {
  for (const n of nodes) {
    if (!n) continue;
    const prev = n.previousSibling;
    if (prev?.instanceOf(HTMLBRElement)) prev.remove();
    const next2 = n.nextSibling;
    if (next2?.instanceOf(HTMLBRElement) && nodes.includes(next2.nextSibling)) next2.remove();
    n.remove();
  }
}
function tidyParagraph(p) {
  if (!p.textContent?.trim() && !p.querySelector("img, .internal-embed")) p.remove();
}
async function noteText(app, path) {
  let found = null;
  app.workspace.iterateAllLeaves((leaf) => {
    if (found === null && leaf.view instanceof import_obsidian6.MarkdownView && leaf.view.file?.path === path) found = leaf.view.getViewData();
  });
  if (found !== null) return found;
  const f = app.vault.getAbstractFileByPath(path);
  return f instanceof import_obsidian6.TFile ? app.vault.cachedRead(f) : null;
}
function aloneInLine(n) {
  const side = (dir) => {
    let s = n[dir];
    while (s && (s.nodeType === Node.TEXT_NODE && !s.textContent?.trim() || s.matches?.(".internal-embed, img"))) s = s[dir];
    return !s || s.instanceOf?.(HTMLBRElement) === true || s.matches?.("ul, ol") === true;
  };
  return side("previousSibling") && side("nextSibling");
}
function stripQuery(s) {
  return s.replace(/[?#].*$/, "");
}
function decodeSafe2(s) {
  try {
    return decodeURIComponent(s);
  } catch {
    return s;
  }
}
function sameImage(app, n, img, sourcePath) {
  const want = imgFile(app, img, sourcePath);
  const src = n.getAttribute("src") ?? "";
  if (!want) {
    if (src === img.target) return true;
    const local = /^file:\/\//i.test(img.target) ? fileUrlSrc(img.target) : null;
    return !!local && decodeSafe2(stripQuery(src)) === decodeSafe2(stripQuery(local));
  }
  if (n.hasClass("internal-embed")) {
    const f = app.metadataCache.getFirstLinkpathDest(decodeSafe2(stripQuery(src)), sourcePath);
    return f === want;
  }
  if (src === img.target || decodeSafe2(src) === decodeSafe2(img.target)) return true;
  return stripQuery(src) === stripQuery(app.vault.getResourcePath(want));
}
function clearAfter(box, b, root) {
  let cur = box;
  while (!cur.nextElementSibling && cur.parentElement && cur.parentElement !== root) cur = cur.parentElement;
  let seen = 0;
  for (let s = cur.nextElementSibling; s; s = s.nextElementSibling) {
    const first = s.matches("h1, h2, h3, h4, h5, h6, hr") ? s : s.firstElementChild;
    const heading = !!first?.matches("h1, h2, h3, h4, h5, h6, hr");
    if (!heading && !s.textContent?.trim() && !s.querySelector("img, .internal-embed, table, hr")) continue;
    if (heading || b.meta.n && seen >= b.meta.n) {
      s.addClass("ggi-clear");
      return;
    }
    seen++;
  }
}
async function embedBlocks(host, el, ctx) {
  const cands = Array.from(el.querySelectorAll(":scope > p > .internal-embed, :scope > p > img")).filter(aloneInLine);
  if (cands.length === 0) return;
  const text = await noteText(host.app, ctx.sourcePath);
  if (!text) return;
  const ex = expandInline(text.split("\n"));
  const b = findBlocks(ex.lines).find(
    (x) => takesOver(x) && !x.list && x.imgs.length === cands.length && x.imgs.every((im, k) => sameImage(host.app, cands[k], im, ctx.sourcePath))
  );
  if (!b) return;
  const p = cands[0].parentElement;
  if (cands.some((c) => c.parentElement !== p)) return;
  replaceIn(p, b, cands, host.app, ctx.sourcePath);
  tidyParagraph(p);
}
async function exportBlocks(host, el, ctx) {
  const text = await noteText(host.app, ctx.sourcePath);
  if (!text) return;
  const blocks = findBlocks(expandInline(text.split("\n")).lines);
  if (!blocks.some(takesOver)) return;
  const cands = Array.from(el.querySelectorAll("p > .internal-embed, p > img")).filter(
    (n) => !n.parentElement.closest("blockquote, li, table, .callout") && aloneInLine(n)
  );
  const found = [];
  let j = 0;
  outer: for (const b of blocks) {
    const nodes = [];
    for (const im of b.imgs) {
      let k = j;
      while (k < cands.length && !sameImage(host.app, cands[k], im, ctx.sourcePath)) k++;
      if (k >= cands.length) break outer;
      nodes.push(cands[k]);
      j = k + 1;
    }
    if (takesOver(b)) found.push({ b, nodes });
  }
  const paras = /* @__PURE__ */ new Set();
  for (const { b, nodes } of found) {
    const p = nodes[0].parentElement;
    for (const n of nodes) paras.add(n.parentElement);
    const box = replaceIn(p, b, nodes, host.app, ctx.sourcePath);
    if (b.meta.wrap) clearAfter(box, b, el);
  }
  for (const p of paras) tidyParagraph(p);
}

// src/obsidian/reading-menu.ts
var import_obsidian28 = require("obsidian");

// src/shared/image-viewer.ts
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
  const target2 = fit < 0.999 ? 1 : 2;
  return zoomView(v, s, (Math.abs(v.k - target2) < 1e-3 ? fit : target2) / v.k, px, py);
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
  const next2 = items ? navBtn(1) : null;
  const count = items ? box.appendChild(doc.createElement("div")) : null;
  if (count) count.className = `${cls}-count`;
  const isButton = (t2) => [x, turn, prev, next2].some((b) => b && b.contains(t2));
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
    next2.disabled = index === items.length - 1;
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
    if (prev?.contains(ev.target) || next2?.contains(ev.target)) {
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

// src/obsidian/edit-modal.ts
var import_obsidian9 = require("obsidian");

// src/core/crop.ts
var MIN_CROP = 8;
function turnedSize2(w, h, rot) {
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

// src/core/convert.ts
function recolorPixels(px, kind) {
  if (kind === "off") return;
  for (let i = 0; i < px.length; i += 4) {
    if (kind === "invert") {
      px[i] = 255 - px[i];
      px[i + 1] = 255 - px[i + 1];
      px[i + 2] = 255 - px[i + 2];
    } else {
      const y = Math.round(0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2]);
      px[i] = px[i + 1] = px[i + 2] = y;
    }
  }
}
var CONVERTIBLE = /* @__PURE__ */ new Set(["png", "bmp"]);
var UNDISPLAYABLE = /* @__PURE__ */ new Set(["heic", "heif", "tif", "tiff"]);
var NEVER = /* @__PURE__ */ new Set(["gif", "svg", "avif"]);
function normExt(ext) {
  const e = ext.toLowerCase().replace(/^\./, "");
  return e === "jpeg" ? "jpg" : e === "tiff" ? "tif" : e === "heif" ? "heic" : e;
}
function extOfTarget(t2) {
  return t2 === "jpeg" ? "jpg" : t2;
}
function mimeOfTarget(t2) {
  return t2 === "jpeg" ? "image/jpeg" : t2 === "webp" ? "image/webp" : "image/png";
}
function isUndisplayable(ext) {
  return UNDISPLAYABLE.has(normExt(ext));
}
function canProcess(ext) {
  const e = normExt(ext);
  return !NEVER.has(e) && (CONVERTIBLE.has(e) || UNDISPLAYABLE.has(e) || e === "jpg" || e === "webp");
}
function fitLimit(w, h, limit) {
  const px = Math.floor(limit.px);
  if (limit.mode === "off" || !(px > 0) || w <= 0 || h <= 0) return { w, h };
  const side = limit.mode === "width" ? w : limit.mode === "height" ? h : Math.max(w, h);
  if (side <= px) return { w, h };
  const k = px / side;
  return { w: Math.max(1, Math.round(w * k)), h: Math.max(1, Math.round(h * k)) };
}
function plan(ext, w, h, o) {
  const e = normExt(ext);
  if (!canProcess(e)) return { to: null, size: null };
  const size = fitLimit(w, h, o.limit);
  const resize = size.w !== w || size.h !== h ? size : null;
  let to = null;
  if (UNDISPLAYABLE.has(e)) to = o.target === "off" ? e === "heic" ? "jpg" : "png" : extOfTarget(o.target);
  else if (o.target !== "off" && (CONVERTIBLE.has(e) || (e === "jpg" || e === "webp") && o.lossy)) {
    const want = extOfTarget(o.target);
    to = want === e ? null : want;
  }
  return { to, size: resize };
}
function legacyQuality(q) {
  if (typeof q === "number" && q >= 1 && q <= 100) return Math.round(q);
  return q === "low" ? 60 : q === "medium" ? 80 : 92;
}
function legacyTarget(v) {
  return v === "jpeg" || v === "webp" || v === "png" ? v : "off";
}

// src/obsidian/files.ts
var import_obsidian7 = require("obsidian");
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
  if (!folder || app.vault.getAbstractFileByPath(folder) instanceof import_obsidian7.TFolder) return;
  await app.vault.createFolder(folder).catch(() => void 0);
}
function freePath(app, folder, base, ext) {
  const at = (b) => (0, import_obsidian7.normalizePath)(folder ? `${folder}/${b}.${ext}` : `${b}.${ext}`);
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
var MIME = { png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", webp: "image/webp", gif: "image/gif", svg: "image/svg+xml", bmp: "image/bmp", avif: "image/avif" };
async function copyBase64(app, f) {
  try {
    const bytes = new Uint8Array(await app.vault.readBinary(f));
    let bin = "";
    for (let i = 0; i < bytes.length; i += 32768) bin += String.fromCharCode(...bytes.subarray(i, i + 32768));
    const mime = MIME[f.extension.toLowerCase()] ?? "application/octet-stream";
    await navigator.clipboard.writeText(`data:${mime};base64,${btoa(bin)}`);
    return true;
  } catch (err) {
    console.error("[gogoga-image] copy base64 failed", err);
    return false;
  }
}
async function sameBytes(app, f, bytes) {
  if (f.stat.size !== bytes.length) return false;
  const a = new Uint8Array(await app.vault.readBinary(f));
  if (a.length !== bytes.length) return false;
  for (let i = 0; i < a.length; i++) if (a[i] !== bytes[i]) return false;
  return true;
}

// src/obsidian/backups.ts
var import_obsidian8 = require("obsidian");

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
var S3 = null;
var indexPath = () => `${S3.dir}/index.json`;
async function initBackups(app, pluginDir) {
  const dir = (0, import_obsidian8.normalizePath)(`${pluginDir}/cache/backups`);
  S3 = { app, dir, index: {} };
  const a = app.vault.adapter;
  try {
    if (!await a.exists(dir)) await a.mkdir(dir);
    if (await a.exists(`${dir}/index.json`)) S3.index = JSON.parse(await a.read(`${dir}/index.json`));
  } catch (err) {
    console.warn("[gogoga-image] backups unavailable", err);
  }
}
function stopBackups() {
  S3 = null;
}
async function saveIndex() {
  if (S3) await S3.app.vault.adapter.write(indexPath(), JSON.stringify(S3.index));
}
function hasBackup(f) {
  return !!f && !!S3?.index[f.path];
}
async function putBackup(f, bytes) {
  if (!S3) return;
  const s = S3;
  const old = s.index[f.path];
  const file = `${md5(new TextEncoder().encode(f.path)).slice(0, 16)}-${Date.now()}.${f.extension}`;
  await s.app.vault.adapter.writeBinary(`${s.dir}/${file}`, bytes);
  s.index[f.path] = { path: f.path, file, at: Date.now(), size: bytes.byteLength };
  await saveIndex();
  if (old) await s.app.vault.adapter.remove(`${s.dir}/${old.file}`).catch(() => void 0);
}
async function restoreBackup(f) {
  const e = S3?.index[f.path];
  if (!S3 || !e) return false;
  const s = S3;
  const prev = await s.app.vault.adapter.readBinary(`${s.dir}/${e.file}`);
  const cur = await s.app.vault.readBinary(f);
  await putBackup(f, cur);
  await s.app.vault.modifyBinary(f, prev);
  return true;
}
async function renameBackup(oldPath, f) {
  if (!S3?.index[oldPath]) return;
  S3.index[f.path] = { ...S3.index[oldPath], path: f.path };
  delete S3.index[oldPath];
  await saveIndex();
}
async function pruneBackups(all = false) {
  if (!S3) return 0;
  const s = S3;
  const entries = Object.values(s.index);
  const drop = all ? entries : expired(entries, Date.now(), (p) => s.app.vault.getAbstractFileByPath(p) instanceof import_obsidian8.TFile);
  for (const e of drop) {
    await s.app.vault.adapter.remove(`${s.dir}/${e.file}`).catch(() => void 0);
    delete s.index[e.path];
  }
  if (drop.length) await saveIndex();
  try {
    const known2 = new Set(Object.values(s.index).map((e) => e.file));
    for (const p of (await s.app.vault.adapter.list(s.dir)).files) {
      const name = p.slice(p.lastIndexOf("/") + 1);
      if (name !== "index.json" && !known2.has(name)) await s.app.vault.adapter.remove(p);
    }
  } catch {
  }
  return drop.length;
}
function backupUsage() {
  const es = S3 ? Object.values(S3.index) : [];
  return { n: es.length, bytes: es.reduce((s, e) => s + e.size, 0) };
}

// src/obsidian/edit-history.ts
var import_commands2 = require("@codemirror/commands");
var import_state2 = require("@codemirror/state");
var import_view2 = require("@codemirror/view");
var imageEdited = import_state2.StateEffect.define();
var edits = /* @__PURE__ */ new Map();
var next = 1;
function editMark(path) {
  for (const e of edits.values()) if (e.path === path) e.dead = true;
  const token = next++;
  edits.set(token, { path, edited: true, dead: false });
  return imageEdited.of({ path, token });
}
function recordEdit(view, path) {
  const effect = editMark(path);
  if (!view.dom.isConnected) return;
  view.dispatch({ effects: effect, annotations: import_commands2.isolateHistory.of("full") });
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
  const T = turnedSize2(W, H, xf.rot);
  ctx.translate(T.w / 2, T.h / 2);
  ctx.scale(xf.flipH ? -1 : 1, xf.flipV ? -1 : 1);
  ctx.rotate(xf.rot * Math.PI / 2);
  ctx.drawImage(img, -W / 2, -H / 2, W, H);
}
var EditModal = class extends import_obsidian9.Modal {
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
    if (import_obsidian9.Platform.isMobile) this.modalEl.addClass("is-phone");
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
      (0, import_obsidian9.setIcon)(b, icon);
      (0, import_obsidian9.setTooltip)(b, label);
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
    const num2 = (label, dim) => {
      const el = this.sizeEl.createEl("input", { cls: "ggi-ed-num", attr: { type: "number", min: "1", step: "1", "aria-label": label } });
      (0, import_obsidian9.setTooltip)(el, label);
      el.addEventListener("change", () => this.typeSize(dim, el));
      let fresh = false;
      el.addEventListener("focus", () => {
        fresh = true;
        el.select();
      });
      el.addEventListener("mouseup", (e) => {
        if (!fresh) return;
        fresh = false;
        e.preventDefault();
      });
      el.addEventListener("blur", () => fresh = false);
      el.addEventListener("keydown", (e) => {
        if (e.key !== "Enter" || e.isComposing) return;
        e.preventDefault();
        e.stopPropagation();
        this.typeSize(dim, el);
        el.select();
      });
      return el;
    };
    this.wIn = num2(t.cropWidth, "w");
    this.sizeEl.createSpan({ cls: "ggi-ed-x", text: "\xD7" });
    this.hIn = num2(t.cropHeight, "h");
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
      if (e.target instanceof HTMLInputElement && e.target.hasClass("ggi-ed-num")) return true;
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
        new import_obsidian9.Notice(t.loadFailed);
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
    return { W, H, T: turnedSize2(W, H, this.xf.rot) };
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
    const doc = this.sizeEl.ownerDocument;
    if (doc.activeElement !== this.wIn) this.wIn.value = String(c.w);
    if (doc.activeElement !== this.hIn) this.hIn.value = String(c.h);
  }
  /** 输入了裁剪框的宽或高：左上角不动，超出图片就往回挪；锁了比例时另一边跟着算；记一步撤销 */
  typeSize(dim, el) {
    if (!this.img) return;
    const { T } = this.dims();
    const v = Math.round(Number(el.value));
    if (!Number.isFinite(v) || v < 1) {
      this.placeBox();
      return;
    }
    const before = this.snap();
    let w = dim === "w" ? v : this.crop.w;
    let h = dim === "h" ? v : this.crop.h;
    if (this.ratio) {
      if (dim === "w") h = w / this.ratio;
      else w = h * this.ratio;
    }
    const k = Math.min(1, T.w / w, T.h / h);
    if (this.ratio) {
      w *= k;
      h *= k;
    } else {
      w = Math.min(w, T.w);
      h = Math.min(h, T.h);
    }
    const x = Math.min(this.crop.x, T.w - w);
    const y = Math.min(this.crop.y, T.h - h);
    this.crop = { x: Math.max(0, x), y: Math.max(0, y), w, h };
    el.value = String(Math.round(dim === "w" ? w : h));
    this.placeBox();
    if (!this.same(before, this.snap())) {
      this.past.push(before);
      this.future = [];
      this.markHistory();
    }
  }
  onDown(e) {
    if (!this.img || e.button !== 0) return;
    e.preventDefault();
    const target2 = e.target;
    const hd = target2.dataset.h;
    const start = { ...this.crop };
    const before = this.snap();
    const x0 = e.clientX;
    const y0 = e.clientY;
    const { T } = this.dims();
    target2.setPointerCapture(e.pointerId);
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
      target2.removeEventListener("pointermove", move);
      target2.removeEventListener("pointerup", up);
      target2.removeEventListener("pointercancel", up);
    };
    target2.addEventListener("pointermove", move);
    target2.addEventListener("pointerup", up);
    target2.addEventListener("pointercancel", up);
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
      new import_obsidian9.Notice(t.saveFailed);
      this.saving = false;
    }
  }
};
async function quickRotate(app, f, dir) {
  try {
    const img = await loadImage(app, f);
    const W = img.naturalWidth;
    const H = img.naturalHeight;
    const xf = { rot: dir > 0 ? 1 : 3, flipH: false, flipV: false };
    const T = turnedSize2(W, H, xf.rot);
    const out = createEl("canvas");
    out.width = T.w;
    out.height = T.h;
    const ctx = out.getContext("2d");
    ctx.imageSmoothingQuality = "high";
    paintXform(ctx, img, W, H, xf);
    const bytes = await canvasBytes(out, mimeOf(f.extension));
    await overwriteKeepingTrash(app, f, bytes, (old) => putBackup(f, old));
    return true;
  } catch (err) {
    console.error("[gogoga-image] rotate failed", err);
    new import_obsidian9.Notice(t.saveFailed);
    return false;
  }
}
async function quickRecolor(app, f, kind) {
  try {
    const img = await loadImage(app, f);
    const out = createEl("canvas");
    out.width = img.naturalWidth;
    out.height = img.naturalHeight;
    const ctx = out.getContext("2d", { willReadFrequently: true });
    ctx.drawImage(img, 0, 0);
    const data = ctx.getImageData(0, 0, out.width, out.height);
    recolorPixels(data.data, kind);
    ctx.putImageData(data, 0, 0);
    const bytes = await canvasBytes(out, mimeOf(f.extension));
    await overwriteKeepingTrash(app, f, bytes, (old) => putBackup(f, old));
    return true;
  } catch (err) {
    console.error("[gogoga-image] recolor failed", kind, err);
    new import_obsidian9.Notice(t.saveFailed);
    return false;
  }
}
var quickInvert = (app, f) => quickRecolor(app, f, "invert");
var quickGray = (app, f) => quickRecolor(app, f, "gray");
function savedNotice(f, restored) {
  const frag = createFragment();
  const box = frag.createDiv({ cls: "ggi-saved" });
  box.createSpan({ text: t.editSaved });
  const btn = box.createEl("button", { cls: "mod-cta ggi-saved-undo", text: t.undo, attr: { type: "button" } });
  const n = new import_obsidian9.Notice(frag, 8e3);
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    n.hide();
    void restoreByHand(f).then((ok) => {
      if (ok) restored?.();
      new import_obsidian9.Notice(ok ? t.restored : t.restoreFailed);
    });
  });
  return n;
}

// src/obsidian/annot-origin.ts
var import_obsidian22 = require("obsidian");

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
  const last2 = pts[pts.length - 1];
  if (last2 && Math.hypot(p.x - last2.x, p.y - last2.y) < min) return pts;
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
var import_obsidian10 = require("obsidian");

// src/core/remote.ts
var MD_IMG_HEAD = /!\[((?:\\.|[^\]\\\n])*)\]\(/g;
var PUNCT = /[!-/:-@[-`{-~]/;
function parseDest(text, i) {
  const ws = () => {
    while (i < text.length && /[ \t]/.test(text[i])) i++;
    if (text[i] === "\n") {
      i++;
      while (i < text.length && /[ \t]/.test(text[i])) i++;
    }
  };
  ws();
  let url = "";
  if (text[i] === "<") {
    const close = text.indexOf(">", i + 1);
    const raw = close < 0 ? "" : text.slice(i + 1, close);
    if (!raw || /[\n<]/.test(raw)) return null;
    url = raw;
    i = close + 1;
  } else {
    let depth = 0;
    const from = i;
    for (; i < text.length; i++) {
      const c = text[i];
      if (c === "\\" && i + 1 < text.length && PUNCT.test(text[i + 1])) {
        url += text[++i];
        continue;
      }
      if (/\s/.test(c) || c.charCodeAt(0) < 32) break;
      if (c === "(") depth++;
      else if (c === ")") {
        if (depth === 0) break;
        depth--;
      }
      url += c;
    }
    if (i === from || depth !== 0) return null;
  }
  const beforeTitle = i;
  ws();
  if (i > beforeTitle && /["'(]/.test(text[i] ?? "")) {
    const close = text[i] === "(" ? ")" : text[i];
    let j = i + 1;
    for (; j < text.length && text[j] !== close; j++) {
      if (text[j] === "\\") j++;
      else if (text[j] === "\n" && text[j + 1] === "\n") return null;
    }
    if (j >= text.length) return null;
    i = j + 1;
    ws();
  }
  return text[i] === ")" ? { url, end: i + 1 } : null;
}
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
  MD_IMG_HEAD.lastIndex = 0;
  for (let m; m = MD_IMG_HEAD.exec(text); ) {
    const a = m.index;
    const d = parseDest(text, a + m[0].length);
    if (!d) continue;
    const b = d.end;
    MD_IMG_HEAD.lastIndex = b;
    if (a < from || b > to) continue;
    if (code.some(([x, y]) => a >= x && a < y)) continue;
    if (!isRemote(d.url)) continue;
    out.push({ from: a, to: b, alt: m[1].replace(/\\(.)/g, "$1"), url: d.url });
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

// src/obsidian/cleanup.ts
var IMAGE_EXT = /* @__PURE__ */ new Set(["png", "jpg", "jpeg", "gif", "webp", "svg", "bmp", "avif", "heic", "heif", "tif", "tiff"]);
var ATTACH_EXT = /* @__PURE__ */ new Set([
  "pdf",
  "epub",
  "mp3",
  "wav",
  "m4a",
  "ogg",
  "flac",
  "aac",
  "opus",
  "mp4",
  "webm",
  "mov",
  "mkv",
  "avi",
  "m4v",
  "ogv",
  "3gp",
  "doc",
  "docx",
  "xls",
  "xlsx",
  "ppt",
  "pptx",
  "odt",
  "ods",
  "odp",
  "rtf",
  "pages",
  "numbers",
  "key",
  "csv",
  "zip",
  "rar",
  "7z",
  "gz",
  "tar"
]);
var TEXT_EXT = /* @__PURE__ */ new Set(["md", "canvas", "base", "excalidraw", "html", "txt"]);
async function findUnused(app, exts = IMAGE_EXT) {
  const files = app.vault.getFiles();
  const used = /* @__PURE__ */ new Set();
  for (const targets of Object.values(app.metadataCache.resolvedLinks)) for (const p of Object.keys(targets)) used.add(p);
  let cand = files.filter((f) => exts.has(f.extension.toLowerCase()) && !used.has(f.path));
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

// src/obsidian/library.ts
var import_obsidian21 = require("obsidian");

// src/core/cleanup-ignore.ts
function pathOf(path) {
  return path.split(/[\\/]+/).filter((part) => part && part !== ".").join("/");
}
function normalizeIgnored(list) {
  if (!Array.isArray(list)) return [];
  const paths = /* @__PURE__ */ new Set();
  for (const entry of list) {
    if (typeof entry !== "string") continue;
    const path = pathOf(entry);
    if (path.trim() && !path.split("/").includes("..")) paths.add(path);
  }
  return [...paths];
}
function addIgnored(list, paths) {
  return normalizeIgnored([...list, ...paths]);
}
function removeIgnored(list, paths) {
  const removed = new Set(normalizeIgnored(paths));
  return normalizeIgnored(list).filter((p) => !removed.has(p));
}
function matches(path, root) {
  return path === root || path.startsWith(root + "/");
}
function renameIgnored(list, from, to) {
  const old = pathOf(from);
  const next2 = pathOf(to);
  const paths = normalizeIgnored(list);
  if (!old || !next2) return paths;
  return normalizeIgnored(paths.map((p) => matches(p, old) ? next2 + p.slice(old.length) : p));
}
function deleteIgnored(list, path) {
  const root = pathOf(path);
  return normalizeIgnored(list).filter((p) => !matches(p, root));
}
function pruneIgnored(list, existingPaths) {
  return normalizeIgnored(list).filter((p) => existingPaths.has(p));
}

// src/obsidian/batch.ts
var import_obsidian13 = require("obsidian");

// src/core/relink.ts
function parseRef(original) {
  const w = /^!?\[\[([^\]|#^]*)/.exec(original);
  if (w && original.startsWith("[[", original.startsWith("!") ? 1 : 0)) {
    const from = original.indexOf("[[") + 2;
    return { kind: "wiki", from, to: from + w[1].length, raw: w[1], angle: false };
  }
  const open = original.indexOf("](");
  if (open < 0 || !/^!?\[/.test(original)) return null;
  let i = open + 2;
  while (original[i] === " ") i++;
  if (original[i] === "<") {
    const end = original.indexOf(">", i + 1);
    if (end < 0) return null;
    return { kind: "md", from: i + 1, to: end, raw: original.slice(i + 1, end), angle: true };
  }
  let j = i;
  let depth = 0;
  while (j < original.length) {
    const c = original[j];
    if (c === "(") depth++;
    else if (c === ")") {
      if (depth === 0) break;
      depth--;
    } else if (c === " " && depth === 0) break;
    j++;
  }
  return { kind: "md", from: i, to: j, raw: original.slice(i, j), angle: false };
}
function encodeMdPath(path) {
  return path.replace(/%/g, "%25").replace(/ /g, "%20").replace(/\(/g, "%28").replace(/\)/g, "%29").replace(/#/g, "%23").replace(/\^/g, "%5E");
}
function decodeMdPath(raw) {
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}
function replaceTarget(original, ref, target2) {
  const next2 = ref.kind === "wiki" || ref.angle ? target2 : encodeMdPath(target2);
  return original.slice(0, ref.from) + next2 + original.slice(ref.to);
}
function relativePath(fromFolder, to) {
  const a = fromFolder ? fromFolder.split("/") : [];
  const b = to.split("/");
  let i = 0;
  while (i < a.length && i < b.length - 1 && a[i] === b[i]) i++;
  return [...a.slice(i).map(() => ".."), ...b.slice(i)].join("/");
}
function pathFor(written, oldPath, newPath, noteFolder) {
  const old = written.replace(/^\.\//, "");
  if (old === oldPath || old === "/" + oldPath) return (old.startsWith("/") ? "/" : "") + newPath;
  const rel = relativePath(noteFolder, oldPath);
  if (old === rel) return relativePath(noteFolder, newPath);
  const oldName = oldPath.split("/").pop() ?? oldPath;
  const newName = newPath.split("/").pop() ?? newPath;
  if (old === oldName) return newName;
  if (oldPath.endsWith("/" + old)) {
    const drop = oldPath.length - old.length;
    const head = oldPath.slice(0, drop);
    if (newPath.startsWith(head)) return newPath.slice(drop);
  }
  return newPath;
}
function newTarget(ref, oldPath, newPath, noteFolder) {
  return pathFor(ref.kind === "md" ? decodeMdPath(ref.raw) : ref.raw, oldPath, newPath, noteFolder);
}
function relinkCanvas(json, oldPath, newPath) {
  let data;
  try {
    data = JSON.parse(json);
  } catch {
    return null;
  }
  const nodes = data?.nodes;
  if (!Array.isArray(nodes)) return null;
  let n = 0;
  for (const node of nodes) {
    if (node?.type === "file" && node.file === oldPath) {
      node.file = newPath;
      n++;
    }
  }
  if (n === 0) return null;
  return JSON.stringify(data, null, "	");
}
function findLinks(text) {
  const out = [];
  let masked = text.replace(/^([ \t>]*)(`{3,}|~{3,})[^\n]*\n[\s\S]*?(?:\n[ \t>]*\2[^\n]*(?=\n|$)|$)/gm, (m) => m.replace(/[^\n]/g, " "));
  masked = masked.replace(/(`+)(?!`)[^\n]*?[^`]\1(?!`)|``/g, (m) => " ".repeat(m.length));
  const re = /!?\[\[[^\]\n]+\]\]|!?\[[^\]\n]*\]\((?:[^()\n]|\([^()\n]*\))*\)/g;
  for (let m = re.exec(masked); m; m = re.exec(masked)) out.push({ start: m.index, end: m.index + m[0].length, original: text.slice(m.index, m.index + m[0].length) });
  return out;
}

// src/obsidian/convert.ts
var import_obsidian11 = require("obsidian");
var import_utif = __toESM(require_UTIF(), 1);
var MIME2 = { png: "image/png", jpg: "image/jpeg", webp: "image/webp", bmp: "image/bmp", gif: "image/gif", heic: "image/heic", tif: "image/tiff" };
function buf(bytes) {
  return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
}
async function decode(bytes, ext) {
  const e = normExt(ext);
  if (e === "tif") return decodeTiff(bytes);
  if (e === "heic") return decodeHeic(bytes);
  const img = await loadBytes(buf(bytes), MIME2[e] ?? "image/png");
  return { src: img, w: img.naturalWidth, h: img.naturalHeight };
}
function decodeTiff(bytes) {
  const ifds = import_utif.default.decode(buf(bytes));
  let best = null;
  for (const ifd of ifds) {
    import_utif.default.decodeImage(buf(bytes), ifd);
    if (!best || ifd.width * ifd.height > best.width * best.height) best = ifd;
  }
  if (!best || !best.width || !best.height) throw new Error("tiff decode failed");
  const rgba = import_utif.default.toRGBA8(best);
  const c = createEl("canvas");
  c.width = best.width;
  c.height = best.height;
  const ctx = c.getContext("2d");
  if (!ctx) throw new Error("no canvas");
  ctx.putImageData(new ImageData(new Uint8ClampedArray(rgba.buffer, rgba.byteOffset, best.width * best.height * 4), best.width, best.height), 0, 0);
  return { src: c, w: c.width, h: c.height };
}
async function decodeHeic(bytes) {
  try {
    const img = await loadBytes(buf(bytes), "image/heic");
    if (img.naturalWidth) return { src: img, w: img.naturalWidth, h: img.naturalHeight };
  } catch {
  }
  if (import_obsidian11.Platform.isDesktopApp) {
    try {
      const req = window.require;
      const { nativeImage } = req("electron");
      const fs = req("fs");
      const os = req("os");
      const path = req("path");
      const tmp = path.join(os.tmpdir(), `gogoga-image-${Date.now()}-${Math.random().toString(36).slice(2)}.heic`);
      fs.writeFileSync(tmp, bytes);
      const out = tmp.replace(/\.heic$/, ".png");
      try {
        let png = null;
        const ni = nativeImage.createFromPath(tmp);
        if (!ni.isEmpty()) png = ni.toPNG();
        else if (import_obsidian11.Platform.isMacOS) {
          const cp = req("child_process");
          await new Promise((ok, bad) => cp.execFile("/usr/bin/sips", ["-s", "format", "png", tmp, "--out", out], (err) => err ? bad(err) : ok()));
          png = req("fs").readFileSync(out);
        }
        if (png) {
          const img = await loadBytes(buf(png), "image/png");
          return { src: img, w: img.naturalWidth, h: img.naturalHeight };
        }
      } finally {
        for (const f of [tmp, out])
          try {
            fs.unlinkSync(f);
          } catch {
          }
      }
    } catch (err) {
      console.warn("[gogoga-image] heic via nativeImage failed", err);
    }
  }
  throw new Error(t.heicUnsupported);
}
function draw(d, w, h, whiteBg) {
  const c = createEl("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");
  if (!ctx) throw new Error("no canvas");
  if (whiteBg) {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, w, h);
  }
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  let src = d.src;
  let sw = d.w;
  let sh = d.h;
  while (sw / 2 > w && sh / 2 > h) {
    const nw = Math.max(w, Math.round(sw / 2));
    const nh = Math.max(h, Math.round(sh / 2));
    const step = createEl("canvas");
    step.width = nw;
    step.height = nh;
    const sc = step.getContext("2d");
    if (!sc) break;
    sc.imageSmoothingQuality = "high";
    sc.drawImage(src, 0, 0, nw, nh);
    src = step;
    sw = nw;
    sh = nh;
  }
  ctx.drawImage(src, 0, 0, w, h);
  return c;
}
function encode(c, mime, quality) {
  return new Promise((resolve, reject) => {
    c.toBlob(
      (b) => {
        if (!b) return reject(new Error("encode failed"));
        void b.arrayBuffer().then((a) => resolve(new Uint8Array(a)), reject);
      },
      mime,
      mime === "image/png" ? void 0 : Math.max(0.01, Math.min(1, quality / 100))
    );
  });
}
function isFormat(b, ext) {
  if (ext === "jpg") return b[0] === 255 && b[1] === 216;
  if (ext === "webp") return b[8] === 87 && b[9] === 69 && b[10] === 66 && b[11] === 80;
  if (ext === "png") return b[0] === 137 && b[1] === 80;
  return true;
}
async function convert(bytes, ext, o) {
  const e = normExt(ext);
  const same = { bytes, ext, changed: false };
  const lossyKept = o.target !== "off" && !o.lossy && (e === "jpg" || e === "webp") && extOfTarget(o.target) !== e;
  const kept = (why) => ({ ...same, kept: why });
  const quick = plan(e, 1, 1, { ...o, limit: { mode: "off", px: 0 } });
  const recolor = o.recolor && o.recolor !== "off" && canProcess(e) ? o.recolor : null;
  if (!quick.to && o.limit.mode === "off" && !recolor) return lossyKept ? kept("lossy") : same;
  let d;
  try {
    d = await decode(bytes, e);
  } catch (err) {
    if (isUndisplayable(e)) throw err;
    console.warn("[gogoga-image] decode failed, kept original", err);
    return kept("failed");
  }
  const p = plan(e, d.w, d.h, o);
  if (!p.to && !p.size && !recolor) return lossyKept ? kept("lossy") : same;
  const outExt = p.to ?? (e === "bmp" ? "png" : e);
  const target2 = outExt === "jpg" ? "jpeg" : outExt === "webp" ? "webp" : "png";
  const size = p.size ?? { w: d.w, h: d.h };
  let out;
  try {
    const c = draw(d, size.w, size.h, target2 === "jpeg");
    if (recolor) {
      const ctx = c.getContext("2d", { willReadFrequently: true });
      if (!ctx) throw new Error("no canvas");
      const data = ctx.getImageData(0, 0, c.width, c.height);
      recolorPixels(data.data, recolor);
      ctx.putImageData(data, 0, 0);
    }
    out = await encode(c, mimeOfTarget(target2), o.quality);
    if (!isFormat(out, outExt)) throw new Error(`encoder gave no ${outExt}`);
  } catch (err) {
    if (isUndisplayable(e)) throw err;
    console.warn("[gogoga-image] encode failed, kept original", err);
    return kept("failed");
  }
  if (!p.size && !recolor && !isUndisplayable(e) && out.byteLength >= bytes.byteLength) return kept("bigger");
  return { bytes: out, ext: outExt, w: size.w, h: size.h, changed: true };
}

// src/obsidian/move.ts
var import_obsidian12 = require("obsidian");
var texts = /* @__PURE__ */ new Map();
var clearTexts = 0;
async function noteText2(app, f) {
  window.clearTimeout(clearTexts);
  clearTexts = window.setTimeout(() => texts.clear(), 15e3);
  const c = texts.get(f.path);
  if (c && c.mtime === f.stat.mtime) return c.text;
  const text = await app.vault.cachedRead(f);
  texts.set(f.path, { mtime: f.stat.mtime, text });
  return text;
}
async function textRefs(app, file, known2) {
  for (const note of app.vault.getMarkdownFiles()) {
    const text = await noteText2(app, note);
    if (!mentions(text, file.path)) continue;
    const have = known2.get(note.path) ?? [];
    const extra = [];
    for (const l of findLinks(text)) {
      if (have.some((r) => r.start < l.end && l.start < r.end)) continue;
      const ref = parseRef(l.original);
      if (!ref) continue;
      const raw = (ref.kind === "md" ? decodeMdPath(ref.raw) : ref.raw).replace(/[#^|].*$/, "").trim();
      if (!raw || /^[a-z][a-z0-9+.-]*:/i.test(raw)) continue;
      if (app.metadataCache.getFirstLinkpathDest(raw, note.path) !== file) continue;
      extra.push({ start: l.start, end: l.end, original: l.original });
    }
    if (extra.length) known2.set(note.path, [...have, ...extra]);
  }
}
function collectRefs(app, file) {
  const out = /* @__PURE__ */ new Map();
  for (const [src, targets] of Object.entries(app.metadataCache.resolvedLinks)) {
    if (!targets[file.path]) continue;
    const cache = app.metadataCache.getCache(src);
    if (!cache) continue;
    const refs = [];
    for (const r of [...cache.embeds ?? [], ...cache.links ?? []]) {
      const linkpath = r.link.replace(/[#^].*$/, "");
      const dest = app.metadataCache.getFirstLinkpathDest(decodeMdPath(linkpath), src);
      if (dest !== file) continue;
      refs.push({ start: r.position.start.offset, end: r.position.end.offset, original: r.original });
    }
    if (refs.length) out.set(src, refs);
  }
  return out;
}
function resolvable(app, target2, src, file) {
  return app.metadataCache.getFirstLinkpathDest(target2.replace(/[#^].*$/, ""), src) === file;
}
function rewrite(app, text, refs, src, oldPath, file, moved) {
  const folder = folderOf(src);
  const stale = moved && moved.path === src && moved.staleFolder !== folder ? relativePath(moved.staleFolder, oldPath) : null;
  let out = text;
  for (const r of [...refs].sort((a, b) => b.start - a.start)) {
    let at = out.slice(r.start, r.end) === r.original ? r.start : out.indexOf(r.original, Math.max(0, r.start - 200));
    if (at < 0) at = out.indexOf(r.original);
    if (at < 0) continue;
    const ref = parseRef(r.original);
    if (!ref) continue;
    const written = (ref.kind === "md" ? decodeMdPath(ref.raw) : ref.raw).replace(/^\.\//, "");
    let target2 = stale !== null && written === stale && written !== oldPath ? relativePath(folder, file.path) : newTarget(ref, oldPath, file.path, folder);
    const check = ref.kind === "md" ? decodeMdPath(target2) : target2;
    if (!resolvable(app, check, src, file)) target2 = file.path;
    out = out.slice(0, at) + replaceTarget(r.original, ref, target2) + out.slice(at + r.original.length);
  }
  return out;
}
async function moveImage(app, file, newPath, moved) {
  const target2 = (0, import_obsidian12.normalizePath)(newPath);
  if (target2 === file.path) return 0;
  const oldPath = file.path;
  const refs = collectRefs(app, file);
  await textRefs(app, file, refs);
  const canvases = [];
  for (const f of app.vault.getFiles()) {
    if (f.extension !== "canvas") continue;
    if ((await app.vault.cachedRead(f)).includes(JSON.stringify(oldPath).slice(1, -1))) canvases.push(f);
  }
  await ensureFolder(app, folderOf(target2));
  await app.vault.rename(file, target2);
  return relinkAll(app, refs, canvases, oldPath, file, moved);
}
async function mergeImage(app, dup, keep) {
  if (dup === keep) return 0;
  const oldPath = dup.path;
  const refs = collectRefs(app, dup);
  await textRefs(app, dup, refs);
  const canvases = [];
  for (const f of app.vault.getFiles()) {
    if (f.extension !== "canvas") continue;
    if ((await app.vault.cachedRead(f)).includes(JSON.stringify(oldPath).slice(1, -1))) canvases.push(f);
  }
  const n = await relinkAll(app, refs, canvases, oldPath, keep);
  await app.fileManager.trashFile(dup);
  return n;
}
async function relinkAll(app, refs, canvases, oldPath, file, moved) {
  let n = 0;
  for (const [src, list] of refs) {
    const note = app.vault.getAbstractFileByPath(src);
    if (!(note instanceof import_obsidian12.TFile)) continue;
    let done = false;
    app.workspace.iterateAllLeaves((l) => {
      if (done || !(l.view instanceof import_obsidian12.MarkdownView) || l.view.file !== note) return;
      const ed = l.view.editor;
      const before = ed.getValue();
      const after = rewrite(app, before, list, src, oldPath, file, moved);
      if (after !== before) {
        const changes = diffRange(before, after);
        ed.transaction({ changes: [{ from: ed.offsetToPos(changes.from), to: ed.offsetToPos(changes.to), text: changes.text }] });
      }
      done = true;
    });
    if (!done) await app.vault.process(note, (text) => rewrite(app, text, list, src, oldPath, file, moved));
    n++;
  }
  for (const c of canvases) {
    let changed = false;
    await app.vault.process(c, (json) => {
      const next2 = relinkCanvas(json, oldPath, file.path);
      changed = next2 !== null;
      return next2 ?? json;
    });
    if (changed) n++;
  }
  return n;
}
function diffRange(a, b) {
  let s = 0;
  while (s < a.length && s < b.length && a[s] === b[s]) s++;
  let ea = a.length;
  let eb = b.length;
  while (ea > s && eb > s && a[ea - 1] === b[eb - 1]) {
    ea--;
    eb--;
  }
  return { from: s, to: ea, text: b.slice(s, eb) };
}

// src/obsidian/batch.ts
function filesIn(app, scope, anyImage = false) {
  const ok = (f) => canProcess(f.extension) || anyImage && IMAGE_EXT.has(f.extension.toLowerCase());
  if (scope.kind === "files") return scope.files.filter(ok);
  if (scope.kind === "note") {
    const targets = app.metadataCache.resolvedLinks[scope.note.path] ?? {};
    const fs = Object.keys(targets).map((p) => app.vault.getAbstractFileByPath(p)).filter((f) => f instanceof import_obsidian13.TFile && ok(f));
    for (const f of scope.linked ?? []) if (ok(f) && !fs.includes(f)) fs.push(f);
    return fs;
  }
  const all = app.vault.getFiles().filter(ok);
  if (scope.kind === "vault") return all;
  const pre = scope.folder.replace(/\/+$/, "");
  return pre ? all.filter((f) => f.path.startsWith(pre + "/")) : all;
}
async function linkedFiles(app, note) {
  const text = await app.vault.cachedRead(note);
  const out = [];
  for (const l of findLinks(text)) {
    const ref = parseRef(l.original);
    if (!ref) continue;
    const raw = (ref.kind === "md" ? decodeMdPath(ref.raw) : ref.raw).replace(/[#^|].*$/, "").trim();
    if (!raw || /^[a-z][a-z0-9+.-]*:/i.test(raw)) continue;
    const f = app.metadataCache.getFirstLinkpathDest(raw, note.path);
    if (f && !out.includes(f)) out.push(f);
  }
  return out;
}
async function isAnnotated(app, f) {
  if (f.extension.toLowerCase() !== "png") return false;
  try {
    return readPngText(new Uint8Array(await app.vault.readBinary(f)), META_KEY) !== null;
  } catch {
    return false;
  }
}
async function processOne(app, f, o) {
  if (await isAnnotated(app, f)) return null;
  const raw = new Uint8Array(await app.vault.readBinary(f));
  const c = await convert(raw, f.extension, o);
  if (!c.changed) return null;
  const sameExt = c.ext === f.extension.toLowerCase() || c.ext === "jpg" && f.extension.toLowerCase() === "jpeg";
  await overwriteKeepingTrash(app, f, c.bytes);
  if (!sameExt) await moveImage(app, f, freePath(app, folderOf(f.path), f.basename, c.ext));
  return raw.byteLength - c.bytes.byteLength;
}
function ownerNote(app, f, prefer, inPrefer) {
  const links = app.metadataCache.resolvedLinks;
  if (prefer && (links[prefer.path]?.[f.path] || inPrefer?.has(f.path))) return prefer;
  for (const src of Object.keys(links).sort()) {
    if (!links[src][f.path]) continue;
    const n = app.vault.getAbstractFileByPath(src);
    if (n instanceof import_obsidian13.TFile && n.extension === "md") return n;
  }
  return null;
}
async function renameOne(app, f, template, prefer, dups, inPrefer) {
  const tpl = template.trim() || DEFAULT_TEMPLATE;
  const note = ownerNote(app, f, prefer, inPrefer);
  if (!note && /\{(笔记名|note)\}/i.test(tpl)) return false;
  const noteName = noteTitle(note?.basename ?? "");
  const folder = folderOf(f.path);
  const at = (b) => (0, import_obsidian13.normalizePath)(folder ? `${folder}/${b}.${f.extension}` : `${b}.${f.extension}`);
  const bytes = /\{md5/i.test(tpl) ? new Uint8Array(await app.vault.readBinary(f)) : void 0;
  const vars = { note: noteName, date: new Date(f.stat.ctime), orig: f.basename, bytes };
  const dir = folder ? app.vault.getAbstractFileByPath(folder) : app.vault.getRoot();
  const siblings = (dir instanceof import_obsidian13.TFolder ? dir.children : []).filter((x) => x instanceof import_obsidian13.TFile && x !== f);
  if (bytes && dups) {
    const same = [f, ...siblings].filter((x) => x.extension === f.extension);
    const keep = await findSame(tpl, vars, (b) => same.find((x) => x.basename === b) ?? null, async (x) => x === f || await sameBytes(app, x, bytes));
    if (keep && keep !== f) {
      dups.push({ dup: f, keep });
      return false;
    }
  }
  if (matchesTemplate(tpl, f.basename, noteName)) return false;
  const taken = new Set(siblings.map((x) => x.basename));
  const base = pickName(tpl, vars, (b) => taken.has(b));
  if (base === f.basename) return false;
  await moveImage(app, f, at(base));
  return true;
}
function wantsConvert(o, f) {
  return canProcess(f.extension) && (o.target !== "off" || o.limit.mode !== "off" || !!o.recolor && o.recolor !== "off" || /^(heic|heif|tiff?)$/i.test(f.extension));
}
async function runBatch(app, files, o, progress, rename) {
  const r = { done: 0, skipped: 0, failed: [], saved: 0, renamed: 0, nameKept: 0, dups: [] };
  for (let i = 0; i < files.length; i++) {
    if (progress && !progress(i, files.length)) break;
    const f = files[i];
    try {
      if (wantsConvert(o, f)) {
        const saved = await processOne(app, f, o);
        if (saved === null) r.skipped++;
        else {
          r.done++;
          r.saved += saved;
        }
      }
      if (rename) {
        const before = r.dups.length;
        if (await renameOne(app, f, rename.template, rename.prefer, r.dups, rename.inPrefer)) r.renamed++;
        else if (r.dups.length === before) r.nameKept++;
      }
    } catch (err) {
      console.error("[gogoga-image] batch failed", f.path, err);
      r.failed.push(f.path);
    }
  }
  return r;
}
var BatchModal = class extends import_obsidian13.Modal {
  constructor(app, defaults, scope, activeNote, nameTemplate = DEFAULT_TEMPLATE) {
    super(app);
    this.activeNote = activeNote;
    this.nameTemplate = nameTemplate;
    /** 改名：null 是不改 */
    this.rename = null;
    this.running = false;
    this.cancelled = false;
    /** 测试用 */
    this.result = null;
    this.o = { ...defaults, limit: { ...defaults.limit } };
    this.target = scope ?? (activeNote ? { kind: "note", note: activeNote } : { kind: "vault" });
  }
  onOpen() {
    this.modalEl.addClass("ggi-batch");
    this.titleEl.setText(t.batchTitle);
    this.render();
    if (this.activeNote)
      void linkedFiles(this.app, this.activeNote).then((fs) => {
        this.linked = fs;
        if (this.target.kind === "note" && !this.running) {
          this.target = { ...this.target, linked: fs };
          this.render();
        }
      });
  }
  onClose() {
    this.cancelled = true;
    this.contentEl.empty();
  }
  render() {
    const c = this.contentEl;
    c.empty();
    const count = c.createDiv({ cls: "ggi-batch-count" });
    const sync = () => {
      const n = filesIn(this.app, this.target, !!this.rename).length;
      count.setText(t.batchCount(n));
      go.disabled = n === 0 || this.running;
    };
    if (this.target.kind === "files") {
      new import_obsidian13.Setting(c).setName(t.batchScope).setDesc(t.batchScopeFiles(this.target.files.length));
    } else {
      const folderRow = new import_obsidian13.Setting(c).setName(t.batchFolder).setClass("ggi-batch-folder");
      new import_obsidian13.Setting(c).setName(t.batchScope).addDropdown((d) => {
        if (this.activeNote) d.addOption("note", t.batchScopeNote(this.activeNote.basename));
        d.addOption("folder", t.batchScopeFolder);
        d.addOption("vault", t.batchScopeVault);
        d.setValue(this.target.kind).onChange((v) => {
          this.target = v === "note" && this.activeNote ? { kind: "note", note: this.activeNote, linked: this.linked } : v === "folder" ? { kind: "folder", folder: "" } : { kind: "vault" };
          folderRow.settingEl.toggle(v === "folder");
          sync();
        });
      }).settingEl.after(folderRow.settingEl);
      const folders = this.app.vault.getAllLoadedFiles().filter((f) => f instanceof import_obsidian13.TFolder && !f.isRoot()).map((f) => f.path).sort();
      folderRow.addDropdown((d) => {
        d.addOption("", "/");
        for (const p of folders) d.addOption(p, p);
        d.setValue(this.target.kind === "folder" ? this.target.folder : "").onChange((v) => {
          this.target = { kind: "folder", folder: v };
          sync();
        });
      });
      folderRow.settingEl.toggle(this.target.kind === "folder");
    }
    let quality = null;
    let lossy = null;
    new import_obsidian13.Setting(c).setName(t.batchTarget).addDropdown(
      (d) => d.addOptions({ off: t.batchKeepFormat, jpeg: "JPEG", webp: "WebP", png: "PNG" }).setValue(this.o.target).onChange((v) => {
        this.o.target = v;
        quality?.settingEl.toggle(v === "jpeg" || v === "webp");
        lossy?.settingEl.toggle(v !== "off");
      })
    );
    quality = new import_obsidian13.Setting(c).setName(t.settingsQuality).addSlider(
      (s) => s.setLimits(10, 100, 1).setValue(this.o.quality).setDynamicTooltip().onChange((v) => this.o.quality = v)
    );
    quality.settingEl.toggle(this.o.target === "jpeg" || this.o.target === "webp");
    lossy = new import_obsidian13.Setting(c).setName(t.settingsLossy).addToggle((tg) => tg.setValue(this.o.lossy).onChange((v) => this.o.lossy = v));
    lossy.settingEl.toggle(this.o.target !== "off");
    let px = null;
    new import_obsidian13.Setting(c).setName(t.settingsLimit).addDropdown(
      (d) => d.addOptions({ off: t.limitOff, long: t.limitLong, width: t.limitWidth, height: t.limitHeight }).setValue(this.o.limit.mode).onChange((v) => {
        this.o.limit.mode = v;
        if (px) px.disabled = v === "off";
      })
    ).addText((tx) => {
      px = tx.inputEl;
      tx.inputEl.type = "number";
      tx.inputEl.min = "16";
      tx.inputEl.addClass("ggi-batch-px");
      tx.inputEl.disabled = this.o.limit.mode === "off";
      tx.setValue(String(this.o.limit.px)).onChange((v) => {
        const n = Math.round(Number(v));
        if (n >= 16) this.o.limit.px = n;
      });
    });
    new import_obsidian13.Setting(c).setName(t.batchRecolor).addDropdown(
      (d) => d.addOptions({ off: t.batchRecolorOff, gray: t.grayscale, invert: t.invert }).setValue(this.o.recolor ?? "off").onChange((v) => this.o.recolor = v)
    );
    let tplRow = null;
    new import_obsidian13.Setting(c).setName(t.batchRename).setDesc(t.batchRenameDesc).setClass("ggi-batch-rename").addToggle(
      (tg) => tg.setValue(!!this.rename).onChange((v) => {
        this.rename = v ? { template: this.nameTemplate } : null;
        tplRow?.settingEl.toggle(v);
        sync();
      })
    );
    tplRow = new import_obsidian13.Setting(c).setName(t.settingsTemplate).setClass("ggi-batch-template").addText(
      (tx) => tx.setPlaceholder(DEFAULT_TEMPLATE).setValue(this.nameTemplate).onChange((v) => {
        if (this.rename) this.rename.template = v;
      })
    );
    tplRow.settingEl.toggle(!!this.rename);
    c.createDiv({ cls: "ggi-batch-hint", text: t.batchHint });
    const bar = c.createDiv({ cls: "ggi-batch-progress" });
    bar.hide();
    const foot = c.createDiv({ cls: "ggi-batch-foot" });
    const cancel = foot.createEl("button", { text: t.cancel, attr: { type: "button" } });
    cancel.addEventListener("click", () => {
      if (this.running) this.cancelled = true;
      else this.close();
    });
    const go = foot.createEl("button", { cls: "mod-cta ggi-batch-go", text: t.batchGo, attr: { type: "button" } });
    go.addEventListener("click", () => void this.run(bar, go, cancel));
    sync();
  }
  async run(bar, go, cancel) {
    if (this.running) return;
    let files = filesIn(this.app, this.target, !!this.rename);
    if (files.length === 0) return;
    const recolor = !!this.o.recolor && this.o.recolor !== "off";
    if (!this.rename && !recolor && this.o.target === "off" && this.o.limit.mode === "off" && !files.some((f) => /^(heic|heif|tiff?)$/i.test(f.extension))) {
      new import_obsidian13.Notice(t.batchNothing);
      return;
    }
    this.running = true;
    this.cancelled = false;
    go.disabled = true;
    cancel.setText(t.batchStop);
    bar.show();
    const prefer = this.target.kind === "note" ? this.target.note : null;
    if (this.rename) files = prefer ? orderInNote(this.app, prefer, files, this.target.kind === "note" ? this.target.linked : void 0) : [...files].sort((a, b) => a.stat.ctime - b.stat.ctime);
    const converting = recolor || this.o.target !== "off" || this.o.limit.mode !== "off" || files.some((f) => /^(heic|heif|tiff?)$/i.test(f.extension));
    const r = await runBatch(
      this.app,
      files,
      this.o,
      (i, n) => {
        bar.setText(t.batchProgress(i + 1, n));
        return !this.cancelled;
      },
      this.rename ? { ...this.rename, prefer, inPrefer: this.target.kind === "note" ? new Set((this.target.linked ?? []).map((f) => f.path)) : void 0 } : void 0
    );
    this.result = r;
    this.running = false;
    const msg = [
      converting ? t.batchDone(r.done, fmtSize(Math.max(0, r.saved))) : "",
      converting && r.skipped ? t.batchSkipped(r.skipped) : "",
      this.rename ? t.batchRenamed(r.renamed) : "",
      this.rename && r.nameKept ? t.batchNameKept(r.nameKept) : "",
      r.dups.length ? t.batchDupsFound(r.dups.length) : "",
      r.failed.length ? t.batchFailed(r.failed.length) : ""
    ].filter(Boolean).join("\n");
    new import_obsidian13.Notice(msg + (r.failed.length ? "\n" + r.failed.slice(0, 8).join("\n") : ""), r.failed.length ? 12e3 : 6e3);
    this.close();
    if (r.dups.length) confirmMerge(this.app, r.dups);
  }
};
function orderInNote(app, note, files, linked) {
  if (linked) return [...files].sort((a, b) => (linked.indexOf(a) + 1 || 1e9) - (linked.indexOf(b) + 1 || 1e9));
  const cache = app.metadataCache.getFileCache(note);
  const refs = [...cache?.embeds ?? [], ...cache?.links ?? []].sort((a, b) => a.position.start.offset - b.position.start.offset);
  const pos = /* @__PURE__ */ new Map();
  for (const r of refs) {
    const f = app.metadataCache.getFirstLinkpathDest(r.link.replace(/[#^].*$/, ""), note.path);
    if (f && !pos.has(f.path)) pos.set(f.path, pos.size);
  }
  return [...files].sort((a, b) => (pos.get(a.path) ?? 1e9) - (pos.get(b.path) ?? 1e9));
}
function confirmMerge(app, dups) {
  new ConfirmModal(app, t.batchDupsTitle, t.batchDupsDesc(dups.length), t.batchDupsOk(dups.length), async () => {
    let n = 0;
    let notes = 0;
    for (const { dup, keep } of dups) {
      try {
        notes += await mergeImage(app, dup, keep);
        n++;
      } catch (err) {
        console.error("[gogoga-image] merge failed", dup.path, err);
      }
    }
    new import_obsidian13.Notice(t.batchDupsMerged(n, notes));
  }).open();
}

// src/obsidian/grid.ts
var import_obsidian15 = require("obsidian");

// src/obsidian/tiles.ts
var import_obsidian14 = require("obsidian");
var SIDE = 320;
var PARALLEL = 3;
var S4 = null;
async function initTiles(app, pluginDir) {
  const dir = (0, import_obsidian14.normalizePath)(`${pluginDir}/cache/tiles`);
  S4 = { app, dir, have: /* @__PURE__ */ new Map(), queue: [], running: 0, waiting: /* @__PURE__ */ new Map() };
  try {
    const a = app.vault.adapter;
    if (!await a.exists(dir)) await a.mkdir(dir);
    for (const p of (await a.list(dir)).files) {
      const m = /([^/]+)-(\d+)x(\d+)\.webp$/.exec(p);
      if (m) S4.have.set(m[1], [Number(m[2]), Number(m[3])]);
    }
  } catch (err) {
    console.warn("[gogoga-image] tile cache unavailable", err);
  }
}
function stopTiles() {
  S4 = null;
}
function tilePath(key, w, h) {
  return `${S4.dir}/${key}-${w}x${h}.webp`;
}
function cachedTile(f) {
  if (!S4) return null;
  const key = cacheKey(f);
  const d = S4.have.get(key);
  return d ? { url: S4.app.vault.adapter.getResourcePath(tilePath(key, d[0], d[1])), w: d[0], h: d[1] } : null;
}
function knownSize(f) {
  return S4?.have.get(cacheKey(f)) ?? null;
}
function tile(f) {
  const c = cachedTile(f);
  if (c || !S4) return Promise.resolve(c);
  const s = S4;
  const key = cacheKey(f);
  const w = s.waiting.get(key);
  if (w) return w;
  const p = new Promise((done) => {
    s.queue.push({ f, key, done });
    pump();
  });
  s.waiting.set(key, p);
  void p.finally(() => s.waiting.delete(key));
  return p;
}
function cancelTile(f) {
  if (!S4) return;
  const key = cacheKey(f);
  const i = S4.queue.findIndex((q) => q.key === key);
  if (i >= 0) S4.queue.splice(i, 1)[0].done(null);
}
function pump() {
  const s = S4;
  if (!s) return;
  while (s.running < PARALLEL && s.queue.length) {
    const job = s.queue.shift();
    s.running++;
    void make(s, job.f, job.key).then(job.done, () => job.done(null)).finally(() => {
      s.running--;
      pump();
    });
  }
}
async function decodeAny(app, f) {
  const bytes = await app.vault.readBinary(f);
  const ext = f.extension.toLowerCase();
  if (isUndisplayable(ext)) return decode(new Uint8Array(bytes), ext);
  if (ext === "svg") {
    const url = URL.createObjectURL(new Blob([bytes], { type: "image/svg+xml" }));
    try {
      const img = new Image();
      await new Promise((ok, bad) => {
        img.onload = () => ok();
        img.onerror = () => bad(new Error("svg decode failed"));
        img.src = url;
      });
      return { src: img, w: img.naturalWidth || 300, h: img.naturalHeight || 150 };
    } finally {
      URL.revokeObjectURL(url);
    }
  }
  const bmp = await createImageBitmap(new Blob([bytes]));
  return { src: bmp, w: bmp.width, h: bmp.height, close: () => bmp.close() };
}
async function make(s, f, key) {
  try {
    const d = await decodeAny(s.app, f);
    const k = Math.min(1, SIDE / Math.max(d.w, d.h));
    const w = Math.max(1, Math.round(d.w * k));
    const h = Math.max(1, Math.round(d.h * k));
    const c = createEl("canvas");
    c.width = w;
    c.height = h;
    const ctx = c.getContext("2d");
    if (!ctx) return null;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(d.src, 0, 0, w, h);
    d.close?.();
    const blob = await new Promise((r) => c.toBlob(r, "image/webp", 0.8));
    if (!blob || S4 !== s) return null;
    await s.app.vault.adapter.writeBinary(tilePath(key, d.w, d.h), await blob.arrayBuffer());
    s.have.set(key, [d.w, d.h]);
    return { url: s.app.vault.adapter.getResourcePath(tilePath(key, d.w, d.h)), w: d.w, h: d.h };
  } catch (err) {
    console.warn("[gogoga-image] tile failed", f.path, err);
    return null;
  }
}
async function pruneTiles(all = false) {
  const s = S4;
  if (!s) return 0;
  const live = /* @__PURE__ */ new Set();
  if (!all) for (const f of s.app.vault.getFiles()) live.add(cacheKey(f));
  let n = 0;
  for (const [key, d] of [...s.have]) {
    if (live.has(key)) continue;
    try {
      await s.app.vault.adapter.remove(tilePath(key, d[0], d[1]));
      n++;
    } catch {
    }
    s.have.delete(key);
  }
  return n;
}
function tileCount() {
  return S4?.have.size ?? 0;
}

// src/obsidian/grid.ts
var HOLD_MS = 450;
var GAP = 10;
var LABEL = 38;
var HEAD = 34;
var ImageGrid = class {
  constructor(parent, opts) {
    this.opts = opts;
    this.entries = [];
    this.rows = [];
    this.cols = 1;
    this.size = 0;
    /** 这次按下已经算长按了：接下来的 click 不算 */
    this.held = false;
    /** 最近一次按下是不是触屏（长按后格子会重画，换了元素，所以记在这里） */
    this.touch = false;
    this.shown = /* @__PURE__ */ new Map();
    this.raf = 0;
    this.el = parent.createDiv({ cls: "ggi-grid" });
    this.inner = this.el.createDiv({ cls: "ggi-grid-inner" });
    this.el.addEventListener("scroll", () => this.schedule());
    this.ro = new ResizeObserver(() => this.relayout());
    this.ro.observe(this.el);
  }
  destroy() {
    this.ro.disconnect();
    if (this.raf) window.cancelAnimationFrame(this.raf);
    this.el.remove();
  }
  setEntries(entries) {
    this.entries = entries;
    this.relayout(true);
  }
  /**
   * 选中状态、序号变了：原地改看得见的格子（不拆了重建，图不会一闪，GitHub #13）。
   * 角标、第二行小字这些不在这里变，要整个重画用 refresh
   */
  restyle() {
    const o = this.opts;
    for (const [i, row] of this.shown) {
      const files = this.rows[i]?.files;
      if (!files) continue;
      const tiles = row.querySelectorAll(":scope > .ggi-tile");
      files.forEach((f, k) => {
        const el = tiles[k];
        if (!el) return;
        el.toggleClass("is-selected", o.selected(f));
        if (!o.order) return;
        const n = o.order(f);
        let badge = el.querySelector(":scope > .ggi-tile-n");
        if (!n) badge?.remove();
        else {
          if (!badge) {
            badge = createDiv({ cls: "ggi-tile-n" });
            el.querySelector(":scope > .ggi-tile-img")?.after(badge);
          }
          badge.setText(String(n));
        }
      });
    }
  }
  /** 列表内容变了：拆掉看得见的格子重画 */
  refresh() {
    for (const [, el] of this.shown) el.remove();
    this.shown.clear();
    this.draw();
  }
  /** 现在列出的图（测试用） */
  files() {
    return this.entries.flatMap((e) => e.kind === "img" ? [e.file] : []);
  }
  scrollTo(f) {
    const r = this.rows.find((x) => x.files?.includes(f));
    if (!r) return;
    if (r.top < this.el.scrollTop) this.el.scrollTop = r.top;
    else if (r.top + r.h > this.el.scrollTop + this.el.clientHeight) this.el.scrollTop = r.top + r.h - this.el.clientHeight;
  }
  schedule() {
    if (this.raf) return;
    this.raf = window.requestAnimationFrame(() => {
      this.raf = 0;
      this.draw();
    });
  }
  relayout(force = false) {
    const w = this.el.clientWidth - 2 * GAP;
    const cols = Math.max(1, Math.floor((w + GAP) / (this.opts.tile + GAP)));
    const size = Math.max(this.opts.tile, Math.floor((w - (cols - 1) * GAP) / cols));
    if (!force && cols === this.cols && size === this.size && this.rows.length) return this.schedule();
    this.cols = cols;
    this.size = size;
    const rows2 = [];
    let top = GAP;
    let cur = [];
    const flush = () => {
      if (!cur.length) return;
      rows2.push({ top, h: size + LABEL, files: cur });
      top += size + LABEL + GAP;
      cur = [];
    };
    for (const e of this.entries) {
      if (e.kind === "head") {
        flush();
        rows2.push({ top, h: HEAD, head: { text: e.text, count: e.count } });
        top += HEAD;
      } else {
        cur.push(e.file);
        if (cur.length === cols) flush();
      }
    }
    flush();
    this.rows = rows2;
    this.inner.style.height = `${top}px`;
    this.refresh();
  }
  draw() {
    const top = this.el.scrollTop - this.el.clientHeight;
    const bottom = this.el.scrollTop + this.el.clientHeight * 2;
    let lo = 0;
    let hi = this.rows.length;
    while (lo < hi) {
      const m = lo + hi >> 1;
      if (this.rows[m].top + this.rows[m].h < top) lo = m + 1;
      else hi = m;
    }
    const want = /* @__PURE__ */ new Set();
    for (let i = lo; i < this.rows.length && this.rows[i].top <= bottom; i++) want.add(i);
    for (const [i, el] of this.shown) {
      if (want.has(i)) continue;
      el.remove();
      this.shown.delete(i);
      for (const f of this.rows[i]?.files ?? []) cancelTile(f);
    }
    for (const i of want) if (!this.shown.has(i)) this.shown.set(i, this.makeRow(this.rows[i]));
  }
  makeRow(r) {
    const row = this.inner.createDiv({ cls: r.head ? "ggi-grid-head" : "ggi-grid-row" });
    row.style.top = `${r.top}px`;
    row.style.height = `${r.h}px`;
    if (r.head) {
      row.createSpan({ text: r.head.text });
      row.createSpan({ cls: "ggi-grid-head-n", text: String(r.head.count) });
      return row;
    }
    row.style.gridTemplateColumns = `repeat(${this.cols}, ${this.size}px)`;
    for (const f of r.files ?? []) this.makeTile(row, f);
    return row;
  }
  makeTile(row, f) {
    const o = this.opts;
    const el = row.createDiv({ cls: "ggi-tile", attr: { "data-path": f.path, title: f.path } });
    el.toggleClass("is-selected", o.selected(f));
    const box = el.createDiv({ cls: "ggi-tile-img" });
    box.style.height = `${this.size}px`;
    const icon = o.icon?.(f);
    if (icon) fileIcon(box, icon, f.extension);
    const img = icon ? null : box.createEl("img", { attr: { alt: "", draggable: "false" } });
    const c = icon ? null : cachedTile(f);
    if (!img) {
    } else if (c) img.src = c.url;
    else {
      box.addClass("is-loading");
      void tile(f).then((tl) => {
        box.removeClass("is-loading");
        if (tl && img.isConnected) img.src = tl.url;
        else if (!tl) box.addClass("is-broken");
        if (tl && o.sub && sub.isConnected) sub.setText(o.sub(f));
      });
    }
    const n = o.order?.(f);
    if (n) el.createDiv({ cls: "ggi-tile-n", text: String(n) });
    const mark = o.mark?.(f);
    if (mark) el.createDiv({ cls: "ggi-tile-mark", text: mark });
    el.createDiv({ cls: "ggi-tile-name", text: f.name });
    const sub = el.createDiv({ cls: "ggi-tile-sub", text: o.sub?.(f) ?? "" });
    el.addEventListener("click", (e) => {
      if (this.held) {
        this.held = false;
        return;
      }
      o.onClick(f, e);
    });
    if (o.onDblClick) el.addEventListener("dblclick", () => o.onDblClick(f));
    let timer = 0;
    let x0 = 0;
    let y0 = 0;
    const stop = () => {
      window.clearTimeout(timer);
      timer = 0;
    };
    const hold = () => {
      stop();
      if (this.held) return;
      this.held = true;
      o.onLongPress(f);
    };
    if (o.onLongPress) {
      el.addEventListener("pointerdown", (e) => {
        this.touch = e.pointerType === "touch" || e.pointerType === "pen";
        this.held = false;
        if (!this.touch) return;
        x0 = e.clientX;
        y0 = e.clientY;
        timer = window.setTimeout(hold, HOLD_MS);
      });
      el.addEventListener("pointermove", (e) => {
        if (timer && Math.hypot(e.clientX - x0, e.clientY - y0) > 10) stop();
      });
      el.addEventListener("pointerup", stop);
      el.addEventListener("pointercancel", stop);
      el.addEventListener("touchend", (e) => {
        if (this.held && e.cancelable) e.preventDefault();
      });
    }
    if (o.onContext || o.onLongPress)
      el.addEventListener("contextmenu", (e) => {
        e.preventDefault();
        if (o.onLongPress && this.touch) {
          if (!this.held) hold();
          return;
        }
        o.onContext?.(f, e);
      });
  }
};
function fileIcon(parent, icon, ext) {
  const box = parent.createDiv({ cls: "ggi-file-icon" });
  const svg = (0, import_obsidian15.getIcon)(icon) ?? (0, import_obsidian15.getIcon)("file");
  if (svg) box.appendChild(svg);
  box.createDiv({ cls: "ggi-file-ext", text: ext.toUpperCase() });
  return box;
}

// src/obsidian/insert-modal.ts
var import_obsidian20 = require("obsidian");

// src/core/container.ts
var MARKER = /^([-*+]|\d{1,9}[.)])(?=[ \t]|$)/;
var RULE = /^(?:(?:\*[ \t]*){3,}|(?:-[ \t]*){3,}|(?:_[ \t]*){3,})$/;
var OPEN = /^(`{3,}|~{3,})(.*)$/;
function columns(ws, col) {
  let c = col;
  for (const x of ws) c = x === "	" ? c + 4 - c % 4 : c + 1;
  return c - col;
}
function scan(lines2, upto) {
  const out = [];
  let stack = [];
  let fence = null;
  let para = false;
  let start = 0;
  if (lines2[0]?.trimEnd() === "---") {
    const end = lines2.findIndex((l, i) => i > 0 && /^(?:---|\.\.\.)\s*$/.test(l));
    if (end > 0) start = end + 1;
  }
  for (let i = 0; i <= upto && i < lines2.length; i++) {
    const info = { quoteEnd: 0, depth: 0, opened: false, fence: null, edge: null, mark: 0 };
    out.push(info);
    if (i < start) continue;
    const s = lines2[i];
    let at = 0;
    let col = 0;
    let used = 0;
    const blanks = () => {
      const ws = /^[ \t]*/.exec(s.slice(at))[0];
      return { n: columns(ws, col - used) - used, next: at + ws.length };
    };
    const eat = (n) => {
      let left = n;
      while (left > 0 && at < s.length) {
        const w = (s[at] === "	" ? 4 - (col - used) % 4 : 1) - used;
        if (w > left) {
          used += left;
          col += left;
          return;
        }
        left -= w;
        col += w;
        used = 0;
        at++;
      }
    };
    const toText = () => eat(blanks().n);
    const quote = () => {
      toText();
      at++;
      col++;
      used = 0;
      if (s[at] === " " || s[at] === "	") eat(1);
      info.quoteEnd = used ? at + 1 : at;
      info.depth++;
    };
    let kept = 0;
    for (const lv of stack) {
      const b2 = blanks();
      const blank = b2.next >= s.length;
      if (lv.kind === "quote") {
        if (blank || b2.n > 3 || s[b2.next] !== ">") break;
        quote();
      } else if (!blank) {
        if (b2.n < lv.width) break;
        eat(lv.width);
      }
      kept++;
    }
    const lost = kept < stack.length;
    if (fence && !lost) {
      info.fence = fence;
      const b2 = blanks();
      const t2 = s.slice(b2.next).trimEnd();
      if (b2.n <= 3 && t2.length >= fence.size && t2 === fence.char.repeat(t2.length)) {
        info.edge = "close";
        info.mark = b2.next;
        fence = null;
      }
      para = false;
      continue;
    }
    if (fence) {
      fence = null;
      para = false;
    }
    const fresh = [];
    let markerEnd = 0;
    for (; ; ) {
      const b2 = blanks();
      const rest2 = s.slice(b2.next);
      if (!rest2 || b2.n > 3) break;
      if (rest2[0] === ">") {
        quote();
        info.opened = true;
        markerEnd = 0;
        fresh.push({ kind: "quote", width: 0 });
        continue;
      }
      const m = RULE.test(rest2.trimEnd()) ? null : MARKER.exec(rest2);
      if (!m) break;
      toText();
      at += m[1].length;
      col += m[1].length;
      const gap = blanks();
      const empty = gap.next >= s.length;
      const pad2 = empty || gap.n > 4 ? 1 : gap.n;
      eat(pad2);
      info.opened = false;
      markerEnd = at;
      fresh.push({ kind: "item", width: b2.n + m[1].length + pad2 });
    }
    const b = blanks();
    const rest = s.slice(b.next);
    const open = b.n <= 3 ? OPEN.exec(rest) : null;
    const fenced = open && !(open[1][0] === "`" && open[2].includes("`")) ? open : null;
    if (lost && para && rest && !fresh.length && !fenced && !/^#{1,6}(?:[ \t]|$)/.test(rest) && !RULE.test(rest.trimEnd())) continue;
    stack = [...stack.slice(0, kept), ...fresh];
    if (fenced) {
      const inItem = stack.length > 0 && stack[stack.length - 1].kind === "item";
      const lead = s.slice(info.quoteEnd, b.next);
      fence = {
        char: fenced[1][0],
        size: fenced[1].length,
        indent: inItem ? lead.replace(/[^\t]/g, " ") : "",
        onMarker: markerEnd > 0
      };
      info.fence = fence;
      info.edge = "open";
      info.mark = b.next;
      para = false;
      continue;
    }
    para = !!rest && !/^#{1,6}(?:[ \t]|$)/.test(rest) && !RULE.test(rest.trimEnd());
  }
  return out;
}
function quotePrefix(line, info) {
  return line.slice(0, info.quoteEnd).replace(/[^>\t]/g, " ");
}
function placeOf(lines2, infos, p) {
  const s = lines2[p.line];
  const info = infos[p.line];
  const quote = quotePrefix(s, info);
  const f = info.fence;
  const inCode = f && f.indent && (info.edge === null || (info.edge === "open" ? p.ch >= (f.onMarker ? info.mark : 1) : p.ch <= info.mark));
  if (!inCode) return { min: info.quoteEnd, quote, indent: "" };
  let min = info.quoteEnd;
  const want = columns(f.indent, 0);
  while (min < s.length && /[ \t]/.test(s[min]) && columns(s.slice(info.quoteEnd, min), 0) < want) min++;
  return { min: info.edge === "open" && f.onMarker ? info.mark : min, quote, indent: f.indent };
}
var joinPrefix = (quote, indent, text) => text ? quote + indent + text : (quote + indent).trimEnd();
function insertionAt(lines2, from, to, body, listOf) {
  const infos = scan(lines2, Math.max(from.line, to.line));
  const a = placeOf(lines2, infos, from);
  const whole = to.line > from.line && to.ch === 0;
  const b = whole ? { min: 0, quote: "", indent: "" } : placeOf(lines2, infos, to);
  const head = lines2[from.line];
  const info = infos[from.line];
  const start = { line: from.line, ch: Math.max(from.ch, a.min) };
  let end = { line: to.line, ch: Math.max(to.ch, b.min) };
  let before = head.slice(a.min, start.ch);
  let after = lines2[end.line].slice(end.ch);
  let keep = "";
  const title = info.opened && from.line === to.line ? /^[ \t]*\[![^\]]+\][+-]?/.exec(head.slice(info.quoteEnd)) : null;
  if (title && (start.ch === end.ch || start.ch >= info.quoteEnd + title[0].length)) {
    keep = after;
    before = head.slice(info.quoteEnd, start.ch) + after;
    after = "";
    end = { line: from.line, ch: head.length };
  }
  const list = listOf?.(before, after) ?? null;
  const own = list !== null ? list.split("\n") : body;
  const broke = list === null && before.trim() !== "";
  let first = "";
  if (!broke && list === null) {
    if (before === "" && info.quoteEnd > 0 && start.ch === info.quoteEnd && head[info.quoteEnd - 1] === ">") first = " ";
    if (a.indent) {
      const have = head.slice(info.quoteEnd, start.ch);
      if (!have.trim() && columns(have, 0) < columns(a.indent, 0)) first += a.indent.startsWith(have) ? a.indent.slice(have.length) : a.indent;
    }
  }
  const rows2 = own.map((l, i) => i === 0 && !broke ? first + l : joinPrefix(a.quote, a.indent, l));
  let text = keep + (broke ? "\n" : "") + rows2.join("\n");
  if (after.trim()) text += "\n" + b.quote + (to.line === from.line ? a.indent : b.indent);
  return { from: start, to: end, text, last: list !== null ? null : from.line + (broke ? 1 : 0) + own.length - 1 };
}
function pasteAt(lines2, from, to, body, links, width) {
  return insertionAt(lines2, from, to, body, (before, after) => listPasted(before, after, links, width));
}
function innerOf(lines2, line) {
  const info = line >= 0 && line < lines2.length ? scan(lines2, line)[line] : void 0;
  if (!info) return null;
  const strip = new RegExp(`^(?:[ \\t]*>[ \\t]?){${info.depth}}`);
  if (!info.depth) return { inner: lines2, off: 0, info, strip };
  const body = (i) => {
    const m = strip.exec(lines2[i]);
    return m ? lines2[i].slice(m[0].length) : null;
  };
  if (body(line) === null) return null;
  let top = line;
  while (top > 0 && body(top - 1) !== null) top--;
  let end = line;
  while (end + 1 < lines2.length && body(end + 1) !== null) end++;
  const inner = [""];
  for (let i = top; i <= end; i++) inner.push(body(i));
  return { inner, off: top - 1, info, strip };
}
function joinPastedAt(lines2, line, ch, links, last2, caps) {
  const q = innerOf(lines2, line);
  if (!q) return null;
  const { inner, off, info, strip } = q;
  const j = joinPasted(inner, line - off, Math.max(0, ch - info.quoteEnd), links, last2 === void 0 ? void 0 : last2 - off, caps);
  if (!j || !info.depth) return j;
  const quote = quotePrefix(lines2[j.to + off], { ...info, quoteEnd: strip.exec(lines2[j.to + off])[0].length });
  return { from: j.from + off, to: j.to + off, lines: j.lines.map((l) => joinPrefix(quote, "", l)) };
}
function pastBlock(lines2, p) {
  const q = innerOf(lines2, p.line);
  if (!q) return p;
  const ex = expandInline(q.inner);
  const line = p.line - q.off;
  const b = findBlocks(ex.lines).find((x) => !x.list && ex.map[x.start] <= line && line <= ex.map[lastLine(x)]);
  if (!b) return p;
  const end = ex.map[lastLine(b)];
  if (end === ex.map[b.start] || line === ex.map[b.start] && p.ch <= q.info.quoteEnd) return p;
  return { line: end + q.off, ch: lines2[end + q.off].length };
}
function canCaption(lines2, ins, n) {
  if (ins.last === null) return false;
  const text = lines2[ins.from.line].slice(0, ins.from.ch) + ins.text + lines2[ins.to.line].slice(ins.to.ch);
  const all = [...lines2.slice(0, ins.from.line), ...text.split("\n"), ...lines2.slice(ins.to.line + 1)];
  const k = ins.last - n + 1;
  const info = scan(all, k)[k];
  if (info.fence || skipMask(all)[k]) return false;
  const img = parseImgLine(all[k].slice(info.quoteEnd));
  return !!img && !img.prefix;
}
function planPaste(lines2, from, to, links, o) {
  let a = from;
  let b = to;
  if (o.caps && from.line === to.line && from.ch === to.ch) a = b = pastBlock(lines2, from);
  const join = o.join ? joinPastedAt(lines2, a.line, a.ch, links, o.last, o.caps) : null;
  if (join) return { join };
  const body = pastedLines(links, { width: o.width, row: o.row });
  const ins = pasteAt(lines2, a, b, body, links, o.width);
  if (o.table || !o.caps?.caps.some((c) => c.trim()) || !canCaption(lines2, ins, body.length)) return { ins };
  return { ins: pasteAt(lines2, a, b, pastedLines(links, { width: o.width, row: o.row, caps: o.caps }), links, o.width) };
}
function quoteText(lines2, line) {
  if (line < 0 || line >= lines2.length) return "";
  return lines2[line].slice(scan(lines2, line)[line].quoteEnd);
}

// src/obsidian/paste.ts
var import_obsidian19 = require("obsidian");

// src/obsidian/input-modal.ts
var import_obsidian16 = require("obsidian");
var InputModal = class extends import_obsidian16.Modal {
  constructor(app, count, preview, resolve) {
    super(app);
    this.count = count;
    this.preview = preview;
    this.resolve = resolve;
    this.value = "";
    this.done = false;
  }
  onOpen() {
    this.modalEl.addClass("ggi-input-modal");
    const { name, caption } = this.preview("");
    const use = caption === void 0 ? "name" : name === void 0 ? "caption" : "both";
    const text = { name: [t.inputTitle, t.inputTitleMany, t.inputPlaceholder], caption: [t.inputCapTitle, t.inputCapTitleMany, t.inputCapPlaceholder], both: [t.inputBothTitle, t.inputBothTitleMany, t.inputBothPlaceholder] };
    const [title, titleMany, placeholder] = text[use];
    this.titleEl.setText(this.count > 1 ? titleMany(this.count) : title);
    const c = this.contentEl;
    const input = c.createEl("input", { type: "text", cls: "ggi-input-field", attr: { placeholder } });
    const nameHint = use === "caption" ? null : c.createDiv({ cls: "ggi-input-preview" });
    const capHint = use === "name" ? null : c.createDiv({ cls: "ggi-input-preview is-caption" });
    const sync = () => {
      this.value = input.value;
      const p = this.preview(this.value);
      nameHint?.setText(t.inputPreview(p.name ?? ""));
      capHint?.setText(t.inputCapPreview(p.caption ?? ""));
    };
    input.addEventListener("input", sync);
    input.addEventListener("keydown", (ev) => {
      if (ev.isComposing || ev.key !== "Enter") return;
      ev.preventDefault();
      this.finish(this.value);
    });
    sync();
    new import_obsidian16.Setting(c).addButton((b) => b.setButtonText(t.inputSkip).onClick(() => this.finish(""))).addButton(
      (b) => b.setButtonText(t.inputOk).setCta().onClick(() => this.finish(this.value))
    );
    window.setTimeout(() => input.focus(), 0);
  }
  finish(v) {
    this.done = true;
    this.resolve(v.trim());
    this.close();
  }
  onClose() {
    this.contentEl.empty();
    if (!this.done) this.resolve("");
  }
};
function askInput(app, count, preview) {
  return new Promise((resolve) => new InputModal(app, count, preview, resolve).open());
}

// src/obsidian/drawing.ts
var import_obsidian17 = require("obsidian");
var VIEW_TYPE = "excalidraw";
var PASTED_NAME = /^pasted image \d{14}(?:[_ ]\d+)?$/i;
var NOTICE_WAIT = 600;
function activeDrawing(app) {
  const file = app.workspace.getActiveFile();
  if (!file || app.workspace.getActiveViewOfType(import_obsidian17.MarkdownView)?.file === file) return null;
  return app.workspace.getLeavesOfType(VIEW_TYPE).some((l) => l.view instanceof import_obsidian17.FileView && l.view.file === file) ? file : null;
}
function drawingSaver(o) {
  let last2 = Promise.resolve();
  let shrunk = newShrunk();
  let timer = 0;
  const notify = () => {
    const s = shrunk;
    shrunk = newShrunk();
    shrunkNotice(o, s);
  };
  const save2 = async (drawing, data, ext, name, fallback) => {
    window.clearTimeout(timer);
    try {
      const po = drawing.extension === "md" ? o : { ...o, convert: () => ({ ...o.convert(), target: "off" }) };
      return await saveImage(po, new Uint8Array(data), ext, PASTED_NAME.test(name) ? "image" : name, drawing, /* @__PURE__ */ new Date(), shrunk);
    } catch (err) {
      console.error("[gogoga-image] save into drawing failed", err);
      const saved = await fallback();
      new import_obsidian17.Notice(t.drawingFallback + String(err?.message ?? err));
      return saved;
    } finally {
      window.clearTimeout(timer);
      timer = window.setTimeout(notify, NOTICE_WAIT);
    }
  };
  return (...args) => {
    const job = last2.then(() => save2(...args));
    last2 = job.catch(() => void 0);
    return job;
  };
}

// src/obsidian/origins.ts
var import_obsidian18 = require("obsidian");
var S5 = null;
async function initOrigins(app, pluginDir) {
  const file = (0, import_obsidian18.normalizePath)(`${pluginDir}/origins.json`);
  S5 = { app, file, map: {} };
  try {
    if (await app.vault.adapter.exists(file)) S5.map = JSON.parse(await app.vault.adapter.read(file));
  } catch (err) {
    console.warn("[gogoga-image] origins unavailable", err);
  }
}
function stopOrigins() {
  S5 = null;
}
async function save() {
  if (S5) await S5.app.vault.adapter.write(S5.file, JSON.stringify(S5.map));
}
async function recordOrigin(path, url) {
  if (!S5 || !/^https?:\/\//i.test(url)) return;
  S5.map[path] = url;
  await save();
}
function originOf(linkPath2, file) {
  return S5 ? findOrigin(S5.map, linkPath2, file?.path ?? null) : void 0;
}
async function renameOrigin(old, f) {
  if (!S5 || !(old in S5.map)) return;
  S5.map[f.path] = S5.map[old];
  delete S5.map[old];
  await save();
}
async function pruneOrigins() {
  if (!S5) return 0;
  const { app, map } = S5;
  const dangling = /* @__PURE__ */ new Set();
  for (const links of Object.values(app.metadataCache.unresolvedLinks)) for (const l of Object.keys(links)) dangling.add(l);
  let n = 0;
  for (const path of Object.keys(map)) {
    if (app.vault.getAbstractFileByPath(path) instanceof import_obsidian18.TFile) continue;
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
var IMG_NAME = /\.(png|jpe?g|gif|webp|svg|bmp|avif|heic|heif|tiff?)$/i;
var MAX_BYTES = 50 * 1024 * 1024;
function newShrunk() {
  return { n: 0, before: 0, after: 0, lossy: 0, bigger: 0, failed: 0 };
}
function shrunkNotice(o, s) {
  const lines2 = [];
  if (o.notice?.() ?? true) {
    if (s.n > 0 && s.after < s.before) lines2.push(t.pasteShrunk(s.n, fmtSize(s.before), fmtSize(s.after), Math.round((1 - s.after / s.before) * 100)));
    if (s.lossy) lines2.push(t.pasteKeptLossy(s.lossy));
    if (s.bigger) lines2.push(t.pasteKeptBigger(s.bigger));
  }
  if (s.failed) lines2.push(t.pasteKeptFailed(s.failed));
  if (lines2.length) new import_obsidian19.Notice(lines2.join("\n"), lines2.length > 1 || s.lossy || s.failed ? 7e3 : 4e3);
}
function extOf(f) {
  const byMime = extOfMime(f.type);
  if (byMime) return byMime;
  const m = IMG_NAME.exec(f.name);
  return m ? m[1].toLowerCase().replace("jpeg", "jpg").replace("tiff", "tif").replace("heif", "heic") : null;
}
async function saveFolder(o, note, date, ext, folderOverride) {
  const override = folderOverride ? resolveAttachmentFolder(folderOverride) : "";
  if (override) return override;
  const noteFolder = note?.parent && note.parent.path !== "/" ? note.parent.path : "";
  const custom = renderFolder(o.folder(), { note: note ? noteTitle(note.basename) : "", noteFolder, date });
  if (custom !== null) return custom;
  if (note) return folderOf(await o.app.fileManager.getAvailablePathForAttachment(`image.${ext}`, note.path));
  const vault = o.app.vault;
  if (typeof vault.getConfig === "function") return resolveAttachmentFolder(vault.getConfig("attachmentFolderPath"));
  try {
    return resolveAttachmentFolder(folderOf(await o.app.fileManager.getAvailablePathForAttachment(`image.${ext}`, "")));
  } catch {
    return "";
  }
}
async function inputFor(o, note, date, orig, count, caption = "") {
  const tpl = o.template();
  const name = hasInput(tpl);
  const cap = hasInput(caption);
  if (!name && !cap) return void 0;
  return askInput(o.app, count, (input) => {
    const v = { note: note ? noteTitle(note.basename) : "", date, orig: orig || "image", input };
    return { name: name ? renderName(tpl, v, 1) : void 0, caption: cap ? renderCaption(caption, v, 1) : void 0 };
  });
}
async function saveImage(o, raw, rawExt, orig, note, date, shrunk, input, named, folderOverride) {
  const { app } = o;
  const { bytes, ext, changed, kept } = await convert(raw, rawExt, o.convert());
  if (shrunk && changed && bytes.byteLength < raw.byteLength) {
    shrunk.n++;
    shrunk.before += raw.byteLength;
    shrunk.after += bytes.byteLength;
  }
  if (shrunk && kept) shrunk[kept]++;
  const folder = await saveFolder(o, note, date, ext, folderOverride);
  await ensureFolder(app, folder);
  const at = (b) => folder ? `${folder}/${b}.${ext}` : `${b}.${ext}`;
  const vars = { note: note ? noteTitle(note.basename) : "", date, orig: orig || "image", bytes, input };
  if (named) named.vars = vars;
  const fileAt = (b) => {
    const f = app.vault.getAbstractFileByPath(at(b));
    return f instanceof import_obsidian19.TFile ? f : null;
  };
  const same = await findSame(o.template(), vars, fileAt, (f) => sameBytes(app, f, bytes), named);
  if (same) {
    if (named) named.reused = true;
    return same;
  }
  const base = pickName(o.template(), vars, (b) => !!app.vault.getAbstractFileByPath(at(b)), named);
  return app.vault.createBinary(at(base), toBuffer(bytes));
}
async function saveLibraryImages(o, files, folderOverride) {
  const supported = [];
  let skipped = 0;
  for (const file of files) {
    const ext = extOf(file);
    if (ext) supported.push({ file, ext });
    else skipped++;
  }
  if (supported.length === 0) return { saved: [], created: [], skipped, failed: 0 };
  const date = /* @__PURE__ */ new Date();
  const shrunk = newShrunk();
  const orig0 = supported[0].file.name.replace(/\.[^.]+$/, "");
  const input = await inputFor(o, null, date, orig0, supported.length);
  const saved = [];
  const created = [];
  let failed = 0;
  for (const { file, ext } of supported) {
    try {
      const named = {};
      const orig = file.name.replace(/\.[^.]+$/, "");
      const f = await saveImage(o, new Uint8Array(await file.arrayBuffer()), ext, orig, null, date, shrunk, input, named, folderOverride);
      saved.push(f);
      if (!named.reused) created.push(f);
    } catch (err) {
      failed++;
      console.error("[gogoga-image] library save failed", file.name, err);
      new import_obsidian19.Notice(t.pasteFailed + String(err?.message ?? err));
    }
  }
  if (saved.length > 0) shrunkNotice(o, shrunk);
  return { saved, created, skipped, failed };
}
async function savePastedFor(o, file, sourcePath) {
  const saved = await savePastedFile(o, file, sourcePath);
  return saved ? "!" + o.app.fileManager.generateMarkdownLink(saved, sourcePath) : null;
}
async function savePastedFile(o, file, sourcePath) {
  if (!o.enabled()) return null;
  const ext = extOf(file);
  const note = o.app.vault.getAbstractFileByPath(sourcePath);
  if (!ext || !(note instanceof import_obsidian19.TFile)) return null;
  try {
    const shrunk = newShrunk();
    const date = /* @__PURE__ */ new Date();
    const orig = file.name.replace(/\.[^.]+$/, "");
    const input = await inputFor(o, note, date, orig, 1);
    const saved = await saveImage(o, new Uint8Array(await file.arrayBuffer()), ext, orig, note, date, shrunk, input);
    shrunkNotice(o, shrunk);
    return saved;
  } catch (err) {
    console.error("[gogoga-image] paste failed", err);
    return null;
  }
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
  void saveAll(o, files, editor, note, evt instanceof ClipboardEvent);
  return true;
}
async function showWidth(app, file, width) {
  if (width <= 0 || file.extension.toLowerCase() === "svg") return width;
  try {
    const w = (await loadImage(app, file)).naturalWidth;
    return w > 0 && w < width ? 0 : width;
  } catch {
    return width;
  }
}
async function saveAll(o, files, editor, note, paste = false) {
  const { app } = o;
  const links = [];
  const widths2 = [];
  const date = /* @__PURE__ */ new Date();
  const shrunk = newShrunk();
  const caps = [];
  const tpl = o.caption?.() ?? "";
  const fits = tpl && placePasted(o, editor, files.map((_f, i) => `![[${i}.png]]`), 0, paste, files.map(() => CAP_PROBE))?.text.includes(CAP_PROBE);
  const input = await inputFor(o, note, date, files[0].name.replace(/\.[^.]+$/, ""), files.length, fits ? tpl : "");
  for (const f of files) {
    try {
      const named = {};
      const file = await saveImage(o, new Uint8Array(await f.arrayBuffer()), extOf(f), f.name.replace(/\.[^.]+$/, ""), note, date, shrunk, input, named);
      if (tpl && named.vars) caps[links.length] = renderCaption(tpl, named.vars, named.seq ?? links.length + 1);
      links.push("!" + app.fileManager.generateMarkdownLink(file, note.path));
      widths2.push(await showWidth(app, file, o.width?.() ?? 0));
    } catch (err) {
      console.error("[gogoga-image] paste failed", err);
      new import_obsidian19.Notice(t.pasteFailed + String(err?.message ?? err));
    }
  }
  if (links.length === 0) return;
  shrunkNotice(o, shrunk);
  const at = placePasted(o, editor, links, widths2, paste, tpl ? caps : void 0);
  if (!at) {
    editor.replaceSelection(links.join(" "));
    return;
  }
  at.apply();
  if (at.last !== null) remember(editor, at.last);
}
var CAP_PROBE = "\uE000";
function placePasted(o, editor, links, width, paste, caps) {
  const tbl = inTable(editor);
  if (tbl === "cell" || tbl === "row" && paste) return null;
  const row = o.row?.() ?? false;
  const text = editor.getValue();
  const at = editor.getCursor();
  const rec = lastPaste.get(editor);
  const plan2 = planPaste(text.split("\n"), editor.getCursor("from"), editor.getCursor("to"), links, {
    width,
    row,
    join: paste && row && !editor.somethingSelected(),
    last: rec && rec.text === text && rec.line === at.line && rec.ch === at.ch ? rec.last : void 0,
    caps: caps && { caps, alt: o.captionAlt?.() ?? false },
    table: tbl === "row"
  });
  if ("ins" in plan2) return { text: plan2.ins.text, last: plan2.ins.last, apply: () => applyInsertion(editor, plan2.ins) };
  const j = plan2.join;
  const last2 = j.from + j.lines.length - 1;
  return {
    text: j.lines.join("\n"),
    last: last2,
    apply: () => editor.transaction({
      changes: [{ from: { line: j.from, ch: 0 }, to: { line: j.to, ch: editor.getLine(j.to).length }, text: j.lines.join("\n") }],
      selection: { from: { line: last2, ch: j.lines[j.lines.length - 1].length } }
    })
  };
}
function applyInsertion(editor, ins) {
  const same = (a, b) => a.line === b.line && a.ch === b.ch;
  if (same(ins.from, editor.getCursor("from")) && same(ins.to, editor.getCursor("to"))) {
    editor.replaceSelection(ins.text);
    return;
  }
  const rows2 = ins.text.split("\n");
  const end = { line: ins.from.line + rows2.length - 1, ch: rows2[rows2.length - 1].length + (rows2.length === 1 ? ins.from.ch : 0) };
  editor.transaction({ changes: [{ from: ins.from, to: ins.to, text: ins.text }], selection: { from: end } });
}
function inTable(editor) {
  const cm = editor.cm;
  if (cm?.dom.closest(".cm-table-widget, .table-cell-wrapper")) return "cell";
  const at = editor.getCursor("from");
  const all = editor.getValue().split("\n");
  const isRow = (n) => /^\s*\|.*\|\s*$/.test(quoteText(all, n));
  return isRow(at.line) && (isRow(at.line - 1) || isRow(at.line + 1)) ? "row" : null;
}
var lastPaste = /* @__PURE__ */ new WeakMap();
function remember(editor, last2) {
  const at = editor.getCursor();
  lastPaste.set(editor, { text: editor.getValue(), line: at.line, ch: at.ch, last: last2 });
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
  const view = o.app.workspace.getActiveViewOfType(import_obsidian19.MarkdownView);
  const cur = view?.file === note ? view.editor.getValue() : text;
  const urls = [...new Set(findRemote(cur).map((r) => r.url))];
  if (urls.length === 0) {
    new import_obsidian19.Notice(t.localizeNone);
    return;
  }
  await localize(o, note, urls);
}
async function download(url) {
  let bytes;
  if (/^data:/i.test(url)) bytes = decodeDataUrl(url);
  else {
    const r = await (0, import_obsidian19.requestUrl)({ url, method: "GET", throw: false });
    if (r.status < 200 || r.status >= 300) throw new Error(`HTTP ${r.status}`);
    bytes = new Uint8Array(r.arrayBuffer);
  }
  if (!bytes || bytes.byteLength === 0) throw new Error("empty");
  if (bytes.byteLength > MAX_BYTES) throw new Error("too large");
  const ext = sniffExt(bytes);
  if (!ext) throw new Error("not an image");
  if (ext === "svg" && !wellFormedSvg(bytes)) throw new Error("broken svg");
  return { bytes, ext };
}
function wellFormedSvg(bytes) {
  const doc = new DOMParser().parseFromString(new TextDecoder().decode(bytes), "image/svg+xml");
  return !doc.querySelector("parsererror") && doc.documentElement.localName === "svg";
}
async function localize(o, note, urls) {
  const { app } = o;
  const date = /* @__PURE__ */ new Date();
  const done = /* @__PURE__ */ new Map();
  const failed = [];
  const progress = urls.length > 2 ? new import_obsidian19.Notice(t.localizing(urls.length), 0) : null;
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
    new import_obsidian19.Notice(`${t.localizeFailed(failed.length)}
${short.join("\n")}`, 12e3);
  } else if (urls.length > 2) new import_obsidian19.Notice(t.localizeDone(done.size));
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
    if (!editor && l.view instanceof import_obsidian19.MarkdownView && l.view.file === note) editor = l.view.editor;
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
var ATTACH_WINDOW = 10 * 60 * 1e3;
function hookAttachCommand(o) {
  const app = o.app;
  const cmd = app.commands?.commands?.["editor:attach-file"];
  const origCb = cmd?.editorCallback;
  const origSave = app.saveAttachment;
  if (typeof origSave !== "function") return () => {
  };
  const ownSave = Object.prototype.hasOwnProperty.call(app, "saveAttachment");
  const toDrawing = drawingSaver(o);
  let until = 0;
  let live = true;
  const cb = function(...args) {
    until = Date.now() + ATTACH_WINDOW;
    return origCb?.apply(this, args);
  };
  const save2 = async function(name, ext, data, ...rest) {
    const m = live && o.enabled() ? IMG_NAME.exec(`x.${ext}`) : null;
    if (!m) return origSave.call(this, name, ext, data, ...rest);
    const raw = m[1].toLowerCase().replace("jpeg", "jpg").replace("tiff", "tif").replace("heif", "heic");
    const drawing = activeDrawing(app);
    if (drawing) return toDrawing(drawing, data, raw, name, () => origSave.call(this, name, ext, data, ...rest));
    const note = app.workspace.getActiveFile();
    if (Date.now() < until && note && note.extension === "md") {
      try {
        const shrunk = newShrunk();
        const date = /* @__PURE__ */ new Date();
        const input = await inputFor(o, note, date, name, 1);
        const saved = await saveImage(o, new Uint8Array(data), raw, name, note, date, shrunk, input);
        shrunkNotice(o, shrunk);
        return saved;
      } catch (err) {
        console.error("[gogoga-image] attach failed", err);
        new import_obsidian19.Notice(t.pasteFailed + String(err?.message ?? err));
      }
    }
    return origSave.call(this, name, ext, data, ...rest);
  };
  if (cmd && origCb) cmd.editorCallback = cb;
  app.saveAttachment = save2;
  return () => {
    live = false;
    if (cmd?.editorCallback === cb) cmd.editorCallback = origCb;
    if (app.saveAttachment !== save2) return;
    if (ownSave) app.saveAttachment = origSave;
    else delete app.saveAttachment;
  };
}

// src/obsidian/insert-modal.ts
var InsertModal = class extends import_obsidian20.Modal {
  constructor(app, mv, preset = [], picked0 = false) {
    super(app);
    this.mv = mv;
    this.picked0 = picked0;
    // 打开时按默认对齐（主题可以把默认改成居中）
    this.a = defaultAlign(activeDocument.body);
    this.wrap = null;
    this.cap = "";
    this.grid = null;
    this.q = "";
    this.segs = [];
    this.picked = preset.slice();
  }
  /** 测试用 */
  state() {
    return { picked: this.picked.map((f) => f.path), a: this.a, wrap: this.wrap, cap: this.cap, shown: this.grid?.files().map((f) => f.path) ?? [] };
  }
  /** 测试用 */
  set(o) {
    if (o.picked) this.picked = o.picked.map((p) => this.app.vault.getFileByPath(p)).filter((f) => !!f);
    if (o.a) this.a = o.a;
    if (o.wrap !== void 0) this.wrap = o.wrap;
    if (o.cap !== void 0) this.cap = o.cap;
    this.sync();
  }
  onOpen() {
    this.modalEl.addClass("ggi-insert");
    if (this.picked0) this.modalEl.addClass("is-picked");
    if (import_obsidian20.Platform.isPhone) this.modalEl.addClass("is-phone");
    this.titleEl.setText(t.insertTitle);
    const c = this.contentEl;
    if (!this.picked0) {
      const search = c.createEl("input", { cls: "ggi-insert-search", attr: { type: "search", placeholder: t.librarySearch, spellcheck: "false" } });
      search.addEventListener("input", () => {
        this.q = search.value;
        this.fill();
      });
      this.grid = new ImageGrid(c, {
        tile: import_obsidian20.Platform.isPhone ? 96 : 120,
        selected: (f) => this.picked.includes(f),
        order: (f) => {
          const i = this.picked.indexOf(f);
          return i >= 0 && this.picked.length > 1 ? i + 1 : null;
        },
        sub: (f) => {
          const d = knownSize(f);
          return (d ? `${d[0]}\xD7${d[1]} \xB7 ` : "") + fmtSize(f.stat.size);
        },
        onClick: (f) => {
          const i = this.picked.indexOf(f);
          if (i >= 0) this.picked.splice(i, 1);
          else this.picked.push(f);
          this.sync();
        },
        onDblClick: (f) => {
          if (!this.picked.includes(f)) this.picked.push(f);
          this.insert();
        }
      });
      this.grid.el.addClass("ggi-insert-grid");
      if (!import_obsidian20.Platform.isMobile) window.setTimeout(() => search.focus(), 0);
    }
    const opts = c.createDiv({ cls: "ggi-insert-opts" });
    const seg = (label, items, get, set) => {
      const row = opts.createDiv({ cls: "ggi-insert-row" });
      row.createSpan({ cls: "ggi-insert-label", text: label });
      const g = row.createDiv({ cls: "ggi-seg" });
      for (const [v, text, icon] of items) {
        const b = g.createEl("button", { cls: "ggi-seg-btn", attr: { type: "button", "data-v": v, "aria-label": text } });
        if (icon) (0, import_obsidian20.setIcon)(b, icon);
        else b.setText(text);
        b.addEventListener("click", () => {
          set(v);
          this.sync();
        });
      }
      this.segs.push({ row, get });
      return row;
    };
    seg(
      t.insertAlign,
      [
        ["left", t.alignLeft, "align-left"],
        ["center", t.alignCenter, "align-center"],
        ["right", t.alignRight, "align-right"]
      ],
      () => this.wrap ? "" : this.a,
      (v) => {
        this.a = v;
        this.wrap = null;
      }
    ).addClass("ggi-insert-align");
    this.wrapRow = seg(
      t.insertWrap,
      [
        ["none", t.unwrap, ""],
        ["left", t.wrapLeft, "panel-left"],
        ["right", t.wrapRight, "panel-right"]
      ],
      () => this.wrap ?? "none",
      (v) => this.wrap = v === "none" ? null : v
    );
    this.wrapRow.addClass("ggi-insert-wrap");
    const capRow = opts.createDiv({ cls: "ggi-insert-row" });
    capRow.createSpan({ cls: "ggi-insert-label", text: t.caption });
    const cap = capRow.createEl("input", { cls: "ggi-insert-cap", attr: { type: "text", placeholder: t.insertCapPlaceholder } });
    cap.value = this.cap;
    cap.addEventListener("input", () => this.cap = cap.value);
    const foot = c.createDiv({ cls: "ggi-insert-foot" });
    foot.createDiv({ cls: "ggi-insert-hint", text: t.insertHint(ROW_MAX2) });
    foot.createEl("button", { text: t.cancel, attr: { type: "button" } }).addEventListener("click", () => this.close());
    this.go = foot.createEl("button", { cls: "mod-cta ggi-insert-go", attr: { type: "button" } });
    this.go.addEventListener("click", () => this.insert());
    this.scope.register(["Mod"], "Enter", (e) => {
      e.preventDefault();
      this.insert();
      return false;
    });
    if (this.picked0) {
      this.scope.register([], "Enter", (e) => {
        if (e.isComposing) return true;
        e.preventDefault();
        this.insert();
        return false;
      });
      if (!import_obsidian20.Platform.isMobile) window.setTimeout(() => cap.focus(), 0);
    }
    this.fill();
    this.sync();
  }
  onClose() {
    this.grid?.destroy();
    this.contentEl.empty();
  }
  fill() {
    if (!this.grid) return;
    const words = this.q.toLowerCase().split(/\s+/).filter(Boolean);
    const fs = this.app.vault.getFiles().filter((f) => IMAGE_EXT.has(f.extension.toLowerCase()) && !/^(heic|heif|tiff?)$/i.test(f.extension)).filter((f) => words.every((w) => f.path.toLowerCase().includes(w))).sort((a, b) => b.stat.mtime - a.stat.mtime);
    this.grid.setEntries(fs.map((file) => ({ kind: "img", file })));
  }
  sync() {
    const n = this.picked.length;
    this.go.setText(n > 1 ? t.insertGoN(n) : t.insertGo);
    this.go.disabled = n === 0;
    this.wrapRow.toggle(n <= 1);
    if (n > 1) this.wrap = null;
    for (const { row, get } of this.segs) {
      const v = get();
      for (const b of Array.from(row.querySelectorAll(".ggi-seg-btn"))) b.toggleClass("is-active", b.dataset.v === v);
    }
    this.grid?.restyle();
  }
  insert() {
    if (!this.picked.length) return;
    const note = this.mv.file;
    if (!note) return void new import_obsidian20.Notice(t.libraryNoNote);
    const links = this.picked.map((f) => "!" + this.app.fileManager.generateMarkdownLink(f, note.path));
    const a = this.wrap || this.a === defaultAlign(activeDocument.body) ? void 0 : this.a;
    const lines2 = buildInsert(links, { a, wrap: this.wrap ?? void 0, cap: this.cap });
    insertLines(this.mv.editor, lines2);
    this.close();
    void this.app.workspace.revealLeaf(this.mv.leaf).then(() => {
      this.app.workspace.setActiveLeaf(this.mv.leaf, { focus: !import_obsidian20.Platform.isMobile });
      if (!import_obsidian20.Platform.isMobile) this.mv.editor.focus();
    });
  }
};
function insertLines(editor, lines2) {
  applyInsertion(editor, insertionAt(editor.getValue().split("\n"), editor.getCursor("from"), editor.getCursor("to"), lines2));
}

// src/obsidian/library.ts
var LIBRARY_VIEW = "gogoga-image-library";
var ALL_EXT = /* @__PURE__ */ new Set([...IMAGE_EXT, ...ATTACH_EXT]);
function iconFor(ext) {
  const e = ext.toLowerCase();
  if (e === "pdf" || e === "epub") return "file-text";
  if (/^(mp3|wav|m4a|ogg|flac|aac|opus)$/.test(e)) return "file-audio";
  if (/^(mp4|webm|mov|mkv|avi|m4v|ogv|3gp)$/.test(e)) return "file-video";
  if (/^(xls|xlsx|ods|numbers|csv)$/.test(e)) return "file-spreadsheet";
  if (/^(zip|rar|7z|gz|tar)$/.test(e)) return "file-archive";
  if (/^(ppt|pptx|odp|key)$/.test(e)) return "presentation";
  return "file-text";
}
function isEditableEl(el) {
  if (!el) return false;
  if (el.closest("input, select, textarea")) return true;
  return el.instanceOf(HTMLElement) && el.isContentEditable;
}
var KINDS = ["image", "other"];
var SORTS = ["new", "old", "big", "small", "name", "refs"];
var GROUPS = ["none", "folder", "month", "type"];
var NOTE_OPT = "\0note";
function noteImages(app, note, exts = IMAGE_EXT) {
  const cache = app.metadataCache.getFileCache(note);
  const refs = [...cache?.embeds ?? [], ...cache?.links ?? []].sort((a, b) => a.position.start.offset - b.position.start.offset);
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  for (const r of refs) {
    const f = app.metadataCache.getFirstLinkpathDest(r.link.replace(/[#^].*$/, ""), note.path);
    if (!f || seen.has(f.path) || !exts.has(f.extension.toLowerCase())) continue;
    seen.add(f.path);
    out.push(f);
  }
  return out;
}
function allImages(app, exts = IMAGE_EXT) {
  return app.vault.getFiles().filter((f) => exts.has(f.extension.toLowerCase()));
}
function refsOf(app, f) {
  const out = [];
  for (const [src, targets] of Object.entries(app.metadataCache.resolvedLinks)) {
    if (!targets[f.path]) continue;
    const note = app.vault.getAbstractFileByPath(src);
    if (!(note instanceof import_obsidian21.TFile)) continue;
    const cache = app.metadataCache.getFileCache(note);
    const lines2 = /* @__PURE__ */ new Set();
    for (const r of [...cache?.embeds ?? [], ...cache?.links ?? []]) {
      const dest = app.metadataCache.getFirstLinkpathDest(r.link.replace(/[#^].*$/, ""), src);
      if (dest === f) lines2.add(r.position.start.line);
    }
    if (lines2.size === 0) out.push({ note, line: 0 });
    for (const line of [...lines2].sort((a, b) => a - b)) out.push({ note, line });
  }
  return out.sort((a, b) => a.note.path.localeCompare(b.note.path) || a.line - b.line);
}
var LibraryView = class extends import_obsidian21.ItemView {
  constructor(leaf, host) {
    super(leaf);
    this.host = host;
    /** 主区域里的标签页：Esc 时 Obsidian 不会把前台切回最近的笔记 */
    this.navigation = true;
    this.q = "";
    this.folder = "";
    /** 只看这篇笔记里的图（路径）；空 = 全库。跟着切到的笔记走 */
    this.note = "";
    this.filter = "all";
    this.sort = "new";
    this.group = "none";
    /** 看图片还是其他附件 */
    this.kind = "image";
    this.selected = /* @__PURE__ */ new Set();
    this.order = [];
    this.anchor = null;
    this.focus = null;
    /** 触屏多选：长按进入，之后点一下是加 / 减 */
    this.picking = false;
    this.list = [];
    this.refs = /* @__PURE__ */ new Map();
    this.unused = null;
    this.scanning = null;
    /** 排序、分组下拉：看本篇笔记时按笔记里的先后排，这两个用不上 */
    this.ordered = [];
    this.addQueue = Promise.resolve();
    this.reload = (0, import_obsidian21.debounce)(() => this.rebuild(), 250, true);
  }
  getViewType() {
    return LIBRARY_VIEW;
  }
  getDisplayText() {
    return t.libraryTitle;
  }
  getIcon() {
    return "images";
  }
  /** 测试用 */
  state() {
    return {
      kind: this.kind,
      note: this.note,
      picking: this.picking,
      shown: this.list.map((f) => f.path),
      ignored: [...this.host.cleanupIgnored()].sort(),
      selected: [...this.selected],
      unused: this.unused ? [...this.unused].sort() : null,
      focus: this.focus,
      groups: [...this.contentEl.querySelectorAll(".ggi-grid-head > span:first-child")].map((e) => e.textContent ?? "")
    };
  }
  async onOpen() {
    this.restorePrefs();
    const root = this.contentEl;
    root.empty();
    root.addClass("ggi-lib");
    root.toggleClass("is-other", this.kind === "other");
    root.tabIndex = -1;
    root.addEventListener("pointerdown", (e) => {
      if (!e.target.closest("input, select, textarea, button, a")) root.focus({ preventScroll: true });
    });
    if (import_obsidian21.Platform.isPhone) {
      root.addClass("is-phone");
      const sync = () => {
        const cs = getComputedStyle(this.containerEl);
        root.style.setProperty("--ggi-top", cs.getPropertyValue("--view-top-spacing").trim() || "0px");
        root.style.setProperty("--ggi-bottom", cs.getPropertyValue("--view-bottom-spacing").trim() || "0px");
      };
      sync();
      this.registerEvent(this.app.workspace.on("css-change", sync));
      this.registerEvent(this.app.workspace.on("resize", sync));
    }
    const bar = root.createDiv({ cls: "ggi-lib-bar" });
    this.searchEl = bar.createEl("input", { cls: "ggi-lib-search", attr: { type: "search", placeholder: t.librarySearch, spellcheck: "false" } });
    this.searchEl.addEventListener("input", () => {
      this.q = this.searchEl.value;
      this.rebuild();
    });
    const filters = bar.createDiv({ cls: "ggi-lib-filters" });
    this.folderSel = filters.createEl("select", { cls: "dropdown ggi-lib-folder" });
    this.folderSel.addEventListener("change", () => {
      const v = this.folderSel.value;
      if (v === NOTE_OPT) {
        this.note = this.host.lastNote()?.path ?? "";
        this.folder = "";
      } else {
        this.note = "";
        this.folder = v;
      }
      this.rebuild();
      if (v !== NOTE_OPT) this.savePrefs();
    });
    const sel = (cls, opts, get, set, remember2 = true) => {
      const s = filters.createEl("select", { cls: `dropdown ${cls}` });
      for (const [v, label] of Object.entries(opts)) s.createEl("option", { value: v, text: label });
      s.value = get();
      s.addEventListener("change", () => {
        set(s.value);
        this.rebuild();
        if (remember2) this.savePrefs();
      });
      return s;
    };
    sel("ggi-lib-kind", { image: t.kindImages, other: t.kindOther }, () => this.kind, (v) => this.setKind(v, false));
    this.filterSel = sel("ggi-lib-filter", { all: t.libraryAll, unused: t.libraryUnused, used: t.libraryUsed, ignored: t.libraryIgnored }, () => this.filter, (v) => this.setFilter(v, false), false);
    sel(
      "ggi-lib-sort",
      { new: t.sortNew, old: t.sortOld, big: t.sortBig, small: t.sortSmall, name: t.sortName, refs: t.sortRefs },
      () => this.sort,
      (v) => this.sort = v
    );
    this.ordered = [this.contentEl.querySelector(".ggi-lib-sort")];
    sel("ggi-lib-group", { none: t.groupNone, folder: t.groupFolder, month: t.groupMonth, type: t.groupType }, () => this.group, (v) => this.group = v);
    this.ordered.push(this.contentEl.querySelector(".ggi-lib-group"));
    this.countEl = filters.createDiv({ cls: "ggi-lib-count" });
    const uploadBtn = filters.createEl("button", { cls: "ggi-lib-upload", attr: { type: "button", "aria-label": t.libraryUpload } });
    (0, import_obsidian21.setIcon)(uploadBtn.createSpan({ cls: "ggi-lib-upload-icon" }), "upload");
    uploadBtn.createSpan({ text: t.libraryUpload });
    const uploadInput = bar.createEl("input", {
      cls: "ggi-lib-upload-input",
      attr: { type: "file", accept: "image/*", multiple: "true", tabindex: "-1", "aria-hidden": "true" }
    });
    uploadBtn.addEventListener("click", () => {
      uploadInput.value = "";
      uploadInput.click();
    });
    uploadInput.addEventListener("change", () => {
      const picked = Array.from(uploadInput.files ?? []);
      uploadInput.value = "";
      if (picked.length) void this.addFiles(picked);
    });
    this.banner = root.createDiv({ cls: "ggi-lib-banner" });
    this.banner.hide();
    const body = root.createDiv({ cls: "ggi-lib-body" });
    this.grid = new ImageGrid(body, {
      tile: import_obsidian21.Platform.isPhone ? 104 : 140,
      selected: (f) => this.selected.has(f.path),
      icon: (f) => this.isOther(f) ? iconFor(f.extension) : null,
      sub: (f) => {
        const d = knownSize(f);
        return (d ? `${d[0]}\xD7${d[1]} \xB7 ` : "") + fmtSize(f.stat.size);
      },
      mark: (f) => this.isIgnored(f) ? t.libraryIgnored : this.unused?.has(f.path) ? t.libraryUnusedMark : null,
      onClick: (f, e) => this.click(f, e),
      onDblClick: (f) => {
        if (!this.picking) this.view(f);
      },
      onLongPress: (f) => this.longPress(f),
      onContext: (f, e) => {
        if (!this.selected.has(f.path)) this.click(f, new MouseEvent("click"));
        this.contextMenu(e);
      }
    });
    this.detail = body.createDiv({ cls: "ggi-lib-detail" });
    this.scope = new import_obsidian21.Scope(this.app.scope);
    const viewing = () => !!(root.doc.querySelector(".ggi-lightbox") || activeDocument.querySelector(".ggi-lightbox"));
    this.registerDomEvent(root, "paste", (evt) => {
      if (evt.defaultPrevented || viewing()) return;
      if (isEditableEl(evt.target) || isEditableEl(root.doc.activeElement)) return;
      const dt = evt.clipboardData;
      if (!dt) return;
      const files = Array.from(dt.files);
      if (files.length === 0 || files.some((f) => !extOf(f))) return;
      evt.preventDefault();
      void this.addFiles(files);
    });
    this.scope.register(["Mod"], "a", (e) => {
      if (viewing() || e.target?.instanceOf?.(HTMLInputElement)) return true;
      this.selectPaths(this.list.map((f) => f.path));
      return false;
    });
    this.scope.register([], "Escape", () => {
      if (viewing() || !this.selected.size) return true;
      this.selectPaths([]);
      return false;
    });
    for (const key of ["Delete", "Backspace"])
      this.scope.register([], key, (e) => {
        if (viewing() || e.target?.instanceOf?.(HTMLInputElement) || !this.selected.size) return true;
        this.trash(this.picked());
        return false;
      });
    const changed = (f) => {
      if (f instanceof import_obsidian21.TFile && ALL_EXT.has(f.extension.toLowerCase())) this.reload();
    };
    this.registerEvent(this.app.vault.on("create", changed));
    this.registerEvent(this.app.vault.on("delete", changed));
    this.registerEvent(
      this.app.vault.on("rename", (f, old) => {
        if (this.selected.delete(old)) this.selected.add(f.path);
        if (this.focus === old) this.focus = f.path;
        changed(f);
      })
    );
    this.registerEvent(this.app.vault.on("modify", changed));
    this.registerEvent(
      this.app.workspace.on("active-leaf-change", (leaf) => {
        if (leaf === this.leaf && !root.contains(root.doc.activeElement) && !root.doc.querySelector(".modal-container")) {
          root.focus({ preventScroll: true });
        }
        const f = leaf?.view instanceof import_obsidian21.MarkdownView ? leaf.view.file : null;
        if (!f) return;
        if (this.note && f.path !== this.note) this.note = f.path;
        this.reload();
      })
    );
    this.registerEvent(
      this.app.metadataCache.on("resolved", () => {
        if (this.unused) void this.scan();
        this.reload();
      })
    );
    this.rebuild();
  }
  async onClose() {
    this.grid?.destroy();
  }
  /** 打开时恢复上次的类型、文件夹、排序、分组；记住的文件夹没了 rebuild 会回到全部 */
  restorePrefs() {
    const p = this.host.libraryPrefs();
    if (!p) return;
    if (p.kind && KINDS.includes(p.kind)) this.kind = p.kind;
    if (typeof p.folder === "string") this.folder = p.folder;
    if (p.sort && SORTS.includes(p.sort)) this.sort = p.sort;
    if (p.group && GROUPS.includes(p.group)) this.group = p.group;
  }
  /** 用户在下拉里改了类型、文件夹、排序、分组：记下来（rebuild 之后，文件夹没了的话记成全部） */
  savePrefs() {
    this.host.saveLibraryPrefs({ kind: this.kind, folder: this.folder, sort: this.sort, group: this.group });
  }
  /** 只看这篇笔记里的图（命令「查看本篇笔记的图片」） */
  showNote(note) {
    this.note = note.path;
    this.folder = "";
    if (this.filter !== "all") this.setFilter("all", false);
    this.rebuild();
  }
  /** 切换看图片还是其他附件；选中的清掉 */
  setKind(k, rebuild = true) {
    if (k === this.kind) return;
    this.kind = k;
    const s = this.contentEl.querySelector(".ggi-lib-kind");
    if (s) s.value = k;
    this.contentEl.toggleClass("is-other", k === "other");
    this.selected.clear();
    this.order = [];
    this.focus = this.anchor = null;
    this.setPicking(false);
    if (rebuild) this.rebuild();
  }
  /** 串行处理上传 / 粘贴，避免并发抢 {序号} 或叠加 {输入} 弹窗 */
  addFiles(files) {
    const run = () => this.doAddFiles(files);
    this.addQueue = this.addQueue.then(run, run);
    return this.addQueue;
  }
  async doAddFiles(files) {
    if (!files.length) return;
    const folderOverride = !this.note && this.folder ? this.folder : void 0;
    const res = await saveLibraryImages(this.host.pasteOpts(), files, folderOverride);
    if (res.saved.length) {
      if (this.kind === "other") {
        this.setKind("image", false);
        this.savePrefs();
      }
      if (this.unused) {
        for (const f of res.created) this.unused.add(f.path);
      }
      this.rebuild();
      const visible = res.saved.filter((f) => this.list.includes(f));
      if (visible.length) {
        this.selectPaths(visible.map((f) => f.path));
        this.grid.scrollTo(visible[0]);
      }
      new import_obsidian21.Notice(res.skipped ? t.libraryAddedSkipped(res.saved.length, res.skipped) : t.libraryAdded(res.saved.length));
    } else if (res.skipped && !res.failed) {
      new import_obsidian21.Notice(t.libraryUploadUnsupported);
    }
  }
  exts() {
    return this.kind === "other" ? ATTACH_EXT : IMAGE_EXT;
  }
  isOther(f) {
    return !IMAGE_EXT.has(f.extension.toLowerCase());
  }
  /** 切到「未引用」：要先扫一遍全库（读笔记、白板原文） */
  setFilter(f, rebuild = true) {
    this.filter = f;
    if (f === "unused" && !this.unused) void this.scan();
    if (rebuild) this.rebuild();
  }
  /** 扫完了的 Promise（测试用） */
  whenScanned() {
    return this.scanning ?? Promise.resolve();
  }
  scan() {
    if (this.scanning) return this.scanning;
    this.banner.show();
    this.banner.empty();
    this.banner.createSpan({ text: t.cleanupScanning });
    this.scanning = findUnused(this.app, ALL_EXT).then((fs) => {
      this.unused = new Set(fs.map((f) => f.path));
    }).finally(() => {
      this.scanning = null;
      this.rebuild();
    });
    return this.scanning;
  }
  isIgnored(f) {
    return this.host.cleanupIgnored().has(f.path);
  }
  refreshIgnored() {
    queueMicrotask(() => this.rebuild());
  }
  rebuild() {
    if (!this.grid) return;
    const all = allImages(this.app, this.exts());
    const showIgnored = this.filter === "ignored" || all.some((f) => this.isIgnored(f));
    const option = this.filterSel.querySelector('option[value="ignored"]');
    if (showIgnored && !option) this.filterSel.createEl("option", { value: "ignored", text: t.libraryIgnored });
    if (!showIgnored) option?.remove();
    this.filterSel.value = this.filter;
    this.refs = /* @__PURE__ */ new Map();
    for (const targets of Object.values(this.app.metadataCache.resolvedLinks))
      for (const p of Object.keys(targets)) this.refs.set(p, (this.refs.get(p) ?? 0) + 1);
    const folders = /* @__PURE__ */ new Set();
    for (const f of all) for (let p = folderOf(f.path); p; p = folderOf(p)) folders.add(p);
    const want = [...folders].sort((a, b) => a.localeCompare(b));
    const noteFile = this.note ? this.app.vault.getAbstractFileByPath(this.note) : null;
    if (this.note && !(noteFile instanceof import_obsidian21.TFile)) this.note = "";
    const cur = noteFile instanceof import_obsidian21.TFile ? noteFile : this.host.lastNote();
    const opts = [["", t.libraryAllFolders], ...cur ? [[NOTE_OPT, t.libraryThisNote(cur.basename)]] : [], ...want.map((p) => [p, p])];
    const have = Array.from(this.folderSel.options);
    if (have.length !== opts.length || opts.some(([v, l], i) => have[i].value !== v || have[i].text !== l)) {
      this.folderSel.empty();
      for (const [v, l] of opts) this.folderSel.createEl("option", { value: v, text: l });
    }
    if (this.folder && !folders.has(this.folder)) this.folder = "";
    this.folderSel.value = this.note ? NOTE_OPT : this.folder;
    this.contentEl.toggleClass("is-note", !!this.note);
    for (const s of this.ordered) s.disabled = !!this.note;
    const words = this.q.toLowerCase().split(/\s+/).filter(Boolean);
    const source = noteFile instanceof import_obsidian21.TFile ? noteImages(this.app, noteFile, this.exts()) : all;
    let skipped = 0;
    let list = source.filter((f) => {
      if (this.folder && !f.path.startsWith(this.folder + "/")) return false;
      if (words.length && !words.every((w) => f.path.toLowerCase().includes(w))) return false;
      if (this.filter === "ignored") return this.isIgnored(f);
      if (this.filter === "unused") {
        if (!this.unused?.has(f.path)) return false;
        if (this.isIgnored(f)) {
          skipped++;
          return false;
        }
      }
      if (this.filter === "used") return (this.refs.get(f.path) ?? 0) > 0;
      return true;
    });
    const by = {
      new: (a, b) => b.stat.mtime - a.stat.mtime,
      old: (a, b) => a.stat.mtime - b.stat.mtime,
      big: (a, b) => b.stat.size - a.stat.size,
      small: (a, b) => a.stat.size - b.stat.size,
      name: (a, b) => a.name.localeCompare(b.name, void 0, { numeric: true }),
      refs: (a, b) => (this.refs.get(b.path) ?? 0) - (this.refs.get(a.path) ?? 0)
    };
    const cmp = (a, b) => by[this.sort](a, b) || a.path.localeCompare(b.path);
    const keyOf = (f) => {
      if (this.group === "folder") return folderOf(f.path) || "/";
      if (this.group === "type") return f.extension.toUpperCase();
      const d = new Date(f.stat.mtime);
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    };
    const entries = [];
    if (this.note) {
      for (const f of list) entries.push({ kind: "img", file: f });
    } else if (this.group === "none") {
      list.sort(cmp);
      for (const f of list) entries.push({ kind: "img", file: f });
    } else {
      const groups = /* @__PURE__ */ new Map();
      for (const f of list) {
        const k = keyOf(f);
        if (!groups.has(k)) groups.set(k, []);
        groups.get(k).push(f);
      }
      const keys = [...groups.keys()].sort((a, b) => this.group === "month" ? b.localeCompare(a) : a.localeCompare(b));
      list = [];
      for (const k of keys) {
        const fs = groups.get(k).sort(cmp);
        entries.push({ kind: "head", text: k, count: fs.length });
        for (const f of fs) entries.push({ kind: "img", file: f });
        list.push(...fs);
      }
    }
    this.list = list;
    const live = new Set((this.filter === "ignored" || this.filter === "unused" ? list : all).map((f) => f.path));
    for (const p of [...this.selected]) if (!live.has(p)) this.selected.delete(p);
    this.order = this.order.filter((p) => this.selected.has(p));
    if (this.focus && !live.has(this.focus)) this.focus = null;
    if (this.anchor && !live.has(this.anchor)) this.anchor = null;
    if (this.picking && !this.selected.size) this.setPicking(false);
    this.grid.setEntries(entries);
    const total = list.reduce((s, f) => s + f.stat.size, 0);
    this.countEl.setText((this.kind === "other" ? t.otherCount : t.libraryCount)(list.length, fmtSize(total)));
    this.renderBanner(list, total, skipped);
    this.renderDetail();
  }
  renderBanner(list, total, skipped) {
    const b = this.banner;
    if (this.scanning) return;
    b.empty();
    if (this.filter !== "unused" && this.filter !== "ignored") return void b.hide();
    b.show();
    const other = this.kind === "other";
    if (this.filter === "ignored") return void b.createSpan({ text: t.libraryIgnoredCount(list.length, other) });
    if (list.length) b.createSpan({ text: (other ? t.otherFound : t.cleanupFound)(list.length, fmtSize(total)) });
    else if (!skipped) b.createSpan({ text: other ? t.otherNone : t.cleanupNone });
    if (skipped) b.createEl("button", { cls: "ggi-lib-show-ignored", text: t.libraryIgnoredCount(skipped, other) }).addEventListener("click", () => this.setFilter("ignored"));
    if (!list.length) return;
    b.createSpan({ cls: "ggi-lib-banner-hint", text: this.permanent() ? t.cleanupPermanentHint : t.cleanupTrashHint });
    b.createEl("button", { cls: "mod-warning ggi-lib-trash-all", text: this.permanent() ? t.cleanupDelete(list.length) : t.cleanupTrash(list.length) }).addEventListener(
      "click",
      () => this.trash(list.slice(), true)
    );
  }
  picked() {
    return this.list.filter((f) => this.selected.has(f.path));
  }
  /** 测试用：直接选中 */
  selectPaths(paths) {
    if (!paths.length) this.setPicking(false);
    this.selected = new Set(paths);
    this.order = paths.slice();
    this.focus = paths.length ? paths[paths.length - 1] : null;
    this.anchor = this.focus;
    this.grid.restyle();
    this.renderDetail();
  }
  setPicking(on) {
    this.picking = on;
    this.contentEl.toggleClass("is-picking", on);
  }
  /** 触屏长按：没在多选就进入多选、加上这张；已经在多选就弹菜单 */
  longPress(f) {
    if (this.picking) {
      if (!this.selected.has(f.path)) this.click(f, new MouseEvent("click"));
      const r = this.contentEl.querySelector(`.ggi-tile[data-path="${CSS.escape(f.path)}"]`)?.getBoundingClientRect();
      this.contextMenu(new MouseEvent("contextmenu", { clientX: r ? r.left + r.width / 2 : 0, clientY: r ? r.top + r.height / 2 : 0 }));
      return;
    }
    this.setPicking(true);
    if (!this.selected.has(f.path)) {
      this.selected.add(f.path);
      this.order.push(f.path);
    }
    this.focus = this.anchor = f.path;
    this.grid.restyle();
    this.renderDetail();
  }
  click(f, e) {
    const multi = e.metaKey || e.ctrlKey || this.picking;
    if (e.shiftKey && this.anchor) {
      const a = this.list.findIndex((x) => x.path === this.anchor);
      const b = this.list.indexOf(f);
      if (a >= 0 && b >= 0) {
        const range = this.list.slice(Math.min(a, b), Math.max(a, b) + 1).map((x) => x.path);
        if (!multi) this.selected.clear();
        for (const p of range) this.selected.add(p);
        this.order = [...this.selected];
      }
    } else if (multi) {
      if (this.selected.delete(f.path)) this.order = this.order.filter((p) => p !== f.path);
      else {
        this.selected.add(f.path);
        this.order.push(f.path);
      }
      this.anchor = f.path;
    } else {
      this.selected = /* @__PURE__ */ new Set([f.path]);
      this.order = [f.path];
      this.anchor = f.path;
    }
    this.focus = this.selected.has(f.path) ? f.path : this.order[this.order.length - 1] ?? null;
    if (this.picking && !this.selected.size) this.setPicking(false);
    this.grid.restyle();
    this.renderDetail();
  }
  srcOf(f) {
    if (/^(heic|heif|tiff?)$/i.test(f.extension)) return cachedTile(f)?.url ?? "";
    return this.app.vault.getResourcePath(f);
  }
  view(f) {
    if (this.isOther(f)) return void this.openFile(f);
    const items = this.list.map((x) => ({ src: this.srcOf(x), alt: x.name }));
    const img = createEl("img", { attr: { src: this.srcOf(f), alt: f.name } });
    openImageViewer(img, "ggi-lightbox", { close: t.closeImage, rotate: t.rotateView }, void 0, { items, index: Math.max(0, this.list.indexOf(f)) });
  }
  renderDetail() {
    const d = this.detail;
    d.empty();
    const picked = this.picked();
    if (picked.length === 0) {
      d.addClass("is-empty");
      const other = this.kind === "other";
      d.createDiv({ cls: "ggi-lib-hint", text: import_obsidian21.Platform.isMobile ? other ? t.otherPickHintTouch : t.libraryPickHintTouch : other ? t.otherPickHint : t.libraryPickHint });
      return;
    }
    d.removeClass("is-empty");
    const actions = (files) => {
      const box = d.createDiv({ cls: "ggi-lib-actions" });
      const btn = (text, cls, run) => {
        box.createEl("button", { cls, text, attr: { type: "button" } }).addEventListener("click", run);
      };
      const other = files.some((f2) => this.isOther(f2));
      if (other) {
        if (files.length === 1) btn(t.libraryOpen, "mod-cta ggi-lib-open", () => this.openFile(files[0]));
      } else btn(t.libraryInsert, "mod-cta ggi-lib-insert", () => void this.insert(files));
      btn(files.length > 1 ? t.libraryRenameMany : t.libraryRename, "ggi-lib-rename", () => this.rename(files));
      btn(t.libraryMove, "ggi-lib-move", () => this.move(files));
      if (!other) btn(t.batchOpen, "ggi-lib-batch", () => new BatchModal(this.app, this.host.convertOpts(), { kind: "files", files }, null, this.host.nameTemplate()).open());
      this.ignoreActions(files, btn);
      btn(this.permanent() ? t.libraryDelete : t.libraryTrash, "mod-warning ggi-lib-trash", () => this.trash(files));
    };
    if (picked.length > 1) {
      const size = picked.reduce((s, f2) => s + f2.stat.size, 0);
      d.createDiv({ cls: "ggi-lib-multi", text: (this.kind === "other" ? t.otherSelected : t.librarySelected)(picked.length, fmtSize(size)) });
      const strip = d.createDiv({ cls: "ggi-lib-strip" });
      for (const f2 of picked.slice(0, 12)) {
        const src = cachedTile(f2)?.url;
        if (src) strip.createEl("img", { attr: { src, alt: "" } });
      }
      actions(picked);
      d.createEl("button", { cls: "ggi-lib-clear", text: t.libraryClear, attr: { type: "button" } }).addEventListener("click", () => this.selectPaths([]));
      return;
    }
    const f = picked[0];
    const pv = d.createDiv({ cls: "ggi-lib-preview" });
    const meta = createDiv({ cls: "ggi-lib-meta" });
    if (this.isOther(f)) {
      pv.addClass("is-file");
      fileIcon(pv, iconFor(f.extension), f.extension).addEventListener("click", () => this.openFile(f));
    } else {
      const full = this.srcOf(f);
      const thumb = cachedTile(f)?.url;
      const im = pv.createEl("img", { attr: { src: thumb && thumb !== full ? thumb : full, alt: "" } });
      if (thumb && thumb !== full && full) {
        const pre = new Image();
        pre.onload = () => {
          if (im.isConnected) im.src = full;
        };
        pre.src = full;
      }
      im.addEventListener("click", () => this.view(f));
      const dim = knownSize(f);
      const dimEl = meta.createDiv({ text: dim ? `${dim[0]} \xD7 ${dim[1]}` : "" });
      if (!dim)
        im.addEventListener("load", () => {
          if (im.naturalWidth && im.getAttribute("src") === full) dimEl.setText(`${im.naturalWidth} \xD7 ${im.naturalHeight}`);
        });
    }
    d.createDiv({ cls: "ggi-lib-name", text: f.name });
    d.appendChild(meta);
    meta.createDiv({ text: fmtSize(f.stat.size) });
    meta.createDiv({ text: new Date(f.stat.mtime).toLocaleString() });
    meta.createDiv({ cls: "ggi-lib-path", text: folderOf(f.path) || "/" });
    actions([f]);
    const refs = refsOf(this.app, f).sort((a, b) => Number(b.note.path === this.note) - Number(a.note.path === this.note));
    const head = d.createDiv({ cls: "ggi-lib-refs-head", text: t.libraryRefs(new Set(refs.map((r) => r.note.path)).size) });
    if (!refs.length) head.setText(this.isIgnored(f) ? t.libraryIgnoredNoRefs : this.unused?.has(f.path) || this.unused === null ? t.libraryNoRefs : t.libraryMentioned);
    const ul = d.createDiv({ cls: "ggi-lib-refs" });
    for (const r of refs) {
      const a = ul.createEl("a", { cls: "ggi-lib-ref", attr: { href: "#", "data-path": r.note.path, "data-line": String(r.line) } });
      a.createSpan({ cls: "ggi-lib-ref-name", text: r.note.basename });
      a.createSpan({ cls: "ggi-lib-ref-line", text: t.libraryLine(r.line + 1) });
      a.addEventListener("click", (e) => {
        e.preventDefault();
        void this.jump(r);
      });
    }
  }
  /** 其他附件：Obsidian 能看的（PDF、音视频）在新标签页打开，别的交给系统默认程序 */
  openFile(f) {
    const app = this.app;
    if (app.viewRegistry?.isExtensionRegistered(f.extension.toLowerCase()) || !app.openWithDefaultApp) void this.app.workspace.getLeaf("tab").openFile(f);
    else app.openWithDefaultApp(f.path);
  }
  /** 打开笔记并跳到那一行（笔记已经开着就切过去） */
  async jump(r) {
    let leaf = null;
    this.app.workspace.iterateAllLeaves((l) => {
      if (!leaf && l.view.getViewType() === "markdown" && l.view.file === r.note) leaf = l;
    });
    const target2 = leaf ?? this.app.workspace.getLeaf("tab");
    await target2.openFile(r.note, { active: true, eState: { line: r.line } });
    const v = target2.view;
    if (v.getViewType() === "markdown" && v.getMode() === "source") {
      v.editor.setCursor({ line: r.line, ch: 0 });
      v.editor.scrollIntoView({ from: { line: r.line, ch: 0 }, to: { line: r.line, ch: 0 } }, true);
    }
  }
  ignoreActions(files, add) {
    const eligible = files.filter((f) => !this.isIgnored(f) && (this.refs.get(f.path) ?? 0) === 0);
    const ignored = files.filter((f) => this.isIgnored(f));
    const update = (items, ignore) => {
      const change = ignore ? addIgnored : removeIgnored;
      this.host.setCleanupIgnored(change([...this.host.cleanupIgnored()], items.map((f) => f.path)));
      new import_obsidian21.Notice(ignore ? t.libraryIgnoreDone : t.libraryUnignoreDone);
    };
    if (eligible.length) add(t.libraryIgnore, "ggi-lib-ignore", () => update(eligible, true));
    if (ignored.length) add(t.libraryUnignore, "ggi-lib-unignore", () => update(ignored, false));
  }
  contextMenu(e) {
    const files = this.picked();
    if (!files.length) return;
    const m = new import_obsidian21.Menu();
    const other = files.some((f) => this.isOther(f));
    if (!other) m.addItem((i) => i.setTitle(t.libraryInsert).setIcon("image-plus").onClick(() => void this.insert(files)));
    if (files.length === 1)
      m.addItem(
        (i) => other ? i.setTitle(t.libraryOpen).setIcon("file-symlink").onClick(() => this.openFile(files[0])) : i.setTitle(t.view).setIcon("maximize-2").onClick(() => this.view(files[0]))
      );
    m.addItem((i) => i.setTitle(files.length > 1 ? t.libraryRenameMany : t.libraryRename).setIcon("pencil").onClick(() => this.rename(files)));
    m.addItem((i) => i.setTitle(t.libraryMove).setIcon("folder-input").onClick(() => this.move(files)));
    if (!other) m.addItem((i) => i.setTitle(t.batchOpen).setIcon("layers").onClick(() => new BatchModal(this.app, this.host.convertOpts(), { kind: "files", files }, null, this.host.nameTemplate()).open()));
    this.ignoreActions(files, (text, _cls, run) => m.addItem((i) => i.setTitle(text).setIcon("eye-off").onClick(run)));
    if (files.length === 1) this.app.workspace.trigger("file-menu", m, files[0], "gogoga-image-library", this.leaf);
    m.addItem(
      (i) => i.setTitle(this.permanent() ? t.libraryDelete : t.libraryTrash).setIcon("trash-2").setWarning(true).onClick(() => this.trash(files))
    );
    m.showAtMouseEvent(e);
  }
  permanent() {
    return this.app.vault.getConfig("trashOption") === "none";
  }
  /** 插入到最近用的笔记光标处 */
  async insert(files) {
    const mv = await this.host.lastMarkdown();
    if (!mv?.file) return void new import_obsidian21.Notice(t.libraryNoNote);
    const sorted = [...files].sort((a, b) => this.order.indexOf(a.path) - this.order.indexOf(b.path));
    new InsertModal(this.app, mv, sorted, true).open();
  }
  /** 移到回收站（被引用的先确认） */
  trash(files, fromCleanup = false) {
    if (!files.length) return;
    const used = files.filter((f) => (this.refs.get(f.path) ?? 0) > 0).length;
    const o = files.some((f) => this.isOther(f));
    new ConfirmModal(this.app, this.permanent() ? (o ? t.otherDeleteConfirm : t.libraryDeleteConfirm)(files.length) : (o ? t.otherTrashConfirm : t.libraryTrashConfirm)(files.length), used ? (o ? t.otherTrashUsed : t.libraryTrashUsed)(used) : this.permanent() ? t.cleanupPermanentHint : t.cleanupTrashHint, this.permanent() ? t.libraryDelete : t.libraryTrash, async () => {
      let n = 0;
      for (const f of files) {
        try {
          await this.app.fileManager.trashFile(f);
          n++;
        } catch (err) {
          console.error("[gogoga-image] trash failed", f.path, err);
        }
      }
      if (fromCleanup || this.unused) for (const f of files) this.unused?.delete(f.path);
      new import_obsidian21.Notice(this.permanent() ? (o ? t.otherDeleted : t.cleanupDeleted)(n) : (o ? t.otherTrashed : t.cleanupTrashed)(n));
    }).open();
  }
  rename(files) {
    if (files.length === 1) {
      const f = files[0];
      new PromptModal(this.app, t.libraryRename, f.basename, null, async (v) => {
        const base = sanitize(v);
        if (!base || base === f.basename) return;
        const to = (folderOf(f.path) ? folderOf(f.path) + "/" : "") + `${base}.${f.extension}`;
        if (this.app.vault.getAbstractFileByPath(to)) return void new import_obsidian21.Notice(t.libraryExists);
        await moveImage(this.app, f, to);
      }).open();
      return;
    }
    const sorted = [...files].sort((a, b) => this.order.indexOf(a.path) - this.order.indexOf(b.path));
    new PromptModal(this.app, t.libraryRenameMany, t.libraryRenameDefault, t.libraryRenameDesc, async (tpl) => {
      if (!tpl.trim()) return;
      let i = 0;
      let n = 0;
      for (const f of sorted) {
        i++;
        const base = sanitize(renderName(tpl, { note: "", date: new Date(f.stat.mtime), orig: f.basename }, i));
        if (!base || base === f.basename) continue;
        const dir = folderOf(f.path);
        let to = (dir ? dir + "/" : "") + `${base}.${f.extension}`;
        for (let k = 2; this.app.vault.getAbstractFileByPath(to); k++) to = (dir ? dir + "/" : "") + `${base}-${k}.${f.extension}`;
        await moveImage(this.app, f, to);
        n++;
      }
      new import_obsidian21.Notice((sorted.some((f) => this.isOther(f)) ? t.otherRenamed : t.libraryRenamed)(n));
    }).open();
  }
  move(files) {
    const folders = this.app.vault.getAllLoadedFiles().filter((f) => f instanceof import_obsidian21.TFolder && !f.isRoot()).map((f) => f.path).sort();
    const start = files.length === 1 ? folderOf(files[0].path) : "";
    new PromptModal(this.app, t.libraryMove, start, t.libraryMoveDesc, async (v) => {
      const dir = v.trim().replace(/^\/+|\/+$/g, "").split("/").filter((s) => s && s !== "." && s !== "..").join("/");
      let n = 0;
      for (const f of files) {
        if (folderOf(f.path) === dir) continue;
        let to = (dir ? dir + "/" : "") + f.name;
        for (let k = 2; this.app.vault.getAbstractFileByPath(to); k++) to = (dir ? dir + "/" : "") + `${f.basename}-${k}.${f.extension}`;
        await moveImage(this.app, f, to);
        n++;
      }
      new import_obsidian21.Notice((files.some((f) => this.isOther(f)) ? t.otherMoved : t.libraryMoved)(n, dir || "/"));
    }, folders).open();
  }
};
var PromptModal = class extends import_obsidian21.Modal {
  constructor(app, title, value, desc, done, suggest = []) {
    super(app);
    this.title = title;
    this.value = value;
    this.desc = desc;
    this.done = done;
    this.suggest = suggest;
  }
  onOpen() {
    this.modalEl.addClass("ggi-prompt");
    this.titleEl.setText(this.title);
    const c = this.contentEl;
    if (this.desc) c.createDiv({ cls: "ggi-prompt-desc", text: this.desc });
    const input = c.createEl("input", { cls: "ggi-prompt-input", attr: { type: "text", spellcheck: "false" } });
    input.value = this.value;
    const sg = this.suggest.length ? new ListSuggest(this.app, input, this.suggest, () => void ok()) : null;
    let busy = false;
    const ok = async () => {
      if (busy) return;
      busy = true;
      try {
        await this.done(input.value);
        this.close();
      } catch (err) {
        console.error("[gogoga-image]", err);
        new import_obsidian21.Notice(String(err));
        busy = false;
      }
    };
    new import_obsidian21.Setting(c).addButton((b) => b.setButtonText(t.cancel).onClick(() => this.close())).addButton(
      (b) => b.setButtonText(t.ok).setCta().onClick(() => void ok())
    );
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.isComposing && !sg?.shown) {
        e.preventDefault();
        void ok();
      }
    });
    window.setTimeout(() => {
      input.focus();
      input.select();
    }, 0);
  }
  onClose() {
    this.contentEl.empty();
  }
};
var ListSuggest = class extends import_obsidian21.AbstractInputSuggest {
  constructor(app, input, items, submit) {
    super(app, input);
    this.input = input;
    this.items = items;
    this.submit = submit;
    this.shown = false;
    this.limit = 200;
  }
  getSuggestions(query) {
    const q = query.trim().toLowerCase();
    if (!q) return this.items;
    const hits = this.items.filter((s) => s.toLowerCase().includes(q));
    return hits.some((s) => s.toLowerCase() === q) ? hits : [query.trim(), ...hits];
  }
  renderSuggestion(value, el) {
    el.setText(value || "/");
  }
  selectSuggestion(value) {
    if (value === this.input.value.trim()) {
      this.close();
      this.submit();
      return;
    }
    this.setValue(value);
    this.input.dispatchEvent(new Event("input"));
    this.close();
  }
  open() {
    super.open();
    this.shown = true;
  }
  close() {
    super.close();
    this.shown = false;
  }
};
var ConfirmModal = class extends import_obsidian21.Modal {
  constructor(app, title, desc, okText, run) {
    super(app);
    this.title = title;
    this.desc = desc;
    this.okText = okText;
    this.run = run;
  }
  onOpen() {
    this.modalEl.addClass("ggi-confirm");
    this.titleEl.setText(this.title);
    this.contentEl.createDiv({ cls: "ggi-prompt-desc", text: this.desc });
    new import_obsidian21.Setting(this.contentEl).addButton((b) => b.setButtonText(t.cancel).onClick(() => this.close())).addButton(
      (b) => b.setButtonText(this.okText).setWarning().setClass("ggi-confirm-ok").onClick(async () => {
        b.setDisabled(true);
        await this.run();
        this.close();
      })
    );
  }
  onClose() {
    this.contentEl.empty();
  }
};

// src/obsidian/annot-origin.ts
var known = /* @__PURE__ */ new WeakMap();
var WAIT = 300;
var isPng2 = (f) => f.extension.toLowerCase() === "png";
async function warmAnnot(app, f) {
  if (!f || !isPng2(f) || known.get(f)?.mtime === f.stat.mtime) return;
  const mtime = f.stat.mtime;
  const read = app.vault.readBinary(f).then(
    (b) => void known.set(f, { mtime, src: parseAnnot(readPngText(new Uint8Array(b), META_KEY))?.src ?? null }),
    () => void 0
  );
  await Promise.race([read, new Promise((r) => window.setTimeout(r, WAIT))]);
}
function guess(f) {
  const m = /^(.+)-(?:标注|annotated)(?:[- ]\d+)?$/.exec(f.basename);
  if (!m || !isPng2(f)) return null;
  const o = f.parent?.children.find((x) => x instanceof import_obsidian22.TFile && x.basename === m[1] && IMAGE_EXT.has(x.extension.toLowerCase()));
  return o instanceof import_obsidian22.TFile ? o : null;
}
function annotOrigin(app, f) {
  const k = known.get(f);
  if (!k || k.mtime !== f.stat.mtime) return guess(f);
  if (!k.src) return null;
  const o = app.vault.getAbstractFileByPath(k.src);
  return o instanceof import_obsidian22.TFile && o !== f ? o : null;
}
async function confirmRestoreOrigin(app, f, done) {
  await warmAnnot(app, f);
  const read = known.get(f);
  const orig = read?.mtime === f.stat.mtime ? annotOrigin(app, f) : null;
  if (!orig) {
    new import_obsidian22.Notice(t.toOriginMissing);
    return;
  }
  const permanent = app.vault.getConfig?.("trashOption") === "none";
  new ConfirmModal(app, t.toOrigin, t.toOriginDesc(orig.name, f.name, permanent), t.toOriginOk, async () => {
    try {
      await mergeImage(app, f, orig);
      done();
      new import_obsidian22.Notice(t.toOriginDone(orig.name));
    } catch (err) {
      console.error("[gogoga-image] restore original failed", err);
      new import_obsidian22.Notice(t.saveFailed);
    }
  }).open();
}

// src/obsidian/edit-items.ts
var import_obsidian26 = require("obsidian");

// src/obsidian/annotate-modal.ts
var import_obsidian23 = require("obsidian");

// src/shared/format.ts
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
var TAG_RE = {
  color: new RegExp(`${COLOR_OPEN_SRC}|</span>`, "g"),
  bg: new RegExp(`${BG_OPEN_SRC}|</mark>`, "g")
};
var ANY_TAG = `${COLOR_OPEN_SRC}|${BG_OPEN_SRC}|</span>|</mark>`;
var LEADING_TAG = new RegExp(`^(?:${ANY_TAG})`);
var TRAILING_TAG = new RegExp(`(?:${ANY_TAG})$`);
var WHOLE_TAG = new RegExp(`${ANY_TAG}|${STYLED_SPAN_OPEN_SRC}|${STYLED_MARK_OPEN_SRC}|${FONT_COLOR_OPEN_SRC}|${STYLED_FONT_OPEN_SRC}|</font>|</?u>|<mark>|<br\\s*/?>`, "g");

// src/shared/color-palette.ts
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
    const fill2 = doc.createElement("div");
    fill2.className = `${ns}-palette-fill`;
    const thumb = doc.createElement("div");
    thumb.className = `${ns}-palette-thumb`;
    track.append(fill2, thumb);
    const val = doc.createElement("span");
    val.className = `${ns}-palette-alpha-val`;
    const set = (a) => {
      alpha = Math.max(0, Math.min(100, Math.round(a)));
      fill2.style.width = `${alpha}%`;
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

// src/obsidian/palette.ts
var pushRecent2 = (list, color) => pushRecent(list, color.toLowerCase());
function openPalette(host, anchor, o) {
  const doc = host.ownerDocument;
  const root = createPalette(doc, {
    ns: "ggi",
    current: o.current,
    text: { common: "", recent: o.text.recent, alpha: "", custom: o.text.custom },
    common: [],
    recent: o.recent,
    alpha: false,
    defaultAlpha: 100,
    paint: (el, c) => el.setCssStyles({ background: c }),
    label: (c) => c,
    onPick: (c) => c && o.onPick(c)
  });
  host.append(root);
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
var AnnotateModal = class extends import_obsidian23.Modal {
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
    /** 选中的标注（序号）；Shift 点选、⌘A 能选多个 */
    this.sels = [];
    this.draft = null;
    /** 显示比例：一个图片像素占几个屏幕像素 */
    this.scale = 1;
    /** 放大后图片左上角相对画布的位置（屏幕像素，≤ 0）；没放大时是 0 */
    this.ox = 0;
    this.oy = 0;
    /** 刚好装进窗口的比例；scale 等于它时窗口变大小跟着重算 */
    this.fitScale = 1;
    this.fitted = true;
    /** 按住空格：拖动是挪画面 */
    this.spaceDown = false;
    /** 正在进行的单指 / 鼠标操作：第二根手指放上来时取消它 */
    this.gesture = null;
    this.touches = /* @__PURE__ */ new Map();
    this.pinch = null;
    this.srcFile = null;
    /** 改的是已经标注过的图：保存时覆盖它 */
    this.target = null;
    this.textBox = null;
    /** 文字框外面一圈：按住它拖，挪正在写的文字框 */
    this.textFrame = null;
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
      const lines2 = s.s.split("\n");
      const w = Math.max(...lines2.map((l) => ctx.measureText(l).width));
      ctx.restore();
      return { w, h: lines2.length * s.fs * 1.3 };
    };
    this.fitText = null;
  }
  /** 最后选中的那个；没选中是 -1 */
  get sel() {
    return this.sels.length ? this.sels[this.sels.length - 1] : -1;
  }
  set sel(i) {
    this.sels = i < 0 ? [] : [i];
  }
  onOpen() {
    this.modalEl.addClass("ggi-editor", "ggi-annot");
    if (import_obsidian23.Platform.isMobile) this.modalEl.addClass("is-phone");
    this.titleEl.setText(t.annotate);
    const c = this.contentEl;
    c.empty();
    const bar = c.createDiv({ cls: "ggi-ed-bar" });
    const btn = (parent, icon, label, run, cls = "") => {
      const b = parent.createEl("button", { cls: `clickable-icon ggi-ed-btn ${cls}`, attr: { type: "button", "aria-label": label } });
      for (const name of icon.split("|")) {
        (0, import_obsidian23.setIcon)(b, name);
        if (b.querySelector("svg")) break;
      }
      (0, import_obsidian23.setTooltip)(b, label);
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
    (0, import_obsidian23.setTooltip)(this.customBtn, t.customColor);
    this.customBtn.addEventListener("pointerdown", (e) => e.preventDefault());
    this.customBtn.addEventListener("click", () => this.togglePalette());
    bar.createDiv({ cls: "ggi-tb-sep" });
    [t.sizeS, t.sizeM, t.sizeL].forEach((label, i) => {
      const b = bar.createEl("button", { cls: "ggi-an-size", attr: { type: "button", "aria-label": label, "data-size": String(i) } });
      b.createDiv({ cls: "ggi-an-dot" }).style.setProperty("--d", `${4 + i * 4}px`);
      (0, import_obsidian23.setTooltip)(b, label);
      b.addEventListener("click", () => this.setSize(i));
      this.sizeBtns.push(b);
    });
    bar.createDiv({ cls: "ggi-tb-sep" });
    this.undoBtn = btn(bar, "undo-2", t.undo, () => this.undo());
    this.redoBtn = btn(bar, "redo-2", t.redo, () => this.redo());
    this.delBtn = btn(bar, "trash-2", t.remove, () => this.deleteSel());
    bar.createDiv({ cls: "ggi-tb-sep" });
    btn(bar, "zoom-out", `${t.zoomOut} (${import_obsidian23.Platform.isMacOS ? "\u2318" : "Ctrl+"}-)`, () => this.zoomBy(1 / 1.5), "ggi-an-zoom-out");
    this.zoomLabel = bar.createEl("button", { cls: "ggi-an-zoom-pct", attr: { type: "button", "aria-label": t.zoomFit } });
    (0, import_obsidian23.setTooltip)(this.zoomLabel, `${t.zoomFit} (${import_obsidian23.Platform.isMacOS ? "\u2318" : "Ctrl+"}0)`);
    this.zoomLabel.addEventListener("click", () => this.zoomFit());
    btn(bar, "zoom-in", `${t.zoomIn} (${import_obsidian23.Platform.isMacOS ? "\u2318" : "Ctrl+"}+)`, () => this.zoomBy(1.5), "ggi-an-zoom-in");
    const stage = c.createDiv({ cls: "ggi-ed-stage" });
    this.wrap = stage.createDiv({ cls: "ggi-ed-wrap" });
    this.canvas = this.wrap.createEl("canvas", { cls: "ggi-ed-canvas ggi-an-canvas" });
    this.canvas.addEventListener("pointerdown", (e) => this.onDown(e));
    this.canvas.addEventListener("dblclick", (e) => this.onDbl(e));
    this.canvas.addEventListener("pointermove", (e) => this.hover(e));
    stage.addEventListener("wheel", (e) => this.onWheel(e), { passive: false });
    const foot = c.createDiv({ cls: "ggi-ed-foot" });
    foot.createDiv({ cls: "ggi-ed-size", text: t.annotHint });
    const cancel = foot.createEl("button", { text: t.cancel, attr: { type: "button" } });
    cancel.addEventListener("click", () => this.close());
    const save2 = foot.createEl("button", { cls: "mod-cta", text: t.save, attr: { type: "button" } });
    save2.addEventListener("click", () => void this.save());
    this.modalEl.addEventListener("keydown", (e) => this.onKey(e), true);
    this.modalEl.addEventListener("keyup", (e) => {
      if (e.key === " ") {
        this.spaceDown = false;
        this.canvas.removeClass("is-panning");
      }
    }, true);
    window.addEventListener("resize", this.onResize);
    this.refreshBar();
    this.canvas.tabIndex = -1;
    window.setTimeout(() => {
      if (!this.textBox) this.canvas.focus({ preventScroll: true });
    }, 0);
    void this.load();
  }
  /** Esc：先收起文字框、再取消选中，都没有才关窗 */
  onEscapeKey(e) {
    e?.preventDefault();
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
    return { shapes: this.shapes, tool: this.tool, sel: this.sel, sels: this.sels, scale: this.scale, ox: this.ox, oy: this.oy, fit: this.fitScale, target: this.target?.path ?? null, src: this.srcFile?.path ?? null, hi: this.hi, n: this.history.length };
  }
  async load() {
    try {
      const bytes = new Uint8Array(await this.app.vault.readBinary(this.file));
      const meta = parseAnnot(readPngText(bytes, META_KEY));
      let src = this.file;
      if (meta) {
        const orig = this.app.vault.getAbstractFileByPath(meta.src);
        if (orig instanceof import_obsidian23.TFile) {
          src = orig;
          this.shapes = meta.shapes;
        } else new import_obsidian23.Notice(t.annotOrigMissing);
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
      new import_obsidian23.Notice(t.loadFailed);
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
        this.prefs.recent = pushRecent2(this.prefs.recent ?? [], c);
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
    for (const i of this.sels) {
      const s = this.shapes[i];
      if (s && s.t !== "mosaic") this.shapes[i] = { ...s, c };
    }
    if (this.sels.length) this.push();
    if (this.textBox) this.textBox.style.color = c;
    this.refreshBar();
    this.render();
  }
  setSize(i) {
    this.prefs.size = i;
    this.savePrefs(this.prefs);
    for (const i2 of this.sels) {
      const s = this.shapes[i2];
      if (s && s.t !== "mosaic") this.shapes[i2] = s.t === "text" ? { ...s, fs: this.fontSize() } : { ...s, lw: this.lineWidth() };
    }
    if (this.sels.length) this.push();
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
    return lineWidths(this.W, this.H)[0] * [7, 10, 20][this.prefs.size];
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
    this.shapes = this.shapes.filter((_, i) => !this.sels.includes(i));
    this.sel = -1;
    this.push();
    this.render();
  }
  /** ⌘A：选中全部标注（换到选择工具） */
  selectAll() {
    this.setTool("select");
    this.sels = this.shapes.map((_, i) => i);
    this.refreshBar();
    this.render();
  }
  /* ---------- 画 ---------- */
  /** 画布能占的地方（舞台四周留 12px） */
  room() {
    const stage = this.wrap.parentElement;
    return { w: Math.max(50, stage.clientWidth - 24), h: Math.max(50, stage.clientHeight - 24) };
  }
  /** 最大放大：一个图片像素 8 个屏幕像素；图片本来就放得很大时不小于刚好装进窗口 */
  maxScale() {
    return Math.max(8, this.fitScale);
  }
  /**
   * 窗口大小变了、或者刚打开：重算刚好装进窗口的比例。没放大过就跟着它；放大过的保持比例，
   * 只是比新的「装进窗口」还小时回到装进窗口
   */
  layout() {
    if (!this.base) return;
    const { w, h } = this.room();
    this.fitScale = Math.min(w / this.W, h / this.H, 2);
    if (this.fitted || this.scale < this.fitScale) {
      this.scale = this.fitScale;
      this.fitted = true;
    }
    this.applyView();
  }
  /**
   * 画布大小 = 图片显示大小，但不超过窗口；放大后超出的部分靠 ox / oy 挪着看（只画看得见的这一块，大图放大也不会建超大的画布）
   */
  applyView() {
    if (!this.base) return;
    const room = this.room();
    const iw = this.W * this.scale;
    const ih = this.H * this.scale;
    const dw = Math.round(Math.min(iw, room.w));
    const dh = Math.round(Math.min(ih, room.h));
    this.ox = Math.min(0, Math.max(dw - iw, this.ox));
    this.oy = Math.min(0, Math.max(dh - ih, this.oy));
    const dpr = window.devicePixelRatio || 1;
    this.canvas.width = Math.round(dw * dpr);
    this.canvas.height = Math.round(dh * dpr);
    this.canvas.style.width = `${dw}px`;
    this.canvas.style.height = `${dh}px`;
    this.wrap.style.width = `${dw}px`;
    this.wrap.style.height = `${dh}px`;
    this.wrap.toggleClass("is-zoomed", !this.fitted);
    if (this.zoomLabel) this.zoomLabel.setText(`${Math.round(this.scale * 100)}%`);
    this.placeTextBox();
    this.render();
  }
  /* ---------- 放大缩小、挪画面 ---------- */
  /** 按比例放大缩小，(cx, cy) 是屏幕上不动的那一点；不给就是画布中间 */
  zoomTo(next2, cx, cy) {
    if (!this.base) return;
    const s = Math.min(this.maxScale(), Math.max(this.fitScale, next2));
    const r = this.canvas.getBoundingClientRect();
    const ax = cx ?? r.left + r.width / 2;
    const ay = cy ?? r.top + r.height / 2;
    const p = { x: (ax - r.left - this.ox) / this.scale, y: (ay - r.top - this.oy) / this.scale };
    this.placeAt(p, ax, ay, s);
  }
  /** 让图片上的 p 点落在屏幕的 (ax, ay)，比例换成 s */
  placeAt(p, ax, ay, s) {
    this.scale = s;
    this.fitted = Math.abs(s - this.fitScale) < 1e-6;
    const stage = this.wrap.parentElement.getBoundingClientRect();
    const room = this.room();
    const dw = Math.round(Math.min(this.W * s, room.w));
    const dh = Math.round(Math.min(this.H * s, room.h));
    const left = stage.left + (stage.width - dw) / 2;
    const top = stage.top + (stage.height - dh) / 2;
    this.ox = ax - left - p.x * s;
    this.oy = ay - top - p.y * s;
    this.applyView();
  }
  zoomBy(f, cx, cy) {
    this.zoomTo(this.scale * f, cx, cy);
  }
  zoomFit() {
    this.fitted = true;
    this.scale = this.fitScale;
    this.ox = 0;
    this.oy = 0;
    this.applyView();
  }
  panBy(dx, dy) {
    this.ox += dx;
    this.oy += dy;
    this.applyView();
  }
  onWheel(e) {
    if (!this.base) return;
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      const d = e.deltaMode === 1 ? e.deltaY * 33 : e.deltaY;
      this.zoomBy(Math.exp(-Math.max(-100, Math.min(100, d)) * 18e-4), e.clientX, e.clientY);
      return;
    }
    if (this.fitted) return;
    e.preventDefault();
    const k = e.deltaMode === 1 ? 33 : 1;
    if (e.shiftKey && !e.deltaX) this.panBy(-e.deltaY * k, 0);
    else this.panBy(-e.deltaX * k, -e.deltaY * k);
  }
  /** 按住空格、按中键拖：挪画面 */
  startPan(e) {
    const c = this.canvas;
    let x = e.clientX;
    let y = e.clientY;
    c.setPointerCapture(e.pointerId);
    c.addClass("is-grabbing");
    const move = (ev) => {
      this.panBy(ev.clientX - x, ev.clientY - y);
      x = ev.clientX;
      y = ev.clientY;
    };
    const up = () => {
      c.removeEventListener("pointermove", move);
      c.removeEventListener("pointerup", up);
      c.removeEventListener("pointercancel", up);
      c.removeClass("is-grabbing");
      if (this.gesture === g) this.gesture = null;
    };
    const g = { cancel: up };
    this.gesture = g;
    c.addEventListener("pointermove", move);
    c.addEventListener("pointerup", up);
    c.addEventListener("pointercancel", up);
  }
  /** 手指：一根是画，第二根放上来就取消正在画的，改成两指缩放、挪画面 */
  touchDown(e) {
    this.touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const c = this.canvas;
    if (this.touches.size === 1) {
      const end = (ev) => {
        if (!this.touches.has(ev.pointerId)) return;
        this.touches.delete(ev.pointerId);
        if (this.touches.size < 2) this.pinch = null;
        if (this.touches.size === 0) {
          c.removeEventListener("pointermove", mv);
          c.removeEventListener("pointerup", end);
          c.removeEventListener("pointercancel", end);
        }
      };
      const mv = (ev) => {
        if (!this.touches.has(ev.pointerId)) return;
        this.touches.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
        if (this.pinch && this.touches.size >= 2) this.pinchMove();
      };
      c.addEventListener("pointermove", mv);
      c.addEventListener("pointerup", end);
      c.addEventListener("pointercancel", end);
      return false;
    }
    this.gesture?.cancel();
    this.gesture = null;
    c.setPointerCapture(e.pointerId);
    const [a, b] = [...this.touches.values()];
    const r = this.canvas.getBoundingClientRect();
    const mx = (a.x + b.x) / 2;
    const my = (a.y + b.y) / 2;
    this.pinch = { d0: Math.max(10, Math.hypot(a.x - b.x, a.y - b.y)), s0: this.scale, p: { x: (mx - r.left - this.ox) / this.scale, y: (my - r.top - this.oy) / this.scale } };
    return true;
  }
  pinchMove() {
    const pin = this.pinch;
    if (!pin) return;
    const [a, b] = [...this.touches.values()];
    const d = Math.max(10, Math.hypot(a.x - b.x, a.y - b.y));
    const s = Math.min(this.maxScale(), Math.max(this.fitScale, pin.s0 * d / pin.d0));
    this.placeAt(pin.p, (a.x + b.x) / 2, (a.y + b.y) / 2, s);
  }
  render() {
    if (!this.base) return;
    const ctx = this.canvas.getContext("2d");
    if (!ctx) return;
    const dpr = window.devicePixelRatio || 1;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    ctx.setTransform(this.scale * dpr, 0, 0, this.scale * dpr, this.ox * dpr, this.oy * dpr);
    const editing = this.textBox ? Number(this.textBox.dataset.idx ?? -1) : -1;
    const list = this.shapes.filter((_, i) => i !== editing);
    drawAll(ctx, this.draft ? [...list, this.draft] : list, this.base, this.W, this.H);
    for (const i of this.sels) {
      const s = this.shapes[i];
      if (!s || i === editing) continue;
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
    return { x: (e.clientX - r.left - this.ox) / this.scale, y: (e.clientY - r.top - this.oy) / this.scale };
  }
  /** 鼠标停在能拖的标注上：指针换成「移动」 */
  hover(e) {
    if (!this.base || e.buttons || e.pointerType === "touch") return;
    let over = false;
    if (this.tool === "select" || this.tool === "text") {
      const hit2 = hitTest(this.shapes, this.toImg(e), 8 / this.scale, this.measure);
      over = hit2 >= 0 && (this.tool === "select" || this.shapes[hit2].t === "text");
    }
    this.canvas.toggleClass("is-over", over);
  }
  onDown(e) {
    if (!this.base) return;
    if (e.pointerType === "touch" && this.touchDown(e)) {
      e.preventDefault();
      return;
    }
    if (this.pinch) return;
    if (e.button === 1 || e.button === 0 && this.spaceDown) {
      e.preventDefault();
      if (!this.fitted) this.startPan(e);
      return;
    }
    if (e.button !== 0) return;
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
    const hit2 = this.tool === "select" || this.tool === "text" ? hitTest(this.shapes, p, tol, this.measure) : -1;
    const onText = this.tool === "text" && hit2 >= 0 && this.shapes[hit2].t === "text";
    if (this.tool === "text" && !onText) {
      this.newText(p);
      return;
    }
    if (this.tool === "select" || onText) {
      const multi = this.tool === "select" && (e.shiftKey || e.metaKey || e.ctrlKey);
      const had = this.sels.includes(hit2);
      if (multi) {
        if (hit2 >= 0 && !had) this.sels = [...this.sels, hit2];
      } else if (!had || onText) this.sel = hit2;
      this.refreshBar();
      this.render();
      if (hit2 < 0) {
        if (!this.fitted) this.startPan(e);
        return;
      }
      const origs = this.sels.map((i) => [i, this.shapes[i]]);
      let moved = false;
      let dirty = false;
      move = (q) => {
        if (!moved && Math.hypot(q.x - p.x, q.y - p.y) * this.scale < 4) return;
        moved = true;
        dirty = true;
        for (const [i, s] of origs) this.shapes[i] = translate(s, q.x - p.x, q.y - p.y);
        this.render();
      };
      up = () => {
        if (dirty) this.push();
        else if (onText) this.editText(hit2);
        else if (had) {
          this.sels = multi ? this.sels.filter((i) => i !== hit2) : [hit2];
          this.refreshBar();
        }
      };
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
    const id = e.pointerId;
    const onMove = (ev) => {
      if (ev.pointerId === id) move(this.toImg(ev));
    };
    const off = () => {
      c.removeEventListener("pointermove", onMove);
      c.removeEventListener("pointerup", onUp);
      c.removeEventListener("pointercancel", onUp);
      if (this.gesture === g) this.gesture = null;
    };
    const onUp = (ev) => {
      if (ev.pointerId !== id) return;
      off();
      up();
      this.draft = null;
      this.render();
    };
    const g = {
      cancel: () => {
        off();
        this.draft = null;
        this.shapes = JSON.parse(this.history[this.hi]);
        this.render();
      }
    };
    this.gesture = g;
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
    const hit2 = hitTest(this.shapes, this.toImg(e), 8 / this.scale, this.measure);
    if (hit2 >= 0 && this.shapes[hit2].t === "text") this.editText(hit2);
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
    const ta = this.wrap.createEl("textarea", { cls: "ggi-an-text", attr: { rows: "1", cols: "1", "data-idx": String(idx) } });
    ta.value = s.s;
    ta.style.color = s.c;
    ta.dataset.x = String(s.x);
    ta.dataset.y = String(s.y);
    ta.dataset.fs = String(s.fs);
    this.textBox = ta;
    const frame = this.wrap.createDiv({ cls: "ggi-an-text-frame" });
    frame.addEventListener("pointerdown", (e) => this.dragTextBox(e));
    frame.addEventListener("mousedown", (e) => e.preventDefault());
    this.textFrame = frame;
    this.placeTextBox();
    const fit = () => {
      ta.addClass("is-measuring");
      const h = ta.scrollHeight;
      const w = ta.scrollWidth;
      ta.removeClass("is-measuring");
      ta.setCssProps({ height: `${h}px`, width: `${Math.max(40, w + 8)}px` });
      frame.setCssProps({ left: ta.style.left, top: ta.style.top, height: `${h}px`, width: `${Math.max(40, w + 8)}px` });
    };
    this.fitText = fit;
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
    this.render();
    fit();
    window.setTimeout(() => ta.focus(), 0);
  }
  /** 按住文字框外面一圈拖：挪正在写的文字框，写完落在新位置 */
  dragTextBox(e) {
    const ta = this.textBox;
    const frame = this.textFrame;
    if (!ta || !frame || e.button !== 0) return;
    e.stopPropagation();
    const x0 = Number(ta.dataset.x);
    const y0 = Number(ta.dataset.y);
    frame.setPointerCapture(e.pointerId);
    const move = (ev) => {
      if (ev.pointerId !== e.pointerId || this.textBox !== ta) return;
      ta.dataset.x = String(x0 + (ev.clientX - e.clientX) / this.scale);
      ta.dataset.y = String(y0 + (ev.clientY - e.clientY) / this.scale);
      this.placeTextBox();
    };
    const up = () => {
      frame.removeEventListener("pointermove", move);
      frame.removeEventListener("pointerup", up);
      frame.removeEventListener("pointercancel", up);
    };
    frame.addEventListener("pointermove", move);
    frame.addEventListener("pointerup", up);
    frame.addEventListener("pointercancel", up);
  }
  /** 文字框跟着放大缩小、挪画面走 */
  placeTextBox() {
    const ta = this.textBox;
    if (!ta) return;
    ta.style.left = `${this.ox + Number(ta.dataset.x) * this.scale}px`;
    ta.style.top = `${this.oy + Number(ta.dataset.y) * this.scale}px`;
    ta.style.fontSize = `${Number(ta.dataset.fs) * this.scale}px`;
    this.fitText?.();
  }
  /** 收起文字输入框：写进标注（空的删掉）；cancel 时不改 */
  commitText(cancel = false) {
    const ta = this.textBox;
    if (!ta) return;
    this.textBox = null;
    this.fitText = null;
    const idx = Number(ta.dataset.idx);
    const v = ta.value.replace(/\s+$/, "");
    if (ta.ownerDocument.activeElement === ta) this.canvas.focus({ preventScroll: true });
    ta.remove();
    this.textFrame?.remove();
    this.textFrame = null;
    if (!cancel) {
      if (idx >= 0) {
        const old = this.shapes[idx];
        if (!v) {
          this.shapes.splice(idx, 1);
          this.sel = -1;
        } else this.shapes[idx] = { ...old, s: v, x: Number(ta.dataset.x), y: Number(ta.dataset.y) };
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
    if (e.key === " ") {
      e.preventDefault();
      if (!this.spaceDown) {
        this.spaceDown = true;
        if (!this.fitted) this.canvas.addClass("is-panning");
      }
      return;
    }
    if (!e.altKey && (k === "=" || k === "+" || e.code === "NumpadAdd")) {
      e.preventDefault();
      e.stopPropagation();
      this.zoomBy(1.5);
      return;
    }
    if (!e.altKey && (k === "-" || k === "_" || e.code === "NumpadSubtract")) {
      e.preventDefault();
      e.stopPropagation();
      this.zoomBy(1 / 1.5);
      return;
    }
    if (!e.altKey && k === "0") {
      e.preventDefault();
      e.stopPropagation();
      this.zoomFit();
      return;
    }
    if (mod && k === "a" && !e.shiftKey) {
      e.preventDefault();
      e.stopPropagation();
      this.selectAll();
    } else if (mod && k === "z") {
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
    if (this.target && this.shapes.length === 0 && this.srcFile !== this.target) {
      this.saving = true;
      const gone = this.target;
      try {
        await mergeImage(this.app, gone, this.srcFile);
        this.close();
        new import_obsidian23.Notice(t.annotCleared(gone.name, this.srcFile.name));
      } catch (err) {
        console.error("[gogoga-image] annotate clear failed", err);
        new import_obsidian23.Notice(t.saveFailed);
        this.saving = false;
      }
      return;
    }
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
      new import_obsidian23.Notice(t.saveFailed);
      this.saving = false;
    }
  }
};

// src/obsidian/perspective-modal.ts
var import_obsidian24 = require("obsidian");

// src/core/perspective.ts
var dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
function outputSize(q) {
  const w = (dist(q[0], q[1]) + dist(q[3], q[2])) / 2;
  const h = (dist(q[0], q[3]) + dist(q[1], q[2])) / 2;
  return { w: Math.max(1, Math.round(w)), h: Math.max(1, Math.round(h)) };
}
function homography(w, h, q) {
  const src = [
    { x: 0, y: 0 },
    { x: w, y: 0 },
    { x: w, y: h },
    { x: 0, y: h }
  ];
  const A = [];
  const B = [];
  for (let i = 0; i < 4; i++) {
    const { x, y } = src[i];
    const { x: u, y: v } = q[i];
    A.push([x, y, 1, 0, 0, 0, -x * u, -y * u]);
    B.push(u);
    A.push([0, 0, 0, x, y, 1, -x * v, -y * v]);
    B.push(v);
  }
  return solve(A, B);
}
function solve(A, B) {
  const n = B.length;
  const M = A.map((row, i) => [...row, B[i]]);
  for (let c = 0; c < n; c++) {
    let p = c;
    for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
    if (Math.abs(M[p][c]) < 1e-12) return null;
    [M[c], M[p]] = [M[p], M[c]];
    for (let r = 0; r < n; r++) {
      if (r === c) continue;
      const k = M[r][c] / M[c][c];
      if (k === 0) continue;
      for (let j = c; j <= n; j++) M[r][j] -= k * M[c][j];
    }
  }
  return M.map((row, i) => row[n] / row[i]);
}
function mapPoint(H, x, y) {
  const z = H[6] * x + H[7] * y + 1;
  return { x: (H[0] * x + H[1] * y + H[2]) / z, y: (H[3] * x + H[4] * y + H[5]) / z };
}
function validQuad(q) {
  let sign = 0;
  for (let i = 0; i < 4; i++) {
    const a = q[i];
    const b = q[(i + 1) % 4];
    const c = q[(i + 2) % 4];
    const cross = (b.x - a.x) * (c.y - b.y) - (b.y - a.y) * (c.x - b.x);
    if (Math.abs(cross) < 1e-6) return false;
    const s = Math.sign(cross);
    if (sign === 0) sign = s;
    else if (s !== sign) return false;
  }
  if (sign < 0) return false;
  const { w, h } = outputSize(q);
  return w >= 8 && h >= 8;
}
function warp(src, sw, sh, q, w, h) {
  const out = new Uint8ClampedArray(w * h * 4);
  const H = homography(w, h, q);
  if (!H) return out;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const p = mapPoint(H, x + 0.5, y + 0.5);
      const fx = p.x - 0.5;
      const fy = p.y - 0.5;
      const o = (y * w + x) * 4;
      if (fx < -0.5 || fy < -0.5 || fx > sw - 0.5 || fy > sh - 0.5) continue;
      const x0 = Math.max(0, Math.min(sw - 1, Math.floor(fx)));
      const y0 = Math.max(0, Math.min(sh - 1, Math.floor(fy)));
      const x1 = Math.min(sw - 1, x0 + 1);
      const y1 = Math.min(sh - 1, y0 + 1);
      const ax = Math.max(0, Math.min(1, fx - x0));
      const ay = Math.max(0, Math.min(1, fy - y0));
      const i00 = (y0 * sw + x0) * 4;
      const i10 = (y0 * sw + x1) * 4;
      const i01 = (y1 * sw + x0) * 4;
      const i11 = (y1 * sw + x1) * 4;
      for (let k = 0; k < 4; k++) {
        const top = src[i00 + k] * (1 - ax) + src[i10 + k] * ax;
        const bot = src[i01 + k] * (1 - ax) + src[i11 + k] * ax;
        out[o + k] = top * (1 - ay) + bot * ay;
      }
    }
  }
  return out;
}
function defaultQuad(w, h) {
  const ix = w * 0.08;
  const iy = h * 0.08;
  return [
    { x: ix, y: iy },
    { x: w - ix, y: iy },
    { x: w - ix, y: h - iy },
    { x: ix, y: h - iy }
  ];
}

// src/obsidian/perspective-modal.ts
var SVG2 = "http://www.w3.org/2000/svg";
var PerspectiveModal = class extends import_obsidian24.Modal {
  constructor(app, file, onDone) {
    super(app);
    this.file = file;
    this.onDone = onDone;
    this.img = null;
    this.quad = defaultQuad(1, 1);
    this.scale = 1;
    this.handles = [];
    this.saving = false;
    this.onResize = () => this.layout();
  }
  /** 测试用 */
  state() {
    return { quad: this.quad.map((p) => ({ ...p })), scale: this.scale, out: outputSize(this.quad), valid: validQuad(this.quad) };
  }
  /** 测试用：直接设四个点（原图像素） */
  setQuad(q) {
    this.quad = q.map((p) => ({ ...p }));
    this.place();
  }
  onOpen() {
    this.modalEl.addClass("ggi-editor", "ggi-persp");
    if (import_obsidian24.Platform.isMobile) this.modalEl.addClass("is-phone");
    this.titleEl.setText(t.perspective);
    const c = this.contentEl;
    c.createDiv({ cls: "ggi-persp-hint", text: t.perspectiveHint });
    this.stage = c.createDiv({ cls: "ggi-ed-stage" });
    this.wrap = this.stage.createDiv({ cls: "ggi-ed-wrap" });
    this.canvas = this.wrap.createEl("canvas", { cls: "ggi-ed-canvas" });
    this.svg = activeDocument.createElementNS(SVG2, "svg");
    this.svg.addClass("ggi-persp-svg");
    this.poly = activeDocument.createElementNS(SVG2, "polygon");
    this.svg.appendChild(this.poly);
    this.wrap.appendChild(this.svg);
    for (let i = 0; i < 4; i++) {
      const h = this.wrap.createDiv({ cls: "ggi-persp-h", attr: { "data-i": String(i) } });
      h.addEventListener("pointerdown", (e) => this.drag(e, i));
      this.handles.push(h);
    }
    const foot = c.createDiv({ cls: "ggi-ed-foot" });
    this.sizeEl = foot.createDiv({ cls: "ggi-ed-size" });
    const reset = foot.createEl("button", { text: t.reset, attr: { type: "button" } });
    reset.addEventListener("click", () => {
      if (!this.img) return;
      this.quad = defaultQuad(this.img.naturalWidth, this.img.naturalHeight);
      this.place();
    });
    foot.createEl("button", { text: t.cancel, attr: { type: "button" } }).addEventListener("click", () => this.close());
    this.saveBtn = foot.createEl("button", { cls: "mod-cta", text: t.save, attr: { type: "button" } });
    this.saveBtn.addEventListener("click", () => void this.save());
    this.scope.register([], "Enter", (e) => {
      e.preventDefault();
      void this.save();
      return false;
    });
    window.addEventListener("resize", this.onResize);
    loadImage(this.app, this.file).then(
      (img) => {
        this.img = img;
        this.quad = defaultQuad(img.naturalWidth, img.naturalHeight);
        this.layout();
      },
      () => {
        new import_obsidian24.Notice(t.loadFailed);
        this.close();
      }
    );
  }
  onClose() {
    window.removeEventListener("resize", this.onResize);
    this.contentEl.empty();
  }
  layout() {
    if (!this.img) return;
    const W = this.img.naturalWidth;
    const H = this.img.naturalHeight;
    const sw = Math.max(50, this.stage.clientWidth - 32);
    const sh = Math.max(50, this.stage.clientHeight - 32);
    this.scale = Math.min(sw / W, sh / H, 2);
    const dw = Math.round(W * this.scale);
    const dh = Math.round(H * this.scale);
    const dpr = window.devicePixelRatio || 1;
    this.canvas.width = Math.round(dw * dpr);
    this.canvas.height = Math.round(dh * dpr);
    this.canvas.style.width = `${dw}px`;
    this.canvas.style.height = `${dh}px`;
    this.wrap.style.width = `${dw}px`;
    this.wrap.style.height = `${dh}px`;
    this.svg.setAttribute("viewBox", `0 0 ${dw} ${dh}`);
    this.svg.setAttribute("width", String(dw));
    this.svg.setAttribute("height", String(dh));
    const ctx = this.canvas.getContext("2d");
    if (ctx) {
      ctx.setTransform(this.scale * dpr, 0, 0, this.scale * dpr, 0, 0);
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(this.img, 0, 0);
    }
    this.place();
  }
  place() {
    const s = this.scale;
    this.poly.setAttribute("points", this.quad.map((p) => `${p.x * s},${p.y * s}`).join(" "));
    this.quad.forEach((p, i) => {
      this.handles[i].style.left = `${p.x * s}px`;
      this.handles[i].style.top = `${p.y * s}px`;
    });
    const ok = validQuad(this.quad);
    this.wrap.toggleClass("is-invalid", !ok);
    if (this.saveBtn) this.saveBtn.disabled = !ok;
    const o = outputSize(this.quad);
    this.sizeEl?.setText(ok ? `${o.w} \xD7 ${o.h}` : t.perspectiveInvalid);
  }
  drag(e, i) {
    if (!this.img || e.button !== 0) return;
    e.preventDefault();
    const h = this.handles[i];
    h.setPointerCapture(e.pointerId);
    const W = this.img.naturalWidth;
    const H = this.img.naturalHeight;
    const r0 = this.wrap.getBoundingClientRect();
    const move = (ev) => {
      const x = Math.max(0, Math.min(W, (ev.clientX - r0.left) / this.scale));
      const y = Math.max(0, Math.min(H, (ev.clientY - r0.top) / this.scale));
      this.quad[i] = { x, y };
      this.place();
    };
    const up = () => {
      h.removeEventListener("pointermove", move);
      h.removeEventListener("pointerup", up);
      h.removeEventListener("pointercancel", up);
    };
    h.addEventListener("pointermove", move);
    h.addEventListener("pointerup", up);
    h.addEventListener("pointercancel", up);
  }
  async save() {
    if (!this.img || this.saving || !validQuad(this.quad)) return;
    this.saving = true;
    this.saveBtn.setText(t.processing);
    await new Promise((r) => window.setTimeout(r, 30));
    try {
      const W = this.img.naturalWidth;
      const H = this.img.naturalHeight;
      const src = createEl("canvas");
      src.width = W;
      src.height = H;
      const sctx = src.getContext("2d");
      sctx.drawImage(this.img, 0, 0);
      const data = sctx.getImageData(0, 0, W, H).data;
      const { w, h } = outputSize(this.quad);
      const px = warp(data, W, H, this.quad, w, h);
      const out = createEl("canvas");
      out.width = w;
      out.height = h;
      const octx = out.getContext("2d");
      const jpg = /^jpe?g$/i.test(this.file.extension);
      if (jpg) {
        octx.fillStyle = "#ffffff";
        octx.fillRect(0, 0, w, h);
        const tmp = createEl("canvas");
        tmp.width = w;
        tmp.height = h;
        tmp.getContext("2d").putImageData(new ImageData(px, w, h), 0, 0);
        octx.drawImage(tmp, 0, 0);
      } else octx.putImageData(new ImageData(px, w, h), 0, 0);
      const bytes = await encode(out, mimeOf(this.file.extension), 92);
      await overwriteKeepingTrash(this.app, this.file, bytes, (old) => putBackup(this.file, old));
      this.close();
      this.onDone?.();
      savedNotice(this.file);
    } catch (err) {
      console.error("[gogoga-image] perspective failed", err);
      new import_obsidian24.Notice(t.saveFailed);
      this.saving = false;
      this.saveBtn.setText(t.save);
    }
  }
};

// src/obsidian/resize-modal.ts
var import_obsidian25 = require("obsidian");
var ResizeModal = class extends import_obsidian25.Modal {
  constructor(app, file, onDone) {
    super(app);
    this.file = file;
    this.onDone = onDone;
    this.W = 0;
    this.H = 0;
    this.w = 0;
    this.h = 0;
    this.img = null;
    this.saving = false;
  }
  /** 测试用 */
  state() {
    return { W: this.W, H: this.H, w: this.w, h: this.h };
  }
  onOpen() {
    this.modalEl.addClass("ggi-resize");
    this.titleEl.setText(t.resizeTitle);
    const c = this.contentEl;
    this.info = c.createDiv({ cls: "ggi-resize-info", text: t.loading });
    const row = new import_obsidian25.Setting(c).setName(t.resizeSize).setClass("ggi-resize-row");
    row.addText((tx) => {
      this.wIn = tx.inputEl;
      tx.inputEl.type = "number";
      tx.inputEl.addClass("ggi-resize-w");
      tx.onChange((v) => this.setW(Number(v), false));
    });
    row.controlEl.createSpan({ cls: "ggi-resize-x", text: "\xD7" });
    row.addText((tx) => {
      this.hIn = tx.inputEl;
      tx.inputEl.type = "number";
      tx.inputEl.addClass("ggi-resize-h");
      tx.onChange((v) => this.setH(Number(v)));
    });
    const pct = new import_obsidian25.Setting(c).setName(t.resizePercent);
    for (const p of [25, 50, 75]) pct.addButton((b) => b.setButtonText(`${p}%`).onClick(() => this.setW(Math.round(this.W * p / 100), true)));
    const foot = c.createDiv({ cls: "ggi-resize-foot" });
    foot.createEl("button", { text: t.cancel, attr: { type: "button" } }).addEventListener("click", () => this.close());
    foot.createEl("button", { cls: "mod-cta ggi-resize-save", text: t.save, attr: { type: "button" } }).addEventListener("click", () => void this.save());
    this.scope.register([], "Enter", (e) => {
      e.preventDefault();
      void this.save();
      return false;
    });
    loadImage(this.app, this.file).then(
      (img) => {
        this.img = img;
        this.W = this.w = img.naturalWidth;
        this.H = this.h = img.naturalHeight;
        this.info.setText(t.resizeOriginal(this.W, this.H));
        this.sync(true);
      },
      () => {
        new import_obsidian25.Notice(t.loadFailed);
        this.close();
      }
    );
  }
  onClose() {
    this.contentEl.empty();
  }
  sync(both) {
    if (both || activeDocument.activeElement !== this.wIn) this.wIn.value = String(this.w);
    if (both || activeDocument.activeElement !== this.hIn) this.hIn.value = String(this.h);
  }
  setW(v, both) {
    if (!this.W || !(v > 0)) return;
    this.w = Math.min(this.W, Math.round(v));
    this.h = Math.max(1, Math.round(this.w * this.H / this.W));
    this.sync(both);
  }
  setH(v) {
    if (!this.H || !(v > 0)) return;
    this.h = Math.min(this.H, Math.round(v));
    this.w = Math.max(1, Math.round(this.h * this.W / this.H));
    this.sync(false);
  }
  async save() {
    if (!this.img || this.saving) return;
    if (this.w >= this.W && this.h >= this.H) return this.close();
    this.saving = true;
    try {
      const c = draw({ src: this.img, w: this.W, h: this.H }, this.w, this.h, /^jpe?g$/i.test(this.file.extension));
      const bytes = await encode(c, mimeOf(this.file.extension), 92);
      await overwriteKeepingTrash(this.app, this.file, bytes, (old) => putBackup(this.file, old));
      this.close();
      const restored = this.onDone?.(this.w, this.h);
      savedNotice(this.file, restored || void 0);
    } catch (err) {
      console.error("[gogoga-image] resize failed", err);
      new import_obsidian25.Notice(t.saveFailed);
      this.saving = false;
    }
  }
};

// src/obsidian/edit-items.ts
function editItems(app, file, prefs, cb) {
  if (!canEdit(file)) return [];
  const open = (m) => {
    prefs.lastModal = m;
    m.open();
  };
  const items = [{ title: t.editImage, icon: "crop", run: () => open(new EditModal(app, file, cb.changed)) }];
  for (const [dir, title, icon] of [[-1, t.rotateLeft, "rotate-ccw"], [1, t.rotateRight, "rotate-cw"]])
    items.push({ title, icon, run: () => void quickRotate(app, file, dir).then((ok) => ok && cb.changed()) });
  items.push({ title: t.invert, icon: "contrast", run: () => void quickInvert(app, file).then((ok) => ok && cb.changed()) });
  items.push({ title: t.grayscale, icon: "droplet-off", run: () => void quickGray(app, file).then((ok) => ok && cb.changed()) });
  items.push({
    title: t.annotate,
    icon: "pencil-line",
    run: () => open(new AnnotateModal(app, file, prefs.annotPrefs(), cb.annotated, (p) => prefs.saveAnnotPrefs(p)))
  });
  items.push({ title: t.resizeTitle, icon: "scaling", run: () => open(new ResizeModal(app, file, cb.changed)) });
  items.push({ title: t.perspective, icon: "scan", run: () => open(new PerspectiveModal(app, file, cb.changed)) });
  if (annotOrigin(app, file)) items.push({ title: t.toOrigin, icon: "eraser", run: () => void confirmRestoreOrigin(app, file, cb.changed) });
  void warmAnnot(app, file);
  if (hasBackup(file))
    items.push({
      title: t.restoreBefore,
      icon: "history",
      run: () => void restoreBackup(file).then((ok) => {
        if (ok) cb.changed();
        new import_obsidian26.Notice(ok ? t.restored : t.restoreFailed);
      })
    });
  return items;
}

// src/obsidian/widget.ts
var import_obsidian27 = require("obsidian");

// src/core/size-label.ts
function formatSizeLabel(w, h) {
  if (!Number.isFinite(w) || !Number.isFinite(h)) return null;
  const rw = Math.round(w);
  const rh = Math.round(h);
  if (rw <= 0 || rh <= 0) return null;
  return `${rw} \xD7 ${rh}`;
}
function shouldPlaceOutside(boxW, boxH, badgeW, badgeH, mobile = false) {
  const pad2 = mobile ? 28 : 24;
  const minW = Math.max(badgeW > 0 ? badgeW + pad2 : 0, mobile ? 108 : 100);
  const minH = Math.max(badgeH > 0 ? badgeH + pad2 : 0, mobile ? 56 : 48);
  return boxW < minW || boxH < minH;
}
function measureGroupSize(figWidth, rowRects, gap, hasInnerCaps) {
  if (rowRects.length === 0) return null;
  const w = Math.round(figWidth);
  const rawH = rowRects.length === 1 ? rowRects[0].height : hasInnerCaps ? rowRects.reduce((sum, r) => sum + r.height, 0) + (rowRects.length - 1) * gap : rowRects[rowRects.length - 1].bottom - rowRects[0].top;
  const h = Math.round(rawH);
  if (!Number.isFinite(w) || !Number.isFinite(h) || w <= 0 || h <= 0) return null;
  return { w, h };
}

// src/obsidian/widget.ts
function roots(view) {
  return Array.from(view.contentDOM.querySelectorAll(":scope > .ggi-lp, :scope > .cm-line .ggi-lp-list"));
}
function docLines2(view) {
  return expanded(view.state.doc).lines;
}
var DRAG_START = 6;
var WidgetHost = class {
  constructor(app, blocksOf) {
    this.app = app;
    this.heights = /* @__PURE__ */ new WeakMap();
    this.groupResizing = /* @__PURE__ */ new WeakSet();
    /** 测试用：最近打开的编辑、标注弹窗 */
    this.lastModal = null;
    /** 标注的颜色、粗细（记在设置里） */
    this.annotPrefs = () => ({ color: "#e5373b", size: 1 });
    this.saveAnnotPrefs = () => void 0;
    /** 下载一张网络图片存进库，把这篇笔记里指向它的链接换成本地图片（main 接上粘贴转存那套） */
    this.localizeOne = () => Promise.resolve(false);
    this.wheelW = /* @__PURE__ */ new WeakMap();
    this.lastSource = null;
    this.blocksOf = blocksOf;
  }
  /** 看大图时能切换的一组：这篇笔记里我们接管的所有图，按文件里的顺序（屏幕外没画出来的也算） */
  gallery(view, p, idx) {
    const path = this.path(view);
    const items = [];
    let index = 0;
    for (const b of findBlocks(docLines2(view)))
      b.imgs.forEach((im, i) => {
        const src = im.video ? null : imgSrc(this.app, im, path);
        if (!src) return;
        if (b.start === p.block.start && i === idx) index = items.length;
        items.push({ src, alt: im.alt });
      });
    return { items, index };
  }
  /** 裁剪、旋转、翻转这张图 */
  edit(view, p, idx) {
    const f = imgFile(this.app, p.block.imgs[idx], this.path(view));
    if (!canEdit(f)) return void new import_obsidian27.Notice(t.notEditable);
    this.lastModal = new EditModal(this.app, f, () => recordEdit(view, f.path));
    this.lastModal.open();
  }
  /**
   * 改原图尺寸（文件变小）。笔记里的显示宽度一般不动；单张图缩到比链接里写的宽度还小时去掉链接里的宽度，
   * 否则会被放大到原来的宽度显示、发糊（#18）。换图和去宽度在同一个 transaction 里，⌘Z 一步撤回。
   */
  resizeOriginal(view, p, idx) {
    const img = p.block.imgs[idx];
    const f = imgFile(this.app, img, this.path(view));
    if (!canEdit(f)) return void new import_obsidian27.Notice(t.notEditable);
    this.lastModal = new ResizeModal(this.app, f, (w) => {
      const undo = this.dropWidth(view, img, w, f.path);
      if (!undo) recordEdit(view, f.path);
      return undo ?? void 0;
    });
    this.lastModal.open();
  }
  /**
   * 调整原图尺寸后：单张图、链接宽度比新宽度大时去掉宽度（连同高度），并记一步换图。
   * 去掉了返回「写回宽度」：保存提示里点撤销（只换回图）时调用；没去返回 null
   */
  dropWidth(view, img, w, path) {
    if (!view.dom.isConnected) return null;
    const before = docLines2(view);
    const i = findLine(before, img);
    if (i < 0) return null;
    const b = findBlocks(before).find((x) => i >= x.start && i < x.end);
    const cur = b?.imgs.length === 1 ? b.imgs[0] : null;
    if (!cur || cur.width === void 0 || w >= cur.width) return null;
    const after = before.slice();
    after[i] = setImgWidth(cur, null);
    this.b.write(view, before, after, void 0, void 0, [editMark(path)]);
    const dropped = { ...cur, line: i, raw: after[i] };
    return () => {
      if (!view.dom.isConnected) return;
      const now = docLines2(view);
      const j = findLine(now, dropped);
      if (j < 0) return;
      const back = now.slice();
      back[j] = cur.raw;
      this.b.write(view, now, back);
    };
  }
  /** 透视校正（拍斜的幻灯片、白板拉正） */
  perspective(view, p, idx) {
    const f = imgFile(this.app, p.block.imgs[idx], this.path(view));
    if (!canEdit(f)) return void new import_obsidian27.Notice(t.notEditable);
    this.lastModal = new PerspectiveModal(this.app, f, () => recordEdit(view, f.path));
    this.lastModal.open();
  }
  /** 标注这张图：另存的新图换掉这一行的链接（排版不动） */
  annotate(view, p, idx) {
    const img = p.block.imgs[idx];
    const f = imgFile(this.app, img, this.path(view));
    if (!canEdit(f)) return void new import_obsidian27.Notice(t.notEditable);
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
    after[i] = (img.prefix ?? "") + remoteLink(img.alt, size, url);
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
    for (const el of roots(view)) {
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
    return view.state.field(import_obsidian27.editorInfoField, false)?.file?.path ?? "";
  }
  /** 给新画出来的部件挂事件 */
  attach(view, root, widget) {
    root.addEventListener("pointerdown", closeMenus, true);
    root.addEventListener("pointerdown", (e) => this.onDown(view, root, e));
    root.addEventListener("mousedown", (e) => {
      if (e.target.closest(".ggi-toolbar, .ggi-cap-input, .ggi-src")) return;
      if (onVideo(e.target)) return void e.stopPropagation();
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
        const p2 = this.posOf(view, root);
        if (p2?.block.meta.cols) this.setMeta(view, p2, { cols: void 0 });
        return;
      }
      const img = e.target.closest(".ggi-cell")?.querySelector("img");
      if (!img || e.target.closest(".ggi-toolbar, .ggi-handle, .ggi-gap, .ggi-cap-input, .ggi-src")) return;
      e.preventDefault();
      const p = this.posOf(view, root);
      openImageViewer(img, "ggi-lightbox", { close: t.closeImage, rotate: t.rotateView }, void 0, p ? this.gallery(view, p, this.cellIndex(e.target)) : void 0);
    });
    root.addEventListener("contextmenu", (e) => {
      const p = this.posOf(view, root);
      if (!p) return;
      e.preventDefault();
      const idx = this.cellIndex(e.target);
      this.b.select(view, p, idx);
      this.openMenu(view, root, idx, e);
    });
    root.addEventListener("wheel", (e) => this.onWheel(view, root, e), { passive: false });
    new ResizeObserver(() => {
      if (root.isConnected) this.heights.set(widget, root.offsetHeight);
    }).observe(root);
  }
  onWheel(view, root, e) {
    if (!(e.metaKey || e.ctrlKey) || e.deltaY === 0) return;
    const p = this.posOf(view, root);
    if (!p || p.block.imgs.length !== 1) return;
    const cell = root.querySelector(".ggi-cell");
    const img = mediaOf(cell);
    if (!cell || !img) return;
    e.preventDefault();
    e.stopPropagation();
    const line = p.block.list ? root.closest(".cm-line") : null;
    const max = line ? line.getBoundingClientRect().right - parseFloat(getComputedStyle(line).paddingRight || "0") - img.getBoundingClientRect().left : root.getBoundingClientRect().width;
    let st = this.wheelW.get(root);
    if (!st) {
      const w0 = img.getBoundingClientRect().width;
      st = { w: w0, w0, hadW: cell.hasClass("has-w"), timer: 0 };
      this.wheelW.set(root, st);
    }
    const dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
    st.w = Math.max(32, Math.min(max, st.w * Math.exp(-dy * 15e-4)));
    cell.addClass("has-w");
    cell.style.setProperty("--ggi-w", `${Math.round(st.w)}px`);
    cell.style.removeProperty("--ggi-h");
    if (root.hasClass("is-selected")) this.updateSizeBadge(root);
    window.clearTimeout(st.timer);
    const s = st;
    s.timer = window.setTimeout(() => {
      this.wheelW.delete(root);
      if (Math.abs(s.w - s.w0) < 2 || !view.dom.isConnected) {
        if (!s.hadW) {
          cell.removeClass("has-w");
          cell.style.removeProperty("--ggi-w");
          if (root.hasClass("is-selected")) this.updateSizeBadge(root);
        }
        return;
      }
      const now = this.posOf(view, root);
      if (!now || now.block.imgs.length !== 1) return;
      const before = docLines2(view);
      const img0 = now.block.imgs[0];
      const after = [...before];
      after[img0.line] = setImgWidth(img0, s.w);
      this.b.write(view, before, after, void 0, { from: now.from, idx: 0 });
    }, 400);
  }
  cellIndex(el) {
    const c = el.closest(".ggi-cell");
    return c ? Number(c.dataset.i) || 0 : 0;
  }
  /**
   * 两块图片挨着（中间没有空行）时，点它们之间的缝：在下面这块前面插入一个空行，光标放进去（B 站反馈，像飞书）。
   * 图片在笔记第一行时，点它上沿也一样。缝只在这两种时候显示（styles.css），这里再按原文确认一次
   */
  insertAbove(view, root, p, e) {
    e.preventDefault();
    const doc = view.state.doc;
    const line = doc.lineAt(p.from);
    if (line.from !== p.from) return;
    const above = line.number > 1 ? doc.line(line.number - 1) : null;
    if (above && (!root.previousElementSibling?.classList.contains("ggi-block") || above.text.trim() === "")) return;
    view.dispatch({ changes: { from: p.from, insert: "\n" }, selection: { anchor: p.from }, userEvent: "input.image", scrollIntoView: false });
    view.focus();
  }
  /** 按在图片块的空白处：左边空白放到前一行末尾、右边放到后一行开头；拖动时选文字 */
  blankDown(view, root, p, e) {
    if (e.pointerType === "touch") return;
    e.preventDefault();
    e.stopPropagation();
    const fig = root.querySelector(".ggi-figure")?.getBoundingClientRect();
    const len = view.state.doc.length;
    const anchor = fig && e.clientX < fig.left ? p.block.list || p.from === 0 ? p.from : p.from - 1 : p.block.list || p.to >= len ? p.to : p.to + 1;
    view.focus();
    view.dispatch({ selection: { anchor }, userEvent: "select.pointer", scrollIntoView: false });
    const doc = root.ownerDocument;
    const x0 = e.clientX;
    const y0 = e.clientY;
    let dragging = false;
    const move = (ev) => {
      if (!dragging && Math.hypot(ev.clientX - x0, ev.clientY - y0) < DRAG_START) return;
      dragging = true;
      const head = view.posAtCoords({ x: ev.clientX, y: ev.clientY }, false);
      view.dispatch({ selection: { anchor, head }, userEvent: "select.pointer", scrollIntoView: false });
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
  onDown(view, root, e) {
    const target2 = e.target;
    if (target2.closest(".ggi-toolbar, .ggi-cap-input, .ggi-src")) return;
    if (e.button !== 0) return;
    const p = this.posOf(view, root);
    if (!p) return;
    if (target2.closest(".ggi-handle")) return this.resize(view, root, p, target2.closest(".ggi-handle"), e);
    if (target2.closest(".ggi-gap")) return this.dragGap(view, root, p, target2.closest(".ggi-gap"), e);
    if (target2.closest(".ggi-insert")) return this.insertAbove(view, root, p, e);
    if (isBlank(target2)) return this.blankDown(view, root, p, e);
    const idx = this.cellIndex(target2);
    if (target2.closest(".ggi-grip")) {
      e.preventDefault();
      e.stopPropagation();
      if (e.pointerType !== "touch") view.focus();
      this.b.select(view, p, idx);
      if (!p.block.list) this.maybeDrag(view, root, p, idx, e);
      return;
    }
    if (onVideo(target2)) return void e.stopPropagation();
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
    const capEl = target2.closest(".ggi-cap");
    if (capEl) {
      const cell = capEl.dataset.i !== void 0 ? Number(capEl.dataset.i) : void 0;
      this.b.select(view, p, cell ?? idx);
      const again = this.posOf(view, root);
      if (again) this.editCaption(view, root, again, cell);
      return;
    }
    this.b.select(view, p, idx);
    if (target2.closest(".ggi-cell") && !p.block.list) this.maybeDrag(view, root, p, idx, e);
  }
  /** 按住图片拖：超过几像素才算拖，拖到别的图旁边并排、拖到两段之间挪位置 */
  maybeDrag(view, root, p, idx, e) {
    const doc = root.ownerDocument;
    const x0 = e.clientX;
    const y0 = e.clientY;
    let ghost = null;
    let mark = null;
    let drop = null;
    const img = mediaOf(root.querySelectorAll(".ggi-cell")[idx]);
    const move = (ev) => {
      if (!ghost) {
        if (Math.hypot(ev.clientX - x0, ev.clientY - y0) < DRAG_START) return;
        ghost = doc.body.createDiv({ cls: "ggi-ghost" });
        if (img?.instanceOf(HTMLImageElement)) ghost.appendChild(img.cloneNode());
        else if (img) (0, import_obsidian27.setIcon)(ghost.createDiv({ cls: "ggi-ghost-video" }), "film");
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
    const hit2 = view.dom.ownerDocument.elementFromPoint(x, y);
    let cell = hit2?.closest(".ggi-lp:not(.ggi-lp-list) .ggi-cell") ?? null;
    let beside = null;
    if (!cell) {
      const b = besideRow(view, x, y);
      if (b) ({ cell, side: beside } = b);
    }
    if (cell) {
      const root = cell.closest(".ggi-lp");
      const dst = this.posOf(view, root);
      if (!dst) return null;
      const i = Number(cell.dataset.i) || 0;
      const r = cell.getBoundingClientRect();
      const side = beside ?? (x < r.left + r.width / 2 ? "before" : "after");
      const same = dst.from === src.from;
      const rowEl = cell.parentElement;
      if (dst.block.imgs.length >= 2 && rowEl) {
        const rr = rowEl.getBoundingClientRect();
        const band = Math.min(28, rr.height / 4);
        const where = y < rr.top + band ? "above" : y > rr.bottom - band ? "below" : null;
        if (where) {
          const rows2 = rowsOf(dst.block.meta, dst.block.imgs.length);
          const row = rowOfImg(rows2, i).r;
          if (same) {
            const rf = rowOfImg(rows2, srcIdx).r;
            const at2 = where === "above" ? row : row + 1;
            if (rows2[rf] === 1 && (at2 === rf || at2 === rf + 1)) return null;
          }
          const ok2 = same || dst.block.imgs.length < MAX_GRID;
          const fig = rowEl.parentElement.getBoundingClientRect();
          return { kind: "newrow", dst, r: row, where, ok: ok2, rect: { x: fig.left, y: where === "above" ? rr.top - 3 : rr.bottom + 1, w: fig.width, h: 3 } };
        }
      }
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
    const at = toExpanded(expanded(doc), line.number - 1);
    const whole = src.block.imgs.length === 1;
    const last2 = src.block.metaLine ?? src.block.end - 1;
    if (whole && at >= src.block.start && at <= last2 + 1) return null;
    const c = view.coordsAtPos(line.from);
    const box = view.contentDOM.getBoundingClientRect();
    if (!c) return null;
    return { kind: "line", line: at, ok: true, rect: { x: box.left, y: c.top - 2, w: box.width, h: 3 } };
  }
  applyDrop(view, src, srcIdx, d) {
    const before = docLines2(view);
    let after;
    if (d.kind === "row") after = joinRow(before, src.block.start, srcIdx, d.dst.block.start, d.i, d.side);
    else if (d.kind === "newrow") after = newRow(before, src.block.start, srcIdx, d.dst.block.start, d.r, d.where);
    else after = moveTo(before, src.block.start, srcIdx, d.line);
    if (!after) return;
    this.b.write(view, before, after);
    const raw = src.block.imgs[srcIdx].raw;
    const near = d.kind === "line" ? d.line : d.dst.block.start;
    const blocks = this.blocksOf(view);
    let best = null;
    for (const p of blocks) {
      p.block.imgs.forEach((img, i) => {
        if (img.raw !== raw) return;
        const dist2 = Math.abs(img.line - near);
        if (!best || dist2 < best.dist) best = { p, i, dist: dist2 };
      });
    }
    if (best) this.b.select(view, best.p, best.i);
  }
  /** 拖单图左右边改宽度；居中时两边一起变 */
  resize(view, root, p, handle, e) {
    e.preventDefault();
    e.stopPropagation();
    if (p.block.imgs.length > 1) return this.resizeRow(view, root, p, handle, e);
    const cell = root.querySelector(".ggi-cell");
    const img = mediaOf(cell);
    if (!cell || !img) return;
    const doc = root.ownerDocument;
    const left = handle.hasClass("is-left") || handle.hasClass("is-tl") || handle.hasClass("is-bl");
    const vy = handle.hasClass("is-tl") || handle.hasClass("is-tr") ? -1 : handle.hasClass("is-bl") || handle.hasClass("is-br") ? 1 : 0;
    const center = root.hasClass("ggi-a-center") || root.hasClass("ggi-a-auto") && defaultAlign(root) === "center";
    const box = img.getBoundingClientRect();
    const w0 = box.width;
    const ratio = box.height > 0 ? w0 / box.height : 1;
    const line = p.block.list ? root.closest(".cm-line") : null;
    const max = line ? line.getBoundingClientRect().right - parseFloat(getComputedStyle(line).paddingRight || "0") - img.getBoundingClientRect().left : root.getBoundingClientRect().width;
    const x0 = e.clientX;
    const y0 = e.clientY;
    let w = w0;
    root.addClass("is-resizing");
    const hadW = cell.hasClass("has-w");
    cell.addClass("has-w");
    const move = (ev) => {
      const byX = (ev.clientX - x0) * (left ? -1 : 1) * (center ? 2 : 1);
      const byY = vy ? (ev.clientY - y0) * vy * ratio : 0;
      const dx = Math.abs(byY) > Math.abs(byX) ? byY : byX;
      w = Math.max(32, Math.min(max, w0 + dx));
      cell.style.setProperty("--ggi-w", `${Math.round(w)}px`);
      cell.style.removeProperty("--ggi-h");
      this.updateSizeBadge(root);
    };
    const up = () => {
      doc.removeEventListener("pointermove", move, true);
      doc.removeEventListener("pointerup", up, true);
      doc.removeEventListener("pointercancel", up, true);
      root.removeClass("is-resizing");
      if (Math.abs(w - w0) < 2) {
        if (!hadW) {
          cell.removeClass("has-w");
          cell.style.removeProperty("--ggi-w");
        }
        this.updateSizeBadge(root);
        return;
      }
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
  /**
   * 拖并排、拼图整组的角：整组等比缩放，存成注释里的 w（整组宽度）。最大到排满时的宽度（每张不超过原图），
   * 拖到最大就去掉 w（回到排满）
   */
  resizeRow(view, root, p, handle, e) {
    const fig = root.querySelector(".ggi-figure");
    if (!fig) return;
    const doc = root.ownerDocument;
    const left = handle.hasClass("is-tl") || handle.hasClass("is-bl");
    const vy = handle.hasClass("is-tl") || handle.hasClass("is-tr") ? -1 : 1;
    const center = root.hasClass("ggi-a-center") || root.hasClass("ggi-a-auto") && defaultAlign(root) === "center";
    const w0 = fig.getBoundingClientRect().width;
    const rows2 = Array.from(fig.querySelectorAll(":scope > .ggi-imgs"));
    const h0 = rows2.reduce((a, r) => a + r.getBoundingClientRect().height, 0);
    const ratio = h0 > 0 ? w0 / h0 : 1;
    const had = fig.style.getPropertyValue("--ggi-row-w");
    fig.style.removeProperty("--ggi-row-w");
    const max = fig.getBoundingClientRect().width;
    if (had) fig.style.setProperty("--ggi-row-w", had);
    const x0 = e.clientX;
    const y0 = e.clientY;
    let w = w0;
    root.addClass("is-resizing");
    this.groupResizing.add(root);
    this.updateSizeBadge(root);
    const move = (ev) => {
      const byX = (ev.clientX - x0) * (left ? -1 : 1) * (center ? 2 : 1);
      const byY = (ev.clientY - y0) * vy * ratio;
      const dx = Math.abs(byY) > Math.abs(byX) ? byY : byX;
      w = Math.max(80, Math.min(max, w0 + dx));
      fig.style.setProperty("--ggi-row-w", `${Math.round(w)}px`);
      this.updateSizeBadge(root);
    };
    const up = () => {
      doc.removeEventListener("pointermove", move, true);
      doc.removeEventListener("pointerup", up, true);
      doc.removeEventListener("pointercancel", up, true);
      root.removeClass("is-resizing");
      this.groupResizing.delete(root);
      if (Math.abs(w - w0) < 2) {
        this.updateSizeBadge(root);
        return;
      }
      const edit = editMeta(p.block, { w: w >= max - 2 ? void 0 : Math.round(w) });
      if (!edit) {
        this.updateSizeBadge(root);
        return;
      }
      const before = docLines2(view);
      this.b.write(view, before, applyEdits(before, [edit]), void 0, { from: p.from, idx: 0 });
    };
    doc.addEventListener("pointermove", move, true);
    doc.addEventListener("pointerup", up, true);
    doc.addEventListener("pointercancel", up, true);
  }
  /** 拖并排两张图之间的缝：左右两张一大一小，各自整张按比例缩放（不裁切）；双击恢复等高排满 */
  dragGap(view, root, p, gap, e) {
    e.preventDefault();
    e.stopPropagation();
    const i = Number(gap.dataset.i);
    const cells = Array.from(root.querySelectorAll(".ggi-cell"));
    const widths2 = cells.map((c) => c.getBoundingClientRect().width);
    const ratios2 = cells.map((c) => Number(c.dataset.ratio) || 1.5);
    const rowEl = cells[i]?.parentElement;
    const mine = cells.map((c) => c.parentElement === rowEl);
    const sumR = ratios2.reduce((a, b, k) => a + (mine[k] ? b : 0), 0);
    const rowOf = (k) => cells[k]?.parentElement;
    const rowTotal = (arr, k) => arr.reduce((a, b, j) => a + (rowOf(j) === rowOf(k) ? b : 0), 0);
    const doc = root.ownerDocument;
    const x0 = e.clientX;
    let next2 = widths2;
    root.addClass("is-resizing");
    rowEl?.addClass("has-cols");
    const move = (ev) => {
      const pair = widths2[i] + widths2[i + 1];
      const a = Math.max(40, Math.min(pair - 40, widths2[i] + ev.clientX - x0));
      next2 = [...widths2];
      next2[i] = a;
      next2[i + 1] = pair - a;
      const total = next2.reduce((s, x, k) => s + (mine[k] ? x : 0), 0);
      cells.forEach((c, k) => {
        if (!mine[k]) return;
        const grow = next2[k] / total * sumR;
        c.style.setProperty("--ggi-grow", String(grow));
        c.style.setProperty("--ggi-ar", String(ratios2[k]));
      });
      this.updateSizeBadge(root);
    };
    const up = () => {
      doc.removeEventListener("pointermove", move, true);
      doc.removeEventListener("pointerup", up, true);
      doc.removeEventListener("pointercancel", up, true);
      root.removeClass("is-resizing");
      if (next2 === widths2) return;
      this.setMeta(view, p, { cols: next2.map((x, k) => Math.round(x / rowTotal(next2, k) * 1e3) / 10) });
    };
    doc.addEventListener("pointermove", move, true);
    doc.addEventListener("pointerup", up, true);
    doc.addEventListener("pointercancel", up, true);
  }
  /** 整块重排（排成拼图、合并）：写回后选中这一块的第一张 */
  restructure(view, fn) {
    const before = docLines2(view);
    const after = fn(before);
    if (!after) return;
    this.b.write(view, before, after);
  }
  /** 改注释字段（选中状态留着） */
  setMeta(view, p, patch) {
    const edit = editMeta(p.block, patch);
    if (!edit) return;
    const before = docLines2(view);
    const sel = view.state.field(this.b.selField);
    this.b.write(view, before, applyEdits(before, [edit]), void 0, { from: p.from, idx: sel?.from === p.from ? sel.idx : 0 });
  }
  /** 题注写进单张图的替代文字，注释里的 cap 去掉（一步撤回） */
  setAltCaption(view, p, alt) {
    const before = docLines2(view);
    const img = p.block.imgs[0];
    const edit = p.block.meta.cap !== void 0 ? editMeta(p.block, { cap: void 0 }) : null;
    const after = edit ? applyEdits(before, [edit]) : before.slice();
    if (before[img.line] !== img.raw) return;
    after[img.line] = renderImg({ ...img, alt: [alt, img.align].filter((x) => x).join("|") });
    if (after.join("\n") === before.join("\n")) return;
    const sel = view.state.field(this.b.selField);
    this.b.write(view, before, after, void 0, { from: p.from, idx: sel?.from === p.from ? sel.idx : 0 });
  }
  /** 复制这一块的引用链接；还没有块 id 就生成一个写进去（⌘Z 能撤回） */
  copyRef(view, p, idx) {
    const note = this.app.vault.getFileByPath(this.path(view));
    if (!note) return null;
    let id = blockId(p.block);
    if (!id) {
      const doc = view.state.doc.toString();
      do
        id = Math.random().toString(36).slice(2, 8);
      while (doc.includes(`^${id}`));
      const before = docLines2(view);
      const after = before.slice();
      const placed = placeBid(p.block.imgs.map((im) => before[im.line]), id);
      p.block.imgs.forEach((im, k) => after[im.line] = placed[k]);
      this.b.write(view, before, after, void 0, { from: p.from, idx });
    }
    const link = `![[${this.app.metadataCache.fileToLinktext(note, "", true)}#^${id}]]`;
    void navigator.clipboard.writeText(link).then(() => new import_obsidian27.Notice(t.refCopied));
    return link;
  }
  /**
   * 右键菜单：Obsidian 原生图片菜单的各项都保留（同样的文字、分组、顺序：复制图片、替换、移除、重置大小、
   * 打开 / 重命名 / 别的插件挂在文件菜单上的项、删除图片），我们自己的项放在原生「图片」一组后面。
   * 用的都是公开接口：handleLinkContextMenu（打开、重命名，并触发 file-menu）、promptForDeletion（按 Obsidian 的删除设置进回收站）
   */
  /** 先看一眼这张是不是标注图（菜单里有没有「恢复成原图」），再弹菜单 */
  openMenu(view, root, idx, e) {
    const p = this.posOf(view, root);
    if (!p) return;
    const file = imgFile(this.app, p.block.imgs[idx], this.path(view));
    void warmAnnot(this.app, file).then(() => {
      const now = this.blocksOf(view).find((b) => b.from === p.from);
      if (now?.block.imgs[idx]) this.menu(view, now, idx).showAtMouseEvent(e);
    });
  }
  menu(view, p, idx) {
    const m = new import_obsidian27.Menu();
    m.addSections?.(["title", "image", "ggi-view", "ggi-edit", "ggi-layout"]);
    const img = p.block.imgs[idx];
    const sourcePath = this.path(view);
    const file = imgFile(this.app, img, sourcePath);
    const el = this.rootOf(view, p.from)?.querySelectorAll(".ggi-cell")[idx]?.querySelector("img");
    const lines2 = () => docLines2(view);
    if (el) m.addItem((i) => i.setSection("image").setTitle(obsidianText("interface.menu.copy-image", t.copyImage)).setIcon("lucide-copy").onClick(() => void copyImage(this.app, file, el)));
    if (file && !img.video) m.addItem((i) => i.setSection("image").setTitle(obsidianText("plugins.canvas.action-swap-file", t.swapImage)).setIcon("lucide-arrow-left-right").onClick(() => this.swap(view, img, sourcePath)));
    m.addItem(
      (i) => i.setSection("image").setTitle(img.video ? t.removeVideo : obsidianText("editor.menu.remove-image", t.remove)).setIcon("lucide-image-minus").onClick(() => this.removeAt(view, img))
    );
    if (p.block.imgs.length > 1 && p.block.meta.w) {
      m.addItem(
        (i) => i.setSection("image").setTitle(obsidianText("editor.menu.reset-size", t.resetSize)).setIcon("lucide-rotate-ccw").onClick(() => {
          const edit = editMeta(p.block, { w: void 0 });
          if (!edit) return;
          const before = lines2();
          this.b.write(view, before, applyEdits(before, [edit]), void 0, { from: p.from, idx });
        })
      );
    }
    if (p.block.imgs.length === 1) {
      m.addItem(
        (i) => i.setSection("image").setTitle(obsidianText("editor.menu.reset-size", t.resetSize)).setIcon("lucide-rotate-ccw").setDisabled(img.width === void 0).onClick(() => {
          if (img.width === void 0) return;
          const before = lines2();
          const i0 = findLine(before, img);
          if (i0 < 0) return;
          const after = before.slice();
          after[i0] = setImgWidth(img, null);
          this.b.write(view, before, after, void 0, { from: p.from, idx });
        })
      );
    }
    if (el) m.addItem((i) => i.setSection("ggi-view").setTitle(t.view).setIcon("maximize-2").onClick(() => openImageViewer(el, "ggi-lightbox", { close: t.closeImage, rotate: t.rotateView }, void 0, this.gallery(view, p, idx))));
    m.addItem((i) => i.setSection("ggi-view").setTitle(t.showSource).setIcon("code").onClick(() => this.showSource(view, p)));
    if (file && !img.video)
      m.addItem(
        (i) => i.setSection("ggi-view").setTitle(t.copyBase64).setIcon("binary").onClick(() => void copyBase64(this.app, file).then((ok) => new import_obsidian27.Notice(ok ? t.copied : t.copyFailed)))
      );
    const web = !file && img.kind === "md" && /^https?:\/\//i.test(img.target) ? img.target : null;
    if (web) {
      m.addItem((i) => i.setSection("ggi-view").setTitle(t.copyImageLink).setIcon("link").onClick(() => void navigator.clipboard.writeText(web).then(() => new import_obsidian27.Notice(t.copied))));
      const note = this.app.vault.getFileByPath(sourcePath);
      if (note && !img.video) m.addItem((i) => i.setSection("ggi-edit").setTitle(t.downloadImage).setIcon("download").onClick(() => void this.localizeOne(note, web)));
    }
    m.addItem(
      (i) => i.setSection("ggi-view").setTitle(t.copyMarkdown).setIcon("file-code").onClick(() => {
        void navigator.clipboard.writeText(p.block.imgs.length > 1 ? img.raw : view.state.sliceDoc(p.from, p.to)).then(() => new import_obsidian27.Notice(t.copied));
      })
    );
    if (!p.block.list)
      m.addItem(
        (i) => i.setSection("ggi-view").setTitle(p.block.imgs.length > 1 ? t.copyGroupRef : t.copyBlockRef).setIcon("link-2").onClick(() => this.copyRef(view, p, idx))
      );
    if (canEdit(file)) {
      m.addItem((i) => i.setSection("ggi-edit").setTitle(t.editImage).setIcon("crop").onClick(() => this.edit(view, p, idx)));
      for (const [dir, title, icon] of [[-1, t.rotateLeft, "rotate-ccw"], [1, t.rotateRight, "rotate-cw"]])
        m.addItem(
          (i) => i.setSection("ggi-edit").setTitle(title).setIcon(icon).onClick(() => void quickRotate(this.app, file, dir).then((ok) => ok && recordEdit(view, file.path)))
        );
      m.addItem(
        (i) => i.setSection("ggi-edit").setTitle(t.invert).setIcon("contrast").onClick(() => void quickInvert(this.app, file).then((ok) => ok && recordEdit(view, file.path)))
      );
      m.addItem(
        (i) => i.setSection("ggi-edit").setTitle(t.grayscale).setIcon("droplet-off").onClick(() => void quickGray(this.app, file).then((ok) => ok && recordEdit(view, file.path)))
      );
      m.addItem((i) => i.setSection("ggi-edit").setTitle(t.annotate).setIcon("pencil-line").onClick(() => this.annotate(view, p, idx)));
      m.addItem((i) => i.setSection("ggi-edit").setTitle(t.resizeTitle).setIcon("scaling").onClick(() => this.resizeOriginal(view, p, idx)));
      m.addItem((i) => i.setSection("ggi-edit").setTitle(t.perspective).setIcon("scan").onClick(() => this.perspective(view, p, idx)));
      if (annotOrigin(this.app, file)) m.addItem((i) => i.setSection("ggi-edit").setTitle(t.toOrigin).setIcon("eraser").onClick(() => void confirmRestoreOrigin(this.app, file, () => void 0)));
      if (hasBackup(file))
        m.addItem(
          (i) => i.setSection("ggi-edit").setTitle(t.restoreBefore).setIcon("history").onClick(
            () => void restoreBackup(file).then((ok) => {
              if (ok) recordEdit(view, file.path);
              new import_obsidian27.Notice(ok ? t.restored : t.restoreFailed);
            })
          )
        );
    }
    if (!p.block.list && !p.block.imgs.some((x) => x.video))
      m.addItem(
        (i) => i.setSection("ggi-layout").setTitle(t.invertDark).setIcon("contrast").setChecked(!!p.block.meta.inv).onClick(() => this.setMeta(view, p, { inv: p.block.meta.inv ? void 0 : true }))
      );
    if (p.block.meta.wrap) m.addItem((i) => i.setSection("ggi-layout").setTitle(t.unwrap).setIcon("pilcrow").onClick(() => this.setMeta(view, p, { wrap: void 0, n: void 0 })));
    if (p.block.imgs.length > 1) {
      m.addItem(
        (i) => i.setSection("ggi-layout").setTitle(t.captionRow).setIcon("captions").onClick(() => {
          const root = this.rootOf(view, p.from);
          if (root) this.editCaption(view, root, p);
        })
      );
      m.addItem(
        (i) => i.setSection("ggi-layout").setTitle(t.splitOut).setIcon("ungroup").onClick(() => {
          const before = lines2();
          const after = splitOut(before, p.block.start, idx);
          if (after) this.b.write(view, before, after);
        })
      );
    }
    const n = p.block.imgs.length;
    if (n >= 3) {
      const now = rowsOf(p.block.meta, n);
      for (const per of [2, 3, 4]) {
        if (per >= n) continue;
        const want = Array.from({ length: Math.ceil(n / per) }, (_v, k) => Math.min(per, n - k * per));
        if (want.length === now.length && want.every((x, k) => x === now[k])) continue;
        m.addItem((i) => i.setSection("ggi-layout").setTitle(t.gridPer(per)).setIcon("layout-grid").onClick(() => this.restructure(view, (ls) => arrange(ls, p.block.start, per))));
      }
    }
    if (n >= 2 && n <= MAX_ROW && rowsOf(p.block.meta, n).length > 1)
      m.addItem((i) => i.setSection("ggi-layout").setTitle(t.gridOneRow).setIcon("columns-3").onClick(() => this.restructure(view, (ls) => arrange(ls, p.block.start, MAX_ROW))));
    if (!p.block.list && nextMergeable(lines2(), p.block.start))
      m.addItem((i) => i.setSection("ggi-layout").setTitle(mergeNextIsRow(lines2(), p.block.start) ? t.mergeBelowRow : t.mergeBelow).setIcon(mergeNextIsRow(lines2(), p.block.start) ? "columns-3" : "layout-grid").onClick(() => this.restructure(view, (ls) => mergeNext(ls, p.block.start))));
    const origin = img.kind === "wiki" || !/^[a-z][a-z0-9+.-]*:/i.test(img.target) ? originOf(linkPath(img), file) : void 0;
    if (origin) m.addItem((i) => i.setSection("ggi-layout").setTitle(t.backToRemote).setIcon("globe").onClick(() => this.toRemote(view, img.line, img.raw, origin)));
    if (file) this.app.workspace.handleLinkContextMenu(m, file.path, sourcePath);
    if (file) {
      m.addItem(
        (i) => i.setSection("danger").setTitle(obsidianText("editor.menu.delete-image", t.deleteImage)).setIcon("lucide-trash-2").setWarning(true).onClick(async () => {
          if (await this.app.fileManager.promptForDeletion(file)) this.removeAt(view, img);
        })
      );
    }
    return m;
  }
  /** 去掉这张图的引用（并排里只去掉这一张）；按原文找它现在在哪一行（菜单弹出后笔记可能改过） */
  removeAt(view, img) {
    if (!view.dom.isConnected) return;
    const before = docLines2(view);
    const i = findLine(before, img);
    if (i < 0) return;
    const b = findBlocks(before).find((x) => i >= x.start && i < x.end);
    if (!b) return;
    const from = docLine(view.state.doc, b.start).from;
    this.b.write(view, before, removeImg(before, b.start, i - b.start), { anchor: from });
  }
  /** 原生「替换」：选库里的另一张图，换掉这一行的链接（宽度、替代文字不变；链接格式按 Obsidian 的设置） */
  swap(view, img, sourcePath) {
    new ImagePicker(this.app, (f) => {
      if (!view.dom.isConnected) return;
      const before = docLines2(view);
      const i = findLine(before, img);
      if (i < 0) return;
      const link = "!" + this.app.fileManager.generateMarkdownLink(f, sourcePath);
      const fresh = parseImgLine(link, i);
      if (!fresh) return;
      const after = before.slice();
      after[i] = renderImg({ ...fresh, alt: img.alt, width: img.width, height: img.height, prefix: img.prefix });
      this.b.write(view, before, after);
    }).open();
  }
  /** 按选中状态给部件加 / 去掉工具条、手柄；框选范围盖住的块加高亮 */
  paint(view, sel, blocks) {
    const main = view.state.selection.main;
    for (const root of roots(view)) {
      const p = this.posOf(view, root);
      const on = !!p && !!sel && sel.from === p.from;
      root.toggleClass("is-in-range", !!p && !main.empty && main.from <= p.from && main.to >= p.to);
      const had = root.hasClass("is-selected");
      const hadIdx = root.dataset.sel;
      root.toggleClass("is-selected", on);
      root.querySelectorAll(".ggi-cell").forEach((c, i) => c.toggleClass("is-selected", on && sel.idx === i));
      if (on === had && (!on || hadIdx === String(sel.idx)) && (!on || root.querySelector(".ggi-toolbar"))) {
        if (on) {
          this.placeToolbar(view, root);
          this.updateSizeBadge(root);
        }
        continue;
      }
      root.querySelectorAll(".ggi-toolbar, .ggi-handle, .ggi-gap, .ggi-size").forEach((x) => x.remove());
      delete root.dataset.sel;
      if (!on || !p) continue;
      root.dataset.sel = String(sel.idx);
      this.toolbar(view, root, p);
      this.handles(root, p);
      this.placeToolbar(view, root);
      this.updateSizeBadge(root);
    }
  }
  /** 更新选中图片或拖动整组时的实时尺寸角标（纯视觉提示，pointer-events: none） */
  updateSizeBadge(root) {
    const existing = root.querySelector(".ggi-size");
    const fig = root.querySelector(".ggi-figure");
    if (!root.hasClass("is-selected") || root.hasClass("is-source") || !fig) {
      existing?.remove();
      return;
    }
    const cells = Array.from(root.querySelectorAll(".ggi-cell"));
    const isRow = cells.length > 1;
    const isGroup = isRow && this.groupResizing.has(root);
    let label = null;
    let insideHost;
    let outsideHost;
    let boxW;
    let boxH;
    let refRect;
    let cellEdge = null;
    if (isGroup) {
      const rowEls = Array.from(fig.querySelectorAll(":scope > .ggi-imgs"));
      if (rowEls.length === 0) {
        existing?.remove();
        return;
      }
      const gap = parseFloat(getComputedStyle(root).getPropertyValue("--ggi-gap")) || 6;
      const hasInnerCaps = !!fig.querySelector(":scope > .ggi-caps");
      const figRect = fig.getBoundingClientRect();
      const rowRects = rowEls.map((r) => r.getBoundingClientRect());
      const sz = measureGroupSize(figRect.width, rowRects, gap, hasInnerCaps);
      label = sz ? formatSizeLabel(sz.w, sz.h) : null;
      const lastRect = rowRects[rowRects.length - 1];
      insideHost = rowEls[rowEls.length - 1];
      outsideHost = fig;
      boxW = lastRect.width;
      boxH = lastRect.height;
      refRect = figRect;
    } else {
      const cell = cells[isRow ? Number(root.dataset.sel ?? 0) : 0];
      const media = cell && !cell.hasClass("is-missing") ? mediaOf(cell) : null;
      if (!cell || !media || !isMediaReady(media)) {
        existing?.remove();
        return;
      }
      const r = media.getBoundingClientRect();
      label = formatSizeLabel(r.width, r.height);
      insideHost = cell;
      outsideHost = isRow ? cell : fig;
      boxW = r.width;
      boxH = r.height;
      refRect = isRow ? cell.getBoundingClientRect() : fig.getBoundingClientRect();
      if (isRow && cell.parentElement) {
        const rowCells = Array.from(cell.parentElement.querySelectorAll(":scope > .ggi-cell"));
        const pos = rowCells.indexOf(cell);
        if (rowCells.length > 1 && pos >= 0) cellEdge = pos === 0 ? "left" : pos === rowCells.length - 1 ? "right" : "center";
      }
    }
    if (!label) {
      existing?.remove();
      return;
    }
    const badge = existing ?? insideHost.createDiv({ cls: "ggi-size", attr: { "aria-hidden": "true" } });
    if (badge.textContent !== label) badge.setText(label);
    badge.toggleClass("is-group", isGroup);
    const br = badge.getBoundingClientRect();
    const mobile = root.ownerDocument.body.hasClass("is-mobile");
    const outside = shouldPlaceOutside(boxW, boxH, br.width, br.height, mobile);
    const host = outside ? outsideHost : insideHost;
    if (badge.parentElement !== host) host.appendChild(badge);
    let above = false;
    let align = "left";
    if (outside) {
      const bar = root.querySelector(".ggi-toolbar");
      above = !!bar && (bar.hasClass("is-below") || bar.hasClass("is-at-cell") && bar.getBoundingClientRect().top >= refRect.bottom - 2);
      if (cellEdge) align = cellEdge;
      else if (root.hasClass("ggi-wrap-right") || root.hasClass("ggi-a-right")) align = "right";
      else if (root.hasClass("ggi-a-center") || root.hasClass("ggi-a-auto") && defaultAlign(root) === "center") align = "center";
      else align = "left";
    }
    badge.toggleClass("is-outside", outside);
    badge.toggleClass("is-above", outside && above);
    badge.toggleClass("is-align-left", outside && align === "left");
    badge.toggleClass("is-align-right", outside && align === "right");
    badge.toggleClass("is-align-center", outside && align === "center");
  }
  /** 图片顶到编辑区上沿、上面放不下工具条：放到图片下面 */
  placeToolbar(view, root) {
    const bar = root.querySelector(".ggi-toolbar");
    const fig = root.querySelector(".ggi-figure");
    if (!bar || !fig) return;
    const cells = root.querySelectorAll(".ggi-cell");
    const cell = cells.length > 1 ? cells[Number(root.dataset.sel ?? 0)] : void 0;
    if (!cell) {
      bar.removeClass("is-at-cell");
      const top = fig.getBoundingClientRect().top - bar.offsetHeight - 12;
      bar.toggleClass("is-below", top < view.scrollDOM.getBoundingClientRect().top);
      return;
    }
    const f = fig.getBoundingClientRect();
    const c = cell.getBoundingClientRect();
    const w = bar.offsetWidth;
    const h = bar.offsetHeight;
    const left = Math.max(0, Math.min(c.left + c.width / 2 - w / 2 - f.left, f.width - w));
    const below = c.top - h - 12 < view.scrollDOM.getBoundingClientRect().top;
    bar.addClass("is-at-cell");
    bar.removeClass("is-below");
    bar.style.left = `${left}px`;
    bar.style.top = `${below ? c.bottom - f.top + 8 : c.top - f.top - h - 8}px`;
  }
  handles(root, p) {
    const cells = Array.from(root.querySelectorAll(".ggi-cell"));
    if (p.block.imgs.length === 1) {
      const c = cells[0];
      if (!c || c.hasClass("is-missing")) return;
      c.createDiv({ cls: "ggi-handle is-left" });
      c.createDiv({ cls: "ggi-handle is-right" });
      for (const k of ["tl", "tr", "bl", "br"]) c.createDiv({ cls: `ggi-handle is-corner is-${k}` });
      return;
    }
    const rowEls = Array.from(root.querySelectorAll(".ggi-figure > .ggi-imgs"));
    if (rowEls.length) {
      for (const k of ["tl", "tr"]) rowEls[0].createDiv({ cls: `ggi-handle is-corner is-row is-${k}` });
      for (const k of ["bl", "br"]) rowEls[rowEls.length - 1].createDiv({ cls: `ggi-handle is-corner is-row is-${k}` });
    }
    cells.forEach((c, i) => {
      if (c.nextElementSibling?.hasClass("ggi-cell") !== true) return;
      const g = c.createDiv({ cls: "ggi-gap", attr: { "data-i": String(i) } });
      (0, import_obsidian27.setTooltip)(g, t.resetCols, { placement: "top" });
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
    if (root.ownerDocument.body.hasClass("is-mobile") && !p.block.list) {
      const g = bar.createEl("button", { cls: "ggi-tb-btn clickable-icon ggi-tb-drag", attr: { "aria-label": t.dragMove, type: "button" } });
      (0, import_obsidian27.setIcon)(g, "grip-vertical");
      let down = [0, 0];
      g.addEventListener("pointerdown", (e) => {
        if (e.button !== 0) return;
        down = [e.clientX, e.clientY];
        e.preventDefault();
        e.stopPropagation();
        const now = this.posOf(view, root);
        if (!now) return;
        const sel = view.state.field(this.b.selField);
        this.maybeDrag(view, root, now, sel?.from === now.from ? sel.idx : 0, e);
      });
      g.addEventListener("click", (e) => {
        e.preventDefault();
        if (Math.hypot(e.clientX - down[0], e.clientY - down[1]) < DRAG_START) new import_obsidian27.Notice(t.dragMoveHint);
      });
      bar.createDiv({ cls: "ggi-tb-sep" });
    }
    const btn = (icon, label, on, run) => {
      const b = bar.createEl("button", { cls: "ggi-tb-btn clickable-icon" + (on ? " is-active" : ""), attr: { "aria-label": label, type: "button" } });
      (0, import_obsidian27.setIcon)(b, icon);
      (0, import_obsidian27.setTooltip)(b, label, { placement: "top" });
      b.addEventListener("click", (ev) => {
        ev.preventDefault();
        run(ev);
      });
      return b;
    };
    const off = (icon, label) => {
      const b = bar.createEl("button", { cls: "ggi-tb-btn clickable-icon is-disabled", attr: { "aria-label": label, "aria-disabled": "true", type: "button" } });
      (0, import_obsidian27.setIcon)(b, icon);
      (0, import_obsidian27.setTooltip)(b, `${label}\uFF1A${t.listNoLayout}`, { placement: "top" });
      b.addEventListener("click", (ev) => {
        ev.preventDefault();
        new import_obsidian27.Notice(t.listNoLayout);
      });
    };
    if (p.block.list) {
      off("align-left", t.alignLeft);
      off("align-center", t.alignCenter);
      off("align-right", t.alignRight);
      bar.createDiv({ cls: "ggi-tb-sep" });
      off("pilcrow-left", t.wrapLeft);
      off("pilcrow-right", t.wrapRight);
      bar.createDiv({ cls: "ggi-tb-sep" });
      off("captions", t.caption);
    }
    const def = defaultAlign(root);
    const curA = meta.a ?? def;
    const align = (a) => () => {
      if (!meta.wrap && a === curA) return;
      this.setMeta(view, p, { a: a === def ? void 0 : a, wrap: void 0 });
    };
    if (!p.block.list) {
      btn("align-left", t.alignLeft, !meta.wrap && curA === "left", align("left"));
      btn("align-center", t.alignCenter, !meta.wrap && curA === "center", align("center"));
      btn("align-right", t.alignRight, !meta.wrap && curA === "right", align("right"));
    }
    if (!row && !p.block.list) {
      bar.createDiv({ cls: "ggi-tb-sep" });
      const wrap = (w) => (ev) => {
        if (meta.wrap === w) {
          const m = new import_obsidian27.Menu();
          m.addItem((i) => i.setTitle(t.unwrap).setIcon("pilcrow").onClick(() => this.setMeta(view, p, { wrap: void 0, n: void 0 })));
          m.addSeparator();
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
    const cur = view.state.field(this.b.selField)?.idx ?? 0;
    if (!p.block.list) {
      bar.createDiv({ cls: "ggi-tb-sep" });
      if (row) btn("captions", t.captionCell, !!meta.caps?.[cur]?.trim(), () => this.editCaption(view, root, p, cur));
      else btn("captions", t.caption, !!meta.cap, () => this.editCaption(view, root, p));
    }
    if (canEdit(imgFile(this.app, p.block.imgs[cur] ?? p.block.imgs[0], this.path(view)))) {
      btn("crop", t.editImage, false, () => this.edit(view, p, cur));
      btn("pencil-line", t.annotate, false, () => this.annotate(view, p, cur));
    }
    if (row && meta.cols) btn("columns-2", t.resetCols, false, () => this.setMeta(view, p, { cols: void 0 }));
    btn("code", t.showSource, false, () => this.showSource(view, p));
    btn("more-horizontal", t.more, false, (ev) => {
      const sel = view.state.field(this.b.selField);
      this.openMenu(view, root, sel?.from === p.from ? sel.idx : 0, ev);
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
  /** 在题注的位置放一个输入框：回车保存，Shift+Enter 换行，Esc 取消，点别处也保存。cell 给了是并排里第几张图自己的题注 */
  editCaption(view, root, p, cell) {
    const fig = root.querySelector(".ggi-figure");
    if (!fig || fig.querySelector(".ggi-cap-input")) return;
    const n = p.block.imgs.length;
    const own = cell !== void 0 && n > 1;
    const caps = own ? p.block.meta.caps?.length === n ? [...p.block.meta.caps] : p.block.imgs.map(() => "") : [];
    const cap = own ? fig.querySelector(`:scope > .ggi-caps > .ggi-cap[data-i="${cell}"]`) : fig.querySelector(":scope > .ggi-cap");
    cap?.addClass("is-hidden");
    const input = fig.createEl("textarea", { cls: "ggi-cap-input", attr: { rows: "1", placeholder: own ? t.captionCellPlaceholder(cell + 1) : t.captionPlaceholder } });
    const fit = () => {
      input.style.removeProperty("height");
      input.setCssProps({ height: `${input.scrollHeight}px` });
    };
    input.addEventListener("input", fit);
    if (own && cap) {
      cap.after(input);
      input.style.setProperty("--ggi-grow", cap.style.getPropertyValue("--ggi-grow"));
    } else if (own && root.hasClass("ggi-grid")) {
      const row = fig.querySelector(`:scope > .ggi-imgs > .ggi-cell[data-i="${cell}"]`)?.parentElement;
      row?.after(input);
    }
    const img0 = p.block.imgs[0];
    const altMode = !own && n === 1 && isCaptionAlt();
    const old = own ? caps[cell] : p.block.meta.cap ?? (altMode ? img0.alt : "");
    input.value = old;
    fit();
    let done = false;
    const finish = (save2) => {
      if (done) return;
      done = true;
      const v = captionText(input.value);
      input.remove();
      cap?.removeClass("is-hidden");
      if (save2 && v !== old.trim()) {
        const alt = altMode && !v.includes("\n") ? altCaption(v) : null;
        if (own) {
          caps[cell] = v;
          this.setMeta(view, p, { caps: caps.some((c) => c.trim()) ? caps : void 0 });
        } else if (alt !== null) this.setAltCaption(view, p, alt);
        else this.setMeta(view, p, { cap: v || void 0 });
      }
      view.focus();
    };
    input.addEventListener("keydown", (e) => {
      e.stopPropagation();
      if (e.isComposing) return;
      if (e.key === "Enter" && !e.shiftKey) {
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
function besideRow(view, x, y) {
  const box = view.contentDOM.getBoundingClientRect();
  if (x < box.left || x > box.right) return null;
  for (const row of Array.from(view.dom.querySelectorAll(".ggi-lp:not(.ggi-lp-list) .ggi-imgs"))) {
    const rr = row.getBoundingClientRect();
    if (y < rr.top || y > rr.bottom) continue;
    const cells = Array.from(row.querySelectorAll(":scope > .ggi-cell"));
    if (!cells.length) continue;
    const first = cells[0];
    const last2 = cells[cells.length - 1];
    if (x < first.getBoundingClientRect().left) return { cell: first, side: "before" };
    if (x > last2.getBoundingClientRect().right) return { cell: last2, side: "after" };
  }
  return null;
}
function showDrop(mark, d) {
  mark.toggleClass("is-hidden", !d);
  if (!d) return;
  mark.toggleClass("is-bad", !d.ok);
  mark.style.setProperty("--x", `${d.rect.x}px`);
  mark.style.setProperty("--y", `${d.rect.y}px`);
  mark.style.setProperty("--w", `${d.rect.w}px`);
  mark.style.setProperty("--h", `${d.rect.h}px`);
  mark.setAttr("aria-label", d.ok ? "" : d.kind === "newrow" ? t.gridFull : t.rowFull);
}
function obsidianText(key, fallback) {
  try {
    const i18 = window.i18next;
    const s = i18?.t(key);
    if (typeof s === "string" && s && s !== key) return s;
  } catch {
  }
  return fallback;
}
function findLine(lines2, img) {
  return lines2[img.line] === img.raw ? img.line : lines2.indexOf(img.raw);
}
var PICK_EXT = /* @__PURE__ */ new Set(["png", "jpg", "jpeg", "gif", "webp", "svg", "bmp", "avif"]);
var ImagePicker = class extends import_obsidian27.FuzzySuggestModal {
  constructor(app, pick) {
    super(app);
    this.pick = pick;
    this.setPlaceholder(t.swapPlaceholder);
  }
  getItems() {
    return this.app.vault.getFiles().filter((f) => PICK_EXT.has(f.extension.toLowerCase()));
  }
  getItemText(f) {
    return f.path;
  }
  onChooseItem(f) {
    this.pick(f);
  }
};
function closeMenus(e) {
  const doc = e.target?.ownerDocument;
  if (!doc?.body.querySelector(".menu")) return;
  doc.body.dispatchEvent(new MouseEvent("mousedown", { bubbles: true, cancelable: true, view: doc.defaultView, clientX: e.clientX, clientY: e.clientY, button: e.button }));
}
async function copyImage(app, file, shown) {
  try {
    let blob = null;
    if (file) {
      const type = MIME3[file.extension.toLowerCase()] ?? "image/png";
      const raw = new Blob([await app.vault.readBinary(file)], { type });
      blob = type === "image/png" ? raw : await toPng(raw);
    } else {
      const img = shown.dataset.full && shown.getAttribute("src") !== shown.dataset.full ? await loadSrc(shown.dataset.full) : shown;
      blob = await drawPng(img, img.naturalWidth, img.naturalHeight);
    }
    if (!blob) throw new Error("no blob");
    await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
    new import_obsidian27.Notice(t.copied);
  } catch (e) {
    console.error("gogoga-image: copy image failed", e);
    new import_obsidian27.Notice(t.copyFailed);
  }
}
var MIME3 = { png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", gif: "image/gif", webp: "image/webp", bmp: "image/bmp", svg: "image/svg+xml", avif: "image/avif" };
async function toPng(blob) {
  const url = URL.createObjectURL(blob);
  try {
    const img = await loadSrc(url);
    return await drawPng(img, img.naturalWidth || 1, img.naturalHeight || 1);
  } finally {
    URL.revokeObjectURL(url);
  }
}
async function drawPng(img, w, h) {
  const c = createEl("canvas");
  c.width = w;
  c.height = h;
  c.getContext("2d").drawImage(img, 0, 0, w, h);
  return await new Promise((r) => c.toBlob(r, "image/png"));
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
function onVideo(el) {
  return el.instanceOf(HTMLVideoElement) && !!el.closest(".ggi-cell");
}
function isMediaReady(m) {
  return m.instanceOf(HTMLVideoElement) ? m.readyState >= 1 && m.videoWidth > 0 && m.videoHeight > 0 : m.complete && m.naturalWidth > 0 && m.naturalHeight > 0;
}
function isBlank(el) {
  return !!el.closest(".ggi-lp") && !el.closest(".ggi-figure, .ggi-insert, .ggi-toolbar, .ggi-handle, .ggi-gap, .ggi-src, .ggi-cap-input");
}

// src/obsidian/reading-menu.ts
var IMAGE_EXT2 = /* @__PURE__ */ new Set(["png", "jpg", "jpeg", "gif", "webp", "svg", "bmp", "avif", "heic", "tif", "tiff"]);
function hit(app, e) {
  const img = e.target?.closest?.("img");
  if (!img?.instanceOf(HTMLImageElement)) return null;
  const preview = img.closest(".markdown-reading-view .markdown-preview-view");
  if (!preview) return null;
  let found = null;
  app.workspace.iterateAllLeaves((l) => {
    if (!found && l.view instanceof import_obsidian28.MarkdownView && l.view.getMode() === "preview" && l.view.containerEl.contains(img)) found = l.view;
  });
  return found ? { img, view: found } : null;
}
function fileOfImg(app, img, sourcePath) {
  const embed = img.closest(".internal-embed")?.getAttribute("src");
  if (embed) {
    const f = app.metadataCache.getFirstLinkpathDest(embed.split("#")[0], sourcePath);
    if (f instanceof import_obsidian28.TFile) return f;
  }
  const src = (img.dataset.full || img.getAttribute("src") || "").split("?")[0];
  if (!/^app:\/\//i.test(src)) return null;
  for (const f of app.vault.getFiles()) {
    if (!IMAGE_EXT2.has(f.extension.toLowerCase())) continue;
    if (app.vault.getResourcePath(f).split("?")[0] === src) return f;
  }
  return null;
}
function webUrl(img) {
  const src = img.dataset.full || img.getAttribute("src") || "";
  return /^https?:\/\//i.test(src) ? src : null;
}
function galleryOf(view, img) {
  const all = Array.from(view.containerEl.querySelectorAll(".markdown-reading-view .markdown-preview-view img")).filter(
    (x) => !x.closest(".callout-icon, .ggi-toolbar") && (x.getAttribute("src") || "") !== ""
  );
  const items = all.map((x) => ({ src: x.dataset.full || x.currentSrc || x.src, alt: x.alt }));
  return { items, index: Math.max(0, all.indexOf(img)) };
}
function rerender(view) {
  view.previewMode.rerender?.(true);
}
async function relinkAnnotated(app, note, old, nf, nth) {
  let done = false;
  await app.vault.process(note, (text) => {
    const lines2 = text.split("\n");
    let k = 0;
    for (let i = 0; i < lines2.length; i++) {
      const img = parseImgLine(lines2[i], i);
      if (!img || imgFile(app, img, note.path) !== old) continue;
      if (k++ !== nth) continue;
      lines2[i] = retargetImg(img, nf.name);
      done = true;
      break;
    }
    return done ? lines2.join("\n") : text;
  });
  return done;
}
function buildMenu(host, img, view) {
  const { app } = host;
  const m = new import_obsidian28.Menu();
  m.addSections?.(["title", "image", "ggi-view", "ggi-edit", "open", "action", "view", "info", "system", "", "danger"]);
  const note = view.file;
  const sourcePath = note?.path ?? "";
  const file = fileOfImg(app, img, sourcePath);
  const web = file ? null : webUrl(img);
  m.addItem((i) => i.setSection("image").setTitle(obsidianText("interface.menu.copy-image", t.copyImage)).setIcon("lucide-copy").onClick(() => void copyImage(app, file, img)));
  m.addItem((i) => i.setSection("ggi-view").setTitle(t.view).setIcon("maximize-2").onClick(() => openImageViewer(img, "ggi-lightbox", { close: t.closeImage, rotate: t.rotateView }, void 0, galleryOf(view, img))));
  if (file)
    m.addItem(
      (i) => i.setSection("ggi-view").setTitle(t.copyBase64).setIcon("binary").onClick(() => void copyBase64(app, file).then((ok) => new import_obsidian28.Notice(ok ? t.copied : t.copyFailed)))
    );
  if (web) {
    m.addItem((i) => i.setSection("ggi-view").setTitle(t.copyImageLink).setIcon("link").onClick(() => void navigator.clipboard.writeText(web).then(() => new import_obsidian28.Notice(t.copied))));
    if (note) m.addItem((i) => i.setSection("ggi-edit").setTitle(t.downloadImage).setIcon("download").onClick(() => void host.widgets.localizeOne(note, web)));
  }
  if (file) {
    const after = () => rerender(view);
    const nth = () => {
      const same = Array.from(view.containerEl.querySelectorAll(".markdown-reading-view .markdown-preview-view img")).filter(
        (x) => x === img || fileOfImg(app, x, sourcePath) === file
      );
      return Math.max(0, same.indexOf(img));
    };
    for (const it of editItems(app, file, host.widgets, {
      changed: after,
      annotated: (nf, created) => {
        if (created && note) void relinkAnnotated(app, note, file, nf, nth()).then((ok) => ok ? void 0 : savedNotice(nf));
        else {
          savedNotice(nf);
          after();
        }
      }
    }))
      m.addItem((i) => i.setSection("ggi-edit").setTitle(it.title).setIcon(it.icon).onClick(it.run));
  }
  if (file) app.workspace.handleLinkContextMenu(m, file.path, sourcePath);
  return m;
}
function readingMenuHandler(host) {
  return (e) => {
    if (!host.enabled()) return;
    const h = hit(host.app, e);
    if (!h) return;
    e.preventDefault();
    e.stopPropagation();
    const file = fileOfImg(host.app, h.img, h.view.file?.path ?? "");
    void warmAnnot(host.app, file).then(() => buildMenu(host, h.img, h.view).showAtMouseEvent(e));
  };
}

// src/obsidian/click-view.ts
var IMAGE_TAB = '.workspace-leaf-content[data-type="image"]';
var READING_SKIP = "a, .cm-editor, .canvas, .canvas-node, .canvas-embed, .ggt, .mm-viewport, .gg-mm-node, .callout-icon, .ggi-toolbar";
function clickViewHandler(host) {
  return (e) => {
    if (e.button !== 0 || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const el = e.target;
    if (!el || el.tagName !== "IMG") return;
    const img = el;
    if (!img.currentSrc && !img.src) return;
    const inPopover = !!img.closest(".hover-popover, .popover") && !img.closest(".cm-editor");
    const inTab = !!img.closest(IMAGE_TAB);
    if (inPopover || inTab) {
      e.preventDefault();
      e.stopPropagation();
      openImageViewer(img, "ggi-lightbox", { close: t.closeImage, rotate: t.rotateView });
      return;
    }
    if (!host.reading() || img.closest(READING_SKIP)) return;
    const h = hit(host.app, e);
    if (!h) return;
    e.preventDefault();
    e.stopPropagation();
    openImageViewer(img, "ggi-lightbox", { close: t.closeImage, rotate: t.rotateView }, void 0, galleryOf(h.view, img));
  };
}

// src/obsidian/follow.ts
var import_obsidian29 = require("obsidian");
function noteOf(path) {
  const name = path.slice(path.lastIndexOf("/") + 1);
  return { note: noteTitle(name.replace(/\.md$/i, "")), noteFolder: folderOf(path) };
}
function folderTemplate(o) {
  const own = o.folder().trim();
  if (own) return own;
  const v = o.app.vault.getConfig("attachmentFolderPath");
  const cfg = typeof v === "string" ? v : "";
  return cfg.startsWith("./") || cfg === "." ? cfg : "";
}
async function onlyUsedBy(app, f, note) {
  for (const [src, targets] of Object.entries(app.metadataCache.resolvedLinks)) if (targets[f.path] && src !== note) return false;
  const needle = JSON.stringify(f.path).slice(1, -1);
  for (const c of app.vault.getFiles()) if (c.extension === "canvas" && (await app.vault.cachedRead(c)).includes(needle)) return false;
  return true;
}
function freePath2(app, folder, base, ext, self2) {
  const at = (b) => folder ? `${folder}/${b}.${ext}` : `${b}.${ext}`;
  let p = at(base);
  for (let i = 2; app.vault.getAbstractFileByPath(p) && app.vault.getAbstractFileByPath(p) !== self2; i++) p = at(`${base}-${i}`);
  return p;
}
async function followNote(o, note, oldPath) {
  const { app } = o;
  const old = noteOf(oldPath);
  const now = noteOf(note.path);
  if (old.note === now.note && old.noteFolder === now.noteFolder) return 0;
  const tpl = o.template();
  const ftpl = folderTemplate(o);
  const targets = Object.keys(app.metadataCache.resolvedLinks[note.path] ?? {});
  const emptied = /* @__PURE__ */ new Set();
  let n = 0;
  for (const p of targets) {
    const f = app.vault.getAbstractFileByPath(p);
    if (!(f instanceof import_obsidian29.TFile) || !(IMAGE_EXT.has(f.extension.toLowerCase()) || ATTACH_EXT.has(f.extension.toLowerCase()))) continue;
    const base = renameForNote(tpl, f.basename, old.note, now.note);
    const cur = folderOf(f.path);
    const folder = folderForNote(ftpl, cur, old, now);
    if (base === null && folder === null) continue;
    if (!await onlyUsedBy(app, f, note.path)) continue;
    const target2 = freePath2(app, folder ?? cur, base ?? f.basename, f.extension, f);
    if (target2 === f.path) continue;
    try {
      await moveImage(app, f, target2, { path: note.path, staleFolder: old.noteFolder });
      n++;
      if (folder !== null) emptied.add(cur);
    } catch (err) {
      console.error("[gogoga-image] follow note rename failed", f.path, err);
    }
  }
  for (const dir of emptied) {
    let d = dir;
    while (d && d !== old.noteFolder && d !== now.noteFolder) {
      const folder = app.vault.getAbstractFileByPath(d);
      if (!(folder instanceof import_obsidian29.TFolder) || folder.children.length) break;
      await app.fileManager.trashFile(folder);
      d = folderOf(d);
    }
  }
  return n;
}
function followRenames(o) {
  const queue = /* @__PURE__ */ new Map();
  let timer = 0;
  const flush = async () => {
    const jobs = [...queue];
    queue.clear();
    let n = 0;
    for (const [f, old] of jobs) if (f.parent) n += await followNote(o, f, old);
    if (n) new import_obsidian29.Notice(t.followMoved(n), 4e3);
  };
  return (file, oldPath) => {
    if (!(file instanceof import_obsidian29.TFile) || file.extension !== "md" || !o.enabled()) return;
    if (!queue.has(file)) queue.set(file, oldPath);
    window.clearTimeout(timer);
    timer = window.setTimeout(() => void flush(), 800);
  };
}

// src/obsidian/excalidraw.ts
var import_obsidian30 = require("obsidian");
var IDS = ["obsidian-excalidraw-plugin:annotate-image", "obsidian-excalidraw-plugin:crop-image"];
var WAIT2 = 10 * 60 * 1e3;
var WRAPPED = Symbol("ggi-excalidraw");
function cmOf(editor) {
  return editor.cm;
}
function lines(view) {
  const out = [];
  for (let i = 1; i <= view.state.doc.lines; i++) out.push(view.state.doc.line(i).text);
  return out;
}
function aloneImgLine(real, line) {
  const ex = expandInline(real);
  if (ex.map.filter((r) => r === line).length !== 1) return false;
  const k = toExpanded(ex, line);
  return findBlocks(ex.lines).some((b) => !b.list && b.imgs.some((i) => i.line === k));
}
function target(o, editor) {
  const view = cmOf(editor);
  if (!view) return null;
  const real = lines(view);
  const sel = o.selected(view);
  if (sel) {
    const p = o.blocks(view).find((b) => b.from === sel.from);
    const img = p?.block.imgs[sel.idx];
    if (!img) return null;
    const line2 = toReal(expandInline(real), img.line);
    return aloneImgLine(real, line2) ? { line: line2, fake: true } : null;
  }
  const line = editor.getCursor().line;
  return aloneImgLine(real, line) ? { line, fake: false } : null;
}
function intercept(editor, line) {
  const own = Object.prototype.hasOwnProperty.call(editor, "setLine");
  const prev = editor.setLine;
  let timer = 0;
  const restore = () => {
    window.clearTimeout(timer);
    if (editor.setLine !== mine) return;
    if (own) editor.setLine = prev;
    else delete editor.setLine;
  };
  const mine = function(n, text) {
    restore();
    const view = cmOf(editor);
    if (n !== line || !view || parseImgLine(text)) return prev.call(editor, n, text);
    const real = lines(view);
    const ex = expandInline(real);
    const k = toExpanded(ex, n);
    const b = findBlocks(ex.lines).find((x) => !x.list && x.imgs.some((i2) => i2.line === k));
    if (!b || ex.map.filter((r) => r === n).length !== 1) return prev.call(editor, n, text);
    const after = collapseEdit(real, ex, replaceWithEmbed(ex.lines, b.start, b.imgs.findIndex((i2) => i2.line === k), text));
    const a = real.join("\n");
    const z = after.join("\n");
    let i = 0;
    while (i < a.length && i < z.length && a[i] === z[i]) i++;
    let j = 0;
    while (j < a.length - i && j < z.length - i && a[a.length - 1 - j] === z[z.length - 1 - j]) j++;
    view.dispatch({ changes: { from: i, to: a.length - j, insert: z.slice(i, z.length - j) }, userEvent: "input.excalidraw" });
  };
  editor.setLine = mine;
  timer = window.setTimeout(restore, WAIT2);
  return restore;
}
function hookExcalidraw(o) {
  const cmds = o.app.commands;
  if (!cmds?.commands) return () => {
  };
  const pending = /* @__PURE__ */ new Set();
  const wrap = (cmd) => {
    if (!cmd || !IDS.includes(cmd.id) || cmd[WRAPPED] || typeof cmd.checkCallback !== "function") return;
    const orig = cmd.checkCallback;
    cmd[WRAPPED] = orig;
    cmd.checkCallback = function(checking) {
      const mv = o.enabled() ? o.app.workspace.getActiveViewOfType(import_obsidian30.MarkdownView) : null;
      const t2 = mv && mv.getMode() === "source" ? target(o, mv.editor) : null;
      if (!mv || !t2) return orig.call(this, checking);
      const ed = mv.editor;
      const own = Object.prototype.hasOwnProperty.call(ed, "getCursor");
      const prev = ed.getCursor;
      if (t2.fake) ed.getCursor = () => ({ line: t2.line, ch: 0 });
      try {
        const r = orig.call(this, checking);
        if (!checking && r !== false) {
          const stop = intercept(ed, t2.line);
          pending.add(stop);
        }
        return r;
      } finally {
        if (t2.fake) {
          if (own) ed.getCursor = prev;
          else delete ed.getCursor;
        }
      }
    };
  };
  for (const id of IDS) wrap(cmds.commands[id]);
  let live = true;
  const unhooks = [];
  const hookAdd = (key) => {
    const orig = cmds[key];
    if (typeof orig !== "function") return;
    const own = Object.prototype.hasOwnProperty.call(cmds, key);
    const add = function(cmd, ...rest) {
      const r = orig.call(this, cmd, ...rest);
      if (live && cmd?.id) wrap(cmds.commands[cmd.id]);
      return r;
    };
    cmds[key] = add;
    unhooks.push(() => {
      if (cmds[key] !== add) return;
      if (own) cmds[key] = orig;
      else delete cmds[key];
    });
  };
  hookAdd("addCommand");
  hookAdd("addPluginCommand");
  return () => {
    live = false;
    unhooks.forEach((f) => f());
    for (const id of IDS) {
      const c = cmds.commands[id];
      if (c?.[WRAPPED]) {
        c.checkCallback = c[WRAPPED];
        delete c[WRAPPED];
      }
    }
    pending.forEach((f) => f());
  };
}

// src/obsidian/uniform-modal.ts
var import_obsidian31 = require("obsidian");

// src/core/uniform.ts
function clampWidth(w) {
  return Math.min(9999, Math.max(16, Math.round(w)));
}
function uniform(real, o, ratio = () => void 0) {
  const ex = expandInline(real);
  const res = { lines: real, edits: [], changed: 0, total: 0, noRatio: 0, inRow: 0, keptAlign: 0 };
  for (const b of findBlocks(ex.lines)) {
    const rs = ex.map[b.start];
    const re = ex.map[lastLine(b)];
    if (o.range && (re < o.range.from || rs > o.range.to)) continue;
    res.total += b.imgs.length;
    const inline = b.imgs.length > 1 && ex.map[b.imgs[0].line] === ex.map[b.imgs[b.imgs.length - 1].line];
    const row = b.imgs.length > 1;
    const touched = /* @__PURE__ */ new Set();
    const imgs = b.imgs.map((i) => ({ ...i }));
    if (o.size) {
      if (row) res.inRow += b.imgs.length;
      else {
        const img = imgs[0];
        let w;
        if (o.size.mode === "width") w = clampWidth(o.size.value);
        else {
          const r = ratio(img);
          if (r && Number.isFinite(r) && r > 0) w = clampWidth(o.size.value * r);
          else res.noRatio++;
        }
        if (w !== void 0 && (img.width !== w || img.height !== void 0)) {
          img.width = w;
          img.height = void 0;
          touched.add(0);
        }
      }
    }
    let metaText;
    if (o.align) {
      if (b.list || b.meta.wrap) res.keptAlign += b.imgs.length;
      else {
        const cur = b.meta.a ?? imgs.find((i) => i.align)?.align ?? o.defAlign;
        const linkAlign = imgs.some((i) => i.align);
        if (cur !== o.align || linkAlign || b.meta.a !== void 0 && o.align === o.defAlign) {
          const meta = { ...b.meta };
          if (o.align === o.defAlign) delete meta.a;
          else meta.a = o.align;
          const text = writeMeta(meta);
          const old = b.metaLine === null ? null : ex.lines[b.metaLine];
          if (text !== old || linkAlign) {
            metaText = text;
            imgs.forEach((i, k) => {
              if (i.align) {
                i.align = void 0;
                touched.add(k);
              }
            });
          }
        }
      }
    }
    if (touched.size === 0 && metaText === void 0) continue;
    res.changed += b.imgs.length === 1 || metaText !== void 0 ? b.imgs.length : touched.size;
    const metaOut = metaText !== void 0 ? metaText : b.metaLine === null ? null : ex.lines[b.metaLine];
    if (inline) {
      const out = imgs.map((i, k) => touched.has(k) ? renderImg(i) : i.raw);
      if (metaOut !== null) out.push(metaOut);
      res.edits.push({ from: rs, to: rs + 1, lines: out });
      continue;
    }
    for (const k of touched) {
      const line = ex.map[imgs[k].line];
      res.edits.push({ from: line, to: line + 1, lines: [renderImg(imgs[k])] });
    }
    if (metaText !== void 0) {
      if (b.metaLine !== null) {
        const line = ex.map[b.metaLine];
        res.edits.push({ from: line, to: line + 1, lines: metaText === null ? [] : [metaText] });
      } else if (metaText !== null) {
        const after = ex.map[b.end - 1] + 1;
        res.edits.push({ from: after, to: after, lines: [metaText] });
      }
    }
  }
  res.lines = res.edits.length ? applyEdits(real, res.edits) : real;
  return res;
}

// src/obsidian/uniform-modal.ts
var last = { size: "width", width: null, height: 300, align: "none" };
function loadRatio(src) {
  return new Promise((resolve) => {
    const im = activeDocument.createElement("img");
    const done = (v) => {
      window.clearTimeout(timer);
      resolve(v);
    };
    const timer = window.setTimeout(() => done(void 0), 8e3);
    im.onload = () => done(im.naturalWidth && im.naturalHeight ? im.naturalWidth / im.naturalHeight : void 0);
    im.onerror = () => done(void 0);
    im.src = src;
  });
}
function editorOf(app, file) {
  let ed = null;
  app.workspace.iterateAllLeaves((leaf) => {
    if (!ed && leaf.view instanceof import_obsidian31.MarkdownView && leaf.view.file === file && leaf.view.getMode() === "source") ed = leaf.view.editor;
  });
  return ed;
}
function commonWidth(lines2, range) {
  const ex = expandInline(lines2);
  const count = /* @__PURE__ */ new Map();
  for (const b of findBlocks(ex.lines)) {
    if (b.imgs.length !== 1 || b.imgs[0].width === void 0) continue;
    const l = ex.map[b.start];
    if (range && (l < range.from || l > range.to)) continue;
    count.set(b.imgs[0].width, (count.get(b.imgs[0].width) ?? 0) + 1);
  }
  let best = null;
  for (const [w, n] of count) if (best === null || n > (count.get(best) ?? 0)) best = w;
  return best;
}
var UniformModal = class extends import_obsidian31.Modal {
  constructor(app, file, range) {
    super(app);
    this.file = file;
    this.range = range;
    this.ratios = /* @__PURE__ */ new Map();
    this.okBtn = null;
    this.size = last.size;
    this.width = 600;
    this.height = last.height;
    this.align = last.align;
    this.ratio = (img) => {
      const src = imgSrc(this.app, img, this.file.path);
      return src ? this.ratios.get(src) : void 0;
    };
  }
  async text() {
    return editorOf(this.app, this.file)?.getValue() ?? await this.app.vault.cachedRead(this.file);
  }
  async onOpen() {
    this.modalEl.addClass("ggi-uniform");
    this.titleEl.setText(this.range ? t.uniformTitleSel : t.uniformTitle);
    const lines2 = (await this.text()).split("\n");
    this.width = last.width ?? commonWidth(lines2, this.range) ?? 600;
    const c = this.contentEl;
    let valueSetting;
    new import_obsidian31.Setting(c).setName(t.uniformSize).addDropdown(
      (d) => d.addOptions({ none: t.uniformKeep, width: t.uniformWidth, height: t.uniformHeight }).setValue(this.size).onChange((v) => {
        this.size = v;
        refreshValue();
        void this.update();
      })
    );
    let input;
    valueSetting = new import_obsidian31.Setting(c).addText((tx) => {
      input = tx.inputEl;
      tx.inputEl.type = "number";
      tx.inputEl.min = "16";
      tx.inputEl.addClass("ggi-uniform-value");
      tx.onChange((v) => {
        const n = Math.round(Number(v));
        if (!Number.isFinite(n) || n < 16) return;
        if (this.size === "height") this.height = n;
        else this.width = n;
        void this.update();
      });
    });
    const refreshValue = () => {
      valueSetting.settingEl.toggle(this.size !== "none");
      valueSetting.setName(this.size === "height" ? t.uniformHeightPx : t.uniformWidthPx);
      input.value = String(this.size === "height" ? this.height : this.width);
    };
    refreshValue();
    new import_obsidian31.Setting(c).setName(t.uniformAlign).addDropdown(
      (d) => d.addOptions({ none: t.uniformKeep, left: t.alignLeft, center: t.alignCenter, right: t.alignRight }).setValue(this.align).onChange((v) => {
        this.align = v;
        void this.update();
      })
    );
    this.summary = c.createDiv({ cls: "ggi-prompt-desc ggi-uniform-summary" });
    new import_obsidian31.Setting(c).addButton((b) => b.setButtonText(t.cancel).onClick(() => this.close())).addButton((b) => {
      this.okBtn = b.buttonEl;
      b.setButtonText(t.uniformApply).setCta().setClass("ggi-uniform-ok").onClick(() => void this.apply());
    });
    await this.update();
  }
  opts() {
    return {
      size: this.size === "none" ? void 0 : { mode: this.size, value: this.size === "height" ? this.height : this.width },
      align: this.align === "none" ? void 0 : this.align,
      defAlign: defaultAlign(activeDocument.body),
      range: this.range
    };
  }
  /** 等高要先读出各张图的原始比例 */
  async loadRatios(lines2) {
    const ex = expandInline(lines2);
    const todo = [];
    for (const b of findBlocks(ex.lines)) {
      if (b.imgs.length !== 1) continue;
      const src = imgSrc(this.app, b.imgs[0], this.file.path);
      if (!src || this.ratios.has(src)) continue;
      this.ratios.set(src, void 0);
      todo.push(loadRatio(src).then((r) => void this.ratios.set(src, r)));
    }
    await Promise.all(todo);
  }
  async compute() {
    const lines2 = (await this.text()).split("\n");
    if (this.size === "height") await this.loadRatios(lines2);
    return uniform(lines2, this.opts(), this.ratio);
  }
  async update() {
    const r = await this.compute();
    const parts = [t.uniformSummary(r.total, r.changed)];
    if (r.inRow) parts.push(t.uniformInRow(r.inRow));
    if (r.keptAlign) parts.push(t.uniformKeptAlign(r.keptAlign));
    if (r.noRatio) parts.push(t.uniformNoRatio(r.noRatio));
    this.summary.setText(parts.join(t.uniformSep));
    this.okBtn?.toggleAttribute("disabled", r.changed === 0);
  }
  async apply() {
    last.size = this.size;
    last.width = this.width;
    last.height = this.height;
    last.align = this.align;
    const r = await this.compute();
    if (r.changed === 0) return this.close();
    const ed = editorOf(this.app, this.file);
    if (ed) {
      const n = ed.lineCount();
      const end = (l) => ({ line: l, ch: ed.getLine(l).length });
      const changes = r.edits.map((e) => {
        if (e.from === e.to) return { from: end(e.from - 1), text: "\n" + e.lines.join("\n") };
        if (e.lines.length > 0) return { from: { line: e.from, ch: 0 }, to: end(e.to - 1), text: e.lines.join("\n") };
        if (e.to < n) return { from: { line: e.from, ch: 0 }, to: { line: e.to, ch: 0 }, text: "" };
        return { from: end(e.from - 1), to: end(e.to - 1), text: "" };
      });
      ed.transaction({ changes });
    } else {
      await this.app.vault.process(this.file, (data) => {
        const now = uniform(data.split("\n"), this.opts(), this.ratio);
        return now.lines.join("\n");
      });
    }
    new import_obsidian31.Notice(t.uniformDone(r.changed));
    this.close();
  }
  onClose() {
    this.contentEl.empty();
  }
};

// src/obsidian/conflicts.ts
var import_obsidian32 = require("obsidian");
var PASTE = [
  "obsidian-paste-image-rename",
  "paste-image-rename-convert",
  "image-converter",
  "obsidian-paste-png-to-jpeg",
  "hash-pasted-image",
  "image-classify-paste",
  "obsidian-custom-attachment-location",
  "obsidian-local-images-plus",
  "attachment-management",
  "unique-attachments"
];
var LOCALIZE = ["obsidian-local-images-plus"];
var HOST = ["obsidian-image-auto-upload-plugin", "obsidian-imgur-plugin"];
var LAYOUT = ["image-captions", "obsidian-image-layouts", "md-image-caption", "oz-image-plugin", "awesome-image", "mousewheel-image-zoom", "image-converter", "obsidian-image-toolkit"];
function findConflicts(app, ours) {
  const p = app.plugins;
  const on = (ids) => ids.filter((id) => p.enabledPlugins.has(id)).map((id) => ({ id, name: p.manifests[id]?.name ?? id }));
  const paste = ours.paste ? PASTE : ours.localize ? LOCALIZE : [];
  return { paste: on(paste), layout: on(LAYOUT), host: ours.paste || ours.localize ? on(HOST) : [] };
}
function hasConflicts(f) {
  return f.paste.length + f.layout.length + f.host.length > 0;
}
function openCommunityPlugins(app) {
  const s = app.setting;
  s?.open();
  s?.openTabById("community-plugins");
}
var onlyLayout = (f) => f.layout.filter((x) => !f.paste.some((y) => y.id === x.id));
function describe(el, f) {
  const item = (list, why) => {
    if (!list.length) return;
    const p = el.createEl("p");
    p.createEl("strong", { text: list.map((x) => x.name).join("\u3001") });
    p.appendText(" " + why);
  };
  item(f.paste, t.conflictPaste);
  item(onlyLayout(f), t.conflictLayout);
  item(f.host, t.conflictHost);
}
function advise(el, f) {
  if (f.paste.length) el.createEl("p", { text: t.conflictPasteAdvice });
  if (onlyLayout(f).length) el.createEl("p", { text: t.conflictAdvice });
  if (f.host.length) el.createEl("p", { text: t.conflictHostAdvice });
}
function noticeConflicts(app, ours, ignored, onIgnore, useHost, keepPaste) {
  const f = findConflicts(app, ours);
  const all = [...f.paste, ...f.layout, ...f.host].map((x) => x.id);
  if (all.every((id) => ignored.includes(id))) return null;
  const frag = createFragment((d) => {
    const box = d.createDiv({ cls: "ggi-conflict" });
    box.createEl("strong", { cls: "ggi-conflict-title", text: t.conflictTitle });
    describe(box, f);
    advise(box, f);
    const row = box.createDiv({ cls: "ggi-conflict-btns" });
    const others = f.paste.length + f.layout.length > 0;
    const btn = (text, cta, run) => {
      const el = row.createEl("button", { cls: cta ? "mod-cta" : "", text });
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        run();
        notice.hide();
      });
    };
    if (others) btn(t.conflictOpen, true, () => openCommunityPlugins(app));
    if (f.paste.length) btn(t.conflictKeepPaste, false, keepPaste);
    if (f.host.length) btn(t.conflictUseHost, !others, useHost);
    btn(t.conflictIgnore, false, () => onIgnore(Array.from(/* @__PURE__ */ new Set([...ignored, ...all]))));
  });
  const notice = new import_obsidian32.Notice(frag, 0);
  return notice;
}

// src/main.ts
var CAPTION_SIZES = ["small", "normal", "large", "xlarge"];
var DEFAULTS = {
  cleanupIgnored: [],
  live: true,
  reading: true,
  captionAlt: false,
  captionItalic: false,
  captionSize: "small",
  centerDefault: false,
  paste: true,
  template: DEFAULT_TEMPLATE,
  captionTemplate: "",
  conflictCheck: true,
  conflictIgnored: [],
  annotColor: "#e5373b",
  annotSize: 1,
  annotRecent: [],
  localize: true,
  compress: "webp",
  quality: 92,
  lossy: false,
  limitMode: "off",
  limitPx: 1920,
  folder: "",
  pasteWidth: 0,
  pasteRow: true,
  pasteNotice: true,
  thumbs: true,
  whatsNew: true,
  lastSeenVersion: ""
};
var IMAGE_EXT3 = /* @__PURE__ */ new Set([...EDITABLE, "gif", "svg", "bmp", "avif"]);
var GogogaImage = class extends import_obsidian33.Plugin {
  constructor() {
    super(...arguments);
    this.settings = { ...DEFAULTS };
    /** 测试用 */
    this.host = null;
    this.conflictNotice = null;
    this.pasteOpts = null;
    /** 给别的插件用的接口（gogoga Table 格子里粘图、gogoga Mind Map 节点里粘图和编辑图片），见 ImageApi */
    this.api = null;
    /** 最近用过的笔记（图片库「插入到笔记」插到这里） */
    this.lastMd = null;
  }
  async onload() {
    const saved = await this.loadData();
    this.settings = { ...DEFAULTS, ...saved };
    this.settings.cleanupIgnored = normalizeIgnored(this.settings.cleanupIgnored);
    let ignored = new Set(this.settings.cleanupIgnored);
    const setCleanupIgnored = (paths) => {
      const next2 = normalizeIgnored(paths);
      if (next2.length === ignored.size && next2.every((p) => ignored.has(p))) return;
      ignored = new Set(next2);
      this.settings.cleanupIgnored = next2;
      void this.saveData(this.settings);
      for (const leaf of this.app.workspace.getLeavesOfType(LIBRARY_VIEW)) {
        if (leaf.view instanceof LibraryView) leaf.view.refreshIgnored();
      }
    };
    initWhatsNew(this, {
      name: "gogoga Image",
      icon: "image",
      notes: WHATS_NEW,
      changelogUrl: {
        zh: "https://github.com/JackWeiGogoga/gogoga-image/blob/main/CHANGELOG.zh-CN.md",
        en: "https://github.com/JackWeiGogoga/gogoga-image/blob/main/CHANGELOG.md"
      },
      enabled: () => this.settings.whatsNew,
      lastSeen: () => this.settings.lastSeenVersion || void 0,
      setLastSeen: async (v) => {
        this.settings.lastSeenVersion = v;
        await this.saveData(this.settings);
      },
      // 之前没存过设置 = 新装：只记版本不弹
      fresh: saved == null
    });
    this.settings.compress = legacyTarget(this.settings.compress);
    this.settings.quality = legacyQuality(this.settings.quality);
    setCaptionAlt(this.settings.captionAlt);
    this.applyCaptionStyle();
    this.syncVideos(false);
    this.registerInterval(window.setInterval(() => this.syncVideos(true), 2e3));
    this.registerEvent(this.app.workspace.on("window-open", (w) => this.applyCaptionStyle(w.doc)));
    const blocksField = makeBlocksField(() => this.settings.live);
    const host = new WidgetHost(this.app, (view) => view.state.field(blocksField, false) ?? []);
    this.host = host;
    this.registerEditorExtension(livePreviewImages(host, blocksField));
    this.registerEditorExtension(editHistory((p) => {
      const f = this.app.vault.getAbstractFileByPath(p);
      return f instanceof import_obsidian33.TFile ? f : null;
    }));
    const readingDrawn = this.syncReading();
    this.registerMarkdownPostProcessor(readingProcessor({ app: this.app, enabled: () => this.settings.reading, drawn: readingDrawn }));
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
      caption: () => this.settings.captionTemplate,
      captionAlt: () => this.settings.captionAlt,
      localize: () => this.settings.localize,
      convert: () => this.convertOpts(),
      folder: () => this.settings.folder,
      width: () => this.settings.pasteWidth,
      row: () => this.settings.pasteRow,
      notice: () => this.settings.pasteNotice
    };
    this.pasteOpts = po;
    host.localizeOne = async (note, url) => {
      const r = await localize(po, note, [url]);
      if (r.ok) new import_obsidian33.Notice(t.downloaded);
      return r.ok > 0;
    };
    const readingMenu = readingMenuHandler({ app: this.app, enabled: () => this.settings.reading, widgets: host });
    this.registerDomEvent(activeDocument, "contextmenu", readingMenu, true);
    this.registerEvent(this.app.workspace.on("window-open", (w) => this.registerDomEvent(w.doc, "contextmenu", readingMenu, true)));
    const clickView = clickViewHandler({ app: this.app, reading: () => this.settings.reading });
    this.registerDomEvent(activeDocument, "click", clickView, true);
    this.registerEvent(this.app.workspace.on("window-open", (w) => this.registerDomEvent(w.doc, "click", clickView, true)));
    this.api = {
      version: 2,
      savePasted: (file, sourcePath) => savePastedFor(po, file, sourcePath),
      savePastedFile: (file, sourcePath) => savePastedFile(po, file, sourcePath),
      editItems: (file, cb) => editItems(this.app, file, host, cb),
      savedNotice: (f) => savedNotice(f)
    };
    this.registerEvent(this.app.workspace.on("editor-paste", (evt, editor, info) => onPasteOrDrop(po, evt, evt.clipboardData, editor, info)));
    this.registerEvent(this.app.workspace.on("editor-drop", (evt, editor, info) => onPasteOrDrop(po, evt, evt.dataTransfer, editor, info)));
    this.app.workspace.onLayoutReady(() => this.register(hookAttachCommand(po)));
    this.app.workspace.onLayoutReady(() => this.register(hookExcalidraw({ app: this.app, enabled: () => this.settings.live, selected: (v) => host.selectedOf(v), blocks: (v) => v.state.field(blocksField, false) ?? [] })));
    this.addCommand({
      id: "localize-note",
      name: t.cmdLocalize,
      editorCheckCallback: (checking, _editor, ctx) => {
        if (!ctx.file) return false;
        if (!checking) void localizeNote(po, ctx.file);
        return true;
      }
    });
    this.registerEvent(
      this.app.workspace.on("file-menu", (menu, file, source) => {
        if (!(file instanceof import_obsidian33.TFile) || file.extension !== "md" || source === "link-context-menu") return;
        menu.addItem((i) => i.setSection("action").setTitle(t.menuLocalize).setIcon("download").onClick(() => void localizeNote(po, file)));
        menu.addItem(
          (i) => i.setSection("action").setTitle(t.menuBatchNote).setIcon("images").onClick(() => new BatchModal(this.app, this.convertOpts(), { kind: "note", note: file }, file, this.settings.template).open())
        );
        menu.addItem((i) => i.setSection("action").setTitle(t.menuUniform).setIcon("ruler").onClick(() => new UniformModal(this.app, file).open()));
      })
    );
    this.addCommand({
      id: "uniform-images",
      name: t.cmdUniform,
      editorCheckCallback: (checking, editor, ctx) => {
        if (!ctx.file) return false;
        if (!checking) new UniformModal(this.app, ctx.file, selRange(editor)).open();
        return true;
      }
    });
    this.registerEvent(
      this.app.workspace.on("editor-menu", (menu, editor, ctx) => {
        const range = selRange(editor);
        const file = ctx.file;
        if (!range || !file || !hasImages(editor.getValue().split("\n"), range)) return;
        menu.addItem((i) => i.setSection("action").setTitle(t.menuUniformSel).setIcon("ruler").onClick(() => new UniformModal(this.app, file, range).open()));
      })
    );
    this.addCommand({ id: "cleanup-unused", name: t.cmdCleanup, callback: () => void this.openLibrary("unused") });
    this.addCommand({ id: "open-library", name: t.cmdLibrary, callback: () => void this.openLibrary() });
    this.addCommand({ id: "batch-process", name: t.cmdBatch, callback: () => this.openBatch() });
    this.addCommand({
      id: "note-images",
      name: t.cmdNoteImages,
      checkCallback: (checking) => {
        const f = this.noteForLibrary();
        if (!f) return false;
        if (!checking) void this.openLibrary().then((v) => v?.showNote(f));
        return true;
      }
    });
    this.addCommand({
      id: "insert-from-library",
      name: t.cmdInsert,
      editorCheckCallback: (checking, _editor, ctx) => {
        if (!(ctx instanceof import_obsidian33.MarkdownView) || !ctx.file) return false;
        if (!checking) new InsertModal(this.app, ctx).open();
        return true;
      }
    });
    this.registerView(
      LIBRARY_VIEW,
      (leaf) => new LibraryView(leaf, {
        convertOpts: () => this.convertOpts(),
        nameTemplate: () => this.settings.template,
        pasteOpts: () => po,
        lastMarkdown: () => this.markdownForInsert(),
        lastNote: () => this.noteForLibrary(),
        cleanupIgnored: () => ignored,
        setCleanupIgnored,
        libraryPrefs: () => this.settings.library,
        saveLibraryPrefs: (p) => {
          this.settings.library = p;
          void this.saveData(this.settings);
        }
      })
    );
    this.addRibbonIcon("images", t.libraryTitle, () => void this.openLibrary());
    this.registerEvent(
      this.app.workspace.on("active-leaf-change", (leaf) => {
        if (leaf?.view instanceof import_obsidian33.MarkdownView) this.lastMd = leaf.view;
      })
    );
    const pluginDir = this.manifest.dir ?? `${this.app.vault.configDir}/plugins/${this.manifest.id}`;
    await initThumbs(this.app, pluginDir, () => this.settings.thumbs && this.settings.live);
    await initBackups(this.app, pluginDir);
    await initOrigins(this.app, pluginDir);
    await initTiles(this.app, pluginDir);
    const follow = followRenames({ app: this.app, enabled: () => this.settings.paste, template: () => this.settings.template, folder: () => this.settings.folder });
    this.registerEvent(this.app.vault.on("rename", (f, old) => {
      if (ignored.size) setCleanupIgnored(renameIgnored(this.settings.cleanupIgnored, old, f.path));
      follow(f, old);
      if (!(f instanceof import_obsidian33.TFile)) return;
      void renameBackup(old, f);
      void renameOrigin(old, f);
      renameEdits(old, f.path);
    }));
    this.registerEvent(this.app.vault.on("delete", (f) => {
      if (ignored.size) setCleanupIgnored(deleteIgnored(this.settings.cleanupIgnored, f.path));
    }));
    const changed = (0, import_obsidian33.debounce)(() => {
      bumpImageEpoch();
      this.refreshAll();
    }, 150, true);
    this.registerEvent(this.app.vault.on("modify", (f) => {
      if (!(f instanceof import_obsidian33.TFile) || !IMAGE_EXT3.has(f.extension.toLowerCase())) return;
      markImageChanged(f.path);
      changed();
    }));
    this.app.workspace.onLayoutReady(() => {
      this.checkConflicts();
      const cleanupTimer = window.setTimeout(() => {
        if (ignored.size) {
          const files = this.app.vault.getFiles();
          if (files.length) setCleanupIgnored(pruneIgnored(this.settings.cleanupIgnored, new Set(files.map((f) => f.path))));
        }
        void pruneThumbs();
        void pruneTiles();
        void pruneBackups();
      }, 5e3);
      this.register(() => window.clearTimeout(cleanupTimer));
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
    for (const d of this.docs()) d.body.removeClass("ggi-cap-italic", "ggi-center-default", ...CAPTION_SIZES.map((z) => `ggi-cap-${z}`));
    this.conflictNotice?.hide();
    stopThumbs();
    stopBackups();
    stopOrigins();
    stopTiles();
  }
  /** 保存图片时的转换设置（粘贴、拖入用；批量处理有自己的一份，默认值从这里来） */
  convertOpts() {
    const s = this.settings;
    return { target: s.compress, quality: s.quality, lossy: s.lossy, limit: { mode: s.limitMode, px: s.limitPx } };
  }
  /** 「清理未引用的图片」并进了图片库：打开图片库、筛未引用 */
  openCleanup() {
    void this.openLibrary("unused");
  }
  /** 打开图片库（已经开着就切过去）；返回视图（测试用） */
  async openLibrary(filter) {
    const ws = this.app.workspace;
    let leaf = ws.getLeavesOfType(LIBRARY_VIEW)[0];
    if (!leaf) {
      leaf = ws.getLeaf("tab");
      await leaf.setViewState({ type: LIBRARY_VIEW, active: true });
    }
    await ws.revealLeaf(leaf);
    const v = leaf.view instanceof LibraryView ? leaf.view : null;
    v?.contentEl.focus({ preventScroll: true });
    if (v && filter) v.setFilter(filter);
    return v;
  }
  /** 图片库「本篇笔记」用哪篇：前台的笔记，否则最近用过的（没加载的标签页从视图状态里读） */
  noteForLibrary() {
    const v = this.app.workspace.getActiveViewOfType(import_obsidian33.MarkdownView) ?? (this.lastMd?.leaf.view === this.lastMd ? this.lastMd : null);
    if (v?.file) return v.file;
    for (const leaf of this.app.workspace.getLeavesOfType("markdown")) {
      const p = leaf.getViewState().state?.file;
      const f = typeof p === "string" ? this.app.vault.getAbstractFileByPath(p) : null;
      if (f instanceof import_obsidian33.TFile) return f;
    }
    return null;
  }
  /** 批量处理：有开着的笔记默认处理这篇的图 */
  openBatch() {
    const m = new BatchModal(this.app, this.convertOpts(), null, this.noteForBatch(), this.settings.template);
    m.open();
    return m;
  }
  /** 插入用的笔记：最近用过、还开着的；重启后没点开过的标签页还没加载（手机上常见），先加载 */
  async markdownForInsert() {
    const v = this.lastMd;
    if (v?.file && v.leaf.view === v && v.containerEl.isConnected) return v;
    for (const leaf of this.app.workspace.getLeavesOfType("markdown")) {
      if (leaf.isDeferred) await leaf.loadIfDeferred();
      if (leaf.view instanceof import_obsidian33.MarkdownView && leaf.view.file) return leaf.view;
    }
    return null;
  }
  /** 批量处理默认的「当前笔记」：不用加载标签页，看它开着哪篇就行 */
  noteForBatch() {
    const v = this.app.workspace.getActiveViewOfType(import_obsidian33.MarkdownView) ?? (this.lastMd?.leaf.view === this.lastMd ? this.lastMd : null);
    if (v?.file) return v.file;
    for (const leaf of this.app.workspace.getLeavesOfType("markdown")) {
      const p = leaf.getViewState().state?.file;
      const f = typeof p === "string" ? this.app.vault.getAbstractFileByPath(p) : null;
      if (f instanceof import_obsidian33.TFile) return f;
    }
    return null;
  }
  /** 有会冲突的图片插件就提示一次（不再提示的除外） */
  checkConflicts() {
    if (!this.settings.conflictCheck) return;
    this.conflictNotice?.hide();
    this.conflictNotice = noticeConflicts(this.app, this.settings, this.settings.conflictIgnored, (ids) => {
      this.settings.conflictIgnored = ids;
      void this.saveData(this.settings);
    }, () => void this.useImageHost(), () => void this.keepPastePlugin());
  }
  /** 接着用别的附件插件：粘贴、命名交给它（它还会下载网络图片的，转存也一起关），排版照用 */
  async keepPastePlugin() {
    this.settings.paste = false;
    const both = findConflicts(this.app, this.settings).paste.length > 0;
    if (both) this.settings.localize = false;
    await this.saveSettings();
    new import_obsidian33.Notice(both ? t.conflictKeepDoneBoth : t.conflictKeepDone);
  }
  /** 用图床：粘贴交给图床插件，排版照用 */
  async useImageHost() {
    this.settings.paste = false;
    this.settings.localize = false;
    await this.saveSettings();
    new import_obsidian33.Notice(t.conflictHostDone);
  }
  async saveSettings() {
    await this.saveData(this.settings);
    setCaptionAlt(this.settings.captionAlt);
    this.applyCaptionStyle();
    this.refreshAll();
  }
  /** 题注样式挂在 body 上（每个窗口各一份） */
  applyCaptionStyle(doc) {
    const docs = doc ? [doc] : this.docs();
    for (const d of docs) {
      d.body.toggleClass("ggi-cap-italic", this.settings.captionItalic);
      for (const z of CAPTION_SIZES) d.body.toggleClass(`ggi-cap-${z}`, z !== "small" && this.settings.captionSize === z);
      d.body.toggleClass("ggi-center-default", this.settings.centerDefault);
    }
  }
  docs() {
    const out = /* @__PURE__ */ new Set([document]);
    this.app.workspace.iterateAllLeaves((l) => out.add(l.view.containerEl.doc));
    return [...out];
  }
  /**
   * 阅读视图跟上排版的改动：在编辑模式改了对齐、题注（只动了注释那一行）再切到阅读视图，或者旁边的阅读视图跟着编辑器变时，
   * Obsidian 只重画变了的段落，图片那一段还是旧的排版。显示着的阅读视图排版和上次画的不一样就整篇重画
   */
  syncReading() {
    const drawn = /* @__PURE__ */ new WeakMap();
    const seen = /* @__PURE__ */ new WeakSet();
    const ro = new ResizeObserver(() => later());
    this.register(() => ro.disconnect());
    const check = () => {
      if (!this.settings.reading) return;
      this.app.workspace.iterateAllLeaves((leaf) => {
        const v = leaf.view;
        if (!(v instanceof import_obsidian33.MarkdownView)) return;
        const box = v.previewMode?.containerEl;
        if (box && !seen.has(box)) {
          seen.add(box);
          ro.observe(box);
        }
        if (v.getMode() !== "preview" || !v.file) return;
        const sig = v.file.path + "" + layoutSig(v.getViewData());
        const before = drawn.get(v);
        drawn.set(v, sig);
        if (before !== void 0 && before !== sig && before.startsWith(v.file.path + "")) v.previewMode.rerender(true);
      });
    };
    const later = (0, import_obsidian33.debounce)(check, 300, true);
    const now = () => {
      check();
      later();
    };
    this.registerEvent(this.app.workspace.on("layout-change", now));
    this.registerEvent(this.app.workspace.on("active-leaf-change", now));
    this.registerEvent(this.app.workspace.on("editor-change", later));
    this.registerEvent(this.app.vault.on("modify", later));
    const soon = (0, import_obsidian33.debounce)(check, 50, true);
    return () => soon();
  }
  /** 开着专门的视频插件就不接管视频；变了就重画 */
  syncVideos(refresh) {
    const plugins = this.app.plugins;
    const on = !plugins?.enabledPlugins?.has("media-extended") && !plugins?.plugins?.["media-extended"];
    if (on === videosOn()) return;
    setVideos(on);
    if (refresh) this.refreshAll();
  }
  /** 设置改了：编辑器重算图片块，阅读视图重画 */
  refreshAll() {
    this.app.workspace.iterateAllLeaves((leaf) => {
      const v = leaf.view;
      if (!(v instanceof import_obsidian33.MarkdownView)) return;
      const cm = v.editor.cm;
      cm?.dispatch({ effects: refreshEffect.of(null) });
      v.previewMode?.rerender(true);
    });
  }
};
var ImageSettingTab = class extends import_obsidian33.PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }
  display() {
    const el = this.containerEl;
    el.empty();
    const s = this.plugin.settings;
    const toggle = (name, desc, key) => new import_obsidian33.Setting(el).setName(name).setDesc(desc).addToggle(
      (tg) => tg.setValue(s[key]).onChange(async (v) => {
        s[key] = v;
        await this.plugin.saveSettings();
      })
    );
    new import_obsidian33.Setting(el).setName(t.headLayout).setHeading();
    toggle(t.settingsLive, t.settingsLiveDesc, "live");
    toggle(t.settingsReading, t.settingsReadingDesc, "reading");
    toggle(t.settingsCaptionAlt, t.settingsCaptionAltDesc, "captionAlt");
    toggle(t.settingsCenterDefault, t.settingsCenterDefaultDesc, "centerDefault");
    toggle(t.settingsCaptionItalic, t.settingsCaptionItalicDesc, "captionItalic");
    new import_obsidian33.Setting(el).setName(t.settingsCaptionSize).setDesc(t.settingsCaptionSizeDesc).addDropdown(
      (d) => d.addOptions({ small: t.captionSizeSmall, normal: t.captionSizeNormal, large: t.captionSizeLarge, xlarge: t.captionSizeXlarge }).setValue(s.captionSize).onChange(async (v) => {
        s.captionSize = CAPTION_SIZES.includes(v) ? v : "small";
        await this.plugin.saveSettings();
      })
    );
    new import_obsidian33.Setting(el).setName(t.headPaste).setHeading();
    toggle(t.settingsPaste, t.settingsPasteDesc, "paste");
    new import_obsidian33.Setting(el).setName(t.settingsFolder).setDesc(t.settingsFolderDesc).addText(
      (tx) => tx.setPlaceholder(t.settingsFolderPlaceholder).setValue(s.folder).onChange(async (v) => {
        s.folder = v.trim();
        await this.plugin.saveData(s);
      })
    );
    new import_obsidian33.Setting(el).setName(t.settingsTemplate).setDesc(t.settingsTemplateDesc).addText(
      (tx) => tx.setPlaceholder(DEFAULT_TEMPLATE).setValue(s.template).onChange(async (v) => {
        s.template = v.trim() || DEFAULT_TEMPLATE;
        await this.plugin.saveData(s);
      })
    );
    new import_obsidian33.Setting(el).setName(t.settingsCaptionTemplate).setDesc(t.settingsCaptionTemplateDesc).addText(
      (tx) => tx.setPlaceholder(t.settingsCaptionTemplatePlaceholder).setValue(s.captionTemplate).onChange(async (v) => {
        s.captionTemplate = v.trim();
        await this.plugin.saveData(s);
      })
    );
    new import_obsidian33.Setting(el).setName(t.settingsPasteWidth).setDesc(t.settingsPasteWidthDesc).setClass("ggi-set-paste-width").addText((tx) => {
      tx.inputEl.type = "number";
      tx.inputEl.min = "0";
      tx.setPlaceholder(t.settingsPasteWidthPlaceholder).setValue(s.pasteWidth > 0 ? String(s.pasteWidth) : "").onChange(async (v) => {
        const n = Math.round(Number(v.trim() || 0));
        if (!(n >= 0)) return;
        s.pasteWidth = n >= 16 ? Math.min(n, 9999) : 0;
        await this.plugin.saveData(s);
      });
    });
    toggle(t.settingsPasteRow, t.settingsPasteRowDesc, "pasteRow");
    toggle(t.settingsLocalize, t.settingsLocalizeDesc, "localize");
    const save2 = () => this.plugin.saveData(s);
    const lossyRow = new import_obsidian33.Setting(el);
    const qualityRow = new import_obsidian33.Setting(el);
    const syncRows = () => {
      lossyRow.settingEl.toggle(s.compress !== "off");
      qualityRow.settingEl.toggle(s.compress === "jpeg" || s.compress === "webp");
    };
    const fmt = new import_obsidian33.Setting(el).setName(t.settingsCompress).setDesc(t.settingsCompressDesc).addDropdown(
      (d) => d.addOptions({ off: t.compressOff, jpeg: t.compressJpeg, webp: t.compressWebp, png: t.compressPng }).setValue(s.compress).onChange(async (v) => {
        s.compress = v;
        await save2();
        syncRows();
      })
    );
    fmt.settingEl.after(qualityRow.settingEl);
    qualityRow.settingEl.after(lossyRow.settingEl);
    qualityRow.setName(t.settingsQuality).setDesc(t.settingsQualityDesc).setClass("ggi-set-quality").addSlider(
      (sl) => sl.setLimits(10, 100, 1).setValue(s.quality).setDynamicTooltip().onChange(async (v) => {
        s.quality = v;
        await save2();
      })
    );
    lossyRow.setName(t.settingsLossy).setDesc(t.settingsLossyDesc).addToggle(
      (tg) => tg.setValue(s.lossy).onChange(async (v) => {
        s.lossy = v;
        await save2();
      })
    );
    syncRows();
    let px = null;
    new import_obsidian33.Setting(el).setName(t.settingsLimit).setDesc(t.settingsLimitDesc).setClass("ggi-set-limit").addDropdown(
      (d) => d.addOptions({ off: t.limitOff, long: t.limitLong, width: t.limitWidth, height: t.limitHeight }).setValue(s.limitMode).onChange(async (v) => {
        s.limitMode = v;
        await save2();
        px?.settingEl.toggle(s.limitMode !== "off");
      })
    );
    px = new import_obsidian33.Setting(el).setName(t.settingsLimitPx).setClass("ggi-set-limit-px").addText((tx) => {
      tx.inputEl.type = "number";
      tx.inputEl.min = "16";
      tx.setValue(String(s.limitPx)).onChange(async (v) => {
        const n = Math.round(Number(v));
        if (!(n >= 16)) return;
        s.limitPx = n;
        await save2();
      });
    });
    px.settingEl.toggle(s.limitMode !== "off");
    toggle(t.settingsPasteNotice, t.settingsPasteNoticeDesc, "pasteNotice");
    new import_obsidian33.Setting(el).addButton((b) => b.setButtonText(t.batchOpen).onClick(() => this.plugin.openBatch()));
    new import_obsidian33.Setting(el).setName(t.headTidy).setHeading();
    toggle(t.settingsThumbs, t.settingsThumbsDesc, "thumbs").addButton(
      (b) => b.setButtonText(t.thumbsClear(thumbCount() + tileCount())).onClick(async () => {
        const n = await pruneThumbs(true) + await pruneTiles(true);
        new import_obsidian33.Notice(t.thumbsCleared(n));
        b.setButtonText(t.thumbsClear(thumbCount() + tileCount()));
      })
    );
    const bu = backupUsage();
    new import_obsidian33.Setting(el).setName(t.settingsBackups).setDesc(t.settingsBackupsDesc).addButton(
      (b) => b.setButtonText(t.backupsClear(bu.n, fmtSize(bu.bytes))).onClick(async () => {
        const n = await pruneBackups(true);
        new import_obsidian33.Notice(t.backupsCleared(n));
        const u = backupUsage();
        b.setButtonText(t.backupsClear(u.n, fmtSize(u.bytes)));
      })
    );
    new import_obsidian33.Setting(el).setName(t.settingsCleanup).setDesc(t.settingsCleanupDesc).addButton((b) => b.setButtonText(t.cleanupOpen).onClick(() => this.plugin.openCleanup()));
    new import_obsidian33.Setting(el).setName(t.libraryTitle).setDesc(t.settingsLibraryDesc).addButton((b) => b.setButtonText(t.libraryOpen).onClick(() => void this.plugin.openLibrary()));
    new import_obsidian33.Setting(el).setName(t.headOther).setHeading();
    toggle(t.settingsWhatsNew, t.settingsWhatsNewDesc, "whatsNew");
    toggle(t.settingsConflict, t.settingsConflictDesc, "conflictCheck");
    const f = findConflicts(this.app, this.plugin.settings);
    const box = el.createDiv({ cls: "ggi-conflict-setting" });
    if (!hasConflicts(f)) box.createEl("p", { text: t.conflictNone });
    else {
      describe(box, f);
      advise(box, f);
      const s2 = new import_obsidian33.Setting(box);
      if (f.paste.length + f.layout.length) s2.addButton((b) => b.setButtonText(t.conflictOpen).onClick(() => openCommunityPlugins(this.app)));
      if (f.paste.length) s2.addButton((b) => b.setButtonText(t.conflictKeepPaste).onClick(async () => {
        await this.plugin.keepPastePlugin();
        this.display();
      }));
      if (f.host.length) s2.addButton((b) => b.setButtonText(t.conflictUseHost).onClick(async () => {
        await this.plugin.useImageHost();
        this.display();
      }));
    }
  }
};
function selRange(editor) {
  if (!editor.somethingSelected()) return void 0;
  const a = editor.getCursor("from").line;
  const b = editor.getCursor("to");
  const to = b.ch === 0 && b.line > a ? b.line - 1 : b.line;
  return { from: a, to };
}
function hasImages(lines2, range) {
  const ex = expandInline(lines2);
  return findBlocks(ex.lines).some((b) => ex.map[b.start] <= range.to && ex.map[b.metaLine ?? b.end - 1] >= range.from);
}

/* nosourcemap */