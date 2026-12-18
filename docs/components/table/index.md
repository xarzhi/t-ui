<script setup>
import Base from './base.vue'
import zebra from './zebra.vue'
import bordered from './bordered.vue'
import customRender from './customRender.vue'
import height from './height.vue'
import Aligh from './align.vue'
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

## 固定表头
当数据较多时，用于展示
<preview comp-name="table" demo-name="height">
  <height/>
</preview>

## 对齐方式

<preview comp-name="table" demo-name="align">
  <Aligh/>
</preview>
