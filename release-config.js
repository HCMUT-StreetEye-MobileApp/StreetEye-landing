/**
 * StreetEye Release Configuration (Single Source of Truth)
 * ---------------------------------------------------------------------------
 * Toàn bộ các giá trị chờ dữ liệu thật trước khi nộp Assignment 3 được tập
 * trung tại đúng file này. Khi có bản build APK cuối cùng, ảnh chụp màn hình
 * thật từ máy Android 13 và link Google Form phản hồi, P1 chỉ cần cập nhật
 * các trường có đánh dấu TODO bên dưới — không cần sửa HTML/CSS.
 */
window.STREETEYE_RELEASE_CONFIG = {
  // 1. Thông tin phiên bản phát hành
  version: "v1.0.0+1",
  targetAndroid: "Android 13 (API 33)",
  releaseStageLabel: "Quận 10 & ĐHQG TP.HCM",
  releaseDate: "Đang hoàn thiện bản build APK cuối", // TODO: VD "28/12/2026"

  // 2. Link tải APK độc lập
  // TODO: Dán link tải trực tiếp tệp StreetEye-v1.0.0.apk (GitHub Release asset hoặc link công khai).
  // Khi để chuỗi rỗng "", trang sẽ hiển thị trạng thái chờ link APK cuối và dẫn tới trang GitHub Releases.
  apkDownloadUrl: "",
  apkFileName: "StreetEye-v1.0.0-android13.apk",
  apkFileSize: "Đang cập nhật sau bản build release", // TODO: VD "28,4 MB"
  apkSha256: "", // TODO (tùy chọn): mã SHA-256 kiểm tra toàn vẹn tệp APK

  // 3. Kênh gửi phản hồi người dùng thử nghiệm
  // TODO: Dán link Google Form thu thập phản hồi người dùng thử nghiệm Assignment 3.
  feedbackFormUrl: "",
  feedbackIssuesUrl: "https://github.com/HCMUT-StreetEye-MobileApp/StreetEye-mobile/issues/new",
  feedbackEmail: "", // TODO (tùy chọn): email liên hệ nhóm

  // 4. Liên kết dự án công khai
  githubOrgUrl: "https://github.com/HCMUT-StreetEye-MobileApp",
  githubMobileRepoUrl: "https://github.com/HCMUT-StreetEye-MobileApp/StreetEye-mobile",
  githubReleasesUrl: "https://github.com/HCMUT-StreetEye-MobileApp/StreetEye-mobile/releases",
  figmaPrototypeUrl:
    "https://www.figma.com/proto/skGtZoREBpTuVq56LU25aM/StreetEye-UI-draft?page-id=0%3A1&node-id=17-1410&starting-point-node-id=17%3A1410",
  figmaPostRideUrl:
    "https://www.figma.com/proto/skGtZoREBpTuVq56LU25aM/StreetEye-UI-draft?page-id=0%3A1&node-id=7-572&starting-point-node-id=7%3A572",
  behanceUrl: "https://www.behance.net/gallery/258960639/StreetEye",

  // 5. Slot ảnh chụp màn hình APK thật trên thiết bị Android 13
  // TODO: Chụp 4 màn hình từ APK thật, lưu vào ./assets/apk/ (VD: ./assets/apk/navigation-real.png),
  // điền đường dẫn vào `realSrc` và đổi `isRealApk: true`.
  // Khi `realSrc` rỗng, trang hiển thị minh họa thiết kế v0.3 kèm nhãn trung thực (không giả mạo ảnh thật).
  screenshots: {
    heroNavigation: {
      realSrc: "", // TODO: "./assets/apk/navigation-real.png"
      fallbackSrc: "./assets/navigation.png",
      alt: "Màn hình dẫn đường StreetEye hiển thị thẻ mốc ngã rẽ và cảnh báo ổ gà cách 80 mét.",
      caption: "Dẫn đường & thẻ ảnh mốc ngã rẽ",
      isRealApk: false,
    },
    routePreview: {
      realSrc: "", // TODO: "./assets/apk/route-preview-real.png"
      fallbackSrc: "./assets/route.png",
      alt: "Màn hình xem trước tuyến 15 phút với các điểm nguy hiểm và tuyến thay thế 17 phút tránh ngập.",
      caption: "Xem trước tuyến & điểm nguy hiểm",
      isRealApk: false,
    },
    quickFlag: {
      realSrc: "", // TODO: "./assets/apk/quick-flag-real.png"
      fallbackSrc: "./assets/flag.png",
      alt: "Màn hình báo nhanh một chạm với các lựa chọn ổ gà, ngập nước, công trình và loại khác.",
      caption: "Báo nhanh một chạm trên đường",
      isRealApk: false,
    },
    postRide: {
      realSrc: "", // TODO: "./assets/apk/post-ride-real.png"
      fallbackSrc: "./assets/review.png",
      alt: "Màn hình xem lại chuyến đi hiển thị danh sách các lần xe xóc để xác nhận hoặc bỏ qua.",
      caption: "Xem lại cú xóc cuối chuyến đi",
      isRealApk: false,
    },
  },
};
