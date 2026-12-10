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
exports.Cubari = exports.CubariInfo = void 0;
const types_1 = require("@paperback/types");
const CUBARI_BASE_URL = 'https://proxy.cubari.moe';
const CUBARI_READ_URL = 'https://cubari.moe';
const MANGADEX_API_URL = 'https://api.mangadex.org';
const MANGADEX_UPLOADS_URL = 'https://uploads.mangadex.org';
const GUYA_BASE_URL = 'https://guya.cubari.moe';
const DANKE_BASE_URL = 'https://danke.moe';
const MANGAKATANA_BASE_URL = 'https://mangakatana.com';
const ASSORTEDSCANS_BASE_URL = 'https://assortedscans.com';
const DEFAULT_USER_AGENT = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const SOURCE_TAGS = [
    { id: 'mangadex', label: 'MangaDex' },
    { id: 'guya', label: 'Guya' },
    { id: 'danke', label: 'DankeFursLesen' },
    { id: 'mangakatana', label: 'MangaKatana' },
    { id: 'assortedscans', label: 'AssortedScans' },
];
const HOME_SECTIONS = [
    { id: 'mangadex_popular', title: 'MangaDex - Popular', containsMoreItems: true },
    { id: 'mangadex_latest', title: 'MangaDex - Latest Updates', containsMoreItems: true },
    { id: 'guya_all', title: 'Guya - Series', containsMoreItems: false },
    { id: 'danke_all', title: 'DankeFursLesen - Series', containsMoreItems: false },
    { id: 'assortedscans_all', title: 'AssortedScans - Series', containsMoreItems: true },
    { id: 'mangakatana_latest', title: 'MangaKatana - Latest Updates', containsMoreItems: true },
];
const stripHtml = (value) => {
    return value
        .replace(/<br\s*\/?>/gi, '\n')
        .replace(/<[^>]+>/g, '')
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, '\'')
        .trim();
};
const pickLocalized = (map) => {
    if (!map)
        return '';
    if (map.en)
        return map.en;
    if (map['ja-ro'])
        return map['ja-ro'];
    if (map.ja)
        return map.ja;
    const firstKey = Object.keys(map)[0];
    return firstKey ? (map[firstKey] ?? '') : '';
};
const parsePrefixedId = (value) => {
    const colonIndex = value.indexOf(':');
    if (colonIndex <= 0) {
        throw new Error(`Invalid Cubari ID: ${value}`);
    }
    const source = value.slice(0, colonIndex);
    const id = value.slice(colonIndex + 1);
    if (!id) {
        throw new Error(`Empty Cubari ID for source: ${source}`);
    }
    return { source, id };
};
const mapStatus = (status) => {
    if (typeof status === 'number') {
        if (status === 2)
            return 'Completed';
        if (status === 3)
            return 'Cancelled';
        if (status === 4)
            return 'Hiatus';
        return 'Ongoing';
    }
    const normalized = (status ?? '').trim().toLowerCase();
    if (normalized === 'completed')
        return 'Completed';
    if (normalized === 'ongoing')
        return 'Ongoing';
    if (normalized === 'hiatus')
        return 'Hiatus';
    if (normalized === 'cancelled' || normalized === 'canceled')
        return 'Cancelled';
    return 'Ongoing';
};
const extractMangaKatanaSlug = (href) => {
    const match = /\/manga\/([^/?#]+)/i.exec(href);
    return match?.[1] ?? '';
};
const extractMangaKatanaChapterNumber = (text, href) => {
    const hrefMatch = /\/c(\d+(?:\.\d+)?)/i.exec(href);
    if (hrefMatch?.[1]) {
        const parsed = Number.parseFloat(hrefMatch[1]);
        if (!Number.isNaN(parsed))
            return parsed;
    }
    const textMatch = /(\d+(?:\.\d+)?)/.exec(text);
    if (textMatch?.[1]) {
        const parsed = Number.parseFloat(textMatch[1]);
        if (!Number.isNaN(parsed))
            return parsed;
    }
    return 0;
};
class CubariInterceptor {
    async interceptRequest(request) {
        request.headers = {
            ...request.headers,
            Accept: 'application/json, text/html, */*;q=0.8',
            'User-Agent': DEFAULT_USER_AGENT,
        };
        if (request.url.includes('mangakatana.com') && !request.headers.Referer) {
            request.headers.Referer = `${MANGAKATANA_BASE_URL}/`;
        }
        return request;
    }
    async interceptResponse(response) {
        return response;
    }
}
exports.CubariInfo = {
    version: '1.0.0',
    name: 'Cubari',
    icon: 'icon.png',
    author: 'chiraitori',
    authorWebsite: 'https://github.com/chiraitori/paperback-extensions',
    description: 'Search and read manga from proxy.cubari.moe sources (MangaDex, Guya, DankeFursLesen, MangaKatana, AssortedScans).',
    contentRating: types_1.ContentRating.MATURE,
    websiteBaseURL: CUBARI_BASE_URL,
    sourceTags: [
        { text: 'Multi-Source', type: types_1.BadgeColor.BLUE },
        { text: 'Cubari', type: types_1.BadgeColor.GREEN },
    ],
    intents: types_1.SourceIntents.MANGA_CHAPTERS | types_1.SourceIntents.HOMEPAGE_SECTIONS,
};
class Cubari extends types_1.Source {
    constructor() {
        super(...arguments);
        this.requestManager = App.createRequestManager({
            requestsPerSecond: 6,
            requestTimeout: 30000,
            interceptor: new CubariInterceptor(),
        });
    }
    getMangaShareUrl(mangaId) {
        const { source, id } = parsePrefixedId(mangaId);
        switch (source) {
            case 'mangadex':
                return `${CUBARI_READ_URL}/read/mangadex/${id}/`;
            case 'guya':
                return `https://guya.moe/read/manga/${id}/`;
            case 'danke':
                return `${DANKE_BASE_URL}/read/manga/${id}/`;
            case 'mangakatana':
                return `${CUBARI_READ_URL}/mk/${MANGAKATANA_BASE_URL}/manga/${id}/`;
            case 'assortedscans':
                return `${CUBARI_READ_URL}/ma/${ASSORTEDSCANS_BASE_URL}/reader/${id}/`;
            default:
                return CUBARI_BASE_URL;
        }
    }
    async getSearchTags() {
        return [
            App.createTagSection({
                id: 'sources',
                label: 'Sources',
                tags: SOURCE_TAGS.map(item => App.createTag({
                    id: item.id,
                    label: item.label,
                })),
            }),
        ];
    }
    async getHomePageSections(sectionCallback) {
        const sections = HOME_SECTIONS.map(def => App.createHomeSection({
            id: def.id,
            title: def.title,
            type: types_1.HomeSectionType.singleRowNormal,
            containsMoreItems: def.containsMoreItems,
        }));
        sections.forEach(sectionCallback);
        await Promise.all(sections.map(async (section) => {
            try {
                const page = await this.fetchHomeSectionPage(section.id, {});
                section.items = page.results;
                sectionCallback(section);
            }
            catch (error) {
                console.log(`[Cubari] Failed to load section ${section.id}: ${error}`);
            }
        }));
    }
    async getViewMoreItems(homepageSectionId, metadata) {
        return this.fetchHomeSectionPage(homepageSectionId, metadata ?? {});
    }
    async getSearchResults(query, metadata) {
        const searchTitle = query.title?.trim() ?? '';
        const selectedSources = (query.includedTags ?? [])
            .map(tag => tag.id)
            .filter(id => SOURCE_TAGS.some(s => s.id === id));
        const activeSources = selectedSources.length > 0
            ? selectedSources
            : ['mangadex', 'guya', 'danke', 'assortedscans', 'mangakatana'];
        if (activeSources.length === 1) {
            const singleSource = activeSources[0];
            if (singleSource) {
                return this.searchSingleSource(singleSource, searchTitle, metadata ?? {});
            }
        }
        const offset = metadata?.offset ?? 0;
        if (offset > 0) {
            return this.searchMangaDex(searchTitle, offset);
        }
        const results = [];
        await Promise.all(activeSources.map(async (source) => {
            try {
                const page = await this.searchSingleSource(source, searchTitle, {});
                results.push(...page.results);
            }
            catch (error) {
                console.log(`[Cubari] Search failed for ${source}: ${error}`);
            }
        }));
        return App.createPagedResults({
            results,
            metadata: activeSources.includes('mangadex') && results.length >= 20
                ? { offset: 20 }
                : undefined,
        });
    }
    async getMangaDetails(mangaId) {
        const { source, id } = parsePrefixedId(mangaId);
        switch (source) {
            case 'mangadex':
                return this.getMangaDexDetails(id);
            case 'guya':
                return this.getGuyaLikeDetails(GUYA_BASE_URL, 'guya', 'Guya', id);
            case 'danke':
                return this.getGuyaLikeDetails(DANKE_BASE_URL, 'danke', 'DankeFursLesen', id);
            case 'mangakatana':
                return this.getMangaKatanaDetails(id);
            case 'assortedscans':
                return this.getAssortedScansDetails(id);
            default:
                throw new Error(`Unsupported source: ${source}`);
        }
    }
    async getChapters(mangaId) {
        const { source, id } = parsePrefixedId(mangaId);
        switch (source) {
            case 'mangadex':
                return this.getMangaDexChapters(id);
            case 'guya':
                return this.getGuyaLikeChapters(GUYA_BASE_URL, 'guya', id);
            case 'danke':
                return this.getGuyaLikeChapters(DANKE_BASE_URL, 'danke', id);
            case 'mangakatana':
                return this.getMangaKatanaChapters(id);
            case 'assortedscans':
                return this.getAssortedScansChapters(id);
            default:
                throw new Error(`Unsupported source: ${source}`);
        }
    }
    async getChapterDetails(mangaId, chapterId) {
        const { source, id } = parsePrefixedId(chapterId);
        switch (source) {
            case 'mangadex':
                return this.getMangaDexChapterDetails(mangaId, chapterId, id);
            case 'guya':
                return this.getGuyaLikeChapterDetails(GUYA_BASE_URL, mangaId, chapterId, id);
            case 'danke':
                return this.getGuyaLikeChapterDetails(DANKE_BASE_URL, mangaId, chapterId, id);
            case 'mangakatana':
                return this.getMangaKatanaChapterDetails(mangaId, chapterId, id);
            case 'assortedscans':
                return this.getAssortedScansChapterDetails(mangaId, chapterId, id);
            default:
                throw new Error(`Unsupported source: ${source}`);
        }
    }
    async fetchText(url) {
        const request = App.createRequest({
            url,
            method: 'GET',
        });
        const response = await this.requestManager.schedule(request, 1);
        if (response.status >= 400) {
            throw new Error(`HTTP ${response.status} for ${url}`);
        }
        return response.data ?? '';
    }
    async fetchJson(url) {
        const text = await this.fetchText(url);
        return JSON.parse(text);
    }
    async fetchHomeSectionPage(sectionId, metadata) {
        switch (sectionId) {
            case 'mangadex_popular':
                return this.searchMangaDex('', metadata.offset ?? 0, 'followedCount');
            case 'mangadex_latest':
                return this.searchMangaDex('', metadata.offset ?? 0, 'latestUploadedChapter');
            case 'guya_all':
                return this.searchGuyaLike(GUYA_BASE_URL, 'guya', 'Guya', '');
            case 'danke_all':
                return this.searchGuyaLike(DANKE_BASE_URL, 'danke', 'DankeFursLesen', '');
            case 'assortedscans_all':
                return this.searchAssortedScans('', metadata.page ?? 1);
            case 'mangakatana_latest':
                return this.fetchMangaKatanaLatest(metadata.page ?? 1);
            default:
                return App.createPagedResults({ results: [] });
        }
    }
    async searchSingleSource(source, query, metadata) {
        switch (source) {
            case 'mangadex':
                return this.searchMangaDex(query, metadata.offset ?? 0);
            case 'guya':
                return this.searchGuyaLike(GUYA_BASE_URL, 'guya', 'Guya', query);
            case 'danke':
                return this.searchGuyaLike(DANKE_BASE_URL, 'danke', 'DankeFursLesen', query);
            case 'assortedscans':
                return this.searchAssortedScans(query, metadata.page ?? 1);
            case 'mangakatana':
                return this.searchMangaKatana(query, metadata.page ?? 1);
            default:
                return App.createPagedResults({ results: [] });
        }
    }
    // ==================== MangaDex ====================
    async searchMangaDex(query, offset, orderBy = 'followedCount') {
        const limit = 20;
        const params = [
            `limit=${limit}`,
            `offset=${offset}`,
            'includes[]=cover_art',
            'contentRating[]=safe',
            'contentRating[]=suggestive',
            'contentRating[]=erotica',
        ];
        if (query) {
            params.push(`title=${encodeURIComponent(query)}`);
        }
        else {
            params.push(`order[${orderBy}]=desc`);
        }
        const data = await this.fetchJson(`${MANGADEX_API_URL}/manga?${params.join('&')}`);
        const items = data.data ?? [];
        const results = items.map((manga) => {
            const coverRel = manga.relationships?.find(rel => rel.type === 'cover_art');
            const fileName = coverRel?.attributes?.fileName;
            const image = fileName
                ? `${MANGADEX_UPLOADS_URL}/covers/${manga.id}/${fileName}.512.jpg`
                : '';
            const title = pickLocalized(manga.attributes.title) || 'Untitled';
            return App.createPartialSourceManga({
                mangaId: `mangadex:${manga.id}`,
                image,
                title,
                subtitle: 'MangaDex',
            });
        });
        const total = data.total ?? 0;
        const nextOffset = offset + items.length;
        return App.createPagedResults({
            results,
            metadata: nextOffset < total && items.length === limit ? { offset: nextOffset } : undefined,
        });
    }
    async getMangaDexDetails(id) {
        const url = `${MANGADEX_API_URL}/manga/${id}?includes[]=cover_art&includes[]=author&includes[]=artist`;
        const res = await this.fetchJson(url);
        const manga = res.data;
        const coverRel = manga.relationships?.find(rel => rel.type === 'cover_art');
        const fileName = coverRel?.attributes?.fileName;
        const image = fileName
            ? `${MANGADEX_UPLOADS_URL}/covers/${manga.id}/${fileName}.512.jpg`
            : '';
        const authors = (manga.relationships ?? [])
            .filter(rel => rel.type === 'author' && rel.attributes?.name)
            .map(rel => rel.attributes?.name ?? '');
        const artists = (manga.relationships ?? [])
            .filter(rel => rel.type === 'artist' && rel.attributes?.name)
            .map(rel => rel.attributes?.name ?? '');
        const tags = [
            App.createTag({ id: 'source:mangadex', label: 'MangaDex' }),
            ...(manga.attributes.tags ?? []).map(tag => App.createTag({
                id: `md:${tag.id}`,
                label: pickLocalized(tag.attributes.name) || 'Tag',
            })),
        ];
        const title = pickLocalized(manga.attributes.title) || 'Untitled';
        const altTitles = (manga.attributes.altTitles ?? [])
            .map(alt => pickLocalized(alt))
            .filter(Boolean);
        return App.createSourceManga({
            id: `mangadex:${id}`,
            mangaInfo: App.createMangaInfo({
                titles: [title, ...altTitles],
                image,
                status: mapStatus(manga.attributes.status),
                author: authors.join(', ') || 'Unknown',
                artist: artists.join(', ') || authors.join(', ') || 'Unknown',
                desc: pickLocalized(manga.attributes.description) || 'No description available.',
                tags: [App.createTagSection({ id: 'tags', label: 'Tags', tags })],
            }),
        });
    }
    async getMangaDexChapters(id) {
        const chapters = [];
        let offset = 0;
        const limit = 500;
        let total = 1;
        while (offset < total && offset < 2000) {
            const url = `${MANGADEX_API_URL}/manga/${id}/feed?limit=${limit}&offset=${offset}&translatedLanguage[]=en&order[chapter]=desc&includes[]=scanlation_group&contentRating[]=safe&contentRating[]=suggestive&contentRating[]=erotica&contentRating[]=pornographic`;
            const res = await this.fetchJson(url);
            const list = res.data ?? [];
            total = res.total ?? 0;
            for (const ch of list) {
                if (ch.attributes.externalUrl && (ch.attributes.pages ?? 0) === 0) {
                    continue;
                }
                const chapNum = Number.parseFloat(ch.attributes.chapter ?? '0');
                const volNum = Number.parseFloat(ch.attributes.volume ?? '0');
                const groupRel = ch.relationships?.find(rel => rel.type === 'scanlation_group');
                const dateStr = ch.attributes.readableAt ?? ch.attributes.publishAt;
                chapters.push(App.createChapter({
                    id: `mangadex:${ch.id}`,
                    chapNum: Number.isNaN(chapNum) ? 0 : chapNum,
                    volume: Number.isNaN(volNum) ? 0 : volNum,
                    name: ch.attributes.title ?? '',
                    group: groupRel?.attributes?.name ?? 'MangaDex',
                    time: dateStr ? new Date(dateStr) : new Date(),
                    langCode: ch.attributes.translatedLanguage ?? 'en',
                }));
            }
            if (list.length < limit)
                break;
            offset += list.length;
        }
        return chapters;
    }
    async getMangaDexChapterDetails(mangaId, chapterId, rawChapterId) {
        const res = await this.fetchJson(`${MANGADEX_API_URL}/at-home/server/${rawChapterId}`);
        const pages = (res.chapter.data ?? []).map(file => `${res.baseUrl}/data/${res.chapter.hash}/${file}`);
        return App.createChapterDetails({
            id: chapterId,
            mangaId,
            pages,
        });
    }
    // ==================== Guya & DankeFursLesen ====================
    async searchGuyaLike(baseUrl, sourceKey, sourceLabel, query) {
        const allSeries = await this.fetchJson(`${baseUrl}/api/get_all_series/`);
        const lowerQuery = query.trim().toLowerCase();
        const results = Object.entries(allSeries)
            .filter(([title, info]) => {
            if (!lowerQuery)
                return true;
            return title.toLowerCase().includes(lowerQuery) || info.slug.toLowerCase().includes(lowerQuery);
        })
            .map(([title, info]) => {
            const cover = info.cover
                ? (info.cover.startsWith('http') ? info.cover : `${baseUrl}${info.cover}`)
                : '';
            return App.createPartialSourceManga({
                mangaId: `${sourceKey}:${info.slug}`,
                image: cover,
                title,
                subtitle: sourceLabel,
            });
        });
        return App.createPagedResults({ results });
    }
    async getGuyaLikeDetails(baseUrl, sourceKey, sourceLabel, slug) {
        const data = await this.fetchJson(`${baseUrl}/api/series/${encodeURIComponent(slug)}/`);
        const cover = data.cover
            ? (data.cover.startsWith('http') ? data.cover : `${baseUrl}${data.cover}`)
            : '';
        return App.createSourceManga({
            id: `${sourceKey}:${slug}`,
            mangaInfo: App.createMangaInfo({
                titles: [data.title || slug],
                image: cover,
                status: 'Ongoing',
                author: data.author || 'Unknown',
                artist: data.artist || data.author || 'Unknown',
                desc: stripHtml(data.description ?? '') || 'No description available.',
                tags: [
                    App.createTagSection({
                        id: 'tags',
                        label: 'Source',
                        tags: [App.createTag({ id: `source:${sourceKey}`, label: sourceLabel })],
                    }),
                ],
            }),
        });
    }
    async getGuyaLikeChapters(baseUrl, sourceKey, slug) {
        const data = await this.fetchJson(`${baseUrl}/api/series/${encodeURIComponent(slug)}/`);
        const chapters = [];
        const groupMap = data.groups ?? {};
        for (const [chapKey, entry] of Object.entries(data.chapters ?? {})) {
            const chapNum = Number.parseFloat(chapKey);
            const volNum = Number.parseFloat(entry.volume ?? '0');
            const groupEntries = Object.keys(entry.groups ?? {});
            for (const groupId of groupEntries) {
                const timestamp = entry.release_date?.[groupId];
                chapters.push(App.createChapter({
                    id: `${sourceKey}:${slug}|${chapKey}|${groupId}`,
                    chapNum: Number.isNaN(chapNum) ? 0 : chapNum,
                    volume: Number.isNaN(volNum) ? 0 : volNum,
                    name: entry.title ?? '',
                    group: groupMap[groupId] ?? sourceKey,
                    time: timestamp ? new Date(timestamp * 1000) : new Date(),
                    langCode: 'en',
                }));
            }
        }
        chapters.sort((a, b) => b.chapNum - a.chapNum);
        return chapters;
    }
    async getGuyaLikeChapterDetails(baseUrl, mangaId, chapterId, rawId) {
        const [slug, chapKey, groupId] = rawId.split('|');
        if (!slug || !chapKey || !groupId) {
            throw new Error(`Invalid Guya/Danke chapter ID: ${chapterId}`);
        }
        const data = await this.fetchJson(`${baseUrl}/api/series/${encodeURIComponent(slug)}/`);
        const chapter = data.chapters?.[chapKey];
        if (!chapter) {
            throw new Error(`Chapter ${chapKey} not found for ${slug}`);
        }
        const files = chapter.groups?.[groupId] ?? [];
        const folder = chapter.folder ?? '';
        const pages = files.map(file => `${baseUrl}/media/manga/${data.slug}/chapters/${folder}/${groupId}/${file}`);
        return App.createChapterDetails({
            id: chapterId,
            mangaId,
            pages,
        });
    }
    // ==================== AssortedScans ====================
    async searchAssortedScans(query, page) {
        const params = [`page=${page}`];
        if (query) {
            params.push(`q=${encodeURIComponent(query)}`);
        }
        const data = await this.fetchJson(`${ASSORTEDSCANS_BASE_URL}/api/v2/series?${params.join('&')}`);
        const results = (data.results ?? []).map(item => App.createPartialSourceManga({
            mangaId: `assortedscans:${item.slug}`,
            image: item.cover ?? '',
            title: item.title,
            subtitle: 'AssortedScans',
        }));
        return App.createPagedResults({
            results,
            metadata: data.last === false ? { page: page + 1, source: 'assortedscans' } : undefined,
        });
    }
    async getAssortedScansDetails(slug) {
        const data = await this.fetchJson(`${ASSORTEDSCANS_BASE_URL}/api/v2/series/${encodeURIComponent(slug)}`);
        const tags = [
            App.createTag({ id: 'source:assortedscans', label: 'AssortedScans' }),
            ...(data.categories ?? []).map(cat => App.createTag({
                id: `as:${cat.toLowerCase()}`,
                label: cat,
            })),
        ];
        return App.createSourceManga({
            id: `assortedscans:${slug}`,
            mangaInfo: App.createMangaInfo({
                titles: [data.title || slug],
                image: data.cover ?? '',
                status: mapStatus(data.status),
                author: data.authors?.join(', ') || 'Unknown',
                artist: data.artists?.join(', ') || data.authors?.join(', ') || 'Unknown',
                desc: stripHtml(data.description ?? '') || 'No description available.',
                tags: [App.createTagSection({ id: 'tags', label: 'Tags', tags })],
            }),
        });
    }
    async getAssortedScansChapters(slug) {
        const data = await this.fetchJson(`${ASSORTEDSCANS_BASE_URL}/api/v2/series/${encodeURIComponent(slug)}/chapters`);
        const chapters = (data.results ?? []).map(ch => App.createChapter({
            id: `assortedscans:${ch.id}`,
            chapNum: ch.number ?? 0,
            volume: ch.volume ?? 0,
            name: ch.title ?? ch.full_title ?? '',
            group: ch.groups?.join(', ') || 'AssortedScans',
            time: ch.published ? new Date(ch.published) : new Date(),
            langCode: 'en',
        }));
        chapters.sort((a, b) => b.chapNum - a.chapNum);
        return chapters;
    }
    async getAssortedScansChapterDetails(mangaId, chapterId, rawChapterId) {
        const data = await this.fetchJson(`${ASSORTEDSCANS_BASE_URL}/api/v2/chapters/${encodeURIComponent(rawChapterId)}/pages`);
        const pages = (data.results ?? [])
            .sort((a, b) => a.number - b.number)
            .map(item => item.image);
        return App.createChapterDetails({
            id: chapterId,
            mangaId,
            pages,
        });
    }
    // ==================== MangaKatana ====================
    async fetchMangaKatanaLatest(page) {
        const url = page > 1
            ? `${MANGAKATANA_BASE_URL}/latest/page/${page}`
            : `${MANGAKATANA_BASE_URL}/latest`;
        const html = await this.fetchText(url);
        return this.parseMangaKatanaList(html, page);
    }
    async searchMangaKatana(query, page) {
        if (!query) {
            return this.fetchMangaKatanaLatest(page);
        }
        const url = page > 1
            ? `${MANGAKATANA_BASE_URL}/page/${page}?search=${encodeURIComponent(query)}&search_by=book_name`
            : `${MANGAKATANA_BASE_URL}/?search=${encodeURIComponent(query)}&search_by=book_name`;
        const html = await this.fetchText(url);
        return this.parseMangaKatanaList(html, page);
    }
    parseMangaKatanaList(html, page) {
        const $ = this.cheerio.load(html);
        const results = [];
        $('#book_list .item').each((_, el) => {
            const linkEl = $(el).find('h3.title a').first();
            const href = linkEl.attr('href') ?? $(el).find('.media a').first().attr('href') ?? '';
            const slug = extractMangaKatanaSlug(href);
            if (!slug)
                return;
            const title = linkEl.text().trim() || slug;
            const image = $(el).find('.media img').first().attr('src') ?? '';
            results.push(App.createPartialSourceManga({
                mangaId: `mangakatana:${slug}`,
                image,
                title,
                subtitle: 'MangaKatana',
            }));
        });
        // Handle direct redirect to single manga page on exact match
        if (results.length === 0) {
            const canonical = $('link[rel="canonical"]').attr('href') ?? $('meta[property="og:url"]').attr('content') ?? '';
            const slug = extractMangaKatanaSlug(canonical);
            if (slug) {
                const title = $('div.info h1.heading').first().text().trim() || slug;
                const image = $('div.cover img').first().attr('src') ?? '';
                results.push(App.createPartialSourceManga({
                    mangaId: `mangakatana:${slug}`,
                    image,
                    title,
                    subtitle: 'MangaKatana',
                }));
            }
        }
        const hasNext = $('a.next.page-numbers').length > 0;
        return App.createPagedResults({
            results,
            metadata: hasNext ? { page: page + 1, source: 'mangakatana' } : undefined,
        });
    }
    async getMangaKatanaDetails(slug) {
        const html = await this.fetchText(`${MANGAKATANA_BASE_URL}/manga/${slug}`);
        const $ = this.cheerio.load(html);
        const title = $('div.info h1.heading').first().text().trim() || slug;
        const image = $('div.cover img').first().attr('src') ?? '';
        const desc = $('div.summary p').first().text().trim() || 'No description available.';
        const authors = $('div.info .author').map((_, el) => $(el).text().trim()).get().filter(Boolean);
        const statusText = $('div.info .status').first().text().trim();
        const genres = $('div.info .genres a').map((_, el) => $(el).text().trim()).get().filter(Boolean);
        const tags = [
            App.createTag({ id: 'source:mangakatana', label: 'MangaKatana' }),
            ...genres.map(genre => App.createTag({
                id: `mk:${genre.toLowerCase()}`,
                label: genre,
            })),
        ];
        return App.createSourceManga({
            id: `mangakatana:${slug}`,
            mangaInfo: App.createMangaInfo({
                titles: [title],
                image,
                status: mapStatus(statusText),
                author: authors.join(', ') || 'Unknown',
                artist: authors.join(', ') || 'Unknown',
                desc,
                tags: [App.createTagSection({ id: 'tags', label: 'Genres', tags })],
            }),
        });
    }
    async getMangaKatanaChapters(slug) {
        const html = await this.fetchText(`${MANGAKATANA_BASE_URL}/manga/${slug}`);
        const $ = this.cheerio.load(html);
        const chapters = [];
        $('div.chapters table tbody tr').each((_, el) => {
            const linkEl = $(el).find('div.chapter a').first();
            const href = linkEl.attr('href') ?? '';
            if (!href)
                return;
            const rawName = linkEl.text().trim();
            const chapPathMatch = /\/manga\/[^/]+\/(.+)$/i.exec(href);
            const chapPath = chapPathMatch?.[1] ?? href;
            const dateText = $(el).find('div.update_time').first().text().trim();
            const parsedDate = dateText ? new Date(dateText) : new Date();
            chapters.push(App.createChapter({
                id: `mangakatana:${slug}|${chapPath}`,
                chapNum: extractMangaKatanaChapterNumber(rawName, href),
                name: rawName,
                group: 'MangaKatana',
                time: Number.isNaN(parsedDate.getTime()) ? new Date() : parsedDate,
                langCode: 'en',
            }));
        });
        return chapters;
    }
    async getMangaKatanaChapterDetails(mangaId, chapterId, rawId) {
        const [slug, chapPath] = rawId.split('|');
        if (!slug || !chapPath) {
            throw new Error(`Invalid MangaKatana chapter ID: ${chapterId}`);
        }
        const html = await this.fetchText(`${MANGAKATANA_BASE_URL}/manga/${slug}/${chapPath}`);
        const arrayMatch = /var\s+thzq\s*=\s*\[([^\]]+)\]/i.exec(html);
        const pages = [];
        if (arrayMatch?.[1]) {
            const urlMatches = arrayMatch[1].matchAll(/'([^']+)'|"([^"]+)"/g);
            for (const match of urlMatches) {
                const url = match[1] ?? match[2];
                if (url)
                    pages.push(url);
            }
        }
        return App.createChapterDetails({
            id: chapterId,
            mangaId,
            pages,
        });
    }
}
exports.Cubari = Cubari;

},{"@paperback/types":61}]},{},[62])(62)
});
