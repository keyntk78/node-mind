# NodeMind - Service Boundary

## Mục đích

Tài liệu này định nghĩa ranh giới trách nhiệm giữa các service trong NodeMind.

Mục tiêu là:

- tránh trách nhiệm chồng chéo
- giữ các service loosely coupled
- duy trì ownership domain rõ ràng
- hỗ trợ kiến trúc microservice có thể mở rộng

## Tổng quan kiến trúc

NodeMind đi theo:

- Microservices architecture
- API Gateway pattern
- Event-driven communication
- Database per service pattern

## Danh sách service

### API Gateway

#### Trách nhiệm

- Public API entry point
- Request routing
- Authentication forwarding
- Rate limiting
- Request aggregation

#### Không xử lý

- Business logic
- Database ownership
- AI processing

#### Communication

- REST external
- gRPC internal

### Identity Service

#### Trách nhiệm

- User registration
- Login/logout
- JWT authentication
- Refresh token management
- Password reset
- OTP verification
- OAuth authentication
- User identity management

#### Sở hữu dữ liệu

- users
- credentials
- auth_tokens
- oauth_accounts
- otp_codes

#### Không xử lý

- Workspace membership
- Notes
- Graph relationships
- AI processing

#### Publishes Events

- user.created
- user.updated
- user.deleted

#### Consumes Events

- None initially

### Workspace Service

#### Trách nhiệm

- Workspace creation
- Workspace settings
- Member invitations
- Role management
- Workspace membership

#### Sở hữu dữ liệu

- workspaces
- workspace_members
- invitations
- roles

#### Không xử lý

- Authentication
- Note content
- AI features

#### Publishes Events

- workspace.created
- member.invited
- member.joined

#### Consumes Events

- user.created

### Note Service

#### Trách nhiệm

- Note CRUD
- Block management
- Note metadata
- Note hierarchy
- Search indexing trigger
- Realtime note updates

#### Sở hữu dữ liệu

- notes
- note_blocks
- note_metadata

#### Không xử lý

- Authentication
- Graph relationships
- AI orchestration

#### Publishes Events

- note.created
- note.updated
- note.deleted
- note.linked

#### Consumes Events

- workspace.created

### Graph Service

#### Trách nhiệm

- Note relationships
- Backlinks
- Graph traversal
- Graph queries
- Relationship visualization data

#### Sở hữu dữ liệu

- graph_nodes
- graph_edges
- backlinks

#### Không xử lý

- Note content editing
- Authentication
- AI orchestration

#### Publishes Events

- graph.updated

#### Consumes Events

- note.created
- note.updated
- note.deleted
- note.linked

### AI Service

#### Trách nhiệm

- AI chat
- Semantic search
- Embeddings
- Note summarization
- Related note suggestion
- AI-generated content

#### Sở hữu dữ liệu

- embeddings
- ai_conversations
- ai_context_cache

#### Không xử lý

- Authentication
- Workspace permissions
- Primary note ownership

#### Publishes Events

- embedding.created
- ai.summary.generated

#### Consumes Events

- note.created
- note.updated

## Service tương lai

### Search Service

Trách nhiệm:

- Full-text search
- Semantic indexing
- Search ranking

### Realtime Gateway

Trách nhiệm:

- WebSocket connections
- Presence tracking
- Realtime collaboration

## Database Ownership

Mỗi service sở hữu database schema riêng.

Service không được truy cập trực tiếp database của service khác.

Giao tiếp giữa service cần đi qua:

- gRPC
- Events
- Public APIs

## Quy tắc communication

### External Communication

Frontend chỉ giao tiếp với:

- API Gateway

### Internal Communication

Ưu tiên:

- gRPC

Bất đồng bộ:

- RabbitMQ events

## Nguyên tắc event-driven

Event cần:

- immutable
- append-only
- domain-oriented

Ví dụ:

- note.created
- workspace.created
- member.joined

## Quy tắc shared logic

Reusable shared logic nằm trong:

- `packages/core`

AI orchestration nằm trong:

- `packages/agent`

## Mở rộng tương lai

Các service có thể bổ sung:

- Notification Service
- Analytics Service
- Billing Service
- File Storage Service
- AI Workflow Service

## Nguyên tắc kiến trúc

- Ownership boundary rõ ràng
- Database per service
- Loose coupling
- Event-driven workflows
- Domain separation có thể scale
- AI-native extensibility

## Anti-Patterns cần tránh

- Shared database giữa các service
- Cross-service direct table access
- Business logic trong API Gateway
- Circular service dependencies
- AI logic trong service không liên quan

## Trạng thái hiện tại

Implementation target hiện tại:

- API Gateway
- Identity Service
- Workspace Service
- Note Service
- Graph Service
- AI Service
