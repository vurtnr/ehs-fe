import { isDevMode } from '/@/utils/env';
// github repo url
export const GITHUB_URL = 'https://github.com/anncwb/vue-vben-admin';

// vue-vben-admin-next-doc
export const DOC_URL = 'https://vvbin.cn/doc-next/';

// site url
export const SITE_URL = 'https://vvbin.cn/next/';

// project address url
export const PROJECT_ADDRESS_URL = 'https://gitee.com/skysong/coffee-boot';

// 如果打包发布此处需设置false 如果本地运行此处需设置true 设置true不会走统一认证
// export const DEVELOPMENT = true
export const DEVELOPMENT = isDevMode() ? true : false;
