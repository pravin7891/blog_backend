import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToMany,
  JoinTable,
} from 'typeorm';
import { Exclude } from 'class-transformer';
import { Role } from '../../roles/entities/role.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ type: 'varchar', length: 300 })
  email: string;

  @Column({ type: 'varchar', length: 255, select: false })
  @Exclude()
  password: string;

  @Column({ type: 'datetime', nullable: true })
  lastLoggedAt: Date;

  @Column({ type: 'varchar', length: 300, nullable: true })
  verification_code: string;

  @Column({ type: 'datetime', nullable: true })
  verification_code_expiry: Date;

  @CreateDateColumn({ select: false })
  createdAt: Date;

  @UpdateDateColumn({ select: false })
  updatedAt: Date;

  constructor(partial: Partial<User>) {
    Object.assign(this, partial);
  }

  //, (role) => role.users, { cascade: true,}
  @ManyToMany(() => Role)
  @JoinTable({
        joinColumn: { name: 'usersId', referencedColumnName: 'id'},
        inverseJoinColumn: { name: 'rolesId', referencedColumnName: 'id'}
  })
  roles: Role[];
}
