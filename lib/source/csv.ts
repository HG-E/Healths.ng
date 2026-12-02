/** One spreadsheet row. Cells that a spreadsheet would run as a formula are defused. */
export function csvLine(values: (string | undefined)[]) {
  return values
    .map((v) => {
      const flat = (v ?? '').replace(/[\r\n\t]+/g, ' ')
      const safe = /^\s*[=+\-@]/.test(flat) ? `'${flat}` : flat
      return `"${safe.replace(/"/g, '""')}"`
    })
    .join(',')
}
