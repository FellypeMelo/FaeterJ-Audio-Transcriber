# React Native Expo Conversion Plan (AI-XP & TDD)

**Track ID:** `rn-conversion_20260408`
**Type:** Refactor/Feature
**Status:** Draft

## Background & Motivation
The current mobile app is built with Flutter (`@mobile/`). We need a full, inch-by-inch conversion to **React Native using Expo**, adhering strictly to the **AI-XP Framework** (Artificially Intelligent eXtreme Programming) and **Clean Architecture**. This involves migrating audio recording (16kHz Mono), mDNS discovery, local notifications, and HTTP uploads to the local server.

## Scope & Impact
- **In Scope:** Complete rewrite of the `@mobile` codebase to React Native (Expo) in a new directory (`mobile-expo`), ensuring 100% feature parity.
- **Out of Scope:** Modifying the backend server or changing the HTTP/mDNS protocol contracts.
- **Impact:** New mobile app architecture built on React Native, maximizing testability, modularity, and adherence to SOLID principles.

## Proposed Solution (Clean Architecture)
We will divide the project into strict layers:
1. **Domain (`src/domain`):** Pure entities (e.g., `Transcription`, `Report`) and Value Objects. No external imports (no React, no HTTP).
2. **Use Cases (`src/usecases`):** Application logic orchestrating domain entities and infrastructure interfaces.
3. **Infrastructure (`src/infrastructure`):** Implementation of interfaces using Expo APIs (`expo-av`, `expo-notifications`), Axios, and AsyncStorage.
4. **Presentation (`src/presentation`):** React Native UI, Zustand for state management.

### TDD Mandate (Red-Green-Refactor)
For every single step:
1. **🔴 RED:** Write a failing Jest test for the requirement.
2. **🟢 GREEN:** Write the absolute minimum code to pass.
3. **🔵 REFACTOR:** Improve design, ensure Max 15 lines/function, DRY, and SOLID compliance.

---

## Phased Implementation Plan

### Phase 1: Project Initialization & TDD Scaffolding
**Objective:** Set up the greenfield Expo environment and testing baseline.
- [x] Task 1.1: Run `npx create-expo-app mobile-expo -t expo-template-blank-typescript`.
- [x] Task 1.2: Configure Jest, `@testing-library/react-native`, ESLint, and Prettier.
- [x] Task 1.3: Create Clean Architecture folder structure (`src/domain`, `src/usecases`, `src/infrastructure`, `src/presentation`).
- **Verification:** Run `npm run test` and confirm the test suite passes (with dummy initial tests).

### Phase 2: Domain Layer (Core Entities & Interfaces)
**Objective:** Define business rules and data models without any framework dependencies.
- [x] Task 2.1: Write tests and implement `Transcription`, `Report`, and `DeviceSettings` entities with Value Objects (e.g., `AudioId`, `ResearcherId`).
- [x] Task 2.2: Define strict interfaces: `IAudioRepository`, `IReportRepository`, `IDiscoveryService`, `INotificationService`, `ISettingsRepository`.
- **Verification:** All domain tests pass. No imports from `react-native`, `expo`, or `axios` exist in `src/domain`.

### Phase 3: Application Layer (Use Cases)
**Objective:** Implement the application orchestrators.
- [x] Task 3.1: TDD `UploadAudioUseCase` (handles file, duration, priority).
- [x] Task 3.2: TDD `CheckQueueStatusUseCase` and `PollTranscriptionUseCase`.
- [x] Task 3.3: TDD `GenerateReportUseCase` and `GetTranscriptionsUseCase`.
- [x] Task 3.4: TDD `DiscoverLocalServerUseCase` (MDNS wrapper logic).
- **Verification:** Use cases successfully orchestrate mock repositories and pass all unit tests.

### Phase 4: Infrastructure Layer (Expo & Third-Party Integrations)
**Objective:** Wire up Expo SDKs to the domain interfaces.
- [x] Task 4.1: TDD `ExpoAudioService` implementing `IAudioRecorder` (using `expo-av` configured for 16kHz Mono).
- [x] Task 4.2: TDD `AxiosAudioRepository` and `AxiosReportRepository` for HTTP port 8000 communication.
- [x] Task 4.3: TDD `ExpoNotificationService` using `expo-notifications`.
- [x] Task 4.4: TDD `AsyncStorageSettingsRepository` for local persistence.
- [x] Task 4.5: Implement `MDNSDiscoveryService` (research Expo-compatible native module or custom plugin for `_marcel._tcp.local.`).
- **Verification:** Integration tests or robust mocked unit tests for all infrastructure implementations pass.

### Phase 5: Presentation Layer (State Management & UI)
**Objective:** Build the React Native UI and wire up the store.
- [x] Task 5.1: Implement Zustand stores (`useAudioStore`, `useSettingsStore`, `useReportStore`) integrating with Use Cases. Write unit tests for store logic.
- [x] Task 5.2: TDD UI Components (Atoms/Molecules) using `@testing-library/react-native`.
- [x] Task 5.3: Implement `HomeScreen` (Bottom Tab Navigator) and `SettingsScreen`.
- [x] Task 5.4: Implement `RecordingScreen` with circular recording visualizer and timer.
- [x] Task 5.5: Implement `HistoryScreen`, `QueueScreen`, and `ReportsScreen` (handling PDF download/view).
- **Verification:** E2E/Component tests pass, verifying UI interactions trigger the correct Use Case flows.

## Migration & Rollback
- The old `mobile` (Flutter) directory will remain untouched until the Expo app achieves 100% parity and is manually approved.
- If necessary, the new app will be verified against the existing backend iteratively.

## Final Verification
- [x] All 5 phases completed with passing tests (`npm run test`).
- [x] Code complies with AI-XP Rules (Functions < 15 lines, Classes < 200 lines, Strict SRP/DIP).
- [x] Audio records correctly and uploads to the backend.
- [x] MDNS correctly resolves the local server IP.