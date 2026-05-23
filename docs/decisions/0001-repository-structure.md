# 0001: Cấu trúc repository

## Trạng thái

Accepted

## Bối cảnh

Repository bắt đầu với các thư mục top-level riêng cho ứng dụng, package, tài liệu, hạ tầng và tooling local.

## Quyết định

Giữ cấu trúc monorepo:

- `apps/` cho các ứng dụng có thể chạy.
- `packages/` cho code dùng chung.
- `docs/` cho tri thức dự án và quyết định kỹ thuật.
- `infra/` cho deployment và infrastructure.
- `tools/` cho automation local.

## Hệ quả

- Công việc implementation mới nên nằm trong một boundary top-level hiện có.
- Các quyết định có ảnh hưởng nhiều phần nên được ghi lại trong `docs/decisions/`.
- Hành vi riêng cho agent nên được ghi trong `AGENTS.md` và `.agent/`.
