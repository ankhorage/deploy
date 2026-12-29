import { expect, test } from 'bun:test';

import packageJson from '../../package.json';
import {
  createProjectAndroidDeploymentPlan,
  createProjectIosDeploymentPlan,
  createProjectReleasePlan,
  createProjectWebDeploymentPlan,
  inspectProjectAndroidDeployment,
  inspectProjectIosDeployment,
  inspectProjectRelease,
  inspectProjectWebDeployment,
} from '../project';

import { CAPABILITIES } from './index';

test('published deployment capabilities match the canonical package catalog', () => {
  expect(JSON.stringify(packageJson.ankh.capabilities)).toBe(JSON.stringify(CAPABILITIES));
  expect(CAPABILITIES.map(({ id }) => id)).toEqual([
    'deploy.inspect',
    'deploy.target.plan',
    'deploy.release.plan',
    'deploy.execute',
  ]);
});

test('inspection and planning capabilities have distinct project operations', () => {
  expect(typeof inspectProjectRelease).toBe('function');
  expect(typeof inspectProjectWebDeployment).toBe('function');
  expect(typeof inspectProjectIosDeployment).toBe('function');
  expect(typeof inspectProjectAndroidDeployment).toBe('function');
  expect(typeof createProjectReleasePlan).toBe('function');
  expect(typeof createProjectWebDeploymentPlan).toBe('function');
  expect(typeof createProjectIosDeploymentPlan).toBe('function');
  expect(typeof createProjectAndroidDeploymentPlan).toBe('function');
});
