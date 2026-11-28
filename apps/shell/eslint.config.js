import pf from '@pf/config/eslint';
import nextVitals from 'eslint-config-next/core-web-vitals';

const config = [...nextVitals, ...pf];
export default config;
