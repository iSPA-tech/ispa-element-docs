---
summary: "Panel trượt vào từ một cạnh của màn hình, phủ lên trang. Panel có tiêu đề, phần thân và phần chân (tùy chọn). Component dựa trên phần tử dialog modal gốc của trình duyệt."
keyboard:
  - "Nhấn Escape để phát event close và yêu cầu đóng. Trường hợp này không áp dụng khi keyboard là false."
  - "Nhấn Tab hoặc Shift+Tab để di chuyển giữa các điều khiển của drawer. Trang phía sau bị vô hiệu hóa (inert)."
  - "Nhấn Enter hoặc Space để bấm nút đang được focus, kể cả nút đóng."
reduced:
  - "Drawer hiện ra ngay lập tức."
  - "Drawer hiện ra ngay lập tức."
---
# Drawer

Mặc định, panel trượt vào từ cạnh phải. Dùng drawer cho một form hoặc một màn hình chi tiết, khi người dùng không nên rời khỏi trang. Đây là một `<dialog>` gốc, được mở bằng `showModal()`. Vì vậy, drawer nằm trong top layer, trang phía sau bị vô hiệu hóa (inert). Phím Escape được gửi đến dưới dạng event `cancel`, và component là bên kiểm soát event này.

```vue
<i-drawer v-model="open" title="Edit post" :width="480" @close="reset">
  <post-form />
  <template #footer><i-button variant="primary" @click="save">Save</i-button></template>
</i-drawer>
```

Component không bao giờ tự đóng. Nút đóng, thao tác bấm vào vùng tối và phím Escape đều phát `close` và `update:modelValue` với giá trị `false`. Trang sẽ tự đặt `modelValue`.

## Hành vi

- Với placement `right` (mặc định) và `left`, drawer dùng `width` (378px) và chiều cao đầy đủ. Với `top` và `bottom`, drawer dùng `height` (378px) và chiều rộng đầy đủ. Nếu truyền một số, giá trị được hiểu là pixel. Nếu truyền một chuỗi, đó là độ dài CSS bất kỳ. Drawer không bao giờ rộng hơn viewport.
- Phần đầu có padding 16px và 24px, cùng đường viền dưới. Tiêu đề nằm đầu tiên, rồi đến slot `extra`, rồi đến nút đóng ở cuối. Nút đóng nằm cuối cùng trong DOM, nên focus đầu tiên đi đến điều khiển đầu tiên của drawer. Phần thân có padding 24px và có thể cuộn. Phần chân có padding 8px và 16px, cùng đường viền trên. Khi `closable` là false, nút đóng không được vẽ. Khi không có tiêu đề và không có extra, phần đầu không được vẽ, trừ khi vẫn còn nút đóng.
- Phần thân được dựng ở lần đầu drawer mở, và được giữ lại sau đó. Nếu bật `destroyOnClose`, phần thân bị gỡ khi drawer đóng.
- `afterOpenChange` được phát với giá trị `true` sau khi drawer mở xong. Khi drawer đóng xong, event này được phát với giá trị `false`.
- Việc đóng drawer do trang quyết định. Phím Escape được chặn ngay từ sự kiện key down, kể cả khi `keyboard` là false: trình duyệt chỉ cho trang ngăn event `cancel` của dialog một lần cho mỗi thao tác của người dùng, sau đó tự đóng dialog. Nếu dialog vẫn bị đóng theo cơ chế gốc (thao tác back lần thứ hai, một form có `method="dialog"`), component sẽ yêu cầu đóng, và hiện lại dialog nếu trang giữ nó ở trạng thái mở. Khóa cuộn luôn được gỡ cùng với lần đóng cuối cùng.
- Mỗi lần nhấn Escape chỉ đóng một lớp: panel, popconfirm hoặc tooltip bên trong drawer đóng trước.
- Khi đóng, focus quay về điều khiển đã mở drawer, và drawer nằm dưới một hộp thoại khác sẽ có `inert`, cả hai đều theo các quy tắc của [modal](modal.md). Trang phía sau không cuộn. Nếu có các drawer hoặc modal lồng nhau, trang chỉ bị khóa một lần.
- `bodyStyle` là một object các thuộc tính CSS, được đặt lên phần tử thân. `headerStyle`, `maskStyle` (vùng tối) và `contentWrapperStyle` (panel) hoạt động tương tự trên các phần tương ứng. Tất cả đều dùng `important`. Truyền `headerStyle` là `{ display: 'none' }` sẽ ẩn phần đầu. `rootClassName` được thêm vào `<dialog>` gốc.

## Blade: hộp thoại đã mở sẵn sau khi tải lại trang

`open` render hộp thoại ở trạng thái mở, ví dụ sau khi form bị từ chối. Không có cú bấm nào mở nó, nên không có điều khiển nào để focus quay về. `opener` là id của điều khiển đó: điều khiển này nhận focus khi hộp thoại đóng, kể cả khi phần tử khác trên trang đã giành focus lúc tải. Hộp thoại được mở bằng một cú bấm vẫn trả focus về nút đã bấm; `opener` chỉ dùng khi không có cú bấm nào.

## Chuyển động

Panel trượt vào từ chính cạnh mà nó nằm. Drawer `right` trượt từ mép phải sang trái, drawer `left` trượt từ mép trái sang phải, `top` và `bottom` cũng theo cách đó (`animate-drawer-in`, 280ms, `ease-smooth`). Không dùng hiệu ứng lò xo, vì nó sẽ vọt quá mép màn hình. Panel hiện rõ ngay từ đầu, chỉ vùng tối phía sau hiện dần. Có hay không có `data-motion="expressive"` đều như nhau. Khi người dùng bật giảm chuyển động, drawer hiện ra ngay. Khi đóng, drawer không có hoạt ảnh.
