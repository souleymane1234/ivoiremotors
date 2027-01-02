import {
  BadRequestException,
  Controller,
  Post,
  UploadedFile,
  UploadedFiles,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { FileInterceptor, FilesInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'node:path';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';

const VIDEO_TYPES = new Set(['video/mp4', 'video/webm', 'video/quicktime', 'video/ogg']);

@Controller('admin/uploads')
@UseGuards(JwtAuthGuard)
export class UploadsController {
  constructor(private readonly config: ConfigService) {}

  @Post()
  @UseInterceptors(
    FilesInterceptor('files', 12, {
      storage: diskStorage({
        destination: './uploads',
        filename: (_req, file, callback) => {
          const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
          callback(null, `${unique}${extname(file.originalname) || '.jpg'}`);
        },
      }),
      limits: { fileSize: 8 * 1024 * 1024 },
    }),
  )
  upload(@UploadedFiles() files: Express.Multer.File[]) {
    const base = this.config.get<string>('PUBLIC_URL') ?? 'http://localhost:3000';
    return {
      urls: (files ?? []).map((file) => `${base}/uploads/${file.filename}`),
    };
  }

  @Post('video')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: './uploads',
        filename: (_req, file, callback) => {
          const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
          callback(null, `${unique}${extname(file.originalname) || '.mp4'}`);
        },
      }),
      limits: { fileSize: 40 * 1024 * 1024 },
      fileFilter: (_req, file, callback) => {
        if (!VIDEO_TYPES.has(file.mimetype)) {
          callback(new BadRequestException('Formats vidéo acceptés : MP4, WebM, MOV.'), false);
          return;
        }
        callback(null, true);
      },
    }),
  )
  uploadVideo(@UploadedFile() file?: Express.Multer.File) {
    if (!file) throw new BadRequestException('Ajoutez une vidéo.');
    const base = this.config.get<string>('PUBLIC_URL') ?? 'http://localhost:3000';
    return { url: `${base}/uploads/${file.filename}` };
  }
}
