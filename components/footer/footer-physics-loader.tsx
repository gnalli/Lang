"use client"

import dynamic from "next/dynamic"

const FooterPhysics = dynamic(
  () => import("./footer-physics").then((m) => m.FooterPhysics),
  {
    ssr: false,
    loading: () => (
      <div className="relative mt-5 h-44 w-full sm:mt-6 sm:h-48" aria-hidden="true" />
    ),
  },
)

export function FooterPhysicsLoader({
  githubUrl,
  twitterUrl,
}: {
  githubUrl: string
  twitterUrl: string
}) {
  return <FooterPhysics githubUrl={githubUrl} twitterUrl={twitterUrl} />
}
