import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"
import PrevNext from "./quartz/components/PrevNext"

const config = await loadQuartzConfig()
export default config
export const layout = await loadQuartzLayout({
  defaults: { afterBody: [PrevNext()] },
})
