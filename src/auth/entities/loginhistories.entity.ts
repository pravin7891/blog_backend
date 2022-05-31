import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
  CreateDateColumn,
} from 'typeorm';

@Entity('loginhistories')
export class Loginhistory {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  userid: number;

  @Column({ nullable: true })
  device_type: string;

  @Column({ type: 'varchar', length: 300, nullable: true })
  device_os: string;

  @Column({ type: 'varchar', length: 300, nullable: true })
  user_agent: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  user_ip: string;

  @Column({ default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
