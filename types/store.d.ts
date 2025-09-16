import { ErrorTypeEnum } from '/@/enums/exceptionEnum';
import { MenuModeEnum, MenuTypeEnum } from '/@/enums/menuEnum';
import { RoleInfo } from '/@/api/sys/model/userModel';

// Lock screen information
export interface LockInfo {
  // Password required
  pwd?: string | undefined;
  // Is it locked?
  isLock?: boolean;
}

// Error-log information
export interface ErrorLogInfo {
  // Type of error
  type: ErrorTypeEnum;
  // Error file
  file: string;
  // Error name
  name?: string;
  // Error message
  message: string;
  // Error stack
  stack?: string;
  // Error detail
  detail: string;
  // Error url
  url: string;
  // Error time
  time?: string;
}

export interface UserInfo {
  //userId, deptId, pswModified
  userId?: string | number;
  username: string;
  realname: string;
  avatar: string;
  desc?: string;
  homePath?: string;
  roles?: RoleInfo[] | Array<string>;
  dashboard?: string;
  deptId?: number;
  pswModified?: string;
  orgId?: number;
  role: RoleInfo[];
}

export interface BeforeMiniState {
  menuCollapsed?: boolean;
  menuSplit?: boolean;
  menuMode?: MenuModeEnum;
  menuType?: MenuTypeEnum;
}

// export interface DashboardSetting {
//   showSettingButton: boolean;
//   headerSetting: {
//     showFullScreen: boolean;
//     showDoc: boolean;
//     showNotice: boolean;
//     showSearch: boolean;
//     needShowLogo: boolean;
//   };
//   menuSetting: {
//     siderHidden: boolean;
//     show: boolean;
//   };
//   multiTabsSetting: {
//     show: boolean;
//   };
//   showBreadCrumb: boolean;
//   showBreadCrumbIcon: boolean;
// }
