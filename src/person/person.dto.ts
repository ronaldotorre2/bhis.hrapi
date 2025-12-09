import { ApiProperty } from '@nestjs/swagger';

export class PersonDto {
  @ApiProperty()
  id: number;
  @ApiProperty()
  type: string;
  @ApiProperty()
  name: string;
  @ApiProperty()
  companyName?: string;
  @ApiProperty()
  brithdate: Date;
  @ApiProperty()
  gender?: string;
  @ApiProperty()
  age?: number;
  @ApiProperty()
  agestart?: string;
  @ApiProperty()
  documet1: string;
  @ApiProperty()
  documet2?: string;
  @ApiProperty()
  documet3?: string;
}
