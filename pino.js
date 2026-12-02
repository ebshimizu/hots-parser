'use strict';
const pino = require('pino');
const pretty = require('pino-pretty');

const stream = pretty({ colorize: true });
const loglevel = process.env.LOGLEVEL || 'warn';

module.exports = pino(
  {
    name: 'hots-parser',
    level: loglevel
  },
  stream
);

