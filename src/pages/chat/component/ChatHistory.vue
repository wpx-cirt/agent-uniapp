<template>
    <view class="modal-backdrop">
       <view class="personal-center">
          <view class="user-info">
            <image
                src="@/static/logo.png"
                mode="aspectFill"
            />
            <text>昵称</text>
          </view>
          <text class="new-chat">开启新对话</text>
          <text class="chat-history">对话历史</text>
          <!--消息列表 -->
          <scroll-view class="scroll-height" scroll-y type="list" enhanced enable-passive>       
            <view class="history-list"> 
                <text class="text-show">12345</text>
            </view>
            <view class="history-list"> 
                <text class="text-show">12345</text>
            </view>
            <view class="history-list"> 
                <text class="text-show">12345</text>
            </view>
            <view class="history-list"> 
                <text class="text-show">12345</text>
            </view>
            <view class="history-list"> 
                <text class="text-show">12345</text>
            </view>
            <view class="history-list">  
                <text class="text-show">12345</text>
            </view>
          </scroll-view>
       </view>
    </view>
</template>

<script setup lang="ts">
import {buttonPosition} from '@/api/component-api';
const {but_bottom}=buttonPosition();
</script>

<style scoped>
.modal-backdrop{
    position: fixed;
    top: v-bind("but_bottom");
    left: 0;
    right: 0;
    bottom: 0;
    background:rgba(0,0,0,0.8);
    z-index: 99;
}
.personal-center{
    background-color: #f8f8f8;
    position: fixed; /*只要写了fixed,都是固定屏幕,top 和 left 值都是相对于屏幕的的 */
    left: 0;
    top: v-bind("but_bottom");  /*距离父盒子的顶部的距离 */
    bottom: 0;
    width: 80%;  /*占整个父盒子的80% */
    z-index: 99;
    animation: slideIn 0.5s forwards; /*forwards 动画结束后，保留最后一帧的样式，不会回弹回初始状态。 */
}
/*动画效果 */
@keyframes slideIn{
    from{  /*开始的时候,移动-80,隐藏*/
        left: -80%;
    }
    to{
        left: 0;
    }
}
.user-info{ 
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 30rpx 0;
}
.user-info image{
    width: 90rpx; 
    height: 90rpx;
    border-radius: 50%;
}
.user-info text{
    font-size: 35rpx;
    font-weight: bold;
    padding-top: 10rpx;
}
.new-chat{
    margin: 45rpx 20rpx;
}
.chat-history{
    margin: 30rpx 20rpx;
    /*border-bottom是底边线 */
    border-bottom: 2rpx solid rgba(218,218,218,0.6);
    padding-bottom: 20rpx;
}
.scroll-height{
    height: 800rpx;
}
.history-list{
    background-color: white;
    border-radius: 10rpx;
    margin:20rpx;
    padding: 20rpx;
}
</style>