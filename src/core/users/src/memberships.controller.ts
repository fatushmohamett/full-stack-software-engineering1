import { Body, Controller, Param, Post } from '@nestjs/common';
import { MembershipsService } from './memberships.service';

@Controller('communities/:id/members')
export class MembershipsController {
  constructor(private readonly service: MembershipsService) {}

  @Post()
  create(
    @Param('id') communityId: string,
    @Body('userId') userId: string,
  ) {
    return this.service.create(userId, communityId);
  }
}
