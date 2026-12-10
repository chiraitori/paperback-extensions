import {
    BadgeColor,
    Chapter,
    ChapterDetails,
    ContentRating,
    DUISection,
    HomeSection,
    HomeSectionType,
    PagedResults,
    PartialSourceManga,
    Request,
    Response,
    SearchRequest,
    Source,
    SourceInfo,
    SourceIntents,
    SourceInterceptor,
    SourceManga,
    Tag,
    TagSection,
} from '@paperback/types'

const COMICK_BASE_URL = 'https://comick.dev'
const COMICK_API_URL = 'https://api.comick.dev'
const COMICK_IMG_URL = 'https://meo.comick.pictures'
const KEY_LANGUAGES = 'comick_languages'

const DEFAULT_USER_AGENT =
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'

const LANGUAGE_LABELS: Record<string, string> = {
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
}

const LANGUAGE_OPTIONS = Object.keys(LANGUAGE_LABELS)

const HOME_SECTIONS: Array<{ id: string, title: string, sort: string }> = [
    { id: 'popular', title: 'Popular', sort: 'follow' },
    { id: 'latest', title: 'Latest Updates', sort: 'uploaded' },
    { id: 'top_rated', title: 'Top Rated', sort: 'rating' },
    { id: 'new_comics', title: 'New Comics', sort: 'created_at' },
]

const TYPE_TAGS: Array<{ id: string, label: string, value: string }> = [
    { id: 'type:manga', label: 'Manga (JP)', value: 'jp' },
    { id: 'type:manhwa', label: 'Manhwa (KR)', value: 'kr' },
    { id: 'type:manhua', label: 'Manhua (CN)', value: 'cn' },
]

interface SearchMetadata {
    page?: number
}

interface ComicKCover {
    b2key?: string
}

interface ComicKSearchItem {
    hid: string
    slug: string
    title: string
    cover_url?: string
    md_covers?: ComicKCover[]
    last_chapter?: number
}

interface ComicKDetailResponse {
    comic: {
        hid: string
        slug: string
        title: string
        desc?: string
        status?: number
        md_covers?: ComicKCover[]
        md_titles?: Array<{ title?: string }>
        md_comic_md_genres?: Array<{
            md_genres?: {
                name?: string
                slug?: string
            }
        }>
    }
    authors?: Array<{ name?: string }>
    artists?: Array<{ name?: string }>
}

interface ComicKChapterItem {
    hid: string
    chap?: string | null
    vol?: string | null
    title?: string | null
    group_name?: string[]
    created_at?: string
    lang?: string
}

interface ComicKChaptersResponse {
    chapters?: ComicKChapterItem[]
    total?: number
}

interface ComicKImageItem {
    url?: string
    b2key?: string
}

interface ComicKChapterDetailResponse {
    chapter?: {
        images?: ComicKImageItem[]
        md_images?: ComicKImageItem[]
    }
    images?: ComicKImageItem[]
    md_images?: ComicKImageItem[]
}

const stripHtml = (value: string): string => {
    return value
        .replace(/<br\s*\/?>/gi, '\n')
        .replace(/<[^>]+>/g, '')
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, '\'')
        .trim()
}

const mapStatus = (status: number | undefined): string => {
    if (status === 2) return 'Completed'
    if (status === 3) return 'Cancelled'
    if (status === 4) return 'Hiatus'
    return 'Ongoing'
}

class ComicKInterceptor implements SourceInterceptor {
    async interceptRequest(request: Request): Promise<Request> {
        request.headers = {
            ...request.headers,
            Accept: 'application/json, text/plain, */*',
            Referer: `${COMICK_BASE_URL}/`,
            'User-Agent': DEFAULT_USER_AGENT,
        }
        return request
    }

    async interceptResponse(response: Response): Promise<Response> {
        return response
    }
}

export const ComicKInfo: SourceInfo = {
    version: '1.0.1',
    name: 'ComicK',
    icon: 'icon.png',
    author: 'chiraitori',
    authorWebsite: 'https://github.com/chiraitori/paperback-extensions',
    description: 'Read manga, manhwa, and manhua from comick.dev.',
    contentRating: ContentRating.MATURE,
    websiteBaseURL: COMICK_BASE_URL,
    sourceTags: [
        { text: 'Manga', type: BadgeColor.BLUE },
        { text: 'Manhwa', type: BadgeColor.GREEN },
    ],
    intents: SourceIntents.MANGA_CHAPTERS
        | SourceIntents.HOMEPAGE_SECTIONS
        | SourceIntents.CLOUDFLARE_BYPASS_REQUIRED
        | SourceIntents.SETTINGS_UI,
}

export class ComicK extends Source {
    stateManager = App.createSourceStateManager()

    override readonly requestManager = App.createRequestManager({
        requestsPerSecond: 6,
        requestTimeout: 30000,
        interceptor: new ComicKInterceptor(),
    })

    override async getSourceMenu(): Promise<DUISection> {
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
                                : []
                            await this.stateManager.store(KEY_LANGUAGES, selected.length > 0 ? selected : ['en'])
                        },
                    }),
                    labelResolver: async (option) => LANGUAGE_LABELS[option] ?? option,
                }),
            ],
        })
    }

    override async getCloudflareBypassRequestAsync(): Promise<Request> {
        return App.createRequest({
            url: COMICK_BASE_URL,
            method: 'GET',
        })
    }

    override getMangaShareUrl(mangaId: string): string {
        const slug = mangaId.split('|')[0] ?? mangaId
        return `${COMICK_BASE_URL}/comic/${slug}`
    }

    override async getSearchTags(): Promise<TagSection[]> {
        return [
            App.createTagSection({
                id: 'types',
                label: 'Origin',
                tags: TYPE_TAGS.map(item => App.createTag({
                    id: item.id,
                    label: item.label,
                })),
            }),
        ]
    }

    override async getHomePageSections(sectionCallback: (section: HomeSection) => void): Promise<void> {
        const sections = HOME_SECTIONS.map(def => App.createHomeSection({
            id: def.id,
            title: def.title,
            type: HomeSectionType.singleRowNormal,
            containsMoreItems: true,
        }))

        sections.forEach(sectionCallback)

        await Promise.all(sections.map(async (section, index) => {
            const def = HOME_SECTIONS[index]
            if (!def) return

            try {
                const page = await this.fetchSearchPage('', def.sort, [], 1)
                section.items = page.results
                sectionCallback(section)
            } catch (error) {
                console.log(`[ComicK] Failed to load section ${section.id}: ${error}`)
            }
        }))
    }

    override async getViewMoreItems(homepageSectionId: string, metadata: SearchMetadata): Promise<PagedResults> {
        const def = HOME_SECTIONS.find(item => item.id === homepageSectionId)
        if (!def) return App.createPagedResults({ results: [] })
        return this.fetchSearchPage('', def.sort, [], metadata?.page ?? 1)
    }

    override async getSearchResults(query: SearchRequest, metadata: SearchMetadata): Promise<PagedResults> {
        const searchTitle = query.title?.trim() ?? ''
        const countries = (query.includedTags ?? [])
            .map(tag => TYPE_TAGS.find(t => t.id === tag.id)?.value)
            .filter((val): val is string => Boolean(val))

        return this.fetchSearchPage(searchTitle, searchTitle ? '' : 'follow', countries, metadata?.page ?? 1)
    }

    override async getMangaDetails(mangaId: string): Promise<SourceManga> {
        const slug = mangaId.split('|')[0] ?? mangaId
        const data = await this.fetchJson<ComicKDetailResponse>(
            `${COMICK_API_URL}/comic/${encodeURIComponent(slug)}?tachiyomi=true`,
        )
        const comic = data.comic
        const b2key = comic.md_covers?.[0]?.b2key
        const image = b2key ? `${COMICK_IMG_URL}/${b2key}` : ''

        const authors = (data.authors ?? []).map(a => a.name ?? '').filter(Boolean)
        const artists = (data.artists ?? []).map(a => a.name ?? '').filter(Boolean)
        const altTitles = (comic.md_titles ?? []).map(t => t.title ?? '').filter(Boolean)

        const tags: Tag[] = (comic.md_comic_md_genres ?? [])
            .map(g => g.md_genres)
            .filter((g): g is { name: string, slug?: string } => Boolean(g?.name))
            .map(g => App.createTag({
                id: g.slug ?? g.name.toLowerCase(),
                label: g.name,
            }))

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
        })
    }

    override async getChapters(mangaId: string): Promise<Chapter[]> {
        const [slug, existingHid] = mangaId.split('|')
        let hid = existingHid
        if (!hid && slug) {
            const detail = await this.fetchJson<ComicKDetailResponse>(
                `${COMICK_API_URL}/comic/${encodeURIComponent(slug)}?tachiyomi=true`,
            )
            hid = detail.comic.hid
        }
        if (!hid) {
            throw new Error(`Missing ComicK hid for ${mangaId}`)
        }

        const selectedLangs = await this.getSelectedLanguages()
        const langParam = selectedLangs.includes('all') || selectedLangs.length === 0
            ? ''
            : `&lang=${encodeURIComponent(selectedLangs.join(','))}`

        const chapters: Chapter[] = []
        let page = 1
        const limit = 100
        let total = 1

        while (chapters.length < total && page <= 20) {
            const res = await this.fetchJson<ComicKChaptersResponse>(
                `${COMICK_API_URL}/comic/${encodeURIComponent(hid)}/chapters?limit=${limit}&page=${page}${langParam}`,
            )
            const list = res.chapters ?? []
            total = res.total ?? 0
            if (list.length === 0) break

            for (const ch of list) {
                const chapNum = Number.parseFloat(ch.chap ?? '0')
                const volNum = Number.parseFloat(ch.vol ?? '0')
                chapters.push(App.createChapter({
                    id: ch.hid,
                    chapNum: Number.isNaN(chapNum) ? 0 : chapNum,
                    volume: Number.isNaN(volNum) ? 0 : volNum,
                    name: ch.title ?? '',
                    group: ch.group_name?.join(', ') || 'ComicK',
                    time: ch.created_at ? new Date(ch.created_at) : new Date(),
                    langCode: ch.lang ?? 'en',
                }))
            }

            if (list.length < limit) break
            page += 1
        }

        return chapters
    }

    override async getChapterDetails(mangaId: string, chapterId: string): Promise<ChapterDetails> {
        const res = await this.fetchJson<ComicKChapterDetailResponse>(
            `${COMICK_API_URL}/chapter/${encodeURIComponent(chapterId)}?tachiyomi=true`,
        )

        const rawImages = [
            ...(res.chapter?.images ?? []),
            ...(res.chapter?.md_images ?? []),
            ...(res.images ?? []),
            ...(res.md_images ?? []),
        ]

        const pages: string[] = []
        for (const img of rawImages) {
            if (img.url) {
                pages.push(img.url)
            } else if (img.b2key) {
                pages.push(`${COMICK_IMG_URL}/${img.b2key}`)
            }
        }

        return App.createChapterDetails({
            id: chapterId,
            mangaId,
            pages,
        })
    }

    private async getSelectedLanguages(): Promise<string[]> {
        const stored = await this.stateManager.retrieve(KEY_LANGUAGES)
        if (Array.isArray(stored) && stored.length > 0) {
            return stored.map(item => String(item)).filter(Boolean)
        }
        return ['en']
    }

    private async fetchJson<T>(url: string): Promise<T> {
        const request = App.createRequest({
            url,
            method: 'GET',
        })
        const response = await this.requestManager.schedule(request, 1)
        if (response.status >= 400) {
            throw new Error(`HTTP ${response.status} for ${url}`)
        }
        return JSON.parse(response.data ?? '') as T
    }

    private async fetchSearchPage(
        query: string,
        sort: string,
        countries: string[],
        page: number,
    ): Promise<PagedResults> {
        const limit = 20
        const params: string[] = [
            `limit=${limit}`,
            `page=${page}`,
            'tachiyomi=true',
        ]
        if (query) {
            params.push(`q=${encodeURIComponent(query)}`)
        }
        if (sort) {
            params.push(`sort=${encodeURIComponent(sort)}`)
        }
        for (const country of countries) {
            params.push(`country=${encodeURIComponent(country)}`)
        }

        const list = await this.fetchJson<ComicKSearchItem[]>(`${COMICK_API_URL}/v1.0/search?${params.join('&')}`)
        const results: PartialSourceManga[] = (list ?? []).map((item) => {
            const b2key = item.md_covers?.[0]?.b2key
            const image = item.cover_url || (b2key ? `${COMICK_IMG_URL}/${b2key}` : '')
            return App.createPartialSourceManga({
                mangaId: `${item.slug}|${item.hid}`,
                image,
                title: item.title || item.slug,
                subtitle: item.last_chapter ? `Ch. ${item.last_chapter}` : undefined,
            })
        })

        return App.createPagedResults({
            results,
            metadata: results.length === limit ? { page: page + 1 } : undefined,
        })
    }
}
