# Architecture Rule Compliance Verification Plan

## Objective
Systematically verify codebase compliance against all architectural rules defined in `/docs/rules/` across 4 rule documents, with efficient sequencing to minimize cascading rework.

## Current Baseline (established)
- **depcruise**: ✅ PASS (1277 modules, 2656 deps)
- **jest**: ✅ 111 suites / 1188 tests PASS
- **eslint**: 54 errors (pre-existing baseline - unused vars in bootstrap, websocket, cache, validation, router, etc.)
- **architecture tests**: 56 tests PASS

## Execution Phases (Optimized for Cascading Efficiency)

### Phase 0: Automated Baseline Capture (15 min)
**Purpose**: Establish immutable baseline before any manual verification
- [ ] Run depcruise → save output
- [ ] Run eslint → save error list (54 baseline errors)
- [ ] Run jest → save test count (111/1188)
- [ ] Run architecture tests → save output
- [ ] Archive baseline artifacts to `.verification-baseline/`

### Phase 1: Service Layer Rules (Highest Impact - Fix Here Cascades Down)
**Order optimized for cascade prevention**: Fix service layer first, as component/layer rules depend on correct service contracts.

| Step | Rule | Verification Method | Auto-Fixable? | Cascade Risk |
|------|------|---------------------|---------------|--------------|
| 1.1 | Rule 1: Taxonomy | grep service files for classification comments | No | High - misclassified services break DI |
| 1.2 | Rule 2: Boundaries | grep `document\|window\|navigate\|View\|Presenter` in `src/services/**` | Partial (auto-remove unused imports) | High - UI leaks break presenter contracts |
| 1.3 | Rule 3: Tier Matrix | grep `cache\|persistence\|network\|websocket` in services vs repos | Yes (move imports) | High - wrong tier encapsulation breaks DI |
| 1.4 | Rule 4: L2/L3 Boundary | grep `document\|window\|navigate\|View\|Presenter\|querySelector` in services; grep `fetch\|normalize\|validate\|WebSocket\|OfflineQueue` in presenters | Partial | High - boundary violations cascade to presenter tests |
| 1.5 | Rule 5: Contract | Verify all async methods return `{success,data}`/`{success,false,error,code}`; mock factories exist | Partial (add missing mocks) | Medium - missing mocks break presenter tests |
| 1.6 | Rule 9: DI Pipeline | Verify bootstrap registration order, factory wiring, L2-L2 injection | Yes (bootstrap fixes) | High - wrong DI breaks all presenter tests |
| 1.7 | Rule 11: Pattern B | grep `invalidateQueries\|getQueryData\|setQueryData` in services (should be 0); verify repo delegation | Yes (move to repos) | High - direct cache access breaks repo abstraction |
| 1.8 | Rule 5/10: Contract & Mocks | Verify all async methods return normalized; mock factories exist for all services | Partial | Medium - missing mocks break tests |

### Phase 2: Component Architecture Rules (Depends on Phase 1)
**Order**: Fix presenter/factory issues after services are stable.

| Step | Rule | Verification Method | Auto-Fixable? | Cascade Risk |
|------|------|---------------------|---------------|--------------|
| 2.1 | Rule 1: MVP Structure | Verify 3 files per component, no 4th file, naming (no `use*` prefix), size limits | Yes (rename/delete) | Low |
| 2.2 | Rule 2: Tier Compliance | grep Tier 2/3 imports in views/presenters/factories | Yes | Medium |
| 2.2b | Rule 3: View render() LSP | Check `render()` overrides for `mountChildren`/`bindEvents` pattern | No | Low |
| 2.3 | Rule 4: Presenter - No Repositories | grep `Repository` in presenters | Yes | Medium |
| 2.4 | Rule 4: Presenter - No Tier 2 | grep `cache\|network\|websocket` in presenters | Yes | Medium |
| 2.4b | Rule 4: Presenter - No Tier 3 for validation | grep `ValidationService` direct import in presenters | Yes | Medium |
| 2.4c | Rule 4: Presenter - No Repositories | grep `Repository` import/injection in presenters | Yes | Medium |
| 2.5 | Rule 5: Factory - Bound Methods | grep `bind(` in factories for service methods | Yes | Medium |
| 2.5b | Rule 5: Factory - No Repositories | grep `Repository` in factories | Yes | Medium |
| 2.6 | Rule 5: Factory - Bound Methods | Verify `bind()` on all injected service methods | Yes | Medium |
| 2.6b | Rule 5: Factory no Repos | Verify no `Repository` fetched from ServiceRegistry | Yes | Medium |
| 2.7 | Rule 10: Dependency Chain | Verify presenter→service→repo→cache chain | No (architectural) | High |

### Phase 3: Layered Architecture Rules (Structural)
| Step | Layer | Verification Method | Cascade Risk |
|------|-------|---------------------|--------------|
| 3.1 | L0 | Verify zero imports from services/components/api/pages | Low |
| 3.2 | L1 | Verify selectors (`getSignedUser`), no DOM/View/STOMP | Low |
| 3.3 | L3a | Views: no services/stores/fetch/STOMP/EventBus/querySelector | Low |
| 3.4 | L3b | Presenters: no DOM, derive from L1, no View/Factory/Router imports | Medium |
| 3.5 | L3c | Factories: inject child factories, inject L2 via injectServices | Medium |
| 3.6 | Pattern B | Verify repos encapsulate cache/persistence, services delegate, shared key builders | High |

### Phase 4: Modules Architecture Rules
| Step | Rule | Verification Method | Cascade Risk |
|------|------|---------------------|--------------|
| 4.1 | Rule 1 | Verify all 16 modules have facade/register/mock/default/types | Low |
| 4.2 | Rule 4 | Verify facades only import L0 + intra-module | Low |
| 4.3 | Rule 3 | Verify store module primitives only, L1 owns schemas | Low |

### Phase 5: Automated Verification Re-run (Final Gate)
| Step | Tool | Command | Success Criteria |
|------|------|---------|------------------|
| 5.1 | depcruise | `npx depcruise src --config .dependency-cruiser.js` | No violations |
| 5.2 | eslint | `npx eslint .` | ≤54 errors (baseline) |
| 5.3 | jest | `NODE_OPTIONS=--experimental-vm-modules npx jest --no-coverage` | 111 suites / 1188+ tests pass |
| 5.5 | architecture tests | `npx jest test/modules/architecture.test.js --no-coverage` | 56 tests pass |

## Cascading Modification Strategy

### High Cascade Risk → Fix Early
1. **Service Layer Rules 1-4, 9, 11** → Fix first (affects all downstream)
2. **DI Pipeline (Rule 9)** → Fix before component rules (components depend on correct DI)
3. **Pattern B (Rule 11)** → Fix before component rules (components depend on service contracts)

### Medium Cascade Risk → Fix After Services Stable
1. **Component Tier Compliance (Rule 2)** → After service contracts stable
2. **Presenter Repo/Tier 2/3 bans** → After service contracts stable
3. **Factory bound methods** → After service method signatures stable

### Low Cascade Risk → Fix Last
1. **File naming/size limits** (Rule 1)
2. **View LSP render() override** (Rule 3)
2. **Layer/Module structural rules** (L0-L5, Module rules)

## Execution Rules
1. **One rule at a time** - verify, fix, test, commit
2. **Test after each fix** - run affected test suites + full suite periodically
3. **Commit per rule** - conventional commit messages
3. **Re-run automated gates** after each phase
4. **Update TODO** in real-time

## Baseline Artifacts Location
`.verification-baseline/` - created in Phase 0

## Success Criteria
- [ ] depcruise: 0 violations
- [ ] eslint: ≤54 errors (baseline)
- [ ] jest: 111 suites / 1188+ tests pass
- [ ] architecture tests: 56 pass
- [ ] All 100+ manual checks verified

## Timeline Estimate
- Phase 0: 15 min
- Phase 1: 2-3 hours (highest leverage)
- Phase 2: 1-2 hours
- Phase 3: 30 min
- Phase 4: 30 min
- Phase 5: 15 min
**Total: ~4-6 hours**