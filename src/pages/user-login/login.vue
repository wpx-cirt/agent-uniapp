<template>
    <image
        class="login-image"
        src="/src/static/login-new.jpg"
        mode="scaleToFill"
    />
    <text class="login-text">登录开启你的智能旅行</text>
    <view class="login-view">
        <button open-type="chooseAvatar" id="avatar-button" @chooseAvatar="chooseAvatar">
            <image
                class="avatar"
                src="/src/static/touxiang.png"
            />
        </button>
        <form class="form-submit" @submit="formSubmit">
            <input
                type="nickname"
                placeholder="请输入昵称"
                class="weui-input"
            />
            <button
               form-type="submit"
               class="submit-button"
            >
                登录
            </button>
        </form>
    </view>
</template>

<script lang="ts" setup>
import { reactive } from 'vue'
//临时存储头像昵称
const userInfo = reactive({
    avatarUrl: '',
    nickname: ''
})
//获取头像
const chooseAvatar = (event:{detail:{avatarUrl:string}}) => {
    userInfo.avatarUrl = event.detail.avatarUrl
}

    const formSubmit = () => {
        // uni.login({
        //     success: (code) => {
        //         console.log(code);
        //     },
        //     fail: (err) => {
        //         console.log(err);
        //     }
        // })
    }
</script>


<style>
    page {
        background-color: #f5f5f5;
    }
    .login-image {
        width: 100%;
        padding-top: 110rpx;
    }
    .login-text {
        font-weight: bold;
        /**字体颜色 */
    }
    .login-view {
        display: flex;
        flex-direction: column;
        align-items: center;
    }
    #avatar-button,
    .avatar {
        width: 150rpx;
        height: 150rpx;
        border-radius: 50%;
    }
    .form-submit { 
        width: 100%;
    }
    .weui-input {
        padding: 20rpx;
        margin: 20rpx;
        border-bottom: 1px solid #f2f2f2;

    }
    .submit-button { 
        background-color: #007aff;
        padding: 15rpx 0;
        margin: 55rpx 20rpx 0 20rpx;
    }
</style>
