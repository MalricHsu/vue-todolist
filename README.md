# 📝 Vue 3 Todo List API

這是一個使用 Vue 3 串接 API 的待辦事項管理應用程式。包含了完整的使用者註冊、登入功能，以及 Todo List 的增刪查改與過濾功能。

## 🚀 技術棧 (Tech Stack)

- **前端框架**: [Vue 3](https://vuejs.org/) (Composition API)
- **建構工具**: [Vite](https://vitejs.dev/)
- **路由管理**: [Vue Router](https://router.vuejs.org/)
- **HTTP 客戶端**: [Axios](https://axios-http.com/)
- **彈窗反饋**: [SweetAlert2](https://sweetalert2.github.io/)
- **程式碼規範**: ESLint, Prettier, Oxlint

## ✨ 核心功能 (Features)

- **身份驗證 (Authentication)**:
  - 使用者註冊與登入功能。
  - 使用 Cookie 儲存 Token。
  - 使用 Axios 攔截器 (Interceptors) 自動處理 Authorization Header。
  - Token 失效自動跳轉至登入頁面。
- **待辦事項管理 (Todo Management)**:
  - 新增待辦事項。
  - 刪除待辦事項。
  - 切換待辦事項完成狀態。
- **過濾功能 (Filtering)**:
  - 依照「全部」、「待完成」、「已完成」進行過濾。
- **響應式設計 (Responsive UI)**:
  - 適配不同裝置螢幕。
  - 使用 SweetAlert2 提供友善的操作反饋。

## 🛠️ 專案設定 (Project Setup)

### 1. 安裝依賴

```sh
npm install
```

### 2. 環境變數設定

在根目錄建立 `.env` 檔案，並設定 API 的 Base URL：

```env
VITE_API_BASE_URL=您的API網址
```

### 3. 開發環境運行

```sh
npm run dev
```

### 4. 編譯與打包

```sh
npm run build
```

### 5. 程式碼檢查

```sh
npm run lint
```

## 📁 目錄結構 (Folder Structure)

```text
src/
├── api/            # API 串接相關設定 (Axios 實例、攔截器)
├── assets/         # 靜態資源 (CSS, 圖片)
├── components/     # 共用組件 (TodoItem, TodoList, TodoForm)
├── router/         # 路由配置
├── views/          # 頁面組件 (Login, Register, TodoList)
├── App.vue         # 根組件
└── main.js         # 入口檔案
```

## 🔐 API 說明

本專案透過 `src/api/index.js` 管理 API 請求。

- `publicApi`: 用於登入、註冊等不需驗證的請求。
- `default (api)`: 已配置攔截器，會自動帶入 Token。
