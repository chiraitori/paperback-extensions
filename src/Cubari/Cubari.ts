import {
    BadgeColor,
    Chapter,
    ChapterDetails,
    ContentRating,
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

const CUBARI_BASE_URL = 'https://proxy.cubari.moe'
const CUBARI_READ_URL = 'https://cubari.moe'
const MANGADEX_API_URL = 'https://api.mangadex.org'
const MANGADEX_UPLOADS_URL = 'https://uploads.mangadex.org'
const GUYA_BASE_URL = 'https://guya.cubari.moe'
const DANKE_BASE_URL = 'https://danke.moe'
const MANGAKATANA_BASE_URL = 'https://mangakatana.com'
const ASSORTEDSCANS_BASE_URL = 'https://assortedscans.com'

const DEFAULT_USER_AGENT =
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'

type SourceKey = 'mangadex' | 'guya' | 'danke' | 'mangakatana' | 'assortedscans'

const SOURCE_TAGS: Array<{ id: SourceKey, label: string }> = [
    { id: 'mangadex', label: 'MangaDex' },
    { id: 'guya', label: 'Guya' },
    { id: 'danke', label: 'DankeFursLesen' },
    { id: 'mangakatana', label: 'MangaKatana' },
    { id: 'assortedscans', label: 'AssortedScans' },
]

const HOME_SECTIONS: Array<{ id: string, title: string, containsMoreItems: boolean }> = [
    { id: 'mangadex_popular', title: 'MangaDex - Popular', containsMoreItems: true },
    { id: 'mangadex_latest', title: 'MangaDex - Latest Updates', containsMoreItems: true },
    { id: 'guya_all', title: 'Guya - Series', containsMoreItems: false },
    { id: 'danke_all', title: 'DankeFursLesen - Series', containsMoreItems: false },
    { id: 'assortedscans_all', title: 'AssortedScans - Series', containsMoreItems: true },
    { id: 'mangakatana_latest', title: 'MangaKatana - Latest Updates', containsMoreItems: true },
]

interface SearchMetadata {
    page?: number
    offset?: number
    source?: SourceKey
}

interface MangaDexLocalizedMap {
    [lang: string]: string
}

interface MangaDexRelationship {
    id: string
    type: string
    attributes?: {
        fileName?: string
        name?: string
    }
}

interface MangaDexManga {
    id: string
    attributes: {
        title: MangaDexLocalizedMap
        altTitles?: MangaDexLocalizedMap[]
        description?: MangaDexLocalizedMap
        status?: string
        tags?: Array<{
            id: string
            attributes: {
                name: MangaDexLocalizedMap
                group?: string
            }
        }>
    }
    relationships?: MangaDexRelationship[]
}

interface MangaDexListResponse {
    data?: MangaDexManga[]
    total?: number
}

interface MangaDexSingleResponse {
    data: MangaDexManga
}

interface MangaDexChapter {
    id: string
    attributes: {
        volume?: string | null
        chapter?: string | null
        title?: string | null
        translatedLanguage?: string
        externalUrl?: string | null
        pages?: number
        publishAt?: string
        readableAt?: string
    }
    relationships?: MangaDexRelationship[]
}

interface MangaDexFeedResponse {
    data?: MangaDexChapter[]
    total?: number
}

interface MangaDexAtHomeResponse {
    baseUrl: string
    chapter: {
        hash: string
        data: string[]
        dataSaver?: string[]
    }
}

interface GuyaSeriesSummary {
    author?: string
    artist?: string
    description?: string
    slug: string
    cover?: string
    groups?: Record<string, string>
}

interface GuyaChapterEntry {
    volume?: string
    title?: string
    folder?: string
    groups?: Record<string, string[]>
    release_date?: Record<string, number>
}

interface GuyaSeriesDetail {
    slug: string
    title: string
    description?: string
    author?: string
    artist?: string
    cover?: string
    groups?: Record<string, string>
    chapters?: Record<string, GuyaChapterEntry>
}

interface AssortedSeriesItem {
    slug: string
    title: string
    cover?: string
    description?: string
    status?: string
    authors?: string[]
    artists?: string[]
    categories?: string[]
}

interface AssortedSeriesListResponse {
    last?: boolean
    results?: AssortedSeriesItem[]
}

interface AssortedChapterItem {
    id: number
    title?: string
    full_title?: string
    number?: number
    volume?: number | null
    published?: string
    groups?: string[]
}

interface AssortedChaptersResponse {
    results?: AssortedChapterItem[]
}

interface AssortedPagesResponse {
    results?: Array<{
        image: string
        number: number
    }>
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

const pickLocalized = (map: MangaDexLocalizedMap | undefined): string => {
    if (!map) return ''
    if (map.en) return map.en
    if (map['ja-ro']) return map['ja-ro']
    if (map.ja) return map.ja
    const firstKey = Object.keys(map)[0]
    return firstKey ? (map[firstKey] ?? '') : ''
}

const parsePrefixedId = (value: string): { source: SourceKey, id: string } => {
    const colonIndex = value.indexOf(':')
    if (colonIndex <= 0) {
        throw new Error(`Invalid Cubari ID: ${value}`)
    }
    const source = value.slice(0, colonIndex) as SourceKey
    const id = value.slice(colonIndex + 1)
    if (!id) {
        throw new Error(`Empty Cubari ID for source: ${source}`)
    }
    return { source, id }
}

const mapStatus = (status: string | number | undefined): string => {
    if (typeof status === 'number') {
        if (status === 2) return 'Completed'
        if (status === 3) return 'Cancelled'
        if (status === 4) return 'Hiatus'
        return 'Ongoing'
    }
    const normalized = (status ?? '').trim().toLowerCase()
    if (normalized === 'completed') return 'Completed'
    if (normalized === 'ongoing') return 'Ongoing'
    if (normalized === 'hiatus') return 'Hiatus'
    if (normalized === 'cancelled' || normalized === 'canceled') return 'Cancelled'
    return 'Ongoing'
}

const extractMangaKatanaSlug = (href: string): string => {
    const match = /\/manga\/([^/?#]+)/i.exec(href)
    return match?.[1] ?? ''
}

const extractMangaKatanaChapterNumber = (text: string, href: string): number => {
    const hrefMatch = /\/c(\d+(?:\.\d+)?)/i.exec(href)
    if (hrefMatch?.[1]) {
        const parsed = Number.parseFloat(hrefMatch[1])
        if (!Number.isNaN(parsed)) return parsed
    }
    const textMatch = /(\d+(?:\.\d+)?)/.exec(text)
    if (textMatch?.[1]) {
        const parsed = Number.parseFloat(textMatch[1])
        if (!Number.isNaN(parsed)) return parsed
    }
    return 0
}

class CubariInterceptor implements SourceInterceptor {
    async interceptRequest(request: Request): Promise<Request> {
        request.headers = {
            ...request.headers,
            Accept: 'application/json, text/html, */*;q=0.8',
            'User-Agent': DEFAULT_USER_AGENT,
        }
        if (request.url.includes('mangakatana.com') && !request.headers.Referer) {
            request.headers.Referer = `${MANGAKATANA_BASE_URL}/`
        }
        return request
    }

    async interceptResponse(response: Response): Promise<Response> {
        return response
    }
}

export const CubariInfo: SourceInfo = {
    version: '1.0.0',
    name: 'Cubari',
    icon: 'icon.png',
    author: 'chiraitori',
    authorWebsite: 'https://github.com/chiraitori/paperback-extensions',
    description: 'Search and read manga from proxy.cubari.moe sources (MangaDex, Guya, DankeFursLesen, MangaKatana, AssortedScans).',
    contentRating: ContentRating.MATURE,
    websiteBaseURL: CUBARI_BASE_URL,
    sourceTags: [
        { text: 'Multi-Source', type: BadgeColor.BLUE },
        { text: 'Cubari', type: BadgeColor.GREEN },
    ],
    intents: SourceIntents.MANGA_CHAPTERS | SourceIntents.HOMEPAGE_SECTIONS,
}

export class Cubari extends Source {
    override readonly requestManager = App.createRequestManager({
        requestsPerSecond: 6,
        requestTimeout: 30000,
        interceptor: new CubariInterceptor(),
    })

    override getMangaShareUrl(mangaId: string): string {
        const { source, id } = parsePrefixedId(mangaId)
        switch (source) {
            case 'mangadex':
                return `${CUBARI_READ_URL}/read/mangadex/${id}/`
            case 'guya':
                return `https://guya.moe/read/manga/${id}/`
            case 'danke':
                return `${DANKE_BASE_URL}/read/manga/${id}/`
            case 'mangakatana':
                return `${CUBARI_READ_URL}/mk/${MANGAKATANA_BASE_URL}/manga/${id}/`
            case 'assortedscans':
                return `${CUBARI_READ_URL}/ma/${ASSORTEDSCANS_BASE_URL}/reader/${id}/`
            default:
                return CUBARI_BASE_URL
        }
    }

    override async getSearchTags(): Promise<TagSection[]> {
        return [
            App.createTagSection({
                id: 'sources',
                label: 'Sources',
                tags: SOURCE_TAGS.map(item => App.createTag({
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
            containsMoreItems: def.containsMoreItems,
        }))

        sections.forEach(sectionCallback)

        await Promise.all(sections.map(async (section) => {
            try {
                const page = await this.fetchHomeSectionPage(section.id, {})
                section.items = page.results
                sectionCallback(section)
            } catch (error) {
                console.log(`[Cubari] Failed to load section ${section.id}: ${error}`)
            }
        }))
    }

    override async getViewMoreItems(homepageSectionId: string, metadata: SearchMetadata): Promise<PagedResults> {
        return this.fetchHomeSectionPage(homepageSectionId, metadata ?? {})
    }

    override async getSearchResults(query: SearchRequest, metadata: SearchMetadata): Promise<PagedResults> {
        const searchTitle = query.title?.trim() ?? ''
        const selectedSources = (query.includedTags ?? [])
            .map(tag => tag.id as SourceKey)
            .filter(id => SOURCE_TAGS.some(s => s.id === id))

        const activeSources: SourceKey[] = selectedSources.length > 0
            ? selectedSources
            : ['mangadex', 'guya', 'danke', 'assortedscans', 'mangakatana']

        if (activeSources.length === 1) {
            const singleSource = activeSources[0]
            if (singleSource) {
                return this.searchSingleSource(singleSource, searchTitle, metadata ?? {})
            }
        }

        const offset = metadata?.offset ?? 0
        if (offset > 0) {
            return this.searchMangaDex(searchTitle, offset)
        }

        const results: PartialSourceManga[] = []
        await Promise.all(activeSources.map(async (source) => {
            try {
                const page = await this.searchSingleSource(source, searchTitle, {})
                results.push(...page.results)
            } catch (error) {
                console.log(`[Cubari] Search failed for ${source}: ${error}`)
            }
        }))

        return App.createPagedResults({
            results,
            metadata: activeSources.includes('mangadex') && results.length >= 20
                ? { offset: 20 }
                : undefined,
        })
    }

    override async getMangaDetails(mangaId: string): Promise<SourceManga> {
        const { source, id } = parsePrefixedId(mangaId)
        switch (source) {
            case 'mangadex':
                return this.getMangaDexDetails(id)
            case 'guya':
                return this.getGuyaLikeDetails(GUYA_BASE_URL, 'guya', 'Guya', id)
            case 'danke':
                return this.getGuyaLikeDetails(DANKE_BASE_URL, 'danke', 'DankeFursLesen', id)
            case 'mangakatana':
                return this.getMangaKatanaDetails(id)
            case 'assortedscans':
                return this.getAssortedScansDetails(id)
            default:
                throw new Error(`Unsupported source: ${source}`)
        }
    }

    override async getChapters(mangaId: string): Promise<Chapter[]> {
        const { source, id } = parsePrefixedId(mangaId)
        switch (source) {
            case 'mangadex':
                return this.getMangaDexChapters(id)
            case 'guya':
                return this.getGuyaLikeChapters(GUYA_BASE_URL, 'guya', id)
            case 'danke':
                return this.getGuyaLikeChapters(DANKE_BASE_URL, 'danke', id)
            case 'mangakatana':
                return this.getMangaKatanaChapters(id)
            case 'assortedscans':
                return this.getAssortedScansChapters(id)
            default:
                throw new Error(`Unsupported source: ${source}`)
        }
    }

    override async getChapterDetails(mangaId: string, chapterId: string): Promise<ChapterDetails> {
        const { source, id } = parsePrefixedId(chapterId)
        switch (source) {
            case 'mangadex':
                return this.getMangaDexChapterDetails(mangaId, chapterId, id)
            case 'guya':
                return this.getGuyaLikeChapterDetails(GUYA_BASE_URL, mangaId, chapterId, id)
            case 'danke':
                return this.getGuyaLikeChapterDetails(DANKE_BASE_URL, mangaId, chapterId, id)
            case 'mangakatana':
                return this.getMangaKatanaChapterDetails(mangaId, chapterId, id)
            case 'assortedscans':
                return this.getAssortedScansChapterDetails(mangaId, chapterId, id)
            default:
                throw new Error(`Unsupported source: ${source}`)
        }
    }

    private async fetchText(url: string): Promise<string> {
        const request = App.createRequest({
            url,
            method: 'GET',
        })
        const response = await this.requestManager.schedule(request, 1)
        if (response.status >= 400) {
            throw new Error(`HTTP ${response.status} for ${url}`)
        }
        return response.data ?? ''
    }

    private async fetchJson<T>(url: string): Promise<T> {
        const text = await this.fetchText(url)
        return JSON.parse(text) as T
    }

    private async fetchHomeSectionPage(sectionId: string, metadata: SearchMetadata): Promise<PagedResults> {
        switch (sectionId) {
            case 'mangadex_popular':
                return this.searchMangaDex('', metadata.offset ?? 0, 'followedCount')
            case 'mangadex_latest':
                return this.searchMangaDex('', metadata.offset ?? 0, 'latestUploadedChapter')
            case 'guya_all':
                return this.searchGuyaLike(GUYA_BASE_URL, 'guya', 'Guya', '')
            case 'danke_all':
                return this.searchGuyaLike(DANKE_BASE_URL, 'danke', 'DankeFursLesen', '')
            case 'assortedscans_all':
                return this.searchAssortedScans('', metadata.page ?? 1)
            case 'mangakatana_latest':
                return this.fetchMangaKatanaLatest(metadata.page ?? 1)
            default:
                return App.createPagedResults({ results: [] })
        }
    }

    private async searchSingleSource(source: SourceKey, query: string, metadata: SearchMetadata): Promise<PagedResults> {
        switch (source) {
            case 'mangadex':
                return this.searchMangaDex(query, metadata.offset ?? 0)
            case 'guya':
                return this.searchGuyaLike(GUYA_BASE_URL, 'guya', 'Guya', query)
            case 'danke':
                return this.searchGuyaLike(DANKE_BASE_URL, 'danke', 'DankeFursLesen', query)
            case 'assortedscans':
                return this.searchAssortedScans(query, metadata.page ?? 1)
            case 'mangakatana':
                return this.searchMangaKatana(query, metadata.page ?? 1)
            default:
                return App.createPagedResults({ results: [] })
        }
    }

    // ==================== MangaDex ====================

    private async searchMangaDex(
        query: string,
        offset: number,
        orderBy: 'relevance' | 'followedCount' | 'latestUploadedChapter' = 'followedCount',
    ): Promise<PagedResults> {
        const limit = 20
        const params: string[] = [
            `limit=${limit}`,
            `offset=${offset}`,
            'includes[]=cover_art',
            'contentRating[]=safe',
            'contentRating[]=suggestive',
            'contentRating[]=erotica',
        ]
        if (query) {
            params.push(`title=${encodeURIComponent(query)}`)
        } else {
            params.push(`order[${orderBy}]=desc`)
        }

        const data = await this.fetchJson<MangaDexListResponse>(`${MANGADEX_API_URL}/manga?${params.join('&')}`)
        const items = data.data ?? []

        const results: PartialSourceManga[] = items.map((manga) => {
            const coverRel = manga.relationships?.find(rel => rel.type === 'cover_art')
            const fileName = coverRel?.attributes?.fileName
            const image = fileName
                ? `${MANGADEX_UPLOADS_URL}/covers/${manga.id}/${fileName}.512.jpg`
                : ''
            const title = pickLocalized(manga.attributes.title) || 'Untitled'

            return App.createPartialSourceManga({
                mangaId: `mangadex:${manga.id}`,
                image,
                title,
                subtitle: 'MangaDex',
            })
        })

        const total = data.total ?? 0
        const nextOffset = offset + items.length
        return App.createPagedResults({
            results,
            metadata: nextOffset < total && items.length === limit ? { offset: nextOffset } : undefined,
        })
    }

    private async getMangaDexDetails(id: string): Promise<SourceManga> {
        const url = `${MANGADEX_API_URL}/manga/${id}?includes[]=cover_art&includes[]=author&includes[]=artist`
        const res = await this.fetchJson<MangaDexSingleResponse>(url)
        const manga = res.data

        const coverRel = manga.relationships?.find(rel => rel.type === 'cover_art')
        const fileName = coverRel?.attributes?.fileName
        const image = fileName
            ? `${MANGADEX_UPLOADS_URL}/covers/${manga.id}/${fileName}.512.jpg`
            : ''

        const authors = (manga.relationships ?? [])
            .filter(rel => rel.type === 'author' && rel.attributes?.name)
            .map(rel => rel.attributes?.name ?? '')
        const artists = (manga.relationships ?? [])
            .filter(rel => rel.type === 'artist' && rel.attributes?.name)
            .map(rel => rel.attributes?.name ?? '')

        const tags: Tag[] = [
            App.createTag({ id: 'source:mangadex', label: 'MangaDex' }),
            ...(manga.attributes.tags ?? []).map(tag => App.createTag({
                id: `md:${tag.id}`,
                label: pickLocalized(tag.attributes.name) || 'Tag',
            })),
        ]

        const title = pickLocalized(manga.attributes.title) || 'Untitled'
        const altTitles = (manga.attributes.altTitles ?? [])
            .map(alt => pickLocalized(alt))
            .filter(Boolean)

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
        })
    }

    private async getMangaDexChapters(id: string): Promise<Chapter[]> {
        const chapters: Chapter[] = []
        let offset = 0
        const limit = 500
        let total = 1

        while (offset < total && offset < 2000) {
            const url = `${MANGADEX_API_URL}/manga/${id}/feed?limit=${limit}&offset=${offset}&translatedLanguage[]=en&order[chapter]=desc&includes[]=scanlation_group&contentRating[]=safe&contentRating[]=suggestive&contentRating[]=erotica&contentRating[]=pornographic`
            const res = await this.fetchJson<MangaDexFeedResponse>(url)
            const list = res.data ?? []
            total = res.total ?? 0

            for (const ch of list) {
                if (ch.attributes.externalUrl && (ch.attributes.pages ?? 0) === 0) {
                    continue
                }
                const chapNum = Number.parseFloat(ch.attributes.chapter ?? '0')
                const volNum = Number.parseFloat(ch.attributes.volume ?? '0')
                const groupRel = ch.relationships?.find(rel => rel.type === 'scanlation_group')
                const dateStr = ch.attributes.readableAt ?? ch.attributes.publishAt

                chapters.push(App.createChapter({
                    id: `mangadex:${ch.id}`,
                    chapNum: Number.isNaN(chapNum) ? 0 : chapNum,
                    volume: Number.isNaN(volNum) ? 0 : volNum,
                    name: ch.attributes.title ?? '',
                    group: groupRel?.attributes?.name ?? 'MangaDex',
                    time: dateStr ? new Date(dateStr) : new Date(),
                    langCode: ch.attributes.translatedLanguage ?? 'en',
                }))
            }

            if (list.length < limit) break
            offset += list.length
        }

        return chapters
    }

    private async getMangaDexChapterDetails(mangaId: string, chapterId: string, rawChapterId: string): Promise<ChapterDetails> {
        const res = await this.fetchJson<MangaDexAtHomeResponse>(`${MANGADEX_API_URL}/at-home/server/${rawChapterId}`)
        const pages = (res.chapter.data ?? []).map(
            file => `${res.baseUrl}/data/${res.chapter.hash}/${file}`,
        )
        return App.createChapterDetails({
            id: chapterId,
            mangaId,
            pages,
        })
    }

    // ==================== Guya & DankeFursLesen ====================

    private async searchGuyaLike(
        baseUrl: string,
        sourceKey: SourceKey,
        sourceLabel: string,
        query: string,
    ): Promise<PagedResults> {
        const allSeries = await this.fetchJson<Record<string, GuyaSeriesSummary>>(`${baseUrl}/api/get_all_series/`)
        const lowerQuery = query.trim().toLowerCase()

        const results: PartialSourceManga[] = Object.entries(allSeries)
            .filter(([title, info]) => {
                if (!lowerQuery) return true
                return title.toLowerCase().includes(lowerQuery) || info.slug.toLowerCase().includes(lowerQuery)
            })
            .map(([title, info]) => {
                const cover = info.cover
                    ? (info.cover.startsWith('http') ? info.cover : `${baseUrl}${info.cover}`)
                    : ''
                return App.createPartialSourceManga({
                    mangaId: `${sourceKey}:${info.slug}`,
                    image: cover,
                    title,
                    subtitle: sourceLabel,
                })
            })

        return App.createPagedResults({ results })
    }

    private async getGuyaLikeDetails(
        baseUrl: string,
        sourceKey: SourceKey,
        sourceLabel: string,
        slug: string,
    ): Promise<SourceManga> {
        const data = await this.fetchJson<GuyaSeriesDetail>(`${baseUrl}/api/series/${encodeURIComponent(slug)}/`)
        const cover = data.cover
            ? (data.cover.startsWith('http') ? data.cover : `${baseUrl}${data.cover}`)
            : ''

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
        })
    }

    private async getGuyaLikeChapters(baseUrl: string, sourceKey: SourceKey, slug: string): Promise<Chapter[]> {
        const data = await this.fetchJson<GuyaSeriesDetail>(`${baseUrl}/api/series/${encodeURIComponent(slug)}/`)
        const chapters: Chapter[] = []
        const groupMap = data.groups ?? {}

        for (const [chapKey, entry] of Object.entries(data.chapters ?? {})) {
            const chapNum = Number.parseFloat(chapKey)
            const volNum = Number.parseFloat(entry.volume ?? '0')
            const groupEntries = Object.keys(entry.groups ?? {})

            for (const groupId of groupEntries) {
                const timestamp = entry.release_date?.[groupId]
                chapters.push(App.createChapter({
                    id: `${sourceKey}:${slug}|${chapKey}|${groupId}`,
                    chapNum: Number.isNaN(chapNum) ? 0 : chapNum,
                    volume: Number.isNaN(volNum) ? 0 : volNum,
                    name: entry.title ?? '',
                    group: groupMap[groupId] ?? sourceKey,
                    time: timestamp ? new Date(timestamp * 1000) : new Date(),
                    langCode: 'en',
                }))
            }
        }

        chapters.sort((a, b) => b.chapNum - a.chapNum)
        return chapters
    }

    private async getGuyaLikeChapterDetails(
        baseUrl: string,
        mangaId: string,
        chapterId: string,
        rawId: string,
    ): Promise<ChapterDetails> {
        const [slug, chapKey, groupId] = rawId.split('|')
        if (!slug || !chapKey || !groupId) {
            throw new Error(`Invalid Guya/Danke chapter ID: ${chapterId}`)
        }

        const data = await this.fetchJson<GuyaSeriesDetail>(`${baseUrl}/api/series/${encodeURIComponent(slug)}/`)
        const chapter = data.chapters?.[chapKey]
        if (!chapter) {
            throw new Error(`Chapter ${chapKey} not found for ${slug}`)
        }

        const files = chapter.groups?.[groupId] ?? []
        const folder = chapter.folder ?? ''
        const pages = files.map(file => `${baseUrl}/media/manga/${data.slug}/chapters/${folder}/${groupId}/${file}`)

        return App.createChapterDetails({
            id: chapterId,
            mangaId,
            pages,
        })
    }

    // ==================== AssortedScans ====================

    private async searchAssortedScans(query: string, page: number): Promise<PagedResults> {
        const params = [`page=${page}`]
        if (query) {
            params.push(`q=${encodeURIComponent(query)}`)
        }
        const data = await this.fetchJson<AssortedSeriesListResponse>(`${ASSORTEDSCANS_BASE_URL}/api/v2/series?${params.join('&')}`)
        const results: PartialSourceManga[] = (data.results ?? []).map(item => App.createPartialSourceManga({
            mangaId: `assortedscans:${item.slug}`,
            image: item.cover ?? '',
            title: item.title,
            subtitle: 'AssortedScans',
        }))

        return App.createPagedResults({
            results,
            metadata: data.last === false ? { page: page + 1, source: 'assortedscans' } : undefined,
        })
    }

    private async getAssortedScansDetails(slug: string): Promise<SourceManga> {
        const data = await this.fetchJson<AssortedSeriesItem>(`${ASSORTEDSCANS_BASE_URL}/api/v2/series/${encodeURIComponent(slug)}`)
        const tags: Tag[] = [
            App.createTag({ id: 'source:assortedscans', label: 'AssortedScans' }),
            ...(data.categories ?? []).map(cat => App.createTag({
                id: `as:${cat.toLowerCase()}`,
                label: cat,
            })),
        ]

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
        })
    }

    private async getAssortedScansChapters(slug: string): Promise<Chapter[]> {
        const data = await this.fetchJson<AssortedChaptersResponse>(
            `${ASSORTEDSCANS_BASE_URL}/api/v2/series/${encodeURIComponent(slug)}/chapters`,
        )

        const chapters = (data.results ?? []).map(ch => App.createChapter({
            id: `assortedscans:${ch.id}`,
            chapNum: ch.number ?? 0,
            volume: ch.volume ?? 0,
            name: ch.title ?? ch.full_title ?? '',
            group: ch.groups?.join(', ') || 'AssortedScans',
            time: ch.published ? new Date(ch.published) : new Date(),
            langCode: 'en',
        }))

        chapters.sort((a, b) => b.chapNum - a.chapNum)
        return chapters
    }

    private async getAssortedScansChapterDetails(
        mangaId: string,
        chapterId: string,
        rawChapterId: string,
    ): Promise<ChapterDetails> {
        const data = await this.fetchJson<AssortedPagesResponse>(
            `${ASSORTEDSCANS_BASE_URL}/api/v2/chapters/${encodeURIComponent(rawChapterId)}/pages`,
        )
        const pages = (data.results ?? [])
            .sort((a, b) => a.number - b.number)
            .map(item => item.image)

        return App.createChapterDetails({
            id: chapterId,
            mangaId,
            pages,
        })
    }

    // ==================== MangaKatana ====================

    private async fetchMangaKatanaLatest(page: number): Promise<PagedResults> {
        const url = page > 1
            ? `${MANGAKATANA_BASE_URL}/latest/page/${page}`
            : `${MANGAKATANA_BASE_URL}/latest`
        const html = await this.fetchText(url)
        return this.parseMangaKatanaList(html, page)
    }

    private async searchMangaKatana(query: string, page: number): Promise<PagedResults> {
        if (!query) {
            return this.fetchMangaKatanaLatest(page)
        }
        const url = page > 1
            ? `${MANGAKATANA_BASE_URL}/page/${page}?search=${encodeURIComponent(query)}&search_by=book_name`
            : `${MANGAKATANA_BASE_URL}/?search=${encodeURIComponent(query)}&search_by=book_name`
        const html = await this.fetchText(url)
        return this.parseMangaKatanaList(html, page)
    }

    private parseMangaKatanaList(html: string, page: number): PagedResults {
        const $ = this.cheerio.load(html)
        const results: PartialSourceManga[] = []

        $('#book_list .item').each((_, el) => {
            const linkEl = $(el).find('h3.title a').first()
            const href = linkEl.attr('href') ?? $(el).find('.media a').first().attr('href') ?? ''
            const slug = extractMangaKatanaSlug(href)
            if (!slug) return

            const title = linkEl.text().trim() || slug
            const image = $(el).find('.media img').first().attr('src') ?? ''

            results.push(App.createPartialSourceManga({
                mangaId: `mangakatana:${slug}`,
                image,
                title,
                subtitle: 'MangaKatana',
            }))
        })

        // Handle direct redirect to single manga page on exact match
        if (results.length === 0) {
            const canonical = $('link[rel="canonical"]').attr('href') ?? $('meta[property="og:url"]').attr('content') ?? ''
            const slug = extractMangaKatanaSlug(canonical)
            if (slug) {
                const title = $('div.info h1.heading').first().text().trim() || slug
                const image = $('div.cover img').first().attr('src') ?? ''
                results.push(App.createPartialSourceManga({
                    mangaId: `mangakatana:${slug}`,
                    image,
                    title,
                    subtitle: 'MangaKatana',
                }))
            }
        }

        const hasNext = $('a.next.page-numbers').length > 0
        return App.createPagedResults({
            results,
            metadata: hasNext ? { page: page + 1, source: 'mangakatana' } : undefined,
        })
    }

    private async getMangaKatanaDetails(slug: string): Promise<SourceManga> {
        const html = await this.fetchText(`${MANGAKATANA_BASE_URL}/manga/${slug}`)
        const $ = this.cheerio.load(html)

        const title = $('div.info h1.heading').first().text().trim() || slug
        const image = $('div.cover img').first().attr('src') ?? ''
        const desc = $('div.summary p').first().text().trim() || 'No description available.'
        const authors = $('div.info .author').map((_, el) => $(el).text().trim()).get().filter(Boolean)
        const statusText = $('div.info .status').first().text().trim()
        const genres = $('div.info .genres a').map((_, el) => $(el).text().trim()).get().filter(Boolean)

        const tags: Tag[] = [
            App.createTag({ id: 'source:mangakatana', label: 'MangaKatana' }),
            ...genres.map(genre => App.createTag({
                id: `mk:${genre.toLowerCase()}`,
                label: genre,
            })),
        ]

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
        })
    }

    private async getMangaKatanaChapters(slug: string): Promise<Chapter[]> {
        const html = await this.fetchText(`${MANGAKATANA_BASE_URL}/manga/${slug}`)
        const $ = this.cheerio.load(html)
        const chapters: Chapter[] = []

        $('div.chapters table tbody tr').each((_, el) => {
            const linkEl = $(el).find('div.chapter a').first()
            const href = linkEl.attr('href') ?? ''
            if (!href) return

            const rawName = linkEl.text().trim()
            const chapPathMatch = /\/manga\/[^/]+\/(.+)$/i.exec(href)
            const chapPath = chapPathMatch?.[1] ?? href
            const dateText = $(el).find('div.update_time').first().text().trim()
            const parsedDate = dateText ? new Date(dateText) : new Date()

            chapters.push(App.createChapter({
                id: `mangakatana:${slug}|${chapPath}`,
                chapNum: extractMangaKatanaChapterNumber(rawName, href),
                name: rawName,
                group: 'MangaKatana',
                time: Number.isNaN(parsedDate.getTime()) ? new Date() : parsedDate,
                langCode: 'en',
            }))
        })

        return chapters
    }

    private async getMangaKatanaChapterDetails(
        mangaId: string,
        chapterId: string,
        rawId: string,
    ): Promise<ChapterDetails> {
        const [slug, chapPath] = rawId.split('|')
        if (!slug || !chapPath) {
            throw new Error(`Invalid MangaKatana chapter ID: ${chapterId}`)
        }

        const html = await this.fetchText(`${MANGAKATANA_BASE_URL}/manga/${slug}/${chapPath}`)
        const arrayMatch = /var\s+thzq\s*=\s*\[([^\]]+)\]/i.exec(html)
        const pages: string[] = []

        if (arrayMatch?.[1]) {
            const urlMatches = arrayMatch[1].matchAll(/'([^']+)'|"([^"]+)"/g)
            for (const match of urlMatches) {
                const url = match[1] ?? match[2]
                if (url) pages.push(url)
            }
        }

        return App.createChapterDetails({
            id: chapterId,
            mangaId,
            pages,
        })
    }
}
