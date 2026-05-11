<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { publicApi, setToken } from '@/api'
import Swal from 'sweetalert2'

const loginForm = ref({
  email: '',
  password: '',
})

const router = useRouter()
const handleLogin = async () => {
  try {
    const res = await publicApi.post('/users/sign_in', {
      email: loginForm.value.email,
      password: loginForm.value.password,
    })
    const { token, exp } = res.data
    setToken(token, exp)
    await Swal.fire({
      title: '恭喜登入成功',
      text: '將自動前往Todo畫面',
      icon: 'success',
    })
    router.push('/todo')
  } catch (error) {
    Swal.fire('登入失敗！', error.response?.data?.message || '發生未知錯誤', 'error')
  }
}
</script>
<template>
  <div id="loginPage" class="bg-yellow">
    <div class="container loginPage vhContainer">
      <div class="side">
        <a href="#"
          ><img
            class="logoImg"
            src="https://raw.githubusercontent.com/hexschool/2022-web-layout-training/main/todolist/logo.png"
            alt=""
        /></a>
        <img
          class="d-m-n"
          src="https://raw.githubusercontent.com/hexschool/2022-web-layout-training/main/todolist/img.png"
          alt="workImg"
        />
      </div>
      <div>
        <form class="formControls" @submit.prevent="handleLogin">
          <h2 class="formControls_txt">最實用的線上代辦事項服務</h2>
          <label class="formControls_label" for="email">Email</label>
          <input
            class="formControls_input"
            type="text"
            id="email"
            name="email"
            placeholder="請輸入 email"
            required
            v-model="loginForm.email"
          />
          <span v-if="loginForm.email.length === 0">此欄位不可留空</span>
          <label class="formControls_label" for="pwd">密碼</label>
          <input
            class="formControls_input"
            type="password"
            name="pwd"
            id="pwd"
            placeholder="請輸入密碼"
            required
            v-model="loginForm.password"
          />
          <input class="formControls_btnSubmit" type="submit" value="登入" />
          <RouterLink class="formControls_btnLink" to="/register">註冊帳號</RouterLink>
        </form>
      </div>
    </div>
  </div>
</template>
