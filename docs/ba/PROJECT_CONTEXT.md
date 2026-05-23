# NodeMind - Bối cảnh dự án

## Tổng quan

NodeMind là nền tảng tri thức cộng tác theo hướng AI-native, kết hợp:

- block-based editing giống Notion
- quan hệ graph giống Obsidian
- tương tác tri thức được hỗ trợ bởi AI
- realtime collaborative workspace

Mục tiêu của NodeMind là giúp người dùng tổ chức, kết nối, tìm kiếm và tương tác với tri thức một cách trực quan bằng AI.

## Tầm nhìn sản phẩm

NodeMind hướng tới trở thành một AI-powered knowledge workspace hiện đại, nơi người dùng có thể:

- tạo structured notes
- kết nối ý tưởng qua graph relationships
- cộng tác realtime
- tương tác với note bằng AI
- xây dựng personal hoặc team knowledge network

## Khái niệm cốt lõi

### Block-based Notes

Note được cấu thành từ các block tương tự Notion.

Ví dụ:

- text block
- heading block
- code block
- checklist block
- quote block

### Knowledge Graph

Note có thể tham chiếu đến note khác.

Quan hệ giữa các note được trực quan hóa dưới dạng graph.

Ví dụ:

- backlinks
- linked references
- note relations
- semantic relationships

### AI-native Experience

AI được tích hợp trực tiếp vào workflow.

Ví dụ:

- hỏi AI về note
- tóm tắt note
- tạo nội dung note
- gợi ý note liên quan
- semantic search
- AI-assisted writing

### Workspace Collaboration

Người dùng có thể cộng tác trong shared workspace.

Ví dụ:

- multi-tenant workspaces
- member invitation
- role-based permissions
- shared notes

## Phạm vi MVP

### Bao gồm trong MVP

- Register/Login
- JWT Authentication
- Google OAuth
- Workspace management
- Role-based access
- Note CRUD
- Block editor
- Graph visualization
- Search notes
- AI Ask Note

### Không bao gồm trong MVP

- Mobile app
- Offline sync
- Voice notes
- AI autonomous agents
- Advanced permission matrix
- Plugin marketplace
- Public API

## Kiểu kiến trúc

Hệ thống đi theo:

- Microservices architecture
- Event-driven communication
- API Gateway pattern
- Domain separation by service

## Dịch vụ dự kiến

### API Gateway

Trách nhiệm:

- entry point cho external API
- chuyển tiếp authentication context
- tổng hợp request

### Identity Service

Trách nhiệm:

- login/register
- JWT authentication
- OAuth
- OTP
- user identity

### Workspace Service

Trách nhiệm:

- workspace management
- members
- invitations
- roles

### Note Service

Trách nhiệm:

- note management
- block management
- realtime editing

### Graph Service

Trách nhiệm:

- note relationships
- backlinks
- graph queries
- dữ liệu cho graph visualization

### AI Service

Trách nhiệm:

- AI chat
- embeddings
- semantic search
- AI-generated content
- note summarization

## Technology Stack

### Frontend

- Next.js
- TypeScript
- TailwindCSS

### Backend

- NestJS
- TypeScript

### AI

- Python FastAPI
- LangChain optional

### Databases

#### PostgreSQL

Dùng cho:

- users
- workspaces
- notes
- permissions

#### Neo4j

Dùng cho:

- graph relationships
- backlinks
- knowledge connections

#### Redis

Dùng cho:

- caching
- sessions
- realtime support

## Communication

### External Communication

- REST API

### Internal Communication

- gRPC
- RabbitMQ events

## Realtime Strategy

Realtime collaboration ban đầu dùng:

- WebSocket Gateway

Cải tiến tương lai có thể gồm:

- CRDT
- Operational Transform

## AI Strategy

Tính năng AI ban đầu:

- AI Ask Note
- semantic note search
- note summarization

Tính năng AI tương lai:

- autonomous note agent
- AI workflow assistant
- memory-based AI context

## Repository Structure

```txt
node-mind/
├── apps/
├── packages/
├── docs/
├── infra/
└── tools/
```
