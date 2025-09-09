// #ifdef H5
import service from '../wechat/officialAccount';
// #endif

// #ifdef MP-WEIXIN
import service from '../wechat/miniProgram';
// #endif

// #ifdef APP-PLUS
import service from '../wechat/openPlatform';
// #endif

// #ifdef MP-ALIPAY
import service from '../alipay/miniProgram';
// #endif

const platformService = service;

export default platformService;
