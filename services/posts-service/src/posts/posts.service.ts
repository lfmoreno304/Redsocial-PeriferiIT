import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Posts } from './posts.entity';
import { Repository } from 'typeorm';

@Injectable()
export class PostsService {
    constructor(
        @InjectRepository(Posts)
        private readonly postsRepository: Repository<Posts>,
    ) {} 
    
    createPost(message: string, title: string, userId: number, username: string) {
        const newPost = this.postsRepository.create({
            message,
            title,
            UserId: userId,
            userName: username,
        });
        return this.postsRepository.save(newPost);
    }

    findAllPosts() {
        return this.postsRepository.find({
            order: { createdAt: 'DESC' },
        });
    }
}
