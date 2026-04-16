import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty } from "class-validator";
import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({name: 'tb_categoria'})
export class Categoria {

    @PrimaryGeneratedColumn()
    @ApiProperty()
    id! : number;

    @IsNotEmpty()
    @Column({length: 100, nullable: false})
    @ApiProperty()
    nome! : string;

    @Column({length: 255, nullable: false})
    @ApiProperty()
    descricao! : string;

    @Column({length: 500, nullable: false})
    @ApiProperty()
    imagem! : string;
}