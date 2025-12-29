import request from '@/sheep/request';

const DiyApi = {
  getUsedDiyTemplate: (type) => {
    return request({
      url: '/promotion/diy-template/used',
      method: 'GET',
      params: {
        type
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
