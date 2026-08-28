/**
 * Deep merge two objects. Source values override target values.
 * Only plain objects are recursively merged; arrays and primitives are replaced.
 *
 * @param {object} target - The base object
 * @param {object} source - The overriding object
 * @returns {object} A new merged object
 */
export function mergeDeep(target, source) {
  const output = { ...target };

  for (const key of Object.keys(source)) {
    const tVal = target[key];
    const sVal = source[key];

    if (
      sVal &&
      typeof sVal === 'object' &&
      !Array.isArray(sVal) &&
      tVal &&
      typeof tVal === 'object' &&
      !Array.isArray(tVal)
    ) {
      output[key] = mergeDeep(tVal, sVal);
    } else {
      output[key] = sVal;
    }
  }

  return output;
}
