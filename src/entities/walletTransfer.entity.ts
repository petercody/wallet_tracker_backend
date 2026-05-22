import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne } from 'typeorm';
import { Wallet } from './wallet.entity';

@Entity('wallet_transfers')
export class WalletTransfer {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Wallet, { onDelete: 'CASCADE' })
  fromWallet: Wallet;

  @ManyToOne(() => Wallet, { onDelete: 'CASCADE' })
  toWallet: Wallet;

  @Column({ type: 'numeric', precision: 15, scale: 2 })
  amount: number;

  @Column({ nullable: true })
  note?: string;

  @Column({ name: 'transfer_date', type: 'timestamp', default: () => 'now()' })
  transferDate: Date;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
