const BASE58_ALPHABET = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz'
const FACTORIALS = [1, 1, 2, 6, 24, 120, 720, 5040, 40320, 362880, 3628800]
const BASE64_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'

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
])

const AES_RCON = [0x01, 0x02, 0x04, 0x08, 0x10, 0x20, 0x40, 0x80, 0x1b, 0x36]

const SHA256_K = new Uint32Array([
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
])

// NIST P-256 (secp256r1) parameters
const P256_P = BigInt('0xffffffff00000001000000000000000000000000ffffffffffffffffffffffff')
const P256_A = P256_P - BigInt(3)
const P256_B = BigInt('0x5ac635d8aa3a93e7b3ebbd55769886bc651d06b0cc53b0f63bce3c3e27d2604b')
const P256_N = BigInt('0xffffffff00000000ffffffffffffffffbce6faada7179e84f3b9cac2fc632551')
const P256_GX = BigInt('0x6b17d1f2e12c4247f8bce6e563a440f277037d812deb33a0f4a13945d898c296')
const P256_GY = BigInt('0x4fe342e2fe1a7f9b8ee7eb4a7c0f9e162bce33576b315ececbb6406837bf51f5')
const ZERO = BigInt(0)
const ONE = BigInt(1)
const TWO = BigInt(2)
const THREE = BigInt(3)
const FOUR = BigInt(4)
const EIGHT = BigInt(8)

const GCM_TAG_BYTES = 16
const GCM_IV_BYTES = 12
const HKDF_SALT_BYTES = 16
const UNCOMPRESSED_PUB_BYTES = 65

export interface EncryptedChapterPayloadV1 {
    encrypted: true
    v: 1
    serverPub: string
    salt: string
    iv: string
    data: string
}

export interface EphemeralP256KeyPair {
    privateKey: bigint
    clientPub: string
}

interface JacobianPoint {
    x: bigint
    y: bigint
    z: bigint
}

interface WebCryptoLike {
    getRandomValues?: (arr: Uint8Array) => Uint8Array
}

let prngCounter = 0

export function bytesToBase64Url(bytes: Uint8Array): string {
    let out = ''
    for (let i = 0; i < bytes.length; i += 3) {
        const b0 = bytes[i] ?? 0
        const hasB1 = i + 1 < bytes.length
        const hasB2 = i + 2 < bytes.length
        const b1 = hasB1 ? (bytes[i + 1] ?? 0) : 0
        const b2 = hasB2 ? (bytes[i + 2] ?? 0) : 0
        const triplet = (b0 << 16) | (b1 << 8) | b2
        out += BASE64_CHARS[(triplet >>> 18) & 0x3f] ?? ''
        out += BASE64_CHARS[(triplet >>> 12) & 0x3f] ?? ''
        if (hasB1) out += BASE64_CHARS[(triplet >>> 6) & 0x3f] ?? ''
        if (hasB2) out += BASE64_CHARS[triplet & 0x3f] ?? ''
    }
    return out.replace(/\+/g, '-').replace(/\//g, '_')
}

export function base64UrlToBytes(b64url: string): Uint8Array {
    if (!b64url || !/^[A-Za-z0-9_-]+$/.test(b64url)) {
        throw new Error('Invalid base64url encoding')
    }
    const rem = b64url.length % 4
    if (rem === 1) {
        throw new Error('Invalid base64url length')
    }
    const padLen = rem === 0 ? 0 : 4 - rem
    const b64 = b64url.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat(padLen)
    const out = new Uint8Array((b64.length / 4) * 3 - padLen)
    let outIdx = 0
    for (let i = 0; i < b64.length; i += 4) {
        const c0 = BASE64_CHARS.indexOf(b64[i] ?? '')
        const c1 = BASE64_CHARS.indexOf(b64[i + 1] ?? '')
        const c2 = b64[i + 2] === '=' ? 0 : BASE64_CHARS.indexOf(b64[i + 2] ?? '')
        const c3 = b64[i + 3] === '=' ? 0 : BASE64_CHARS.indexOf(b64[i + 3] ?? '')
        const triplet = (c0 << 18) | (c1 << 12) | (c2 << 6) | c3
        out[outIdx++] = (triplet >>> 16) & 0xff
        if (b64[i + 2] !== '=') out[outIdx++] = (triplet >>> 8) & 0xff
        if (b64[i + 3] !== '=') out[outIdx++] = triplet & 0xff
    }
    return out
}

export function stringToUtf8Bytes(str: string): Uint8Array {
    const out: number[] = []
    for (let i = 0; i < str.length; i++) {
        let code = str.charCodeAt(i)
        if (code < 0x80) {
            out.push(code)
        } else if (code < 0x800) {
            out.push(0xc0 | (code >>> 6), 0x80 | (code & 0x3f))
        } else if (code >= 0xd800 && code <= 0xdbff && i + 1 < str.length) {
            const next = str.charCodeAt(i + 1)
            if (next >= 0xdc00 && next <= 0xdfff) {
                code = 0x10000 + ((code - 0xd800) << 10) + (next - 0xdc00)
                i++
                out.push(
                    0xf0 | (code >>> 18),
                    0x80 | ((code >>> 12) & 0x3f),
                    0x80 | ((code >>> 6) & 0x3f),
                    0x80 | (code & 0x3f),
                )
            } else {
                out.push(0xef, 0xbf, 0xbd)
            }
        } else if (code >= 0xd800 && code <= 0xdfff) {
            out.push(0xef, 0xbf, 0xbd)
        } else {
            out.push(0xe0 | (code >>> 12), 0x80 | ((code >>> 6) & 0x3f), 0x80 | (code & 0x3f))
        }
    }
    return new Uint8Array(out)
}

export function utf8BytesToString(bytes: Uint8Array): string {
    let result = ''
    let i = 0
    while (i < bytes.length) {
        const b1 = bytes[i++] ?? 0
        if (b1 < 0x80) {
            result += String.fromCharCode(b1)
        } else if (b1 >= 0xc0 && b1 < 0xe0) {
            const b2 = bytes[i++] ?? 0
            result += String.fromCharCode(((b1 & 0x1f) << 6) | (b2 & 0x3f))
        } else if (b1 >= 0xe0 && b1 < 0xf0) {
            const b2 = bytes[i++] ?? 0
            const b3 = bytes[i++] ?? 0
            result += String.fromCharCode(((b1 & 0x0f) << 12) | ((b2 & 0x3f) << 6) | (b3 & 0x3f))
        } else {
            const b2 = bytes[i++] ?? 0
            const b3 = bytes[i++] ?? 0
            const b4 = bytes[i++] ?? 0
            let cp = ((b1 & 0x07) << 18) | ((b2 & 0x3f) << 12) | ((b3 & 0x3f) << 6) | (b4 & 0x3f)
            cp -= 0x10000
            result += String.fromCharCode(0xd800 + (cp >> 10), 0xdc00 + (cp & 0x3ff))
        }
    }
    return result
}

function concatBytes(...chunks: Uint8Array[]): Uint8Array {
    let total = 0
    for (const c of chunks) total += c.length
    const res = new Uint8Array(total)
    let offset = 0
    for (const c of chunks) {
        res.set(c, offset)
        offset += c.length
    }
    return res
}

function rotr(x: number, n: number): number {
    return ((x >>> n) | (x << (32 - n))) >>> 0
}

export function sha256(data: Uint8Array): Uint8Array {
    const bitLen = data.length * 8
    const paddedLen = (((data.length + 9) + 63) >>> 6) * 64
    const padded = new Uint8Array(paddedLen)
    padded.set(data)
    padded[data.length] = 0x80
    const view = new DataView(padded.buffer)
    view.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000) >>> 0, false)
    view.setUint32(paddedLen - 4, bitLen >>> 0, false)

    let h0 = 0x6a09e667
    let h1 = 0xbb67ae85
    let h2 = 0x3c6ef372
    let h3 = 0xa54ff53a
    let h4 = 0x510e527f
    let h5 = 0x9b05688c
    let h6 = 0x1f83d9ab
    let h7 = 0x5be0cd19

    const w = new Uint32Array(64)
    for (let offset = 0; offset < paddedLen; offset += 64) {
        for (let i = 0; i < 16; i++) {
            w[i] = view.getUint32(offset + i * 4, false)
        }
        for (let i = 16; i < 64; i++) {
            const wi15 = w[i - 15] ?? 0
            const wi2 = w[i - 2] ?? 0
            const s0 = (rotr(wi15, 7) ^ rotr(wi15, 18) ^ (wi15 >>> 3)) >>> 0
            const s1 = (rotr(wi2, 17) ^ rotr(wi2, 19) ^ (wi2 >>> 10)) >>> 0
            w[i] = ((w[i - 16] ?? 0) + s0 + (w[i - 7] ?? 0) + s1) >>> 0
        }

        let a = h0
        let b = h1
        let c = h2
        let d = h3
        let e = h4
        let f = h5
        let g = h6
        let h = h7

        for (let i = 0; i < 64; i++) {
            const s1 = (rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25)) >>> 0
            const ch = ((e & f) ^ (~e & g)) >>> 0
            const temp1 = (h + s1 + ch + (SHA256_K[i] ?? 0) + (w[i] ?? 0)) >>> 0
            const s0 = (rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22)) >>> 0
            const maj = ((a & b) ^ (a & c) ^ (b & c)) >>> 0
            const temp2 = (s0 + maj) >>> 0

            h = g
            g = f
            f = e
            e = (d + temp1) >>> 0
            d = c
            c = b
            b = a
            a = (temp1 + temp2) >>> 0
        }

        h0 = (h0 + a) >>> 0
        h1 = (h1 + b) >>> 0
        h2 = (h2 + c) >>> 0
        h3 = (h3 + d) >>> 0
        h4 = (h4 + e) >>> 0
        h5 = (h5 + f) >>> 0
        h6 = (h6 + g) >>> 0
        h7 = (h7 + h) >>> 0
    }

    const digest = new Uint8Array(32)
    const out = new DataView(digest.buffer)
    out.setUint32(0, h0, false)
    out.setUint32(4, h1, false)
    out.setUint32(8, h2, false)
    out.setUint32(12, h3, false)
    out.setUint32(16, h4, false)
    out.setUint32(20, h5, false)
    out.setUint32(24, h6, false)
    out.setUint32(28, h7, false)
    return digest
}

function hmacSha256(key: Uint8Array, message: Uint8Array): Uint8Array {
    const blockSize = 64
    const keyBlock = new Uint8Array(blockSize)
    if (key.length > blockSize) {
        keyBlock.set(sha256(key))
    } else {
        keyBlock.set(key)
    }

    const oPad = new Uint8Array(blockSize)
    const iPad = new Uint8Array(blockSize)
    for (let i = 0; i < blockSize; i++) {
        const kb = keyBlock[i] ?? 0
        oPad[i] = kb ^ 0x5c
        iPad[i] = kb ^ 0x36
    }

    const inner = sha256(concatBytes(iPad, message))
    return sha256(concatBytes(oPad, inner))
}

function hkdfSha256(ikm: Uint8Array, salt: Uint8Array, info: Uint8Array): Uint8Array {
    const effectiveSalt = salt.length > 0 ? salt : new Uint8Array(32)
    const prk = hmacSha256(effectiveSalt, ikm)
    const okm = hmacSha256(prk, concatBytes(info, new Uint8Array([1])))
    return okm
}

function modP(value: bigint): bigint {
    const r = value % P256_P
    return r >= ZERO ? r : r + P256_P
}

function modInvP(value: bigint): bigint {
    let a = modP(value)
    if (a === ZERO) {
        throw new Error('Cannot invert zero modulo P-256 prime')
    }
    let b = P256_P
    let x0 = ONE
    let x1 = ZERO
    while (b !== ZERO) {
        const q = a / b
        const nextA = b
        b = a - q * b
        a = nextA
        const nextX = x0 - q * x1
        x0 = x1
        x1 = nextX
    }
    return modP(x0)
}

function pointDouble(pt: JacobianPoint): JacobianPoint {
    if (pt.z === ZERO || pt.y === ZERO) {
        return { x: ZERO, y: ONE, z: ZERO }
    }
    const y2 = modP(pt.y * pt.y)
    const s = modP(FOUR * pt.x * y2)
    const x2 = modP(pt.x * pt.x)
    const z2 = modP(pt.z * pt.z)
    const z4 = modP(z2 * z2)
    const m = modP(THREE * x2 + P256_A * z4)
    const nx = modP(m * m - TWO * s)
    const y4 = modP(y2 * y2)
    const ny = modP(m * (s - nx) - EIGHT * y4)
    const nz = modP(TWO * pt.y * pt.z)
    return { x: nx, y: ny, z: nz }
}

function pointAdd(p1: JacobianPoint, p2: JacobianPoint): JacobianPoint {
    if (p1.z === ZERO) return p2
    if (p2.z === ZERO) return p1

    const z1z1 = modP(p1.z * p1.z)
    const z2z2 = modP(p2.z * p2.z)
    const u1 = modP(p1.x * z2z2)
    const u2 = modP(p2.x * z1z1)
    const s1 = modP(p1.y * z2z2 * p2.z)
    const s2 = modP(p2.y * z1z1 * p1.z)

    if (u1 === u2) {
        if (s1 !== s2) {
            return { x: ZERO, y: ONE, z: ZERO }
        }
        return pointDouble(p1)
    }

    const h = modP(u2 - u1)
    const hh = modP(h * h)
    const hhh = modP(hh * h)
    const r = modP(s2 - s1)
    const v = modP(u1 * hh)
    const nx = modP(r * r - hhh - TWO * v)
    const ny = modP(r * (v - nx) - s1 * hhh)
    const nz = modP(p1.z * p2.z * h)
    return { x: nx, y: ny, z: nz }
}

function scalarMul(scalar: bigint, px: bigint, py: bigint): { x: bigint; y: bigint } {
    let acc: JacobianPoint = { x: ZERO, y: ONE, z: ZERO }
    let addend: JacobianPoint = { x: px, y: py, z: ONE }
    let k = scalar

    while (k > ZERO) {
        if ((k & ONE) === ONE) {
            acc = pointAdd(acc, addend)
        }
        addend = pointDouble(addend)
        k >>= ONE
    }

    if (acc.z === ZERO) {
        throw new Error('ECDH result is point at infinity')
    }
    const zInv = modInvP(acc.z)
    const zInv2 = modP(zInv * zInv)
    const zInv3 = modP(zInv2 * zInv)
    return {
        x: modP(acc.x * zInv2),
        y: modP(acc.y * zInv3),
    }
}

function bytesToBigInt(bytes: Uint8Array): bigint {
    let out = ZERO
    for (let i = 0; i < bytes.length; i++) {
        out = (out << EIGHT) | BigInt(bytes[i] ?? 0)
    }
    return out
}

function bigIntTo32Bytes(value: bigint): Uint8Array {
    const out = new Uint8Array(32)
    let rem = value
    for (let i = 31; i >= 0; i--) {
        out[i] = Number(rem & BigInt(0xff))
        rem >>= EIGHT
    }
    return out
}

function random32Bytes(): Uint8Array {
    const out = new Uint8Array(32)
    const g = globalThis as unknown as { crypto?: WebCryptoLike }
    if (g.crypto && typeof g.crypto.getRandomValues === 'function') {
        g.crypto.getRandomValues(out)
        return out
    }
    prngCounter++
    const seed = stringToUtf8Bytes(
        `${Date.now()}|${prngCounter}|${Math.random()}|${Math.random()}|${Math.random()}|${Math.random()}`,
    )
    return sha256(seed)
}

export function generateEphemeralP256KeyPair(): EphemeralP256KeyPair {
    let privateKey = ZERO
    while (privateKey <= ZERO || privateKey >= P256_N) {
        const candidate = bytesToBigInt(random32Bytes()) % (P256_N - ONE)
        privateKey = candidate + ONE
    }
    const pub = scalarMul(privateKey, P256_GX, P256_GY)
    const rawPub = concatBytes(new Uint8Array([0x04]), bigIntTo32Bytes(pub.x), bigIntTo32Bytes(pub.y))
    return {
        privateKey,
        clientPub: bytesToBase64Url(rawPub),
    }
}

function parseServerPublicKey(serverPubBytes: Uint8Array): { x: bigint; y: bigint } {
    if (serverPubBytes.length !== UNCOMPRESSED_PUB_BYTES || serverPubBytes[0] !== 0x04) {
        throw new Error('Invalid server P-256 public key format')
    }
    const x = bytesToBigInt(serverPubBytes.subarray(1, 33))
    const y = bytesToBigInt(serverPubBytes.subarray(33, 65))
    if (x >= P256_P || y >= P256_P) {
        throw new Error('Server P-256 public key coordinate out of range')
    }
    const lhs = modP(y * y)
    const rhs = modP(x * x * x + P256_A * x + P256_B)
    if (lhs !== rhs) {
        throw new Error('Server P-256 public key is not on curve')
    }
    return { x, y }
}

function xtime(a: number): number {
    return ((a << 1) ^ (a & 0x80 ? 0x1b : 0)) & 0xff
}

function expandAes256Key(key: Uint8Array): Uint8Array {
    const rk = new Uint8Array(240)
    rk.set(key.subarray(0, 32))
    let bytesGenerated = 32
    let rconIdx = 0
    const temp = new Uint8Array(4)

    while (bytesGenerated < 240) {
        for (let i = 0; i < 4; i++) {
            temp[i] = rk[bytesGenerated - 4 + i] ?? 0
        }
        if (bytesGenerated % 32 === 0) {
            const t0 = temp[0] ?? 0
            temp[0] = AES_SBOX[temp[1] ?? 0] ?? 0
            temp[1] = AES_SBOX[temp[2] ?? 0] ?? 0
            temp[2] = AES_SBOX[temp[3] ?? 0] ?? 0
            temp[3] = AES_SBOX[t0] ?? 0
            temp[0] = (temp[0] ?? 0) ^ (AES_RCON[rconIdx++] ?? 0)
        } else if (bytesGenerated % 32 === 16) {
            for (let i = 0; i < 4; i++) {
                temp[i] = AES_SBOX[temp[i] ?? 0] ?? 0
            }
        }
        for (let i = 0; i < 4; i++) {
            rk[bytesGenerated] = (rk[bytesGenerated - 32] ?? 0) ^ (temp[i] ?? 0)
            bytesGenerated++
        }
    }
    return rk
}

function addRoundKey(state: Uint8Array, rk: Uint8Array, round: number): void {
    const offset = round * 16
    for (let i = 0; i < 16; i++) {
        state[i] = (state[i] ?? 0) ^ (rk[offset + i] ?? 0)
    }
}

function subBytes(state: Uint8Array): void {
    for (let i = 0; i < 16; i++) {
        state[i] = AES_SBOX[state[i] ?? 0] ?? 0
    }
}

function shiftRows(state: Uint8Array): void {
    let t = state[1] ?? 0
    state[1] = state[5] ?? 0
    state[5] = state[9] ?? 0
    state[9] = state[13] ?? 0
    state[13] = t

    const t2a = state[2] ?? 0
    const t2b = state[6] ?? 0
    state[2] = state[10] ?? 0
    state[6] = state[14] ?? 0
    state[10] = t2a
    state[14] = t2b

    t = state[15] ?? 0
    state[15] = state[11] ?? 0
    state[11] = state[7] ?? 0
    state[7] = state[3] ?? 0
    state[3] = t
}

function mixColumns(state: Uint8Array): void {
    for (let c = 0; c < 4; c++) {
        const i = c * 4
        const s0 = state[i] ?? 0
        const s1 = state[i + 1] ?? 0
        const s2 = state[i + 2] ?? 0
        const s3 = state[i + 3] ?? 0
        const x = s0 ^ s1 ^ s2 ^ s3
        state[i] = s0 ^ x ^ xtime(s0 ^ s1)
        state[i + 1] = s1 ^ x ^ xtime(s1 ^ s2)
        state[i + 2] = s2 ^ x ^ xtime(s2 ^ s3)
        state[i + 3] = s3 ^ x ^ xtime(s3 ^ s0)
    }
}

function aes256EncryptBlock(input: Uint8Array, rk: Uint8Array): Uint8Array {
    const state = new Uint8Array(16)
    state.set(input.subarray(0, 16))
    addRoundKey(state, rk, 0)
    for (let round = 1; round <= 13; round++) {
        subBytes(state)
        shiftRows(state)
        mixColumns(state)
        addRoundKey(state, rk, round)
    }
    subBytes(state)
    shiftRows(state)
    addRoundKey(state, rk, 14)
    return state
}

function ghashMul(x: Uint8Array, y: Uint8Array): Uint8Array {
    const z = new Uint8Array(16)
    const v = new Uint8Array(16)
    v.set(y)

    for (let i = 0; i < 128; i++) {
        const xByte = x[i >>> 3] ?? 0
        if ((xByte >>> (7 - (i & 7))) & 1) {
            for (let j = 0; j < 16; j++) {
                z[j] = (z[j] ?? 0) ^ (v[j] ?? 0)
            }
        }
        const lsb = (v[15] ?? 0) & 1
        for (let j = 15; j > 0; j--) {
            v[j] = ((v[j] ?? 0) >>> 1) | (((v[j - 1] ?? 0) & 1) << 7)
        }
        v[0] = (v[0] ?? 0) >>> 1
        if (lsb) {
            v[0] = (v[0] ?? 0) ^ 0xe1
        }
    }
    return z
}

function ghashUpdate(state: Uint8Array, h: Uint8Array, data: Uint8Array): void {
    const block = new Uint8Array(16)
    for (let offset = 0; offset < data.length; offset += 16) {
        block.fill(0)
        const sliceLen = Math.min(16, data.length - offset)
        for (let i = 0; i < sliceLen; i++) {
            block[i] = data[offset + i] ?? 0
        }
        for (let i = 0; i < 16; i++) {
            state[i] = (state[i] ?? 0) ^ (block[i] ?? 0)
        }
        state.set(ghashMul(state, h))
    }
}

function ghash(h: Uint8Array, aad: Uint8Array, ciphertext: Uint8Array): Uint8Array {
    const state = new Uint8Array(16)
    ghashUpdate(state, h, aad)
    ghashUpdate(state, h, ciphertext)

    const lenBlock = new Uint8Array(16)
    const lenView = new DataView(lenBlock.buffer)
    const aadBits = aad.length * 8
    const ctBits = ciphertext.length * 8
    lenView.setUint32(0, Math.floor(aadBits / 0x100000000) >>> 0, false)
    lenView.setUint32(4, aadBits >>> 0, false)
    lenView.setUint32(8, Math.floor(ctBits / 0x100000000) >>> 0, false)
    lenView.setUint32(12, ctBits >>> 0, false)
    ghashUpdate(state, h, lenBlock)
    return state
}

function aes256GcmDecrypt(
    key: Uint8Array,
    iv: Uint8Array,
    aad: Uint8Array,
    ciphertextWithTag: Uint8Array,
): Uint8Array {
    if (iv.length !== GCM_IV_BYTES || ciphertextWithTag.length < GCM_TAG_BYTES) {
        throw new Error('Invalid AES-GCM input length')
    }
    const rk = expandAes256Key(key)
    const h = aes256EncryptBlock(new Uint8Array(16), rk)
    const ctLen = ciphertextWithTag.length - GCM_TAG_BYTES
    const ciphertext = ciphertextWithTag.subarray(0, ctLen)
    const tag = ciphertextWithTag.subarray(ctLen)

    const j0 = new Uint8Array(16)
    j0.set(iv, 0)
    j0[15] = 1

    const s = ghash(h, aad, ciphertext)
    const eJ0 = aes256EncryptBlock(j0, rk)
    let diff = 0
    for (let i = 0; i < GCM_TAG_BYTES; i++) {
        diff |= ((s[i] ?? 0) ^ (eJ0[i] ?? 0)) ^ (tag[i] ?? 0)
    }
    if (diff !== 0) {
        throw new Error('AES-GCM authentication tag mismatch')
    }

    const out = new Uint8Array(ctLen)
    const counter = new Uint8Array(16)
    counter.set(j0)
    const ctrView = new DataView(counter.buffer)
    for (let offset = 0; offset < ctLen; offset += 16) {
        const nextVal = (ctrView.getUint32(12, false) + 1) >>> 0
        ctrView.setUint32(12, nextVal, false)
        const keystream = aes256EncryptBlock(counter, rk)
        const blockLen = Math.min(16, ctLen - offset)
        for (let i = 0; i < blockLen; i++) {
            out[offset + i] = (ciphertext[offset + i] ?? 0) ^ (keystream[i] ?? 0)
        }
    }
    return out
}

export function decryptChapterPayloadV1(
    payload: EncryptedChapterPayloadV1,
    chapterId: string,
    keyPair: EphemeralP256KeyPair,
): string {
    if (!payload.encrypted || payload.v !== 1) {
        throw new Error('Unsupported encrypted chapter payload version')
    }

    const serverPubBytes = base64UrlToBytes(payload.serverPub)
    const salt = base64UrlToBytes(payload.salt)
    const iv = base64UrlToBytes(payload.iv)
    const ciphertextWithTag = base64UrlToBytes(payload.data)
    if (salt.length !== HKDF_SALT_BYTES || iv.length !== GCM_IV_BYTES || ciphertextWithTag.length < GCM_TAG_BYTES) {
        throw new Error('Invalid encrypted chapter payload parameters')
    }

    const serverPoint = parseServerPublicKey(serverPubBytes)
    const sharedPoint = scalarMul(keyPair.privateKey, serverPoint.x, serverPoint.y)
    const sharedSecret = bigIntTo32Bytes(sharedPoint.x)
    const aad = stringToUtf8Bytes(`yuri-garden/chapter-pages/v1|${chapterId}|${keyPair.clientPub}|${payload.serverPub}`)
    const aesKey = hkdfSha256(sharedSecret, salt, aad)
    const plainBytes = aes256GcmDecrypt(aesKey, iv, aad, ciphertextWithTag)
    return utf8BytesToString(plainBytes)
}

export function decodeScrambleKey(rawKey: string): number[] {
    const sliced = rawKey.slice(4)
    if (!/^H[1-9A-HJ-NP-Za-km-z]+$/.test(sliced)) {
        throw new Error(`Invalid scramble key: ${rawKey}`)
    }
    const body = sliced.slice(1, -1)
    const checksum = sliced.slice(-1)
    let n = 0
    for (const ch of body) {
        const idx = BASE58_ALPHABET.indexOf(ch)
        if (idx < 0) {
            throw new Error(`Invalid base58 character in key: ${ch}`)
        }
        n = n * 58 + idx
    }
    if (BASE58_ALPHABET[n % 58] !== checksum) {
        throw new Error('Scramble key checksum mismatch')
    }

    const pool = Array.from({ length: 10 }, (_v, idx) => idx)
    const order: number[] = []
    let rem = n
    for (let a = 9; a >= 0; a--) {
        const fact = FACTORIALS[a] ?? 1
        const idx = Math.floor(rem / fact)
        rem = rem % fact
        const picked = pool.splice(idx, 1)[0]
        if (picked === undefined) {
            throw new Error('Scramble permutation index out of bounds')
        }
        order.push(picked)
    }
    return order
}

export function invertPermutation(order: number[]): number[] {
    const inv = new Array<number>(order.length).fill(0)
    for (let i = 0; i < order.length; i++) {
        const val = order[i]
        if (val !== undefined) {
            inv[val] = i
        }
    }
    return inv
}

export function splitStripHeights(totalHeight: number, count = 10): number[] {
    const base = Math.floor(totalHeight / count)
    const rem = totalHeight % count
    const heights: number[] = []
    for (let i = 0; i < count; i++) {
        heights.push(base + (i < rem ? 1 : 0))
    }
    return heights
}
