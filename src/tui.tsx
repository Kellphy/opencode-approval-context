/** @jsxImportSource @opentui/solid */
import { Plugin } from "@opencode/plugin/tui"
import { createMemo } from "solid-js"
import { readConfig } from "./config.ts"
import { pendingCommand } from "./integration/permissions.ts"
import { ApprovalBanner } from "./ui/banner.tsx"
import { bannerFor } from "./ui/colors.ts"

export default Plugin.define({
  id: "kellphy.approval-context",
  setup(context) {
    const config = readConfig(context.options)
    return context.ui.slot({
      prepend: "session.composer.top",
      render: props => {
        const banner = createMemo(() => {
          const link = pendingCommand(props.sessionID, context.data.session)
          return bannerFor(link?.command, config, link?.tool)
        })
        return <ApprovalBanner banner={banner()} />
      },
    })
  },
})
