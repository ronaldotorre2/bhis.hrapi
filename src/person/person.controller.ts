import { Controller, Post, Get, Param, Body } from '@nestjs/common';
import { PersonEntity } from './person.entity';
import { PersonService } from './person.service';
import { ApiBody } from '@nestjs/swagger';
import { PersonDto } from './person.dto';

@Controller('person')
export class PersonController {
  constructor(private readonly personService: PersonService) {}

  @Post()
  @ApiBody({ type: PersonDto })
  create(@Body() person: PersonEntity): PersonEntity {
    return this.personService.create(person);
  }

  @Get()
  getAll(): PersonEntity[] {
    return this.personService.getAll();
  }

  @Get(':id')
  getById(@Param('id') id: string): PersonEntity {
    return this.personService.getById(id);
  }
}
