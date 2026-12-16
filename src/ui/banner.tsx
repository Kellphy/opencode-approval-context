/** @jsxImportSource @opentui/solid */
import { Show } from "solid-js"
import type { Banner } from "./colors.ts"

export function ApprovalBanner(props: { banner: Banner | undefined }) {
  return (
    <Show when={props.banner}>
      {banner => (
        <box paddingLeft={1} paddingRight={1}>
          <text fg={banner().color}>{banner().lines.join("\n")}</text>
        </box>
      )}
    </Show>
  )
}
