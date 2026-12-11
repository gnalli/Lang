import { createDrawerController } from "@ui-sdk/core/drawer"

/** 全局复用的趋势抽屉控制器，供根布局 DrawerOutlet 与懒加载的 HeaderAnalyticsDrawer 联动 */
export const analyticsDrawerController = createDrawerController()
