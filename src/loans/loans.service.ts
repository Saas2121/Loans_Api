import { Injectable } from '@nestjs/common';
import { Loans } from './loans.interface';
import type { StatusLoan } from './loans.interface';
import { CreateLoansDto } from './create-loans.dto';


@Injectable()
export class LoansService {

    private loans: Loans[] = [
        {
            id: 1,
            student: 'Alice Johnson',
            equipment: 'Laptop',
            status: 'borrowed',
        },
        {
            id: 2,
            student: 'Bob Smith',
            equipment: 'Projector',
            status: 'returned',
        }   
    ];
        
        getAllLoans(): Loans[] {
        return this.loans;
    }

        getLoansByStatus(status?: StatusLoan): Loans[] {
            if(status) {
                return this.loans.filter((loan) => loan.status === status);
            }
            return this.loans;
        }

        getLoanById(id: number): Loans | undefined {
            
            return this.loans.find((loan) => loan.id === id);
        
        }

        deleteLoan(id: number): boolean {
            const exists = this.loans.some((loan) => loan.id === id);
            if (!exists) {
            return false;
            }
            this.loans = this.loans.filter((loan) => loan.id !== id);
            return true;
        }

        createLoan(data: CreateLoansDto): Loans {
            const newLoan: Loans = {
            id: this.loans.length + 1,
            student: data.student,
            equipment: data.equipment,
            status: 'borrowed',
        };
            this.loans.push(newLoan);
            return newLoan;
        }
    }
