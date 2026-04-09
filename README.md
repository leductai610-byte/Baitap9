# BÁO CÁO BÀI TẬP BUỔI 9: NAVIGATION & ASYNC STORAGE

## 1. Thông tin sinh viên
* **Họ và tên:** Lê Đức Tài
* **Mã sinh viên:** 23810310296
* **Lớp:** D18CNPM4

---

## 2. Mô tả dự án
Dự án là một ứng dụng React Native (Expo) mô phỏng luồng đăng nhập (Authentication Flow) cơ bản, kết hợp giữa điều hướng màn hình và lưu trữ dữ liệu cục bộ.

**Các công nghệ và kỹ thuật đã sử dụng:**
* **React Navigation:** Kết hợp `Stack Navigation` (cho màn hình Đăng nhập) và `Bottom Tab Navigation` (cho các màn hình chính sau khi đăng nhập).
* **Context API:** Quản lý trạng thái đăng nhập (`isLoggedIn`) toàn cục (Global State) để các màn hình có thể giao tiếp với nhau mà không cần truyền Props phức tạp.
* **AsyncStorage:** Lưu trữ trạng thái đăng nhập vào bộ nhớ vật lý của điện thoại. Giúp ứng dụng ghi nhớ phiên đăng nhập (Tự động vào thẳng màn hình Home ở các lần mở app tiếp theo mà không cần đăng nhập lại).

---

## 3. Cấu trúc thư mục chính
* `/contexts`: Chứa file khởi tạo `AuthContext`.
* `/routers`: Chứa logic điều hướng và xử lý đọc/ghi `AsyncStorage`.
* `/screens`: Chứa giao diện các màn hình (`SignIn`, `Home`, `Profile`).
* `App.js`: Bọc toàn bộ ứng dụng bằng `Context.Provider`.