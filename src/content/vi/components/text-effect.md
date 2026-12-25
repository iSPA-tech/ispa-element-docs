---
summary: "Tiêu đề hoặc câu có các từ xuất hiện với hiệu ứng mặt nạ, hiệu ứng lần lượt, dải sáng quét qua, hoặc từ khóa xoay vòng. Toàn bộ văn bản vẫn nằm trong trang, nên người đọc, công cụ tìm kiếm và khách truy cập không có JavaScript vẫn đọc được."
keyboard:
  - "tạm dừng hoặc tiếp tục từ khóa xoay vòng (nút điều khiển chỉ có khi bật autoplay)"
reduced:
  - "về vị trí cuối cùng"
  - "về vị trí cuối cùng"
  - "về vị trí cuối cùng"
  - "vẽ xong ngay lập tức"
  - "đứng yên"
  - "từ đổi ngay lập tức"
---
# Text effect

Dùng component này cho một tiêu đề hoặc một câu ngắn cần sinh động hơn. Đây là phần của Element dễ làm hại trang nhất, nên các quy tắc sau là cam kết của component:

- **Văn bản là văn bản thật.** `text` được render thành các text node thông thường trong HTML phía máy chủ. Nội dung đọc được khi không có JavaScript, được công cụ tìm kiếm lập chỉ mục, và được trình đọc màn hình đọc theo đúng thứ tự. Không có phần nào của markup bị đặt `opacity-0`.
- **Màn hình đầu tiên không bao giờ bị ẩn.** Phần tử đã nằm trên màn hình khi trang vừa mở (thường là tiêu đề LCP) hiện ngay. Chỉ phần tử nằm dưới màn hình đầu mới chờ (`data-reveal="pending"`), rồi chạy khi người dùng cuộn tới. Khi tắt lớp hiệu ứng (`data-motion` không phải `expressive`) hoặc khi giảm chuyển động, hiệu ứng không làm gì cả và văn bản hiện như văn bản thường.
- Đặt component bên trong thẻ tiêu đề, ví dụ `<h1><i-text-effect text="..." /></h1>`. `as` đổi thẻ của phần tử gốc (mặc định là `span`).

Các hiệu ứng:

- `words` (mặc định): mỗi từ nhô lên 8px và mờ dần hiện ra, cách nhau 60ms. Hiệu ứng áp dụng cho 12 từ đầu tiên. Các từ sau xuất hiện cùng lúc với từ thứ mười hai.
- `mask`: mỗi dòng (tách `text` theo dấu xuống dòng) nhô lên từ một khung bị cắt.
- `highlight`: văn bản được đánh dấu, và một dải `primary-soft` quét vào phía sau nó. Khi không có lớp hiệu ứng, dải này vẫn hiện sẵn.
- `rotate`: `text` chứa câu, với token `{word}` đánh dấu chỗ đặt từ khóa. Nếu không có token, từ khóa đi theo sau văn bản. `words` chứa các từ khóa. Từ khóa đầu tiên nằm trong HTML phía máy chủ. Hiệu ứng xoay vòng **tắt theo mặc định**. Khi bật `autoplay`, từ khóa đổi sau mỗi `interval` mili giây, và luôn có một nút tạm dừng (WCAG 2.2.2). Trong lúc xoay, từ đang đổi bị ẩn với trình đọc màn hình. Thay vào đó, một danh sách ẩn về mặt hình ảnh chứa tất cả từ khóa để trình đọc màn hình đọc. Hiệu ứng xoay vòng không bao giờ chạy khi giảm chuyển động, và dừng khi trang ở chế độ nền. Nếu người dùng bật giảm chuyển động khi trang đang mở, từ khóa hiện tại được giữ nguyên cho đến khi họ tắt cài đặt.

- `annotate`: `text` được vẽ đè bằng một nét đánh dấu vẽ tay (`mark`: `underline`, `circle`, `box` hoặc `highlight`, với màu `color`: `primary`, `warning` hoặc `danger`). Văn bản vẫn là một text node thường. Nét đánh dấu là một `svg` trang trí đặt sau văn bản, có đường nét giữ nguyên độ dày khi bị kéo giãn. `highlight` là một dải tô đặc nằm sau chữ. Nên dùng cho một cụm từ ngắn. Nếu cụm từ bị xuống dòng, nét đánh dấu sẽ bao theo tất cả các dòng.

- `circle`: `text` được đặt vòng quanh một hình tròn bằng SVG `textPath`, dùng làm huy hiệu hoặc con dấu. Đây chỉ là phần trang trí. Văn bản thật nằm trong trang đúng một lần, trong một phần tử ẩn khỏi mắt. Vòng SVG có `aria-hidden`. Nhờ vậy người đọc màn hình, công cụ tìm kiếm và khách không có CSS vẫn đọc được chữ đúng thứ tự. Vòng hiển thị chữ kèm một chấm sau mỗi cụm, và lặp lại cho đầy vòng khi chữ ngắn. Khi chữ dài, cỡ chữ nhỏ lại. `size` là chiều rộng tính bằng px (mặc định 120). Vòng không bao giờ rộng hơn vùng chứa. `speed` là tốc độ quay: `slow` (mặc định, 4 giây một vòng), `normal` (2 giây) hoặc `none`. Vòng chỉ quay trong khung của nó, và chỉ khi bật preset chuyển động expressive. Vòng không bao giờ quay khi giảm chuyển động, và khi đó nó đứng yên. Vòng quay mãi, nên chỉ dùng làm huy hiệu bên cạnh nội dung. Đừng đặt thông tin vào vòng mà trang không có. Chữ rỗng thì không vẽ gì.

Lấy cảm hứng từ Lucian UX/UI Prompt #392 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#392

Component không cung cấp hiệu ứng chữ bị xáo trộn hoặc nhiễu (glitch). Loại chữ này trình đọc màn hình và công cụ tìm kiếm không đọc được.

## Lớp expressive

Mọi chuyển động của component này thuộc lớp expressive. Khi `data-motion` tắt, markup là văn bản thuần (và với `highlight`, chỉ còn một dải tĩnh). Chỉ `translate`, `opacity`, `scale` và (với vòng `circle`) `rotate` được phép chuyển động, với một ngoại lệ. Nét đánh dấu `annotate` được vẽ từ trái sang phải bằng cách mở một `clip-path` trong 600ms khi phần tử hiện ra. `clip-path` là thuộc tính paint, nên không có gì trong layout bị dịch chuyển. Khi không bật lớp expressive, hoặc khi giảm chuyển động, nét đánh dấu hiện ngay.

`as` nhận `span`, `p`, `div`, `strong`, `em` hoặc `h1` đến `h6`; giá trị khác sẽ cho ra `span`. Khi có ít hơn hai từ, `rotate` hiện từ đó và không có nút tạm dừng. `interval` tối thiểu là 500ms.
