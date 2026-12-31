---
title: Ứng dụng mẫu
description: Ba ứng dụng hoàn chỉnh làm bằng iSPA Element cho Vue, React và Laravel Blade, kèm hình màn hình, mã nguồn và các giới hạn.
---

Ba ứng dụng dưới đây cho thấy component được dùng thế nào trong công việc hằng ngày của một thư viện, một nhóm dự án và một trung tâm đào tạo. Cả ba chỉ dùng các package đã phát hành, và toàn bộ dữ liệu là giả định.

Đây là các bản minh họa, không phải sản phẩm. Không ứng dụng nào có đăng nhập, và chưa có tổ chức nào sử dụng chúng trong thực tế. Hai ứng dụng đầu chạy ngay trong trình duyệt. Riêng ứng dụng Laravel cần có server, nên ở đây bạn chỉ xem được hình, còn muốn dùng thử thì phải chạy trên máy của mình.

## Quản lý thư viện

Ứng dụng dành cho quầy mượn trả của một thư viện nhỏ, dùng để cho mượn, nhận trả, gia hạn, quản lý bạn đọc và xem sách đến hạn trong ngày.

{% application id="library" brief=true alt="Màn hình Today của thư viện, phía trên là các con số, phía dưới là các phiếu quá hạn" /%}

## Quản lý dự án và công việc

Ứng dụng quản lý dự án và công việc của một nhóm nhỏ, xem theo danh sách hoặc theo bảng, có mức ưu tiên, hạn hoàn thành và người phụ trách.

{% application id="projects" brief=true alt="Bảng công việc với các cột từ To do đến Done" /%}

## Đăng ký khóa học

Ứng dụng dành cho quầy ghi danh của một trung tâm đào tạo, dùng để tìm khóa học, ghi danh học viên, kiểm soát sĩ số và chuyển chỗ trống cho người kế tiếp trong danh sách chờ.

{% application id="courses" brief=true alt="Trang của một khóa học với số chỗ, học viên và danh sách chờ" /%}

## Các ví dụ nhỏ hơn

Nếu chỉ muốn xem một trang danh sách có bộ lọc, bảng và form chỉnh sửa, làm bằng Vue, bằng tiếng Anh và tiếng Việt, bạn có thể [mở danh sách quản trị](https://examples-element.ispa.tech/demo/admin-list/?lang=vi) hoặc xem [mã nguồn](https://github.com/iSPA-tech/ispa-element/tree/main/examples/vue-admin-list).

Trong repository còn có ứng dụng nhỏ cho [React](https://github.com/iSPA-tech/ispa-element/tree/main/examples/react-admin-list), [Next.js](https://github.com/iSPA-tech/ispa-element/tree/main/examples/next), [Astro](https://github.com/iSPA-tech/ispa-element/tree/main/examples/astro) và [SvelteKit](https://github.com/iSPA-tech/ispa-element/tree/main/examples/sveltekit). Các ứng dụng này không có bản trực tuyến, nên bạn cần chạy trên máy của mình.

## Bắt đầu dự án của bạn

Các ứng dụng trên khá lớn, nên để bắt đầu một dự án, bạn hãy chép một [starter kit](/starters) chỉ gồm một danh sách và một form. Nếu chỉ cần một màn hình, hãy xem [mẫu giao diện](/patterns).
