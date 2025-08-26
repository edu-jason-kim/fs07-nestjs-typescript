import { Injectable } from '@nestjs/common';
import { File } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';

interface CreateFileData {
  name: string;
  path: string;
  size: number;
}

@Injectable()
export class FilesRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateFileData): Promise<File> {
    return this.prisma.file.create({ data });
  }

  async findAll(): Promise<File[]> {
    return this.prisma.file.findMany();
  }
}
