Target: https://motionsites.ai/?prompt=vasari-vhs-hero — the Leon VHS shelf; motion only.
Destination: components/blocks/NewsletterGrid.tsx and app/globals.css in Next.js 16 / React 19.
Fidelity: mixed, motion-faithful; retain MedTech copy, photos, green/cream palette, native accessible dialog.

## Reference motion notes
Reference observed from the supplied interaction spec: a spring-smoothed endless shelf centers one book; the selected cuboid turns its cover toward the visitor while neighbors ease apart using the specified B(r) spacing curve. Cover shading follows openness. Caption changes through a direction-aware 650 ms masked slide. Arrows, keyboard, spine selection, and trackpad wheel navigate. Clicking the cover grows a sheet from its bounds over 1050 ms and staggers masked text lines. Mobile uses a compact shelf and full-screen sheet; reduced motion is instant.

## Implementation checks
Record actual browser capture and frame comparison when reference access and capture tooling are available.
