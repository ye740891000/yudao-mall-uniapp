import request from '@/sheep/request';
// vue3的
const BargainApi = {
  // 活动砍价活动列表
  getBargainActivityList: (params) => {
    return request({
      url: '/promotion/bargain-activity/page',
      method: 'GET',
	  params,
    });
  },
  // 活动砍价记录概要
  getActivitySuccess: () => {
    return request({
      url: '/promotion/bargain-record/get-summary',
      method: 'GET',
    });
  },
};
export default BargainApi;