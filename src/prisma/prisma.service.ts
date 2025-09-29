import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaClient } from '../../generated/prisma'; 

@Injectable()
export class PrismaService extends PrismaClient {
    constructor(config: ConfigService) {
        super({
            log: [{
                emit: 'event',
                level: 'query',
            }],
            datasources: {
                db: {
                    url: config.get('DATABASE_URL'),
                },
            }
        });
    }
}


