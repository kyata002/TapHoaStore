# TapHoaStore

Ứng dụng web bán hàng tạp hóa (sách & đồ ăn) với **Nuxt.js 3** và **Firebase**.

## 🚀 Cài đặt

### 1. Clone và cài đặt dependencies

```bash
# Cài đặt tất cả dependencies
npm run install:all
```

### 2. Cấu hình Firebase

1. Vào [Firebase Console](https://console.firebase.google.com/)
2. Tạo project mới hoặc sử dụng project có sẵn
3. Bật **Authentication** (Email/Password)
4. Bật **Firestore Database**
5. Bật **Storage**
6. Lấy config từ **Project Settings > Web App**

### 3. Tạo file .env

```bash
# Trong thư mục cms/ và web/
cp .env.example .env
```

Điền các giá trị Firebase config vào file `.env`.

### 4. Tạo tài khoản Admin (Firebase Console)

1. Vào **Authentication > Users**
2. Thêm user với email/password
3. Vào **Firestore > users** collection
4. Thêm document với user UID và `role: "admin"`

## 🏃 Chạy Development

```bash
# Chạy Web App (khách hàng) - http://localhost:3000
npm run dev:web

# Chạy CMS (admin) - http://localhost:3001
npm run dev:cms
```

## 📁 Cấu trúc

```
TapHoaStore/
├── cms/                    # Admin CMS
│   ├── pages/              # Dashboard, Products, Orders, Users
│   ├── stores/             # Pinia stores
│   └── layouts/            # Admin layout
├── web/                    # Customer Web App
│   ├── pages/              # Home, Products, Cart, Checkout
│   ├── stores/             # Pinia stores
│   └── components/         # ProductCard, etc.
└── shared/                 # Shared types & utils
```

## ✨ Tính năng

### CMS (Admin)
- 📊 Dashboard thống kê
- 📦 Quản lý sản phẩm (CRUD)
- 🛒 Quản lý đơn hàng
- 👥 Quản lý người dùng

### Web App (Khách hàng)
- 🏠 Trang chủ với sản phẩm nổi bật
- 📚🍕 Danh sách sản phẩm theo danh mục
- 🔍 Tìm kiếm & lọc sản phẩm
- 🛒 Giỏ hàng
- 📝 Thanh toán & đặt hàng
- 🔐 Đăng ký/Đăng nhập

## 🛠 Tech Stack

- **Frontend**: Nuxt 3, Vue 3, TypeScript
- **Styling**: Tailwind CSS
- **State**: Pinia
- **Backend**: Firebase (Auth, Firestore, Storage)
