import { Module } from '@nestjs/common';
import { FilesRepository } from './files.repository';
import { FilesService } from './files.service';
import { FilesController } from './files.controller';

@Module({
  imports: [],
  controllers: [FilesController],
  providers: [FilesRepository, FilesService],
})
export class FilesModule {}
