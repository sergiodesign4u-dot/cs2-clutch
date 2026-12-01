# design/system: the code the product loads
1. Token levels: primitive and semantic, plus a component token only where no role holds the value (D-263).
2. A component reads colour only through a role or its own token; a colour read by one block only stays that block's primitive (D-278).
3. Geometry, type and motion come straight from the primitives; no hex, pixel or font name in a component.
4. Two jobs are two roles; one use is not yet a role.
5. A new component: its css here, its page in design/kit/, its record in design/kit/_nav.js in its level's group, its row in design/kit/inventory.md with its level, its @import in its level's group of index.css, not at the end.
6. Every role, state token and component token has its pair in [data-theme="light"] (the second theme, D-258), or it does not exist.
Details: design/kit/docs/architecture.md.
