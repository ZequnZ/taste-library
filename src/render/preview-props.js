// Maps the gallery's card hover / Hold state onto the entry's own boolean prop.
// `undefined` releases the preview, so the component returns to its local state.
export const previewPropsFor = (entry, active) => (
  active === undefined || !entry.previewProp ? {} : { [entry.previewProp]: active }
);
