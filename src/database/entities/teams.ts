
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn, } from "typeorm";
import { User } from "./user";
import { TeamMember } from "./member";
import { Task } from "./task";


@Entity("teams")
export class Team{
    

    @PrimaryGeneratedColumn()
     id!:number;
     
     @Column()
     team_name!:string;

     @Column()
     team_lead!:string
  
      @Column()
      city!:string
     
      @Column()
      station!:string
       
      @Column({default:0})
      total_tasks!:number;

      @Column({default:0})
      completed_tasks!:number;

      

        // members relation
        @OneToMany(() => TeamMember, (tm) => tm.team)
        members!: TeamMember[];

        // tasks relation
        @OneToMany(() => Task, (task) => task.team)
        tasks!: Task[];

        @CreateDateColumn({type:"timestamp"})
        createdAt!: Date;

        @UpdateDateColumn()
        updatedAt!: Date;
 


}