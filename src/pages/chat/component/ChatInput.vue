<template>
    <!-- 聊天输入框,这个是大的view盒子 --->
    <view class="chat-input">
        <!--管理输入框和发送按钮的盒子-->
        <view class="chat-backdrop">
            <!--输入框盒子-->
            <view class="user-input">
                <!--输入框,fixed固定到一个位置,:auto-height设置输入框高度限制,达到了高度后,生成滚动条-->
                <!-- placeholder-class="textarea-color",给默认输入内容添加样式-->
                <textarea 
                placeholder="请输入内容" 
                fixed  
                maxlength="500"
                :auto-height="autoHeight"
                confirm-type="next"
                :show-comfiemd="false"
                placeholder-class="textarea-color"
                cursor-spacing="20"
                @linechange="lineChange"
                />
            </view>
            <!--发送按钮盒子-->
            <view class="action-button">
               <view>
                    <!--plain按钮镂空,背景色透明-->
                    <button plain class="user-send">
                        <image
                             src="/src/static/send-icon.png"
                             mode="widthFix"
                            class="send-button-image"
                        />
                    </button>
               </view>
            </view>
        </view>
    </view>

</template>

<script setup lang="ts">
import { ref } from 'vue'
//输入框自动增高
const autoHeight = ref(true)
//输入框行数变化
// 这一段是类型标注，告诉 TS：
// 这个自动传进来的 event 对象，结构长这样：
// ts
// {
//   detail: {
//     lineCount: number
//   }
// }
const lineChange=(event:{detail:{lineCount:number}})=>{
   autoHeight.value = event.detail.lineCount >=4? false:true
}
</script>

<style>
.textarea-color {
  color: #a29bf5;
}
.chat-input{
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    padding: 20rpx 20rpx 40rpx 20rpx;
    background-color: #dedfff;
}
.chat-backdrop{
    display: flex;
    justify-content: space-between;
    border: 1rpx solid #9490ef;
    border-radius: 40rpx;
    padding: 20rpx;
    background-color: #faf9fe;
}
.user-input{
    /* 会自动拉伸填满父盒子剩下的空间，不会自适应内容宽度。 */
    flex: 1;
    display: flex;
    align-items: center;
}
.action-button{
    display: flex;
    align-items: flex-end;
}
.action-button image{
    width: 63rpx;
}
button{
    padding:inherit !important;
    margin:inherit !important;
    line-height: inherit !important;
    border: none !important;
    background-color: none !important;
}
.user-send{
    width: 63rpx;
    height: 63rpx;
}
</style>