// Plants: label the parts, match parts with their jobs, or put a plant story in order.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.slStations = KK.slStations || {};
  KK.slStations.plant = (C, lib) => ({
    gen(t, cfg, B, english, day) {
      const mode = lib.mode(t, day, 'plant', cfg);
      if (mode === 'path') {
        const P = lib.fresh(t, day, 'path', C.paths, (x) => x.id);
        return Object.assign({ mode, answer: 'match', path: C.paths.indexOf(P) }, lib.order.start(t, P.steps.map((_, i) => i)));
      }
      const pic = mode.startsWith('flower') ? 'flower' : 'whole';
      return Object.assign({ mode, answer: 'match', pic, jobs: mode === 'jobs' || mode === 'flowerJobs' }, lib.order.start(t, Object.keys(C.plantParts[pic])));
    },
  });
})(typeof window !== 'undefined' ? window : globalThis);
