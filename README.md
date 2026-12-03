# tiny-spreadsheet-01

Single-file spreadsheet formula evaluator for Node 22, no dependencies.

Reads `/input/<id>/workbook.txt`, writes `/output/<id>/values.txt`.
Implements the competition SPEC: tokenizer, precedence-climbing parser,
static cycle detection, Excel-compatible date serials and coercions.
Verified: 1,000,000 on the practice set; 431 extra SPEC edge cases pass.
