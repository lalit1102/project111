# Streaming Monitoring Projects

This repository contains requirement documents, architecture planning, API references, and development task breakdown for two separate projects:

1. SRS Server Monitoring System
2. MediaMTX Stream Management System

---

# SRS Server Monitoring System

# Goal

Build a centralized monitoring UI for multiple SRS servers.
This application is ONLY for monitoring.
No stream create/update/delete operations are required.
The application will store all SRS server details locally in browser local storage as JSON configuration.
The frontend application will directly use configured server URLs to fetch monitoring details.

---

# Technology Stack

# Frontend

- Next.js
- TypeScript
- Tailwind CSS
- React Query
- Zustand
- Recharts
- Axios

# Backend

No backend required for initial version.

Frontend application will directly communicate with SRS APIs.

# Storage

- Browser Local Storage

---

# Local Storage Structure

# json

```json
[
  {
    "id": "server-1",
    "name": "Mumbai SRS",
    "apiUrl": "http://10.0.0.1:1985/api/v1"
  },
  {
    "id": "server-2",
    "name": "Singapore SRS",
    "apiUrl": "http://10.0.0.2:1985/api/v1"
  }
]
```

---

# Application Pages

# 1 Dashboard Page

# Features

- Show all configured SRS servers
- Show online/offline status
- Show total stream count per server
- Show total clients per server
- Show CPU usage
- Show memory usage
- Show bandwidth usage
- Show server uptime

# UI Components

- Summary cards
- Server statistics table
- CPU usage graph
- Memory usage graph
- Bandwidth graph

---

# 2 Streams Listing Page

# Features

- List streams from all servers
- Table view
- Multi-server filter
- Search streams
- Filter by:
  - Server
  - App Name
  - Stream Name
  - Active Status

# Table Columns

| Column | Description |
|---|---|
| Server Name | SRS server |
| App | App name |
| Stream | Stream name |
| Publisher | Publisher connected |
| Clients | Connected clients |
| Bitrate | Current bitrate |
| Uptime | Stream uptime |
| Status | Active/Inactive |

---

# 3 Stream Detail Page

# Features

- Show complete stream details
- Show connected clients
- Show bandwidth information
- Show publisher details
- Show codec details
- Show stream uptime
- Show inbound/outbound bitrate
- Graph visualization

# Graphs

- Incoming bandwidth graph
- Outgoing bandwidth graph
- Bitrate graph
- Client count graph

# Stream Details Section

- Stream ID
- Server Name
- App Name
- Stream Name
- Publish Time
- Video Codec
- Audio Codec
- Resolution
- FPS
- Publisher IP

# Client Details Section

- Client ID
- Client IP
- Connection Duration
- Client Type

---

# SRS APIs

# Get Streams

```http
GET /api/v1/streams
```

# Get Clients

```http
GET /api/v1/clients
```

# Get VHosts

```http
GET /api/v1/vhosts
```

# Get Summaries

```http
GET /api/v1/summaries
```

# Get System Process Stats

```http
GET /api/v1/system_proc_stats
```

# Get Memory Information

```http
GET /api/v1/meminfos
```

---

# Suggested Frontend Folder Structure

# text

```text
src/
  app/
  components/
  services/
  hooks/
  store/
  types/
  utils/
```

---

# Suggested Service Structure

# text

```text
services/
  srs/
    getStreams.ts
    getClients.ts
    getServerStats.ts
    getSummaries.ts
```

---

# Important Metrics

- Active streams
- Total clients
- CPU usage
- Memory usage
- Network bandwidth
- Publisher count
- Subscriber count
- Stream bitrate
- Stream uptime

---

# Auto Refresh

# Features

- Auto refresh dashboard every 5 seconds
- Auto refresh stream details every 5 seconds
- Retry failed requests
- Show server offline state

---

# Error Handling

# Features

- Handle timeout
- Handle offline server
- Handle invalid JSON response
- Handle CORS issues
- Handle unreachable server

---

# Developer Task Breakdown

# Developer A - Frontend UI

# Tasks

- Initialize Next.js project
- Setup TypeScript
- Setup Tailwind CSS
- Setup routing
- Setup layout
- Create dashboard page
- Create stream listing page
- Create stream detail page
- Build charts using Recharts
- Add filtering
- Add search
- Add pagination
- Setup Zustand store
- Setup React Query
- Add loading states
- Add error states
- Implement auto refresh

---

# Developer B - SRS Integration

# Tasks

- Create SRS API service layer
- Create local storage management
- Create multi-server polling
- Merge streams from multiple servers
- Implement filtering logic
- Calculate metrics
- Parse stream details
- Parse client details
- Handle API failures
- Handle retry logic
- Optimize polling
- Add bandwidth calculations
- Add stream statistics aggregation

---

# MediaMTX Stream Management System

# Goal

Build a monitoring and stream management application for a single MediaMTX server.

Unlike SRS monitoring, this application can create and remove streams.

The application will manage only one MediaMTX server at a time.

---

# Technology Stack

# Frontend

- Next.js
- TypeScript
- Tailwind CSS
- React Query
- Zustand
- Recharts
- Axios

# Backend

Optional for future version.

Frontend can directly communicate with MediaMTX APIs for initial version.

---

# MediaMTX Configuration

# json

```json
{
  "serverName": "Primary MediaMTX",
  "apiUrl": "http://10.0.0.5:9997"
}
```

---

# Application Pages

# 1 Dashboard Page

# Features

- Active streams count
- Active publishers count
- Connected clients count
- CPU usage
- Memory usage
- Network usage
- Server health status

---

# 2 Streams Listing Page

# Features

- Show all active streams
- Search streams
- Filter streams
- Stream status
- Protocol details
- Publisher information

# Table Columns

| Column | Description |
|---|---|
| Stream Name | Stream path |
| Protocol | RTMP/SRT/WebRTC/HLS |
| Publisher | Active publisher |
| Clients | Connected readers |
| Bitrate | Current bitrate |
| Status | Online/Offline |

---

# 3 Stream Details Page

# Features

- Stream metadata
- Stream status
- Publisher details
- Reader details
- Protocol information
- Incoming bandwidth graph
- Outgoing bandwidth graph
- Bitrate graph

---

# Stream Management Features

# Features

- Add stream path
- Edit stream path
- Remove stream path
- Enable/disable path
- Configure stream settings

---

# MediaMTX APIs

# List Paths

# http

```http
GET /v3/paths/list
```

# Get Path Details

# http

```http
GET /v3/paths/get/{name}
```

# Add Path

# http

```http
POST /v3/config/paths/add/{name}
```

# Edit Path

# http

```http
PATCH /v3/config/paths/edit/{name}
```

# Remove Path

# http

```http
DELETE /v3/config/paths/remove/{name}
```

# List RTMP Connections

# http

```http
GET /v3/rtmpconns/list
```

# List RTSP Connections

# http

```http
GET /v3/rtspconns/list
```

# List SRT Connections

# http

```http
GET /v3/srtconns/list
```

# List WebRTC Sessions

# http

```http
GET /v3/webrtcsessions/list
```

---

# Suggested Frontend Structure

# text

```text
src/
  app/
  components/
  services/
  hooks/
  store/
  types/
  utils/
```

---

# Suggested Service Structure

# text

```text
services/
  mediamtx/
    getPaths.ts
    getPathDetails.ts
    createPath.ts
    deletePath.ts
```

---

# Important Metrics

- Active streams
- Active publishers
- Active readers
- Incoming bitrate
- Outgoing bitrate
- Protocol usage
- Connected clients

---

# Auto Refresh

# Features

- Refresh dashboard every 5 seconds
- Refresh stream listing every 5 seconds
- Refresh stream detail every 5 seconds

---

# Error Handling

# Features

- Handle timeout
- Handle unreachable server
- Handle invalid API response
- Handle path conflicts
- Handle stream creation failure

---

# Developer Task Breakdown

# Developer A - Frontend UI

# Tasks

- Initialize Next.js project
- Setup Tailwind CSS
- Setup routing/layout
- Create dashboard page
- Create streams listing page
- Create stream details page
- Build charts
- Add filtering/search
- Add loading states
- Add error states
- Add realtime refresh

---

# Developer B - MediaMTX Integration

# Tasks

- Create MediaMTX API service layer
- Create path management services
- Implement create stream API
- Implement delete stream API
- Parse stream details
- Parse publisher details
- Parse readers details
- Add polling
- Add retry handling
- Add metrics calculation
- Add protocol statistics
- Optimize API requests

---

# Future Enhancements

# SRS

- Authentication
- Historical analytics
- Notifications
- Stream recording monitoring
- RBAC
- Multi-region dashboards

# MediaMTX

- Stream restart
- Recording management
- WebRTC diagnostics
- Stream health alerts
- Historical analytics

---

# Environment Variables

# env

```env
NEXT_PUBLIC_REFRESH_INTERVAL=5000
```

---

# Suggested NPM Packages

# bash

```bash
npm install axios zustand @tanstack/react-query recharts
```

---

# Recommended UI Features

- Dark mode
- Responsive design
- Mobile support
- Realtime updates
- Graph animations
- Server health indicators
- Stream status badges
- Multi-select filters
- Search and sorting