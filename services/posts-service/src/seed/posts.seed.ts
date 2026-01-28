import { Injectable, OnModuleInit } from "@nestjs/common";
import { PostsService } from "src/posts/posts.service";

@Injectable()
export class PostsSeed implements OnModuleInit {
    constructor(private readonly postsService: PostsService) {}
    async onModuleInit() {
        const posts = await this.postsService.findAllPosts();
        if (posts.length > 0) return;

        await this.postsService.createPost('Hola, este es el primer post', 'Post 1', 1, 'usuario1');
        await this.postsService.createPost('Hola, este es el segundo post', 'Post 2', 2, 'usuario2');
       
        console.log('Posts seed creados');
    }
}