import { synchronize } from './provider';
import { save } from './db';
self.onmessage = async ({ data }) => {
  try {
    const result = await synchronize(
      data.url,
      data.dev,
      data.current,
      data.ids,
      (items, sync) => save(undefined, items, false, sync),
      (stage) => self.postMessage({ stage }),
    );
    self.postMessage({ result });
  } catch (e) {
    self.postMessage({
      error:
        e instanceof TypeError
          ? 'Data source unavailable. Check your connection.'
          : String(e),
    });
  }
};
