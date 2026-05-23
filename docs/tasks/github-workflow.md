# NodeMind - GitHub Workflow

## Mục tiêu

NodeMind quản lý công việc theo chuỗi:

```txt
Docs/BA -> Epic -> Issue -> Branch -> PR -> Merge
```

Tài liệu BA và kiến trúc là nguồn định hướng. Epic gom nhóm mục tiêu lớn. Issue chia nhỏ thành việc có thể hoàn thành trong một lần code. Branch và PR dùng để triển khai, review và merge.

## GitHub Project

Tạo GitHub Project trong repository `node-mind`:

```txt
Projects -> New project -> Board
```

Project board dùng để theo dõi Issues và PR theo trạng thái.

### Cột board

```txt
Backlog -> Ready -> In Progress -> In Review -> Blocked -> Done
```

## Labels

### Type labels

```txt
type:ba
type:flow
type:mockup
type:architecture
type:backend
type:frontend
type:ai
type:infra
type:bug
type:docs
```

### Priority labels

```txt
priority:p0
priority:p1
priority:p2
```

### Status labels

```txt
status:blocked
good-first-task
```

## Milestones ban đầu

```txt
M0 - Repository Foundation
M1 - BA Documentation
M2 - UX Flow & Mockup
M3 - Architecture & Contracts
M4 - Microservice Setup
M5 - MVP Backend
```

Milestone dùng để gom issue và PR theo mục tiêu release hoặc giai đoạn triển khai.

## Epic

Epic là issue lớn mô tả mục tiêu, phạm vi và danh sách child issues.

Ví dụ:

```md
# EPIC-001 Authentication

## Mục tiêu

Xây dựng nền tảng authentication cho NodeMind.

## Phạm vi

- Register
- Login
- JWT
- Refresh Token
- Forgot Password
- OTP
- Google OAuth

## Child Issues

- [ ] Setup identity-service
- [ ] Design auth database schema
- [ ] Implement register API
- [ ] Implement login API
- [ ] Implement refresh token
```

## Quy tắc tạo issue

Mỗi issue nên đủ nhỏ để hoàn thành trong một lần code hoặc một PR gọn.

Template:

```md
## Mục tiêu

## Bối cảnh

## Phạm vi

## Acceptance Criteria

## Ngoài phạm vi

## Tài liệu liên quan
```

Ví dụ:

```md
## Mục tiêu

Tạo `PRODUCT_VISION.md` cho NodeMind.

## Bối cảnh

Tài liệu BA đang được chuẩn bị trước khi triển khai implementation.

## Phạm vi

- Định nghĩa vision
- Định nghĩa mission
- Định nghĩa định hướng dài hạn

## Acceptance Criteria

- File tồn tại tại `docs/ba/PRODUCT_VISION.md`
- Nội dung khớp định hướng MVP của NodeMind
```

## Quy tắc đặt branch

```txt
docs/ba-product-vision
docs/mvp-scope
arch/service-boundary
feat/identity-register
feat/note-crud
fix/auth-refresh-token
```

## Quy tắc commit

```txt
docs: add product vision
docs: add mvp scope
arch: define service boundary
feat(auth): add register api
feat(notes): add note crud
fix(auth): handle expired refresh token
```

## Quy trình làm việc chuẩn

```txt
1. Viết docs
2. Tạo Epic
3. Tạo Issue nhỏ
4. Tạo branch từ issue
5. Code hoặc viết docs
6. Tạo PR
7. Review bằng AI
8. Merge
```

## Vị trí tài liệu

Quy trình GitHub nằm trong `docs/tasks/` vì đây là tài liệu vận hành task, issue, milestone, project board và PR. Tài liệu BA vẫn nằm trong `docs/ba/`; tài liệu kiến trúc nằm trong `docs/architecture/`; quyết định kiến trúc nằm trong `docs/decisions/`.
