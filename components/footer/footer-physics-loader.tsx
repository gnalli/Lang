"use client"

import dynamic from "next/dynamic"

const FooterPhysics = dynamic(
  () => import("./footer-physics").then((m) => m.FooterPhysics),
  {
    ssr: false,
    loading: () => (
      <div className="relative mt-4 h-28 w-full sm:mt-5 sm:h-32" aria-hidden="true" />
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
