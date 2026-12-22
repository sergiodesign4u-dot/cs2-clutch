# design/system: the code the product loads
1. Token levels: primitive and semantic, plus a component token only where no role holds the value (D-263); two jobs are two roles, one use is not yet a role.
2. A component reads colour only through a role or its own token; a colour read by one block only stays that block's primitive (D-278).
3. Geometry, type and motion come straight from the primitives; no hex, pixel or font name in a component. Motion lives in a token, a component or a pattern; on a screen transition, animation and @keyframes are forbidden, bar the four blocks named in architecture.md, and a new length is the founder's (D-310).
4. New appears here first, then on a screen (D-284). A new component: its css here, its page in design/kit/, its record in design/kit/_nav.js in its level's group, its row in design/kit/inventory.md with its level, its @import in its level's group of index.css, not at the end.
5. A state is a token, not a style in a class: hover, press and focus read --bg-hover, --bg-active, --line-focus and their kin, never a colour written in a :hover.
6. Every role, state token and component token has its value in [data-theme="light"] too (D-258); one without it is a defect.
7. A pattern lives in patterns/: from three grey screens, built from components, no style of its own (D-281).
8. Adaptation lives in a token, a component, a pattern or the shell; a width @media in a screen file is forbidden (D-293). A query on the person's settings, reduced motion or hover, is not adaptation and may stand there (D-295). A heading's or a lead's size never switches at a width: it is a clamp() on its place (D-295); small sizes that switch with a compact component's form are the founder's named exceptions, listed in design/kit/docs/responsive.md (D-296); a new one needs its row there.
Details: design/kit/docs/architecture.md.
