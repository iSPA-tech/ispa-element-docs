---
summary: "Panel trượt vào từ một cạnh màn hình, phủ lên trang, có tiêu đề, phần thân và phần chân (tùy chọn), dựng trên phần tử dialog modal gốc của trình duyệt."
keyboard:
  - "phát event close và yêu cầu đóng, trừ khi keyboard là false"
  - "di chuyển giữa các điều khiển của drawer; trang phía sau bị vô hiệu hóa (inert)"
  - "nhấn button đang được focus, kể cả nút đóng"
reduced:
  - "hiện ra ngay lập tức"
---
# Drawer

Panel trượt vào từ cạnh phải theo mặc định, dùng cho một form hoặc một màn hình chi tiết mà không nên rời khỏi trang. Đây là một `<dialog>` gốc được mở bằng `showModal()`, nên nó nằm trong top layer, trang phía sau bị vô hiệu hóa (inert), và phím Escape đến dưới dạng event `cancel` do component kiểm soát.

```vue
<i-drawer v-model="open" title="Edit post" :width="480" @close="reset">
  <post-form />
  <template #footer><i-button variant="primary" @click="save">Save</i-button></template>
</i-drawer>
```

Component không bao giờ tự đóng: nút đóng, thao tác bấm vào vùng tối và phím Escape đều phát `close` và `update:modelValue` với giá trị `false`; trang tự đặt `modelValue`. Đây là cách drawer của ant-design hoạt động.

## Hành vi

- Placement `right` (mặc định) và `left` dùng `width` (378px) và chiều cao đầy đủ; `top` và `bottom` dùng `height` (378px) và chiều rộng đầy đủ. Một số được hiểu là pixel; một chuỗi là độ dài CSS bất kỳ. Không bao giờ rộng hơn viewport.
- Phần đầu có padding 16px và 24px cùng đường viền dưới: nút đóng ở đầu tiên, rồi đến tiêu đề, rồi slot `extra` ở tận cùng bên kia. Phần thân có padding 24px và có thể cuộn. Phần chân có padding 8px và 16px cùng đường viền trên. Khi `closable` là false, nút đóng không được vẽ; khi không có tiêu đề và không có extra, phần đầu không được vẽ, trừ khi có nút đóng.
- Phần thân được dựng lần đầu tiên drawer mở ra và được giữ lại sau đó; với `destroyOnClose`, nó bị gỡ bỏ khi đóng.
- `afterOpenChange` được phát với `true` sau khi drawer đã mở xong và với `false` sau khi đã đóng xong.
- Khi đóng, focus quay lại phần tử đã giữ focus trước đó. Trang phía sau không cuộn; các drawer và modal lồng nhau chỉ khóa trang một lần.
- `bodyStyle` là một object các thuộc tính CSS được đặt lên phần tử thân. `headerStyle`, `maskStyle` (vùng tối) và `contentWrapperStyle` (panel) hoạt động tương tự trên các phần của chúng, tất cả đều dùng `important`; `headerStyle` là `{ display: 'none' }` sẽ ẩn phần đầu. `rootClassName` được thêm vào `<dialog>` gốc.

## Expressive

Với `data-motion="expressive"`, panel trượt vào từ cạnh của nó (`animate-drawer-in`, 280ms, `ease-smooth`; hiệu ứng lò xo sẽ vọt quá mép màn hình) và vùng tối mờ dần hiện ra trong 200ms. Không có hiệu ứng khi đóng.
