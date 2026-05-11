<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import api, { getToken, removeToken } from '@/api'
import Swal from 'sweetalert2'
import TodoForm from '@/components/TodoForm.vue'
import TodoList from '@/components/TodoList.vue'

const router = useRouter()
const username = ref('')

//取得資料
const todos = ref([])
const getTodos = async () => {
  const res = await api.get('/todos/')
  console.log(res)
  todos.value = res.data.data
}

onMounted(async () => {
  if (!getToken()) {
    router.push('/')
    return
  }
  try {
    const res = await api.get('/users/checkout')
    username.value = res.data.nickname
    await getTodos()
  } catch (error) {
    Swal.fire('請重新登入', error.response?.data?.message || '發生未知錯誤', 'error')
    router.push('/')
  }
})

//改變完成狀態
const handleChangeStatus = async (id) => {
  try {
    await api.patch(`/todos/${id}/toggle`)
    await getTodos()
  } catch (error) {
    Swal.fire('更新失敗', error.response?.data?.message || '發生未知錯誤', 'error')
  }
}
//取得文字
const content = ref('')
//修改文字
const handleChangeContent = (value) => {
  content.value = value
}
//加入todo
const handleAddTodo = async () => {
  if (!content.value || !content.value.trim()) {
    Swal.fire('提醒', '請輸入待辦內容', 'warning')
    return
  }
  try {
    await api.post('/todos/', { content: content.value })
    content.value = ''
    await getTodos()
  } catch (error) {
    Swal.fire('新增失敗', error.response?.data?.message || '發生未知錯誤', 'error')
  }
}
//移除todo

const handleRemoveTodo = async (id) => {
  const result = await Swal.fire({
    title: '確定要刪除嗎?',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: '確定',
    cancelButtonText: '取消',
  })
  if (!result.isConfirmed) return
  try {
    await api.delete(`/todos/${id}`)
    await getTodos()
  } catch (error) {
    Swal.fire('刪除失敗', error.response?.data?.message || '發生未知錯誤', 'error')
  }
}

//登出
const handlelogout = async () => {
  try {
    await api.post('/users/sign_out')
    removeToken()
    Swal.fire({
      title: '恭喜登出成功',
      text: '將自動前往登入畫面',
      icon: 'success',
    })
    router.push('/')
  } catch (error) {
    Swal.fire('登出失敗', error.response?.data?.message || '發生未知錯誤', 'error')
  }
}

//篩選狀態
const filterStatus = ref('all')
//取出資料
const handleFilterStatus = (value) => {
  filterStatus.value = value
}
//篩選正確的todo
const filterTodos = computed(() => {
  if (filterStatus.value === 'incomplete') {
    return todos.value.filter((todo) => todo.status === false)
  } else if (filterStatus.value === 'completed') {
    return todos.value.filter((todo) => todo.status === true)
  } else {
    return todos.value
  }
})
//計算未完成todo
const incompleteTodoLength = computed(() => {
  return todos.value.filter((todo) => todo.status === false).length
})
</script>
<template>
  <div id="todoListPage" class="bg-half">
    <nav>
      <h1><a href="#">ONLINE TODO LIST</a></h1>
      <ul>
        <li class="todo_sm">
          <a href="#"
            ><span>{{ username }}的代辦</span></a
          >
        </li>
        <li><a href="#" @click.prevent="handlelogout">登出</a></li>
      </ul>
    </nav>
    <div class="container todoListPage vhContainer">
      <div class="todoList_Content">
        <TodoForm
          :content="content"
          @change-content="handleChangeContent"
          @add-todo="handleAddTodo"
        />
        <TodoList
          v-if="todos.length"
          :filterTodos="filterTodos"
          :filterStatus="filterStatus"
          :incompleteTodoLength="incompleteTodoLength"
          @filter-status="handleFilterStatus"
          @change-status="handleChangeStatus"
          @remove-todo="handleRemoveTodo"
        />
        <div v-else class="mt-12">
          <h5 class="h5 text-center">目前尚無待辦事項</h5>
          <img src="/empty.png" alt="無待辦事項" />
        </div>
      </div>
    </div>
  </div>
</template>
