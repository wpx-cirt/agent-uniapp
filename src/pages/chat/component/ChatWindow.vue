<template>
    <view class="chat-message">
        <!--用户信息-->
        <view class="user-message">
            <text>用户发送的信息</text>
        </view>
   
        <!--工具回复的信息-->
        <view class="tool-message">
            <text class="tool-think">分析思考中</text>
            <!--步骤条志-->
            <ToolSteps :tool-list="['第一个','第二个']"></ToolSteps>
        </view>
        <!--模型回复的信息-->
        <view class="ai-message">
            模型回复的消息
        </view>
    </view>
</template>

<script setup lang="ts">
    //步骤条
    import ToolSteps from '@/pages/chat/component/ToolSteps.vue'
</script>

<style scoped>
.chat-message{
    display: flex;
    flex-direction: column;
    margin-top: 0,15px;
}
.user-message{
    margin-top: 30rpx;
    max-width: 70%;
    align-self: flex-end;
}
.user-message text{
    line-height: 1.5;
    background-color: #3a71e8;
    color: #ffffff;
    border-radius: 10rpx;
    padding: 10rpx;
    font-size: 30px;
}
.tool-message{ 
    margin-top: 30rpx;
    background-color: #eeeeee;
    padding: 10rpx;
    border-radius: 10rpx;
    font-size: 30px;
}
.tool-think{
    font-weight: blod;
    color: darkmagenta;
    padding-bottom: 6rpx;
}
.ai-message{ 
    margin-top: 30rpx;
    background-color: #ffffff;
    padding: 10rpx;
    border-radius: 10rpx; 
}

</style>