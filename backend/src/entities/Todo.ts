import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { User } from "./User";
import { Company } from "./Company";

@Entity({ name: "todo" })
export class Todo {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "varchar", length: 191 })
  title!: string;

  @Column({ type: "longtext" })
  description!: string;

  @Column({ type: "varchar", length: 191, default: "Pending" })
  status!: string;

  @CreateDateColumn({ type: "datetime", precision: 6 })
  createdAt!: Date;

  @Column({ type: "int" })
  userId!: number;

  @ManyToOne(() => User, (user) => user.todos, { onDelete: "RESTRICT", onUpdate: "CASCADE" })
  @JoinColumn({ name: "userId" })
  user!: User;

  @Column({ type: "int", nullable: true })
  updatedById?: number | null;

  @ManyToOne(() => User, (user) => user.updatedTodos, {
    nullable: true,
    onDelete: "SET NULL",
    onUpdate: "CASCADE",
  })
  @JoinColumn({ name: "updatedById" })
  updatedBy?: User | null;

  @Column({ type: "int", nullable: true })
  companyId?: number | null;

  @ManyToOne(() => Company, (company) => company.todos, {
    nullable: true,
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  })
  @JoinColumn({ name: "companyId" })
  company?: Company | null;
}
