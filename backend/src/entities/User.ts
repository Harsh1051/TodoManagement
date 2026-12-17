import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { Todo } from "./Todo";
import { Company } from "./Company";

@Entity({ name: "user" })
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "varchar", length: 191 })
  firstName!: string;

  @Column({ type: "varchar", length: 191 })
  lastName!: string;

  @Column({ type: "varchar", length: 191, unique: true })
  email!: string;

  @Column({ type: "varchar", length: 191 })
  password!: string;

  @Column({ type: "varchar", length: 191, nullable: true })
  gender?: string | null;

  @Column({ type: "varchar", length: 191, default: "user" })
  role!: string;

  @Column({ type: "int", nullable: true })
  companyId?: number | null;

  @ManyToOne(() => Company, (company) => company.users, {
    nullable: true,
    onDelete: "SET NULL",
    onUpdate: "CASCADE",
  })
  @JoinColumn({ name: "companyId" })
  company?: Company | null;

  @OneToMany(() => Todo, (todo) => todo.user)
  todos!: Todo[];

  @OneToMany(() => Todo, (todo) => todo.updatedBy)
  updatedTodos!: Todo[];
}
