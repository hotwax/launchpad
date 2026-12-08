import { useAuthStore } from '@/store/auth';
import { toastController } from '@ionic/vue';

interface App {
  handle: string,
  name: string,
  resource: string,
  type: string,
  appPermission?: string,
  appLegacyPermission?: string,
  requiresAuth?: boolean
}

const appInfo = [{
  handle: "order-manager",
  name: "Order Manager",
  resource: require('../assets/images/OrderManager.svg'),
  type: "Orders",
  appPermission: "APP_ORDER_MANAGER_VIEW",
}, {
  handle: 'bopis',
  name: 'BOPIS',
  resource: require('../assets/images/BOPIS.svg'),
  type: 'Orders',
  appPermission: "APP_BOPIS_VIEW",
}, {
  handle: 'fulfillment',
  name: 'Fulfillment',
  resource: require('../assets/images/Fulfillment.svg'),
  type: 'Orders',
  appPermission: "APP_FULFILLMENT_VIEW",
  appLegacyPermission: "APP_LEGACY_FULFILLMENT_VIEW"
}, {
  handle: 'preorder',
  name: 'Pre-Orders',
  resource: require('../assets/images/PreOrder.svg'),
  type: 'Orders',
  appPermission: "APP_PREORDER_VIEW",
}, {
  handle: 'atp',
  name: 'Available to Promise',
  resource: require('../assets/images/Products.svg'),
  type: 'Workflow',
  appPermission: "APP_ATP_VIEW",
  requiresAuth: true
}, {
  handle: "products",
  name: "Products",
  resource: require('../assets/images/Products.svg'),
  type: "Workflow",
  appPermission: "APP_PRODUCTS_VIEW",
}, {
  handle: 'job-manager',
  name: 'Job Manager',
  resource: require('../assets/images/JobManager.svg'),
  type: 'Workflow',
  appPermission: "APP_JOB_MANAGER_VIEW"
}, {
  handle: 'receiving',
  name: 'Receiving',
  resource: require('../assets/images/Receiving.svg'),
  type: 'Inventory',
  appPermission: "APP_RECEIVING_VIEW",
  appLegacyPermission: "APP_LEGACY_RECEIVING_VIEW"
}, {
  handle: 'inventorycount',
  name: 'Cycle Count',
  resource: require('../assets/images/CycleCount.svg'),
  type: 'Inventory',
  appPermission: "APP_INVENTORY_COUNT_VIEW",
}, {
  handle: 'transfers',
  name: 'Transfers',
  resource: require('../assets/images/Transfers.svg'),
  type: 'Inventory',
  appPermission: "APP_TRANSFERS_VIEW",
}, {
  handle: 'inventory',
  name: 'Inventory',
  resource: require('../assets/images/Inventory.svg'),
  type: 'Inventory',
  appPermission: "APP_INVENTORY_VIEW",
  requiresAuth: true,
}, {
  handle: 'import',
  name: 'Import',
  resource: require('../assets/images/Import.svg'),
  type: 'Administration',
  appPermission: "APP_IMPORT_VIEW",
}, {
  handle: 'users',
  name: 'Users',
  resource: require('../assets/images/UserManagement.svg'),
  type: 'Administration',
  appPermission: "APP_USERS_VIEW",
}, {
  handle: 'facilities',
  name: 'Facilities',
  resource: require('../assets/images/Facilities.svg'),
  type: 'Administration',
  appPermission: "APP_FACILITIES_VIEW",
}, {
  handle: 'order-routing',
  name: 'Order Routing',
  resource: require('../assets/images/OrderRouting.svg'),
  type: 'Workflow',
  appPermission: "APP_ORDER_ROUTING_VIEW",
}, {
  handle: 'company',
  name: 'Company',
  resource: require('../assets/images/Company.svg'),
  type: 'Administration',
  appPermission: "APP_COMPANY_VIEW",
}] as App[]

const showToast = async (message: string) => {
  const toast = await toastController
    .create({
      message,
      duration: 3000,
      position: 'bottom',
    })
  return toast.present();
}

const getAppHandle = (handleOrUrl: string) => {
  const target = handleOrUrl?.toLowerCase() || "";
  const hostname = target.match(/^https?:\/\/([a-z0-9-]+)\.hotwax\.io(?:[/?#]|$)/)?.[1];
  return (hostname || target).replace(/-(dev|uat|legacy)$/, "");
}

const isMaargLogin = (handleOrUrl: string) => {
  const maargLoginApps: string[] = JSON.parse(process.env.VUE_APP_MAARG_LOGIN || "[]");
  return maargLoginApps.includes(getAppHandle(handleOrUrl));
}

const isOmsWithMaarg = (handleOrUrl: string) => {
  const appsWithMaarg: string[] = JSON.parse(process.env.VUE_APP_OMS_WITH_MAARG || "[]");
  return appsWithMaarg.includes(getAppHandle(handleOrUrl));
}

export { App, appInfo, isMaargLogin, isOmsWithMaarg, showToast }
