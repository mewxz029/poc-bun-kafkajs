import { kafka } from "."

const consumer = kafka.consumer({ groupId: 'test-group' })

await consumer.connect()
await consumer.subscribe({ topic: 'test-topic', fromBeginning: true })

await consumer.run({
  eachMessage: async ({ topic, partition, message }) => {
    console.log(`topic:`, topic)
    console.log(`partition`, partition)
    console.log({
      value: message.value?.toString(),
    })
  },
})
