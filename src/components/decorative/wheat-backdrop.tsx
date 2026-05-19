import { WheatDecorLayer } from "@/components/decorative/wheat-decor-layer"

/** @deprecated Use `WheatDecorLayer` with zone `about` or `blog` */
export function WheatBackdrop({
  placement,
}: {
  placement: "about-accent" | "blog-accent"
}) {
  const zone = placement === "about-accent" ? "about" : "blog"
  return <WheatDecorLayer zone={zone} />
}
