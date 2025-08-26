import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
} from '@nestjs/common';
import type { CreateFileDTO } from './files.dto';
import { FilesService } from './files.service';

// endpoint: `/files`
@Controller('files')
export class FilesController {
  constructor(private readonly service: FilesService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  createFile(@Body() createFileDto: CreateFileDTO) {
    return this.service.createFile(createFileDto);
  }

  @Get()
  getAllFiles() {
    return this.service.getAllFiles();
  }
}
