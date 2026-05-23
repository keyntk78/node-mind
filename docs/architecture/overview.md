# Tổng quan kiến trúc

## Hiện trạng

Node Mind được tổ chức theo monorepo:

- `apps/` chứa các ứng dụng có thể deploy.
- `packages/` chứa thư viện dùng chung.
- `docs/` chứa tri thức nguồn của dự án.
- `infra/` chứa tài nguyên deployment và operations.
- `tools/` chứa automation cho developer chạy local.

## Module đầu tiên đề xuất

- `apps/web`: ứng dụng browser chính.
- `packages/core`: nodes, links, workspaces và domain services.
- `packages/agent`: AI agent orchestration, prompts, tools và provider adapters.

## Nguyên tắc kiến trúc

- Giữ domain logic độc lập với UI và AI provider.
- Xem AI call là adapter có thể thay thế.
- Lưu prompts, schemas và tool contracts trong version control.
- Làm rõ quyết định sản phẩm và kiến trúc trước khi triển khai rộng.
