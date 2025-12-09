import { Injectable, NotFoundException } from '@nestjs/common';
import { PersonEntity } from './person.entity';

@Injectable()
export class PersonService {
  private peoples: PersonEntity[] = [];

  create(person: PersonEntity): PersonEntity {
    this.peoples.push(person);
    return person;
  }

  getAll(): PersonEntity[] {
    return this.peoples;
  }

  getById(id: string): PersonEntity {
    const person = this.peoples.find(p => p.id === id);
    if (!person) {
      throw new NotFoundException('Person not found');
    }
    return person;
  }

}
