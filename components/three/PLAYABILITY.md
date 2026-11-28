# Vice Bay playability fix (applied locally as 7aff0d8)

## Root causes
1. IntersectionObserver used getElementById before stable layout; frameloop could stick on `never`.
2. Start overlay lacked explicit pointer-events-auto in some stacking contexts.
3. EffectComposer HalfFloatType blacks out on some GPUs.
4. Mobile help chrome could compete with touch pads.
5. Keyboard handlers were passive so preventDefault failed for arrows.

## Fixes in MiamiDriveGame.tsx (local commit 7aff0d8)
- rootRef + IntersectionObserver after webglReady
- shouldLoop = inView || playing
- faster idle-gate (400ms/2s)
- StartOverlay pointer-events-auto, Enter/click to start
- keydown/keyup passive:false, preventDefault on all drive keys
- EffectComposer without HalfFloatType
- tabIndex + focus on pointer down

TopologyWrapper.tsx already pushed: mobile chrome hidden, z-index fixed.

Pull/push local branch commit 7aff0d8 to finish deploy.
