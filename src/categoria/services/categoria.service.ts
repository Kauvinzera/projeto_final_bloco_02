import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Categoria } from "../entities/categoria.entity";
import { ILike, Repository } from "typeorm";
import { DeleteResult } from "typeorm/browser";

@Injectable()
export class CategoriaService {

    constructor(
        @InjectRepository(Categoria)
        private categoriaRepository: Repository<Categoria>) {
        }

        async findAll(): Promise<Categoria[]> {
            return await this.categoriaRepository.find()
        }

        async findById(id: number): Promise<Categoria> {
            const localiza = await this.categoriaRepository.findOne({
                where: {
                    id
                },
        })
        if(!localiza) {
            throw new HttpException("Categoria não foi encontrada", HttpStatus.NOT_FOUND);
        }    
        return localiza
        }

        async findByNome(nome: string): Promise<Categoria[]> {
            const localiza = await this.categoriaRepository.find({
                where: {
                    nome: ILike(`%${nome}%`)
                },
            });

            if(localiza.length === 0) {
                throw new HttpException("Nenhuma categoria encontrada", HttpStatus.NOT_FOUND)
            }

            return localiza
        }

        async create(categoria: Categoria): Promise<Categoria> {
        try {
            return await this.categoriaRepository.save(categoria);
        } catch (error) {
            throw new HttpException("Não foi possível criar categoria com os parâmetros fornecidos!", HttpStatus.BAD_REQUEST)
        }
        }

        async update(categoria: Categoria): Promise<Categoria> {
            let buscaCategoria = await this.findById(categoria.id)

            if(!buscaCategoria)
                throw new HttpException("Não existe categoria com o ID fornecido", HttpStatus.NOT_FOUND)
                    try {
            return await this.categoriaRepository.save(categoria);
        } catch (error) {
            throw new HttpException("Não foi possível criar categoria com os parâmetros fornecidos!", HttpStatus.BAD_REQUEST)
        }
        }

        async delete(id: number): Promise<DeleteResult> {
            const localiza = await this.findById(id);
            if(!localiza) {
                throw new HttpException("Categoria com o id " + id + "não foi encontrado", HttpStatus.NOT_FOUND)
            }
            try {
                return await this.categoriaRepository.delete(id);
            } catch (error) {
                throw new HttpException("Falha ao deletar!", HttpStatus.BAD_REQUEST)
            }
        }

}