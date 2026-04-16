import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  Index,
} from 'typeorm';

@Entity('listings')
export class Listing {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column({ type: 'varchar', length: 128, nullable: true })
  price: string | null;

  @Column({ type: 'varchar', length: 64, nullable: true })
  area: string | null;

  @Column({ type: 'varchar', length: 256, nullable: true })
  location: string | null;

  @Column({ type: 'varchar', length: 512 })
  @Index({ unique: true })
  url: string;

  @Column({ type: 'varchar', length: 64, nullable: true })
  externalId: string | null;

  @CreateDateColumn()
  scrapedAt: Date;
}
