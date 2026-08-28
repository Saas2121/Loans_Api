import { Controller, Get, Body, Delete, Post, Query, NotFoundException, Param } from '@nestjs/common';
import { LoansService } from './loans.service';
import type { StatusLoan } from './loans.interface';
import { CreateLoansDto } from './create-loans.dto';

@Controller('loans')
export class LoansController {

    constructor(private readonly loansService: LoansService) {}

    @Get()
    getAllLoans() {
        return this.loansService.getAllLoans();
    }

    @Get('status')
    getLoansByStatus(@Query('status') status?: StatusLoan) {
        return this.loansService.getLoansByStatus(status);
    }

    @Get(':id')
    getLoanById(@Param('id') id: string) {
    const loan = this.loansService.getLoanById(Number(id));
    if (!loan) {
        throw new NotFoundException(`Loan with id ${id} not found`);
    }
    return loan;
    }

    @Delete(':id')
    deleteLoan(@Param('id') id: string) {
    const deleted = this.loansService.deleteLoan(Number(id));
    if (!deleted) {
        throw new NotFoundException(`Loan with id ${id} not found`);
    }
    return { message: `Loan ${id} deleted` };
    }

    @Post()
    createLoan(@Body() body: CreateLoansDto) {
    return this.loansService.createLoan(body);
    }
    
    

}
