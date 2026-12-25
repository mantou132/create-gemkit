#!/usr/bin/env node
import { init } from '@mantou/gemkit/init';

const args = process.argv.slice(2);
const tailwind = args.includes('--tailwind');
const dir = args.find((arg) => !arg.startsWith('-'));

init(dir, { tailwind });
