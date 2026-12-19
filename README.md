# JSON Cleanup Sprint

Entry for the make.fun bounty "JSON Cleanup Sprint: One Program, Perfect Output".

`main.js` (Node, standard library only) reads a JSON array of records from stdin, keeps the first record for each `id`, sorts survivors by ascending numeric `id`, and writes the JSON array to stdout with every field preserved.

Run: `echo '[{"id":2,"v":"b"},{"id":1,"v":"a"},{"id":2,"v":"dup"}]' | node main.js`
Output: `[{"id":1,"v":"a"},{"id":2,"v":"b"}]`

Tested: duplicate ids (first wins), negative and multi-digit numeric ordering, empty array, safe-integer boundary ids.
