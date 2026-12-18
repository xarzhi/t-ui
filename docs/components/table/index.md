<script setup>
import Base from './base.vue'
import zebra from './zebra.vue'
import bordered from './bordered.vue'
import customRender from './customRender.vue'
</script>

# Table 表格

## 基础使用
`columns`提供列字段配置，`dataSource`提供数据源

<preview comp-name="table" demo-name="base">
  <Base/>
</preview>


## 斑马纹

<preview comp-name="table" demo-name="zebra">
  <zebra/>
</preview>

## 带边框

<preview comp-name="table" demo-name="bordered">
  <bordered/>
</preview>


## 自定义渲染内容

<preview comp-name="table" demo-name="customRender">
  <customRender/>
</preview>
