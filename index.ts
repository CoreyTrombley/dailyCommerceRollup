import data from './data.json';
import { transformToDailyRollup } from './transformToDailyRollup';


function run() {
  console.log('Starting transformation...');
  const startedAtMs = Date.now();
  const rollup = transformToDailyRollup(data);
  const elapsedMs = Date.now() - startedAtMs;
  console.log(`Transformation took ${elapsedMs}ms`);
  console.log('Transformation complete. Result:');
  console.log(JSON.stringify(rollup, null, 2));
}

run();