'use strict';

// JSON Cleanup Sprint
// Read a JSON array of records from stdin, keep the first record for each
// id, sort the survivors by ascending numeric id, and write the result as
// a JSON array to stdout with every field of each record preserved.

let input = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', (chunk) => { input += chunk; });
process.stdin.on('end', () => {
  const records = JSON.parse(input);

  // First occurrence wins: a later duplicate never replaces the stored one.
  const firstById = new Map();
  for (const record of records) {
    if (!firstById.has(record.id)) firstById.set(record.id, record);
  }

  // Numeric sort (not lexicographic), so negatives and multi-digit ids
  // order correctly: -10 < -2 < 3 < 20.
  const cleaned = [...firstById.values()].sort((a, b) => a.id - b.id);

  process.stdout.write(JSON.stringify(cleaned));
});
