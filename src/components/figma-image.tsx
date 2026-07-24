import NextImage, { type ImageProps } from "next/image"

const FIGMA_MCP = "figma.com/api/mcp/asset"

/** Next/Image optimizer often returns 500 for Figma MCP assets (TTL, server fetch). Use direct load. */
export function RemoteAssetImage(props: ImageProps) {
  const src = typeof props.src === "string" ? props.src : ""
  const isFigmaMcp = src.includes(FIGMA_MCP)
  const isLocalAsset = src.startsWith("/assets/")
  return (
    <NextImage
      {...props}
      unoptimized={props.unoptimized ?? (isFigmaMcp || isLocalAsset)}
    />
  )
}
