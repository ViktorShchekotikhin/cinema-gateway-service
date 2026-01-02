import { Controller, Get } from '@nestjs/common'
import { ApiOkResponse, ApiOperation } from '@nestjs/swagger'

import { AppService } from './app.service'
import { HealthResponse } from './dto'

@Controller()
export class AppController {
	public constructor(private readonly appService: AppService) {}

	@ApiOperation({
		summary: 'Welcome message',
		description: 'Returns a welcome message for the Cinema API.'
	})
	@Get()
	getHello() {
		return this.appService.getHello()
	}

	@ApiOperation({
		summary: 'Health Check',
		description: 'Returns the health status of the Cinema API.'
	})
	@ApiOkResponse({
		type: HealthResponse
	})
	@Get('health')
	public health() {
		return this.appService.health()
	}
}
