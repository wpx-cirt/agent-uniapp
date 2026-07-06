import {reactive} from "vue";

export const buttonPosition=() => {
    //存储需要的坐标数据
    // const buttonData=reactive({
    //     but_height:"0px",
    //     but_top:"0px",
    //     but_bottom:"0px",
    // })
    //从缓存中获取按钮的坐标数据
    //  uni.getStorageSync 返回 any，TS 无类型提示，写代码无补全、容易写错字段名；
    // 不加断言直接解构 const {height,top,bottom} = xxx，TS 会报错：any 类型不能解构；
    // as {height:number,top:number,bottom:number} 告诉 TS：
    // 我确定这个缓存取出的值一定是包含 height/top/bottom 三个数字字段的对象。
    const {height,top,bottom}=uni.getStorageSync('buttonPosition') as {height:number,top:number,bottom:number}

    return {
        but_height:height+"px",
        but_top:top+"px",
        but_bottom:bottom+10+"px"
    }
}
