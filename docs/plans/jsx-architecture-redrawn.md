# Custom JSX Architecture Redrawn

```
┌───────────────────────────────────────────────────────────────────────┐
│                          APPLICATION LAYER                              │
│  ┌─────────────────────┐       ┌────────────────────────────────────┐│
│  │  Lightweight Router │◄────►│     EventBus / STOMP Realtime Bus    ││
│  └─────────────────────┘       └────────────────────────────────────┘│
│           │                          ▲                             │
│           │ Instantiates/Navigates   │ Subscribes/Publishes           │
│           ▼                          ▼                             │
│┌─────────────────────────────────────────────────────────────────────┐│
││                     PRESENTER / ORCHESTRATOR                        ││
││  - Owns component state, WebSocket handlers, and EventBus channels  ││
││  - Manages component lifecycle (`init`, `destroy`)                  ││
││  - Pushes updates DIRECTLY to view pointers: `view.nodes.count.text`││
││  - Instantiates & drives the View Component                         ││
│└─────────────────────────────────────────────────────────────────────┘│
│                     ▲  │  Instantiates & Drives  │  ▼                     │
│                     │  ▼                          ▼  │                     │
│┌─────────────────────────────────────────────────────────────────────┐│
││                    DUMB VIEW COMPONENT                              ││
││  - Executes ONCE per creation via JSX Factory (`h`)                 ││
││  - Pure layout blueprinter with ZERO state logic                    ││
││  - Returns dual-key handle: `{ el: RootDOMNode, nodes: {...Pointers} }`││
││  - Compiled by Build Tool (Vite / Babel / esbuild)                  ││
│└─────────────────────────────────────────────────────────────────────┘│
│                           │  Compiled by Build Tool  │                           │
│                           ▼                          ▼                           │
│                ┌─────────────────────────────────────────────────┐          │
│                │            CUSTOM JSX FACTORY (`h` / `jsx`)       │          │
│                │  - Passive, one-shot layout constructor           │          │
│                │  - Polymorphic child unpacking:                     │          │
│                │    • Handles primitives (→ createTextNode)          │          │
│                │    • Handles Nodes (→ appendChild)                  │          │
│                │    • Handles {el, nodes} interfaces (→ append child.el) │      │
│                │  - XSS-safe text node creation (`document.createTextNode`) │    │
│                └─────────────────────────────────────────────────┘          │
│                                                                      │
│                         JSX Syntax Input:                            │
│                         <div class="card"><h1>{title}</h1></div>   │
│                                                                      │
│                         Compiled Output:                               │
│                         h('div', { class: 'card' },                   │
│                           h('h1', null, title))                        │
└─────────────────────────────────────────────────────────────────────────┘
```

## Architecture Flow Summary

1. **Router ↔ EventBus/STOMP** - Bidirectional realtime communication
   - Router subscribes/publishes to the realtime bus
   - Router instantiates/navigates between pages

2. **Router → Presenter** - Orchestrator creates and drives presenters
   - Presenter owns state, WebSocket handlers, EventBus channels
   - Presenter manages lifecycle (`init`, `destroy`)

3. **Presenter → Dumb View** - Instantiates and drives view components
   - View executes exactly once per creation
   - View is pure: zero state logic, zero side effects
   - View returns `{ el: RootDOMNode, nodes: {...Pointers} }`

4. **View ←→ JSX Factory (`h`)** - Build-time compilation target
   - JSX syntax `<div>...</div>` compiles to `h('div', {...}, ...)`
   - Factory is passive: one-shot layout constructor
   - Polymorphic child unpacking handles:
     - Primitives → `document.createTextNode()` (XSS-safe)
     - Native Nodes → `appendChild`
     - `{el, nodes}` interface → append `child.el`
   - Returns real DOM `HTMLElement`

5. **Data Flow**: Presenter → `view.nodes.pointer` → surgical DOM updates
   - No Virtual DOM diffing
   - No reactive state tracking
   - No hidden hook states
   - Deterministic, direct DOM mutation
```

