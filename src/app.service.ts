import { Injectable } from '@nestjs/common';

// provider로 등록되는 클래스는 injectable 데코레이터를 가짐
@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }
}
