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
exports.Pixiv = exports.PixivInterceptor = exports.PixivInfo = void 0;
const types_1 = require("@paperback/types");
const SERVER_URL = 'https://image.chiraitori.io.vn';
const MAX_FILTER_SCAN_PAGES = 3;
const HOME_RANKING_SECTIONS = [
    { id: 'daily', title: 'Daily Ranking' },
    { id: 'weekly', title: 'Weekly Ranking' },
    { id: 'monthly', title: 'Monthly Ranking' },
    { id: 'original', title: 'Original Works' },
    { id: 'daily_r18', title: 'Daily R18' },
    { id: 'weekly_r18', title: 'Weekly R18' },
];
const RANKING_MODE_TAGS = [
    { id: 'mode:daily', label: 'Daily Ranking' },
    { id: 'mode:weekly', label: 'Weekly Ranking' },
    { id: 'mode:monthly', label: 'Monthly Ranking' },
    { id: 'mode:rookie', label: 'Rookie Ranking' },
    { id: 'mode:original', label: 'Original Ranking' },
    { id: 'mode:male', label: 'Popular with Male' },
    { id: 'mode:female', label: 'Popular with Female' },
    { id: 'mode:daily_r18', label: 'Daily R18' },
    { id: 'mode:weekly_r18', label: 'Weekly R18' },
    { id: 'mode:daily_ai', label: 'Daily AI' },
];
const FILTER_TAGS = [
    { id: 'filter:manga_only', label: 'Multi-page / Manga Only' },
    { id: 'filter:safe', label: 'All Ages (Safe)' },
    { id: 'filter:r18', label: 'R-18 Only' },
];
const POPULAR_SEARCH_TAGS = [
    { id: '漫画', label: 'Manga (漫画)' },
    { id: 'オリジナル', label: 'Original (オリジナル)' },
    { id: 'R-18', label: 'R-18' },
    { id: '百合', label: 'Yuri (百合)' },
    { id: '4コマ', label: '4-Koma (4コマ)' },
    { id: '創作', label: 'Original Creation (創作)' },
    { id: '女の子', label: 'Girl (女の子)' },
    { id: '1000users入り', label: '1000+ Bookmarks' },
    { id: '10000users入り', label: '10000+ Bookmarks' },
];
const formatPageText = (pageCount) => {
    return `${pageCount} page${pageCount === 1 ? '' : 's'}`;
};
const encodeSearchKeyword = (keyword) => {
    return encodeURIComponent(keyword.trim().replace(/\s+/g, '%20'));
};
const parseArtworkId = (input) => {
    const trimmed = input.trim();
    if (!trimmed)
        return undefined;
    const urlMatch = /(?:artworks\/|[?&]illust_id=)(\d+)/i.exec(trimmed);
    if (urlMatch?.[1])
        return urlMatch[1];
    if (/^\d{5,}$/.test(trimmed))
        return trimmed;
    return undefined;
};
const cleanDescription = (rawHtml) => {
    if (!rawHtml)
        return '';
    return rawHtml
        .replace(/<br\s*\/?>/gi, '\n')
        .replace(/<[^>]+>/g, '')
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, '\'')
        .replace(/\n{3,}/g, '\n\n')
        .trim();
};
exports.PixivInfo = {
    version: '1.0.4',
    name: 'Pixiv',
    icon: 'icon.png',
    author: 'image-api',
    authorWebsite: 'https://github.com/image-api',
    description: 'Browse and read manga/illustrations from Pixiv via image-api proxy',
    contentRating: types_1.ContentRating.ADULT,
    websiteBaseURL: 'https://www.pixiv.net',
    sourceTags: [
        {
            text: '18+',
            type: types_1.BadgeColor.YELLOW
        },
    ],
    intents: types_1.SourceIntents.MANGA_CHAPTERS | types_1.SourceIntents.HOMEPAGE_SECTIONS
};
class PixivInterceptor {
    async interceptResponse(response) {
        return response;
    }
    async interceptRequest(request) {
        return request;
    }
}
exports.PixivInterceptor = PixivInterceptor;
class Pixiv extends types_1.Source {
    constructor() {
        super(...arguments);
        this.requestManager = App.createRequestManager({
            requestsPerSecond: 8,
            requestTimeout: 45000,
            interceptor: new PixivInterceptor()
        });
        this.illustCache = new Map();
    }
    getMangaShareUrl(mangaId) {
        return `https://www.pixiv.net/artworks/${mangaId}`;
    }
    getServerUrl() {
        return SERVER_URL;
    }
    async supportsTagExclusion() {
        return true;
    }
    async supportsSearchOperators() {
        return true;
    }
    async getSearchTags() {
        return [
            App.createTagSection({
                id: 'modes',
                label: 'Rankings & Browse',
                tags: RANKING_MODE_TAGS.map(mode => App.createTag({
                    id: mode.id,
                    label: mode.label,
                })),
            }),
            App.createTagSection({
                id: 'filters',
                label: 'Filters',
                tags: FILTER_TAGS.map(filter => App.createTag({
                    id: filter.id,
                    label: filter.label,
                })),
            }),
            App.createTagSection({
                id: 'popular_tags',
                label: 'Popular Tags',
                tags: POPULAR_SEARCH_TAGS.map(tag => App.createTag({
                    id: tag.id,
                    label: tag.label,
                })),
            }),
        ];
    }
    async getTags() {
        return this.getSearchTags();
    }
    async fetchJson(url) {
        const request = App.createRequest({
            url,
            method: 'GET'
        });
        const response = await this.requestManager.schedule(request, 1);
        if (response.status >= 400) {
            throw new Error(`Pixiv proxy returned HTTP ${response.status} for ${url}`);
        }
        const payload = JSON.parse(response.data ?? '{}');
        if (payload.error) {
            throw new Error(payload.message || 'Pixiv proxy returned an error');
        }
        if (payload.data === undefined) {
            throw new Error('Pixiv proxy returned empty data');
        }
        return payload.data;
    }
    async fetchIllust(mangaId) {
        const cached = this.illustCache.get(mangaId);
        if (cached && Date.now() - cached.timestamp < 5 * 60 * 1000) {
            return cached.data;
        }
        const serverUrl = this.getServerUrl();
        const illust = await this.fetchJson(`${serverUrl}/api/illust/${mangaId}`);
        this.illustCache.set(mangaId, { data: illust, timestamp: Date.now() });
        return illust;
    }
    mapRankingItems(contents, mangaOnly) {
        const serverUrl = this.getServerUrl();
        const items = [];
        for (const item of contents) {
            const pageCount = Number.parseInt(String(item.illust_page_count ?? 1), 10) || 1;
            const isManga = pageCount > 1 || String(item.illust_type ?? '') === '1';
            if (mangaOnly && !isManga)
                continue;
            const pageText = formatPageText(pageCount);
            items.push(App.createPartialSourceManga({
                mangaId: String(item.illust_id),
                title: item.title,
                image: `${serverUrl}/api/image/?url=${encodeURIComponent(item.url)}`,
                subtitle: [pageText, item.user_name].filter(Boolean).join(' • ')
            }));
        }
        return items;
    }
    async getHomePageSections(sectionCallback) {
        const serverUrl = this.getServerUrl();
        const sections = HOME_RANKING_SECTIONS.map(definition => App.createHomeSection({
            id: definition.id,
            title: definition.title,
            containsMoreItems: true,
            type: types_1.HomeSectionType.singleRowNormal
        }));
        sections.forEach(sectionCallback);
        await Promise.all(sections.map(async (section) => {
            try {
                const data = await this.fetchJson(`${serverUrl}/api/ranking?mode=${encodeURIComponent(section.id)}`);
                section.items = this.mapRankingItems(data.contents ?? [], true);
                sectionCallback(section);
            }
            catch (error) {
                console.log(`Error loading section ${section.id}: ${error}`);
            }
        }));
    }
    async getViewMoreItems(homepageSectionId, metadata) {
        const serverUrl = this.getServerUrl();
        const page = metadata?.page ?? 1;
        const data = await this.fetchJson(`${serverUrl}/api/ranking?mode=${encodeURIComponent(homepageSectionId)}&page=${page}`);
        const contents = data.contents ?? [];
        const items = this.mapRankingItems(contents, true);
        return App.createPagedResults({
            results: items,
            metadata: contents.length > 0 ? { page: page + 1 } : undefined
        });
    }
    async getMangaDetails(mangaId) {
        const serverUrl = this.getServerUrl();
        const illust = await this.fetchIllust(mangaId);
        const tagsArray = illust.tags?.tags ?? [];
        const tags = tagsArray.map(tag => App.createTag({
            id: tag.tag,
            label: tag.tag
        }));
        const coverUrl = illust.urls?.regular || illust.urls?.small || illust.urls?.original || illust.urls?.thumb || '';
        const pageCount = Number.parseInt(String(illust.pageCount ?? 1), 10) || 1;
        const pageText = formatPageText(pageCount);
        const headerInfo = [pageText, illust.userName ? `By ${illust.userName}` : ''].filter(Boolean).join(' • ');
        const cleanedDesc = cleanDescription(illust.description);
        const desc = [headerInfo, cleanedDesc].filter(Boolean).join('\n\n') || 'No description';
        return App.createSourceManga({
            id: mangaId,
            mangaInfo: App.createMangaInfo({
                titles: [illust.title || `Pixiv #${mangaId}`],
                image: `${serverUrl}/api/image/?url=${encodeURIComponent(coverUrl)}`,
                author: illust.userName,
                artist: illust.userName,
                desc,
                status: 'Completed',
                hentai: Number(illust.xRestrict ?? 0) > 0,
                tags: [App.createTagSection({
                        id: 'tags',
                        label: 'Tags',
                        tags
                    })]
            })
        });
    }
    async getChapters(mangaId) {
        let pageCount = 0;
        let time;
        let title = 'Full Work';
        try {
            const illust = await this.fetchIllust(mangaId);
            pageCount = Number.parseInt(String(illust.pageCount ?? 0), 10) || 0;
            if (illust.createDate) {
                const parsed = new Date(illust.createDate);
                if (!Number.isNaN(parsed.getTime())) {
                    time = parsed;
                }
            }
            if (illust.title) {
                title = illust.title;
            }
        }
        catch {
            // fallback gracefully
        }
        const pageText = pageCount > 0 ? formatPageText(pageCount) : '';
        return [
            App.createChapter({
                id: mangaId,
                name: pageText ? `${title} [${pageText}]` : title,
                group: pageText || undefined,
                chapNum: 1,
                langCode: 'jp',
                time
            })
        ];
    }
    async getChapterDetails(mangaId, chapterId) {
        const serverUrl = this.getServerUrl();
        const data = await this.fetchJson(`${serverUrl}/api/illust/${chapterId}?pages=true`);
        const pagesList = Array.isArray(data) ? data : (data?.urls ? [data.urls] : []);
        const pages = [];
        for (const page of pagesList) {
            const imageUrl = page.regular || page.small || page.original || page.thumb || '';
            if (imageUrl) {
                pages.push(`${serverUrl}/api/image/?url=${encodeURIComponent(imageUrl)}`);
            }
        }
        return App.createChapterDetails({
            id: chapterId,
            mangaId,
            pages
        });
    }
    async getSearchResults(query, metadata) {
        const serverUrl = this.getServerUrl();
        let page = metadata?.page ?? 1;
        const includedTags = query.includedTags ?? [];
        const excludedTags = query.excludedTags ?? [];
        let rankingMode = '';
        let mangaOnly = false;
        let safetyFilter;
        const searchTerms = [];
        const rawTitle = query.title?.trim() ?? '';
        if (page === 1 && rawTitle) {
            const directArtworkId = parseArtworkId(rawTitle);
            if (directArtworkId) {
                try {
                    const illust = await this.fetchIllust(directArtworkId);
                    const coverUrl = illust.urls?.regular || illust.urls?.small || illust.urls?.original || illust.urls?.thumb || '';
                    const pageCount = Number.parseInt(String(illust.pageCount ?? 1), 10) || 1;
                    return App.createPagedResults({
                        results: [App.createPartialSourceManga({
                                mangaId: String(illust.id ?? directArtworkId),
                                title: illust.title || `Pixiv #${directArtworkId}`,
                                image: `${serverUrl}/api/image/?url=${encodeURIComponent(coverUrl)}`,
                                subtitle: [formatPageText(pageCount), illust.userName].filter(Boolean).join(' • ')
                            })],
                    });
                }
                catch {
                    // If direct ID lookup fails, fall through to keyword search
                }
            }
        }
        if (rawTitle) {
            searchTerms.push(rawTitle);
        }
        for (const tag of includedTags) {
            if (tag.id.startsWith('mode:')) {
                rankingMode = tag.id.slice('mode:'.length);
            }
            else if (tag.id === 'filter:manga_only') {
                mangaOnly = true;
            }
            else if (tag.id === 'filter:safe') {
                safetyFilter = 'safe';
            }
            else if (tag.id === 'filter:r18') {
                safetyFilter = 'r18';
            }
            else if (tag.id.trim()) {
                searchTerms.push(tag.id.trim());
            }
        }
        for (const tag of excludedTags) {
            if (tag.id === 'filter:r18') {
                safetyFilter = 'safe';
            }
            else if (tag.id === 'filter:safe') {
                safetyFilter = 'r18';
            }
            else if (!tag.id.startsWith('mode:') && !tag.id.startsWith('filter:') && tag.id.trim()) {
                searchTerms.push(`-${tag.id.trim()}`);
            }
        }
        if (safetyFilter === 'r18' && searchTerms.length > 0 && !searchTerms.some(term => term.toUpperCase() === 'R-18')) {
            searchTerms.push('R-18');
        }
        const searchKeyword = searchTerms.join(' ').trim();
        // If no keyword/tags are provided, or a ranking mode is selected without a keyword,
        // browse the corresponding Pixiv ranking so the finder always shows results.
        if (!searchKeyword) {
            const mode = rankingMode || (safetyFilter === 'r18' ? 'daily_r18' : 'daily');
            const data = await this.fetchJson(`${serverUrl}/api/ranking?mode=${encodeURIComponent(mode)}&page=${page}`);
            const contents = data.contents ?? [];
            const items = this.mapRankingItems(contents, mangaOnly);
            return App.createPagedResults({
                results: items,
                metadata: contents.length > 0 ? { page: page + 1 } : undefined
            });
        }
        const items = [];
        let hasMore = false;
        const encodedKeyword = encodeSearchKeyword(searchKeyword);
        for (let attempt = 0; attempt < MAX_FILTER_SCAN_PAGES; attempt++) {
            const data = await this.fetchJson(`${serverUrl}/api/search?keyword=${encodedKeyword}&page=${page}`);
            const rawIllusts = data.illusts ?? [];
            const total = typeof data.total === 'number' ? data.total : undefined;
            hasMore = rawIllusts.length > 0 && (total === undefined || total <= 0 || page * 60 < total);
            for (const item of rawIllusts) {
                const pageCount = Number.parseInt(String(item.pageCount ?? 1), 10) || 1;
                const isManga = pageCount > 1 || String(item.illustType ?? '') === '1';
                if (mangaOnly && !isManga)
                    continue;
                const isR18 = Number(item.xRestrict ?? 0) > 0
                    || (item.tags ?? []).some(tag => tag.toUpperCase() === 'R-18');
                if (safetyFilter === 'safe' && isR18)
                    continue;
                if (safetyFilter === 'r18' && !isR18)
                    continue;
                const pageText = formatPageText(pageCount);
                items.push(App.createPartialSourceManga({
                    mangaId: String(item.id),
                    title: item.title,
                    image: `${serverUrl}/api/image/?url=${encodeURIComponent(item.url || '')}`,
                    subtitle: [pageText, item.userName].filter(Boolean).join(' • ')
                }));
            }
            if (items.length > 0 || !hasMore) {
                break;
            }
            page += 1;
        }
        return App.createPagedResults({
            results: items,
            metadata: hasMore ? { page: page + 1 } : undefined
        });
    }
}
exports.Pixiv = Pixiv;

},{"@paperback/types":61}]},{},[62])(62)
});
