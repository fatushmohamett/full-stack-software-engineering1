Core Design Document

1. User Stories

1. As a user, I want to create an account so that I can access the platform.
2. As a user, I want to create a community.
3. As a user, I want to view all available communities.
4. As a user, I want to search communities by name.
5. As a user, I want to view community details.
6. As a user, I want to join a community.
7. As a community owner, I want to manage my community.
8. As an administrator, I want to manage users and communities.

2. Roles

System-Level Roles

- ADMIN: Manages the entire platform.
- USER: Uses the platform.

Community-Level Roles

- OWNER: Creates and manages a community.
- MODERATOR: Helps manage community activities.
- MEMBER: Participates in the community.

3. Entities

User

- id
- name
- email
- password
- role
- createdAt

Community

- id
- name
- description
- type
- createdAt

Membership

- id
- userId
- communityId
- role
- joinedAt

Post

- id
- userId
- communityId
- content
- createdAt

Comment

- id
- postId
- userId
- content
- createdAt

4. API

Method| Endpoint| Description
GET| /api/communities| Get all communities
GET| /api/communities/:id| Get community by ID
POST| /api/communities| Create a community

Search

GET /api/communities?search=technology

Search communities by name.

Error Handling

- 404: Community not found.
- 400: Invalid input.
- 201: Community created successfully.
