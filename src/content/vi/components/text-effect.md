---
summary: "Một tiêu đề hoặc câu có các từ xuất hiện với hiệu ứng mặt nạ, hiệu ứng lần lượt, dải sáng quét qua hoặc từ khóa xoay vòng, trong khi toàn bộ văn bản vẫn nằm trong trang cho người đọc, công cụ tìm kiếm và khách truy cập không có JavaScript."
keyboard:
  - "tạm dừng hoặc tiếp tục từ khóa xoay vòng (nút điều khiển chỉ tồn tại khi có autoplay)"
reduced:
  - "vị trí cuối cùng"
  - "vị trí cuối cùng"
  - "vị trí cuối cùng"
  - "đổi từ ngay lập tức"
---
# Text effect

Dùng cho một tiêu đề hoặc một câu ngắn cần xuất hiện sinh động hơn. Đây là phần của Element dễ gây hại nhất cho một trang, nên các quy tắc
sau là hợp đồng của component:

- **Văn bản là văn bản thật.** `text` được render thành các text node thông thường trong HTML phía máy chủ. Nó đọc được khi không có
  JavaScript, được công cụ tìm kiếm lập chỉ mục và được trình đọc màn hình đọc theo đúng thứ tự. Không có gì trong markup là `opacity-0`.
- **Màn hình đầu tiên không bao giờ bị ẩn.** Một phần tử đã nằm trên màn hình khi trang bắt đầu (thường là tiêu đề LCP)
  được hiển thị ngay; chỉ phần tử bắt đầu bên dưới màn hình đầu mới chờ (`data-reveal="pending"`) rồi chạy khi
  cuộn vào vùng nhìn thấy. Khi tắt lớp hiệu ứng (`data-motion` không phải `expressive`), hoặc khi giảm chuyển động, hiệu ứng
  không làm gì cả và văn bản là văn bản thuần.
- Đặt component bên trong thẻ tiêu đề: `<h1><i-text-effect text="..." /></h1>`. `as` đổi thẻ của phần tử gốc
  (mặc định `span`).

Các hiệu ứng:

- `words` (mặc định): mỗi từ nhô lên 8px và mờ dần hiện ra, cách nhau 60ms (12 từ đầu tiên; các từ sau xuất hiện cùng lúc với
  từ thứ mười hai).
- `mask`: mỗi dòng (tách `text` theo dấu xuống dòng) nhô lên từ một khung bị cắt.
- `highlight`: văn bản được đánh dấu và một dải `primary-soft` quét vào phía sau nó. Khi không có lớp hiệu ứng, dải
  này đơn giản là đã có sẵn.
- `rotate`: `text` chứa câu với token `{word}` ở chỗ đặt từ khóa (nếu không có token, từ khóa
  đi theo sau văn bản) và `words` chứa các từ khóa. Từ khóa đầu tiên nằm trong HTML phía máy chủ. Việc xoay vòng **tắt
  theo mặc định**; với `autoplay`, từ khóa đổi sau mỗi `interval` ms và luôn có một nút tạm dừng (WCAG 2.2.2).
  Trong lúc xoay, từ đang thay đổi bị ẩn khỏi công nghệ hỗ trợ và thay vào đó một danh sách ẩn về mặt hình ảnh chứa tất cả từ khóa được
  đọc. Việc xoay vòng không bao giờ chạy khi giảm chuyển động và dừng khi trang ở chế độ nền.

Văn bản bị xáo trộn hoặc nhiễu (glitch) không được cung cấp: nó không đọc được đối với trình đọc màn hình và công cụ tìm kiếm.

## Chế độ expressive

Mọi chuyển động của component này thuộc về lớp expressive: khi `data-motion` tắt, markup là văn bản thuần (và, với
`highlight`, một dải tĩnh). Chỉ `translate`, `opacity` và `scale` chuyển động.
