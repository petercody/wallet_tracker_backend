import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, Unique } from 'typeorm';
import { User } from './user.entity';

@Entity('categories')
@Unique(['user', 'name', 'categoryType'])
export class Category {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, (user) => user.categories, { onDelete: 'CASCADE' })
  user: User;

  @Column()
  name: string;

  @Column({ name: 'category_type' })
  categoryType: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
