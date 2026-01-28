import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './users.entity';
import { UserSeed } from '../seed/user.seed';

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  providers: [UserService, UserSeed],
  exports: [UserService],
})
export class UsersModule {}