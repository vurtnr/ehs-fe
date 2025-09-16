export enum PageEnum {
  // basic login path
  BASE_LOGIN = '/login',
  // basic home path
  BASE_HOME = '/dashboard',
  // error page path
  ERROR_PAGE = '/exception',
  // error log page path
  ERROR_LOG_PAGE = '/error-log/list',
  // basic hiddenDanger
  BASE_DANGER = '/hiddenDanger/:hiddenDangerNo',
  //redirect url  http%3A%2F%2Fhazardmanager.trinasolar.com%2Fadmin
  //logout url
  // LOG_OUT = 'https://oauth.trinasolar.com/oauthserver/oauth/authorize?response_type=code&client_id=ehs-parp&state=acdc69b2-65f4-ee02-8c80-279eccddcb53&redirect_uri=http%3A%2F%2F10.40.38.73%2Fadmin'
}
export const PageWrapperFixedHeightKey = 'PageWrapperFixedHeight';
