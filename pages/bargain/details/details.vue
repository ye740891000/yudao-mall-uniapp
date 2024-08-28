<template>
	<s-layout title="砍价详情">
		<view class="box1">
			<image class="deImge1" src="../../../static/bargain/de-img2png.png"></image>
			<view class="cont">
				
			</view>
		</view>
		<view class="box">
			<view class="boxCont">
				
			</view>
		</view>
	</s-layout>
</template>

<script setup>
	import {
		onLoad
	} from '@dcloudio/uni-app';
	onLoad((options) => {
		console.log(options.id);
	});
</script>

<style lang="scss" scoped>
	.box1 {
		width: 750rpx;
		height: 380rpx;
		position: relative;
	}

	.deImge1 {
		width: 750rpx;
		height: 380rpx;
		position: absolute;
		top: 0;
	}
	.cont{
		width: 650rpx;
		height: 300rpx;
		background-color: rebeccapurple;
		position: absolute;
		top: 300rpx;
		left: 50rpx;
	}
	.box{
		width:750rpx;
		height:66.2vh;
		margin-top: -1rpx;
		background-color: #E93323;
	}
	.boxCont{
		width: 691rpx;
		height: 300rpx;
		margin: 0 auto;
		background-color: white;
	}
</style>