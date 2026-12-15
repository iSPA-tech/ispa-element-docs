---
summary: "Chuyển đổi giữa các panel nội dung dùng chung một vị trí trên trang, với thanh tab ở phía trên."
keyboard:
  - "chuyển focus đến tab khả dụng kế tiếp mà không chọn nó"
  - "chuyển focus đến tab khả dụng liền trước mà không chọn nó"
  - "chuyển focus đến tab khả dụng đầu tiên"
  - "chuyển focus đến tab khả dụng cuối cùng"
  - "chọn tab đang được focus"
  - "vào thanh tab ở tab đang chọn, rồi chuyển tiếp sang panel"
reduced:
  - "đổi ngay lập tức"
---
# Tabs

Đặt một `i-tab-panel` vào slot cho mỗi tab. Tabs đọc các panel của mình, nên `v-for` và `v-if` hoạt động như trên bất kỳ phần tử nào. `key` của panel chính là id của nó, ví dụ `<i-tab-panel key="profile" tab="Profile">`. Panel không có `key` sẽ lấy vị trí của nó làm key.

```vue
<i-tabs v-model="tab" @change="load">
  <i-tab-panel key="profile" tab="Profile">...</i-tab-panel>
  <i-tab-panel key="billing" tab="Billing" disabled>...</i-tab-panel>
</i-tabs>
```

## Giá trị

`v-model` giữ `key` của panel đang chọn, theo đúng kiểu dữ liệu mà trang đã đặt cho key. Khi chọn một tab, component phát `update:modelValue`, rồi `change`. Cả hai đều kèm key. Chọn lại tab đang được chọn thì không phát gì. Các key được so sánh dưới dạng văn bản, nên key `1` và model `'1'` khớp nhau. Khi không có `v-model`, tabs tự giữ lựa chọn và bắt đầu ở tab khả dụng đầu tiên.

## Panel

Chỉ panel đang chọn được hiển thị. Panel được dựng ở lần đầu tiên nó được chọn, rồi được giữ lại ở trạng thái ẩn. Nhờ vậy, biểu mẫu hoặc biểu đồ bên trong giữ nguyên trạng thái khi người dùng chuyển sang tab khác. Đây là hành vi mặc định. `destroyInactiveTabPane` không có chỗ dùng trong trang quản trị và không được hỗ trợ.

## Kích thước và kiểu

`size` theo thang kích thước của control: `xs`, `base` và `lg`. `type="card"` vẽ các tab thành những ô trên một thanh nền nhạt. `editable-card` (có nút thêm và xóa) không được hỗ trợ.

## Bàn phím

Enter hoặc Space kích hoạt một tab. Tabs làm theo mẫu trong hướng dẫn WAI-ARIA authoring. Thanh tab là một điểm dừng Tab duy nhất, đặt ở tab đang chọn. Phím mũi tên di chuyển focus và quay vòng, còn Home và End đưa focus đến hai đầu. Phím mũi tên chỉ di chuyển focus. Enter hoặc Space mới thực sự chọn tab (kích hoạt thủ công). Nhờ vậy, khi đi dọc thanh tab, các panel trên đường đi không bị tải hết. Tab bị disabled được bỏ qua. Nếu các tab không vừa, thanh tab tự cuộn ngang bên trong nó. Không có menu tràn.

## Đặt tên

Khi trên một trang có nhiều hơn một bộ tab, hãy đặt tên cho thanh tab bằng `aria-label` hoặc `aria-labelledby` trên phần tử gốc.

## Hiệu ứng expressive

Khi có `data-motion="expressive"` (chỉ với kiểu line), một thanh chỉ báo dạng đường trượt bên dưới tab đang chọn (`translate-x-(--x)`, `duration-base`). Thanh này thay cho gạch chân riêng của tab. Thanh chỉ báo chỉ hiện khi công tắc đang bật và hệ điều hành không yêu cầu giảm chuyển động.

Blade render thanh chỉ báo ở trạng thái ẩn trong thanh tab, nên trang không đổi khi không bật công tắc hoặc không có JavaScript. `ispaTabs` hiện thanh chỉ báo khi đủ các điều kiện trên, và đặt `data-sliding` lên thanh tab. Thuộc tính này bỏ gạch chân riêng của các tab.
