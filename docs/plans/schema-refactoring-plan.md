# Schema Layer Refactoring Plan

> **Date:** 2026-07-16
> **Goal:** Eliminate DRY violations, fix type divergences, and simplify 32-file 3-layer schema hierarchy to a flat ~11-file single source of truth
> **Analysis source:** `docs/pland/` (current file — see inline analysis)

---

## Root Cause Analysis

The current architecture has **3 parallel hierarchies** — `native/`, `zod/`, `inferred/` — with **32 files** containing redundant and increasingly divergent type definitions:

```
src/api/schemas/
├── native/     (10 files — hand-written TS types, enums, interfaces)  ← STALE SOURCE
├── zod/        (11 files — Zod validation schemas)                    ← RUNTIME SOURCE OF TRUTH
└── inferred/   (11 files — z.infer<> wrappers)                       ← MECHANICAL BOILERPLATE
```

**Key findings:**
- `inferred/` is purely mechanical boilerplate — every file is just `z.infer<>` re-exports
- `native/` has drifted from reality — fields differ in optionality, shape, and existence vs. `zod/`
- 4 enums are imported from `native/` into `zod/` via `z.nativeEnum()`, creating a backwards dependency
- No barrel exports exist — consumers must know exact file paths, creating tight coupling
- `native/user.ts` has `ProfileSettingsRequest`/`ProfileSettingsResponse` declared twice (duplication bug)
- ~75 files throughout the codebase import from `inferred/`, ~30 from `native/`, 2 from `zod/`

---

## Target Architecture

```
src/api/schemas/
├── auth.ts              # AuthRequestSchema, AuthResponseSchema, etc. + inferred types
├── chat.ts              # ChatEventSchema, MessageResponseSchema, etc. + inferred types
├── comment.ts           # CommentRequestSchema, CommentResponseSchema, etc. + inferred types
├── common.ts            # ResIdSchema, BaseSchema, PageSchema<T>, + inferred types + enums
├── errors.ts            # CustomErrorSchema + validateCustomError + inferred types
├── notification.ts      # NotificationResponseSchema, + inferred types + enums
├── photo.ts             # PhotoResponseSchema + inferred types
├── post.ts              # PostRequestSchema, PostResponseSchema, etc. + inferred types
├── reaction.ts          # ReactionRequestSchema, etc. + inferred types + enums
├── user.ts              # UserResponseSchema, ProfileSettingsSchema, etc. + inferred types
├── websocket.ts         # StompMessageSchema, etc. + inferred types + enums
└── index.ts             # Barrel export — re-exports everything from all domains
```

**Key changes:**
1. EVERY schema file is self-contained — defines Zod schemas AND exports inferred types
2. Enums live in Zod files as `z.enum([...])` — no dependency on `native/`
3. A single `index.ts` barrel export so consumers import from `@/api/schemas` (or `@/api/schemas/auth` etc.)
4. **~11 files** instead of 32

---

## Implementation Phases

### Phase 0: Pre-Migration Audit (1-2h)

- [ ] Inventory every type exported from `native/` and track whether it's used directly (not through `zod/` / `inferred/`)
- [ ] Inventory every type exported from `inferred/` and map every consumer
- [ ] Identify all **type divergences** between native / zod / inferred for the same conceptual type
- [ ] Identify enum values that exist in only one layer

### Phase 1: Create New Consolidated Schema Files (3-4h)

For each domain (`auth`, `chat`, `comment`, `common`, `errors`, `notification`, `photo`, `post`, `reaction`, `user`, `websocket`):

1. **Copy the existing `zod/` file** as the base
2. **Port enums inline** — replace `z.nativeEnum(ImportedEnum)` with `z.enum([...])` using the same literal values from the native enum
   - If runtime enum objects are needed (e.g. `ContentType.POST`), generate them from the Zod enum via `z.enum(...).enum`
3. **Add inferred type exports** — `export type Foo = z.infer<typeof FooSchema>` directly in the file
4. **Reconcile type divergences** — where native differs from zod, choose **zod's definition as correct** (it's the runtime source of truth) UNLESS native's definition is known to match the backend (requires verification)
5. **Drop dead code** — types in native that have no Zod equivalent (like `AuthReuest` — note typo) should not be ported unless consumed

**Divergence resolution table:**

| Type | Native | Zod | Decision |
|---|---|---|---|
| `BaseSchema.createDate` | `string` (required) | `optional` | Keep Zod (matches runtime behavior) |
| `FetchOptions.body` | `string \| null` | `string \| FormData \| null \| Record<string, any>` | Keep Zod (must support FormData for multipart) |
| `ProfileSettingsRequest` | All optional | All required | Make all optional (native is correct for update PATCH) |
| `StatusType` | `enum StatusType` | `z.enum(["ONLINE","OFFLINE"])` | Zod definition (no nativeEnum import needed) |
| `MessageResponse.photo` | Missing | Added | Keep Zod (backend returns photo) |
| `PollOption.id` | Has `id: ResId` | Missing | Add `id` to Zod schema (likely needed) |
| `CustomError` | `extends Error` | `z.instanceof(Error)` | Keep Zod (runtime validation matters) |
| `BaseEvent.message` / `eventBody` | Required | Optional | Keep Zod (socket events don't always have these) |

### Phase 2: Create Barrel Export (0.5h)

- [ ] Create `src/api/schemas/index.ts` that re-exports everything from each domain file
- [ ] Decide on import convention: consumers SHOULD use `@/api/schemas` (barrel) or `@/api/schemas/auth` (domain file) — prefer domain files for tree-shaking, barrel for convenience
- [ ] Create path alias `@/api/schemas` in tsconfig (if not already present)

### Phase 3: Update All Imports Throughout Codebase (2-3h)

**Rules of thumb for import mapping:**

| Old import | New import |
|---|---|
| `from "@/api/schemas/inferred/auth"` | `from "@/api/schemas/auth"` |
| `from "@/api/schemas/native/common"` | For `ResId` → `from "@/api/schemas/common"` (same type from Zod) |
| `from "@/api/schemas/native/common"` | For `ContentType` enum object → `from "@/api/schemas/common"` (ContentType.enum.POST) |
| `from "@/api/schemas/native/reaction"` | For `ReactionType` → `from "@/api/schemas/reaction"` |
| `from "@/api/schemas/native/websocket"` | For `StompHeaders` etc → `from "@/api/schemas/websocket"` |
| `from "@/api/schemas/zod/chatZod"` | `from "@/api/schemas/chat"` |

**Migration strategy:**
1. Create all new consolidated files alongside existing files (so both exist)
2. Batch-update imports across the codebase using find-and-replace with regex
3. Delete the old `native/`, `zod/`, `inferred/` directories
4. Run TypeScript compiler to catch any lingering broken imports

### Phase 4: Fix Native-Only Consumers That Now Get Different Types (1-2h)

Some files import from `native/` and rely on native-specific shapes that differ from Zod. After migration, they'll get Zod-derived types instead. Manual fixes needed:

- `useChatSocket.tsx` — imports `UserRepresentation`, `StatusType` from native; verify Zod-derived equivalents work
- `useUserStatusSocket.tsx` — same as above
- Various components importing `ResId` from native — should be identical
- `useStompClient.tsx` / `useStompClient_V2.tsx` — imports `StompHeaders`, `Headers`, callback types from native/websocket; port these to zod/websocket.ts

### Phase 5: Clean Up (0.5h)

- [ ] Delete `src/api/schemas/native/` directory
- [ ] Delete `src/api/schemas/zod/` directory
- [ ] Delete `src/api/schemas/inferred/` directory
- [ ] Run `tsc --noEmit` to verify zero type errors
- [ ] Run test suite
- [ ] Remove the duplicate `ProfileSettingsRequest`/`ProfileSettingsResponse` in old native/user.ts (or verify it's already gone with the directory deletion)

---

## Dependency Map: Current vs. Target

### Current (broken):

```
native/  ←── zod/  (imports enums via z.nativeEnum)
zod/     ──→ inferred/  (imports schemas for inference)
app code ──→ inferred/  (primary — ~75 files)
app code ──→ native/    (secondary — ~30 files, for enums + websocket types + ResId)
app code ──→ zod/       (minimal — 2 files, for runtime validation)
           ^
           └── 3 entry points for the same domain model = confusion
```

### Target (clean):

```
zod/ + inferred + enums → single file per domain
    ↑
app code → @/api/schemas/domain-name  (single entry point)
       or → @/api/schemas             (barrel for convenience)
```

---

## Risk Assessment

| Risk | Impact | Mitigation |
|---|---|---|
| Zod-derived type differs from native type → runtime breakage | High | Phase 0 audit + divergence resolution table; verify each against backend |
| Some native-only type is missed during audit | Medium | Keep `tsc --noEmit` as safety net; grep for all imports from native after deletion |
| Barrel export causes circular dependency | Low | Each domain file has no cross-imports (except common → all, which is fine) |
| Tree-shaking broken by barrel export | Low | Encourage consumers to import from domain files, not barrel; barrel is for convenience |
| Renaming `authZod.ts` → `auth.ts` conflicts with existing `native/auth.ts` | Low | Create new files first, delete old ones after import migration |

---

## Estimated Effort

| Phase | Time | Dependencies |
|---|---|---|
| Phase 0: Audit | 1-2h | None |
| Phase 1: Consolidate schemas | 3-4h | Phase 0 |
| Phase 2: Barrel export | 0.5h | Phase 1 |
| Phase 3: Update imports | 2-3h | Phase 1 |
| Phase 4: Fix native-only consumers | 1-2h | Phase 3 |
| Phase 5: Cleanup | 0.5h | Phase 4 |
| **Total** | **8-12h** | |

---

## Verification Checklist

- [ ] `tsc --noEmit` passes with zero errors
- [ ] All existing tests pass
- [ ] No remaining imports from `api/schemas/native/`, `api/schemas/zod/`, or `api/schemas/inferred/`
- [ ] Every type exported from the old `inferred/` is still accessible from the new location
- [ ] Every enum value used in the codebase is still accessible
- [ ] The two socket runtime-validation sites (`useChatSocket.tsx`, `useNotificationSocket.tsx`) receive correct Zod schemas
- [ ] `ProfileSettingsRequest` is not duplicated
- [ ] `ContentType` enum includes `USER` (noted as missing in `api-refactoring-plan.md`)
