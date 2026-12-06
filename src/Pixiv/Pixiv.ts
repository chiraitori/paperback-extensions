import {
    Chapter,
    ChapterDetails,
    ContentRating,
    HomeSection,
    HomeSectionType,
    SourceManga,
    PartialSourceManga,
    PagedResults,
    Request,
    Response,
    SearchRequest,
    Source,
    SourceInfo,
    TagSection,
    BadgeColor,
    SourceInterceptor,
    SourceIntents,
} from '@paperback/types'

const SERVER_URL = 'https://image.chiraitori.io.vn'
const MAX_FILTER_SCAN_PAGES = 3

interface SearchMetadata {
    page?: number
}

interface PixivTag {
    tag: string
}

interface PixivUrls {
    regular?: string
    small?: string
    original?: string
    thumb?: string
}

interface PixivIllust {
    id?: string | number
    title?: string
    description?: string
    userName?: string
    userId?: string | number
    pageCount?: string | number
    createDate?: string
    xRestrict?: number
    urls?: PixivUrls
    tags?: {
        tags?: PixivTag[]
    }
}

interface PixivRankingItem {
    illust_id: string | number
    title: string
    user_name?: string
    url: string
    illust_page_count?: string | number
    illust_type?: string | number
}

interface PixivSearchItem {
    id: string | number
    title: string
    userName?: string
    url?: string
    pageCount?: string | number
    illustType?: string | number
    xRestrict?: number
    tags?: string[]
}

interface PixivApiResponse<T> {
    error?: boolean
    message?: string
    data?: T
}

const HOME_RANKING_SECTIONS = [
    { id: 'daily', title: 'Daily Ranking' },
    { id: 'weekly', title: 'Weekly Ranking' },
    { id: 'monthly', title: 'Monthly Ranking' },
    { id: 'original', title: 'Original Works' },
    { id: 'daily_r18', title: 'Daily R18' },
    { id: 'weekly_r18', title: 'Weekly R18' },
]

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
]

const FILTER_TAGS = [
    { id: 'filter:manga_only', label: 'Multi-page / Manga Only' },
    { id: 'filter:safe', label: 'All Ages (Safe)' },
    { id: 'filter:r18', label: 'R-18 Only' },
]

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
]

const formatPageText = (pageCount: number): string => {
    return `${pageCount} page${pageCount === 1 ? '' : 's'}`
}

const encodeSearchKeyword = (keyword: string): string => {
    return encodeURIComponent(keyword.trim().replace(/\s+/g, '%20'))
}

const parseArtworkId = (input: string): string | undefined => {
    const trimmed = input.trim()
    if (!trimmed) return undefined

    const urlMatch = /(?:artworks\/|[?&]illust_id=)(\d+)/i.exec(trimmed)
    if (urlMatch?.[1]) return urlMatch[1]

    if (/^\d{5,}$/.test(trimmed)) return trimmed
    return undefined
}

const cleanDescription = (rawHtml?: string): string => {
    if (!rawHtml) return ''
    return rawHtml
        .replace(/<br\s*\/?>/gi, '\n')
        .replace(/<[^>]+>/g, '')
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, '\'')
        .replace(/\n{3,}/g, '\n\n')
        .trim()
}

export const PixivInfo: SourceInfo = {
    version: '1.0.4',
    name: 'Pixiv',
    icon: 'icon.png',
    author: 'image-api',
    authorWebsite: 'https://github.com/image-api',
    description: 'Browse and read manga/illustrations from Pixiv via image-api proxy',
    contentRating: ContentRating.ADULT,
    websiteBaseURL: 'https://www.pixiv.net',
    sourceTags: [
        {
            text: '18+',
            type: BadgeColor.YELLOW
        },
    ],
    intents: SourceIntents.MANGA_CHAPTERS | SourceIntents.HOMEPAGE_SECTIONS
}

export class PixivInterceptor implements SourceInterceptor {
    async interceptResponse(response: Response): Promise<Response> {
        return response
    }

    async interceptRequest(request: Request): Promise<Request> {
        return request
    }
}

export class Pixiv extends Source {
    requestManager = App.createRequestManager({
        requestsPerSecond: 8,
        requestTimeout: 45000,
        interceptor: new PixivInterceptor()
    })

    private illustCache = new Map<string, { data: PixivIllust, timestamp: number }>()

    override getMangaShareUrl(mangaId: string): string {
        return `https://www.pixiv.net/artworks/${mangaId}`
    }

    getServerUrl(): string {
        return SERVER_URL
    }

    override async supportsTagExclusion(): Promise<boolean> {
        return true
    }

    override async supportsSearchOperators(): Promise<boolean> {
        return true
    }

    override async getSearchTags(): Promise<TagSection[]> {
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
        ]
    }

    override async getTags(): Promise<TagSection[]> {
        return this.getSearchTags()
    }

    private async fetchJson<T>(url: string): Promise<T> {
        const request = App.createRequest({
            url,
            method: 'GET'
        })

        const response = await this.requestManager.schedule(request, 1)
        if (response.status >= 400) {
            throw new Error(`Pixiv proxy returned HTTP ${response.status} for ${url}`)
        }

        const payload = JSON.parse(response.data ?? '{}') as PixivApiResponse<T>
        if (payload.error) {
            throw new Error(payload.message || 'Pixiv proxy returned an error')
        }

        if (payload.data === undefined) {
            throw new Error('Pixiv proxy returned empty data')
        }

        return payload.data
    }

    private async fetchIllust(mangaId: string): Promise<PixivIllust> {
        const cached = this.illustCache.get(mangaId)
        if (cached && Date.now() - cached.timestamp < 5 * 60 * 1000) {
            return cached.data
        }

        const serverUrl = this.getServerUrl()
        const illust = await this.fetchJson<PixivIllust>(`${serverUrl}/api/illust/${mangaId}`)
        this.illustCache.set(mangaId, { data: illust, timestamp: Date.now() })
        return illust
    }

    private mapRankingItems(contents: PixivRankingItem[], mangaOnly: boolean): PartialSourceManga[] {
        const serverUrl = this.getServerUrl()
        const items: PartialSourceManga[] = []

        for (const item of contents) {
            const pageCount = Number.parseInt(String(item.illust_page_count ?? 1), 10) || 1
            const isManga = pageCount > 1 || String(item.illust_type ?? '') === '1'
            if (mangaOnly && !isManga) continue

            const pageText = formatPageText(pageCount)
            items.push(App.createPartialSourceManga({
                mangaId: String(item.illust_id),
                title: item.title,
                image: `${serverUrl}/api/image/?url=${encodeURIComponent(item.url)}`,
                subtitle: [pageText, item.user_name].filter(Boolean).join(' • ')
            }))
        }

        return items
    }

    override async getHomePageSections(sectionCallback: (section: HomeSection) => void): Promise<void> {
        const serverUrl = this.getServerUrl()

        const sections = HOME_RANKING_SECTIONS.map(definition => App.createHomeSection({
            id: definition.id,
            title: definition.title,
            containsMoreItems: true,
            type: HomeSectionType.singleRowNormal
        }))

        sections.forEach(sectionCallback)

        await Promise.all(sections.map(async (section) => {
            try {
                const data = await this.fetchJson<{ contents?: PixivRankingItem[] }>(
                    `${serverUrl}/api/ranking?mode=${encodeURIComponent(section.id)}`
                )
                section.items = this.mapRankingItems(data.contents ?? [], true)
                sectionCallback(section)
            } catch (error) {
                console.log(`Error loading section ${section.id}: ${error}`)
            }
        }))
    }

    override async getViewMoreItems(homepageSectionId: string, metadata: SearchMetadata): Promise<PagedResults> {
        const serverUrl = this.getServerUrl()
        const page = metadata?.page ?? 1

        const data = await this.fetchJson<{ contents?: PixivRankingItem[] }>(
            `${serverUrl}/api/ranking?mode=${encodeURIComponent(homepageSectionId)}&page=${page}`
        )
        const contents = data.contents ?? []
        const items = this.mapRankingItems(contents, true)

        return App.createPagedResults({
            results: items,
            metadata: contents.length > 0 ? { page: page + 1 } : undefined
        })
    }

    override async getMangaDetails(mangaId: string): Promise<SourceManga> {
        const serverUrl = this.getServerUrl()
        const illust = await this.fetchIllust(mangaId)

        const tagsArray = illust.tags?.tags ?? []
        const tags = tagsArray.map(tag => App.createTag({
            id: tag.tag,
            label: tag.tag
        }))

        const coverUrl = illust.urls?.regular || illust.urls?.small || illust.urls?.original || illust.urls?.thumb || ''
        const pageCount = Number.parseInt(String(illust.pageCount ?? 1), 10) || 1
        const pageText = formatPageText(pageCount)
        const headerInfo = [pageText, illust.userName ? `By ${illust.userName}` : ''].filter(Boolean).join(' • ')
        const cleanedDesc = cleanDescription(illust.description)
        const desc = [headerInfo, cleanedDesc].filter(Boolean).join('\n\n') || 'No description'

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
        })
    }

    override async getChapters(mangaId: string): Promise<Chapter[]> {
        let pageCount = 0
        let time: Date | undefined
        let title = 'Full Work'
        try {
            const illust = await this.fetchIllust(mangaId)
            pageCount = Number.parseInt(String(illust.pageCount ?? 0), 10) || 0
            if (illust.createDate) {
                const parsed = new Date(illust.createDate)
                if (!Number.isNaN(parsed.getTime())) {
                    time = parsed
                }
            }
            if (illust.title) {
                title = illust.title
            }
        } catch {
            // fallback gracefully
        }

        const pageText = pageCount > 0 ? formatPageText(pageCount) : ''

        return [
            App.createChapter({
                id: mangaId,
                name: pageText ? `${title} [${pageText}]` : title,
                group: pageText || undefined,
                chapNum: 1,
                langCode: 'jp',
                time
            })
        ]
    }

    override async getChapterDetails(mangaId: string, chapterId: string): Promise<ChapterDetails> {
        const serverUrl = this.getServerUrl()
        const data = await this.fetchJson<PixivUrls[] | { urls?: PixivUrls }>(
            `${serverUrl}/api/illust/${chapterId}?pages=true`
        )

        const pagesList = Array.isArray(data) ? data : (data?.urls ? [data.urls] : [])
        const pages: string[] = []
        for (const page of pagesList) {
            const imageUrl = page.regular || page.small || page.original || page.thumb || ''
            if (imageUrl) {
                pages.push(`${serverUrl}/api/image/?url=${encodeURIComponent(imageUrl)}`)
            }
        }

        return App.createChapterDetails({
            id: chapterId,
            mangaId,
            pages
        })
    }

    override async getSearchResults(query: SearchRequest, metadata: SearchMetadata): Promise<PagedResults> {
        const serverUrl = this.getServerUrl()
        let page = metadata?.page ?? 1

        const includedTags = query.includedTags ?? []
        const excludedTags = query.excludedTags ?? []

        let rankingMode = ''
        let mangaOnly = false
        let safetyFilter: 'safe' | 'r18' | undefined
        const searchTerms: string[] = []

        const rawTitle = query.title?.trim() ?? ''
        if (page === 1 && rawTitle) {
            const directArtworkId = parseArtworkId(rawTitle)
            if (directArtworkId) {
                try {
                    const illust = await this.fetchIllust(directArtworkId)
                    const coverUrl = illust.urls?.regular || illust.urls?.small || illust.urls?.original || illust.urls?.thumb || ''
                    const pageCount = Number.parseInt(String(illust.pageCount ?? 1), 10) || 1
                    return App.createPagedResults({
                        results: [App.createPartialSourceManga({
                            mangaId: String(illust.id ?? directArtworkId),
                            title: illust.title || `Pixiv #${directArtworkId}`,
                            image: `${serverUrl}/api/image/?url=${encodeURIComponent(coverUrl)}`,
                            subtitle: [formatPageText(pageCount), illust.userName].filter(Boolean).join(' • ')
                        })],
                    })
                } catch {
                    // If direct ID lookup fails, fall through to keyword search
                }
            }
        }

        if (rawTitle) {
            searchTerms.push(rawTitle)
        }

        for (const tag of includedTags) {
            if (tag.id.startsWith('mode:')) {
                rankingMode = tag.id.slice('mode:'.length)
            } else if (tag.id === 'filter:manga_only') {
                mangaOnly = true
            } else if (tag.id === 'filter:safe') {
                safetyFilter = 'safe'
            } else if (tag.id === 'filter:r18') {
                safetyFilter = 'r18'
            } else if (tag.id.trim()) {
                searchTerms.push(tag.id.trim())
            }
        }

        for (const tag of excludedTags) {
            if (tag.id === 'filter:r18') {
                safetyFilter = 'safe'
            } else if (tag.id === 'filter:safe') {
                safetyFilter = 'r18'
            } else if (!tag.id.startsWith('mode:') && !tag.id.startsWith('filter:') && tag.id.trim()) {
                searchTerms.push(`-${tag.id.trim()}`)
            }
        }

        if (safetyFilter === 'r18' && searchTerms.length > 0 && !searchTerms.some(term => term.toUpperCase() === 'R-18')) {
            searchTerms.push('R-18')
        }

        const searchKeyword = searchTerms.join(' ').trim()

        // If no keyword/tags are provided, or a ranking mode is selected without a keyword,
        // browse the corresponding Pixiv ranking so the finder always shows results.
        if (!searchKeyword) {
            const mode = rankingMode || (safetyFilter === 'r18' ? 'daily_r18' : 'daily')
            const data = await this.fetchJson<{ contents?: PixivRankingItem[] }>(
                `${serverUrl}/api/ranking?mode=${encodeURIComponent(mode)}&page=${page}`
            )
            const contents = data.contents ?? []
            const items = this.mapRankingItems(contents, mangaOnly)

            return App.createPagedResults({
                results: items,
                metadata: contents.length > 0 ? { page: page + 1 } : undefined
            })
        }

        const items: PartialSourceManga[] = []
        let hasMore = false
        const encodedKeyword = encodeSearchKeyword(searchKeyword)

        for (let attempt = 0; attempt < MAX_FILTER_SCAN_PAGES; attempt++) {
            const data = await this.fetchJson<{ illusts?: PixivSearchItem[], total?: number }>(
                `${serverUrl}/api/search?keyword=${encodedKeyword}&page=${page}`
            )
            const rawIllusts = data.illusts ?? []
            const total = typeof data.total === 'number' ? data.total : undefined
            hasMore = rawIllusts.length > 0 && (total === undefined || total <= 0 || page * 60 < total)

            for (const item of rawIllusts) {
                const pageCount = Number.parseInt(String(item.pageCount ?? 1), 10) || 1
                const isManga = pageCount > 1 || String(item.illustType ?? '') === '1'
                if (mangaOnly && !isManga) continue

                const isR18 = Number(item.xRestrict ?? 0) > 0
                    || (item.tags ?? []).some(tag => tag.toUpperCase() === 'R-18')
                if (safetyFilter === 'safe' && isR18) continue
                if (safetyFilter === 'r18' && !isR18) continue

                const pageText = formatPageText(pageCount)
                items.push(App.createPartialSourceManga({
                    mangaId: String(item.id),
                    title: item.title,
                    image: `${serverUrl}/api/image/?url=${encodeURIComponent(item.url || '')}`,
                    subtitle: [pageText, item.userName].filter(Boolean).join(' • ')
                }))
            }

            if (items.length > 0 || !hasMore) {
                break
            }
            page += 1
        }

        return App.createPagedResults({
            results: items,
            metadata: hasMore ? { page: page + 1 } : undefined
        })
    }
}
