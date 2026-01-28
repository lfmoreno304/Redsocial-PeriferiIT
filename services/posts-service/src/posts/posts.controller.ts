import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { PostsService } from './posts.service';
import { JwtAuthGuard } from 'src/auth/jwt.guard';


@Controller('posts')
@UseGuards(JwtAuthGuard)
export class PostsController {
  constructor(private readonly postsService: PostsService) {}
  
  @Get()
  getAllPosts() {
    return this.postsService.findAllPosts();
  }

  @Post()
  createPost(@Body('message') message: string, @Body('title') title: string, @Req() req: any) {
    return this.postsService.createPost(message, title, req.user.userId, req.user.username);
  }
}
