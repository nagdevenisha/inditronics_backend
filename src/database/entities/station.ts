import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from "typeorm";
import { RadioPerCity } from "./radiopercity";


@Entity()
export class Station {

  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  station!: string;

  @ManyToOne(() => RadioPerCity, city => city.stations, {
    onDelete: "CASCADE"
  })
  city!: RadioPerCity;
}
