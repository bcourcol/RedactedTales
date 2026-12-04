import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"
import { FolderPage } from "@quartz-community/folder-page"
import PrevNext from "./quartz/components/PrevNext"

FolderPage({
  sort: (f1, f2) => {
    const t1 = (f1.frontmatter?.title ?? f1.slug ?? "").toLowerCase()
    const t2 = (f2.frontmatter?.title ?? f2.slug ?? "").toLowerCase()
    return t1.localeCompare(t2)
  },
})

const config = await loadQuartzConfig()
export default config
export const layout = await loadQuartzLayout({
  defaults: { afterBody: [PrevNext()] },
})

