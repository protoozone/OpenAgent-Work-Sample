// contact.service.ts
import { Injectable, OnModuleInit, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Contact } from './contact.entity';
import { CreateContactDto } from './dto/create-contact.dto';
import { UpdateContactDto } from './dto/update-contact.dto';

@Injectable()
export class ContactsService implements OnModuleInit {
  constructor(
    @InjectRepository(Contact)
    private contactsRepo: Repository<Contact>,
  ) {}

  async onModuleInit() {
    const count = await this.contactsRepo.count();

    // If there are no contacts, populate them with some basic ones to demonstrate functionality
    // ------- Comment the following if statement to prevent population on reaching 0 contacts ------
    if (count === 0) {
      await this.contactsRepo.save([
        { firstName: 'Amy', lastName: 'White', email: 'amy@gmail.com', phone: '0400000000', note: 'I want to sell my home', verified: true },
        { firstName: 'Bob', lastName: 'Marley', email: 'bob@outlook.com', phone: '0411111111', note: 'How much does it cost to buy a place in Westmead?', verified: false },
        { firstName: 'Carol', lastName: 'Lestrange', email: 'cdawg@hotmail.com', phone: '0422222222', note: 'Call me', verified: false },
      ]);
    }
  }

  // List contacts
  findAll(): Promise<Contact[]> {
    return this.contactsRepo.find({
      // Newest first
      order: { createdAt: 'DESC' }, 
    });
  }

  // Create a contact
  create(dto: CreateContactDto): Promise<Contact> {
    const contact = this.contactsRepo.create(dto);
    return this.contactsRepo.save(contact);
  }

  // Update a contact
  async update(id: number, dto: UpdateContactDto): Promise<Contact> {
    const contact = await this.contactsRepo.findOneBy({ id });
    if (!contact) {
      throw new NotFoundException(`Contact ${id} not found`);
    }
    contact.verified = dto.verified;
    return this.contactsRepo.save(contact);
  }

  // Delete a contact
  async remove(id: number): Promise<void> {
    const result = await this.contactsRepo.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Contact ${id} not found`);
    }
  }
}