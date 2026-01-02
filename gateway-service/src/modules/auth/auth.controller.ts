import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common'

import { SendOtpRequest } from './dto'
import { ApiOperation } from '@nestjs/swagger'

@Controller('auth')
export class AuthController {
	@ApiOperation({
		summary: 'Send OTP to user via email or phone',
		description: 'Send OTP to user via email or phone'
	})
	@Post('otp/send')
	@HttpCode(HttpStatus.OK)
	public async sendOtp(@Body() dto: SendOtpRequest) {
		return { message: `OTP sent to ${dto.identifier} via ${dto.type}` }
	}
}
