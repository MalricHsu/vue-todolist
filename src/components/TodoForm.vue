<script setup>
import { defineProps, defineEmits } from 'vue'
const props = defineProps({
  content: { type: String, required: true },
})

const emits = defineEmits(['change-content', 'add-todo'])
const handleChangeContent = (e) => {
  emits('change-content', e.target.value)
}

const handleAddTodo = () => {
  emits('add-todo')
}
</script>
<template>
  <div class="inputBox">
    <input
      type="text"
      placeholder="請輸入待辦事項"
      :value="props.content"
      @change="handleChangeContent"
    />
    <a href="#" @click.prevent="handleAddTodo">
      <i class="fa fa-plus"></i>
    </a>
  </div>
</template>
