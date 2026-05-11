<script setup>
import { defineProps, defineEmits } from 'vue'
import TodoItem from './TodoItem.vue'
const props = defineProps({
  filterTodos: {
    type: Array,
    required: true,
  },
  filterStatus: {
    type: String,
    required: true,
  },
  incompleteTodoLength: {
    type: Number,
    required: true,
  },
})
const emits = defineEmits(['filter-status', 'change-status', 'remove-todo'])
const handleFilterStatus = (value) => {
  emits('filter-status', value)
}
</script>
<template>
  <div class="todoList_list">
    <ul class="todoList_tab">
      <li>
        <a
          href="#"
          :class="{ active: props.filterStatus === 'all' }"
          @click.prevent="handleFilterStatus('all')"
          >全部</a
        >
      </li>
      <li>
        <a
          href="#"
          :class="{ active: props.filterStatus === 'incomplete' }"
          @click.prevent="handleFilterStatus('incomplete')"
          >待完成</a
        >
      </li>
      <li>
        <a
          href="#"
          :class="{ active: props.filterStatus === 'completed' }"
          @click.prevent="handleFilterStatus('completed')"
          >已完成</a
        >
      </li>
    </ul>
    <div class="todoList_items">
      <ul v-for="todo in props.filterTodos" :key="todo.id" class="todoList_item">
        <TodoItem
          :todo="todo"
          @change-status="emits('change-status', $event)"
          @remove-todo="emits('remove-todo', $event)"
        />
      </ul>
      <div class="todoList_statistics">
        <p>{{ props.incompleteTodoLength }}個未完成項目</p>
      </div>
    </div>
  </div>
</template>
