---
summary: "Thanh tab để chuyển qua lại giữa các panel nội dung ở cùng một vị trí trên trang."
keyboard:
  - "Chuyển focus đến tab khả dụng kế tiếp mà chưa chọn tab đó."
  - "Chuyển focus đến tab khả dụng liền trước mà chưa chọn tab đó."
  - "Chuyển focus đến tab khả dụng đầu tiên."
  - "Chuyển focus đến tab khả dụng cuối cùng."
  - "Chọn tab đang được focus."
  - "Vào thanh tab ở tab đang chọn, rồi đến nút tạm dừng (khi có autoplay) và panel."
  - "Khi focus ở nút tạm dừng: tạm dừng hoặc tiếp tục tự động chuyển tab."
reduced:
  - "Đổi ngay lập tức."
  - "Không hiển thị."
---
# Tabs

Với mỗi tab, bạn đặt một `i-tab-panel` vào slot. Component tự đọc danh sách panel, nên bạn dùng `v-for` và `v-if` trên panel như trên mọi phần tử khác. `key` là id của panel, ví dụ `<i-tab-panel key="profile" tab="Profile">`. Nếu không có `key`, panel lấy vị trí của mình làm key.

```vue
<i-tabs v-model="tab" @change="load">
  <i-tab-panel key="profile" tab="Profile">...</i-tab-panel>
  <i-tab-panel key="billing" tab="Billing" disabled>...</i-tab-panel>
</i-tabs>
```

## Giá trị

`v-model` giữ `key` của panel đang chọn, đúng kiểu dữ liệu mà trang đã đặt cho key. Khi người dùng chọn một tab, component phát `update:modelValue` rồi `change`, cả hai đều kèm key. Nếu họ chọn lại tab đang mở thì không có event nào. Các key được so sánh dưới dạng chuỗi, nên key `1` khớp với model `'1'`.

Khi không có `v-model`, component tự giữ lựa chọn và bắt đầu ở tab khả dụng đầu tiên. Tab này cũng được hiện khi key không khớp với panel nào, chẳng hạn vì panel đã bị gỡ hoặc key đến từ một liên kết cũ, và lúc đó không có event nào được phát. Trong Blade có `query`, nếu key trên địa chỉ trỏ tới một tab bị disabled thì key đó cũng bị bỏ qua như vậy.

## Panel

Mỗi lúc chỉ có panel đang chọn được hiển thị. Panel được render khi người dùng chọn tab lần đầu, sau đó chỉ bị ẩn đi chứ không bị gỡ, nên form hoặc biểu đồ bên trong giữ nguyên trạng thái khi người dùng chuyển sang tab khác. `destroyInactiveTabPane` không được hỗ trợ vì trang quản trị không cần đến.

## Kích thước và kiểu

`size` theo thang kích thước chung của các ô nhập, gồm `xs`, `base` và `lg`. Với `type="card"`, các tab hiện thành những ô trên một thanh có nền nhạt. Kiểu `editable-card` (có nút thêm và xóa) không được hỗ trợ.

## Bàn phím

Cách dùng bàn phím theo mẫu trong tài liệu WAI-ARIA Authoring Practices Guide. Cả thanh tab chỉ là một điểm dừng Tab, đặt ở tab đang chọn. Các phím mũi tên di chuyển focus và quay vòng khi đến hai đầu, còn Home và End đưa focus đến tab đầu và tab cuối. Những phím này chỉ di chuyển focus, người dùng phải nhấn Enter hoặc Space thì tab mới được chọn (kích hoạt thủ công). Nhờ vậy, khi họ đi dọc thanh tab, các panel ở giữa không bị tải theo. Tab bị disabled được bỏ qua.

Khi không đủ chỗ cho mọi tab, thanh tab cuộn ngang, mờ dần ở phía bị cắt và tự cuộn đến tab vừa được chọn. Component không có menu riêng cho các tab bị khuất.

## Đặt tên

Nếu trang có nhiều hơn một bộ tab, hãy đặt tên cho từng thanh tab bằng `aria-label` hoặc `aria-labelledby` trên phần tử gốc.

## Tự động chuyển tab

Khi bật `autoplay`, component tự chọn tab khả dụng kế tiếp sau mỗi `interval` mili giây (mặc định là `6000`), và từ tab cuối thì quay lại tab đầu. Trong lúc chờ, một thanh mảnh bên dưới tab đang chọn đầy dần lên để cho biết thời gian còn lại. Vì là bộ đếm thời gian nên đây là chuyển động duy nhất của component kéo dài hơn 300ms. Ở cuối thanh tab có một nút tạm dừng mang `aria-pressed`, hiện chữ "Pause" khi các tab đang tự chuyển và "Play" khi đã dừng.

Chế độ tự động dừng hẳn ngay khi người dùng bấm chuột hoặc nhấn phím lần đầu trên thanh tab. Từ lúc đó họ tự chuyển tab, và chỉ có nút nói trên mới bật lại được chế độ này. Khi con trỏ nằm trên panel, khi focus ở trong panel hoặc khi trang đang chạy ở nền, component tạm chờ, sau đó đếm lại từ đầu với đủ `interval`.

Nếu người dùng chọn giảm chuyển động trong hệ điều hành, chế độ tự động không bao giờ chạy, nút và thanh thời gian cũng không hiện. Nếu họ bật cài đặt này khi trang đang mở, tab đang chọn được giữ nguyên cho đến khi cài đặt được tắt. Khi không có `autoplay`, component hiển thị đúng như trước.

## Hiển thị một trường

Phần tóm tắt lỗi của form có các liên kết dẫn đến từng trường bị lỗi, kể cả khi trường đó nằm trong một tab đang ẩn. Để làm được vậy, form phát event `ispa:reveal` từ bên trong panel. Khi event này lan lên, component chọn tab chứa panel đó, trừ khi tab bị disabled. Nếu đang bật `autoplay`, event này cũng dừng hẳn chế độ tự động.

## Lớp expressive

Khi có `data-motion="expressive"` (chỉ với kiểu line), một đường gạch chân trượt đến bên dưới tab đang chọn (`translate-x-(--x)`, `duration-base`), thay cho gạch chân riêng của từng tab. Đường này có đúng chiều rộng thật của tab (`w-(--w)`) và không bị co giãn, nên vẫn khớp với tab khi màn hình đặt tỉ lệ lẻ (125%, 150%). Đường gạch chân trượt chỉ được render khi công tắc đang bật và hệ điều hành không yêu cầu giảm chuyển động.

Riêng Blade render sẵn đường này trong thanh tab ở trạng thái ẩn, nên trang không đổi khi không bật công tắc hoặc không có JavaScript. Khi đủ các điều kiện trên, `ispaTabs` cho đường này hiện ra và đặt `data-sliding` lên thanh tab để bỏ gạch chân riêng của các tab.
