// How each bento tile spans the grid, so any number of photos fills complete rows.
/*
  Wide screens have three columns. A "big" lead takes a 2 x 2 block, a "wide"
  tile takes two columns of one row. Phones have two columns; when the count is
  odd the lead spans both, so no tile stands alone on the last row.
*/

export type DeskShape = "big" | "wide" | "full" | "tile";
export type TileShape = { desk: DeskShape; phoneWide: boolean };

export function tileShape(index: number, count: number): TileShape {
  const phoneWide = index === 0 && count % 2 === 1;
  if (count === 1) return { desk: "full", phoneWide };

  const extra = count % 3;
  if (index === 0) return { desk: extra === 0 ? "big" : "wide", phoneWide };
  if (index === count - 1 && extra === 1) return { desk: "wide", phoneWide };
  return { desk: "tile", phoneWide };
}

const DESK_SIZES: Record<DeskShape, string> = { big: "66vw", wide: "66vw", full: "100vw", tile: "33vw" };

export function tileSizes({ desk, phoneWide }: TileShape): string {
  return `auto, (min-width: 48rem) ${DESK_SIZES[desk]}, ${phoneWide ? "100vw" : "50vw"}`;
}
