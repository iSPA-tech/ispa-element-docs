---
title: Nâng cấp
description: Cách đánh số phiên bản của iSPA Element, phạm vi phiên bản chấp nhận những bản nào, và các thay đổi sau bản 2026.12.18.
---

## Số phiên bản

Mọi package dùng chung một số phiên bản theo dạng `YYYY.M.N`: năm, tháng và số thứ tự tăng dần theo từng bản phát hành trong tháng. Tháng và số thứ tự không có số 0 đứng đầu. `2027.1.1` là một phiên bản hợp lệ; `2027.01.01` thì không, và npm sẽ từ chối.

Hãy cài các package bạn dùng ở cùng một số phiên bản.

## Phạm vi dùng dấu mũ dừng ở cuối năm

Trình quản lý package coi phần đầu của số phiên bản là số major. Vì vậy phạm vi `^2026.12.18` chấp nhận mọi bản phát hành sau đó trong năm 2026 và không chấp nhận bản nào của năm 2027:

| Phạm vi | Chấp nhận `2027.1.1` |
|---|---|
| `^2026.12.18` | Không |
| `~2026.12.18` | Không |
| `>=2026.12.18` | Có |
| `^2026.12.18 \|\| ^2027.1.0` | Có |

Sau bản phát hành đầu tiên của năm mới, bạn cần tự sửa phạm vi, trong `package.json` đối với npm và trong `composer.json` đối với `ispa-tech/element-blade`. Hãy đọc trang này trước: sang năm mới không có nghĩa là có thay đổi phá vỡ tương thích, và mọi thay đổi về hành vi đều được liệt kê tại đây.

## Thay đổi trong bản phát hành sau 2026.12.18

Đây là các thay đổi về hành vi. Không có prop, event hay slot nào bị gỡ bỏ.

**Rule của form.** Rule chỉ ghi `required` nay lại chấp nhận số, boolean, danh sách, ngày hoặc object khi form item có label. Từ bản 2026.12.11 đến 2026.12.18, các giá trị này bị từ chối, xem trang [Xử lý sự cố](/guides/troubleshooting). Nếu bạn đã thêm `type` để tạm khắc phục thì có thể giữ nguyên.

**Popconfirm, khi hàm xử lý confirm trả về một promise bị reject.** Ở React, HTML thuần, Alpine và Blade, bảng xác nhận nay vẫn mở và người dùng có thể bấm OK lần nữa, giống như ở Vue từ trước. Trang nào đang dựa vào việc bảng tự đóng sau khi thất bại thì cần tự đóng bảng.

**Popconfirm cho thao tác có tính phá hủy.** Ở React, HTML thuần, Alpine và Blade, focus nay bắt đầu ở nút Cancel và quay lại nút Cancel sau khi bị reject. Xác nhận thông thường vẫn bắt đầu ở nút OK. Test nào bấm Enter ngay sau khi mở một xác nhận có tính phá hủy thì nay sẽ hủy thao tác đó.

**Popconfirm bị đóng rồi mở lại trong lúc đang chờ kết quả.** Kết quả đến muộn không còn đóng bảng mới hay kết thúc trạng thái chờ của bảng mới (Vue, Alpine, Blade).

**Trường bắt buộc trong Vue.** Control nằm trong `i-form-item` bắt buộc nay có `aria-required="true"`: input, textarea, input số, select, auto-complete, cascader, input OTP và input màu. Nếu bạn tự truyền `aria-required`, giá trị của bạn được ưu tiên.

**Danh sách class của Alpine.** `dist/classes.txt` nay liệt kê thêm các class mà plugin bật tắt từ JavaScript. Dự án làm theo hướng dẫn Blade không cần thay đổi gì.

## Ngừng khuyến nghị

`variant="danger"` trên button đã ngừng được khuyến nghị từ bản 2026.12.17. Hãy đánh dấu thao tác có tính phá hủy bằng prop `danger`: `<i-button danger>`. Giá trị cũ vẫn hoạt động.
