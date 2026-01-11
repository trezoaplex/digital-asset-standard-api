import { RpcInterface, UmiPlugin } from '@trezoaplex-foundation/umi';
import { DasApiInterface, createDasApiDecorator } from './decorator';

export const dasApi = (): UmiPlugin => ({
  install(umi) {
    umi.rpc = createDasApiDecorator(umi.rpc);
  },
});

declare module '@trezoaplex-foundation/umi/dist/types/Umi' {
  interface Umi {
    rpc: RpcInterface & DasApiInterface;
  }
}
