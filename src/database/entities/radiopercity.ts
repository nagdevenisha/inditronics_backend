import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { Station } from "./station";


@Entity()
export class RadioPerCity {

  @PrimaryGeneratedColumn()
  id!: number;

  @Column({unique:true})
  city!: string;

  @OneToMany(() => Station, station => station.city)
  stations!: Station[];
}
