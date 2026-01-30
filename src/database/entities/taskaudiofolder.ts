import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  JoinColumn,
} from "typeorm";
import { Task } from "./task";

@Entity("task_audio_folders")
export class TaskAudioFolder {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @ManyToOne(() => Task, (task) => task.audioFolders, { onDelete: "CASCADE" })
  @JoinColumn({ name: "task_id" })
  task!: Task;


  // example: s3://bucket/raw/20260128/karnal/radiocity/
  @Column({ type: "varchar", length: 500 })
  s3FolderPath!: string;

  // optional: why multiple folders? (re-upload, part1/part2, backup etc.)
  @Column({ type: "varchar", length: 100, nullable: true })
  folderType?: string; // RAW / RETRY / FIXED / PART1 / PART2

  @CreateDateColumn({type:"timestamp"})
  createdAt!: Date;
}
