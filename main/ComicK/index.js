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
exports.ComicK = exports.ComicKInfo = void 0;
const types_1 = require("@paperback/types");
const COMICK_BASE_URL = 'https://comick.dev';
const COMICK_API_URL = 'https://api.comick.dev';
const COMICK_IMG_URL = 'https://meo.comick.pictures';
const KEY_LANGUAGES = 'comick_languages';
const DEFAULT_USER_AGENT = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const LANGUAGE_LABELS = {
    all: 'All Languages',
    en: 'English',
    vi: 'Tiếng Việt (Vietnamese)',
    ja: '日本語 (Japanese)',
    ko: '한국어 (Korean)',
    zh: '中文 (Chinese Simplified)',
    'zh-hk': '繁體中文 (Chinese Traditional)',
    es: 'Español (Spanish)',
    'es-419': 'Español (Latin America)',
    'pt-br': 'Português (Brazil)',
    fr: 'Français (French)',
    de: 'Deutsch (German)',
    id: 'Bahasa Indonesia',
    th: 'ไทย (Thai)',
    ru: 'Русский (Russian)',
    it: 'Italiano (Italian)',
    pl: 'Polski (Polish)',
    tr: 'Türkçe (Turkish)',
    ar: 'العربية (Arabic)',
};
const LANGUAGE_OPTIONS = Object.keys(LANGUAGE_LABELS);
const HOME_SECTIONS = [
    { id: 'popular', title: 'Popular', sort: 'follow' },
    { id: 'latest', title: 'Latest Updates', sort: 'uploaded' },
    { id: 'top_rated', title: 'Top Rated', sort: 'rating' },
    { id: 'new_comics', title: 'New Comics', sort: 'created_at' },
];
const TYPE_TAGS = [
    { id: 'type:manga', label: 'Manga (JP)', value: 'jp' },
    { id: 'type:manhwa', label: 'Manhwa (KR)', value: 'kr' },
    { id: 'type:manhua', label: 'Manhua (CN)', value: 'cn' },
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
const mapStatus = (status) => {
    if (status === 2)
        return 'Completed';
    if (status === 3)
        return 'Cancelled';
    if (status === 4)
        return 'Hiatus';
    return 'Ongoing';
};
class ComicKInterceptor {
    async interceptRequest(request) {
        request.headers = {
            ...request.headers,
            Accept: 'application/json, text/plain, */*',
            Referer: `${COMICK_BASE_URL}/`,
            'User-Agent': DEFAULT_USER_AGENT,
        };
        return request;
    }
    async interceptResponse(response) {
        return response;
    }
}
exports.ComicKInfo = {
    version: '1.0.1',
    name: 'ComicK',
    icon: 'icon.png',
    author: 'chiraitori',
    authorWebsite: 'https://github.com/chiraitori/paperback-extensions',
    description: 'Read manga, manhwa, and manhua from comick.dev.',
    contentRating: types_1.ContentRating.MATURE,
    websiteBaseURL: COMICK_BASE_URL,
    sourceTags: [
        { text: 'Manga', type: types_1.BadgeColor.BLUE },
        { text: 'Manhwa', type: types_1.BadgeColor.GREEN },
    ],
    intents: types_1.SourceIntents.MANGA_CHAPTERS
        | types_1.SourceIntents.HOMEPAGE_SECTIONS
        | types_1.SourceIntents.CLOUDFLARE_BYPASS_REQUIRED
        | types_1.SourceIntents.SETTINGS_UI,
};
class ComicK extends types_1.Source {
    constructor() {
        super(...arguments);
        this.stateManager = App.createSourceStateManager();
        this.requestManager = App.createRequestManager({
            requestsPerSecond: 6,
            requestTimeout: 30000,
            interceptor: new ComicKInterceptor(),
        });
    }
    async getSourceMenu() {
        return App.createDUISection({
            id: 'comick_settings',
            header: 'ComicK Settings',
            footer: 'Choose which chapter languages to display. Select "All Languages" to show all.',
            isHidden: false,
            rows: async () => [
                App.createDUISelect({
                    id: KEY_LANGUAGES,
                    label: 'Chapter Languages',
                    options: LANGUAGE_OPTIONS,
                    allowsMultiselect: true,
                    value: App.createDUIBinding({
                        get: async () => await this.getSelectedLanguages(),
                        set: async (newValue) => {
                            const selected = Array.isArray(newValue)
                                ? newValue.map(item => String(item)).filter(Boolean)
                                : [];
                            await this.stateManager.store(KEY_LANGUAGES, selected.length > 0 ? selected : ['en']);
                        },
                    }),
                    labelResolver: async (option) => LANGUAGE_LABELS[option] ?? option,
                }),
            ],
        });
    }
    async getCloudflareBypassRequestAsync() {
        return App.createRequest({
            url: COMICK_BASE_URL,
            method: 'GET',
        });
    }
    getMangaShareUrl(mangaId) {
        const slug = mangaId.split('|')[0] ?? mangaId;
        return `${COMICK_BASE_URL}/comic/${slug}`;
    }
    async getSearchTags() {
        return [
            App.createTagSection({
                id: 'types',
                label: 'Origin',
                tags: TYPE_TAGS.map(item => App.createTag({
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
            containsMoreItems: true,
        }));
        sections.forEach(sectionCallback);
        await Promise.all(sections.map(async (section, index) => {
            const def = HOME_SECTIONS[index];
            if (!def)
                return;
            try {
                const page = await this.fetchSearchPage('', def.sort, [], 1);
                section.items = page.results;
                sectionCallback(section);
            }
            catch (error) {
                console.log(`[ComicK] Failed to load section ${section.id}: ${error}`);
            }
        }));
    }
    async getViewMoreItems(homepageSectionId, metadata) {
        const def = HOME_SECTIONS.find(item => item.id === homepageSectionId);
        if (!def)
            return App.createPagedResults({ results: [] });
        return this.fetchSearchPage('', def.sort, [], metadata?.page ?? 1);
    }
    async getSearchResults(query, metadata) {
        const searchTitle = query.title?.trim() ?? '';
        const countries = (query.includedTags ?? [])
            .map(tag => TYPE_TAGS.find(t => t.id === tag.id)?.value)
            .filter((val) => Boolean(val));
        return this.fetchSearchPage(searchTitle, searchTitle ? '' : 'follow', countries, metadata?.page ?? 1);
    }
    async getMangaDetails(mangaId) {
        const slug = mangaId.split('|')[0] ?? mangaId;
        const data = await this.fetchJson(`${COMICK_API_URL}/comic/${encodeURIComponent(slug)}?tachiyomi=true`);
        const comic = data.comic;
        const b2key = comic.md_covers?.[0]?.b2key;
        const image = b2key ? `${COMICK_IMG_URL}/${b2key}` : '';
        const authors = (data.authors ?? []).map(a => a.name ?? '').filter(Boolean);
        const artists = (data.artists ?? []).map(a => a.name ?? '').filter(Boolean);
        const altTitles = (comic.md_titles ?? []).map(t => t.title ?? '').filter(Boolean);
        const tags = (comic.md_comic_md_genres ?? [])
            .map(g => g.md_genres)
            .filter((g) => Boolean(g?.name))
            .map(g => App.createTag({
            id: g.slug ?? g.name.toLowerCase(),
            label: g.name,
        }));
        return App.createSourceManga({
            id: `${comic.slug}|${comic.hid}`,
            mangaInfo: App.createMangaInfo({
                titles: [comic.title || slug, ...altTitles],
                image,
                status: mapStatus(comic.status),
                author: authors.join(', ') || 'Unknown',
                artist: artists.join(', ') || authors.join(', ') || 'Unknown',
                desc: stripHtml(comic.desc ?? '') || 'No description available.',
                tags: tags.length > 0 ? [App.createTagSection({ id: 'genres', label: 'Genres', tags })] : [],
            }),
        });
    }
    async getChapters(mangaId) {
        const [slug, existingHid] = mangaId.split('|');
        let hid = existingHid;
        if (!hid && slug) {
            const detail = await this.fetchJson(`${COMICK_API_URL}/comic/${encodeURIComponent(slug)}?tachiyomi=true`);
            hid = detail.comic.hid;
        }
        if (!hid) {
            throw new Error(`Missing ComicK hid for ${mangaId}`);
        }
        const selectedLangs = await this.getSelectedLanguages();
        const langParam = selectedLangs.includes('all') || selectedLangs.length === 0
            ? ''
            : `&lang=${encodeURIComponent(selectedLangs.join(','))}`;
        const chapters = [];
        let page = 1;
        const limit = 100;
        let total = 1;
        while (chapters.length < total && page <= 20) {
            const res = await this.fetchJson(`${COMICK_API_URL}/comic/${encodeURIComponent(hid)}/chapters?limit=${limit}&page=${page}${langParam}`);
            const list = res.chapters ?? [];
            total = res.total ?? 0;
            if (list.length === 0)
                break;
            for (const ch of list) {
                const chapNum = Number.parseFloat(ch.chap ?? '0');
                const volNum = Number.parseFloat(ch.vol ?? '0');
                chapters.push(App.createChapter({
                    id: ch.hid,
                    chapNum: Number.isNaN(chapNum) ? 0 : chapNum,
                    volume: Number.isNaN(volNum) ? 0 : volNum,
                    name: ch.title ?? '',
                    group: ch.group_name?.join(', ') || 'ComicK',
                    time: ch.created_at ? new Date(ch.created_at) : new Date(),
                    langCode: ch.lang ?? 'en',
                }));
            }
            if (list.length < limit)
                break;
            page += 1;
        }
        return chapters;
    }
    async getChapterDetails(mangaId, chapterId) {
        const res = await this.fetchJson(`${COMICK_API_URL}/chapter/${encodeURIComponent(chapterId)}?tachiyomi=true`);
        const rawImages = [
            ...(res.chapter?.images ?? []),
            ...(res.chapter?.md_images ?? []),
            ...(res.images ?? []),
            ...(res.md_images ?? []),
        ];
        const pages = [];
        for (const img of rawImages) {
            if (img.url) {
                pages.push(img.url);
            }
            else if (img.b2key) {
                pages.push(`${COMICK_IMG_URL}/${img.b2key}`);
            }
        }
        return App.createChapterDetails({
            id: chapterId,
            mangaId,
            pages,
        });
    }
    async getSelectedLanguages() {
        const stored = await this.stateManager.retrieve(KEY_LANGUAGES);
        if (Array.isArray(stored) && stored.length > 0) {
            return stored.map(item => String(item)).filter(Boolean);
        }
        return ['en'];
    }
    async fetchJson(url) {
        const request = App.createRequest({
            url,
            method: 'GET',
        });
        const response = await this.requestManager.schedule(request, 1);
        if (response.status >= 400) {
            throw new Error(`HTTP ${response.status} for ${url}`);
        }
        return JSON.parse(response.data ?? '');
    }
    async fetchSearchPage(query, sort, countries, page) {
        const limit = 20;
        const params = [
            `limit=${limit}`,
            `page=${page}`,
            'tachiyomi=true',
        ];
        if (query) {
            params.push(`q=${encodeURIComponent(query)}`);
        }
        if (sort) {
            params.push(`sort=${encodeURIComponent(sort)}`);
        }
        for (const country of countries) {
            params.push(`country=${encodeURIComponent(country)}`);
        }
        const list = await this.fetchJson(`${COMICK_API_URL}/v1.0/search?${params.join('&')}`);
        const results = (list ?? []).map((item) => {
            const b2key = item.md_covers?.[0]?.b2key;
            const image = item.cover_url || (b2key ? `${COMICK_IMG_URL}/${b2key}` : '');
            return App.createPartialSourceManga({
                mangaId: `${item.slug}|${item.hid}`,
                image,
                title: item.title || item.slug,
                subtitle: item.last_chapter ? `Ch. ${item.last_chapter}` : undefined,
            });
        });
        return App.createPagedResults({
            results,
            metadata: results.length === limit ? { page: page + 1 } : undefined,
        });
    }
}
exports.ComicK = ComicK;

},{"@paperback/types":61}]},{},[62])(62)
});
