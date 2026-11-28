import pf from '@pf/config/eslint';
import reactHooks from 'eslint-plugin-react-hooks';

const config = [...pf, reactHooks.configs.flat.recommended];
export default config;
