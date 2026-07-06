<script setup lang="ts">
import { onLaunch, onShow, onHide } from "@dcloudio/uni-app";
onLaunch(() => {
  //获取胶囊按钮的坐标
  const buttonPosition=uni.getStorageSync('buttonPosition');
  //如果获取不到胶囊按钮的坐标，则获取胶囊按钮的坐标
  if(!buttonPosition) {
    const res=uni.getMenuButtonBoundingClientRect();
    console.log(res);    
    // 保存胶囊按钮的坐标,存储到本地,存进去的是个对象
    uni.setStorageSync('buttonPosition', res);
  }
});
</script>
<style>
view,
text,
image {
  display: block;
}
button{
  padding: 0;
  margin: 0;
  line-height: inherit;
  background: white;
}
</style>
