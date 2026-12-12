import { NextRequest, NextResponse } from "next/server"
import { isProxyableImageUrl } from "@/lib/proxied-image-src"

const imageTypes = new Set(["image/png", "image/jpeg", "image/gif", "image/webp", "image/avif"])
const MAX_IMAGE_BYTES = 15 * 1024 * 1024

function createSizeLimitedStream(
    body: ReadableStream<Uint8Array>,
    maxBytes: number,
): ReadableStream<Uint8Array> {
    let totalBytes = 0
    return body.pipeThrough(
        new TransformStream<Uint8Array, Uint8Array>({
            transform(chunk, controller) {
                totalBytes += chunk.byteLength
                if (totalBytes > maxBytes) {
                    controller.error(new Error("Image payload exceeds maximum size"))
                    return
                }
                controller.enqueue(chunk)
            },
        }),
    )
}

/**
 * 服务端代拉 CDN 图片，浏览器只访问本站同源 URL，不触发对 R2 的跨域/CORS。
 * 仅允许 `lib/proxied-image-src` 中的主机名，防止 SSRF。
 */
export async function GET(req: NextRequest) {
    const raw = req.nextUrl.searchParams.get("url")
    if (!raw || !isProxyableImageUrl(raw)) {
        return new NextResponse(null, { status: 403 })
    }

    const timeoutSignal = AbortSignal.timeout(15_000)
    const signal = AbortSignal.any([req.signal, timeoutSignal])
    let upstream: Response
    try {
        const target = new URL(raw.trim())
        target.hash = ""
        upstream = await fetch(target.toString(), {
            headers: { Accept: "image/*" },
            redirect: "error",
            signal,
            cache: "no-store",
        })
    } catch {
        return new NextResponse(null, { status: timeoutSignal.aborted ? 504 : 502 })
    }

    if (!upstream.ok) {
        await upstream.body?.cancel()
        return new NextResponse(null, { status: upstream.status === 404 ? 404 : 502 })
    }

    const contentType = upstream.headers.get("content-type")?.split(";")[0].trim().toLowerCase()
    if (!contentType || !imageTypes.has(contentType)) {
        await upstream.body?.cancel()
        return new NextResponse(null, { status: 415 })
    }

    const contentLengthHeader = upstream.headers.get("content-length")
    if (contentLengthHeader !== null) {
        const contentLength = Number(contentLengthHeader)
        if (Number.isFinite(contentLength) && contentLength > MAX_IMAGE_BYTES) {
            await upstream.body?.cancel()
            return new NextResponse(null, { status: 413 })
        }
    }

    if (!upstream.body) {
        return new NextResponse(null, { status: 502 })
    }

    return new NextResponse(createSizeLimitedStream(upstream.body, MAX_IMAGE_BYTES), {
        status: 200,
        headers: {
            "Content-Type": contentType,
            "Cache-Control": "public, s-maxage=86400, max-age=3600",
        },
    })
}
