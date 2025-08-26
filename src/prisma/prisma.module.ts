import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Global()
@Module({
  providers: [PrismaService],
  // 외부에서 내부 provider를 사용하게 하려면 exports가 필수
  exports: [PrismaService],
})
export class PrismaModule {}
