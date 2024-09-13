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
  // 活动砍价活动详情
  getActivityDetail: (params) => {
    return request({
      url: '/promotion/bargain-activity/get-detail',
      method: 'GET',
	  params,
    });
  },
  //获得砍价记录分页
  getBargainRecordPage: (params) => {
    return request({
      url: '/promotion/bargain-record/page',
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
  // 砍价记录明细
  getActivityRecord: (params) => {
    return request({
      url: '/promotion/bargain-record/get-detail',
      method: 'GET',
	  params,
    });
  },
};
export default BargainApi;