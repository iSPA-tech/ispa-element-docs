---
summary: "Chuyển đổi giữa các panel nội dung dùng chung một vị trí trên trang, với thanh các tab ở phía trên."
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

Đặt một `i-tab-panel` vào slot cho mỗi tab. Tabs đọc các panel của mình, nên `v-for` và `v-if` hoạt động như trên bất kỳ phần tử nào. `key` của một panel là id của nó: `<i-tab-panel key="profile" tab="Profile">`, giống `a-tab-pane`, nên codemod không đổi tên nó. Panel không có `key` sẽ lấy vị trí của nó làm key.

```vue
<i-tabs v-model="tab" @change="load">
  <i-tab-panel key="profile" tab="Profile">...</i-tab-panel>
  <i-tab-panel key="billing" tab="Billing" disabled>...</i-tab-panel>
</i-tabs>
```

## Giá trị

`v-model` giữ `key` của panel đang chọn, theo đúng kiểu dữ liệu mà trang đã đặt cho key. Khi chọn một tab, component phát `update:modelValue`, rồi `change`, cả hai đều kèm key. Chọn lại tab đang được chọn thì không phát gì. Các key được so sánh dưới dạng văn bản, nên key `1` và model `'1'` khớp nhau. Khi không có `v-model`, tabs tự giữ lựa chọn của mình và bắt đầu ở tab khả dụng đầu tiên.

## Panel

Chỉ panel đang chọn được hiển thị. Một panel được dựng ở lần đầu tiên nó được chọn rồi được giữ lại ở trạng thái ẩn, nên biểu mẫu hay biểu đồ bên trong nó giữ nguyên trạng thái khi người dùng chuyển sang tab khác. Đây là mặc định của ant-design. `destroyInactiveTabPane` không có chỗ dùng trong trang quản trị và không được hỗ trợ.

## Kích thước và kiểu

`size` theo thang kích thước của control: `small`, `middle` và `large` của ant-design tương ứng với `xs`, `base` và `lg`; codemod sẽ ghi các giá trị này. `type="card"` vẽ các tab thành những ô trên một thanh có nền nhạt. `editable-card` (các nút thêm và xóa) không được hỗ trợ.

## Bàn phím

ant-design 4.2.6 đưa mọi tab vào thứ tự Tab và kích hoạt một tab bằng Enter hoặc Space; phím mũi tên của nó chỉ hoạt động trong menu tràn. Các tab này giữ Enter và Space, đồng thời thêm mẫu thiết kế trong hướng dẫn WAI-ARIA authoring: thanh tab là một điểm dừng Tab duy nhất (ở tab đang chọn), phím mũi tên di chuyển focus và quay vòng, còn Home và End đi đến hai đầu. Phím mũi tên chỉ di chuyển focus; Enter hoặc Space mới chọn (kích hoạt thủ công), nên việc đi dọc thanh tab không tải mọi panel trên đường đi. Các tab disabled bị bỏ qua. Thanh tab tự cuộn ngang bên trong nó khi các tab không vừa; không có menu tràn.

## Đặt tên

Hãy đặt tên cho thanh tab bằng `aria-label` hoặc `aria-labelledby` trên phần tử gốc khi một trang có nhiều hơn một bộ tab.

## Hiệu ứng expressive

Với `data-motion="expressive"` (chỉ kiểu line), một thanh chỉ báo dạng đường trượt bên dưới tab đang chọn (`translate-x-(--x)`, `duration-base`) và thay cho đường gạch chân riêng của tab. Thanh chỉ báo chỉ được hiển thị khi công tắc đang bật và hệ điều hành không yêu cầu giảm chuyển động. Blade hiển thị thanh chỉ báo ở trạng thái ẩn trong thanh tab (nên trang không thay đổi khi không bật công tắc hoặc không có JavaScript); `ispaTabs` hiển thị nó trong cùng các điều kiện đó và đặt `data-sliding` lên thanh tab, thuộc tính này bỏ đường gạch chân riêng của các tab.
