import { BeforeInsert, Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn} from "typeorm";
import bcrypt from "bcryptjs";
import { Team } from "./teams";
import { TeamMember } from "./member";
import { Task } from "./task";


export enum UserRole {
  ADMIN = "admin",
  TEAMLEAD = "teamlead",
  QA = "QA",
  ANNOTATOR="annotator"
}

@Entity("users")
export class User{
    
    @PrimaryGeneratedColumn()
    id!:number;
     
    @Column()
    name!:string;

    @Column({unique:true})
    email!:string;

    @Column({unique:true})
    password!:string;

      
    @Column({type:"enum",enum:UserRole,default:UserRole.ADMIN})
    role!:string;

    @CreateDateColumn({ type: "timestamp" })
    createdAt!:Date;

    @Column({ type: "boolean", default: true })
    isActive!:boolean;

    // team lead of many teams
    @OneToMany(() => Team, (team) => team.team_lead)
    leadTeams!: Team[];

    // member of many teams
    @OneToMany(() => TeamMember, (tm) => tm.user)
    teamMemberships!: TeamMember[];

    // task assignment mapping
    @OneToMany(() => Task, (task) => task.assignedBy)
    assignedTasksByMe!: Task[];

    @OneToMany(() => Task, (task) => task.assignedTo)
    assignedTasksToMe!: Task[];


    @UpdateDateColumn()
    updatedAt!: Date;

     @BeforeInsert()
        async hashPassword() {
            this.password = await bcrypt.hash(this.password, 10);
        }
}