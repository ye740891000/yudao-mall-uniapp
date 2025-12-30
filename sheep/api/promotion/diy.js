import request from '@/sheep/request';

const DiyApi = {
  getUsedDiyTemplate: (platform) => {
    return request({
      url: '/promotion/diy-template/used',
      method: 'GET',
      params: {
        platform
      },
      custom: {
        showError: false,
        showLoading: false,
      },
    });
  },
  getDiyTemplate: (id) => {
    return request({
      url: '/promotion/diy-template/get',
      method: 'GET',
      params: {
        id
      },
      custom: {
        showError: false,
        showLoading: false,
      },
    });
  },
  getDiyPage: (id) => {
    return request({
      url: '/promotion/diy-page/get',
      method: 'GET',
      params: {
        id
      }
    });
  },
};

export default DiyApi;
