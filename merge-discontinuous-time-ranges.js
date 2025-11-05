/**
 * Merges discontinuous time ranges within a given threshold.
 *
 * @param {Array<[number, number]>} ranges - Array of [start, end) ranges (unsorted, may overlap)
 * @param {number} threshold - Max gap (in ms) allowed between ranges to still be merged
 * @returns {Array<[number, number]>} - Sorted, non-overlapping merged ranges
 */

const mergeTimeRanges = (ranges, threshold) => {
  if (!Array.isArray(ranges) || ranges.length === 0) return [];

  const sorted = [...ranges].sort((a, b) => a[0] - b[0]);

  const merged = [];
  let current = sorted[0];

  for (let i = 1; i < sorted.length; i++) {
    const [currStart, currEnd] = current;
    const [nextStart, nextEnd] = sorted[i];

    if (nextStart <= currEnd + threshold) {
      current = [currStart, Math.max(currEnd, nextEnd)];
    } else {
      merged.push(current);
      current = sorted[i];
    }
  }

  merged.push(current);

  return merged;
};

module.exports = {
  mergeTimeRanges,
};
