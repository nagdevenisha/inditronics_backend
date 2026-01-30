import { Column, CreateDateColumn, Entity, Index, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { User } from "./user";



@Entity("refresh_token")
export class RefreshToken{
       
    @PrimaryGeneratedColumn()
    id!:number

    @Column({ type: "uuid" })
    userId!: string;

    @Column()
    @Index({ unique: true })
    token!: string;

    @ManyToOne(() => User, { onDelete: "CASCADE" })
    user!: User;

    @Column({ type: "timestamp", nullable: false })
    expiresAt!: Date;

    @Column({ default: false })
    revoked!: boolean;

    @CreateDateColumn()
    createdAt!: Date;

}