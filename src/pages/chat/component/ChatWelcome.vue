<template>
    <!--欢迎界面--->
    <view class="welcome-view">
        <image
            class="welcome-image"
            src="/src/static/lvxing-logo.png"
            mode="widthFix"  
        />
        <text class="welcome-text">我是你的智能行程助手</text>
    </view>
    <view class="chat-problem">
        <view class="item-problem"  v-for="(item, index) in itemData" :key="index">
            <image
                :src="item.icon"
                mode="widthFix"
            />
            <text class="item-title">{{item.title}}}</text>
            <text class="item-blurd">{{item.title}}</text>
        </view>
    </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import icona from "@/static/icon-a.png";
import iconb from "@/static/icon-b.png";
import iconc from "@/static/icon-c.png";
import icond from "@/static/icon-d.png";

const itemData=ref([
    {
        icon:icona,
        title:"为我发现目的地",
        content:"寒假人少景美的目的地",
        problem:"为我推荐几个适合寒假旅游人少景美的国内目的地"
    },
    {
        icon:iconb,
        title:"为我找便宜高铁票",
        content:"高铁优惠购票指南",
        problem:"帮我查询近期从大理到丽江的高铁票,并推荐最便宜的方案"
    },
    {
        icon:iconc,
        title:"为我规划行程",
        content:"智能个性化形成推荐",
        proroblem:"昆明到丽江,两日游,为我规划一个行程"
    },
    {
        icon:icond,
        title:"为我查询目的地的天气",
        content:"实时天气出行参考",
        problem:"帮我查询一下近期成都的天气,并告诉我是否适合出行"
    }
])

</script>

<style>
.welcome-view{
    display: flex;
    flex-direction: column;
    align-items: center;
    padding-top: 200rpx;
}
.welcome-image{
    width: 200rpx;
}
.welcome-text{
    font-size: 40rpx;
    font-weight: bold;
    color: #333;
}
.chat-problem{
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    grid-gap: 20rpx;
    margin:0 20rpx;
    padding-top:100rpx;
}
.chat-problem image{
    width: 60rpx;
}
.item-problem{
    display: flex;  /*给盒子里面的元素开启弹性布局,让文字和图片能够弹性排列*/
    flex-direction: column;  /*盒子里面的元素垂直居中,从上到下排列*/
    align-items: center;
    background-color: cyan;
    border-radius: 15rpx;
    border: 1rpx solid #ffffff;
    padding: 25rpx 0;
}
.item-title{
    font-weight: bold;
    padding: 15rpx 0;
}
.item-blurd{
    font-size: 26rpx;
    color: #8b949b;
}
</style>