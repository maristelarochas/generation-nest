import { IsNotEmpty } from "class-validator";
import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({name: 'tb_produto'})
export class Produto {
    @PrimaryGeneratedColumn()
    id: number;

    @IsNotEmpty()
    @Column({ length: 100, nullable: false})
    nome: string;

    @IsNotEmpty()
    @Column({ length: 1000, nullable: false})
    descricao: string;

    @IsNotEmpty()
    @Column()
    preco: number;

    @IsNotEmpty()
    @Column()
    plataforma: string;
}