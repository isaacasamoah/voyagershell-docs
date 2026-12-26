import { handleSubscribe, serviceClient } from '@/lib/subscribe'

export const POST = (request: Request) => handleSubscribe(request, serviceClient)
