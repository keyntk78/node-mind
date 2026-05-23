# NodeMind - Phạm vi MVP

## Objective

MVP tập trung kiểm chứng trải nghiệm cốt lõi:

- block-based note editing
- linked knowledge graph
- AI-assisted note interaction
- collaborative workspace

MVP cần ưu tiên sự đơn giản, tốc độ iterate và độ rõ ràng kiến trúc hơn là độ đầy đủ tính năng.

## Mục tiêu MVP

### Mục tiêu chính

- Cho phép người dùng tạo và quản lý note
- Cho phép note kết nối với nhau qua graph relationships
- Cung cấp tương tác note được hỗ trợ bởi AI
- Hỗ trợ collaborative workspace
- Thiết lập kiến trúc microservice có thể mở rộng

## Success Criteria

MVP được xem là thành công nếu người dùng có thể:

- tạo account
- tạo workspace
- tạo, sửa, xóa note
- kết nối các note với nhau
- trực quan hóa quan hệ giữa note
- tìm kiếm note
- hỏi AI về note

## Included Features

### Authentication

Tính năng:

- Register
- Login
- Logout
- JWT Authentication
- Refresh Token
- Forgot Password
- OTP Verification
- Google OAuth

Excluded:

- Facebook OAuth
- MFA
- SSO

### Workspace Management

Tính năng:

- Create workspace
- Invite members
- Role assignment
- Member management

Roles:

- Owner
- Member

Excluded:

- Advanced RBAC
- Organization hierarchy

### Note Management

Tính năng:

- Create note
- Update note
- Delete note
- Archive note
- Search notes

Excluded:

- Version history
- Offline editing
- Note templates
- Public sharing

### Block Editor

Tính năng:

- Text block
- Heading block
- Code block
- Checklist block
- Quote block

Excluded:

- Database blocks
- Table blocks
- Whiteboard
- Rich media embedding

### Graph Visualization

Tính năng:

- Note relationship graph
- Backlinks
- Linked references
- Graph navigation

Excluded:

- 3D graph
- AI-generated graph clustering
- Graph analytics

### AI Assistant

Tính năng:

- Ask AI about notes
- AI note summarization
- Semantic search
- Related note suggestions

Excluded:

- Autonomous AI agents
- Multi-agent workflows
- Voice AI
- AI automation

## Non-Functional Requirements

### Performance

- API response dưới 300ms cho request thông thường
- Graph loading dưới 2 giây
- AI response dưới 10 giây

### Scalability

Kiến trúc cần hỗ trợ:

- tách service trong tương lai
- horizontal scaling
- event-driven workflows

### Security

Yêu cầu:

- JWT authentication
- password hashing
- rate limiting
- input validation

## Technical Constraints

### Backend

- NestJS microservices

### Frontend

- Next.js

### AI

- Python FastAPI

### Databases

- PostgreSQL
- Neo4j
- Redis

## Deferred Features

Các tính năng được hoãn có chủ đích:

- Mobile application
- Offline-first sync
- Plugin system
- Marketplace
- AI autonomous workflows
- Real-time multiplayer editing at scale
- Public API platform
- Enterprise permissions

## MVP Priorities

### Phase 1

- Authentication
- Workspace
- Note CRUD

### Phase 2

- Block editor
- Graph visualization

### Phase 3

- AI Ask Note
- Semantic search

## Development Philosophy

MVP cần:

- ưu tiên maintainability
- tránh overengineering
- giữ service boundary rõ ràng
- hỗ trợ AI-native workflows trong tương lai
