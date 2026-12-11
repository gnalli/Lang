import { buildSearchIndexExport } from "@/lib/build-search-index"

export const dynamic = "force-static"

export async function GET() {
    const index = buildSearchIndexExport()

    return Response.json(
        { index },
        {
            headers: {
                "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
            },
        },
    )
}
