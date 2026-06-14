import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

// Contacts object and required elements (Primary Key is ID, date for sorting)
@Entity()
export class Contact {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column()
  email: string;

  @Column()
  phone: string;

  @Column({ nullable: true })
  note: string;

  @Column({ default: false })
  verified: boolean;

  @CreateDateColumn()
  createdAt: Date;
}