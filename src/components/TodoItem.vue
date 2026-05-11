<script setup>
import { defineProps, defineEmits } from 'vue'
const props = defineProps({
  todo: {
    type: Object,
    required: true,
  },
})
const emits = defineEmits(['change-status', 'remove-todo'])
const handleChangeStatus = (id) => {
  emits('change-status', id)
}
const handleRemoveTodo = (id) => {
  emits('remove-todo', id)
}
</script>
<template>
  <li>
    <label class="todoList_label">
      <input
        class="todoList_input"
        type="checkbox"
        :checked="props.todo.status"
        @change="handleChangeStatus(props.todo.id)"
      />
      <span>{{ props.todo.content }}</span>
    </label>
    <a href="#" @click.prevent="handleRemoveTodo(props.todo.id)">
      <i class="fa fa-times"></i>
    </a>
  </li>
</template>
