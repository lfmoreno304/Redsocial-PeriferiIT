import { Module } from '@nestjs/common';
import { PostsService } from './posts.service';
import { PostsController } from './posts.controller';
import { PostsSeed } from 'src/seed/posts.seed';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Posts } from './posts.entity';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  imports: [TypeOrmModule.forFeature([Posts]),AuthModule],
  controllers: [PostsController],
  providers: [PostsService, PostsSeed],
})
export class PostsModule {}
