<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { publicApi } from '@/api'
import Swal from 'sweetalert2'

const registerForm = ref({
  email: '',
  nickname: '',
  password: '',
  againPassword: '',
})

const router = useRouter()
const handleLogin = async () => {
  try {
    await publicApi.post('/users/sign_up', {
      email: registerForm.value.email,
      password: registerForm.value.password,
      nickname: registerForm.value.nickname,
    })
    Swal.fire({
      title: '恭喜註冊成功',
      text: '將自動前往登入頁面',
      icon: 'success',
    })
    router.push('/')
  } catch (error) {
    Swal.fire('註冊失敗！', error.response?.data?.message || '發生未知錯誤', 'error')
  }
}
</script>
<template>
  <div id="signUpPage" class="bg-yellow">
    <div class="container signUpPage vhContainer">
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
        <form class="formControls" action="index.html">
          <h2 class="formControls_txt">註冊帳號</h2>
          <label class="formControls_label" for="email">Email</label>
          <input
            class="formControls_input"
            type="text"
            id="email"
            name="email"
            placeholder="請輸入 email"
            required
            v-model="registerForm.email"
          />
          <label class="formControls_label" for="name">您的暱稱</label>
          <input
            class="formControls_input"
            type="text"
            name="name"
            id="name"
            placeholder="請輸入您的暱稱"
            v-model="registerForm.nickname"
          />
          <label class="formControls_label" for="pwd">密碼</label>
          <input
            class="formControls_input"
            type="password"
            name="pwd"
            id="pwd"
            placeholder="請輸入密碼"
            required
            v-model="registerForm.password"
          />
          <label class="formControls_label" for="pwd">再次輸入密碼</label>
          <input
            class="formControls_input"
            type="password"
            name="pwd"
            id="pwd"
            placeholder="請再次輸入密碼"
            required
            v-model="registerForm.againPassword"
          />
          <input
            class="formControls_btnSubmit"
            type="button"
            @click="handleLogin"
            value="註冊帳號"
          />
          <RouterLink class="formControls_btnLink" to="/">登入</RouterLink>
        </form>
      </div>
    </div>
  </div>
</template>
