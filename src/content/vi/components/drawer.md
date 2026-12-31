---
summary: "Panel trượt vào từ một cạnh màn hình và phủ lên trang, có tiêu đề, phần thân và phần chân tùy chọn, dựa trên thẻ dialog của trình duyệt."
keyboard:
  - "Nhấn Escape để phát event close và yêu cầu đóng, trừ khi keyboard là false."
  - "Nhấn Tab hoặc Shift+Tab để di chuyển giữa các ô nhập và nút trong drawer. Trang phía sau bị vô hiệu hóa (inert)."
  - "Nhấn Enter hoặc Space để bấm nút đang được focus, kể cả nút đóng."
reduced:
  - "Drawer hiện ra ngay lập tức."
  - "Drawer hiện ra ngay lập tức."
---
# Drawer

Drawer là một panel trượt vào từ cạnh màn hình, mặc định là cạnh phải. Component hợp với những form hoặc màn hình chi tiết mà người dùng nên xem ngay tại chỗ, không phải rời khỏi trang. Drawer dùng thẻ `<dialog>` của trình duyệt và mở bằng `showModal()`, nên panel nằm trong top layer và trang phía sau bị vô hiệu hóa (inert). Khi người dùng nhấn Escape, trình duyệt phát event `cancel` và component tự xử lý event này.

```vue
<i-drawer v-model="open" title="Edit post" :width="480" @close="reset">
  <post-form />
  <template #footer><i-button variant="primary" @click="save">Save</i-button></template>
</i-drawer>
```

Drawer không bao giờ tự đóng mà chỉ báo cho trang biết. Khi người dùng bấm nút đóng, bấm vào vùng tối hoặc nhấn Escape, component phát `close` và `update:modelValue` với giá trị `false`, còn việc đặt `modelValue` là của trang.

## Hành vi

- Với placement `right` (mặc định) và `left`, drawer rộng theo `width` (378px) và cao hết màn hình. Với `top` và `bottom`, drawer cao theo `height` (378px) và rộng hết màn hình. Giá trị là số thì được hiểu là pixel, còn là chuỗi thì có thể là độ dài CSS bất kỳ. Drawer không bao giờ rộng hơn viewport.
- Phần đầu có padding 16px và 24px cùng đường viền dưới, gồm tiêu đề, slot `extra` rồi đến nút đóng. Vì nút đóng nằm cuối cùng trong DOM, khi drawer mở, focus đến ô nhập hoặc nút đầu tiên trong nội dung. Phần thân có padding 24px và cuộn được. Phần chân có padding 8px và 16px cùng đường viền trên. Khi `closable` là false, nút đóng không hiện. Nếu cũng không có tiêu đề và `extra`, phần đầu được bỏ hẳn.
- Phần thân được render khi drawer mở lần đầu và được giữ lại cho các lần sau. Nếu bật `destroyOnClose`, phần thân bị gỡ mỗi khi drawer đóng.
- `afterOpenChange` được phát với giá trị `true` sau khi drawer đã mở, và với giá trị `false` sau khi drawer đã đóng.
- Trang quyết định khi nào drawer đóng, chứ không phải trình duyệt. Với mỗi thao tác của người dùng, trình duyệt chỉ cho trang chặn event `cancel` của dialog một lần, sau đó tự đóng dialog. Vì vậy, component chặn phím Escape ngay ở key down, kể cả khi `keyboard` là false. Nếu trình duyệt vẫn đóng dialog (cử chỉ back lần thứ hai, một form có `method="dialog"`), component phát yêu cầu đóng, và hiện lại dialog nếu trang vẫn giữ nó mở. Khi hộp thoại cuối cùng đóng, trang luôn cuộn lại được.
- Mỗi lần nhấn Escape chỉ đóng một lớp. Nếu bên trong drawer đang mở một panel, popconfirm hoặc tooltip thì lớp đó đóng trước.
- Khi drawer đóng, focus quay về phần tử đã mở nó. Khi drawer nằm dưới một hộp thoại khác, drawer có `inert`. Cả hai đều theo các quy tắc của [modal](modal.md). Trang phía sau không cuộn, và nếu có nhiều drawer hoặc modal lồng nhau thì trang chỉ bị khóa một lần.
- `bodyStyle` là một object chứa các thuộc tính CSS, được đặt lên phần thân. `headerStyle`, `maskStyle` (vùng tối) và `contentWrapperStyle` (panel) hoạt động tương tự trên các phần tương ứng, tất cả đều được đặt với `important`. Ví dụ, `headerStyle` là `{ display: 'none' }` thì ẩn phần đầu. `rootClassName` được thêm vào thẻ `<dialog>` gốc.

## Chuyển động

Panel trượt vào từ chính cạnh mà nó nằm: drawer `right` trượt từ mép phải sang trái, drawer `left` trượt từ mép trái sang phải, `top` và `bottom` cũng tương tự (`animate-drawer-in`, 280ms, `ease-smooth`). Component không dùng hiệu ứng lò xo vì panel sẽ vọt quá mép màn hình. Panel hiện rõ ngay từ đầu, chỉ có vùng tối phía sau hiện dần. Chuyển động này không phụ thuộc vào `data-motion="expressive"`. Khi người dùng chọn giảm chuyển động, drawer hiện ra ngay lập tức. Drawer không có hiệu ứng khi đóng.

## Blade: hộp thoại đã mở sẵn sau khi tải lại trang

`open` render hộp thoại ở trạng thái mở, ví dụ sau khi form bị server trả lại vì lỗi. Lúc này không có cú bấm nào mở hộp thoại nên cũng không có chỗ để focus quay về. Khi đó bạn truyền vào `opener` id của phần tử cần nhận lại focus, phần tử này sẽ nhận focus khi hộp thoại đóng, kể cả khi phần tử khác trên trang đã giành focus lúc tải. Hộp thoại được mở bằng một cú bấm vẫn trả focus về nút đã bấm, còn `opener` chỉ dùng khi không có cú bấm nào.
