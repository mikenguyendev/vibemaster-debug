// Shared helper: print the result and exit 1 when the defect is present.
export function report(present, detail) {
  console.log(detail);
  console.log(present ? 'DEFECT PRESENT' : 'not reproduced');
  process.exitCode = present ? 1 : 0;
}
