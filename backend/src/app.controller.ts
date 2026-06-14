import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  // Quick connectivity check ping between frontend and backend
  @Get('ping')
  ping(): string {
    return 'Online - Backend';
  }
}
