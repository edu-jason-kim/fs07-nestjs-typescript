import { Injectable } from '@nestjs/common';
import { FilesRepository } from './files.repository';
import { CreateFileDTO } from './files.dto';
import { File } from '@prisma/client';

@Injectable()
export class FilesService {
  constructor(private readonly repository: FilesRepository) {}

  async createFile(createFileDTO: CreateFileDTO): Promise<File> {
    const { name, path, size } = createFileDTO;
    return this.repository.create({ name, path, size });
  }

  async getAllFiles(): Promise<File[]> {
    return this.repository.findAll();
  }
}
