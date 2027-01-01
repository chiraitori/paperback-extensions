(function(f){if(typeof exports==="object"&&typeof module!=="undefined"){module.exports=f()}else if(typeof define==="function"&&define.amd){define([],f)}else{var g;if(typeof window!=="undefined"){g=window}else if(typeof global!=="undefined"){g=global}else if(typeof self!=="undefined"){g=self}else{g=this}g.Sources = f()}})(function(){var define,module,exports;return (function(){function r(e,n,t){function o(i,f){if(!n[i]){if(!e[i]){var c="function"==typeof require&&require;if(!f&&c)return c(i,!0);if(u)return u(i,!0);var a=new Error("Cannot find module '"+i+"'");throw a.code="MODULE_NOT_FOUND",a}var p=n[i]={exports:{}};e[i][0].call(p.exports,function(r){var n=e[i][1][r];return o(n||r)},p,p.exports,r,e,n,t)}return n[i].exports}for(var u="function"==typeof require&&require,i=0;i<t.length;i++)o(t[i]);return o}return r})()({1:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BadgeColor = void 0;
var BadgeColor;
(function (BadgeColor) {
    BadgeColor["BLUE"] = "default";
    BadgeColor["GREEN"] = "success";
    BadgeColor["GREY"] = "info";
    BadgeColor["YELLOW"] = "warning";
    BadgeColor["RED"] = "danger";
})(BadgeColor = exports.BadgeColor || (exports.BadgeColor = {}));

},{}],2:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

},{}],3:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HomeSectionType = void 0;
var HomeSectionType;
(function (HomeSectionType) {
    HomeSectionType["singleRowNormal"] = "singleRowNormal";
    HomeSectionType["singleRowLarge"] = "singleRowLarge";
    HomeSectionType["doubleRow"] = "doubleRow";
    HomeSectionType["featured"] = "featured";
})(HomeSectionType = exports.HomeSectionType || (exports.HomeSectionType = {}));

},{}],4:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

},{}],5:[function(require,module,exports){
"use strict";
/**
 * Request objects hold information for a particular source (see sources for example)
 * This allows us to to use a generic api to make the calls against any source
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.urlEncodeObject = exports.convertTime = exports.Source = void 0;
/**
* @deprecated Use {@link PaperbackExtensionBase}
*/
class Source {
    constructor(cheerio) {
        this.cheerio = cheerio;
    }
    /**
     * @deprecated use {@link Source.getSearchResults getSearchResults} instead
     */
    searchRequest(query, metadata) {
        return this.getSearchResults(query, metadata);
    }
    /**
     * @deprecated use {@link Source.getSearchTags} instead
     */
    async getTags() {
        // @ts-ignore
        return this.getSearchTags?.();
    }
}
exports.Source = Source;
// Many sites use '[x] time ago' - Figured it would be good to handle these cases in general
function convertTime(timeAgo) {
    let time;
    let trimmed = Number((/\d*/.exec(timeAgo) ?? [])[0]);
    trimmed = (trimmed == 0 && timeAgo.includes('a')) ? 1 : trimmed;
    if (timeAgo.includes('minutes')) {
        time = new Date(Date.now() - trimmed * 60000);
    }
    else if (timeAgo.includes('hours')) {
        time = new Date(Date.now() - trimmed * 3600000);
    }
    else if (timeAgo.includes('days')) {
        time = new Date(Date.now() - trimmed * 86400000);
    }
    else if (timeAgo.includes('year') || timeAgo.includes('years')) {
        time = new Date(Date.now() - trimmed * 31556952000);
    }
    else {
        time = new Date(Date.now());
    }
    return time;
}
exports.convertTime = convertTime;
/**
 * When a function requires a POST body, it always should be defined as a JsonObject
 * and then passed through this function to ensure that it's encoded properly.
 * @param obj
 */
function urlEncodeObject(obj) {
    let ret = {};
    for (const entry of Object.entries(obj)) {
        ret[encodeURIComponent(entry[0])] = encodeURIComponent(entry[1]);
    }
    return ret;
}
exports.urlEncodeObject = urlEncodeObject;

},{}],6:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContentRating = exports.SourceIntents = void 0;
var SourceIntents;
(function (SourceIntents) {
    SourceIntents[SourceIntents["MANGA_CHAPTERS"] = 1] = "MANGA_CHAPTERS";
    SourceIntents[SourceIntents["MANGA_TRACKING"] = 2] = "MANGA_TRACKING";
    SourceIntents[SourceIntents["HOMEPAGE_SECTIONS"] = 4] = "HOMEPAGE_SECTIONS";
    SourceIntents[SourceIntents["COLLECTION_MANAGEMENT"] = 8] = "COLLECTION_MANAGEMENT";
    SourceIntents[SourceIntents["CLOUDFLARE_BYPASS_REQUIRED"] = 16] = "CLOUDFLARE_BYPASS_REQUIRED";
    SourceIntents[SourceIntents["SETTINGS_UI"] = 32] = "SETTINGS_UI";
})(SourceIntents = exports.SourceIntents || (exports.SourceIntents = {}));
/**
 * A content rating to be attributed to each source.
 */
var ContentRating;
(function (ContentRating) {
    ContentRating["EVERYONE"] = "EVERYONE";
    ContentRating["MATURE"] = "MATURE";
    ContentRating["ADULT"] = "ADULT";
})(ContentRating = exports.ContentRating || (exports.ContentRating = {}));

},{}],7:[function(require,module,exports){
"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
__exportStar(require("./Source"), exports);
__exportStar(require("./ByteArray"), exports);
__exportStar(require("./Badge"), exports);
__exportStar(require("./interfaces"), exports);
__exportStar(require("./SourceInfo"), exports);
__exportStar(require("./HomeSectionType"), exports);
__exportStar(require("./PaperbackExtensionBase"), exports);

},{"./Badge":1,"./ByteArray":2,"./HomeSectionType":3,"./PaperbackExtensionBase":4,"./Source":5,"./SourceInfo":6,"./interfaces":15}],8:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

},{}],9:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

},{}],10:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

},{}],11:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

},{}],12:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

},{}],13:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

},{}],14:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

},{}],15:[function(require,module,exports){
"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
__exportStar(require("./ChapterProviding"), exports);
__exportStar(require("./CloudflareBypassRequestProviding"), exports);
__exportStar(require("./HomePageSectionsProviding"), exports);
__exportStar(require("./MangaProgressProviding"), exports);
__exportStar(require("./MangaProviding"), exports);
__exportStar(require("./RequestManagerProviding"), exports);
__exportStar(require("./SearchResultsProviding"), exports);

},{"./ChapterProviding":8,"./CloudflareBypassRequestProviding":9,"./HomePageSectionsProviding":10,"./MangaProgressProviding":11,"./MangaProviding":12,"./RequestManagerProviding":13,"./SearchResultsProviding":14}],16:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

},{}],17:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

},{}],18:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

},{}],19:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

},{}],20:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

},{}],21:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

},{}],22:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

},{}],23:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

},{}],24:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

},{}],25:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

},{}],26:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

},{}],27:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

},{}],28:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

},{}],29:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

},{}],30:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

},{}],31:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

},{}],32:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

},{}],33:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

},{}],34:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

},{}],35:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

},{}],36:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

},{}],37:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

},{}],38:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

},{}],39:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

},{}],40:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

},{}],41:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

},{}],42:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

},{}],43:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

},{}],44:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

},{}],45:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

},{}],46:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

},{}],47:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

},{}],48:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

},{}],49:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

},{}],50:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

},{}],51:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

},{}],52:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

},{}],53:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

},{}],54:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

},{}],55:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

},{}],56:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

},{}],57:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

},{}],58:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

},{}],59:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

},{}],60:[function(require,module,exports){
"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
__exportStar(require("./DynamicUI/Exports/DUIBinding"), exports);
__exportStar(require("./DynamicUI/Exports/DUIForm"), exports);
__exportStar(require("./DynamicUI/Exports/DUIFormRow"), exports);
__exportStar(require("./DynamicUI/Exports/DUISection"), exports);
__exportStar(require("./DynamicUI/Rows/Exports/DUIButton"), exports);
__exportStar(require("./DynamicUI/Rows/Exports/DUIHeader"), exports);
__exportStar(require("./DynamicUI/Rows/Exports/DUIInputField"), exports);
__exportStar(require("./DynamicUI/Rows/Exports/DUILabel"), exports);
__exportStar(require("./DynamicUI/Rows/Exports/DUILink"), exports);
__exportStar(require("./DynamicUI/Rows/Exports/DUIMultilineLabel"), exports);
__exportStar(require("./DynamicUI/Rows/Exports/DUINavigationButton"), exports);
__exportStar(require("./DynamicUI/Rows/Exports/DUIOAuthButton"), exports);
__exportStar(require("./DynamicUI/Rows/Exports/DUISecureInputField"), exports);
__exportStar(require("./DynamicUI/Rows/Exports/DUISelect"), exports);
__exportStar(require("./DynamicUI/Rows/Exports/DUIStepper"), exports);
__exportStar(require("./DynamicUI/Rows/Exports/DUISwitch"), exports);
__exportStar(require("./Exports/ChapterDetails"), exports);
__exportStar(require("./Exports/Chapter"), exports);
__exportStar(require("./Exports/Cookie"), exports);
__exportStar(require("./Exports/HomeSection"), exports);
__exportStar(require("./Exports/IconText"), exports);
__exportStar(require("./Exports/MangaInfo"), exports);
__exportStar(require("./Exports/MangaProgress"), exports);
__exportStar(require("./Exports/PartialSourceManga"), exports);
__exportStar(require("./Exports/MangaUpdates"), exports);
__exportStar(require("./Exports/PBCanvas"), exports);
__exportStar(require("./Exports/PBImage"), exports);
__exportStar(require("./Exports/PagedResults"), exports);
__exportStar(require("./Exports/RawData"), exports);
__exportStar(require("./Exports/Request"), exports);
__exportStar(require("./Exports/SourceInterceptor"), exports);
__exportStar(require("./Exports/RequestManager"), exports);
__exportStar(require("./Exports/Response"), exports);
__exportStar(require("./Exports/SearchField"), exports);
__exportStar(require("./Exports/SearchRequest"), exports);
__exportStar(require("./Exports/SourceCookieStore"), exports);
__exportStar(require("./Exports/SourceManga"), exports);
__exportStar(require("./Exports/SecureStateManager"), exports);
__exportStar(require("./Exports/SourceStateManager"), exports);
__exportStar(require("./Exports/Tag"), exports);
__exportStar(require("./Exports/TagSection"), exports);
__exportStar(require("./Exports/TrackedMangaChapterReadAction"), exports);
__exportStar(require("./Exports/TrackerActionQueue"), exports);

},{"./DynamicUI/Exports/DUIBinding":17,"./DynamicUI/Exports/DUIForm":18,"./DynamicUI/Exports/DUIFormRow":19,"./DynamicUI/Exports/DUISection":20,"./DynamicUI/Rows/Exports/DUIButton":21,"./DynamicUI/Rows/Exports/DUIHeader":22,"./DynamicUI/Rows/Exports/DUIInputField":23,"./DynamicUI/Rows/Exports/DUILabel":24,"./DynamicUI/Rows/Exports/DUILink":25,"./DynamicUI/Rows/Exports/DUIMultilineLabel":26,"./DynamicUI/Rows/Exports/DUINavigationButton":27,"./DynamicUI/Rows/Exports/DUIOAuthButton":28,"./DynamicUI/Rows/Exports/DUISecureInputField":29,"./DynamicUI/Rows/Exports/DUISelect":30,"./DynamicUI/Rows/Exports/DUIStepper":31,"./DynamicUI/Rows/Exports/DUISwitch":32,"./Exports/Chapter":33,"./Exports/ChapterDetails":34,"./Exports/Cookie":35,"./Exports/HomeSection":36,"./Exports/IconText":37,"./Exports/MangaInfo":38,"./Exports/MangaProgress":39,"./Exports/MangaUpdates":40,"./Exports/PBCanvas":41,"./Exports/PBImage":42,"./Exports/PagedResults":43,"./Exports/PartialSourceManga":44,"./Exports/RawData":45,"./Exports/Request":46,"./Exports/RequestManager":47,"./Exports/Response":48,"./Exports/SearchField":49,"./Exports/SearchRequest":50,"./Exports/SecureStateManager":51,"./Exports/SourceCookieStore":52,"./Exports/SourceInterceptor":53,"./Exports/SourceManga":54,"./Exports/SourceStateManager":55,"./Exports/Tag":56,"./Exports/TagSection":57,"./Exports/TrackedMangaChapterReadAction":58,"./Exports/TrackerActionQueue":59}],61:[function(require,module,exports){
"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
__exportStar(require("./generated/_exports"), exports);
__exportStar(require("./base/index"), exports);
__exportStar(require("./compat/DyamicUI"), exports);

},{"./base/index":7,"./compat/DyamicUI":16,"./generated/_exports":60}],62:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.YuriGarden = exports.YuriGardenInterceptor = exports.YuriGardenInfo = void 0;
const types_1 = require("@paperback/types");
const YuriGardenCrypto_1 = require("./YuriGardenCrypto");
const SITE_URL = 'https://yurigarden.moe';
const API_URL = 'https://apis.yurigarden.moe';
const CDN_URL = 'https://img.yurigarden.moe/yuri-garden/';
const LEGACY_CDN_URL = 'https://cdn.yurigarden.moe/storage/v1/object/public/yuri-garden-store/';
const APP_ORIGIN = 'https://yurigarden.com';
const FIREBASE_API_KEY = 'AIzaSyCB2wwL5MiTQMxXboaIDYQLw97APor_B0U';
const PAGE_LIMIT = 24;
const TOKEN_REFRESH_MARGIN_MS = 60 * 1000;
const DEFAULT_PROXY_URL = 'https://ctx.haimiya.tech';
const DEFAULT_USER_AGENT = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const KEY_EMAIL = 'yg_email';
const KEY_PASSWORD = 'yg_password';
const KEY_ACCESS_TOKEN = 'yg_access_token';
const KEY_REFRESH_TOKEN = 'yg_refresh_token';
const KEY_TOKEN_EXPIRES_AT = 'yg_token_expires_at';
const KEY_AUTH_STATUS = 'yg_auth_status';
const KEY_ENABLE_R18 = 'yg_enable_r18';
const KEY_PROXY_URL = 'yg_proxy_url';
const KEY_ON_DEVICE_DESCRAMBLE = 'yg_on_device_descramble';
const STRIP_COUNT = 10;
const STRIP_GAP = 4;
const MAX_PENDING_SCRAMBLE_KEYS = 2000;
const unwrapEnvelope = (raw) => {
    if (raw && typeof raw === 'object' && 'data' in raw && ('statusCode' in raw || 'message' in raw)) {
        return raw.data;
    }
    return raw;
};
const isGifUrl = (url) => /\.gif(?:$|[?#])/i.test(url);
const toProxyCdnUrl = (cdnUrl, proxyUrl) => {
    if (cdnUrl.startsWith(CDN_URL) && proxyUrl.replace(/\/+$/, '') === DEFAULT_PROXY_URL) {
        return `${LEGACY_CDN_URL}${cdnUrl.slice(CDN_URL.length)}`;
    }
    return cdnUrl;
};
const resolveMediaUrl = (path) => {
    if (!path)
        return '';
    const trimmed = path.trim();
    if (!trimmed)
        return '';
    if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
        return trimmed;
    }
    return `${CDN_URL}${trimmed.replace(/^\/+/, '')}`;
};
const mapComicStatus = (status) => {
    switch ((status ?? '').toLowerCase()) {
        case 'completed':
            return 'Completed';
        case 'hiatus':
            return 'Hiatus';
        case 'cancelled':
            return 'Cancelled';
        case 'ongoing':
        case 'oncoming':
        default:
            return 'Ongoing';
    }
};
const formatChapterName = (ch) => {
    if (ch.order === -1) {
        return ch.name ? `Oneshot - ${ch.name}` : 'Oneshot';
    }
    return ch.name ?? '';
};
const appendQueryParam = (url, name, value) => {
    const sep = url.includes('?') ? '&' : '?';
    return `${url}${sep}${encodeURIComponent(name)}=${encodeURIComponent(value)}`;
};
const extractAndStripYgKey = (url) => {
    const match = /([?&])yg_key=([^&#]*)/.exec(url);
    if (!match) {
        return { cleanUrl: url };
    }
    let decodedKey;
    try {
        decodedKey = decodeURIComponent(match[2] ?? '');
    }
    catch {
        decodedKey = match[2];
    }
    let cleanUrl = url;
    if (match[1] === '?') {
        cleanUrl = url.replace(/\?yg_key=[^&#]*&/, '?').replace(/\?yg_key=[^&#]*/, '');
    }
    else {
        cleanUrl = url.replace(/&yg_key=[^&#]*/, '');
    }
    return {
        cleanUrl,
        key: decodedKey || undefined,
    };
};
const supportsOnDeviceCanvas = () => {
    return typeof App?.createPBCanvas === 'function' && typeof App?.createPBImage === 'function';
};
const descrambleWithPBCanvas = (rawData, rawKey) => {
    const order = (0, YuriGardenCrypto_1.decodeScrambleKey)(rawKey);
    const inv = (0, YuriGardenCrypto_1.invertPermutation)(order);
    const srcImage = App.createPBImage({ data: rawData });
    const width = srcImage.width;
    const height = srcImage.height;
    const unpaddedHeight = height - STRIP_GAP * (STRIP_COUNT - 1);
    if (width <= 0 || unpaddedHeight <= 0) {
        return undefined;
    }
    const stripHeights = (0, YuriGardenCrypto_1.splitStripHeights)(unpaddedHeight, STRIP_COUNT);
    const scrambledHeights = order.map((k) => stripHeights[k] ?? 0);
    const prefixY = [0];
    for (let i = 0; i < scrambledHeights.length; i++) {
        prefixY.push((prefixY[i] ?? 0) + (scrambledHeights[i] ?? 0));
    }
    const canvas = App.createPBCanvas();
    canvas.setSize(width, unpaddedHeight);
    let destY = 0;
    for (let t = 0; t < inv.length; t++) {
        const srcIdx = inv[t] ?? 0;
        const srcY = (prefixY[srcIdx] ?? 0) + STRIP_GAP * srcIdx;
        const stripH = scrambledHeights[srcIdx] ?? 0;
        if (stripH <= 0) {
            continue;
        }
        canvas.drawImage(srcImage, 0, srcY, width, stripH, 0, destY);
        destY += stripH;
    }
    return canvas.encode('jpeg');
};
exports.YuriGardenInfo = {
    version: '1.0.3',
    name: 'YuriGarden',
    icon: 'icon.png',
    author: 'chiraitori',
    authorWebsite: 'https://github.com/chiraitori/paperback-extensions',
    description: 'Read manga from YuriGarden with account login, optional R18 toggle, on-device PBCanvas descrambling, and proxy fallback.',
    contentRating: types_1.ContentRating.ADULT,
    websiteBaseURL: SITE_URL,
    language: 'vi',
    sourceTags: [
        {
            text: '18+',
            type: types_1.BadgeColor.YELLOW,
        },
        {
            text: 'Vietnamese',
            type: types_1.BadgeColor.BLUE,
        },
    ],
    intents: types_1.SourceIntents.MANGA_CHAPTERS | types_1.SourceIntents.HOMEPAGE_SECTIONS | types_1.SourceIntents.SETTINGS_UI,
};
class YuriGardenInterceptor {
    constructor(deps) {
        this.pendingKeys = new Map();
        this.deps = deps;
    }
    rememberKey(cleanUrl, key) {
        if (this.pendingKeys.has(cleanUrl)) {
            this.pendingKeys.delete(cleanUrl);
        }
        else if (this.pendingKeys.size >= MAX_PENDING_SCRAMBLE_KEYS) {
            const oldestKey = this.pendingKeys.keys().next().value;
            if (typeof oldestKey === 'string') {
                this.pendingKeys.delete(oldestKey);
            }
        }
        this.pendingKeys.set(cleanUrl, key);
    }
    async interceptRequest(request) {
        const extracted = extractAndStripYgKey(request.url);
        if (extracted.key) {
            this.rememberKey(extracted.cleanUrl, extracted.key);
            request.url = extracted.cleanUrl;
        }
        const headers = {
            ...(request.headers ?? {}),
        };
        const isYuriDomain = request.url.startsWith(SITE_URL) ||
            request.url.startsWith(API_URL) ||
            request.url.startsWith('https://img.yurigarden.moe') ||
            request.url.startsWith('https://cdn.yurigarden.moe');
        if (isYuriDomain) {
            headers['User-Agent'] = headers['User-Agent'] ?? DEFAULT_USER_AGENT;
            headers['Referer'] = headers['Referer'] ?? `${SITE_URL}/`;
            headers['Origin'] = headers['Origin'] ?? SITE_URL;
        }
        if (request.url.startsWith(API_URL)) {
            headers['x-app-origin'] = APP_ORIGIN;
            headers['x-custom-lang'] = 'vi';
        }
        request.headers = headers;
        return request;
    }
    async interceptResponse(response) {
        const rawUrl = response.request?.url ?? '';
        const parsed = extractAndStripYgKey(rawUrl);
        const scrambleKey = parsed.key ?? this.pendingKeys.get(parsed.cleanUrl);
        if (!scrambleKey || isGifUrl(parsed.cleanUrl) || response.status >= 400 || !response.rawData) {
            return response;
        }
        if (supportsOnDeviceCanvas()) {
            try {
                const unscrambled = descrambleWithPBCanvas(response.rawData, scrambleKey);
                if (unscrambled) {
                    response.rawData = unscrambled;
                    return response;
                }
            }
            catch {
                // Fall through to proxy fallback below
            }
        }
        if (this.deps) {
            try {
                const proxyUrl = await this.deps.getProxyUrl();
                if (proxyUrl) {
                    const proxyTarget = toProxyCdnUrl(parsed.cleanUrl, proxyUrl);
                    const fallbackReq = App.createRequest({
                        url: `${proxyUrl}/unscramble?url=${encodeURIComponent(proxyTarget)}&key=${encodeURIComponent(scrambleKey)}`,
                        method: 'GET',
                    });
                    const fallbackRes = await this.deps.fallbackRequestManager.schedule(fallbackReq, 1);
                    if (fallbackRes.status < 400 && fallbackRes.rawData) {
                        response.rawData = fallbackRes.rawData;
                    }
                }
            }
            catch {
                // Keep original response if fallback also fails
            }
        }
        return response;
    }
}
exports.YuriGardenInterceptor = YuriGardenInterceptor;
class YuriGarden extends types_1.Source {
    constructor() {
        super(...arguments);
        this.stateManager = App.createSourceStateManager();
        this.fallbackRequestManager = App.createRequestManager({
            requestsPerSecond: 6,
            requestTimeout: 30000,
        });
        this.requestManager = App.createRequestManager({
            requestsPerSecond: 6,
            requestTimeout: 30000,
            interceptor: new YuriGardenInterceptor({
                getProxyUrl: () => this.getProxyUrl(),
                fallbackRequestManager: this.fallbackRequestManager,
            }),
        });
    }
    getMangaShareUrl(mangaId) {
        return `${SITE_URL}/comic/${mangaId}`;
    }
    async supportsTagExclusion() {
        return true;
    }
    async isLoggedIn() {
        const accessToken = await this.stateManager.keychain.retrieve(KEY_ACCESS_TOKEN);
        const refreshToken = await this.stateManager.keychain.retrieve(KEY_REFRESH_TOKEN);
        return Boolean(accessToken || refreshToken);
    }
    async isR18Enabled() {
        if (!(await this.isLoggedIn())) {
            return false;
        }
        return Boolean(await this.stateManager.retrieve(KEY_ENABLE_R18));
    }
    async getProxyUrl() {
        const stored = await this.stateManager.retrieve(KEY_PROXY_URL);
        const cleaned = String(stored ?? '').trim().replace(/\/+$/, '');
        return cleaned || DEFAULT_PROXY_URL;
    }
    async isOnDeviceDescrambleEnabled() {
        const stored = await this.stateManager.retrieve(KEY_ON_DEVICE_DESCRAMBLE);
        if (stored === null || stored === undefined) {
            return true;
        }
        return Boolean(stored);
    }
    async exchangeFirebaseToken(email, name, idToken, refreshToken, expiresInSec) {
        const request = App.createRequest({
            url: `${API_URL}/api/users/auth`,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            data: JSON.stringify({
                email,
                name,
                avatar: '',
                token: idToken,
            }),
        });
        const response = await this.requestManager.schedule(request, 1);
        const rawJson = JSON.parse(response.data ?? '{}');
        const parsed = unwrapEnvelope(rawJson);
        if (!parsed?.accessToken) {
            const errMsg = rawJson.message ?? parsed?.message;
            throw new Error(errMsg ?? 'Failed to exchange YuriGarden access token');
        }
        const expiresAt = Date.now() + Math.max(expiresInSec, 60) * 1000;
        await this.stateManager.keychain.store(KEY_ACCESS_TOKEN, parsed.accessToken);
        if (refreshToken) {
            await this.stateManager.keychain.store(KEY_REFRESH_TOKEN, refreshToken);
        }
        await this.stateManager.store(KEY_EMAIL, email);
        await this.stateManager.store(KEY_TOKEN_EXPIRES_AT, expiresAt);
        await this.stateManager.store(KEY_AUTH_STATUS, `Logged in: ${email}`);
        return parsed.accessToken;
    }
    async signIn(emailInput, passwordInput) {
        const storedEmail = String((await this.stateManager.retrieve(KEY_EMAIL)) ?? '').trim();
        const storedPassword = String((await this.stateManager.keychain.retrieve(KEY_PASSWORD)) ?? '');
        const email = (emailInput ?? storedEmail).trim();
        const password = passwordInput ?? storedPassword;
        if (!email || !password) {
            throw new Error('Email and password are required to sign in');
        }
        const fbReq = App.createRequest({
            url: `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${FIREBASE_API_KEY}`,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            data: JSON.stringify({
                email,
                password,
                returnSecureToken: true,
            }),
        });
        const fbRes = await this.requestManager.schedule(fbReq, 1);
        const fbData = JSON.parse(fbRes.data ?? '{}');
        if (fbData.error || !fbData.idToken) {
            const msg = fbData.error?.message ?? 'Firebase authentication failed';
            await this.stateManager.store(KEY_AUTH_STATUS, `Login failed: ${msg}`);
            throw new Error(`Login failed: ${msg}`);
        }
        await this.stateManager.keychain.store(KEY_PASSWORD, password);
        return this.exchangeFirebaseToken(fbData.email ?? email, fbData.displayName ?? '', fbData.idToken, fbData.refreshToken ?? '', Number(fbData.expiresIn ?? 3600));
    }
    async signOut() {
        await this.stateManager.keychain.store(KEY_ACCESS_TOKEN, '');
        await this.stateManager.keychain.store(KEY_REFRESH_TOKEN, '');
        await this.stateManager.keychain.store(KEY_PASSWORD, '');
        await this.stateManager.store(KEY_EMAIL, '');
        await this.stateManager.store(KEY_TOKEN_EXPIRES_AT, 0);
        await this.stateManager.store(KEY_ENABLE_R18, false);
        await this.stateManager.store(KEY_AUTH_STATUS, 'Not logged in');
    }
    async refreshAuthToken() {
        const refreshToken = String((await this.stateManager.keychain.retrieve(KEY_REFRESH_TOKEN)) ?? '');
        if (!refreshToken) {
            return undefined;
        }
        const req = App.createRequest({
            url: `https://securetoken.googleapis.com/v1/token?key=${FIREBASE_API_KEY}`,
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            data: `grant_type=refresh_token&refresh_token=${encodeURIComponent(refreshToken)}`,
        });
        const res = await this.requestManager.schedule(req, 1);
        const parsed = JSON.parse(res.data ?? '{}');
        if (parsed.error || !parsed.id_token) {
            return undefined;
        }
        const email = String((await this.stateManager.retrieve(KEY_EMAIL)) ?? '');
        return this.exchangeFirebaseToken(email, '', parsed.id_token, parsed.refresh_token ?? refreshToken, Number(parsed.expires_in ?? 3600));
    }
    async getAuthToken(forceRefresh = false) {
        const accessToken = String((await this.stateManager.keychain.retrieve(KEY_ACCESS_TOKEN)) ?? '');
        const expiresAt = Number((await this.stateManager.retrieve(KEY_TOKEN_EXPIRES_AT)) ?? 0);
        if (accessToken && !forceRefresh && (!expiresAt || Date.now() < expiresAt - TOKEN_REFRESH_MARGIN_MS)) {
            return accessToken;
        }
        const refreshed = await this.refreshAuthToken();
        if (refreshed) {
            return refreshed;
        }
        const storedEmail = String((await this.stateManager.retrieve(KEY_EMAIL)) ?? '').trim();
        const storedPassword = String((await this.stateManager.keychain.retrieve(KEY_PASSWORD)) ?? '');
        if (storedEmail && storedPassword) {
            return this.signIn(storedEmail, storedPassword);
        }
        throw new Error('Please sign in via YuriGarden extension settings first.');
    }
    async apiGet(path, extraHeaders) {
        let token = await this.getAuthToken(false);
        const makeRequest = (bearer) => App.createRequest({
            url: `${API_URL}${path}`,
            method: 'GET',
            headers: {
                Authorization: `Bearer ${bearer}`,
                ...(extraHeaders ?? {}),
            },
        });
        let response = await this.requestManager.schedule(makeRequest(token), 1);
        if (response.status === 401) {
            token = await this.getAuthToken(true);
            response = await this.requestManager.schedule(makeRequest(token), 1);
        }
        if (response.status >= 400) {
            throw new Error(`YuriGarden API error (${response.status}) on ${path}`);
        }
        return unwrapEnvelope(JSON.parse(response.data ?? '{}'));
    }
    mapComicSummary(comic) {
        return App.createPartialSourceManga({
            mangaId: String(comic.id),
            title: comic.title,
            image: resolveMediaUrl(comic.thumbnail ?? comic.image),
            subtitle: comic.r18 ? '18+' : undefined,
        });
    }
    async getSourceMenu() {
        return App.createDUISection({
            id: 'yurigarden_settings',
            header: 'YuriGarden Settings',
            footer: 'Sign in with a YuriGarden email/password account. R18 can only be enabled while logged in. On-Device Descramble runs locally via PBCanvas and falls back to the Unscrambler Proxy URL if needed.',
            isHidden: false,
            rows: async () => {
                const loggedIn = await this.isLoggedIn();
                const storedEmail = String((await this.stateManager.retrieve(KEY_EMAIL)) ?? '');
                const storedStatus = String((await this.stateManager.retrieve(KEY_AUTH_STATUS)) ?? '');
                const accountStatus = storedStatus || (loggedIn && storedEmail ? `Logged in: ${storedEmail}` : 'Not logged in');
                return [
                    App.createDUILabel({
                        id: 'account_status',
                        label: 'Account Status',
                        value: accountStatus,
                    }),
                    App.createDUIInputField({
                        id: 'email',
                        label: 'Email',
                        value: App.createDUIBinding({
                            get: async () => String((await this.stateManager.retrieve(KEY_EMAIL)) ?? ''),
                            set: async (newValue) => {
                                await this.stateManager.store(KEY_EMAIL, String(newValue ?? '').trim());
                            },
                        }),
                    }),
                    App.createDUISecureInputField({
                        id: 'password',
                        label: 'Password',
                        value: App.createDUIBinding({
                            get: async () => String((await this.stateManager.keychain.retrieve(KEY_PASSWORD)) ?? ''),
                            set: async (newValue) => {
                                await this.stateManager.keychain.store(KEY_PASSWORD, String(newValue ?? ''));
                            },
                        }),
                    }),
                    App.createDUIButton({
                        id: 'sign_in',
                        label: 'Sign In',
                        onTap: async () => {
                            await this.signIn();
                        },
                    }),
                    App.createDUIButton({
                        id: 'sign_out',
                        label: 'Sign Out',
                        onTap: async () => {
                            await this.signOut();
                        },
                    }),
                    App.createDUISwitch({
                        id: 'enable_r18',
                        label: 'Enable R18 (Login Required)',
                        value: App.createDUIBinding({
                            get: async () => await this.isR18Enabled(),
                            set: async (newValue) => {
                                const wantsR18 = Boolean(newValue);
                                if (wantsR18 && !(await this.isLoggedIn())) {
                                    await this.stateManager.store(KEY_ENABLE_R18, false);
                                    await this.stateManager.store(KEY_AUTH_STATUS, 'Sign in required before enabling R18');
                                    return;
                                }
                                await this.stateManager.store(KEY_ENABLE_R18, wantsR18);
                            },
                        }),
                    }),
                    App.createDUISwitch({
                        id: 'on_device_descramble',
                        label: 'On-Device Descramble (PBCanvas)',
                        value: App.createDUIBinding({
                            get: async () => await this.isOnDeviceDescrambleEnabled(),
                            set: async (newValue) => {
                                await this.stateManager.store(KEY_ON_DEVICE_DESCRAMBLE, Boolean(newValue));
                            },
                        }),
                    }),
                    App.createDUIInputField({
                        id: 'proxy_url',
                        label: 'Unscrambler Proxy URL (Fallback)',
                        value: App.createDUIBinding({
                            get: async () => await this.getProxyUrl(),
                            set: async (newValue) => {
                                const cleaned = String(newValue ?? '').trim().replace(/\/+$/, '');
                                await this.stateManager.store(KEY_PROXY_URL, cleaned || DEFAULT_PROXY_URL);
                            },
                        }),
                    }),
                ];
            },
        });
    }
    async getHomePageSections(sectionCallback) {
        await this.getAuthToken(false);
        const r18Enabled = await this.isR18Enabled();
        const sectionDefs = [
            { id: 'latest', title: 'Mới cập nhật', containsMoreItems: true },
            { id: 'trending_day', title: 'Top ngày', containsMoreItems: false },
            { id: 'trending_week', title: 'Top tuần', containsMoreItems: false },
        ];
        if (r18Enabled) {
            sectionDefs.push({ id: 'trending_r18', title: 'Top R18', containsMoreItems: false }, { id: 'latest_r18', title: 'R18 Mới', containsMoreItems: true });
        }
        const sections = sectionDefs.map((def) => App.createHomeSection({
            id: def.id,
            title: def.title,
            containsMoreItems: def.containsMoreItems,
            type: types_1.HomeSectionType.singleRowNormal,
        }));
        for (const section of sections) {
            sectionCallback(section);
        }
        for (const section of sections) {
            let comics = [];
            if (section.id === 'latest') {
                const res = await this.apiGet(`/api/comics?page=1&limit=${PAGE_LIMIT}&allowR18=${r18Enabled}`);
                comics = res.comics ?? [];
            }
            else if (section.id === 'trending_day') {
                comics = await this.apiGet('/api/comics/rank/trending?viewType=day&trendingType=view&r18=false');
            }
            else if (section.id === 'trending_week') {
                comics = await this.apiGet('/api/comics/rank/trending?viewType=week&trendingType=view&r18=false');
            }
            else if (section.id === 'trending_r18') {
                comics = await this.apiGet('/api/comics/rank/trending?viewType=week&trendingType=view&r18=true');
            }
            else if (section.id === 'latest_r18') {
                const res = await this.apiGet(`/api/comics?page=1&limit=${PAGE_LIMIT}&r18=true`);
                comics = res.comics ?? [];
            }
            section.items = comics.map((comic) => this.mapComicSummary(comic));
            sectionCallback(section);
        }
    }
    async getViewMoreItems(homepageSectionId, metadata) {
        const page = metadata?.page ?? 1;
        const r18Enabled = await this.isR18Enabled();
        let queryUrl = `/api/comics?page=${page}&limit=${PAGE_LIMIT}&allowR18=${r18Enabled}`;
        if (homepageSectionId === 'latest_r18') {
            if (!r18Enabled) {
                return App.createPagedResults({ results: [] });
            }
            queryUrl = `/api/comics?page=${page}&limit=${PAGE_LIMIT}&r18=true`;
        }
        const data = await this.apiGet(queryUrl);
        const items = (data.comics ?? []).map((comic) => this.mapComicSummary(comic));
        const totalPages = data.totalPages ?? 1;
        return App.createPagedResults({
            results: items,
            metadata: page < totalPages ? { page: page + 1 } : undefined,
        });
    }
    async getSearchTags() {
        const request = App.createRequest({
            url: `${API_URL}/api/system/config?lang=vi`,
            method: 'GET',
        });
        const response = await this.requestManager.schedule(request, 1);
        const data = unwrapEnvelope(JSON.parse(response.data ?? '{}'));
        const tags = Object.values(data.genres ?? {})
            .map((genre) => App.createTag({
            id: genre.slug,
            label: genre.name,
        }))
            .sort((a, b) => a.label.localeCompare(b.label));
        return [
            App.createTagSection({
                id: 'genres',
                label: 'Thể loại',
                tags,
            }),
        ];
    }
    async getSearchResults(query, metadata) {
        const page = metadata?.page ?? 1;
        const r18Enabled = await this.isR18Enabled();
        const params = [
            `page=${page}`,
            `limit=${PAGE_LIMIT}`,
            `allowR18=${r18Enabled}`,
        ];
        const keyword = query.title?.trim();
        if (keyword) {
            params.push(`search=${encodeURIComponent(keyword)}`);
        }
        if (query.includedTags && query.includedTags.length > 0) {
            const genres = query.includedTags.map((tag) => tag.id).join(',');
            params.push(`genre=${encodeURIComponent(genres)}`);
        }
        if (query.excludedTags && query.excludedTags.length > 0) {
            const blocked = query.excludedTags.map((tag) => tag.id).join(',');
            params.push(`blockGenres=${encodeURIComponent(blocked)}`);
        }
        const data = await this.apiGet(`/api/comics?${params.join('&')}`);
        const items = (data.comics ?? []).map((comic) => this.mapComicSummary(comic));
        const totalPages = data.totalPages ?? 1;
        return App.createPagedResults({
            results: items,
            metadata: page < totalPages ? { page: page + 1 } : undefined,
        });
    }
    async getMangaDetails(mangaId) {
        const comic = await this.apiGet(`/api/comics/${mangaId}`);
        const titles = [comic.title, ...(comic.anotherNames ?? [])]
            .map((t) => t.trim())
            .filter(Boolean);
        const author = (comic.authors ?? [])
            .map((a) => a.name ?? '')
            .filter(Boolean)
            .join(', ');
        const artist = (comic.artists ?? [])
            .map((a) => a.name ?? '')
            .filter(Boolean)
            .join(', ');
        const genreTags = (comic.genres ?? []).map((slug) => App.createTag({
            id: slug,
            label: slug,
        }));
        return App.createSourceManga({
            id: mangaId,
            mangaInfo: App.createMangaInfo({
                titles: titles.length > 0 ? titles : [`Comic #${mangaId}`],
                image: resolveMediaUrl(comic.thumbnail),
                author: author || undefined,
                artist: artist || author || undefined,
                desc: comic.description?.trim() || 'Không có mô tả.',
                status: mapComicStatus(comic.status),
                hentai: Boolean(comic.r18),
                tags: genreTags.length > 0
                    ? [
                        App.createTagSection({
                            id: 'genres',
                            label: 'Thể loại',
                            tags: genreTags,
                        }),
                    ]
                    : [],
            }),
        });
    }
    async getChapters(mangaId) {
        const chapters = await this.apiGet(`/api/chapters/comic/${mangaId}`);
        return chapters.map((ch, idx) => {
            const timestamp = ch.publishedAt ?? ch.lastUpdated;
            return App.createChapter({
                id: String(ch.id),
                chapNum: ch.order < 0 ? 0 : ch.order,
                volume: typeof ch.volume === 'number' ? ch.volume : undefined,
                name: formatChapterName(ch),
                group: ch.team?.name,
                time: timestamp ? new Date(timestamp) : undefined,
                langCode: 'vi',
                sortingIndex: chapters.length - idx,
            });
        });
    }
    async getChapterDetails(mangaId, chapterId) {
        const keyPair = (0, YuriGardenCrypto_1.generateEphemeralP256KeyPair)();
        const rawPayload = await this.apiGet(`/api/chapters/pages/${chapterId}`, { 'x-client-pub': keyPair.clientPub });
        let resolved;
        if (!rawPayload.encrypted) {
            resolved = rawPayload;
        }
        else if (rawPayload.v === 1 &&
            typeof rawPayload.serverPub === 'string' &&
            typeof rawPayload.salt === 'string' &&
            typeof rawPayload.iv === 'string' &&
            typeof rawPayload.data === 'string') {
            const encryptedPayload = {
                encrypted: true,
                v: 1,
                serverPub: rawPayload.serverPub,
                salt: rawPayload.salt,
                iv: rawPayload.iv,
                data: rawPayload.data,
            };
            const jsonText = (0, YuriGardenCrypto_1.decryptChapterPayloadV1)(encryptedPayload, chapterId, keyPair);
            resolved = JSON.parse(jsonText);
        }
        else {
            throw new Error('Unsupported encrypted YuriGarden chapter payload');
        }
        if (resolved.isLocked && (!resolved.pages || resolved.pages.length === 0)) {
            throw new Error('This chapter requires a password on YuriGarden');
        }
        const proxyUrl = await this.getProxyUrl();
        const useOnDevice = (await this.isOnDeviceDescrambleEnabled()) && supportsOnDeviceCanvas();
        const pages = [];
        for (const page of resolved.pages ?? []) {
            const cleanPath = (page.url ?? '').replace('_credit', '');
            const cdnUrl = resolveMediaUrl(cleanPath);
            if (!cdnUrl) {
                continue;
            }
            if (page.key && !isGifUrl(cdnUrl)) {
                // Validate key early so malformed keys fail fast
                (0, YuriGardenCrypto_1.decodeScrambleKey)(page.key);
                if (useOnDevice) {
                    pages.push(appendQueryParam(cdnUrl, 'yg_key', page.key));
                }
                else if (proxyUrl) {
                    const proxyTarget = toProxyCdnUrl(cdnUrl, proxyUrl);
                    pages.push(`${proxyUrl}/unscramble?url=${encodeURIComponent(proxyTarget)}&key=${encodeURIComponent(page.key)}`);
                }
                else {
                    pages.push(cdnUrl);
                }
            }
            else {
                pages.push(cdnUrl);
            }
        }
        return App.createChapterDetails({
            id: chapterId,
            mangaId,
            pages,
        });
    }
}
exports.YuriGarden = YuriGarden;

},{"./YuriGardenCrypto":63,"@paperback/types":61}],63:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.splitStripHeights = exports.invertPermutation = exports.decodeScrambleKey = exports.decryptChapterPayloadV1 = exports.generateEphemeralP256KeyPair = exports.sha256 = exports.utf8BytesToString = exports.stringToUtf8Bytes = exports.base64UrlToBytes = exports.bytesToBase64Url = void 0;
const BASE58_ALPHABET = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
const FACTORIALS = [1, 1, 2, 6, 24, 120, 720, 5040, 40320, 362880, 3628800];
const BASE64_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
const AES_SBOX = new Uint8Array([
    0x63, 0x7c, 0x77, 0x7b, 0xf2, 0x6b, 0x6f, 0xc5, 0x30, 0x01, 0x67, 0x2b, 0xfe, 0xd7, 0xab, 0x76,
    0xca, 0x82, 0xc9, 0x7d, 0xfa, 0x59, 0x47, 0xf0, 0xad, 0xd4, 0xa2, 0xaf, 0x9c, 0xa4, 0x72, 0xc0,
    0xb7, 0xfd, 0x93, 0x26, 0x36, 0x3f, 0xf7, 0xcc, 0x34, 0xa5, 0xe5, 0xf1, 0x71, 0xd8, 0x31, 0x15,
    0x04, 0xc7, 0x23, 0xc3, 0x18, 0x96, 0x05, 0x9a, 0x07, 0x12, 0x80, 0xe2, 0xeb, 0x27, 0xb2, 0x75,
    0x09, 0x83, 0x2c, 0x1a, 0x1b, 0x6e, 0x5a, 0xa0, 0x52, 0x3b, 0xd6, 0xb3, 0x29, 0xe3, 0x2f, 0x84,
    0x53, 0xd1, 0x00, 0xed, 0x20, 0xfc, 0xb1, 0x5b, 0x6a, 0xcb, 0xbe, 0x39, 0x4a, 0x4c, 0x58, 0xcf,
    0xd0, 0xef, 0xaa, 0xfb, 0x43, 0x4d, 0x33, 0x85, 0x45, 0xf9, 0x02, 0x7f, 0x50, 0x3c, 0x9f, 0xa8,
    0x51, 0xa3, 0x40, 0x8f, 0x92, 0x9d, 0x38, 0xf5, 0xbc, 0xb6, 0xda, 0x21, 0x10, 0xff, 0xf3, 0xd2,
    0xcd, 0x0c, 0x13, 0xec, 0x5f, 0x97, 0x44, 0x17, 0xc4, 0xa7, 0x7e, 0x3d, 0x64, 0x5d, 0x19, 0x73,
    0x60, 0x81, 0x4f, 0xdc, 0x22, 0x2a, 0x90, 0x88, 0x46, 0xee, 0xb8, 0x14, 0xde, 0x5e, 0x0b, 0xdb,
    0xe0, 0x32, 0x3a, 0x0a, 0x49, 0x06, 0x24, 0x5c, 0xc2, 0xd3, 0xac, 0x62, 0x91, 0x95, 0xe4, 0x79,
    0xe7, 0xc8, 0x37, 0x6d, 0x8d, 0xd5, 0x4e, 0xa9, 0x6c, 0x56, 0xf4, 0xea, 0x65, 0x7a, 0xae, 0x08,
    0xba, 0x78, 0x25, 0x2e, 0x1c, 0xa6, 0xb4, 0xc6, 0xe8, 0xdd, 0x74, 0x1f, 0x4b, 0xbd, 0x8b, 0x8a,
    0x70, 0x3e, 0xb5, 0x66, 0x48, 0x03, 0xf6, 0x0e, 0x61, 0x35, 0x57, 0xb9, 0x86, 0xc1, 0x1d, 0x9e,
    0xe1, 0xf8, 0x98, 0x11, 0x69, 0xd9, 0x8e, 0x94, 0x9b, 0x1e, 0x87, 0xe9, 0xce, 0x55, 0x28, 0xdf,
    0x8c, 0xa1, 0x89, 0x0d, 0xbf, 0xe6, 0x42, 0x68, 0x41, 0x99, 0x2d, 0x0f, 0xb0, 0x54, 0xbb, 0x16,
]);
const AES_RCON = [0x01, 0x02, 0x04, 0x08, 0x10, 0x20, 0x40, 0x80, 0x1b, 0x36];
const SHA256_K = new Uint32Array([
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
]);
// NIST P-256 (secp256r1) parameters
const P256_P = BigInt('0xffffffff00000001000000000000000000000000ffffffffffffffffffffffff');
const P256_A = P256_P - BigInt(3);
const P256_B = BigInt('0x5ac635d8aa3a93e7b3ebbd55769886bc651d06b0cc53b0f63bce3c3e27d2604b');
const P256_N = BigInt('0xffffffff00000000ffffffffffffffffbce6faada7179e84f3b9cac2fc632551');
const P256_GX = BigInt('0x6b17d1f2e12c4247f8bce6e563a440f277037d812deb33a0f4a13945d898c296');
const P256_GY = BigInt('0x4fe342e2fe1a7f9b8ee7eb4a7c0f9e162bce33576b315ececbb6406837bf51f5');
const ZERO = BigInt(0);
const ONE = BigInt(1);
const TWO = BigInt(2);
const THREE = BigInt(3);
const FOUR = BigInt(4);
const EIGHT = BigInt(8);
const GCM_TAG_BYTES = 16;
const GCM_IV_BYTES = 12;
const HKDF_SALT_BYTES = 16;
const UNCOMPRESSED_PUB_BYTES = 65;
let prngCounter = 0;
function bytesToBase64Url(bytes) {
    let out = '';
    for (let i = 0; i < bytes.length; i += 3) {
        const b0 = bytes[i] ?? 0;
        const hasB1 = i + 1 < bytes.length;
        const hasB2 = i + 2 < bytes.length;
        const b1 = hasB1 ? (bytes[i + 1] ?? 0) : 0;
        const b2 = hasB2 ? (bytes[i + 2] ?? 0) : 0;
        const triplet = (b0 << 16) | (b1 << 8) | b2;
        out += BASE64_CHARS[(triplet >>> 18) & 0x3f] ?? '';
        out += BASE64_CHARS[(triplet >>> 12) & 0x3f] ?? '';
        if (hasB1)
            out += BASE64_CHARS[(triplet >>> 6) & 0x3f] ?? '';
        if (hasB2)
            out += BASE64_CHARS[triplet & 0x3f] ?? '';
    }
    return out.replace(/\+/g, '-').replace(/\//g, '_');
}
exports.bytesToBase64Url = bytesToBase64Url;
function base64UrlToBytes(b64url) {
    if (!b64url || !/^[A-Za-z0-9_-]+$/.test(b64url)) {
        throw new Error('Invalid base64url encoding');
    }
    const rem = b64url.length % 4;
    if (rem === 1) {
        throw new Error('Invalid base64url length');
    }
    const padLen = rem === 0 ? 0 : 4 - rem;
    const b64 = b64url.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat(padLen);
    const out = new Uint8Array((b64.length / 4) * 3 - padLen);
    let outIdx = 0;
    for (let i = 0; i < b64.length; i += 4) {
        const c0 = BASE64_CHARS.indexOf(b64[i] ?? '');
        const c1 = BASE64_CHARS.indexOf(b64[i + 1] ?? '');
        const c2 = b64[i + 2] === '=' ? 0 : BASE64_CHARS.indexOf(b64[i + 2] ?? '');
        const c3 = b64[i + 3] === '=' ? 0 : BASE64_CHARS.indexOf(b64[i + 3] ?? '');
        const triplet = (c0 << 18) | (c1 << 12) | (c2 << 6) | c3;
        out[outIdx++] = (triplet >>> 16) & 0xff;
        if (b64[i + 2] !== '=')
            out[outIdx++] = (triplet >>> 8) & 0xff;
        if (b64[i + 3] !== '=')
            out[outIdx++] = triplet & 0xff;
    }
    return out;
}
exports.base64UrlToBytes = base64UrlToBytes;
function stringToUtf8Bytes(str) {
    const out = [];
    for (let i = 0; i < str.length; i++) {
        let code = str.charCodeAt(i);
        if (code < 0x80) {
            out.push(code);
        }
        else if (code < 0x800) {
            out.push(0xc0 | (code >>> 6), 0x80 | (code & 0x3f));
        }
        else if (code >= 0xd800 && code <= 0xdbff && i + 1 < str.length) {
            const next = str.charCodeAt(i + 1);
            if (next >= 0xdc00 && next <= 0xdfff) {
                code = 0x10000 + ((code - 0xd800) << 10) + (next - 0xdc00);
                i++;
                out.push(0xf0 | (code >>> 18), 0x80 | ((code >>> 12) & 0x3f), 0x80 | ((code >>> 6) & 0x3f), 0x80 | (code & 0x3f));
            }
            else {
                out.push(0xef, 0xbf, 0xbd);
            }
        }
        else if (code >= 0xd800 && code <= 0xdfff) {
            out.push(0xef, 0xbf, 0xbd);
        }
        else {
            out.push(0xe0 | (code >>> 12), 0x80 | ((code >>> 6) & 0x3f), 0x80 | (code & 0x3f));
        }
    }
    return new Uint8Array(out);
}
exports.stringToUtf8Bytes = stringToUtf8Bytes;
function utf8BytesToString(bytes) {
    let result = '';
    let i = 0;
    while (i < bytes.length) {
        const b1 = bytes[i++] ?? 0;
        if (b1 < 0x80) {
            result += String.fromCharCode(b1);
        }
        else if (b1 >= 0xc0 && b1 < 0xe0) {
            const b2 = bytes[i++] ?? 0;
            result += String.fromCharCode(((b1 & 0x1f) << 6) | (b2 & 0x3f));
        }
        else if (b1 >= 0xe0 && b1 < 0xf0) {
            const b2 = bytes[i++] ?? 0;
            const b3 = bytes[i++] ?? 0;
            result += String.fromCharCode(((b1 & 0x0f) << 12) | ((b2 & 0x3f) << 6) | (b3 & 0x3f));
        }
        else {
            const b2 = bytes[i++] ?? 0;
            const b3 = bytes[i++] ?? 0;
            const b4 = bytes[i++] ?? 0;
            let cp = ((b1 & 0x07) << 18) | ((b2 & 0x3f) << 12) | ((b3 & 0x3f) << 6) | (b4 & 0x3f);
            cp -= 0x10000;
            result += String.fromCharCode(0xd800 + (cp >> 10), 0xdc00 + (cp & 0x3ff));
        }
    }
    return result;
}
exports.utf8BytesToString = utf8BytesToString;
function concatBytes(...chunks) {
    let total = 0;
    for (const c of chunks)
        total += c.length;
    const res = new Uint8Array(total);
    let offset = 0;
    for (const c of chunks) {
        res.set(c, offset);
        offset += c.length;
    }
    return res;
}
function rotr(x, n) {
    return ((x >>> n) | (x << (32 - n))) >>> 0;
}
function sha256(data) {
    const bitLen = data.length * 8;
    const paddedLen = (((data.length + 9) + 63) >>> 6) * 64;
    const padded = new Uint8Array(paddedLen);
    padded.set(data);
    padded[data.length] = 0x80;
    const view = new DataView(padded.buffer);
    view.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000) >>> 0, false);
    view.setUint32(paddedLen - 4, bitLen >>> 0, false);
    let h0 = 0x6a09e667;
    let h1 = 0xbb67ae85;
    let h2 = 0x3c6ef372;
    let h3 = 0xa54ff53a;
    let h4 = 0x510e527f;
    let h5 = 0x9b05688c;
    let h6 = 0x1f83d9ab;
    let h7 = 0x5be0cd19;
    const w = new Uint32Array(64);
    for (let offset = 0; offset < paddedLen; offset += 64) {
        for (let i = 0; i < 16; i++) {
            w[i] = view.getUint32(offset + i * 4, false);
        }
        for (let i = 16; i < 64; i++) {
            const wi15 = w[i - 15] ?? 0;
            const wi2 = w[i - 2] ?? 0;
            const s0 = (rotr(wi15, 7) ^ rotr(wi15, 18) ^ (wi15 >>> 3)) >>> 0;
            const s1 = (rotr(wi2, 17) ^ rotr(wi2, 19) ^ (wi2 >>> 10)) >>> 0;
            w[i] = ((w[i - 16] ?? 0) + s0 + (w[i - 7] ?? 0) + s1) >>> 0;
        }
        let a = h0;
        let b = h1;
        let c = h2;
        let d = h3;
        let e = h4;
        let f = h5;
        let g = h6;
        let h = h7;
        for (let i = 0; i < 64; i++) {
            const s1 = (rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25)) >>> 0;
            const ch = ((e & f) ^ (~e & g)) >>> 0;
            const temp1 = (h + s1 + ch + (SHA256_K[i] ?? 0) + (w[i] ?? 0)) >>> 0;
            const s0 = (rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22)) >>> 0;
            const maj = ((a & b) ^ (a & c) ^ (b & c)) >>> 0;
            const temp2 = (s0 + maj) >>> 0;
            h = g;
            g = f;
            f = e;
            e = (d + temp1) >>> 0;
            d = c;
            c = b;
            b = a;
            a = (temp1 + temp2) >>> 0;
        }
        h0 = (h0 + a) >>> 0;
        h1 = (h1 + b) >>> 0;
        h2 = (h2 + c) >>> 0;
        h3 = (h3 + d) >>> 0;
        h4 = (h4 + e) >>> 0;
        h5 = (h5 + f) >>> 0;
        h6 = (h6 + g) >>> 0;
        h7 = (h7 + h) >>> 0;
    }
    const digest = new Uint8Array(32);
    const out = new DataView(digest.buffer);
    out.setUint32(0, h0, false);
    out.setUint32(4, h1, false);
    out.setUint32(8, h2, false);
    out.setUint32(12, h3, false);
    out.setUint32(16, h4, false);
    out.setUint32(20, h5, false);
    out.setUint32(24, h6, false);
    out.setUint32(28, h7, false);
    return digest;
}
exports.sha256 = sha256;
function hmacSha256(key, message) {
    const blockSize = 64;
    const keyBlock = new Uint8Array(blockSize);
    if (key.length > blockSize) {
        keyBlock.set(sha256(key));
    }
    else {
        keyBlock.set(key);
    }
    const oPad = new Uint8Array(blockSize);
    const iPad = new Uint8Array(blockSize);
    for (let i = 0; i < blockSize; i++) {
        const kb = keyBlock[i] ?? 0;
        oPad[i] = kb ^ 0x5c;
        iPad[i] = kb ^ 0x36;
    }
    const inner = sha256(concatBytes(iPad, message));
    return sha256(concatBytes(oPad, inner));
}
function hkdfSha256(ikm, salt, info) {
    const effectiveSalt = salt.length > 0 ? salt : new Uint8Array(32);
    const prk = hmacSha256(effectiveSalt, ikm);
    const okm = hmacSha256(prk, concatBytes(info, new Uint8Array([1])));
    return okm;
}
function modP(value) {
    const r = value % P256_P;
    return r >= ZERO ? r : r + P256_P;
}
function modInvP(value) {
    let a = modP(value);
    if (a === ZERO) {
        throw new Error('Cannot invert zero modulo P-256 prime');
    }
    let b = P256_P;
    let x0 = ONE;
    let x1 = ZERO;
    while (b !== ZERO) {
        const q = a / b;
        const nextA = b;
        b = a - q * b;
        a = nextA;
        const nextX = x0 - q * x1;
        x0 = x1;
        x1 = nextX;
    }
    return modP(x0);
}
function pointDouble(pt) {
    if (pt.z === ZERO || pt.y === ZERO) {
        return { x: ZERO, y: ONE, z: ZERO };
    }
    const y2 = modP(pt.y * pt.y);
    const s = modP(FOUR * pt.x * y2);
    const x2 = modP(pt.x * pt.x);
    const z2 = modP(pt.z * pt.z);
    const z4 = modP(z2 * z2);
    const m = modP(THREE * x2 + P256_A * z4);
    const nx = modP(m * m - TWO * s);
    const y4 = modP(y2 * y2);
    const ny = modP(m * (s - nx) - EIGHT * y4);
    const nz = modP(TWO * pt.y * pt.z);
    return { x: nx, y: ny, z: nz };
}
function pointAdd(p1, p2) {
    if (p1.z === ZERO)
        return p2;
    if (p2.z === ZERO)
        return p1;
    const z1z1 = modP(p1.z * p1.z);
    const z2z2 = modP(p2.z * p2.z);
    const u1 = modP(p1.x * z2z2);
    const u2 = modP(p2.x * z1z1);
    const s1 = modP(p1.y * z2z2 * p2.z);
    const s2 = modP(p2.y * z1z1 * p1.z);
    if (u1 === u2) {
        if (s1 !== s2) {
            return { x: ZERO, y: ONE, z: ZERO };
        }
        return pointDouble(p1);
    }
    const h = modP(u2 - u1);
    const hh = modP(h * h);
    const hhh = modP(hh * h);
    const r = modP(s2 - s1);
    const v = modP(u1 * hh);
    const nx = modP(r * r - hhh - TWO * v);
    const ny = modP(r * (v - nx) - s1 * hhh);
    const nz = modP(p1.z * p2.z * h);
    return { x: nx, y: ny, z: nz };
}
function scalarMul(scalar, px, py) {
    let acc = { x: ZERO, y: ONE, z: ZERO };
    let addend = { x: px, y: py, z: ONE };
    let k = scalar;
    while (k > ZERO) {
        if ((k & ONE) === ONE) {
            acc = pointAdd(acc, addend);
        }
        addend = pointDouble(addend);
        k >>= ONE;
    }
    if (acc.z === ZERO) {
        throw new Error('ECDH result is point at infinity');
    }
    const zInv = modInvP(acc.z);
    const zInv2 = modP(zInv * zInv);
    const zInv3 = modP(zInv2 * zInv);
    return {
        x: modP(acc.x * zInv2),
        y: modP(acc.y * zInv3),
    };
}
function bytesToBigInt(bytes) {
    let out = ZERO;
    for (let i = 0; i < bytes.length; i++) {
        out = (out << EIGHT) | BigInt(bytes[i] ?? 0);
    }
    return out;
}
function bigIntTo32Bytes(value) {
    const out = new Uint8Array(32);
    let rem = value;
    for (let i = 31; i >= 0; i--) {
        out[i] = Number(rem & BigInt(0xff));
        rem >>= EIGHT;
    }
    return out;
}
function random32Bytes() {
    const out = new Uint8Array(32);
    const g = globalThis;
    if (g.crypto && typeof g.crypto.getRandomValues === 'function') {
        g.crypto.getRandomValues(out);
        return out;
    }
    prngCounter++;
    const seed = stringToUtf8Bytes(`${Date.now()}|${prngCounter}|${Math.random()}|${Math.random()}|${Math.random()}|${Math.random()}`);
    return sha256(seed);
}
function generateEphemeralP256KeyPair() {
    let privateKey = ZERO;
    while (privateKey <= ZERO || privateKey >= P256_N) {
        const candidate = bytesToBigInt(random32Bytes()) % (P256_N - ONE);
        privateKey = candidate + ONE;
    }
    const pub = scalarMul(privateKey, P256_GX, P256_GY);
    const rawPub = concatBytes(new Uint8Array([0x04]), bigIntTo32Bytes(pub.x), bigIntTo32Bytes(pub.y));
    return {
        privateKey,
        clientPub: bytesToBase64Url(rawPub),
    };
}
exports.generateEphemeralP256KeyPair = generateEphemeralP256KeyPair;
function parseServerPublicKey(serverPubBytes) {
    if (serverPubBytes.length !== UNCOMPRESSED_PUB_BYTES || serverPubBytes[0] !== 0x04) {
        throw new Error('Invalid server P-256 public key format');
    }
    const x = bytesToBigInt(serverPubBytes.subarray(1, 33));
    const y = bytesToBigInt(serverPubBytes.subarray(33, 65));
    if (x >= P256_P || y >= P256_P) {
        throw new Error('Server P-256 public key coordinate out of range');
    }
    const lhs = modP(y * y);
    const rhs = modP(x * x * x + P256_A * x + P256_B);
    if (lhs !== rhs) {
        throw new Error('Server P-256 public key is not on curve');
    }
    return { x, y };
}
function xtime(a) {
    return ((a << 1) ^ (a & 0x80 ? 0x1b : 0)) & 0xff;
}
function expandAes256Key(key) {
    const rk = new Uint8Array(240);
    rk.set(key.subarray(0, 32));
    let bytesGenerated = 32;
    let rconIdx = 0;
    const temp = new Uint8Array(4);
    while (bytesGenerated < 240) {
        for (let i = 0; i < 4; i++) {
            temp[i] = rk[bytesGenerated - 4 + i] ?? 0;
        }
        if (bytesGenerated % 32 === 0) {
            const t0 = temp[0] ?? 0;
            temp[0] = AES_SBOX[temp[1] ?? 0] ?? 0;
            temp[1] = AES_SBOX[temp[2] ?? 0] ?? 0;
            temp[2] = AES_SBOX[temp[3] ?? 0] ?? 0;
            temp[3] = AES_SBOX[t0] ?? 0;
            temp[0] = (temp[0] ?? 0) ^ (AES_RCON[rconIdx++] ?? 0);
        }
        else if (bytesGenerated % 32 === 16) {
            for (let i = 0; i < 4; i++) {
                temp[i] = AES_SBOX[temp[i] ?? 0] ?? 0;
            }
        }
        for (let i = 0; i < 4; i++) {
            rk[bytesGenerated] = (rk[bytesGenerated - 32] ?? 0) ^ (temp[i] ?? 0);
            bytesGenerated++;
        }
    }
    return rk;
}
function addRoundKey(state, rk, round) {
    const offset = round * 16;
    for (let i = 0; i < 16; i++) {
        state[i] = (state[i] ?? 0) ^ (rk[offset + i] ?? 0);
    }
}
function subBytes(state) {
    for (let i = 0; i < 16; i++) {
        state[i] = AES_SBOX[state[i] ?? 0] ?? 0;
    }
}
function shiftRows(state) {
    let t = state[1] ?? 0;
    state[1] = state[5] ?? 0;
    state[5] = state[9] ?? 0;
    state[9] = state[13] ?? 0;
    state[13] = t;
    const t2a = state[2] ?? 0;
    const t2b = state[6] ?? 0;
    state[2] = state[10] ?? 0;
    state[6] = state[14] ?? 0;
    state[10] = t2a;
    state[14] = t2b;
    t = state[15] ?? 0;
    state[15] = state[11] ?? 0;
    state[11] = state[7] ?? 0;
    state[7] = state[3] ?? 0;
    state[3] = t;
}
function mixColumns(state) {
    for (let c = 0; c < 4; c++) {
        const i = c * 4;
        const s0 = state[i] ?? 0;
        const s1 = state[i + 1] ?? 0;
        const s2 = state[i + 2] ?? 0;
        const s3 = state[i + 3] ?? 0;
        const x = s0 ^ s1 ^ s2 ^ s3;
        state[i] = s0 ^ x ^ xtime(s0 ^ s1);
        state[i + 1] = s1 ^ x ^ xtime(s1 ^ s2);
        state[i + 2] = s2 ^ x ^ xtime(s2 ^ s3);
        state[i + 3] = s3 ^ x ^ xtime(s3 ^ s0);
    }
}
function aes256EncryptBlock(input, rk) {
    const state = new Uint8Array(16);
    state.set(input.subarray(0, 16));
    addRoundKey(state, rk, 0);
    for (let round = 1; round <= 13; round++) {
        subBytes(state);
        shiftRows(state);
        mixColumns(state);
        addRoundKey(state, rk, round);
    }
    subBytes(state);
    shiftRows(state);
    addRoundKey(state, rk, 14);
    return state;
}
function ghashMul(x, y) {
    const z = new Uint8Array(16);
    const v = new Uint8Array(16);
    v.set(y);
    for (let i = 0; i < 128; i++) {
        const xByte = x[i >>> 3] ?? 0;
        if ((xByte >>> (7 - (i & 7))) & 1) {
            for (let j = 0; j < 16; j++) {
                z[j] = (z[j] ?? 0) ^ (v[j] ?? 0);
            }
        }
        const lsb = (v[15] ?? 0) & 1;
        for (let j = 15; j > 0; j--) {
            v[j] = ((v[j] ?? 0) >>> 1) | (((v[j - 1] ?? 0) & 1) << 7);
        }
        v[0] = (v[0] ?? 0) >>> 1;
        if (lsb) {
            v[0] = (v[0] ?? 0) ^ 0xe1;
        }
    }
    return z;
}
function ghashUpdate(state, h, data) {
    const block = new Uint8Array(16);
    for (let offset = 0; offset < data.length; offset += 16) {
        block.fill(0);
        const sliceLen = Math.min(16, data.length - offset);
        for (let i = 0; i < sliceLen; i++) {
            block[i] = data[offset + i] ?? 0;
        }
        for (let i = 0; i < 16; i++) {
            state[i] = (state[i] ?? 0) ^ (block[i] ?? 0);
        }
        state.set(ghashMul(state, h));
    }
}
function ghash(h, aad, ciphertext) {
    const state = new Uint8Array(16);
    ghashUpdate(state, h, aad);
    ghashUpdate(state, h, ciphertext);
    const lenBlock = new Uint8Array(16);
    const lenView = new DataView(lenBlock.buffer);
    const aadBits = aad.length * 8;
    const ctBits = ciphertext.length * 8;
    lenView.setUint32(0, Math.floor(aadBits / 0x100000000) >>> 0, false);
    lenView.setUint32(4, aadBits >>> 0, false);
    lenView.setUint32(8, Math.floor(ctBits / 0x100000000) >>> 0, false);
    lenView.setUint32(12, ctBits >>> 0, false);
    ghashUpdate(state, h, lenBlock);
    return state;
}
function aes256GcmDecrypt(key, iv, aad, ciphertextWithTag) {
    if (iv.length !== GCM_IV_BYTES || ciphertextWithTag.length < GCM_TAG_BYTES) {
        throw new Error('Invalid AES-GCM input length');
    }
    const rk = expandAes256Key(key);
    const h = aes256EncryptBlock(new Uint8Array(16), rk);
    const ctLen = ciphertextWithTag.length - GCM_TAG_BYTES;
    const ciphertext = ciphertextWithTag.subarray(0, ctLen);
    const tag = ciphertextWithTag.subarray(ctLen);
    const j0 = new Uint8Array(16);
    j0.set(iv, 0);
    j0[15] = 1;
    const s = ghash(h, aad, ciphertext);
    const eJ0 = aes256EncryptBlock(j0, rk);
    let diff = 0;
    for (let i = 0; i < GCM_TAG_BYTES; i++) {
        diff |= ((s[i] ?? 0) ^ (eJ0[i] ?? 0)) ^ (tag[i] ?? 0);
    }
    if (diff !== 0) {
        throw new Error('AES-GCM authentication tag mismatch');
    }
    const out = new Uint8Array(ctLen);
    const counter = new Uint8Array(16);
    counter.set(j0);
    const ctrView = new DataView(counter.buffer);
    for (let offset = 0; offset < ctLen; offset += 16) {
        const nextVal = (ctrView.getUint32(12, false) + 1) >>> 0;
        ctrView.setUint32(12, nextVal, false);
        const keystream = aes256EncryptBlock(counter, rk);
        const blockLen = Math.min(16, ctLen - offset);
        for (let i = 0; i < blockLen; i++) {
            out[offset + i] = (ciphertext[offset + i] ?? 0) ^ (keystream[i] ?? 0);
        }
    }
    return out;
}
function decryptChapterPayloadV1(payload, chapterId, keyPair) {
    if (!payload.encrypted || payload.v !== 1) {
        throw new Error('Unsupported encrypted chapter payload version');
    }
    const serverPubBytes = base64UrlToBytes(payload.serverPub);
    const salt = base64UrlToBytes(payload.salt);
    const iv = base64UrlToBytes(payload.iv);
    const ciphertextWithTag = base64UrlToBytes(payload.data);
    if (salt.length !== HKDF_SALT_BYTES || iv.length !== GCM_IV_BYTES || ciphertextWithTag.length < GCM_TAG_BYTES) {
        throw new Error('Invalid encrypted chapter payload parameters');
    }
    const serverPoint = parseServerPublicKey(serverPubBytes);
    const sharedPoint = scalarMul(keyPair.privateKey, serverPoint.x, serverPoint.y);
    const sharedSecret = bigIntTo32Bytes(sharedPoint.x);
    const aad = stringToUtf8Bytes(`yuri-garden/chapter-pages/v1|${chapterId}|${keyPair.clientPub}|${payload.serverPub}`);
    const aesKey = hkdfSha256(sharedSecret, salt, aad);
    const plainBytes = aes256GcmDecrypt(aesKey, iv, aad, ciphertextWithTag);
    return utf8BytesToString(plainBytes);
}
exports.decryptChapterPayloadV1 = decryptChapterPayloadV1;
function decodeScrambleKey(rawKey) {
    const sliced = rawKey.slice(4);
    if (!/^H[1-9A-HJ-NP-Za-km-z]+$/.test(sliced)) {
        throw new Error(`Invalid scramble key: ${rawKey}`);
    }
    const body = sliced.slice(1, -1);
    const checksum = sliced.slice(-1);
    let n = 0;
    for (const ch of body) {
        const idx = BASE58_ALPHABET.indexOf(ch);
        if (idx < 0) {
            throw new Error(`Invalid base58 character in key: ${ch}`);
        }
        n = n * 58 + idx;
    }
    if (BASE58_ALPHABET[n % 58] !== checksum) {
        throw new Error('Scramble key checksum mismatch');
    }
    const pool = Array.from({ length: 10 }, (_v, idx) => idx);
    const order = [];
    let rem = n;
    for (let a = 9; a >= 0; a--) {
        const fact = FACTORIALS[a] ?? 1;
        const idx = Math.floor(rem / fact);
        rem = rem % fact;
        const picked = pool.splice(idx, 1)[0];
        if (picked === undefined) {
            throw new Error('Scramble permutation index out of bounds');
        }
        order.push(picked);
    }
    return order;
}
exports.decodeScrambleKey = decodeScrambleKey;
function invertPermutation(order) {
    const inv = new Array(order.length).fill(0);
    for (let i = 0; i < order.length; i++) {
        const val = order[i];
        if (val !== undefined) {
            inv[val] = i;
        }
    }
    return inv;
}
exports.invertPermutation = invertPermutation;
function splitStripHeights(totalHeight, count = 10) {
    const base = Math.floor(totalHeight / count);
    const rem = totalHeight % count;
    const heights = [];
    for (let i = 0; i < count; i++) {
        heights.push(base + (i < rem ? 1 : 0));
    }
    return heights;
}
exports.splitStripHeights = splitStripHeights;

},{}]},{},[62])(62)
});
