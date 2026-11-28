# Vice Bay playability

## Fixed
1. **Frameloop freeze.** The observer now watches the game root ref (not a `getElementById`
   lookup) and re-arms once WebGL is ready, with a 240px rootMargin. The loop is
   `!document.hidden && inView`, so a hidden tab or a scrolled-off hero stops rendering
   but a visible canvas can never stick on `never`.
2. **Start control.** Overlay is `pointer-events-auto`, the button autofocuses, Enter
   starts, and a click on the backdrop starts. The game root takes focus on pointer down.
3. **Dead frame on some GPUs.** `PostChain` probes `EXT_color_buffer_half_float` /
   `EXT_color_buffer_float` and only uses `HalfFloatType` when the context advertises it;
   otherwise it renders LDR. ACES tonemapping runs either way.
4. **Keyboard.** Drive handlers ignore events originating in inputs, textareas, selects,
   contenteditable or dialogs, so typing in the command palette or contact form never
   drives the car and never has Space preventDefault-ed.
5. **Mobile.** The wrapper help bar is removed; the game HUD owns controls and the touch
   pads are the only bottom chrome below `sm`.

## Deliberately unchanged
- Hidden tab pauses rendering; it does not tear down the scene.
- Reduced motion keeps the static poster instead of the canvas.
