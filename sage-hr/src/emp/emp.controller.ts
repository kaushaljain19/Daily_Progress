import {
  Controller,
  Get,
  Param,
  HttpCode,
  HttpStatus,
  Query,
} from '@nestjs/common';
import { EmpService } from './emp.service';
import { EmployeeListResponseDto } from './dto/EmployeeListResponseDto.dto';
import { EmployeeResponseDto } from './dto/EmployeeResponseDto.dto';

@Controller('employees')
export class EmpController {
  constructor(private readonly empService: EmpService) {}

  @Get()
  async getAll(
    @Query('page') page?: string,
    @Query('limit') limit?: string, // New limit parameter
  ): Promise<EmployeeListResponseDto> {
    // Parse parameters with defaults
    const pageNumber = parseInt(page || '1', 10) || 1;
    const limitNumber = parseInt(limit || '50', 10) || 50;

    // Call service with both page and limit
    const result = await this.empService.findAll(pageNumber, limitNumber);

    return {
      message: 'Employees list fetched successfully',
      data: result.data,
      meta: result.meta,
    };
  }

  @Get(':id')
  async getOne(@Param('id') id: string): Promise<EmployeeResponseDto> {
    const employee = await this.empService.findOne(id);
    return {
      message: 'Employee details fetched successfully',
      data: employee,
    };
  }
}
