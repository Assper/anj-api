import { ClickHouseClient, createClient } from '@clickhouse/client'
import { Injectable } from '@nestjs/common'
import { ClickHouseConfig } from 'src/global/config/clickhouse.config'
import { EventDto } from './dto/event.dto'
import { Table } from './constants/enums'
import { instanceToPlain, plainToInstance } from 'class-transformer'
import { InsertDto } from './dto/insert.dto'
import { v7 } from 'uuid'

@Injectable()
export class McEventsRepo {
  private readonly client: ClickHouseClient

  constructor(config: ClickHouseConfig) {
    this.client = createClient(config)
  }

  async insert(data: InsertDto[]): Promise<void> {
    await this.client.insert({
      table: Table.Events,
      values: data.map(
        (item) =>
          ({
            ...(instanceToPlain(item) as InsertDto),
            eventId: v7(),
            createdAt: new Date(),
          }) satisfies EventDto,
      ),
      format: 'JSONEachRow',
    })
  }

  async getAll(): Promise<EventDto[]> {
    const resultSet = await this.client.query({
      query: `SELECT * from ${Table.Events}`,
      format: 'JSONEachRow',
    })
    const dataset = await resultSet.json()
    return plainToInstance(EventDto, dataset)
  }
}
