<!-- 商品信息：满减送等营销活动的弹窗 -->
<template>
  <su-popup :show="show" type="bottom" round="20" @close="emits('close')" showClose>
    <view class="model-box">
      <view class="title ss-m-t-16 ss-m-l-20 ss-flex">优惠</view>
      <scroll-view
        class="model-content ss-m-t-50"
        scroll-y
        :scroll-with-animation="false"
        :enable-back-to-top="true"
      >
        <view class="actBox" v-for="item in state.activityInfo" :key="item.id">
          <view class="boxCont ss-flex ss-col-top ss-m-b-40" @tap="onGoodsList(item)">
            <view class="model-content-tag ss-flex ss-row-center">活动</view>
            <view class="ss-m-l-20 model-content-title ss-flex-1">
              <view class="contBu ss-m-b-24" v-for="rule in state.activityMap[item.id]?.rules" :key="rule">
                {{ formatRewardActivityRule(state.activityMap[item.id], rule) }}
              </view>
			  <view class="contBu ss-m-b-24">
			  	2024.08.05-2025.10.10
			  </view>
            </view>
            <text class="cicon-forward" />
          </view>
        </view>
      </scroll-view>
    </view>
  </su-popup>
</template>
<script setup>
  import sheep from '@/sheep';
  import { computed, reactive, watch } from 'vue';
  import RewardActivityApi from '@/sheep/api/promotion/rewardActivity';
  import { formatRewardActivityRule } from '@/sheep/hooks/useGoods';

  const props = defineProps({
    modelValue: {
      type: Object,
      default() {},
    },
    show: {
      type: Boolean,
      default: false,
    },
  });
  const emits = defineEmits(['close']);
  const state = reactive({
    activityInfo: computed(() => props.modelValue),
    activityMap: {}
  });
  console.log('shuju',state)
  watch(
    () => props.show,
    () => {
      // 展示的情况下，加载每个活动的详细信息
      if (props.show) {
        state.activityInfo?.forEach(activity => {
          RewardActivityApi.getRewardActivity(activity.id).then(res => {
            if (res.code !== 0) {
              return;
            }
            state.activityMap[activity.id] = res.data;
          })
        });
      }
    },
  );

  function onGoodsList(e) {
    sheep.$router.go('/pages/activity/index', {
      activityId: e.id,
    });
  }
</script>
<style lang="scss" scoped>
  .model-box {
    height: 60vh;
    .title {
	justify-content: center;
      font-size: 36rpx;
      height: 80rpx;
      font-weight: bold;
      color: #333333;
    }
  }
  .model-content {
	  height: 300rpx;
    padding: 0 20rpx;
    box-sizing: border-box;
	background-color: red;
    .model-content-tag {
      // background: rgba(#ff6911, 0.1);
      font-size: 35rpx;
      font-weight: 500;
      color: #ff6911;
      line-height: 150rpx;
      width: 150rpx;
      height: 150rpx;
	  text-align: center;
      // border-radius: 5rpx;
    }
    .model-content-title {
	  height: 150rpx;
      font-size: 26rpx;
      font-weight: 500;
      color: #333333;
	  background-color: gold;
	  overflow: hidden;
    }
    .cicon-forward {
      font-size: 28rpx;
      color: #999999;
    }
  }
  
  // 新增的
  .actBox{
	  width: 700rpx;
	  height: 150rpx;
	  background-color: #fff2f2;
	  margin: 10rpx auto;
	  border-radius: 10rpx;
  }
  .boxCont{
	  width: 700rpx;
	  height: 150rpx;
	  align-items: center;
  }
  .contBu{
	  height: 75rpx;
	  line-height: 75rpx;
  }
</style>
