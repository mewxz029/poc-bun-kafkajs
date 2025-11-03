import { Partitioners } from "kafkajs"
import { kafka } from "."


const producer = kafka.producer(
  { createPartitioner: Partitioners.DefaultPartitioner }
)

const server = Bun.serve({
  routes: {
    "/": {
      POST: async req => {
        const body = await req.body?.text()

        await producer.connect()
        await producer.send({
          topic: 'test-topic',
          messages: [
            { value: body || 'Test Message 1' },
          ],
        })
        await producer.disconnect()
        return new Response(`producer send: ${body}`)
      }
    }
  }
})

console.log(`Server running at ${server.url}`)

