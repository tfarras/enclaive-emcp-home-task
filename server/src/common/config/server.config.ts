import { registerAs } from '@nestjs/config';

export const SERVER_CONFIG_TOKEN = Symbol('SERVER_CONFIG_TOKEN');

export type ServerOptions = {
  port: number;
};

export const ServerConfig = registerAs(
  SERVER_CONFIG_TOKEN,
  (): ServerOptions => {
    const { PORT } = process.env;

    return {
      port: Number.parseInt(PORT, 10),
    };
  },
);
