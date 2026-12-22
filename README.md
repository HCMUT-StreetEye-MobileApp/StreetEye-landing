# StreetEye Landing Page (Assignment 3 Release)

Trang giới thiệu và phân phối bản APK Android 13 cho ứng dụng **StreetEye** (GitHub Pages tĩnh — mở trực tiếp `index.html`, không cần bước build).

## Cấu hình dữ liệu phát hành tập trung

Mọi thông tin chờ cập nhật trước khi nộp bản cuối cùng đều nằm tập trung tại **`release-config.js`**:
- `version`, `releaseDate`, `apkFileName`, `apkFileSize`, `apkSha256`
- `apkDownloadUrl`: link tải trực tiếp tệp APK Android 13 (khi để rỗng sẽ tự trỏ tới trang GitHub Releases kèm thông báo rõ ràng)
- `feedbackFormUrl`: link Google Form khảo sát người dùng thử nghiệm (mặc định mở GitHub Issues khi chưa gắn form)
- `screenshots`: 4 slot ảnh chụp màn hình APK thật (`routePreview`, `heroNavigation`, `quickFlag`, `postRide`). Thả ảnh chụp thiết bị thật vào `assets/apk/`, cập nhật `realSrc` và đổi `isRealApk: true`.

## Xem nhanh trên máy

```bash
python -m http.server 8090
```
Sau đó mở `http://localhost:8090`.
