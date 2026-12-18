<script setup>
import stepsBase from './base.vue'
import alignCenter from './center.vue'
import icons from './icons.vue'
import icons2 from './icons2.vue'
</script>
<style>
button {
  margin-right: 10px;
  margin-bottom: 10px;
}
</style>

# Steps 步骤条

## 基本使用

<preview comp-name="steps" demo-name="base">
  <stepsBase/>
</preview>

## 居中展示

<preview comp-name="steps" demo-name="center">
  <alignCenter />
</preview>

## 自定义图标1

<preview comp-name="steps" demo-name="icons">
  <icons/>
</preview>

## 自定义图标2

<preview comp-name="steps" demo-name="icons2">
  <icons2/>
</preview>
