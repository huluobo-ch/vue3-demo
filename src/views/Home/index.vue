<template>
  <div class="home">
    <!-- 头部轮播图 -->
    <el-carousel trigger="click" height="130px">
      <el-carousel-item v-for="item in carouselList" :key="item.src">
        <img class="single-item-img" :src="item.src" alt="">
      </el-carousel-item>
    </el-carousel>
    <div class="home-main-wrapper">
      <div class="home-main-left">
        <h4>全球汽车产销</h4>
      </div>
      <div class="home-main-right">
        <div class="right-item">
          <h5>最新数据</h5>
        </div>
        <div class="rank-item">
          <rankList
            title="销量排行"
          ></rankList>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import img1 from '@/assets/home/img1.png'
import img2 from '@/assets/home/2.png'
import rankList from './components/rankList.vue'

const carouselList = ref([
  {
    src: img1
  },
  {
    src: img2
  }
])
</script>
<style lang="scss" scoped>
.el-carousel {
  border-radius: 10px;
  margin-bottom: 10px;
  .single-item-img {
    height: 100%;
    width: 100%;;
  }
}
.home-main-wrapper {
  border-radius: 10px;
  display: flex;
}
.home-main-right {
  flex-basis: 250px;
  flex-shrink: 0;
  margin-left: 10px;
  .right-item {
    padding: 12px 16px;
    border-radius: 10px;
    border: 1px solid rgb(255 255 255);
    margin-bottom: 10px;
  }
  .rank-item {
    padding: 12px 16px;
    border-radius: 10px;
    margin-bottom: 10px;
    border: 1px solid #ccc;
    background: #fff;
  }
}
.home-main-left {
  flex: 1;
  background: #fff;
  border-radius: 10px;
  padding: 20px;
}
</style>
    